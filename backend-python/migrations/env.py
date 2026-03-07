"""Alembic async environment for IntentScope."""

import asyncio
import os

from alembic import context
from dotenv import load_dotenv
from sqlalchemy import pool
from sqlalchemy.ext.asyncio import create_async_engine

# Load environment before anything else
load_dotenv()

# Import Base so Alembic sees all models via metadata
from app.core.database import Base  # noqa: E402
import app.models  # noqa: E402,F401  — registers all ORM models

target_metadata = Base.metadata

# ── Helpers ──────────────────────────────────────────────────────────


def get_url() -> str:
    from app.core.database import DATABASE_URL
    if not DATABASE_URL:
        raise ValueError("DATABASE_URL is not set")
    return DATABASE_URL


def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode (emit SQL to stdout)."""
    context.configure(
        url=get_url(),
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection):
    context.configure(connection=connection, target_metadata=target_metadata)
    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations() -> None:
    """Run migrations in 'online' mode using an async engine."""
    connectable = create_async_engine(get_url(), poolclass=pool.NullPool)
    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)
    await connectable.dispose()


def run_migrations_online() -> None:
    asyncio.run(run_async_migrations())


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
