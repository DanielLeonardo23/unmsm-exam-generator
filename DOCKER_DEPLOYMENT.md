# 🚀 Docker Deployment Guide

## Quick Start

### Option 1: Using Docker Compose (Recommended)
```bash
# Build and start the container
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the container
docker-compose down
```

Your app will be available at: **http://localhost:3000**

### Option 2: Using Docker directly
```bash
# Build the image
docker build -t unmsm-exam-gen .

# Run the container
docker run -d -p 3000:80 --name exam-gen unmsm-exam-gen

# View logs
docker logs -f exam-gen

# Stop the container
docker stop exam-gen
docker rm exam-gen
```

## Important Notes

### Environment Variables
⚠️ **IMPORTANT**: Your `.env.local` file contains the Gemini API key. For production deployment:

1. **Never commit `.env.local` to version control** (already in `.dockerignore`)
2. **Pass environment variables at runtime**:

```bash
# Using docker-compose
docker-compose up -d

# Using docker run
docker run -d -p 3000:80 \
  -e VITE_GEMINI_API_KEY=your_api_key_here \
  --name exam-gen unmsm-exam-gen
```

3. **For production**, create a `.env.production` file or use environment variable injection from your hosting platform.

## Deployment Options

### 1. Local Development
- Use `docker-compose up -d`
- Access at http://localhost:3000

### 2. Cloud Deployment

#### Google Cloud Run
```bash
# Build and push to Google Container Registry
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/exam-gen

# Deploy to Cloud Run
gcloud run deploy exam-gen \
  --image gcr.io/YOUR_PROJECT_ID/exam-gen \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

#### AWS ECS/Fargate
```bash
# Build and push to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com
docker build -t exam-gen .
docker tag exam-gen:latest YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/exam-gen:latest
docker push YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/exam-gen:latest
```

#### DigitalOcean App Platform
- Push to GitHub
- Connect repository to DigitalOcean App Platform
- It will auto-detect the Dockerfile

### 3. VPS Deployment (Ubuntu/Debian)
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Clone your repository
git clone YOUR_REPO_URL
cd unmsm-auditoría-exam-gen

# Deploy
docker-compose up -d

# Setup nginx reverse proxy (optional)
# Install nginx and configure to proxy to localhost:3000
```

## Troubleshooting

### Container won't start
```bash
# Check logs
docker-compose logs

# Rebuild without cache
docker-compose build --no-cache
docker-compose up -d
```

### Port already in use
Edit `docker-compose.yml` and change `3000:80` to another port like `8080:80`

### Build fails
- Ensure you have a stable internet connection
- Check that `package.json` is valid
- Try: `docker system prune -a` to clean up Docker

## Performance Tips

1. **Multi-stage build**: Already implemented - reduces final image size
2. **Nginx caching**: Configured for optimal static asset caching
3. **Gzip compression**: Enabled for faster load times
4. **Production build**: Vite optimizes the bundle automatically

## Security Checklist

- ✅ `.env.local` excluded from Docker build
- ✅ Security headers configured in nginx
- ✅ Running as non-root user (nginx default)
- ⚠️ Remember to use HTTPS in production
- ⚠️ Set proper CORS policies if needed
