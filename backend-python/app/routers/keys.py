"""Router for managing virtual API keys."""

from datetime import datetime, timedelta
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import get_current_user
from app.core.database import get_db
from app.core.security import generate_api_key
from app.models.user import User, VirtualKey, VirtualKeyStatus
from app.schemas.virtual_key import VirtualKeyCreate, VirtualKeyOut, VirtualKeyWithRaw

router = APIRouter()


@router.post("", response_model=VirtualKeyWithRaw)
async def create_key(
    data: VirtualKeyCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create a new virtual API key for the authenticated user."""
    raw_key, key_hash = generate_api_key()

    expires_at = None
    if data.expires_days:
        expires_at = datetime.utcnow() + timedelta(days=data.expires_days)

    db_key = VirtualKey(
        user_id=user.id,
        key_hash=key_hash,
        label=data.label,
        expires_at=expires_at,
        max_budget_tokens=data.max_budget_tokens,
        status=VirtualKeyStatus.active,
    )
    db.add(db_key)
    await db.commit()
    await db.refresh(db_key)

    return VirtualKeyWithRaw(
        id=db_key.id,
        label=db_key.label,
        expires_at=db_key.expires_at,
        max_budget_tokens=db_key.max_budget_tokens,
        used_tokens=db_key.used_tokens,
        status=db_key.status.value if hasattr(db_key.status, 'value') else db_key.status,
        created_at=db_key.created_at,
        raw_key=raw_key,
    )


@router.get("", response_model=List[VirtualKeyOut])
async def list_keys(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """List all keys for the authenticated user."""
    query = (
        select(VirtualKey)
        .where(VirtualKey.user_id == user.id)
        .order_by(VirtualKey.created_at.desc())
    )
    result = await db.execute(query)
    return result.scalars().all()


@router.delete("/{key_id}", status_code=status.HTTP_204_NO_CONTENT)
async def revoke_key(
    key_id: int,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Revoke a virtual API key."""
    query = select(VirtualKey).where(
        VirtualKey.id == key_id, VirtualKey.user_id == user.id
    )
    result = await db.execute(query)
    db_key = result.scalar_one_or_none()

    if not db_key:
        raise HTTPException(status_code=404, detail="Key not found")

    db_key.status = VirtualKeyStatus.revoked
    await db.commit()
    return None


@router.post("/{key_id}/rotate", response_model=VirtualKeyWithRaw)
async def rotate_key(
    key_id: int,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Rotate an existing key (creates new hash, returns new raw key)."""
    query = select(VirtualKey).where(
        VirtualKey.id == key_id, VirtualKey.user_id == user.id
    )
    result = await db.execute(query)
    db_key = result.scalar_one_or_none()

    if not db_key:
        raise HTTPException(status_code=404, detail="Key not found")

    if db_key.status == VirtualKeyStatus.revoked:
        raise HTTPException(status_code=400, detail="Cannot rotate a revoked key")

    raw_key, key_hash = generate_api_key()

    db_key.key_hash = key_hash
    db_key.status = VirtualKeyStatus.active

    await db.commit()
    await db.refresh(db_key)

    return VirtualKeyWithRaw(
        id=db_key.id,
        label=db_key.label,
        expires_at=db_key.expires_at,
        max_budget_tokens=db_key.max_budget_tokens,
        used_tokens=db_key.used_tokens,
        status=db_key.status.value if hasattr(db_key.status, 'value') else db_key.status,
        created_at=db_key.created_at,
        raw_key=raw_key,
    )
