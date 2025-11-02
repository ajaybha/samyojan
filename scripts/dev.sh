#!/bin/bash

echo "🚀 Starting development servers..."

# Start MongoDB
docker-compose -f infrastructure/docker/docker-compose.dev.yml up -d

# Start API in background
cd apps/api
uv run uvicorn api.main:app --reload --port 8000 &
API_PID=$!
cd ../..

# Start Web in background
cd apps/web
npm run dev &
WEB_PID=$!
cd ../..

echo "✅ Development servers started!"
echo "API: http://localhost:8000"
echo "Web: http://localhost:3000"
echo "MongoDB: mongodb://localhost:27017"
echo ""
echo "Press Ctrl+C to stop all services"

# Cleanup on exit
trap "kill $API_PID $WEB_PID; docker-compose -f infrastructure/docker/docker-compose.dev.yml down" EXIT

wait