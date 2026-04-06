# 🎮 Game Library Fullstack Setup

## Overview

This guide helps you set up and run the complete Game Library fullstack application with both frontend (React/TypeScript) and backend (ASP.NET Core) components.

## Project Structure

```
Your Workspace/
├── GameLibraryApi/          # Backend (ASP.NET Core, Visual Studio)
│   ├── GameLibraryApi.csproj
│   └── Controllers/
└── LibraryAPisFront/        # Frontend (React/TypeScript, VS Code)
    ├── src/
    ├── package.json
    └── fullstack.cmd
```

## 🚀 Quick Launch

### Option 1: Intelligent Launcher (Recommended)

1. **Navigate to the frontend folder:**
   ```cmd
   cd LibraryAPisFront
   ```

2. **Run the fullstack launcher:**
   ```cmd
   fullstack.cmd
   ```

3. **First time setup:**
   - The script will search for your backend automatically
   - If not found, enter the path to your `GameLibraryApi` folder
   - The path will be saved to `fullstack.config` for future use

### Option 2: Simple Launcher

1. **Navigate to the frontend folder:**
   ```cmd
   cd LibraryAPisFront
   ```

2. **Run the simple launcher:**
   ```cmd
   launch.bat
   ```

## Manual Setup

### Backend Setup (Visual Studio)

1. **Open the backend project:**
   - Launch Visual Studio
   - Open `GameLibraryApi/GameLibraryApi.csproj`
   - Or open the entire `GameLibraryApi` folder

2. **Run the backend:**
   - Press `F5` or `Ctrl+F5`
   - Verify it's running on `https://localhost:7043`
   - Check Swagger UI at `https://localhost:7043/swagger`

### Frontend Setup (VS Code)

1. **Open the frontend project:**
   - Launch VS Code
   - Open the `LibraryAPisFront` folder

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

## 🌐 Access Points

Once both services are running:

- **Frontend Application**: http://localhost:5173
- **Backend API**: https://localhost:7043
- **Swagger Documentation**: https://localhost:7043/swagger

## 🔧 Configuration

### Backend Path Configuration

The `fullstack.cmd` script saves your backend path to `fullstack.config`:

```ini
BACKEND_PATH=C:\path\to\your\GameLibraryApi
```

You can edit this file manually if needed.

### Common Backend Locations

The script searches these locations automatically:

- `../GameLibraryApi` (sibling folder)
- `../../GameLibraryApi` (parent's sibling)
- `~/Desktop/GameLibraryApi`
- `~/Documents/GameLibraryApi`

## 🐛 Troubleshooting

### Backend Not Found

If the script can't find your backend:

1. Make sure `GameLibraryApi.csproj` exists in your backend folder
2. Run `fullstack.cmd` and enter the path manually when prompted
3. The path will be saved for future use

### Port Conflicts

If ports 5173 (frontend) or 7043 (backend) are in use:

- Backend: Change the port in `launchSettings.json`
- Frontend: The Vite dev server will automatically use the next available port

### CORS Issues

If you see CORS errors in the browser:

1. Make sure the backend is running on HTTPS
2. Check that CORS is properly configured in the backend
3. Verify the frontend is connecting to `https://localhost:7043`

## 🎯 Development Workflow

1. **Start both services** using `fullstack.cmd`
2. **Make backend changes** in Visual Studio
3. **Make frontend changes** in VS Code
4. **Test the full application** at http://localhost:5173
5. **Check API calls** via Swagger at https://localhost:7043/swagger

## 📝 Notes

- The frontend expects the backend to run on `https://localhost:7043`
- Both services support hot-reload during development
- The fullstack launcher opens separate command windows for each service
- Close the command windows to stop the services