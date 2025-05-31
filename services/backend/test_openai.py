import os
from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables
load_dotenv()

# Get API key from environment variable
api_key = os.getenv('OPENAI_API_KEY')

if not api_key:
    print("Error: OPENAI_API_KEY not found in environment variables")
    exit(1)

# Initialize OpenAI client
client = OpenAI(api_key=api_key)

# Test the API with a simple completion
try:
    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Hello, are you working?"}
        ]
    )
    print("API Test Successful!")
    print("Response:", response.choices[0].message.content)
except Exception as e:
    print("Error testing API:", str(e))
