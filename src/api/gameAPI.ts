/* Game Library API Client
   Built by GitHub Copilot (Claude Haiku) */

import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { Game, CreateGameDto, Genre } from '../types';

// API is served at the root path from GameLibraryApi (Swagger shows /games routes)
const API_BASE_URL = 'https://localhost:7043';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const gameAPI = {
  // Get all games
  getAllGames: async (): Promise<Game[]> => {
    try {
      const response = await axiosInstance.get<Game[]>('/games');
      return response.data;
    } catch (error) {
      console.error('Error fetching games:', error);
      throw error;
    }
  },

  // Get all genres
  getAllGenres: async (): Promise<Genre[]> => {
    try {
      const response = await axiosInstance.get<Genre[]>('/genres');
      return response.data;
    } catch (error) {
      console.error('Error fetching genres:', error);
      throw error;
    }
  },

  // Get a single game by ID
  getGameById: async (id: number): Promise<Game> => {
    try {
      console.log(`📥 [GET /games/${id}]`);
      const response = await axiosInstance.get<Game>(`/games/${id}`);
      console.log(`✅ [GET /games/${id}] Response:`, response.data);
      return response.data;
    } catch (error) {
      console.error(`❌ [GET /games/${id}] Error:`, error);
      throw error;
    }
  },

  // Create a new game
  createGame: async (game: CreateGameDto): Promise<Game> => {
    try {
      const response = await axiosInstance.post<Game>('/games', game);
      return response.data;
    } catch (error) {
      console.error('Error creating game:', error);
      throw error;
    }
  },

  // Update a game
  updateGame: async (id: number, game: CreateGameDto): Promise<void> => {
    try {
      console.log(`📤 [PUT /games/${id}]`, game);
      const response = await axiosInstance.put(`/games/${id}`, game);
      console.log(`✅ [PUT /games/${id}] Response:`, response.status, response.data);
    } catch (error) {
      console.error(`❌ [PUT /games/${id}] Error:`, error);
      throw error;
    }
  },

  // Delete a game
  deleteGame: async (id: number): Promise<void> => {
    try {
      await axiosInstance.delete(`/games/${id}`);
    } catch (error) {
      console.error(`Error deleting game ${id}:`, error);
      throw error;
    }
  },
};
