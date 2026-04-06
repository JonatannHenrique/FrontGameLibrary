import React, { useEffect, useState } from 'react';
import type { Game } from '../types';
import { gameAPI } from '../api/gameAPI';
import { GameCard } from './GameCard';
import { GameDetails } from './GameDetails';
import { AddGameForm } from './AddGameForm';
import '../styles/GameLibrary.css';

const LOCAL_COVER_STORAGE_KEY = 'gameCoverUrls';

const getLocalCoverUrls = (): Record<number, string> => {
  try {
    const value = localStorage.getItem(LOCAL_COVER_STORAGE_KEY);
    return value ? (JSON.parse(value) as Record<number, string>) : {};
  } catch {
    return {};
  }
};

const setLocalCoverUrl = (gameId: number, coverUrl: string) => {
  const map = getLocalCoverUrls();
  if (coverUrl) {
    map[gameId] = coverUrl;
  } else {
    delete map[gameId];
  }
  localStorage.setItem(LOCAL_COVER_STORAGE_KEY, JSON.stringify(map));
};

const removeLocalCoverUrl = (gameId: number) => {
  const map = getLocalCoverUrls();
  delete map[gameId];
  localStorage.setItem(LOCAL_COVER_STORAGE_KEY, JSON.stringify(map));
};

export const GameLibrary: React.FC = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    try {
      setLoading(true);
      setError(null);
      const localCovers = getLocalCoverUrls();
      const data = await gameAPI.getAllGames();
      const merged = data.map((game) => ({
        ...game,
        coverUrl: localCovers[game.id] || game.coverUrl,
      }));
      setGames(merged);
    } catch (err) {
      const message = (err instanceof Error ? err.message : String(err));
      setError(`Failed to load games. Make sure the API is running on https://localhost:7043. (${message})`);
      console.error('Load games error', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteGame = async (gameId: number) => {
    try {
      await gameAPI.deleteGame(gameId);
      removeLocalCoverUrl(gameId);
      setGames(games.filter((g) => g.id !== gameId));
      if (selectedGame?.id === gameId) {
        setSelectedGame(null);
      }
    } catch (err) {
      setError('Failed to delete game');
      console.error(err);
    }
  };

  const handleOpenCreate = () => {
    setEditingGame(null);
    setShowForm(true);
  };

  const handleOpenEdit = (game: Game) => {
    setEditingGame(game);
    setShowForm(true);
  };

  const handleGameSaved = (savedGame: Game) => {
    console.log('💾 Game saved (frontend):', savedGame);
    
    if (savedGame.coverUrl) {
      setLocalCoverUrl(savedGame.id, savedGame.coverUrl);
    }

    setGames((prev) => {
      const existingIndex = prev.findIndex((g) => g.id === savedGame.id);
      if (existingIndex >= 0) {
        console.log('📝 Updating existing game in list');
        const updated = [...prev];
        updated[existingIndex] = savedGame;
        return updated;
      }
      console.log('➕ Adding new game to list');
      return [...prev, savedGame];
    });

    setSelectedGame(savedGame);
    setShowForm(false);
    setEditingGame(null);

    // Auto-reload games from API after save to confirm DB persistence
    setTimeout(() => {
      console.log('🔄 Auto-reloading games from API to verify persistence...');
      loadGames();
    }, 500);
  };

  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedGame && !showForm) {
    return (
      <GameDetails
        game={selectedGame}
        onBack={() => setSelectedGame(null)}
        onDelete={handleDeleteGame}
        onEdit={handleOpenEdit}
      />
    );
  }

  if (showForm) {
    return (
      <AddGameForm
        onClose={() => {
          setShowForm(false);
          setEditingGame(null);
          if (selectedGame) setSelectedGame(null);
        }}
        onGameSaved={handleGameSaved}
        initialGame={editingGame ?? undefined}
      />
    );
  }

  return (
    <div className="game-library">
      <div className="library-header">
        <h1>🎮 Game Library</h1>
        <button className="add-game-btn" onClick={handleOpenCreate}>
          + Add Game
        </button>
        <input
          type="text"
          className="search-input"
          placeholder="Search games..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading games...</div>
      ) : filteredGames.length === 0 ? (
        <div className="no-games">No games found. Add one to get started!</div>
      ) : (
        <div className="games-grid">
          {filteredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onClick={setSelectedGame}
              onDelete={handleDeleteGame}
            />
          ))}
        </div>
      )}
    </div>
  );
};
