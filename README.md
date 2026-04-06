# 🎮 Game Library Frontend

A modern, Steam-like game library interface built with React, TypeScript, and Vite. This frontend consumes the GameLibraryApi REST API to display and manage a game collection.

## ✨ Features

- **🎨 Steam-inspired UI**: Dark theme with gradient backgrounds and smooth animations
- **🔍 Real-time Search**: Filter games by title instantly
- **📱 Responsive Design**: Works on desktop and mobile devices
- **⚡ Full CRUD Operations**:
  - ➕ Create new games
  - 👁️ View game details
  - ✏️ Edit existing games
  - 🗑️ Delete games with confirmation
- **🔄 Hot Reload**: Development server with instant updates
- **🎯 TypeScript**: Full type safety throughout the application

## 🚀 Quick Start

### Fullstack Launch (Recommended)

#### Option 1: Intelligent Launcher
```cmd
fullstack.cmd
```

This advanced launcher will:
- 🔍 Automatically find your GameLibraryApi backend
- 💾 Save the backend path to `fullstack.config` for future use
- 🔧 Start the .NET backend in Visual Studio
- 🎨 Start the React frontend in VS Code
- 🌐 Open both services in separate windows

#### Option 2: Simple Launcher
```cmd
launch.bat
```

A simpler alternative that works on all Windows systems.

### Manual Setup

#### Prerequisites
- Node.js (v16+)
- .NET 8+ (for backend)
- Visual Studio (backend)
- VS Code (frontend)

#### Backend Setup
1. Open `GameLibraryApi` in Visual Studio
2. Run the project (`F5`)
3. Verify API is running on `https://localhost:7043`

#### Frontend Setup
```bash
npm install
npm run dev
```

## 🌐 URLs

- **Frontend**: http://localhost:5173
- **Backend API**: https://localhost:7043
- **Swagger UI**: https://localhost:7043/swagger

## 🏗️ Project Structure

```
src/
├── api/           # API client and types
├── components/    # React components
│   ├── GameCard.tsx
│   ├── GameDetails.tsx
│   ├── GameLibrary.tsx
│   └── AddGameForm.tsx
├── styles/        # CSS stylesheets
├── types/         # TypeScript type definitions
└── utils/         # Utility functions
```

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: CSS with Steam-inspired design
- **API**: Axios for HTTP requests
- **Backend**: ASP.NET Core Web API (separate project)

## 📝 API Integration

The frontend connects to a GameLibraryApi backend with the following endpoints:

- `GET /games` - List all games
- `GET /games/{id}` - Get game by ID
- `POST /games` - Create new game
- `PUT /games/{id}` - Update game
- `DELETE /games/{id}` - Delete game

## 🎨 Design System

- **Primary Colors**: Steam blue (#00a0e9), Steam green (#1fa755)
- **Background**: Dark gradient (#1b2838 to #0c1116)
- **Typography**: Segoe UI font family
- **Spacing**: Consistent 8px grid system

## 📄 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `fullstack.cmd` - Intelligent fullstack launcher (recommended)
- `launch.bat` - Simple fullstack launcher (alternative)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is part of the Game Library fullstack application.
