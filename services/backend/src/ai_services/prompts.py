from typing import Dict, Any, Optional
from dataclasses import dataclass
import tiktoken
from functools import wraps
import logging
import time
from prometheus_client import Counter, Histogram

# Metrics
TOKEN_COUNTER = Counter('ai_tokens_total', 'Total tokens processed', [
                        'service', 'operation'])
RESPONSE_TIME = Histogram('ai_response_time_seconds',
                          'Response time in seconds', ['service', 'operation'])
ERROR_COUNTER = Counter('ai_errors_total', 'Total errors', [
                        'service', 'operation'])


@dataclass
class PromptTemplate:
    template: str
    max_tokens: int
    required_variables: list[str]
    description: str


class PromptManager:
    def __init__(self):
        self.encoding = tiktoken.encoding_for_model("gpt-4")
        self.templates: Dict[str, PromptTemplate] = {}
        self._setup_logging()

    def _setup_logging(self):
        self.logger = logging.getLogger('prompt_manager')
        self.logger.setLevel(logging.INFO)
        handler = logging.StreamHandler()
        formatter = logging.Formatter(
            '%(asctime)s - %(name)s - %(levelname)s - %(message)s')
        handler.setFormatter(formatter)
        self.logger.addHandler(handler)

    def register_template(self, name: str, template: PromptTemplate):
        """Register a new prompt template"""
        self.templates[name] = template
        self.logger.info(f"Registered template: {name}")

    def format_prompt(self, name: str, **kwargs) -> str:
        """Format a prompt template with the given variables"""
        if name not in self.templates:
            raise ValueError(f"Template {name} not found")

        template = self.templates[name]

        # Validate required variables
        missing_vars = [
            var for var in template.required_variables if var not in kwargs]
        if missing_vars:
            raise ValueError(f"Missing required variables: {missing_vars}")

        # Format the prompt
        formatted_prompt = template.template.format(**kwargs)

        # Count tokens
        token_count = len(self.encoding.encode(formatted_prompt))
        if token_count > template.max_tokens:
            raise ValueError(
                f"Prompt exceeds maximum token limit: {token_count} > {template.max_tokens}")

        self.logger.info(f"Formatted prompt {name} with {token_count} tokens")
        return formatted_prompt


def token_limit(max_tokens: int):
    """Decorator to enforce token limits"""
    def decorator(func):
        @wraps(func)
        async def wrapper(self, *args, **kwargs):
            encoding = tiktoken.encoding_for_model("gpt-4")
            # Try to get the prompt from kwargs or args
            prompt = kwargs.get('prompt')
            if prompt is None and len(args) > 0:
                # Try to find the first non-self argument
                for arg in args:
                    if isinstance(arg, str):
                        prompt = arg
                        break
                else:
                    # If no string found, just use the first non-self arg as string
                    if len(args) > 1:
                        prompt = str(args[1])
                    elif len(args) > 0:
                        prompt = str(args[0])
            if not isinstance(prompt, str):
                prompt = str(prompt)
            token_count = len(encoding.encode(prompt))
            if token_count > max_tokens:
                raise ValueError(
                    f"Input exceeds maximum token limit: {token_count} > {max_tokens}")
            return await func(self, *args, **kwargs)
        return wrapper
    return decorator


def monitor_ai_operation(service_name: str, operation: str):
    """Decorator to monitor AI operations with metrics and logging"""
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            start_time = time.time()
            try:
                result = await func(*args, **kwargs)
                RESPONSE_TIME.labels(service=service_name, operation=operation).observe(
                    time.time() - start_time)
                return result
            except Exception as e:
                ERROR_COUNTER.labels(service=service_name,
                                     operation=operation).inc()
                logging.error(f"Error in {service_name}.{operation}: {str(e)}")
                raise
        return wrapper
    return decorator
