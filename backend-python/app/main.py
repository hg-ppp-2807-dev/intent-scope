"""IntentScope — FastAPI Gateway & Intent Analyzer."""

from contextlib import asynccontextmanager

import structlog
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.database import engine
from app.routers import health, proxy, keys, analytics, settings

logger = structlog.get_logger()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application startup / shutdown hooks."""
    logger.info("intentscope.startup", version="0.1.0")
    yield
    await engine.dispose()
    logger.info("intentscope.shutdown")


app = FastAPI(
    title="IntentScope API Gateway",
    description="Intent-driven adaptive scoping for LLM APIs",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/health", tags=["health"])
app.include_router(keys.router, prefix="/keys", tags=["keys"])
app.include_router(analytics.router, prefix="/analytics", tags=["analytics"])
app.include_router(settings.router, prefix="/settings", tags=["settings"])
app.include_router(proxy.router, prefix="/v1", tags=["proxy"])
