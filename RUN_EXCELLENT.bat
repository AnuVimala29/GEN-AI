@echo off
title AI Course Recommendation System - EXCELLENT VERSION
color 0A
cls

echo.
echo ========================================
echo   AI COURSE RECOMMENDATION SYSTEM
echo   EXCELLENT VERSION WITH 12+ FEATURES
echo ========================================
echo.
echo Starting server...
echo.

cd backend

start "" http://127.0.0.1:5000

python app.py

pause
