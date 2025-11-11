#!/bin/bash

echo "🚀 Starting Agentic AI FDD Tool in development mode..."
echo ""

# Check if .env files exist
if [ ! -f backend/.env ]; then
    echo "❌ backend/.env not found. Please run ./install.sh first"
    exit 1
fi

if [ ! -f frontend/.env ]; then
    echo "❌ frontend/.env not found. Please run ./install.sh first"
    exit 1
fi

# Start backend and frontend in parallel
echo "Starting backend server..."
cd backend && npm run dev &
BACKEND_PID=$!

echo "Starting frontend server..."
cd frontend && npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Servers starting..."
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
