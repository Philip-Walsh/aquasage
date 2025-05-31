from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional


class BaseAIService(ABC):
    """Base class for all AI services"""

    @abstractmethod
    async def generate_response(self, prompt: str, context: Optional[Dict[str, Any]] = None) -> str:
        """Generate a response based on the prompt and optional context"""
        pass

    @abstractmethod
    async def generate_structured_response(self, prompt: str, schema: Dict[str, Any]) -> Dict[str, Any]:
        """Generate a structured response following the provided schema"""
        pass

    @abstractmethod
    async def analyze_data(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze provided data and return insights"""
        pass
