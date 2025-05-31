from typing import Any, Dict, List, Optional
from langchain.chat_models import ChatOpenAI
from .base import BaseAIService
from .prompts import PromptManager, PromptTemplate, token_limit, monitor_ai_operation


class WorkflowAIService(BaseAIService):
    """Service for generating and managing workflows using Mermaid diagrams"""

    def __init__(self, model_name: str = "gpt-4"):
        self.llm = ChatOpenAI(model_name=model_name)
        self.prompt_manager = PromptManager()
        self._register_templates()

    def _register_templates(self):
        """Register prompt templates"""
        self.prompt_manager.register_template(
            "workflow_diagram",
            PromptTemplate(
                template="""Generate a Mermaid diagram for the following workflow:
                {description}
                
                The diagram should be in Mermaid syntax and should include:
                1. Clear node definitions
                2. Proper flow direction
                3. Appropriate styling
                4. Descriptive labels
                
                Return only the Mermaid diagram code.""",
                max_tokens=3000,
                required_variables=["description"],
                description="Workflow diagram generation template"
            )
        )

        self.prompt_manager.register_template(
            "workflow_analysis",
            PromptTemplate(
                template="""Analyze the following workflow:
                {workflow_data}
                
                Provide insights on:
                1. Efficiency
                2. Potential bottlenecks
                3. Optimization opportunities
                4. Best practices compliance""",
                max_tokens=4000,
                required_variables=["workflow_data"],
                description="Workflow analysis template"
            )
        )

    @token_limit(max_tokens=4000)
    @monitor_ai_operation(service_name="workflow", operation="generate_response")
    async def generate_response(self, prompt: str, context: Optional[Dict[str, Any]] = None) -> str:
        """Generate a workflow diagram"""
        formatted_prompt = self.prompt_manager.format_prompt(
            "workflow_diagram",
            description=prompt
        )
        response = self.llm.predict(formatted_prompt)
        return response

    @token_limit(max_tokens=4000)
    @monitor_ai_operation(service_name="workflow", operation="generate_structured_response")
    async def generate_structured_response(self, prompt: str, schema: Dict[str, Any]) -> Dict[str, Any]:
        """Generate a structured workflow with metadata"""
        # TODO: Implement structured workflow generation with schema validation
        return {"error": "Not implemented"}

    @token_limit(max_tokens=4000)
    @monitor_ai_operation(service_name="workflow", operation="analyze_data")
    async def analyze_data(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze workflow data and suggest improvements"""
        formatted_prompt = self.prompt_manager.format_prompt(
            "workflow_analysis",
            workflow_data=data
        )
        response = self.llm.predict(formatted_prompt)
        return {"analysis": response}
