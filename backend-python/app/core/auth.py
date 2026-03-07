"""Authentication middleware for validating Clerk JWTs."""

import os
import httpx
from fastapi import Depends, HTTPException, status, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import jwt, JWTError
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.models.user import User, VirtualKey, VirtualKeyStatus

security = HTTPBearer()

_JWKS_CACHE = None


async def get_jwks() -> dict:
    """Fetch JWKS from Clerk API using secret key."""
    global _JWKS_CACHE
    if _JWKS_CACHE:
        return _JWKS_CACHE

    secret_key = os.getenv("CLERK_SECRET_KEY")
    if not secret_key:
        raise HTTPException(status_code=500, detail="CLERK_SECRET_KEY not set")

    async with httpx.AsyncClient() as client:
        # We use the Clerk Backend API to fetch the JWKS payload
        resp = await client.get(
            "https://api.clerk.com/v1/jwks",
            headers={"Authorization": f"Bearer {secret_key}"},
        )
        if resp.status_code == 200:
            _JWKS_CACHE = resp.json()
            return _JWKS_CACHE

    raise HTTPException(status_code=500, detail="Failed to fetch Clerk JWKS")


async def verify_clerk_token(token: str) -> dict:
    """Verify standard JWT signature and decode payload."""
    jwks = await get_jwks()
    try:
        unverified_header = jwt.get_unverified_header(token)
        rsa_key = {}
        for key in jwks.get("keys", []):
            if key["kid"] == unverified_header.get("kid"):
                rsa_key = {
                    "kty": key["kty"],
                    "kid": key["kid"],
                    "use": key["use"],
                    "n": key["n"],
                    "e": key["e"],
                }
                break

        if rsa_key:
            # Clerk issues tokens with variable audiences, ignore aud verification unless strict
            payload = jwt.decode(
                token,
                rsa_key,
                algorithms=["RS256"],
                options={"verify_aud": False},
            )
            return payload
    except JWTError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Token validation failed: {str(e)}",
        )
    except Exception:
        pass

    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid auth token or key not found",
    )


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncSession = Depends(get_db),
) -> User:
    """FastAPI dependency to get the authenticated User, creating them if necessary."""
    token = credentials.credentials
    payload = await verify_clerk_token(token)

    clerk_id = payload.get("sub")
    if not clerk_id:
        raise HTTPException(status_code=401, detail="Subject missing from JWT")

    # Clerk allows custom session claims, but defaults may not contain email.
    # We fallback to a dummy email to satisfy the non-null constraint.
    # In a full production env, we'd retrieve it from Clerk API during creation.
    email = payload.get("email") or f"{clerk_id}@placeholder.clerk.dev"

    query = select(User).where(User.clerk_id == clerk_id)
    result = await db.execute(query)
    user = result.scalar_one_or_none()

    if not user:
        user = User(clerk_id=clerk_id, email=email)
        db.add(user)
        try:
            await db.commit()
            await db.refresh(user)
        except Exception:
            await db.rollback()
            raise HTTPException(status_code=500, detail="Could not create user")

    return user


async def verify_virtual_key(
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> VirtualKey:
    """Validate a virtual proxy key for gateway access."""
    import hashlib
    from datetime import datetime

    auth_header = request.headers.get("Authorization")
    x_key = request.headers.get("X-Virtual-Key")

    token = None
    if auth_header and auth_header.startswith("Bearer "):
        token = auth_header.split(" ")[1]
    elif x_key:
        token = x_key

    if not token:
        raise HTTPException(status_code=401, detail="Missing API Key (use Authorization: Bearer <key> or X-Virtual-Key)")

    key_hash = hashlib.sha256(token.encode()).hexdigest()
    query = select(VirtualKey).where(VirtualKey.key_hash == key_hash)
    result = await db.execute(query)
    vk = result.scalar_one_or_none()

    if not vk:
        raise HTTPException(status_code=401, detail="Invalid API key")

    if vk.status != VirtualKeyStatus.active:
        status_val = vk.status.value if hasattr(vk.status, "value") else vk.status
        raise HTTPException(status_code=401, detail=f"Key is {status_val}")

    if vk.expires_at and vk.expires_at < datetime.utcnow():
        raise HTTPException(status_code=401, detail="Key has expired")

    if vk.used_tokens >= vk.max_budget_tokens:
        raise HTTPException(status_code=402, detail="Budget exceeded")

    return vk

