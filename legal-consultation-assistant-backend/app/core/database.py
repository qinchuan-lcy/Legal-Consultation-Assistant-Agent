# app/core/database.py
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase, Mapped, mapped_column,Session
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from typing import Generator, AsyncGenerator

from app.core.config import settings

SYNC_DB_URL = str(settings.get_sqlalchemy_database_uri)
ASYNC_DB_URL = str(settings.get_sqlalchemy_database_uri_async)

# ============ 同步引擎（迁移/脚本用）===========
sync_engine = create_engine(
    SYNC_DB_URL,
    echo=True,
    pool_pre_ping=True,
)

SyncSessionLocal = sessionmaker(
    bind=sync_engine,
    autocommit=False,
    autoflush=False,
)

# ============ 异步引擎（FastAPI 路由用）===========
async_engine = create_async_engine(
    ASYNC_DB_URL,
    echo=True,
    pool_pre_ping=True,
    pool_size=10,
    max_overflow=20,
)

AsyncSessionLocal = async_sessionmaker(
    bind=async_engine,
    class_=AsyncSession,
    autocommit=False,
    autoflush=False,
    expire_on_commit=False,
)


# ============ 同步获取会话（后台任务/脚本用）===========
def get_db() -> Generator[Session, None, None]:
    db = SyncSessionLocal()
    try:
        yield db
    finally:
        db.close()


# ============ 异步获取会话（FastAPI 路由用）===========
async def get_async_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise