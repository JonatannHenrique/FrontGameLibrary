<!--
  =====================================================
  QUICK START GUIDE - Game Library Frontend
  =====================================================

  This document provides quick instructions to get started
  with the Game Library Frontend application.
-->

# 🚀 Quick Start Guide

## Prerequisites

✅ Node.js (v16+)  
✅ npm or yarn  
✅ GameLibraryApi running on `https://localhost:7043`

## 🚀 Fullstack Launch (Recommended)

### Automatic Fullstack Launcher
For the complete experience with both backend and frontend:

**Windows:**
```cmd
fullstack.cmd
```

This script will:
- 🔍 Automatically search for your GameLibraryApi project
- � Save the backend path to `fullstack.config` for future use
- 🔧 Start the .NET backend (if found)
- 🎨 Start the React frontend
- 🌐 Open both services in separate windows

If backend is not found automatically, it will prompt you to specify the path.

#### Manual Configuration
You can manually set the backend path by editing `fullstack.config`:
```
BACKEND_PATH=C:\path\to\your\GameLibraryApi
```

### Manual Launch

#### 1️⃣ Backend (Visual Studio)
1. Open `GameLibraryApi` in Visual Studio
2. Press `F5` or `Ctrl+F5` to run
3. Verify it's running on `https://localhost:7043`

#### 2️⃣ Frontend (VS Code)
```bash
npm install
npm run dev
```

## 🎮 Features Overview

### Game Library
- Browse all games in a beautiful grid layout
- Real-time search/filter by game title
- Click any game to see detailed information

### Game Details
- Price and release date information
- List of genres for each game
- Delete games directly from detail view
- Go back to library anytime

### CRUD Operations
- ➕ **Create**: Add new games via the "Add Game" button
- 👁️ **Read**: View games in grid or detailed view
- ✏️ **Update**: Edit existing games from the detail view
- 🗑️ **Delete**: Remove games with confirmation

## 🌐 URLs

- **Frontend**: http://localhost:5173
- **Backend API**: https://localhost:7043
- **Swagger UI**: https://localhost:7043/swagger

### ➕ Add Games
- Button to add new games (feature ready)
- Modal form with validation
- Automatically syncs with API

### 🎨 UI/UX
- Steam-inspired dark theme
- Responsive design (mobile-friendly)
- Smooth animations and transitions
- Intuitive navigation

## Project Structure

```
LibraryAPisFront/
├── src/
│   ├── api/              # API client (gameAPI.ts)
│   ├── components/       # React components
│   ├── styles/          # CSS files (Steam theme)
│   ├── types/           # TypeScript types
│   ├── App.tsx          # Main component
│   └── main.tsx         # Entry point
├── dist/                # Production build
├── README_COPILOT.md    # Full documentation
├── CREDITS.md           # Project credits
└── package.json         # Dependencies
```

## API Configuration

The app connects to: `https://localhost:7043/api`

To change this, edit `src/api/gameAPI.ts`:
```typescript
const API_BASE_URL = 'https://your-api-url/api';
```

## Available Commands

```bash
npm run dev      # Start dev server with HMR
npm run build    # Production build
npm run lint     # Run ESLint
npm run preview  # Preview production build locally
```

## Troubleshooting

### ❌ "Cannot connect to API"
- Verify GameLibraryApi is running on `https://localhost:7043`
- Check that CORS is enabled in your API
- Verify the API certificate (localhost might need special handling)

### ❌ "Port 5173 already in use"
- Run: `npm run dev -- --port 3000` (or any available port)

### ❌ "Build errors"
- Clear cache: `rm -rf node_modules && npm install`
- Check TypeScript: `npm run build`

## Performance

- ⚡ Lightning-fast dev server with Vite (HMR)
- 📦 Production build: ~231KB JavaScript / ~7.3KB CSS (gzipped)
- 🎯 Optimized images and lazy loading ready
- 🚀 Ready for deployment

## Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers

---

**Built with ❤️ by GitHub Copilot**

For full documentation, see `README_COPILOT.md`
