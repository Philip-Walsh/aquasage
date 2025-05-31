import asyncio
from src.ai_services.chat_service import ChatAIService


async def test_chat():
    # Initialize chat service
    chat_service = ChatAIService()

    # Test response generation
    response = await chat_service.generate_response(
        "What are the key factors to consider in an aquaponics system?"
    )
    print("\nResponse:", response)

    # Test data analysis
    data = {
        "ph": 6.5,
        "temperature": 24,
        "ammonia": 0.5,
        "nitrite": 0.1,
        "nitrate": 20
    }
    analysis = await chat_service.analyze_data(data)
    print("\nAnalysis:", analysis["analysis"])

if __name__ == "__main__":
    asyncio.run(test_chat())
