# app/core/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import (
    EmailStr,
    computed_field,
    PostgresDsn)
import os
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ENV_FILE = os.path.join(BASE_DIR, ".env")

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        # env_file=".env",
        env_file=ENV_FILE,
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # 数据库连接信息（分散配置）*********************
    POSTGRES_HOST: str = ""
    POSTGRES_PORT: int = 5432
    POSTGRES_USER: str = ""
    POSTGRES_PASSWORD: str = ""
    POSTGRES_DB: str = ""
    POSTGRES_SCHEMA: str = ""

    @computed_field  # type: ignore[prop-decorator]
    @property
    def get_sqlalchemy_database_uri(self) -> PostgresDsn:
        """同步数据库连接 URL（psycopg2 驱动）"""
        return PostgresDsn.build(
            scheme="postgresql+psycopg2",
            username=self.POSTGRES_USER,
            password=self.POSTGRES_PASSWORD,
            host=self.POSTGRES_HOST,
            port=self.POSTGRES_PORT,
            path=self.POSTGRES_DB
            # path=f"{self.POSTGRES_DB}?options=-c%20search_path%3D{self.POSTGRES_SCHEMA}",
        )

    @computed_field  # type: ignore[prop-decorator]
    @property
    def get_sqlalchemy_database_uri_async(self) -> PostgresDsn:
        """异步数据库连接 URL（asyncpg 驱动）"""
        return PostgresDsn.build(
            scheme="postgresql+asyncpg",
            username=self.POSTGRES_USER,
            password=self.POSTGRES_PASSWORD,
            host=self.POSTGRES_HOST,
            port=self.POSTGRES_PORT,
            path=self.POSTGRES_DB
            # path=f"{self.POSTGRES_DB}?options=-c%20search_path%3D{self.POSTGRES_SCHEMA}",
        )


    # Redis 配置**************************
    REDIS_HOST: str = "localhost"
    REDIS_PORT: int = 6379
    REDIS_DB: int = 0
    REDIS_PASSWORD: str = ""


    # 邮箱发送服务配置
    SMTP_TLS: bool = True
    SMTP_SSL: bool = False
    SMTP_PORT: int = 587
    SMTP_HOST: str | None = "smtp.qq.com"
    SMTP_USER: str | None = None
    SMTP_PASSWORD: str | None = None
    EMAILS_FROM_EMAIL: EmailStr | None = None
    EMAILS_FROM_NAME: str | None = None


    # 安全配置************************
    SECRET_KEY: str = "Nk7hVGVgKPLUbDnWzkUmiS9nTUQa9dNA"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30



    # CORS************************
    ALLOWED_ORIGINS: str = "http://localhost:3000"

    # 日志************************
    LOG_LEVEL: str = "INFO"



settings = Settings()