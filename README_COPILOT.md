# 🎮 Game Library Frontend

A modern, Steam-like game library interface built with React, TypeScript, and Vite. This frontend consumes the GameLibraryApi REST API to display and manage a game collection.

## ✨ Features

- **Browse Games**: View all games in a modern grid layout
- **Search**: Filter games by title in real-time
- **Game Details**: View detailed information about each game including price, release date, and genres
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Dark Theme**: Steam-inspired Dark UI with blue accents
- **Delete Games**: Remove games from the library with confirmation
- **Add Games**: Modal form to add new games to the collection

## 🛠 Tech Stack

- **React 19** - UI library
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Axios** - HTTP client for API communication
- **CSS3** - Custom styling with CSS variables

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **GameLibraryApi** running on `https://localhost:7043`

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Connection

The frontend is configured to connect to the API at `https://localhost:7043/api`. If your API runs on a different URL, update the `API_BASE_URL` in `src/api/gameAPI.ts`.

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📦 Project Structure

```
src/
├── api/
│   └── gameAPI.ts          # API client for game operations
├── components/
│   ├── GameCard.tsx        # Individual game card component
│   ├── GameLibrary.tsx     # Main library view
│   ├── GameDetails.tsx     # Game details view
│   └── AddGameForm.tsx     # Form to add new games
├── styles/
│   ├── global.css          # Global styles and CSS variables
│   ├── GameCard.css        # GameCard component styles
│   ├── GameLibrary.css     # GameLibrary component styles
│   ├── GameDetails.css     # GameDetails component styles
│   └── AddGameForm.css     # AddGameForm component styles
├── types/
│   └── index.ts            # TypeScript interfaces
├── App.tsx                 # Main App component
└── main.tsx                # Application entry point
```

## 🎨 Design System

The application uses a Steam-inspired design with custom CSS variables:

- **Primary Dark**: `#1b2838`
- **Secondary Dark**: `#0c1116`
- **Steam Blue**: `#00a0e9`
- **Steam Green**: `#1fa755`
- **Steam Orange**: `#ff6b35`

## 🔧 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 📚 API Endpoints

The frontend communicates with the following API endpoints:

- `GET /api/games` - Get all games
- `GET /api/games/{id}` - Get a specific game
- `POST /api/games` - Create a new game
- `PUT /api/games/{id}` - Update a game
- `DELETE /api/games/{id}` - Delete a game

## 🤝 Built By

**GitHub Copilot** (Claude Haiku 4.5)

This project was built entirely by AI assistance, showcasing modern web development practices with React and TypeScript.

## 📝 License

This project is open source and available under the MIT License.

---

**Happy gaming! 🎮**
