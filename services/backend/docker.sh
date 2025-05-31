#!/bin/bash

# Function to display help
show_help() {
    echo "AquaSage Docker Management Script"
    echo "Usage: ./docker.sh [command] [mode]"
    echo ""
    echo "Commands:"
    echo "  start     Start the services"
    echo "  stop      Stop the services"
    echo "  restart   Restart the services"
    echo "  rebuild   Rebuild and start the services"
    echo "  logs      Show logs"
    echo "  help      Show this help message"
    echo ""
    echo "Modes:"
    echo "  dev       Development mode (default)"
    echo "  prod      Production mode"
    echo ""
    echo "Examples:"
    echo "  ./docker.sh start dev    # Start services in development mode"
    echo "  ./docker.sh start prod   # Start services in production mode"
    echo "  ./docker.sh logs         # Show logs for all services"
}

# Function to check if Docker is running
check_docker() {
    if ! docker info > /dev/null 2>&1; then
        echo "Error: Docker is not running"
        exit 1
    fi
}

# Function to start services
start_services() {
    local mode=$1
    echo "Starting services in $mode mode..."
    docker compose -f docker-compose.yml build --target $mode
    docker compose -f docker-compose.yml up -d
    echo "Services started successfully!"
}

# Function to stop services
stop_services() {
    echo "Stopping services..."
    docker compose -f docker-compose.yml down
    echo "Services stopped successfully!"
}

# Function to show logs
show_logs() {
    docker compose -f docker-compose.yml logs -f
}

# Main script
check_docker

case "$1" in
    "start")
        mode=${2:-dev}
        start_services $mode
        ;;
    "stop")
        stop_services
        ;;
    "restart")
        stop_services
        mode=${2:-dev}
        start_services $mode
        ;;
    "rebuild")
        stop_services
        mode=${2:-dev}
        docker compose -f docker-compose.yml build --no-cache --target $mode
        start_services $mode
        ;;
    "logs")
        show_logs
        ;;
    "help"|"")
        show_help
        ;;
    *)
        echo "Unknown command: $1"
        show_help
        exit 1
        ;;
esac 