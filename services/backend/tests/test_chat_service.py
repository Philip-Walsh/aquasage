import pytest
from unittest.mock import AsyncMock, MagicMock
from src.ai_services.chat_service import ChatAIService
from src.ai_services.config import ServiceConfig, ServiceMode


@pytest.mark.asyncio
class TestChatService:
    """Test suite for ChatAIService"""

    async def test_generate_response(self, chat_service: ChatAIService, mock_openai: AsyncMock):
        """Test basic response generation"""
        # Arrange
        prompt = "How do I adjust pH levels?"
        mock_openai.chat.completions.create.return_value = MagicMock(
            choices=[MagicMock(message=MagicMock(content="Test response"))]
        )

        # Act
        response = await chat_service.generate_response(prompt)

        # Assert
        assert response == "Test response"
        mock_openai.chat.completions.create.assert_called_once()

    async def test_generate_response_with_context(self, chat_service: ChatAIService):
        """Test response generation with context"""
        # Arrange
        prompt = "How do I adjust pH levels?"
        context = {"current_ph": 7.5}

        # Act
        response = await chat_service.generate_response(prompt, context)

        # Assert
        assert isinstance(response, str)
        assert len(response) > 0

    async def test_token_limit(self, chat_service: ChatAIService):
        """Test token limit enforcement"""
        # Arrange
        long_prompt = "x" * 10000  # Exceeds token limit

        # Act & Assert
        with pytest.raises(ValueError, match="Input exceeds maximum token limit"):
            await chat_service.generate_response(long_prompt)

    async def test_analyze_data(self, chat_service: ChatAIService):
        """Test data analysis functionality"""
        # Arrange
        data = {
            "ph": 7.5,
            "temperature": 24.0,
            "dissolved_oxygen": 6.2
        }

        # Act
        result = await chat_service.analyze_data(data)

        # Assert
        assert isinstance(result, dict)
        assert "analysis" in result
        assert isinstance(result["analysis"], str)

    async def test_memory_persistence(self, chat_service: ChatAIService):
        """Test conversation memory persistence"""
        # Arrange
        prompt1 = "What is the ideal pH range?"
        prompt2 = "How do I achieve that?"

        # Act
        response1 = await chat_service.generate_response(prompt1)
        response2 = await chat_service.generate_response(prompt2)

        # Assert
        assert isinstance(response1, str)
        assert isinstance(response2, str)
        assert len(chat_service.memory.buffer) > 0

    async def test_error_handling(self, chat_service: ChatAIService, mock_openai: AsyncMock):
        """Test error handling"""
        # Arrange
        mock_openai.chat.completions.create.side_effect = Exception(
            "API Error")

        # Act & Assert
        with pytest.raises(Exception):
            await chat_service.generate_response("Test prompt")

    async def test_structured_response(self, chat_service: ChatAIService):
        """Test structured response generation"""
        # Arrange
        prompt = "What are the current system parameters?"
        schema = {
            "type": "object",
            "properties": {
                "ph": {"type": "number"},
                "temperature": {"type": "number"},
                "recommendations": {"type": "array", "items": {"type": "string"}}
            }
        }

        # Act
        result = await chat_service.generate_structured_response(prompt, schema)

        # Assert
        assert isinstance(result, dict)
        assert "error" in result  # Since it's not implemented yet
