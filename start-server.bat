@echo off
echo ========================================
echo KodNest Premium Build System Server
echo ========================================
echo.
echo Checking for available port...
echo.

cd /d "%~dp0"

echo Starting server on port 3000...
echo.
echo Server will be available at:
echo   http://localhost:3000/
echo   http://localhost:3000/jt/07-test
echo.
echo Press Ctrl+C to stop the server
echo.
python server.py

