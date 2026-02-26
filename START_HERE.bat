@echo off
title AI Course Recommendation System
color 0A
cls

echo.
echo ================================================
echo    AI COURSE RECOMMENDATION SYSTEM
echo ================================================
echo.
echo Installing dependencies...
echo.

cd backend
pip install flask flask-cors scikit-learn numpy boto3 -q

cls
echo.
echo ================================================
echo    SERVER STARTING...
echo ================================================
echo.
echo Open your browser and go to:
echo.
echo    http://127.0.0.1:5000
echo.
echo Press Ctrl+C to stop the server
echo ================================================
echo.

python app.py
