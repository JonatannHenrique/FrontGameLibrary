const fs = require('fs');

const content = [
  '@echo off',
  'REM Start GameLibraryApi backend and LibraryAPisFront frontend',
  '',
  'SETLOCAL',
  '',
  'echo.',
  'echo ===== Iniciando projeto Game Library =====',
  '',
  'echo Iniciando GameLibraryApi (backend)...',
  'cd /d "%~dp0..\\GameLibraryApi"',
  'if not exist "%~dp0..\\GameLibraryApi\\GameLibraryApi.csproj" (',
  '  echo ERRO: GameLibraryApi.csproj nao encontrado em "%~dp0..\\GameLibraryApi"',
  '  pause',
  '  exit /b 1',
  ')',
  '',
  'REM start backend in a separate window',
  'start "Backend" cmd /k "cd /d "%~dp0..\\GameLibraryApi" && dotnet run"',
  '',
  'echo.',
  'echo Iniciando LibraryAPisFront (frontend)...',
  'cd /d "%~dp0"',
  'if not exist "%~dp0\\package.json" (',
  '  echo ERRO: package.json nao encontrado em "%~dp0"',
  '  pause',
  '  exit /b 1',
  ')',
  '',
  'REM start frontend in a separate window',
  'start "Frontend" cmd /k "cd /d "%~dp0" && npm install && npm run dev"',
  '',
  'echo.',
  'echo Projeto iniciado. Visite http://localhost:5173 e https://localhost:7043',
  '',
  'pause'
].join('\r\n');

fs.writeFileSync('start.cmd', content, { encoding: 'ascii' });
console.log('start.cmd written:', fs.readFileSync('start.cmd', 'ascii').length, 'bytes');
