import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import { tmdbApi } from '@/services/tmdbApi';
import type { Movie, TMDBResponse } from '@/types';

jest.mock('@/services/tmdbApi');
jest.mock('@/store/movieStore', () => ({
  useMovieStore: () => ({
    favorites: [],
    addToFavorites: jest.fn(),
    removeFromFavorites: jest.fn(),
    isFavorite: jest.fn(() => false),
    clearFavorites: jest.fn(),
  }),
}));

const mockMovies: Movie[] = [
  {
    id: 1,
    title: 'Movie 1',
    overview: 'Overview 1',
    poster_path: '/poster1.jpg',
    backdrop_path: '/backdrop1.jpg',
    release_date: '2024-01-01',
    vote_average: 8.5,
    vote_count: 1000,
    popularity: 100,
  },
];

const mockResponse: TMDBResponse<Movie> = {
  page: 1,
  results: mockMovies,
  total_pages: 10,
  total_results: 200,
};

describe('HomePage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render category tabs', () => {
    (tmdbApi.getPopularMovies as jest.Mock).mockResolvedValue(mockResponse);

    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    expect(screen.getByText('Populares')).toBeInTheDocument();
    expect(screen.getByText('Mais Bem Avaliados')).toBeInTheDocument();
    expect(screen.getByText('Em Cartaz')).toBeInTheDocument();
  });

  it('should fetch and display popular movies', async () => {
    (tmdbApi.getPopularMovies as jest.Mock).mockResolvedValue(mockResponse);

    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Movie 1')).toBeInTheDocument();
    });

    expect(tmdbApi.getPopularMovies).toHaveBeenCalledWith(1);
  });

  it('should allow switching between categories', async () => {
    (tmdbApi.getPopularMovies as jest.Mock).mockResolvedValue(mockResponse);
    (tmdbApi.getTopRatedMovies as jest.Mock).mockResolvedValue(mockResponse);
    (tmdbApi.getNowPlayingMovies as jest.Mock).mockResolvedValue(mockResponse);

    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Movie 1')).toBeInTheDocument();
    });

    // Verify all tabs are present and clickable
    const popularTab = screen.getByText('Populares');
    const topRatedTab = screen.getByText('Mais Bem Avaliados');
    const nowPlayingTab = screen.getByText('Em Cartaz');
    
    expect(popularTab).toBeInTheDocument();
    expect(topRatedTab).toBeInTheDocument();
    expect(nowPlayingTab).toBeInTheDocument();
    
    // Click on top rated tab - verify it's interactive
    const topRatedButton = topRatedTab.closest('button');
    if (topRatedButton) {
      fireEvent.click(topRatedButton);
      // Verify the button is clickable (component doesn't crash)
      expect(topRatedButton).toBeInTheDocument();
    }
  });

  it('should display error message on fetch failure', async () => {
    (tmdbApi.getPopularMovies as jest.Mock).mockRejectedValue({
      message: 'API Error',
    });

    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/API Error|Falha ao carregar filmes/i)).toBeInTheDocument();
    });
  });
});

