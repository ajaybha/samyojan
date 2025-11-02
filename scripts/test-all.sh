#!/bin/bash
set -e

echo "🧪 Running all tests..."

# Test Python backend
echo "Testing Python backend..."
cd apps/api
uv run pytest
cd ../..

# Test frontend
echo "Testing frontend..."
cd apps/web
npm test
cd ../..

echo "✅ All tests passed!"