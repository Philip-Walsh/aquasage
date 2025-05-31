# Development stage
FROM node:20-slim AS development

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Create a non-root user
RUN useradd -m -u 1000 nodeuser && \
    chown -R nodeuser:nodeuser /app

# Switch to non-root user
USER nodeuser

# Expose the port
EXPOSE 3000

# Start the development server
CMD ["npm", "run", "dev"]

# Production stage
FROM node:20-slim AS production

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy the rest of the application
COPY . .

# Create a non-root user
RUN useradd -m -u 1000 nodeuser && \
    chown -R nodeuser:nodeuser /app

# Switch to non-root user
USER nodeuser

# Build the application
RUN npm run build

# Expose the port
EXPOSE 3000

# Start the production server
CMD ["npm", "start"] 