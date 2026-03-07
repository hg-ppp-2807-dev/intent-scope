"""Pydantic schemas for user settings."""

from typing import Optional
from pydantic import BaseModel


class UserSettingsOut(BaseModel):
    """Current user preferences."""

    default_model: str
    strict_budget: bool
    auto_purge_sensitive: bool

    model_config = {"from_attributes": True}


class UserSettingsUpdate(BaseModel):
    """Partial update for user preferences."""

    default_model: Optional[str] = None
    strict_budget: Optional[bool] = None
    auto_purge_sensitive: Optional[bool] = None
