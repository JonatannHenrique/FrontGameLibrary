import React, { useEffect, useState } from 'react';
import type { Game } from '../types';
import { gameAPI } from '../api/gameAPI';
import { GameCard } from './GameCard';
import { getMyLibraryGameIds, removeGameFromMyLibrary } from './Store';
import '../styles/MyLibrary.css';

interface MyLibraryProps {
  refreshTrigger?: number;
}

export const MyLibrary: React.FC<MyLibraryProps> = ({ refreshTrigger }) => {
  const [myGames, setMyGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('');

  useEffect(() => {
    loadMyLibrary();
  }, [refreshTrigger]);

  const loadMyLibrary = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const myIds = getMyLibraryGameIds();
      console.log('📚 Loading My Library, IDs from localStorage:', myIds);
      
      if (myIds.length === 0) {
        console.log('⚠️ No games in library');
        setMyGames([]);
        setLoading(false);
        return;
      }

      const allGames = await gameAPI.getAllGames();
      const localCovers = getLocalCoverUrls();
      
      const myGamesList = allGames
        .filter((g) => myIds.includes(g.id))
        .map((g) => ({
          ...g,
          coverUrl: localCovers[g.id] || g.coverUrl,
        }));
      
      console.log('✅ Loaded library games:', myGamesList);
      setMyGames(myGamesList);
    } catch (err) {
      const message = (err instanceof Error ? err.message : String(err));
      setError(`Failed to load library. ${message}`);
      console.error('Load library error', err);
    } finally {
      setLoading(false);
    }
  };

  const getAllGenres = (): string[] => {
    const genres = new Set<string>();
    myGames.forEach((game) => {
      game.genres.forEach((g) => genres.add(g));
    });
    return Array.from(genres).sort();
  };

  const filteredGames = myGames.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = !selectedGenre || game.genres.includes(selectedGenre);
    return matchesSearch && matchesGenre;
  });

  const handleRemoveFromLibrary = (gameId: number) => {
    if (window.confirm('Remove from your library?')) {
      removeGameFromMyLibrary(gameId);
      setMyGames(myGames.filter((g) => g.id !== gameId));
    }
  };

  return (
    <div className="my-library-container">
      <div className="library-header">
        <h1>📚 My Library</h1>
        <p className="library-subtitle">Your personal game collection ({myGames.length})</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {myGames.length > 0 && (
        <div className="library-controls">
          <div className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Search your games..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="genre-filters">
            <button
              className={`genre-filter-btn ${!selectedGenre ? 'active' : ''}`}
              onClick={() => setSelectedGenre('')}
            >
              All Genres
            </button>
            {getAllGenres().map((genre) => (
              <button
                key={genre}
                className={`genre-filter-btn ${selectedGenre === genre ? 'active' : ''}`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading your library...</div>
      ) : myGames.length === 0 ? (
        <div className="empty-library">
          <div className="empty-icon">📦</div>
          <p>Your library is empty</p>
          <p className="empty-hint">Go to the Store and add some games!</p>
        </div>
      ) : (
        <div className="library-section">
          <div className="games-count">
            Showing {filteredGames.length} of {myGames.length} games
          </div>
          <div className="games-grid">
            {filteredGames.map((game) => (
              <div key={game.id} className="library-game-card-wrapper">
                <GameCard
                  game={game}
                  onClick={() => {}}
                />
                <button
                  className="remove-from-library-btn"
                  onClick={() => handleRemoveFromLibrary(game.id)}
                  title="Remove from library"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const LOCAL_COVER_STORAGE_KEY = 'gameCoverUrls';

const getLocalCoverUrls = (): Record<number, string> => {
  try {
    const value = localStorage.getItem(LOCAL_COVER_STORAGE_KEY);
    return value ? (JSON.parse(value) as Record<number, string>) : {};
  } catch {
    return {};
  }
};
