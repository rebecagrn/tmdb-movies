import axios from 'axios';
import type { Movie, MovieDetails, TMDBResponse, ApiError } from '@/types';
import { getEnvVar } from '@/config/env';

const API_BASE_URL = 'https://api.themoviedb.org/3';

// Get API key dynamically to ensure it's available when needed
const getApiKey = () => getEnvVar('VITE_TMDB_API_KEY');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  params: {
    language: 'pt-BR', // Default language - can be changed if needed
  },
});

// Add API key to all requests via interceptor
apiClient.interceptors.request.use((config) => {
  if (config.params) {
    config.params.api_key = getApiKey();
  } else {
    config.params = { api_key: getApiKey() };
  }
  return config;
});

// Interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError: ApiError = {
      message: error.response?.data?.status_message || error.message || 'An error occurred',
      status_code: error.response?.status,
    };
    return Promise.reject(apiError);
  }
);

export const tmdbApi = {
  // Get popular movies
  getPopularMovies: async (page: number = 1): Promise<TMDBResponse<Movie>> => {
    const response = await apiClient.get<TMDBResponse<Movie>>('/movie/popular', {
      params: { page },
    });
    return response.data;
  },

  // Get top rated movies
  getTopRatedMovies: async (page: number = 1): Promise<TMDBResponse<Movie>> => {
    const response = await apiClient.get<TMDBResponse<Movie>>('/movie/top_rated', {
      params: { page },
    });
    return response.data;
  },

  // Get now playing movies
  getNowPlayingMovies: async (page: number = 1): Promise<TMDBResponse<Movie>> => {
    const response = await apiClient.get<TMDBResponse<Movie>>('/movie/now_playing', {
      params: { page },
    });
    return response.data;
  },

  // Search movies
  searchMovies: async (query: string, page: number = 1): Promise<TMDBResponse<Movie>> => {
    const response = await apiClient.get<TMDBResponse<Movie>>('/search/movie', {
      params: { query, page },
    });
    return response.data;
  },

  // Get movie details
  getMovieDetails: async (movieId: number): Promise<MovieDetails> => {
    const response = await apiClient.get<MovieDetails>(`/movie/${movieId}`);
    return response.data;
  },

  // Get movie genres
  getGenres: async () => {
    const response = await apiClient.get<{ genres: Array<{ id: number; name: string }> }>('/genre/movie/list');
    return response.data.genres;
  },
};

// Helper function to get full image URL
export const getImageUrl = (path: string | null, size: 'w200' | 'w300' | 'w500' | 'w780' | 'original' = 'w500'): string => {
  if (!path) {
    return 'https://via.placeholder.com/500x750?text=No+Image';
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

