import React, { useState, useEffect } from 'react';
import type { Game } from '../types';
import { gameAPI } from '../api/gameAPI';
import { getMyLibraryGameIds } from './Store';
import '../styles/Profile.css';

export const Profile: React.FC = () => {
  const [username, setUsername] = useState(() => {
    return localStorage.getItem('userProfile_username') || 'Player';
  });

  const [isEditingName, setIsEditingName] = useState(false);
  const [tempUsername, setTempUsername] = useState(username);
  const [myGames, setMyGames] = useState<Game[]>([]);
  const [stats, setStats] = useState({
    totalSpent: 0,
    totalGames: 0,
    favGenre: 'N/A',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfileStats();
  }, []);

  const loadProfileStats = async () => {
    try {
      setLoading(true);
      const myIds = getMyLibraryGameIds();
      
      if (myIds.length === 0) {
        setStats({
          totalSpent: 0,
          totalGames: 0,
          favGenre: 'N/A',
        });
        setMyGames([]);
        setLoading(false);
        return;
      }

      const allGames = await gameAPI.getAllGames();
      const myGamesList = allGames.filter((g) => myIds.includes(g.id));
      
      // Calculate stats
      const totalSpent = myGamesList.reduce((sum, g) => sum + g.price, 0);
      
      const genreFreq: Record<string, number> = {};
      myGamesList.forEach((game) => {
        game.genres.forEach((genre) => {
          genreFreq[genre] = (genreFreq[genre] || 0) + 1;
        });
      });
      
      const favGenre = Object.entries(genreFreq).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
      
      setMyGames(myGamesList);
      setStats({
        totalSpent: parseFloat(totalSpent.toFixed(2)),
        totalGames: myGamesList.length,
        favGenre,
      });
    } catch (err) {
      console.error('Failed to load profile stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveName = () => {
    if (tempUsername.trim()) {
      setUsername(tempUsername.trim());
      localStorage.setItem('userProfile_username', tempUsername.trim());
      setIsEditingName(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          <span className="avatar-icon">👤</span>
        </div>
        
        <div className="profile-info">
          <div className="profile-name-section">
            {isEditingName ? (
              <div className="edit-name">
                <input
                  type="text"
                  value={tempUsername}
                  onChange={(e) => setTempUsername(e.target.value)}
                  autoFocus
                  className="name-input"
                />
                <button className="save-btn" onClick={handleSaveName}>Save</button>
                <button className="cancel-btn" onClick={() => setIsEditingName(false)}>Cancel</button>
              </div>
            ) : (
              <div className="profile-name-display">
                <h1>{username}</h1>
                <button className="edit-name-btn" onClick={() => setIsEditingName(true)}>
                  Edit
                </button>
              </div>
            )}
          </div>
          
          <p className="member-since">
            Member since {new Date().getFullYear()}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading profile...</div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{stats.totalGames}</div>
              <div className="stat-label">Games Owned</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">${stats.totalSpent.toFixed(2)}</div>
              <div className="stat-label">Total Spent</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.favGenre}</div>
              <div className="stat-label">Favorite Genre</div>
            </div>
          </div>

          {myGames.length > 0 && (
            <div className="library-preview">
              <h2>Recent Additions</h2>
              <div className="recent-games">
                {myGames.slice(-6).reverse().map((game) => (
                  <div key={game.id} className="recent-game-item">
                    <div className="game-cover-mini">
                      {game.coverUrl ? (
                        <img src={game.coverUrl} alt={game.title} />
                      ) : (
                        <span>🎮</span>
                      )}
                    </div>
                    <div className="game-info-mini">
                      <p className="game-title-mini">{game.title}</p>
                      <p className="game-price-mini">${game.price.toFixed(2)}</p>
                    </div>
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
