import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Movie } from '@/types';

interface MovieStore {
  favorites: Movie[];
  addToFavorites: (movie: Movie) => void;
  removeFromFavorites: (movieId: number) => void;
  isFavorite: (movieId: number) => boolean;
  clearFavorites: () => void;
}

export const useMovieStore = create<MovieStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      addToFavorites: (movie) => {
        const { favorites } = get();
        if (!favorites.find((m) => m.id === movie.id)) {
          set({ favorites: [...favorites, movie] });
        }
      },
      removeFromFavorites: (movieId) => {
        set({ favorites: get().favorites.filter((m) => m.id !== movieId) });
      },
      isFavorite: (movieId) => {
        return get().favorites.some((m) => m.id === movieId);
      },
      clearFavorites: () => {
        set({ favorites: [] });
      },
    }),
    {
      name: 'tmdb-movies-favorites',
    }
  )
);

