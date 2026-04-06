# START - Game Library Frontend

Este arquivo mostra o passo a passo mínimo para rodar o projeto.

## 1) Requisitos
- Node.js 16+
- npm
- Backend `GameLibraryApi` (dotnet 8+)

## 2) Preparar backend
1. Abra `GameLibraryApi` no terminal
2. Execute:
   ```powershell
   dotnet restore
   dotnet build
   dotnet run
   ```
3. Verifique no navegador:
   `https://localhost:7043/swagger/index.html`

## 3) Preparar frontend
1. Abra terminal em `LibraryAPisFront`
2. Execute:
   ```powershell
   npm install
   Set-ExecutionPolicy Bypass -Scope Process -Force
   npm run dev
   ```
3. Abra no navegador:
   `http://localhost:5173`

## 4) Observações
- Se a API estiver em outra porta, edite `src/api/gameAPI.ts`:
  `const API_BASE_URL = 'https://localhost:7043/api';`
- Se usar PowerShell e receber `npm.ps1` bloqueado, pode usar `Set-ExecutionPolicy RemoteSigned` como admin.

## 5) Teste rápido
- `GET https://localhost:7043/api/games` deve retornar JSON de jogos.
- Frontend deve carregar e mostrar a coleção.

---
Concluído pelo GitHub Copilot (Raptor mini).