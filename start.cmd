@echo off
REM Start GameLibraryApi backend and LibraryAPisFront frontend

SETLOCAL

echo.
echo ===== Iniciando projeto Game Library =====

echo Verificando GameLibraryApi (backend) opcional...
if exist "%~dp0..\GameLibraryApi\GameLibraryApi.csproj" (
  echo Backend encontrado, iniciando GameLibraryApi em nova janela...
  start "Backend" cmd /k "cd /d "%~dp0..\GameLibraryApi" && dotnet run"
) else (
  echo AVISO: backend GameLibraryApi nao encontrado em "%~dp0..\GameLibraryApi".
  echo Continue para iniciar apenas o frontend.
)

echo.
echo Iniciando LibraryAPisFront (frontend)...
cd /d "%~dp0"
if not exist "%~dp0\package.json" (
  echo ERRO: package.json nao encontrado em "%~dp0"
  pause
  exit /b 1
)

REM start frontend em uma janela separada
start "Frontend" cmd /k "cd /d "%~dp0" && npm install && npm run dev"

echo.
echo Projeto iniciado. Visite http://localhost:5173 e https://localhost:7043

pause