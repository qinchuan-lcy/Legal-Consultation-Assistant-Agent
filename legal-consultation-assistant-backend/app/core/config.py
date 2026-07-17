# app/core/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # 数据库连接信息（分散配置）
    DB_ENGINE: str = "postgres"
    DB_HOST: str = "localhost"
    DB_PORT: int = 5432
    DB_USER: str = "postgres"
    DB_PASSWORD: str = "03062"
    DB_NAME: str ="postgres"

    # 安全配置
    SECRET_KEY: str = "Nk7hVGVgKPLUbDnWzkUmiS9nTUQa9dNA"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # Redis 配置
    REDIS_HOST: str = "localhost"
    REDIS_PORT: int = 6379
    REDIS_DB: int = 0
    REDIS_PASSWORD: str = ""

    # CORS
    ALLOWED_ORIGINS: str = "http://localhost:3000"

    # 日志
    LOG_LEVEL: str = "INFO"

    @property
    def DATABASE_URL(self) -> str:
        """同步数据库连接 URL（psycopg2 驱动）"""
        return (
            f"postgresql+psycopg2://{self.DB_USER}:{self.DB_PASSWORD}"
            f"@{self.DB_HOST}:{self.DB_PORT}/{self.DB_NAME}"
        )

    @property
    def DATABASE_URL_async(self) -> str:
        """异步数据库连接 URL（asyncpg 驱动）"""
        return (
            f"postgresql+asyncpg://{self.DB_USER}:{self.DB_PASSWORD}"
            f"@{self.DB_HOST}:{self.DB_PORT}/{self.DB_NAME}"
        )


settings = Settings()