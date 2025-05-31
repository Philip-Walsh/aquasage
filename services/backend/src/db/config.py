from typing import Optional
from pydantic import BaseSettings
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from elasticsearch import AsyncElasticsearch
import os
from dotenv import load_dotenv

load_dotenv()


class DatabaseConfig(BaseSettings):
    """Database configuration settings"""
    DB_TYPE: str = os.getenv(
        "DB_TYPE", "sqlite")  # sqlite, postgres, elasticsearch
    DB_HOST: Optional[str] = os.getenv("DB_HOST")
    DB_PORT: Optional[int] = int(os.getenv("DB_PORT", "5432"))
    DB_NAME: str = os.getenv("DB_NAME", "aquasage")
    DB_USER: Optional[str] = os.getenv("DB_USER")
    DB_PASSWORD: Optional[str] = os.getenv("DB_PASSWORD")

    # Elasticsearch specific settings
    ES_HOST: Optional[str] = os.getenv("ES_HOST", "localhost")
    ES_PORT: Optional[int] = int(os.getenv("ES_PORT", "9200"))
    ES_USERNAME: Optional[str] = os.getenv("ES_USERNAME")
    ES_PASSWORD: Optional[str] = os.getenv("ES_PASSWORD")

    class Config:
        env_file = ".env"


# Initialize configuration
db_config = DatabaseConfig()

# SQLAlchemy setup
if db_config.DB_TYPE in ["sqlite", "postgres"]:
    if db_config.DB_TYPE == "sqlite":
        SQLALCHEMY_DATABASE_URL = f"sqlite:///./{db_config.DB_NAME}.db"
    else:
        SQLALCHEMY_DATABASE_URL = f"postgresql://{db_config.DB_USER}:{db_config.DB_PASSWORD}@{db_config.DB_HOST}:{db_config.DB_PORT}/{db_config.DB_NAME}"

    engine = create_engine(
        SQLALCHEMY_DATABASE_URL,
        connect_args={
            "check_same_thread": False} if db_config.DB_TYPE == "sqlite" else {}
    )
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Elasticsearch setup
if db_config.DB_TYPE == "elasticsearch":
    es_client = AsyncElasticsearch(
        [f"http://{db_config.ES_HOST}:{db_config.ES_PORT}"],
        basic_auth=(db_config.ES_USERNAME,
                    db_config.ES_PASSWORD) if db_config.ES_USERNAME and db_config.ES_PASSWORD else None
    )


def get_db() -> Session:
    """Get database session"""
    if db_config.DB_TYPE in ["sqlite", "postgres"]:
        db = SessionLocal()
        try:
            yield db
        finally:
            db.close()
    else:
        raise ValueError(f"Unsupported database type: {db_config.DB_TYPE}")


async def get_es() -> AsyncElasticsearch:
    """Get Elasticsearch client"""
    if db_config.DB_TYPE == "elasticsearch":
        return es_client
    raise ValueError("Elasticsearch is not configured")
