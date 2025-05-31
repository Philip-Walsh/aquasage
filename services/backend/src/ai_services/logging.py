import structlog
import logging
import time
from functools import wraps
from typing import Any, Callable, Optional
from contextvars import ContextVar
import json
from datetime import datetime

# Context variables for request tracking
request_id = ContextVar('request_id', default=None)
service_name = ContextVar('service_name', default=None)


class StructuredLogger:
    def __init__(self):
        structlog.configure(
            processors=[
                structlog.processors.TimeStamper(fmt="iso"),
                structlog.processors.StackInfoRenderer(),
                structlog.processors.format_exc_info,
                structlog.processors.JSONRenderer()
            ],
            context_class=dict,
            logger_factory=structlog.PrintLoggerFactory(),
            wrapper_class=structlog.BoundLogger,
            cache_logger_on_first_use=True,
        )
        self.logger = structlog.get_logger()

    def bind_context(self, **kwargs):
        """Bind context variables to the logger"""
        return self.logger.bind(**kwargs)

    def log_event(self, event: str, **kwargs):
        """Log an event with context"""
        context = {
            "request_id": request_id.get(),
            "service": service_name.get(),
            "timestamp": datetime.utcnow().isoformat(),
            **kwargs
        }
        self.logger.info(event, **context)

    def log_error(self, event: str, error: Exception, **kwargs):
        """Log an error with context"""
        context = {
            "request_id": request_id.get(),
            "service": service_name.get(),
            "timestamp": datetime.utcnow().isoformat(),
            "error_type": type(error).__name__,
            "error_message": str(error),
            **kwargs
        }
        self.logger.error(event, **context)


def log_operation(operation: str):
    """Decorator to log operation execution with timing"""
    def decorator(func: Callable):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            start_time = time.time()
            logger = StructuredLogger()

            try:
                # Extract service name from self if available
                svc_name = getattr(
                    args[0], '__class__').__name__ if args else "unknown"
                service_name.set(svc_name)

                # Log operation start
                logger.log_event(
                    f"{operation}_start",
                    operation=operation,
                    args=json.dumps(str(args)),
                    kwargs=json.dumps(str(kwargs))
                )

                result = await func(*args, **kwargs)

                # Log operation success
                logger.log_event(
                    f"{operation}_success",
                    operation=operation,
                    duration=time.time() - start_time
                )

                return result

            except Exception as e:
                # Log operation error
                logger.log_error(
                    f"{operation}_error",
                    error=e,
                    duration=time.time() - start_time
                )
                raise

        return wrapper
    return decorator


def with_request_id(request_id_value: str):
    """Decorator to set request ID in context"""
    def decorator(func: Callable):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            token = request_id.set(request_id_value)
            try:
                return await func(*args, **kwargs)
            finally:
                request_id.reset(token)
        return wrapper
    return decorator
