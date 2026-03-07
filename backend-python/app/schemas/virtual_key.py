"""Pydantic schemas for virtual keys."""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class VirtualKeyCreate(BaseModel):
    """Request body for creating a new virtual key."""

    label: Optional[str] = Field(None, description="Optional friendly name for the key")
    max_budget_tokens: float = Field(10000.0, description="Max allowed tokens")
    expires_days: Optional[int] = Field(30, description="Days until expiry (null for never)")


class VirtualKeyOut(BaseModel):
    """Response schema for a virtual key."""

    id: int
    label: Optional[str] = None
    expires_at: Optional[datetime] = None
    max_budget_tokens: float
    used_tokens: float
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}


class VirtualKeyWithRaw(VirtualKeyOut):
    """Returned ONLY upon creation or rotation so the user can copy the key."""
    
    raw_key: str

