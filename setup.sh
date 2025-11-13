#!/bin/bash

echo "Starting Fruit Detection Application..."
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "Error: Python 3 is not installed"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed"
    exit 1
fi

echo "[1/4] Installing backend dependencies..."
cd backend
pip3 install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "Error: Failed to install backend dependencies"
    exit 1
fi
cd ..

echo ""
echo "[2/4] Creating backend virtual environment..."
python3 -m venv backend/venv
source backend/venv/bin/activate

echo ""
echo "[3/4] Installing frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install frontend dependencies"
    exit 1
fi
cd ..

echo ""
echo "[4/4] Setup complete!"
echo ""
echo "To run the application:"
echo "  1. Open two terminal windows"
echo "  2. In first terminal:  cd backend && source venv/bin/activate && python app.py"
echo "  3. In second terminal: cd frontend && npm start"
