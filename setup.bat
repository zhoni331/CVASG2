@echo off
echo Starting Fruit Detection Application...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python is not installed or not in PATH
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js is not installed or not in PATH
    pause
    exit /b 1
)

echo [1/4] Installing backend dependencies...
cd backend
pip install -r requirements.txt
if errorlevel 1 (
    echo Error: Failed to install backend dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo [2/4] Creating backend virtual environment...
python -m venv backend\venv
call backend\venv\Scripts\activate.bat

echo.
echo [3/4] Installing frontend dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo Error: Failed to install frontend dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo [4/4] Setup complete!
echo.
echo To run the application:
echo   1. Open two terminal windows
echo   2. In first terminal:  cd backend && venv\Scripts\activate && python app.py
echo   3. In second terminal: cd frontend && npm start
echo.
pause
