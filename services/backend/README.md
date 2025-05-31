# AquaSage Backend

The backend service for AquaSage, built with FastAPI, Python, and Langchain.

## Features

- 🚀 FastAPI for high-performance API endpoints
- 🤖 Langchain integration for AI-powered features
- 🔒 JWT authentication
- 📊 PostgreSQL database integration
- 📝 OpenAPI documentation
- 🔄 WebSocket support for real-time updates
- 🧪 Comprehensive test coverage

## Development

### Prerequisites

- Python 3.9+
- PostgreSQL
- OpenAI API key

### Setup

1. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Linux/Mac
   # or
   .\venv\Scripts\activate  # Windows
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Start the development server:
   ```bash
   uvicorn main:app --reload
   ```

5. Access the API documentation at http://localhost:8000/docs

### Building for Production

```bash
docker build -t aquasage-backend .
```

### Running in Production

```bash
docker run -p 8000:8000 aquasage-backend
```

## Project Structure

```
backend/
├── src/
│   ├── api/           # API endpoints
│   ├── core/          # Core functionality
│   ├── db/            # Database models and migrations
│   ├── services/      # Business logic
│   └── utils/         # Utility functions
├── tests/             # Test files
├── alembic/           # Database migrations
└── requirements.txt   # Dependencies
```

## Environment Variables

Required environment variables:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/aquasage
OPENAI_API_KEY=your-api-key
JWT_SECRET=your-secret-key
```

## API Documentation

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Available Scripts

- `uvicorn main:app --reload` - Start development server
- `pytest` - Run tests
- `alembic upgrade head` - Run database migrations
- `black .` - Format code
- `isort .` - Sort imports

## Contributing

1. Follow PEP 8 style guide
2. Write tests for new features
3. Update API documentation
4. Use type hints
5. Write meaningful commit messages

## License

This project is licensed under the MIT License.

## Poetry Environment Setup

This project uses [Poetry](https://python-poetry.org/) for dependency and environment management.

### 1. Install Poetry (if not already installed)
```bash
curl -sSL https://install.python-poetry.org | python3 -
# Or: pip install --user poetry
```

### 2. Set up the environment and install dependencies
```bash
cd services/backend
poetry install
```

### 3. (Optional) Use Python 3.12 for best compatibility
If you have multiple Python versions, you can tell Poetry to use Python 3.12:
```bash
poetry env use python3.12
poetry install
```

### 4. Run scripts and tests
To run a script (e.g., `test_chat.py`) in the Poetry environment:
```bash
PYTHONPATH=. poetry run python test_chat.py
```
Or, enter the Poetry shell for interactive work:
```bash
poetry shell
PYTHONPATH=. python test_chat.py
```

## Troubleshooting
- If you see errors about Python version or missing dependencies, make sure your `pyproject.toml` has `python = ">=3.9,<3.13"` and you are using Python 3.12 or lower.
- If you change dependencies, run `poetry install` again.

## Main Dependencies
- fastapi
- python-dotenv
- openai
- langchain
- langchain-community
- pytest (for development)

---

For more details, see the main project README.

## Database Integration

The AquaSage backend supports multiple database backends for logging and data storage:

- SQLite (default, good for development)
- PostgreSQL (recommended for production)
- Elasticsearch (for advanced search and analytics)

### Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure your database in `.env`:

For SQLite (default):
```env
DB_TYPE=sqlite
DB_NAME=aquasage
```

For PostgreSQL:
```env
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=aquasage
DB_USER=your_user
DB_PASSWORD=your_password
```

For Elasticsearch:
```env
DB_TYPE=elasticsearch
ES_HOST=localhost
ES_PORT=9200
ES_USERNAME=elastic  # Optional
ES_PASSWORD=your_password  # Optional
```

3. Initialize the database:
```bash
python -m src.db.init_db
```

### Usage Examples

#### Basic Logging

```python
from src.db.repository import LogRepository
from src.db.config import get_db
from datetime import datetime

# Initialize repository
log_repo = LogRepository()

# Add a measurement log
async def log_measurement(ph: float, temperature: float, user_id: str):
    await log_repo.add_log(
        db=next(get_db()),  # For SQL databases
        log_type="measurement",
        data={
            "ph": ph,
            "temperature": temperature,
            "notes": "Regular measurement"
        },
        user_id=user_id,
        ph=ph,
        temperature=temperature
    )

