"""Service for validating budgets and recording token usage."""

from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.user import VirtualKey

def check_budget(key: VirtualKey, estimated_tokens: int):
    """Check if the key has enough budget for the estimated request."""
    if key.used_tokens + estimated_tokens > key.max_budget_tokens:
        remaining = max(0, key.max_budget_tokens - key.used_tokens)
        raise HTTPException(
            status_code=402,
            detail=f"Budget exceeded. Request estimated at {estimated_tokens} tokens, but you only have {remaining:.0f} tokens remaining."
        )

async def record_usage(db: AsyncSession, key: VirtualKey, total_tokens: int):
    """Record actual token usage post-request."""
    if total_tokens > 0:
        key.used_tokens += total_tokens
        # We don't commit here because the proxy router will commit the RequestLog and the VirtualKey in the same transaction.
