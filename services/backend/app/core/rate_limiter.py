from datetime import datetime, timedelta
from typing import Optional, Tuple
import redis
from fastapi import HTTPException, Request
from fastapi.responses import JSONResponse


class RateLimiter:
    def __init__(self, redis_url: str = "redis://localhost:6379"):
        self.redis = redis.from_url(redis_url)
        self.window_size = 60  # 1 minute window
        self.max_requests = 10  # max requests per window

    async def check_rate_limit(self, request: Request) -> Tuple[bool, Optional[int]]:
        """
        Check if the request is within rate limits.
        Returns (is_allowed, seconds_until_reset)
        """
        # Get client identifier (IP + user agent)
        client_id = f"{request.client.host}:{request.headers.get('user-agent', '')}"

        # Get current timestamp
        now = datetime.utcnow()
        window_key = f"rate_limit:{client_id}:{now.strftime('%Y%m%d%H%M')}"

        # Get current count
        current = self.redis.get(window_key)
        if current is None:
            current = 0
        else:
            current = int(current)

        # Check if limit exceeded
        if current >= self.max_requests:
            # Calculate time until reset
            next_window = (now + timedelta(minutes=1)
                           ).replace(second=0, microsecond=0)
            seconds_until_reset = int((next_window - now).total_seconds())
            return False, seconds_until_reset

        # Increment counter
        self.redis.incr(window_key)
        self.redis.expire(window_key, self.window_size)

        return True, None

    async def rate_limit_middleware(self, request: Request, call_next):
        """
        FastAPI middleware for rate limiting
        """
        is_allowed, reset_in = await self.check_rate_limit(request)

        if not is_allowed:
            return JSONResponse(
                status_code=429,
                content={
                    "error": "Rate limit exceeded",
                    "retry_after": reset_in
                },
                headers={
                    "Retry-After": str(reset_in),
                    "X-RateLimit-Limit": str(self.max_requests),
                    "X-RateLimit-Remaining": "0",
                    "X-RateLimit-Reset": str(reset_in)
                }
            )

        response = await call_next(request)

        # Add rate limit headers
        response.headers["X-RateLimit-Limit"] = str(self.max_requests)
        response.headers["X-RateLimit-Remaining"] = str(
            self.max_requests -
            int(self.redis.get(
                f"rate_limit:{request.client.host}:{datetime.utcnow().strftime('%Y%m%d%H%M')}") or 0)
        )

        return response
