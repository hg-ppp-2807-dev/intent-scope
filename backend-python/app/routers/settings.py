"""Router for user preferences / settings."""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import get_current_user
from app.core.database import get_db
from app.models.user import User
from app.schemas.settings import UserSettingsOut, UserSettingsUpdate

router = APIRouter()


@router.get("", response_model=UserSettingsOut)
async def get_settings(user: User = Depends(get_current_user)):
    """Return the current user's saved preferences."""
    return UserSettingsOut(
        default_model=user.default_model or "mistral/mistral-small-latest",
        strict_budget=user.strict_budget if user.strict_budget is not None else True,
        auto_purge_sensitive=user.auto_purge_sensitive if user.auto_purge_sensitive is not None else False,
    )


@router.put("", response_model=UserSettingsOut)
async def update_settings(
    data: UserSettingsUpdate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update the current user's preferences."""
    if data.default_model is not None:
        user.default_model = data.default_model
    if data.strict_budget is not None:
        user.strict_budget = data.strict_budget
    if data.auto_purge_sensitive is not None:
        user.auto_purge_sensitive = data.auto_purge_sensitive

    await db.commit()
    await db.refresh(user)

    return UserSettingsOut(
        default_model=user.default_model or "mistral/mistral-small-latest",
        strict_budget=user.strict_budget if user.strict_budget is not None else True,
        auto_purge_sensitive=user.auto_purge_sensitive if user.auto_purge_sensitive is not None else False,
    )
