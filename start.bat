@echo off
echo ========================================
echo   Portfolio Auto-Deployer
echo ========================================
echo.

REM Check if .env exists
if not exist .env (
    echo [!] .env file not found!
    echo.
    echo Please create a .env file with your tokens:
    echo   copy .env.example .env
    echo.
    echo Then edit .env and add your GITHUB_TOKEN and VERCEL_TOKEN
    echo.
    pause
    exit /b 1
)

echo Starting Python backend server...
echo Server will run on http://localhost:8000
echo.
echo Open http://localhost:3000/create in your browser
echo.
echo Press Ctrl+C to stop the server
echo.

python server.py
