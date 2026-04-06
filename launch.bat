@echo off
REM Simple Fullstack Launcher - Alternative to fullstack.cmd

echo.
echo ============================================
echo    🎮 Game Library Fullstack Launcher
echo ============================================
echo.

REM Frontend directory
set FRONTEND_DIR=%~dp0
if "%FRONTEND_DIR:~-1%"=="\" set FRONTEND_DIR=%FRONTEND_DIR:~0,-1%

REM Check for backend in common locations
set BACKEND_DIR=

if exist "%FRONTEND_DIR%\..\GameLibraryApi\GameLibraryApi.csproj" (
    set BACKEND_DIR=%FRONTEND_DIR%\..\GameLibraryApi
    goto found_backend
)

if exist "%USERPROFILE%\Desktop\GameLibraryApi\GameLibraryApi.csproj" (
    set BACKEND_DIR=%USERPROFILE%\Desktop\GameLibraryApi
    goto found_backend
)

REM Ask user for backend path
echo Backend not found automatically.
echo Please enter the full path to your GameLibraryApi folder:
set /p BACKEND_DIR="Path: "

if not exist "%BACKEND_DIR%\GameLibraryApi.csproj" (
    echo ERROR: GameLibraryApi.csproj not found in %BACKEND_DIR%
    pause
    exit /b 1
)

:found_backend
echo Starting backend: %BACKEND_DIR%
start "Backend" cmd /k "cd /d "%BACKEND_DIR%" && dotnet run"

echo Starting frontend: %FRONTEND_DIR%
start "Frontend" cmd /k "cd /d "%FRONTEND_DIR%" && npm install && npm run dev"

echo.
echo Services started!
echo Backend: https://localhost:7043
echo Frontend: http://localhost:5173
echo.
pause