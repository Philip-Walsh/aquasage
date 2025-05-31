import pytest
from fastapi.testclient import TestClient
from unittest.mock import patch, AsyncMock
import json


@pytest.mark.asyncio
class TestAPIEndpoints:
    """Test suite for API endpoints"""

    async def test_chat_endpoint(self, test_client: TestClient):
        """Test the chat endpoint"""
        # Arrange
        payload = {"content": "How do I adjust pH levels?"}

        # Act
        response = test_client.post("/chat", json=payload)

        # Assert
        assert response.status_code == 200
        data = response.json()
        assert "response" in data
        assert isinstance(data["response"], str)

    async def test_sensors_endpoint(self, test_client: TestClient):
        """Test the sensors endpoint"""
        # Act
        response = test_client.get("/sensors")

        # Assert
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, dict)
        assert all(key in data for key in [
                   "ph", "temperature", "dissolved_oxygen"])

    async def test_logs_endpoint(self, test_client: TestClient):
        """Test the logs endpoint"""
        # Act
        response = test_client.get("/logs")

        # Assert
        assert response.status_code == 200
        data = response.json()
        assert "logs" in data
        assert isinstance(data["logs"], list)

    async def test_add_log_endpoint(self, test_client: TestClient):
        """Test adding a new log entry"""
        # Arrange
        payload = {
            "type": "measurement",
            "data": {
                "ph": 7.2,
                "temperature": 24.5,
                "notes": "Test log entry"
            }
        }

        # Act
        response = test_client.post("/logs", json=payload)

        # Assert
        assert response.status_code == 200
        data = response.json()
        assert "timestamp" in data
        assert data["type"] == payload["type"]

    async def test_health_check(self, test_client: TestClient):
        """Test the health check endpoint"""
        # Act
        response = test_client.get("/health")

        # Assert
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "mode" in data


@pytest.mark.asyncio
class TestServiceIntegration:
    """Test suite for service integration"""

    async def test_chat_workflow_integration(self, chat_service, workflow_service):
        """Test integration between chat and workflow services"""
        # Arrange
        chat_prompt = "Create a workflow for pH adjustment"

        # Act
        chat_response = await chat_service.generate_response(chat_prompt)
        workflow_response = await workflow_service.generate_response(chat_response)

        # Assert
        assert isinstance(chat_response, str)
        assert isinstance(workflow_response, str)
        assert "graph" in workflow_response.lower(
        ) or "flowchart" in workflow_response.lower()

    async def test_error_propagation(self, chat_service, workflow_service):
        """Test error propagation between services"""
        # Arrange
        invalid_prompt = "x" * 10000  # Exceeds token limit

        # Act & Assert
        with pytest.raises(ValueError):
            await chat_service.generate_response(invalid_prompt)
            await workflow_service.generate_response(invalid_prompt)

    async def test_context_sharing(self, chat_service, workflow_service):
        """Test context sharing between services"""
        # Arrange
        context = {
            "system_state": {
                "ph": 7.5,
                "temperature": 24.0
            }
        }

        # Act
        chat_response = await chat_service.generate_response(
            "Analyze current system state",
            context=context
        )
        workflow_response = await workflow_service.generate_response(
            "Create workflow based on analysis",
            context={"analysis": chat_response}
        )

        # Assert
        assert isinstance(chat_response, str)
        assert isinstance(workflow_response, str)
        assert len(chat_response) > 0
        assert len(workflow_response) > 0
