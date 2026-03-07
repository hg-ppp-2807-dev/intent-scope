"""SQLAlchemy ORM models for IntentScope."""

import datetime
import enum

from sqlalchemy import Boolean, Column, DateTime, Enum, Float, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.core.database import Base


class User(Base):
    """User synced from Clerk."""

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    clerk_id = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # User preferences
    default_model = Column(String, nullable=True, default="mistral/mistral-small-latest")
    strict_budget = Column(Boolean, nullable=True, default=True)
    auto_purge_sensitive = Column(Boolean, nullable=True, default=False)

    virtual_keys = relationship("VirtualKey", back_populates="user")


class VirtualKeyStatus(str, enum.Enum):
    """Status lifecycle for a virtual API key."""

    active = "active"
    rotated = "rotated"
    revoked = "revoked"


class VirtualKey(Base):
    """Virtual API key issued to a user for gateway access."""

    __tablename__ = "virtual_keys"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    key_hash = Column(String, unique=True, nullable=False)
    label = Column(String, nullable=True)
    expires_at = Column(DateTime, nullable=True)
    max_budget_tokens = Column(Float, default=10000.0)
    used_tokens = Column(Float, default=0.0)
    status = Column(
        Enum(VirtualKeyStatus), default=VirtualKeyStatus.active, nullable=False
    )
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="virtual_keys")
