# AquaSage - Simple Aquaponics Assistant

A simple aquaponics monitoring system with a web interface and backend API.

## Quick Start

1. Make sure you have Docker and Docker Compose installed:
   ```bash
   docker --version
   docker compose --version
   ```

2. Start the application:
   ```bash
   docker compose up --build
   ```

3. Access the applications:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000

## Project Structure

```
aquasage/
├── services/
│   ├── frontend/     # Next.js web application
│   └── backend/      # Python FastAPI backend
└── docker-compose.yml
```

## Features

- Monitor pH and temperature measurements
- View system logs and events
- Simple web interface for data visualization

## Development

- Frontend code is in `services/frontend/src`
- Backend code is in `services/backend/src`
- Changes to the code will automatically reload the services

## Stopping the Application

```bash
docker compose down
``` 