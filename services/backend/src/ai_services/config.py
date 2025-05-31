from typing import Dict, Any, Optional
from dataclasses import dataclass
from enum import Enum
import os
from functools import lru_cache


class ServiceMode(Enum):
    MOCK = "mock"
    DEVELOPMENT = "development"
    PRODUCTION = "production"


@dataclass
class ServiceConfig:
    mode: ServiceMode
    model_name: str
    max_tokens: int
    temperature: float
    api_key: Optional[str] = None


class ConfigManager:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance._initialize()
        return cls._instance

    def _initialize(self):
        self.mode = ServiceMode(os.getenv("SERVICE_MODE", "development"))
        self.configs: Dict[str, ServiceConfig] = {}
        self._load_configs()

    def _load_configs(self):
        # Chat service config
        self.configs["chat"] = ServiceConfig(
            mode=self.mode,
            model_name=os.getenv("CHAT_MODEL", "gpt-3.5-turbo"),
            max_tokens=int(os.getenv("CHAT_MAX_TOKENS", "4000")),
            temperature=float(os.getenv("CHAT_TEMPERATURE", "0.7")),
            api_key=os.getenv("OPENAI_API_KEY")
        )

        # Workflow service config
        self.configs["workflow"] = ServiceConfig(
            mode=self.mode,
            model_name=os.getenv("WORKFLOW_MODEL", "gpt-4"),
            max_tokens=int(os.getenv("WORKFLOW_MAX_TOKENS", "4000")),
            temperature=float(os.getenv("WORKFLOW_TEMPERATURE", "0.5")),
            api_key=os.getenv("OPENAI_API_KEY")
        )

    @lru_cache(maxsize=1)
    def get_config(self, service_name: str) -> ServiceConfig:
        if service_name not in self.configs:
            raise ValueError(
                f"Configuration not found for service: {service_name}")
        return self.configs[service_name]


def inject_config(service_name: str):
    """Decorator to inject service configuration"""
    def decorator(cls):
        original_init = cls.__init__

        def new_init(self, *args, **kwargs):
            config = ConfigManager().get_config(service_name)
            kwargs['config'] = config
            original_init(self, *args, **kwargs)

        cls.__init__ = new_init
        return cls
    return decorator