# Add a system log
async def log_system_event(event: str, details: dict):
    await log_repo.add_log(
        db=next(get_db()),
        log_type="system",
        data={
            "event": event,
            "details": details
        },
        source="system"
    )

# Add an error log
async def log_error(error_type: str, message: str, user_id: str = None):
    await log_repo.add_log(
        db=next(get_db()),
        log_type="error",
        data={"message": message},
        error_type=error_type,
        error_message=message,
        user_id=user_id
    )
```

#### Querying Logs

```python
# Get recent measurements
async def get_recent_measurements(user_id: str, limit: int = 10):
    return await log_repo.get_logs(
        db=next(get_db()),
        log_type="measurement",
        user_id=user_id,
        size=limit
    )

# Get logs within a time range
async def get_logs_in_range(start_time: datetime, end_time: datetime):
    return await log_repo.get_logs(
        db=next(get_db()),
        start_time=start_time,
        end_time=end_time
    )

# Search logs
async def search_logs(query: str):
    return await log_repo.search_logs(
        db=next(get_db()),
        query=query,
        fields=["data.*", "error_message", "workflow_status"]
    )

# Get aggregations
async def get_measurement_stats():
    return await log_repo.get_aggregations(
        db=next(get_db()),
        field="ph",
        start_time=datetime.now() - timedelta(days=7)
    )
```

#### FastAPI Integration

```python
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from src.db.config import get_db
from src.db.repository import LogRepository
from datetime import datetime, timedelta

app = FastAPI()
log_repo = LogRepository()

@app.post("/logs/measurement")
async def add_measurement(
    ph: float,
    temperature: float,
    user_id: str,
    db: Session = Depends(get_db)
):
    log_id = await log_repo.add_log(
        db=db,
        log_type="measurement",
        data={
            "ph": ph,
            "temperature": temperature
        },
        user_id=user_id,
        ph=ph,
        temperature=temperature
    )
    return {"log_id": log_id}

@app.get("/logs")
async def get_logs(
    log_type: str = None,
    user_id: str = None,
    start_time: datetime = None,
    end_time: datetime = None,
    db: Session = Depends(get_db)
):
    return await log_repo.get_logs(
        db=db,
        log_type=log_type,
        user_id=user_id,
        start_time=start_time,
        end_time=end_time
    )

@app.get("/logs/search")
async def search_logs(
    query: str,
    db: Session = Depends(get_db)
):
    return await log_repo.search_logs(
        db=db,
        query=query
    )
```

### Database Features

#### SQLite/PostgreSQL
- Structured data storage
- ACID compliance
- Good for transactional data
- Built-in indexing
- Easy to backup and restore

#### Elasticsearch
- Full-text search
- Advanced analytics
- Real-time search
- Aggregations
- Scalable for large datasets

### Best Practices

1. **Error Handling**:
```python
try:
    await log_repo.add_log(...)
except Exception as e:
    # Log the error
    await log_repo.add_log(
        log_type="error",
        data={"error": str(e)},
        error_type="database_error"
    )
```

2. **Connection Management**:
```python
from contextlib import asynccontextmanager

@asynccontextmanager
async def get_db_session():
    db = next(get_db())
    try:
        yield db
    finally:
        db.close()

# Usage
async with get_db_session() as db:
    await log_repo.add_log(db=db, ...)
```

3. **Batch Operations**:
```python
async def batch_add_logs(logs: List[Dict]):
    db = next(get_db())
    try:
        for log in logs:
            await log_repo.add_log(db=db, **log)
        db.commit()
    except Exception:
        db.rollback()
        raise
```

### Development

1. Run tests:
```bash
pytest tests/
```

2. Check database status:
```bash
# For SQLite
sqlite3 aquasage.db ".tables"

# For PostgreSQL
psql -U your_user -d aquasage -c "\dt"

# For Elasticsearch
curl -X GET "localhost:9200/_cat/indices?v"
```

### Troubleshooting

1. **Database Connection Issues**:
   - Check environment variables
   - Verify database service is running
   - Check network connectivity
   - Verify credentials

2. **Performance Issues**:
   - Use appropriate indexes
   - Implement connection pooling
   - Use batch operations for bulk inserts
   - Monitor query performance

3. **Data Consistency**:
   - Use transactions for critical operations
   - Implement proper error handling
   - Regular backups
   - Data validation before insertion 