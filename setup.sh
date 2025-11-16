#!/bin/bash

echo "🚀 NestJS Backend Template - Setup Script"
echo "========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js v18 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ npm version: $(npm -v)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Copy environment file
if [ ! -f .env ]; then
    echo ""
    echo "🔧 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your configuration."
else
    echo "✅ .env file already exists."
fi

# Check if Docker is installed
if command -v docker &> /dev/null
then
    echo ""
    echo "🐳 Docker detected. Do you want to start the database with Docker? (y/n)"
    read -r response
    if [[ "$response" == "y" || "$response" == "Y" ]]; then
        echo "Starting PostgreSQL with Docker..."
        docker-compose up -d postgres
        echo "✅ PostgreSQL is running on port 5432"
        echo "   Connection details:"
        echo "   - Host: localhost"
        echo "   - Port: 5432"
        echo "   - Database: nest_backend_db"
        echo "   - Username: postgres"
        echo "   - Password: postgres"
    fi
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Update your .env file with your configuration"
echo "2. Run 'npm run start:dev' to start the development server"
echo "3. Visit http://localhost:3000/api-docs for API documentation"
echo ""
echo "Happy coding! 🎉"
