from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from .models import Base
from .config import db_config, SQLALCHEMY_DATABASE_URL
import asyncio
from .elasticsearch import ElasticsearchLogRepository


async def init_elasticsearch():
    """Initialize Elasticsearch"""
    if db_config.DB_TYPE == "elasticsearch":
        es_repo = ElasticsearchLogRepository()
        await es_repo.init()
        print("Elasticsearch initialized successfully")


def init_sql_database():
    """Initialize SQL database"""
    if db_config.DB_TYPE in ["sqlite", "postgres"]:
        engine = create_engine(
            SQLALCHEMY_DATABASE_URL,
            connect_args={
                "check_same_thread": False} if db_config.DB_TYPE == "sqlite" else {}
        )
        Base.metadata.create_all(bind=engine)
        print(f"{db_config.DB_TYPE.capitalize()} database initialized successfully")


async def init_database():
    """Initialize the selected database"""
    if db_config.DB_TYPE == "elasticsearch":
        await init_elasticsearch()
    elif db_config.DB_TYPE in ["sqlite", "postgres"]:
        init_sql_database()
    else:
        raise ValueError(f"Unsupported database type: {db_config.DB_TYPE}")

if __name__ == "__main__":
    asyncio.run(init_database())
