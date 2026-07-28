# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.core.config import settings
from app.core.database import sync_engine, async_engine, AsyncSessionLocal
from app.models.base import Base

# 导入所有模型（触发 Base.metadata 注册）
from app.models import user


# ============ 启动时创建所有表 ============
async def on_startup():
    async with sync_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

# ============ 关闭时销毁引擎 ============
async def on_shutdown():
    await async_engine.dispose()

@asynccontextmanager
async def lifespan(app: FastAPI):
    await on_startup()
    yield
    # Clean up the ML models and release the resources
    await on_shutdown()


app = FastAPI(
    lifespan=lifespan,
    title="法律咨询助手 API",
    version="1.0.0",
)


# ============ CORS 中间件 ============
origins = [o.strip() for o in settings.ALLOWED_ORIGINS.split(",")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# ============ 路由示例 ============
@app.get("/")
async def root():
    return {"message": "法律咨询助手 API 运行中"}


@app.get("/hello/{name}")
async def say_hello(name: str):
    return {"message": f"Hello {name}"}