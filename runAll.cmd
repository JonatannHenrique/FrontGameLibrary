@echo off
REM Use this script instead of start.cmd due to OneDrive path issues.
REM
REM It opens backend and frontend in new windows.

echo.
echo Starting GameLibraryApi backend...
cd /d "%~dp0..\GameLibraryApi"
if not exist "%~dp0..\GameLibraryApi\GameLibraryApi.csproj" (
  echo ERROR: GameLibraryApi.csproj not found in "%~dp0..\GameLibraryApi"
  pause
  exit /b 1
)
start "Backend" cmd /k "cd /d "%~dp0..\GameLibraryApi" && dotnet run"

echo.
echo Starting LibraryAPisFront frontend...
cd /d "%~dp0"
if not exist "%~dp0\package.json" (
  echo ERROR: package.json not found in "%~dp0"
  pause
  exit /b 1
)
start "Frontend" cmd /k "cd /d "%~dp0" && npm install && npm run dev"

echo.
echo Done. Open http://localhost:5173 after logs show success.
pause