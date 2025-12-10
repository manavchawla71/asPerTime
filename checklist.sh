#!/bin/bash

# ASperTime - Pre-flight Checklist
# This script verifies that everything is set up correctly

echo "========================================"
echo "ASperTime Pre-flight Checklist"
echo "========================================"
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
echo -n "Checking Node.js... "
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Found: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js not found${NC}"
    echo "Install from: https://nodejs.org/"
fi

# Check npm
echo -n "Checking npm... "
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✓ Found: $NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm not found${NC}"
fi

# Check MongoDB
echo -n "Checking MongoDB... "
if command -v mongod &> /dev/null || command -v mongo &> /dev/null; then
    echo -e "${GREEN}✓ MongoDB installed${NC}"
    echo -n "  Checking if MongoDB is running... "
    if mongosh --eval "db.runCommand('ping')" &> /dev/null; then
        echo -e "${GREEN}✓ MongoDB is running${NC}"
    else
        echo -e "${YELLOW}⚠ MongoDB not running (start with 'mongod')${NC}"
    fi
else
    echo -e "${RED}✗ MongoDB not found${NC}"
    echo "Install from: https://www.mongodb.com/try/download/community"
fi

# Check Angular CLI
echo -n "Checking Angular CLI... "
if command -v ng &> /dev/null; then
    NG_VERSION=$(ng version 2>/dev/null | head -1)
    echo -e "${GREEN}✓ Found${NC}"
else
    echo -e "${YELLOW}⚠ Angular CLI not found (optional)${NC}"
fi

# Check Backend setup
echo ""
echo "Checking Backend Setup..."
if [ -d "NodeBackend" ]; then
    echo -e "${GREEN}✓ NodeBackend directory exists${NC}"
    
    if [ -f "NodeBackend/package.json" ]; then
        echo -e "${GREEN}✓ package.json found${NC}"
    else
        echo -e "${RED}✗ package.json not found${NC}"
    fi
    
    if [ -f "NodeBackend/.env" ]; then
        echo -e "${GREEN}✓ .env file exists${NC}"
    else
        echo -e "${YELLOW}⚠ .env file not found (copy from .env.example)${NC}"
    fi
    
    if [ -d "NodeBackend/node_modules" ]; then
        echo -e "${GREEN}✓ node_modules installed${NC}"
    else
        echo -e "${YELLOW}⚠ node_modules not installed (run: cd NodeBackend && npm install)${NC}"
    fi
else
    echo -e "${RED}✗ NodeBackend directory not found${NC}"
fi

# Check Frontend setup
echo ""
echo "Checking Frontend Setup..."
if [ -d "Frontend" ]; then
    echo -e "${GREEN}✓ Frontend directory exists${NC}"
    
    if [ -f "Frontend/package.json" ]; then
        echo -e "${GREEN}✓ package.json found${NC}"
    else
        echo -e "${RED}✗ package.json not found${NC}"
    fi
    
    if [ -d "Frontend/node_modules" ]; then
        echo -e "${GREEN}✓ node_modules installed${NC}"
    else
        echo -e "${YELLOW}⚠ node_modules not installed (run: cd Frontend && npm install)${NC}"
    fi
else
    echo -e "${RED}✗ Frontend directory not found${NC}"
fi

# Check Documentation
echo ""
echo "Checking Documentation..."
DOCS=("README.md" "QUICK_START.md" "MIGRATION_GUIDE.md" "CONVERSION_SUMMARY.md" "DOCUMENTATION_INDEX.md")
for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo -e "${GREEN}✓ $doc found${NC}"
    else
        echo -e "${RED}✗ $doc not found${NC}"
    fi
done

# Summary
echo ""
echo "========================================"
echo "Summary"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Install dependencies (if not done):"
echo "   cd NodeBackend && npm install"
echo "   cd Frontend && npm install"
echo ""
echo "2. Configure backend:"
echo "   cp NodeBackend/.env.example NodeBackend/.env"
echo "   # Edit NodeBackend/.env with your settings"
echo ""
echo "3. Start MongoDB:"
echo "   mongod"
echo ""
echo "4. Start backend (in another terminal):"
echo "   cd NodeBackend && npm run dev"
echo ""
echo "5. Start frontend (in another terminal):"
echo "   cd Frontend && ng serve"
echo ""
echo "6. Access the application:"
echo "   Frontend: http://localhost:4200"
echo "   Backend:  http://localhost:5000"
echo ""
echo "For detailed setup, read: QUICK_START.md"
echo "========================================"
