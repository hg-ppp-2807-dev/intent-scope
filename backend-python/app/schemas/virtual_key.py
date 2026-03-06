"""Pydantic schemas for virtual keys."""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class VirtualKeyCreate(BaseModel):
    """Request body for creating a new virtual key."""

    max_budget_tokens: float = 10000.0
    expires_days: int = 30


class VirtualKeyOut(BaseModel):
    """Response schema for a virtual key."""

    id: int
    expires_at: Optional[datetime] = None
    max_budget_tokens: float
    used_tokens: float
    status: str

    model_config = {"from_attributes": True}
