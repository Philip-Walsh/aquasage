from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from .core.rate_limiter import RateLimiter
from .core.config import settings

app = FastAPI(title="AI Aquaponics API")

# Initialize rate limiter
rate_limiter = RateLimiter(redis_url=settings.REDIS_URL)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add rate limiting middleware


@app.middleware("http")
async def rate_limit_middleware(request: Request, call_next):
    return await rate_limiter.rate_limit_middleware(request, call_next)

# ... rest of your routes and middleware ...
