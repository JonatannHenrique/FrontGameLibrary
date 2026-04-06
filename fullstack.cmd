@echo off
REM Fullstack Game Library Launcher
REM Automatically detects and starts both backend and frontend

SETLOCAL ENABLEDELAYEDEXPANSION

echo.
echo ============================================
echo    🎮 Game Library Fullstack Launcher
echo ============================================
echo.

REM Get the current directory (frontend)
set "FRONTEND_DIR=%~dp0"
set "FRONTEND_DIR=%FRONTEND_DIR:~0,-1%"

REM Check for config file
set "CONFIG_FILE=%FRONTEND_DIR%\fullstack.config"
set "BACKEND_DIR="

if exist "%CONFIG_FILE%" (
    for /f "tokens=1,2 delims==" %%a in ('findstr /b /c:"BACKEND_PATH=" "%CONFIG_FILE%"') do (
        set "BACKEND_DIR=%%b"
    )
)

REM If backend path is configured and exists, use it
if defined BACKEND_DIR (
    if exist "!BACKEND_DIR!\GameLibraryApi.csproj" (
        echo ✅ Using configured backend path: !BACKEND_DIR!
        goto :start_services
    ) else if exist "!BACKEND_DIR!\GameLibraryApi\GameLibraryApi.csproj" (
        set "BACKEND_DIR=!BACKEND_DIR!\GameLibraryApi"
        echo ✅ Using configured backend path (nested): !BACKEND_DIR!
        goto :start_services
    ) else (
        echo ⚠️ Configured backend path not found: !BACKEND_DIR!
        set "BACKEND_DIR="
    )
)

REM Auto-detect backend
echo 🔍 Searching for GameLibraryApi backend...

for %%d in (
    "%FRONTEND_DIR%\..\GameLibraryApi"
    "%FRONTEND_DIR%\..\gameLibraryApi"
    "%FRONTEND_DIR%\..\gamelibraryapi"
    "%FRONTEND_DIR%\..\..\GameLibraryApi"
    "%FRONTEND_DIR%\..\..\gameLibraryApi"
    "%FRONTEND_DIR%\..\..\gamelibraryapi"
    "%USERPROFILE%\Desktop\GameLibraryApi"
    "%USERPROFILE%\Desktop\gameLibraryApi"
    "%USERPROFILE%\Desktop\gamelibraryapi"
    "%USERPROFILE%\Documents\GameLibraryApi"
    "%USERPROFILE%\Documents\gameLibraryApi"
    "%USERPROFILE%\Documents\gamelibraryapi"
) do (
    if exist "%%~d\GameLibraryApi.csproj" (
        set "BACKEND_DIR=%%~d"
        echo ✅ Backend found at: %%~d
        goto :save_config
    )
)

REM Manual input if not found
echo ❌ Backend not found automatically.
echo.
echo Please specify the path to your GameLibraryApi project:
echo (Example: C:\Users\YourName\Desktop\GameLibraryApi)
echo.
set /p BACKEND_DIR="Backend path: "

if not exist "%BACKEND_DIR%\GameLibraryApi.csproj" (
    if exist "%BACKEND_DIR%\GameLibraryApi\GameLibraryApi.csproj" (
        set "BACKEND_DIR=%BACKEND_DIR%\GameLibraryApi"
    ) else (
        echo ❌ GameLibraryApi.csproj not found in: %BACKEND_DIR%
        echo.
        echo Make sure the path is correct and contains the .csproj file (or includes nested GameLibraryApi project).
        pause
        exit /b 1
    )
)

:save_config
REM Save the backend path to config file
echo BACKEND_PATH=%BACKEND_DIR%> "%CONFIG_FILE%"
echo 💾 Backend path saved to fullstack.config

:start_services
echo.
echo 🚀 Starting services...

REM Start backend
echo.
echo 🔧 Starting GameLibraryApi backend...
start "GameLibraryApi Backend" cmd /k "cd /d "%BACKEND_DIR%" && echo Starting .NET backend... && dotnet run"

REM Wait a bit for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend
echo.
echo 🎨 Starting LibraryAPisFront frontend...
if not exist "%FRONTEND_DIR%\package.json" (
    echo ❌ package.json not found in frontend directory
    pause
    exit /b 1
)

start "LibraryAPisFront Frontend" cmd /k "cd /d "%FRONTEND_DIR%" && echo Installing dependencies... && npm install && echo Starting dev server... && npm run dev"

echo.
echo ============================================
echo    ✅ Services Started Successfully!
echo ============================================
echo.
echo 🌐 Backend API: https://localhost:7043
echo 📖 Swagger UI:  https://localhost:7043/swagger
echo 🎮 Frontend:    http://localhost:5173
echo.
echo 💡 Wait for both services to fully start before opening browser
echo.
pause