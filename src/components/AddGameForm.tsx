import React, { useState, useEffect } from 'react';
import type { CreateGameDto, Game } from '../types';
import { gameAPI } from '../api/gameAPI';
import '../styles/AddGameForm.css';

interface AddGameFormProps {
  onGameSaved: (game: Game) => void;
  onClose: () => void;
  initialGame?: Game;
}

export const AddGameForm: React.FC<AddGameFormProps> = ({ onGameSaved, onClose, initialGame }) => {
  const getLocalDateString = (): string => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);

  useEffect(() => {
    const loadGenres = async () => {
      try {
        const data = await gameAPI.getAllGenres();
        if (Array.isArray(data) && data.length > 0) {
          setGenres(data);
        } else {
          // Fallback com IDs CORRETOS do banco de dados
          setGenres([
            { id: 2, name: 'Ação' },
            { id: 3, name: 'Aventura' },
            { id: 4, name: 'Indie' },
            { id: 1, name: 'RPG' },
            { id: 5, name: 'Terror' },
            { id: 6, name: 'Esporte' },
          ]);
        }
      } catch (err) {
        console.error('Erro ao buscar gêneros:', err);
        setGenres([
          { id: 2, name: 'Ação' },
          { id: 3, name: 'Aventura' },
          { id: 4, name: 'Indie' },
          { id: 1, name: 'RPG' },
          { id: 5, name: 'Terror' },
          { id: 6, name: 'Esporte' },
        ]);
      }
    };

    loadGenres();
  }, []);

  const [formData, setFormData] = useState<CreateGameDto>({
    title: initialGame?.title ?? '',
    price: initialGame?.price ?? 0,
    releaseDate: initialGame?.releaseDate ?? getLocalDateString(),
    genreIds: [],
    coverUrl: initialGame?.coverUrl ?? '',
  });
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>(initialGame?.coverUrl ?? '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<{ type: 'pending' | 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    if (initialGame && genres.length > 0) {
      const genreNameToIdMap = genres.reduce<Record<string, number>>((acc, g) => {
        acc[g.name.toLowerCase()] = g.id;
        return acc;
      }, {});

      const initialGenreIds = initialGame.genres
        .map((name) => genreNameToIdMap[name.toLowerCase()])
        .filter((id): id is number => typeof id === 'number');

      setFormData((prev) => ({
        ...prev,
        genreIds: initialGenreIds,
      }));
    }
  }, [initialGame, genres]);

  const getGenreNamesByIds = (ids: number[]): string[] =>
    ids
      .map((id) => genres.find((genre) => genre.id === id)?.name)
      .filter((name): name is string => Boolean(name));

  const toggleGenre = (id: number) => {
    setFormData((prev) => {
      const genreIds = prev.genreIds.includes(id)
        ? prev.genreIds.filter((g) => g !== id)
        : [...prev.genreIds, id];
      return { ...prev, genreIds };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      setSyncStatus(null);

      let finalCoverUrl = formData.coverUrl;

      if (coverFile && !(formData.coverUrl?.startsWith('data:') ?? false)) {
        await new Promise<void>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            finalCoverUrl = reader.result as string;
            resolve();
          };
          reader.onerror = () => reject(new Error('Failed to read file'));
          reader.readAsDataURL(coverFile);
        });
      }

      const submitData = {
        ...formData,
        coverUrl: finalCoverUrl,
      };

      console.log('📤 FULL SUBMIT DATA:', JSON.stringify(submitData, null, 2));
      console.log('✅ Selected Genre IDs:', submitData.genreIds);
      console.log('📋 Genre mapping:', genres.map(g => `${g.id}=${g.name}`).join(', '));
      console.log('📤 Sending to API:', { gameId: initialGame?.id, submittedGenreIds: submitData.genreIds });
      setSyncStatus({ type: 'pending', message: '⏳ Saving to database...' });

      if (initialGame) {
        await gameAPI.updateGame(initialGame.id, submitData);
        console.log('✅ API call successful');

        // Revalidate from API to confirm persistence
        const refreshedGame = await gameAPI.getGameById(initialGame.id);
        console.log('🔄 Refreshed game from DB:', refreshedGame);

        const expectedGenres = getGenreNamesByIds(submitData.genreIds);
        const actualGenres = refreshedGame.genres || [];

        console.log('🔍 Genre Sync Check:', {
          sent: submitData.genreIds,
          expectedGenres,
          actualGenres,
          match: JSON.stringify(expectedGenres.sort()) === JSON.stringify(actualGenres.sort()),
        });
        console.log('🎯 EXPECTED:', JSON.stringify(expectedGenres.sort()));
        console.log('🎯 ACTUAL:', JSON.stringify(actualGenres.sort()));

        if (JSON.stringify(expectedGenres.sort()) === JSON.stringify(actualGenres.sort())) {
          setSyncStatus({
            type: 'success',
            message: '✅ All changes saved to database!',
          });
        } else {
          setSyncStatus({
            type: 'error',
            message: `❌ Some genres mismatched: selected [${expectedGenres.join(', ')}], DB returned [${actualGenres.join(', ')}]. Showing selection to user.`,
          });
        }

        const updatedGame = {
          ...refreshedGame,
          genres: expectedGenres.length ? expectedGenres : actualGenres,
          coverUrl: submitData.coverUrl,
        };

        onGameSaved(updatedGame);
      } else {
        const created = await gameAPI.createGame(submitData);

        const selectedGenres = getGenreNamesByIds(submitData.genreIds);
        setSyncStatus({
          type: 'success',
          message: '✅ Game created successfully!',
        });

        const createdGame = {
          ...created,
          genres: selectedGenres.length ? selectedGenres : created.genres,
          coverUrl: finalCoverUrl || created.coverUrl,
        };

        onGameSaved(createdGame);
      }

      // Auto close after 2 seconds on success
      setTimeout(() => {
        if (syncStatus?.type === 'success') {
          onClose();
        }
      }, 2000);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      console.error('❌ Submit error:', errorMsg);
      setError(errorMsg);
      setSyncStatus({
        type: 'error',
        message: `Network Error: ${errorMsg}`,
      });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    return () => {
      if (coverFile && coverPreview.startsWith('blob:')) {
        URL.revokeObjectURL(coverPreview);
      }
    };
  }, [coverFile, coverPreview]);

  return (
    <div className="modal-overlay">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        <h2>{initialGame ? 'Edit Game' : 'Add New Game'}</h2>

        {error && <div className="error-message">{error}</div>}
        {syncStatus && (
          <div className={`sync-status ${syncStatus.type}`}>
            {syncStatus.message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Game title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price *</label>
            <input
              id="price"
              type="number"
              required
              min="0"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              placeholder="0.00"
            />
          </div>

          <div className="form-group">
            <label htmlFor="releaseDate">Release Date *</label>
            <input
              id="releaseDate"
              type="date"
              required
              value={formData.releaseDate}
              onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="coverImage">Cover Image</label>
            <input
              id="coverImage"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const objectUrl = URL.createObjectURL(file);
                  setCoverFile(file);
                  setCoverPreview(objectUrl);
                  setFormData((prev) => ({ ...prev, coverUrl: objectUrl }));
                } else {
                  setCoverFile(null);
                  setCoverPreview('');
                  setFormData((prev) => ({ ...prev, coverUrl: '' }));
                }
              }}
            />
            {coverPreview && (
              <div className="cover-preview-container">
                <img className="cover-preview" src={coverPreview} alt="Cover preview" />
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Genres *</label>
            <div className="genre-checkbox-grid">
              {genres.map((genre) => (
                <label key={genre.id} className="genre-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.genreIds.includes(genre.id)}
                    onChange={() => toggleGenre(genre.id)}
                  />
                  {genre.name}
                </label>
              ))}
            </div>
            {formData.genreIds.length === 0 && <p className="field-note">Select at least one genre</p>}
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? (initialGame ? 'Saving...' : 'Adding...') : (initialGame ? 'Save Changes' : 'Add Game')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
