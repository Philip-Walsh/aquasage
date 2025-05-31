from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import os
from typing import Dict, Any, Optional, List
from src.ai_services.chat_service import ChatAIService
from src.ai_services.config import ServiceConfig, ServiceMode
import logging
from datetime import datetime

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="AquaSage API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services based on environment
if os.getenv("MOCK_MODE", "false").lower() == "true":
    from mock_services import MockOpenAI, MockSupabase
    openai_service = MockOpenAI()
    supabase_service = MockSupabase()
else:
    # Initialize chat service
    chat_service = ChatAIService()


class Message(BaseModel):
    content: str


class LogEntry(BaseModel):
    type: str
    data: Dict[str, Any]


class ChatRequest(BaseModel):
    message: str


class MCPContext(BaseModel):
    type: str
    data: Dict[str, Any]


class MCPMessage(BaseModel):
    role: str
    content: str
    context: Optional[MCPContext] = None


class MCPRequest(BaseModel):
    messages: List[MCPMessage]
    context: Optional[List[MCPContext]] = None


class MCPResponse(BaseModel):
    message: MCPMessage
    context: Optional[List[MCPContext]] = None


@app.get("/")
async def root():
    return {"message": "Welcome to AquaSage API"}


@app.post("/api/chat")
async def chat(request: MCPRequest):
    try:
        if not request.messages:
            raise HTTPException(
                status_code=400, detail="Messages are required")

        # Get the last user message
        last_message = request.messages[-1]
        if last_message.role != "user":
            raise HTTPException(
                status_code=400, detail="Last message must be from user")

        logger.info(f"Received chat request: {last_message.content}")

        # Generate response
        response_content = await chat_service.generate_response(last_message.content)

        # Create response with context
        response_message = MCPMessage(
            role="assistant",
            content=response_content,
            context=MCPContext(
                type="response",
                data={
                    "timestamp": datetime.utcnow().isoformat(),
                    "model": "aquasage-ai",
                    "context_type": "aquaponics"
                }
            )
        )

        logger.info(f"Generated response: {response_content}")
        return MCPResponse(
            message=response_message,
            context=[
                MCPContext(
                    type="system",
                    data={
                        "timestamp": datetime.utcnow().isoformat(),
                        "version": "1.0.0"
                    }
                )
            ]
        )
    except Exception as e:
        logger.error(f"Error in chat endpoint: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/analyze")
async def analyze(request: Request):
    try:
        data = await request.json()
        system_data = data.get("data")
        if not system_data:
            raise HTTPException(
                status_code=400, detail="System data is required")

        logger.info(f"Received analysis request for data: {system_data}")
        analysis = await chat_service.analyze_data(system_data)
        return analysis
    except Exception as e:
        logger.error(f"Error in analyze endpoint: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/sensors")
async def get_sensor_data():
    try:
        if os.getenv("MOCK_MODE", "false").lower() == "true":
            data = supabase_service.get_sensor_data()
        else:
            # TODO: Implement real sensor data retrieval
            data = {"error": "Real sensor data integration coming soon!"}
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/logs")
async def get_logs(limit: Optional[int] = 10):
    try:
        if os.getenv("MOCK_MODE", "false").lower() == "true":
            logs = supabase_service.get_logs(limit)
        else:
            # TODO: Implement real log retrieval
            logs = []
        return {"logs": logs}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/logs")
async def add_log(log_entry: LogEntry):
    try:
        if os.getenv("MOCK_MODE", "false").lower() == "true":
            new_log = supabase_service.add_log(log_entry.dict())
        else:
            # TODO: Implement real log creation
            new_log = {"error": "Real log creation coming soon!"}
        return new_log
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "mode": "development" if os.getenv("MOCK_MODE", "false").lower() == "true" else "production"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
