import React from 'react';
import type { Game } from '../types';
import { formatDateOnly } from '../utils/dateUtils';
import '../styles/GameCard.css';

interface GameCardProps {
  game: Game;
  onClick: (game: Game) => void;
  onDelete?: (gameId: number) => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onClick, onDelete }) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete && window.confirm(`Delete "${game.title}"?`)) {
      onDelete(game.id);
    }
  };

  return (
    <div className="game-card" onClick={() => onClick(game)}>
      <div className="game-card-image">
        {game.coverUrl ? (
          <img className="game-image" src={game.coverUrl} alt={`${game.title} Cover`} />
        ) : (
          <span className="game-placeholder">🎮</span>
        )}
      </div>
      <div className="game-card-content">
        <h3 className="game-title">{game.title}</h3>
        <p className="game-price">${game.price.toFixed(2)}</p>
        {game.genres && game.genres.length > 0 && (
          <div className="game-genres">
            {game.genres.map((genre, idx) => (
              <span key={idx} className="genre-tag">
                {genre}
              </span>
            ))}
          </div>
        )}
        <p className="game-release">📅 {formatDateOnly(game.releaseDate)}</p>
      </div>
      {onDelete && (
        <button className="delete-btn" onClick={handleDelete}>
          ✕
        </button>
      )}
    </div>
  );
};
