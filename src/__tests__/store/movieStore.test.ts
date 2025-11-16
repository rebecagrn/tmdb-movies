import { renderHook, act } from '@testing-library/react';
import { useMovieStore } from '@/store/movieStore';
import type { Movie } from '@/types';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('MovieStore', () => {
  beforeEach(() => {
    localStorageMock.clear();
    const { result } = renderHook(() => useMovieStore());
    act(() => {
      result.current.clearFavorites();
    });
  });

  const mockMovie: Movie = {
    id: 1,
    title: 'Test Movie',
    overview: 'Test overview',
    poster_path: '/test.jpg',
    backdrop_path: '/backdrop.jpg',
    release_date: '2024-01-01',
    vote_average: 8.5,
    vote_count: 1000,
    popularity: 100,
  };

  describe('addToFavorites', () => {
    it('should add a movie to favorites', () => {
      const { result } = renderHook(() => useMovieStore());

      act(() => {
        result.current.addToFavorites(mockMovie);
      });

      expect(result.current.favorites).toHaveLength(1);
      expect(result.current.favorites[0]).toEqual(mockMovie);
    });

    it('should not add duplicate movies', () => {
      const { result } = renderHook(() => useMovieStore());

      act(() => {
        result.current.addToFavorites(mockMovie);
        result.current.addToFavorites(mockMovie);
      });

      expect(result.current.favorites).toHaveLength(1);
    });
  });

  describe('removeFromFavorites', () => {
    it('should remove a movie from favorites', () => {
      const { result } = renderHook(() => useMovieStore());

      act(() => {
        result.current.addToFavorites(mockMovie);
        result.current.removeFromFavorites(mockMovie.id);
      });

      expect(result.current.favorites).toHaveLength(0);
    });

    it('should not remove if movie is not in favorites', () => {
      const { result } = renderHook(() => useMovieStore());

      act(() => {
        result.current.removeFromFavorites(999);
      });

      expect(result.current.favorites).toHaveLength(0);
    });
  });

  describe('isFavorite', () => {
    it('should return true if movie is favorite', () => {
      const { result } = renderHook(() => useMovieStore());

      act(() => {
        result.current.addToFavorites(mockMovie);
      });

      expect(result.current.isFavorite(mockMovie.id)).toBe(true);
    });

    it('should return false if movie is not favorite', () => {
      const { result } = renderHook(() => useMovieStore());

      expect(result.current.isFavorite(999)).toBe(false);
    });
  });

  describe('clearFavorites', () => {
    it('should clear all favorites', () => {
      const { result } = renderHook(() => useMovieStore());

      act(() => {
        result.current.addToFavorites(mockMovie);
        result.current.addToFavorites({ ...mockMovie, id: 2 });
        result.current.clearFavorites();
      });

      expect(result.current.favorites).toHaveLength(0);
    });
  });
});

