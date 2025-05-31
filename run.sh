#!/bin/bash

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        return 0
    else
        return 1
    fi
}

# Kill existing processes on ports 3000-3002 if they exist
for port in 3000 3001 3002; do
    if check_port $port; then
        echo "Killing process on port $port"
        lsof -ti :$port | xargs kill -9 2>/dev/null
    fi
done

# Start backend
echo "Starting backend service..."
cd services/backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m src.main &
BACKEND_PID=$!

# Start frontend
echo "Starting frontend service..."
cd ../frontend
npm install
npm run dev &
FRONTEND_PID=$!

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID 