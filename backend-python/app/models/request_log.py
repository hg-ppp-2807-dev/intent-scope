"""SQLAlchemy ORM model for request logs."""

import datetime

from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.core.database import Base


class RequestLog(Base):
    """Log of every proxied LLM request through the gateway."""

    __tablename__ = "request_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    virtual_key_id = Column(Integer, ForeignKey("virtual_keys.id"), nullable=True)

    # Request details
    model = Column(String, nullable=False)
    prompt_preview = Column(Text, nullable=True)

    # Intent analysis
    intent_category = Column(String, nullable=True)
    risk_level = Column(String, nullable=True)

    # Token usage
    prompt_tokens = Column(Integer, default=0)
    completion_tokens = Column(Integer, default=0)
    total_tokens = Column(Integer, default=0)

    # Performance
    latency_ms = Column(Float, default=0.0)
    status_code = Column(Integer, default=200)

    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", backref="request_logs")
