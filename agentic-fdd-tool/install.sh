#!/bin/bash

echo "🚀 Agentic AI FDD Tool - Quick Setup"
echo "===================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js $(node --version) found"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm first."
    exit 1
fi

echo "✅ npm $(npm --version) found"
echo ""

# Backend setup
echo "📦 Setting up backend..."
cd backend
npm install
if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠️  Please edit backend/.env with your credentials"
fi
cd ..

# Frontend setup
echo "📦 Setting up frontend..."
cd frontend
npm install
if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠️  Please edit frontend/.env with your Firebase config"
fi
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with Firebase and AI provider credentials"
echo "2. Edit frontend/.env with Firebase configuration"
echo "3. Run 'cd backend && npm run dev' in one terminal"
echo "4. Run 'cd frontend && npm start' in another terminal"
echo ""
echo "📖 See GETTING_STARTED.md for detailed instructions"
