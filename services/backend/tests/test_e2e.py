import pytest
from fastapi.testclient import TestClient
import json
import asyncio
from datetime import datetime, timedelta


@pytest.mark.asyncio
class TestEndToEnd:
    """End-to-end test suite for AquaSage"""

    async def test_complete_system_interaction(self, test_client: TestClient):
        """Test a complete user interaction flow"""
        # 1. Check system health
        health_response = test_client.get("/health")
        assert health_response.status_code == 200
        assert health_response.json()["status"] == "healthy"

        # 2. Get initial sensor readings
        sensors_response = test_client.get("/sensors")
        assert sensors_response.status_code == 200
        initial_sensors = sensors_response.json()
        assert all(key in initial_sensors for key in [
                   "ph", "temperature", "dissolved_oxygen"])

        # 3. Add a log entry
        log_entry = {
            "type": "measurement",
            "data": {
                "ph": 7.2,
                "temperature": 24.5,
                "notes": "Initial system check"
            }
        }
        log_response = test_client.post("/logs", json=log_entry)
        assert log_response.status_code == 200
        assert "timestamp" in log_response.json()

        # 4. Ask for system analysis
        chat_response = test_client.post("/chat", json={
            "content": "Analyze current system state and suggest improvements"
        })
        assert chat_response.status_code == 200
        analysis = chat_response.json()["response"]
        assert isinstance(analysis, str)
        assert len(analysis) > 0

        # 5. Request a workflow
        workflow_response = test_client.post("/chat", json={
            "content": "Create a workflow for pH adjustment based on current readings"
        })
        assert workflow_response.status_code == 200
        workflow = workflow_response.json()["response"]
        assert isinstance(workflow, str)
        assert "graph" in workflow.lower() or "flowchart" in workflow.lower()

        # 6. Verify logs were updated
        logs_response = test_client.get("/logs")
        assert logs_response.status_code == 200
        logs = logs_response.json()["logs"]
        assert len(logs) > 0
        assert any(log["type"] == "measurement" for log in logs)

    async def test_error_handling_flow(self, test_client: TestClient):
        """Test system behavior under error conditions"""
        # 1. Test invalid sensor data
        invalid_sensor = {
            "type": "measurement",
            "data": {
                "ph": 999,  # Invalid pH value
                "temperature": -50,  # Invalid temperature
                "notes": "Invalid data test"
            }
        }
        response = test_client.post("/logs", json=invalid_sensor)
        # Either accepted with validation or rejected
        assert response.status_code in [200, 400]

        # 2. Test chat with invalid input
        response = test_client.post("/chat", json={
            "content": "x" * 10000  # Exceeds token limit
        })
        # Bad request or payload too large
        assert response.status_code in [400, 413]

        # 3. Test invalid endpoint
        response = test_client.get("/nonexistent")
        assert response.status_code == 404

    async def test_concurrent_operations(self, test_client: TestClient):
        """Test system behavior under concurrent load"""
        # Create multiple concurrent requests
        async def make_request():
            return test_client.get("/sensors")

        # Make 5 concurrent requests
        tasks = [make_request() for _ in range(5)]
        responses = await asyncio.gather(*tasks)

        # Verify all requests succeeded
        for response in responses:
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, dict)
            assert all(key in data for key in [
                       "ph", "temperature", "dissolved_oxygen"])

    async def test_data_persistence(self, test_client: TestClient):
        """Test data persistence across multiple operations"""
        # 1. Add initial log
        initial_log = {
            "type": "measurement",
            "data": {
                "ph": 7.0,
                "temperature": 25.0,
                "notes": "Initial measurement"
            }
        }
        test_client.post("/logs", json=initial_log)

        # 2. Add follow-up log
        followup_log = {
            "type": "measurement",
            "data": {
                "ph": 7.2,
                "temperature": 25.5,
                "notes": "Follow-up measurement"
            }
        }
        test_client.post("/logs", json=followup_log)

        # 3. Verify logs are in chronological order
        logs_response = test_client.get("/logs")
        assert logs_response.status_code == 200
        logs = logs_response.json()["logs"]

        # Find our test logs
        test_logs = [log for log in logs if log["type"] == "measurement" and
                     "measurement" in log["data"].get("notes", "")]

        if len(test_logs) >= 2:
            # Verify chronological order
            timestamps = [datetime.fromisoformat(
                log["timestamp"]) for log in test_logs]
            assert timestamps[0] <= timestamps[1]

    async def test_system_recovery(self, test_client: TestClient):
        """Test system recovery after errors"""
        # 1. Make a valid request
        valid_response = test_client.get("/health")
        assert valid_response.status_code == 200

        # 2. Make an invalid request
        invalid_response = test_client.post("/chat", json={
            "content": "x" * 10000  # Exceeds token limit
        })
        assert invalid_response.status_code in [400, 413]

        # 3. Verify system still works after error
        recovery_response = test_client.get("/health")
        assert recovery_response.status_code == 200
        assert recovery_response.json()["status"] == "healthy"

        # 4. Verify we can still make valid requests
        chat_response = test_client.post("/chat", json={
            "content": "Test system recovery"
        })
        assert chat_response.status_code == 200
        assert "response" in chat_response.json()
