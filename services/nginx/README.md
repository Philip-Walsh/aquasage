# AquaSage Nginx

Nginx configuration for the AquaSage application, handling reverse proxy, SSL termination, and static file serving.

## Features

- 🔄 Reverse proxy for frontend and backend services
- 🔒 SSL/TLS termination
- 📦 Static file serving
- ⚖️ Load balancing (in production)
- 🔍 Gzip compression
- 🛡️ Security headers
- 📝 Access and error logging

## Configuration

### Development

The development configuration (`nginx.conf`) is optimized for local development with:
- HTTP only (no SSL)
- Basic reverse proxy setup
- Development-specific headers

### Production

The production configuration includes:
- SSL/TLS termination
- HTTP/2 support
- Security headers
- Caching rules
- Rate limiting
- Load balancing

## Usage

### Development

```bash
docker compose -f docker-compose.dev.yml up nginx
```

### Production

```bash
docker compose -f docker-compose.prod.yml up nginx
```

## Configuration Files

- `nginx.conf` - Main configuration file
- `conf.d/` - Additional configuration files
  - `default.conf` - Default server configuration
  - `ssl.conf` - SSL/TLS configuration (production)

## Environment Variables

Required environment variables:

```env
NGINX_HOST=localhost
NGINX_PORT=80
SSL_CERT_PATH=/etc/nginx/ssl/cert.pem
SSL_KEY_PATH=/etc/nginx/ssl/key.pem
```

## Contributing

1. Follow Nginx best practices
2. Test configurations locally before deploying
3. Update documentation for any changes
4. Use appropriate security headers

## License

This project is licensed under the MIT License. 