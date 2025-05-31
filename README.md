# AquaSage - AI-Powered Aquaponics Assistant

An intelligent aquaponics monitoring and management system with AI-powered insights, web interface, and backend API.

## Features

- 🤖 AI-powered system diagnostics and recommendations
- 📊 Real-time monitoring of pH, temperature, and other parameters
- 📱 Modern, responsive web interface
- 🔄 Automated system optimization suggestions
- 📈 Historical data visualization and analysis
- 🔔 Smart alerts and notifications
- 🌐 Multi-environment deployment support

## Quick Start

### Prerequisites

1. Docker and Docker Compose:
   ```bash
   docker --version
   docker compose --version
   ```

2. Node.js 18+ (for local development)
3. Python 3.9+ (for local development)
4. OpenAI API key (for AI features)

### Development Environment

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/ai-aquaponics.git
   cd ai-aquaponics
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. Start the development environment:
   ```bash
   ./run.sh
   # or
   docker compose -f docker-compose.dev.yml up --build
   ```

4. Access the applications:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

### Production Deployment

1. Build and deploy using Docker Compose:
   ```bash
   docker compose -f docker-compose.prod.yml up --build -d
   ```

2. Or deploy to Kubernetes:
   ```bash
   # Development
   kubectl apply -k k8s/overlays/development

   # Production
   kubectl apply -k k8s/overlays/production
   ```

## Project Structure

```
aquasage/
├── services/
│   ├── frontend/     # Next.js web application
│   ├── backend/      # Python FastAPI backend
│   └── nginx/        # Nginx configuration
├── k8s/              # Kubernetes configurations
│   ├── base/         # Base configurations
│   └── overlays/     # Environment-specific configs
├── docker-compose.yml
├── docker-compose.dev.yml
└── docker-compose.prod.yml
```

## Development

### Frontend (Next.js)
- Located in `services/frontend/`
- Built with Next.js 14, React 18, and Tailwind CSS
- Features dark mode and responsive design
- Real-time updates using WebSocket

### Backend (FastAPI)
- Located in `services/backend/`
- Built with FastAPI and Python 3.9+
- Integrates with OpenAI for AI features
- PostgreSQL database for data storage

### Nginx
- Located in `services/nginx/`
- Handles reverse proxy and static file serving
- SSL/TLS termination
- Load balancing in production

## Stopping the Application

```bash
# Development
docker compose down

# Production
docker compose -f docker-compose.prod.yml down
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 