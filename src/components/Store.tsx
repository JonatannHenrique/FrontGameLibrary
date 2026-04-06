import React, { useEffect, useState } from 'react';
import type { Game } from '../types';
import { gameAPI } from '../api/gameAPI';
import { GameCard } from './GameCard';
import { AddGameForm } from './AddGameForm';
import '../styles/Store.css';

interface StoreProps {
  onGameAdded?: (game: Game) => void;
}

export const Store: React.FC<StoreProps> = ({ onGameAdded }) => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await gameAPI.getAllGames();
      
      // Merge local covers
      const localCovers = getLocalCoverUrls();
      const merged = data.map((game) => ({
        ...game,
        coverUrl: localCovers[game.id] || game.coverUrl,
      }));
      
      setGames(merged);
    } catch (err) {
      const message = (err instanceof Error ? err.message : String(err));
      setError(`Failed to load games. ${message}`);
      console.error('Load games error', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGameSaved = (savedGame: Game) => {
    console.log('💾 Game added to store:', savedGame);
    setGames((prev) => [...prev, savedGame]);
    setShowAddForm(false);
    onGameAdded?.(savedGame);
  };

  const getAllGenres = (): string[] => {
    const genres = new Set<string>();
    games.forEach((game) => {
      game.genres.forEach((g) => genres.add(g));
    });
    return Array.from(genres).sort();
  };

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = !selectedGenre || game.genres.includes(selectedGenre);
    return matchesSearch && matchesGenre;
  });

  const handleAddToLibrary = (game: Game) => {
    console.log('➕ Adding game to library:', game);
    addGameToMyLibrary(game);
    console.log('✅ Game added, current library IDs:', getMyLibraryGameIds());
    onGameAdded?.(game);
  };

  return (
    <div className="store-container">
      <div className="store-header">
        <div className="store-header-content">
          <div>
            <h1>🛒 Game Store</h1>
            <p className="store-subtitle">Explore and add games to your library</p>
          </div>
          <button className="add-game-btn" onClick={() => setShowAddForm(true)}>
            + Add Game
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showAddForm ? (
        <AddGameForm
          onClose={() => setShowAddForm(false)}
          onGameSaved={handleGameSaved}
        />
      ) : (
        <>
          <div className="store-controls">
            <div className="search-box">
              <input
                type="text"
                className="search-input"
                placeholder="Search games..."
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

          {loading ? (
            <div className="loading">Loading store...</div>
          ) : filteredGames.length === 0 ? (
            <div className="no-games">No games found matching your search.</div>
          ) : (
            <div className="store-section">
              <div className="games-count">
                Showing {filteredGames.length} of {games.length} games
              </div>
              <div className="games-grid">
                {filteredGames.map((game) => (
                  <div key={game.id} className="store-game-card-wrapper">
                    <GameCard
                      game={game}
                      onClick={() => {}}
                    />
                    <button
                      className="add-to-library-store-btn"
                      onClick={() => handleAddToLibrary(game)}
                    >
                      + Add to Library
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

// Local storage helpers
const MY_LIBRARY_STORAGE_KEY = 'myLibraryGameIds';
const LOCAL_COVER_STORAGE_KEY = 'gameCoverUrls';

export const getMyLibraryGameIds = (): number[] => {
  try {
    const value = localStorage.getItem(MY_LIBRARY_STORAGE_KEY);
    return value ? (JSON.parse(value) as number[]) : [];
  } catch {
    return [];
  }
};

export const addGameToMyLibrary = (game: Game) => {
  const ids = getMyLibraryGameIds();
  if (!ids.includes(game.id)) {
    ids.push(game.id);
    localStorage.setItem(MY_LIBRARY_STORAGE_KEY, JSON.stringify(ids));
  }
};

export const removeGameFromMyLibrary = (gameId: number) => {
  const ids = getMyLibraryGameIds();
  const filtered = ids.filter((id) => id !== gameId);
  localStorage.setItem(MY_LIBRARY_STORAGE_KEY, JSON.stringify(filtered));
};

const getLocalCoverUrls = (): Record<number, string> => {
  try {
    const value = localStorage.getItem(LOCAL_COVER_STORAGE_KEY);
    return value ? (JSON.parse(value) as Record<number, string>) : {};
  } catch {
    return {};
  }
};
