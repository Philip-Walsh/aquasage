from typing import Any, Dict, List, Optional
from langchain_community.chat_models import ChatOpenAI
from langchain.chains import ConversationChain
from langchain.memory import ConversationBufferMemory
from .base import BaseAIService
from .prompts import PromptManager, PromptTemplate, token_limit
from .config import inject_config, ServiceConfig
from .logging import log_operation, with_request_id, StructuredLogger


@inject_config("chat")
class ChatAIService(BaseAIService):
    """Service for handling conversational AI using LangChain"""

    def __init__(self, config: ServiceConfig):
        self.config = config
        self.llm = ChatOpenAI(
            model_name=config.model_name,
            temperature=config.temperature,
            openai_api_key=config.api_key
        )
        self.memory = ConversationBufferMemory(
            max_token_limit=config.max_tokens,
            return_messages=True
        )
        self.conversation = ConversationChain(
            llm=self.llm,
            memory=self.memory,
            verbose=True
        )
        self.prompt_manager = PromptManager()
        self.logger = StructuredLogger()
        self._register_templates()

    def _register_templates(self):
        """Register prompt templates"""
        self.prompt_manager.register_template(
            "general_chat",
            PromptTemplate(
                template="""You are AquaSage, an AI assistant for aquaponics systems.
                Previous conversation: {history}
                Human: {input}
                Assistant:""",
                max_tokens=4000,
                required_variables=["history", "input"],
                description="General conversation template"
            )
        )

        self.prompt_manager.register_template(
            "system_analysis",
            PromptTemplate(
                template="""Analyze the following aquaponics system data:
                {system_data}
                
                Provide insights and recommendations based on this data.
                Focus on: {focus_areas}""",
                max_tokens=4000,
                required_variables=["system_data", "focus_areas"],
                description="System analysis template"
            )
        )

    @token_limit(max_tokens=4000)
    @log_operation("generate_response")
    @with_request_id("chat_response")
    async def generate_response(self, prompt: str, context: Optional[Dict[str, Any]] = None) -> str:
        """Generate a conversational response"""
        try:
            history = self.memory.buffer
            formatted_prompt = self.prompt_manager.format_prompt(
                "general_chat",
                history=history,
                input=prompt
            )

            self.logger.log_event(
                "generating_response",
                prompt_length=len(prompt),
                history_length=len(history)
            )

            response = self.conversation.predict(input=formatted_prompt)
            return response
        except ValueError as e:
            if "exceeds maximum token limit" in str(e):
                # Clear memory if token limit is exceeded
                self.memory.clear()
                # Retry with fresh memory
                return await self.generate_response(prompt, context)
            raise e

    @token_limit(max_tokens=4000)
    @log_operation("generate_structured_response")
    @with_request_id("chat_structured")
    async def generate_structured_response(self, prompt: str, schema: Dict[str, Any]) -> Dict[str, Any]:
        """Generate a structured response for specific queries"""
        # TODO: Implement structured response generation with schema validation
        return {"error": "Not implemented"}

    @token_limit(max_tokens=4000)
    @log_operation("analyze_data")
    @with_request_id("chat_analysis")
    async def analyze_data(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze conversation data"""
        formatted_prompt = self.prompt_manager.format_prompt(
            "system_analysis",
            system_data=data,
            focus_areas=["water quality", "system health",
                         "optimization opportunities"]
        )

        self.logger.log_event(
            "analyzing_data",
            data_keys=list(data.keys())
        )

        response = self.conversation.predict(input=formatted_prompt)
        return {"analysis": response}
