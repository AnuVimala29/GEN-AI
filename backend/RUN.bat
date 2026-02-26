@echo off
cls
echo ============================================
echo   AI Course Recommendation System
echo ============================================
echo.

REM Check if we're in the right directory
if not exist "app.py" (
    echo ERROR: app.py not found!
    echo Please run this script from the backend folder.
    pause
    exit /b 1
)

echo [1/3] Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8+ from python.org
    pause
    exit /b 1
)
echo ✓ Python found
echo.

echo [2/3] Installing dependencies...
pip install flask flask-cors scikit-learn numpy boto3 --quiet
if errorlevel 1 (
    echo WARNING: Some packages may have failed to install
    echo Trying to continue anyway...
)
echo ✓ Dependencies installed
echo.

echo [3/3] Starting server...
echo.
echo ============================================
echo   Server will start at:
echo   http://127.0.0.1:5000
echo.
echo   Press Ctrl+C to stop the server
echo ============================================
echo.

python app.py
pause
