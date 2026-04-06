/* Game Library Frontend
   Built with React + TypeScript + Vite
   Created by: GitHub Copilot (Claude Haiku)
   
   This is a Steam-like game library interface that consumes
   the GameLibraryApi REST API. It allows users to view, search,
   and manage their game collection.
*/

import { useState } from 'react';
import { GameLibrary } from './components/GameLibrary';
import { Store } from './components/Store';
import { MyLibrary } from './components/MyLibrary';
import { Profile } from './components/Profile';
import './styles/global.css';
import './styles/App.css';

type Page = 'store' | 'my-library' | 'admin' | 'profile';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('store');
  const [libraryRefresh, setLibraryRefresh] = useState(0);

  const handleGameAdded = () => {
    // Trigger refresh of MyLibrary when a game is added
    console.log('🔄 Triggering My Library refresh...');
    setLibraryRefresh((prev) => prev + 1);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">🎮 GameHub</h1>
          <nav className="main-nav">
            <button
              className={`nav-btn ${currentPage === 'store' ? 'active' : ''}`}
              onClick={() => setCurrentPage('store')}
            >
              🛒 Store
            </button>
            <button
              className={`nav-btn ${currentPage === 'my-library' ? 'active' : ''}`}
              onClick={() => setCurrentPage('my-library')}
            >
              📚 My Library
            </button>
            <button
              className={`nav-btn ${currentPage === 'profile' ? 'active' : ''}`}
              onClick={() => setCurrentPage('profile')}
            >
              👤 Profile
            </button>
            <button
              className={`nav-btn admin ${currentPage === 'admin' ? 'active' : ''}`}
              onClick={() => setCurrentPage('admin')}
              title="Admin panel - Create/Edit games"
            >
              ⚙️ Admin
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {currentPage === 'store' && <Store onGameAdded={handleGameAdded} />}
        {currentPage === 'my-library' && <MyLibrary refreshTrigger={libraryRefresh} />}
        {currentPage === 'profile' && <Profile />}
        {currentPage === 'admin' && <GameLibrary />}
      </main>
    </div>
  );
}

export default App;
