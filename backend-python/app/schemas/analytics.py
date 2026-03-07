"""Pydantic schemas for analytics endpoints."""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class OverviewStatsOut(BaseModel):
    """Overall dashboard statistics."""

    total_requests: int
    total_tokens: int
    active_models: int
    requests_today: int


class DailyUsageOut(BaseModel):
    """Time-series usage data for charts."""

    date: str
    tokens: int
    requests: int


class IntentBreakdownOut(BaseModel):
    """Categorical intent breakdown for charts."""

    category: str
    count: int


class RequestLogOut(BaseModel):
    """Detailed log of a single request."""

    id: int
    model: str
    prompt_preview: Optional[str] = None
    intent_category: Optional[str] = None
    risk_level: Optional[str] = None
    total_tokens: int
    latency_ms: float
    status_code: int
    created_at: datetime

    model_config = {"from_attributes": True}
