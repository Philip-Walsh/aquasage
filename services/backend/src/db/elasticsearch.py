from elasticsearch import AsyncElasticsearch
from datetime import datetime
from typing import List, Dict, Any, Optional
from .config import get_es

# Elasticsearch index mapping
LOG_INDEX_MAPPING = {
    "mappings": {
        "properties": {
            "timestamp": {"type": "date"},
            "type": {"type": "keyword"},
            "data": {"type": "object"},
            "source": {"type": "keyword"},
            "user_id": {"type": "keyword"},
            "ph": {"type": "float"},
            "temperature": {"type": "float"},
            "dissolved_oxygen": {"type": "float"},
            "error_type": {"type": "keyword"},
            "error_message": {"type": "text"},
            "workflow_id": {"type": "keyword"},
            "workflow_status": {"type": "keyword"}
        }
    },
    "settings": {
        "number_of_shards": 1,
        "number_of_replicas": 1
    }
}


class ElasticsearchLogRepository:
    """Repository for handling log entries in Elasticsearch"""

    def __init__(self, index_name: str = "aquasage_logs"):
        self.index_name = index_name
        self.es = None

    async def init(self):
        """Initialize Elasticsearch connection and create index if it doesn't exist"""
        self.es = await get_es()
        if not await self.es.indices.exists(index=self.index_name):
            await self.es.indices.create(
                index=self.index_name,
                body=LOG_INDEX_MAPPING
            )

    async def add_log(self, log_entry: Dict[str, Any]) -> str:
        """Add a new log entry"""
        if not self.es:
            await self.init()

        # Ensure timestamp is in ISO format
        if isinstance(log_entry.get("timestamp"), datetime):
            log_entry["timestamp"] = log_entry["timestamp"].isoformat()

        response = await self.es.index(
            index=self.index_name,
            document=log_entry
        )
        return response["_id"]

    async def get_logs(
        self,
        start_time: Optional[datetime] = None,
        end_time: Optional[datetime] = None,
        log_type: Optional[str] = None,
        user_id: Optional[str] = None,
        size: int = 100,
        from_: int = 0
    ) -> List[Dict[str, Any]]:
        """Get logs with filtering options"""
        if not self.es:
            await self.init()

        query = {"bool": {"must": []}}

        # Add time range filter
        if start_time or end_time:
            time_range = {}
            if start_time:
                time_range["gte"] = start_time.isoformat()
            if end_time:
                time_range["lte"] = end_time.isoformat()
            query["bool"]["must"].append({"range": {"timestamp": time_range}})

        # Add type filter
        if log_type:
            query["bool"]["must"].append({"term": {"type": log_type}})

        # Add user filter
        if user_id:
            query["bool"]["must"].append({"term": {"user_id": user_id}})

        response = await self.es.search(
            index=self.index_name,
            body={
                "query": query,
                "sort": [{"timestamp": "desc"}],
                "size": size,
                "from": from_
            }
        )

        return [hit["_source"] for hit in response["hits"]["hits"]]

    async def search_logs(
        self,
        query: str,
        fields: List[str] = None,
        size: int = 100
    ) -> List[Dict[str, Any]]:
        """Search logs using full-text search"""
        if not self.es:
            await self.init()

        if fields is None:
            fields = ["data.*", "error_message", "workflow_status"]

        response = await self.es.search(
            index=self.index_name,
            body={
                "query": {
                    "multi_match": {
                        "query": query,
                        "fields": fields,
                        "type": "best_fields"
                    }
                },
                "sort": [{"timestamp": "desc"}],
                "size": size
            }
        )

        return [hit["_source"] for hit in response["hits"]["hits"]]

    async def get_aggregations(
        self,
        field: str,
        start_time: Optional[datetime] = None,
        end_time: Optional[datetime] = None
    ) -> Dict[str, Any]:
        """Get aggregations for a specific field"""
        if not self.es:
            await self.init()

        query = {"bool": {"must": []}}

        # Add time range filter
        if start_time or end_time:
            time_range = {}
            if start_time:
                time_range["gte"] = start_time.isoformat()
            if end_time:
                time_range["lte"] = end_time.isoformat()
            query["bool"]["must"].append({"range": {"timestamp": time_range}})

        response = await self.es.search(
            index=self.index_name,
            body={
                "query": query,
                "aggs": {
                    "field_agg": {
                        "terms": {
                            "field": field,
                            "size": 100
                        }
                    }
                },
                "size": 0
            }
        )

        return response["aggregations"]["field_agg"]["buckets"]
