#!/bin/bash

# API Testing Framework Setup Script
echo "🚀 Setting up API Testing Framework..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Install Playwright browsers
echo "🌐 Installing Playwright browsers..."
npm run install:browsers

# Create environment file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating environment file..."
    cp env.example .env
    echo "⚠️  Please update .env file with your API configuration"
fi

# Create reports directory
echo "📊 Creating reports directory..."
mkdir -p reports/html
mkdir -p reports/json
mkdir -p reports/allure
mkdir -p test-results

# Set executable permissions for scripts
chmod +x scripts/*.sh

echo "✅ Setup completed successfully!"
echo ""
echo "Next steps:"
echo "1. Update .env file with your API configuration"
echo "2. Run 'npm test' to execute tests"
echo "3. Run 'npm run test:ui' for interactive mode"
echo ""
echo "Happy testing! 🎉"
