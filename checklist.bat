@echo off
REM ASperTime - Pre-flight Checklist for Windows

setlocal enabledelayedexpansion

echo.
echo ========================================
echo ASperTime Pre-flight Checklist (Windows)
echo ========================================
echo.

REM Check Node.js
echo Checking Node.js...
where node >nul 2>nul
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
    echo [OK] Node.js found: !NODE_VERSION!
) else (
    echo [ERROR] Node.js not found
    echo Install from: https://nodejs.org/
)

REM Check npm
echo Checking npm...
where npm >nul 2>nul
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
    echo [OK] npm found: !NPM_VERSION!
) else (
    echo [ERROR] npm not found
)

REM Check MongoDB
echo Checking MongoDB...
where mongod >nul 2>nul
if %errorlevel% equ 0 (
    echo [OK] MongoDB found
) else (
    where mongo >nul 2>nul
    if %errorlevel% equ 0 (
        echo [OK] MongoDB found
    ) else (
        echo [WARNING] MongoDB not found
        echo Install from: https://www.mongodb.com/try/download/community
    )
)

REM Check Angular CLI
echo Checking Angular CLI...
where ng >nul 2>nul
if %errorlevel% equ 0 (
    echo [OK] Angular CLI found
) else (
    echo [WARNING] Angular CLI not found (optional)
)

REM Check Backend setup
echo.
echo Checking Backend Setup...
if exist "NodeBackend" (
    echo [OK] NodeBackend directory exists
    
    if exist "NodeBackend\package.json" (
        echo [OK] package.json found
    ) else (
        echo [ERROR] package.json not found
    )
    
    if exist "NodeBackend\.env" (
        echo [OK] .env file exists
    ) else (
        echo [WARNING] .env file not found (copy from .env.example)
    )
    
    if exist "NodeBackend\node_modules" (
        echo [OK] node_modules installed
    ) else (
        echo [WARNING] node_modules not installed
        echo Run: cd NodeBackend ^&^& npm install
    )
) else (
    echo [ERROR] NodeBackend directory not found
)

REM Check Frontend setup
echo.
echo Checking Frontend Setup...
if exist "Frontend" (
    echo [OK] Frontend directory exists
    
    if exist "Frontend\package.json" (
        echo [OK] package.json found
    ) else (
        echo [ERROR] package.json not found
    )
    
    if exist "Frontend\node_modules" (
        echo [OK] node_modules installed
    ) else (
        echo [WARNING] node_modules not installed
        echo Run: cd Frontend ^&^& npm install
    )
) else (
    echo [ERROR] Frontend directory not found
)

REM Check Documentation
echo.
echo Checking Documentation...
if exist "README.md" echo [OK] README.md found
if exist "QUICK_START.md" echo [OK] QUICK_START.md found
if exist "MIGRATION_GUIDE.md" echo [OK] MIGRATION_GUIDE.md found
if exist "CONVERSION_SUMMARY.md" echo [OK] CONVERSION_SUMMARY.md found
if exist "DOCUMENTATION_INDEX.md" echo [OK] DOCUMENTATION_INDEX.md found

REM Summary
echo.
echo ========================================
echo Next Steps
echo ========================================
echo.
echo 1. Install dependencies (if not done):
echo    cd NodeBackend ^&^& npm install
echo    cd Frontend ^&^& npm install
echo.
echo 2. Configure backend:
echo    copy NodeBackend\.env.example NodeBackend\.env
echo    (Edit NodeBackend\.env with your settings)
echo.
echo 3. Start MongoDB:
echo    Services ^> MongoDB Server (or mongod from command line)
echo.
echo 4. Start backend (in another terminal):
echo    cd NodeBackend ^&^& npm run dev
echo.
echo 5. Start frontend (in another terminal):
echo    cd Frontend ^&^& ng serve
echo.
echo 6. Access the application:
echo    Frontend: http://localhost:4200
echo    Backend:  http://localhost:5000
echo.
echo For detailed setup, read: QUICK_START.md
echo.
echo ========================================

pause
