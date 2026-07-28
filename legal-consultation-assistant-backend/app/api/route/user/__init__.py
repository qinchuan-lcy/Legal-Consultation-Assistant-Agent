from fastapi import APIRouter

from .user import router

users_router = APIRouter()
users_router.include_router(router, tags=["用户信息模块"])

__all__ = ["users_router"]