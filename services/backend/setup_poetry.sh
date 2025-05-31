#!/bin/bash
set -e

# Install Poetry if not already installed
if ! command -v poetry &> /dev/null; then
    echo "Poetry not found. Installing..."
    curl -sSL https://install.python-poetry.org | python3 -
    export PATH="$HOME/.local/bin:$PATH"
fi

# Install Poetry shell plugin
echo "Installing Poetry shell plugin..."
poetry self add poetry-plugin-shell

# Check for Python 3.12
if command -v python3.12 &> /dev/null; then
    PYTHON_BIN="python3.12"
    echo "Using Python 3.12 for Poetry environment."
else
    PYTHON_BIN="python3"
    echo "Warning: Python 3.12 not found. Using default python3."
    echo "If you encounter dependency issues, please install Python 3.12."
fi

# Initialize poetry project if pyproject.toml does not exist
if [ ! -f pyproject.toml ]; then
    poetry init --no-interaction --name "aquasage-backend" --dependency fastapi --dependency python-dotenv --dependency openai --dependency langchain --dependency langchain-community
else
    echo "pyproject.toml already exists. Skipping poetry init."
fi

# Set python version in pyproject.toml
poetry env use $PYTHON_BIN || true

# Install all dependencies
echo "Installing dependencies..."
poetry install --no-root

# Install development tools globally
echo "Installing development tools globally..."
pip install --user black isort mypy ruff pytest pytest-asyncio pytest-cov

# Verify installations
echo "Verifying installations..."
poetry run python -c "import prometheus_client; print('Prometheus client installed successfully')"
poetry run python -c "import fastapi; print('FastAPI installed successfully')"
poetry run python -c "import langchain; print('LangChain installed successfully')"
poetry run python -c "import openai; print('OpenAI installed successfully')"
poetry run python -c "import tiktoken; print('Tiktoken installed successfully')"

echo "Poetry setup complete. To activate the environment, run:"
echo "cd services/backend && poetry env activate"
echo "To run your test script:"
echo "PYTHONPATH=. poetry run python test_chat.py" 