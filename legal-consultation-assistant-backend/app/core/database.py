# app/core/database.py
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase, Mapped, mapped_column
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from typing import Generator, AsyncGenerator

try:
    from app.core.config import settings
    SYNC_DB_URL = settings.DATABASE_URL
    ASYNC_DB_URL = settings.DATABASE_URL_async
except (ImportError, Exception):
    # Alembic 迁移时 config 可能无法加载（跨环境问题），使用环境变量兜底
    import os
    db_user = os.getenv("DB_USER", "postgres")
    db_pass = os.getenv("DB_PASSWORD", "030618")
    db_host = os.getenv("DB_HOST", "localhost")
    db_port = os.getenv("DB_PORT", "5432")
    db_name = os.getenv("DB_NAME", "postgres")
    SYNC_DB_URL = f"postgresql+psycopg2://{db_user}:{db_pass}@{db_host}:{db_port}/{db_name}"
    ASYNC_DB_URL = f"postgresql+asyncpg://{db_user}:{db_pass}@{db_host}:{db_port}/{db_name}"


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


# ============ ORM 基类（所有模型的父类）===========
class Base(DeclarativeBase):
    pass


# ============ 同步获取会话（后台任务/脚本用）===========
def get_sync_db() -> Generator[SyncSessionLocal, None, None]:
    db = SyncSessionLocal()
    try:
        yield db
    finally:
        db.close()


# ============ 异步获取会话（FastAPI 路由用）===========
async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise