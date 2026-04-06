import React from 'react';
import type { Game } from '../types';
import { formatDateOnlyLong } from '../utils/dateUtils';
import { addGameToMyLibrary } from './Store';
import '../styles/GameDetails.css';

interface GameDetailsProps {
  game: Game;
  onBack: () => void;
  onDelete: (gameId: number) => void;
  onEdit: (game: Game) => void;
  onAddToLibrary?: () => void;
}

export const GameDetails: React.FC<GameDetailsProps> = ({ game, onBack, onDelete, onEdit, onAddToLibrary }) => {
  const handleDelete = () => {
    if (window.confirm(`Delete "${game.title}"?`)) {
      onDelete(game.id);
      onBack();
    }
  };

  const handleAddToLibrary = () => {
    console.log('➕ Adding game to library from details:', game);
    addGameToMyLibrary(game);
    console.log('✅ Game added, triggering callback');
    onAddToLibrary?.();
  };

  return (
    <div className="game-details">
      <button className="back-button" onClick={onBack}>
        ← Back to Library
      </button>

      <div className="details-container">
        <div className="game-image-large">
          {game.coverUrl ? (
            <img className="game-image-large-img" src={game.coverUrl} alt={`${game.title} cover`} />
          ) : (
            <span className="game-placeholder-large">🎮</span>
          )}
        </div>

        <div className="game-info">
          <div className="detail-actions" style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <button className="edit-btn" onClick={() => onEdit(game)}>
              Edit
            </button>
            <button className="delete-btn" onClick={handleDelete}>
              Delete Game
            </button>
          </div>

          <h1>{game.title}</h1>

          <div className="info-section">
            <h3>Price</h3>
            <p className="price">${game.price.toFixed(2)}</p>
          </div>

          <div className="info-section">
            <h3>Release Date</h3>
            <p>{formatDateOnlyLong(game.releaseDate)}</p>
          </div>

          {game.genres && game.genres.length > 0 && (
            <div className="info-section">
              <h3>Genres</h3>
              <div className="genres-list">
                {game.genres.map((genre, idx) => (
                  <span key={idx} className="genre-badge">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="action-buttons">
            <button className="add-to-library-btn" onClick={handleAddToLibrary}>
              Add to Library
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
