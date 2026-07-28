from sqlalchemy import create_engine, MetaData, Table, Column, Integer, String, PrimaryKeyConstraint
# app/core/database.py
from sqlalchemy import create_engine
from app.models import User

from app.core.config import settings
from  app.core.database import sync_engine
SYNC_DB_URL = str(settings.get_sqlalchemy_database_uri)
ASYNC_DB_URL = str(settings.get_sqlalchemy_database_uri_async)
# 假设我们使用 mysql_engine
# engine = create_engine("mysql+pymysql://user:password@localhost:3306/mydatabase")
# engine = create_engine(ASYNC_DB_URL)

# with engine.connect() as conn:
#     conn.execute(CreateSchema(settings.POSTGRES_SCHEMA, if_not_exists=True))
#     conn.commit()

# 3. 创建表
# User.metadata.create_all(sync_engine)
print(SYNC_DB_URL)
print(ASYNC_DB_URL)
# 创建表 (如果不存在)
# metadata.create_all() 会检查所有与此 metadata 关联的表，并在数据库中创建它们

# print("'users' 表已创建或已存在。")
# print(ASYNC_DB_URL)
