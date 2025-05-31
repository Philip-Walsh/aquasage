from typing import List, Dict, Any, Optional, Union
from datetime import datetime
from sqlalchemy.orm import Session
from .models import LogEntry, LogType
from .elasticsearch import ElasticsearchLogRepository
from .config import db_config


class LogRepository:
    """Unified repository for handling log entries"""

    def __init__(self):
        self.es_repo = ElasticsearchLogRepository(
        ) if db_config.DB_TYPE == "elasticsearch" else None

    async def add_log(
        self,
        db: Optional[Session] = None,
        log_type: Union[str, LogType] = None,
        data: Dict[str, Any] = None,
        source: str = None,
        user_id: str = None,
        **kwargs
    ) -> str:
        """Add a new log entry"""
        timestamp = datetime.utcnow()

        if isinstance(log_type, str):
            log_type = LogType(log_type)

        if db_config.DB_TYPE == "elasticsearch":
            log_entry = {
                "timestamp": timestamp,
                "type": log_type.value if log_type else None,
                "data": data or {},
                "source": source,
                "user_id": user_id,
                **kwargs
            }
            return await self.es_repo.add_log(log_entry)
        else:
            if not db:
                raise ValueError("Database session required for SQL database")

            log_entry = LogEntry(
                timestamp=timestamp,
                type=log_type,
                data=data or {},
                source=source,
                user_id=user_id,
                **kwargs
            )
            db.add(log_entry)
            db.commit()
            db.refresh(log_entry)
            return str(log_entry.id)

    async def get_logs(
        self,
        db: Optional[Session] = None,
        start_time: Optional[datetime] = None,
        end_time: Optional[datetime] = None,
        log_type: Optional[Union[str, LogType]] = None,
        user_id: Optional[str] = None,
        size: int = 100,
        from_: int = 0
    ) -> List[Dict[str, Any]]:
        """Get logs with filtering options"""
        if db_config.DB_TYPE == "elasticsearch":
            return await self.es_repo.get_logs(
                start_time=start_time,
                end_time=end_time,
                log_type=log_type.value if isinstance(
                    log_type, LogType) else log_type,
                user_id=user_id,
                size=size,
                from_=from_
            )
        else:
            if not db:
                raise ValueError("Database session required for SQL database")

            query = db.query(LogEntry)

            if start_time:
                query = query.filter(LogEntry.timestamp >= start_time)
            if end_time:
                query = query.filter(LogEntry.timestamp <= end_time)
            if log_type:
                if isinstance(log_type, str):
                    log_type = LogType(log_type)
                query = query.filter(LogEntry.type == log_type)
            if user_id:
                query = query.filter(LogEntry.user_id == user_id)

            logs = query.order_by(LogEntry.timestamp.desc()).offset(
                from_).limit(size).all()
            return [log.to_dict() for log in logs]

    async def search_logs(
        self,
        db: Optional[Session] = None,
        query: str = None,
        fields: List[str] = None,
        size: int = 100
    ) -> List[Dict[str, Any]]:
        """Search logs using full-text search"""
        if db_config.DB_TYPE == "elasticsearch":
            return await self.es_repo.search_logs(query, fields, size)
        else:
            if not db:
                raise ValueError("Database session required for SQL database")

            # Basic SQL search implementation
            search_query = db.query(LogEntry)

            if query:
                search_query = search_query.filter(
                    LogEntry.data.ilike(f"%{query}%") |
                    LogEntry.error_message.ilike(f"%{query}%") |
                    LogEntry.workflow_status.ilike(f"%{query}%")
                )

            logs = search_query.order_by(
                LogEntry.timestamp.desc()).limit(size).all()
            return [log.to_dict() for log in logs]

    async def get_aggregations(
        self,
        db: Optional[Session] = None,
        field: str = None,
        start_time: Optional[datetime] = None,
        end_time: Optional[datetime] = None
    ) -> Dict[str, Any]:
        """Get aggregations for a specific field"""
        if db_config.DB_TYPE == "elasticsearch":
            return await self.es_repo.get_aggregations(field, start_time, end_time)
        else:
            if not db:
                raise ValueError("Database session required for SQL database")

            # Basic SQL aggregation implementation
            query = db.query(LogEntry)

            if start_time:
                query = query.filter(LogEntry.timestamp >= start_time)
            if end_time:
                query = query.filter(LogEntry.timestamp <= end_time)

            # Get all values for the field
            values = [getattr(log, field) for log in query.all()
                      if getattr(log, field, None) is not None]

            # Count occurrences
            from collections import Counter
            return [{"key": k, "doc_count": v} for k, v in Counter(values).items()]
