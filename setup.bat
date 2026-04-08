@echo off
REM Smart Gas - Quick Start Script for Windows

echo ===================================
echo Smart Gas - Separated Setup
echo ===================================
echo.

echo Step 1: Composer install (Backend)
call composer install
echo.

echo Step 2: Environment setup
copy .env.example .env
call php artisan key:generate
echo.

echo Step 3: Create SQLite database
type nul > database/database.sqlite
echo.

echo Step 4: Database migrations
call php artisan migrate
echo.

echo Step 5: Frontend npm install
cd frontend
call npm install
cd ..
echo.

echo ===================================
echo ✓ Setup Complete!
echo ===================================
echo.
echo To run the project:
echo.
echo Terminal 1 - Backend (Laravel API):
echo   php artisan serve
echo.
echo Terminal 2 - Frontend (React):
echo   cd frontend
echo   npm run dev
echo.
echo Then visit: http://localhost:5173
echo.
pause
