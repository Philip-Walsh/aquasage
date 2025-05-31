import pytest
import asyncio
from typing import AsyncGenerator, Generator
from fastapi.testclient import TestClient
from unittest.mock import AsyncMock, MagicMock
import os
from datetime import datetime

from src.main import app
from src.ai_services.config import ServiceConfig, ServiceMode
from src.ai_services.chat_service import ChatAIService
from src.ai_services.workflow_service import WorkflowAIService

# Test configuration


@pytest.fixture(scope="session")
def event_loop() -> Generator:
    """Create an instance of the default event loop for each test case."""
    loop = asyncio.get_event_loop_policy().new_event_loop()
    yield loop
    loop.close()


@pytest.fixture(scope="session")
def test_config() -> ServiceConfig:
    """Create a test configuration."""
    return ServiceConfig(
        mode=ServiceMode.DEVELOPMENT,
        model_name="gpt-3.5-turbo",
        max_tokens=4000,
        temperature=0.7,
        api_key="test-key"
    )


@pytest.fixture
def mock_openai() -> AsyncMock:
    """Create a mock OpenAI client."""
    mock = AsyncMock()
    mock.chat.completions.create.return_value = MagicMock(
        choices=[MagicMock(message=MagicMock(content="Test response"))]
    )
    return mock


@pytest.fixture
def mock_logger() -> MagicMock:
    """Create a mock logger."""
    return MagicMock()


@pytest.fixture
async def chat_service(test_config: ServiceConfig, mock_openai: AsyncMock) -> AsyncGenerator[ChatAIService, None]:
    """Create a chat service instance for testing."""
    service = ChatAIService(config=test_config)
    service.llm = mock_openai
    yield service


@pytest.fixture
async def workflow_service(test_config: ServiceConfig, mock_openai: AsyncMock) -> AsyncGenerator[WorkflowAIService, None]:
    """Create a workflow service instance for testing."""
    service = WorkflowAIService(config=test_config)
    service.llm = mock_openai
    yield service


@pytest.fixture
def test_client() -> Generator:
    """Create a test client for the FastAPI application."""
    with TestClient(app) as client:
        yield client


@pytest.fixture
def test_request_id() -> str:
    """Generate a unique request ID for testing."""
    return f"test-{datetime.utcnow().isoformat()}"
