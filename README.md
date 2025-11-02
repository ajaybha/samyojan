# Samyojan

A modern drug-discovery platform designed as a full-stack monorepo with FastAPI backend and Next.js frontned.

## Structure

- `apps/api` - FastAPI backend with MongoDB
- `apps/web` - Next.js frontend with React and Tailwind
- `packages` - Shared Python packages linked via file path
- `infrastructure/` - Docker and K8s configurations
- `scripts/` - Development and deployment scripts

## Key Features

1. Monorepo Structure: Clear separation of concerns with apps and packages
2. UV Package Management: Fast, modern Python package management
3. Local Dependencies: python package linked via file path. The structure scales well for adding more Python packages, microservices, or shared UI components
4. Docker Support: Full containerization with docker-compose
5. Testing: Comprehensive test setup for both frontend and backend
6. Type Safety: TypeScript for frontend, type hints for Python
7. Development Scripts: Easy-to-use scripts for common tasks
8. CI/CD Ready: GitHub Actions workflow structure included

## Quick Start
1. Run `./scripts/setup.sh` to install all dependencies
2. Copy `.env.example` to `.env` in both apps
3. Run `./scripts/dev.sh` to start development
4. Access API at `http://localhost:8000`
5. Access web app at `http://localhost:3000`

```bash
# Setup
./scripts/setup.sh

# Start development servers
./scripts/dev.sh

# Run tests
./scripts/test-all.sh

# Docker deployment
npm run docker:up
```

## Tech Stack

**Backend:**
- FastAPI
- MongoDB with Motor (async driver)
- uv for package management
- pytest for testing

**Frontend:**
- Next.js 14+ (App Router)
- React
- Tailwind CSS
- TypeScript

## Development

### Backend
```bash
cd apps/api
uv run uvicorn api.main:app --reload
```

### Frontend
```bash
cd apps/web
npm run dev
```

## Testing
```bash
# All tests
npm test

# Backend only
cd apps/api && uv run pytest

# Frontend only
cd apps/web && npm test
```