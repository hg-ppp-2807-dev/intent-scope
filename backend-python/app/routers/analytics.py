"""Router for dashboard analytics and observability."""

from datetime import datetime, timedelta
from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy import Date, cast, distinct, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import get_current_user
from app.core.database import get_db
from app.models.request_log import RequestLog
from app.models.user import User
from app.schemas.analytics import (
    DailyUsageOut,
    IntentBreakdownOut,
    OverviewStatsOut,
    RequestLogOut,
)

router = APIRouter()


@router.get("/overview", response_model=OverviewStatsOut)
async def get_overview(
    user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    """Get high-level statistics for the dashboard overlay."""
    req_query = select(func.count(RequestLog.id)).where(RequestLog.user_id == user.id)
    total_requests = await db.scalar(req_query) or 0

    tok_query = select(func.sum(RequestLog.total_tokens)).where(
        RequestLog.user_id == user.id
    )
    total_tokens = await db.scalar(tok_query) or 0

    mod_query = select(func.count(distinct(RequestLog.model))).where(
        RequestLog.user_id == user.id
    )
    active_models = await db.scalar(mod_query) or 0

    today = datetime.utcnow().date()
    today_query = select(func.count(RequestLog.id)).where(
        RequestLog.user_id == user.id, cast(RequestLog.created_at, Date) == today
    )
    requests_today = await db.scalar(today_query) or 0

    return OverviewStatsOut(
        total_requests=total_requests,
        total_tokens=int(total_tokens),
        active_models=active_models,
        requests_today=requests_today,
    )


@router.get("/usage", response_model=List[DailyUsageOut])
async def get_usage(
    days: int = 30,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Get daily time-series usage for charts."""
    cutoff = datetime.utcnow() - timedelta(days=days)
    query = (
        select(
            cast(RequestLog.created_at, Date).label("date"),
            func.sum(RequestLog.total_tokens).label("tokens"),
            func.count(RequestLog.id).label("requests"),
        )
        .where(RequestLog.user_id == user.id, RequestLog.created_at >= cutoff)
        .group_by("date")
        .order_by("date")
    )
    result = await db.execute(query)

    out = []
    for row in result:
        out.append(
            DailyUsageOut(
                date=row.date.isoformat() if hasattr(row.date, "isoformat") else str(row.date),
                tokens=int(row.tokens or 0),
                requests=int(row.requests or 0),
            )
        )
    return out


@router.get("/requests", response_model=List[RequestLogOut])
async def get_requests(
    limit: int = 50,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """List recent paginated request logs."""
    query = (
        select(RequestLog)
        .where(RequestLog.user_id == user.id)
        .order_by(RequestLog.created_at.desc())
        .limit(limit)
    )
    result = await db.execute(query)
    return result.scalars().all()


@router.get("/intent-breakdown", response_model=List[IntentBreakdownOut])
async def get_intent_breakdown(
    user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    """Aggregate total requests grouped by intent category."""
    query = (
        select(RequestLog.intent_category, func.count(RequestLog.id).label("count"))
        .where(RequestLog.user_id == user.id, RequestLog.intent_category.isnot(None))
        .group_by(RequestLog.intent_category)
    )
    result = await db.execute(query)
    
    out = []
    for row in result:
        out.append(IntentBreakdownOut(category=row.intent_category, count=row.count))
    return out
