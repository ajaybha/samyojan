#!/bin/bash
set -e

echo "🚀 Setting up monorepo..."

# Setup Python backend
echo "📦 Setting up Python backend..."
cd apps/api
uv sync --dev
cd ../..

# Setup frontend
echo "📦 Setting up frontend..."
cd apps/web
npm install
cd ../..

echo "✅ Setup complete!"
echo "Run './scripts/dev.sh' to start development servers"