/* Game Library API - Frontend Types */

export interface Genre {
  id: number;
  name: string;
}

export interface Game {
  id: number;
  title: string;
  price: number;
  releaseDate: string;
  genres: string[];
  coverUrl?: string;
}

export interface CreateGameDto {
  title: string;
  price: number;
  releaseDate: string;
  genreIds: number[];
  coverUrl?: string;
}
