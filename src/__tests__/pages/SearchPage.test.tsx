import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import SearchPage from '@/pages/SearchPage';
import { tmdbApi } from '@/services/tmdbApi';
import type { Movie, TMDBResponse } from '@/types';

jest.mock('@/services/tmdbApi');

const mockUseSearchParams = jest.fn(() => [new URLSearchParams('?q=test')]);

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useSearchParams: () => mockUseSearchParams(),
}));

const mockMovies: Movie[] = [
  {
    id: 1,
    title: 'Search Result Movie',
    overview: 'Overview',
    poster_path: '/poster.jpg',
    backdrop_path: '/backdrop.jpg',
    release_date: '2024-01-01',
    vote_average: 8.5,
    vote_count: 1000,
    popularity: 100,
  },
];

const mockResponse: TMDBResponse<Movie> = {
  page: 1,
  results: mockMovies,
  total_pages: 5,
  total_results: 100,
};

describe('SearchPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render search results', async () => {
    (tmdbApi.searchMovies as jest.Mock).mockResolvedValue(mockResponse);

    render(
      <BrowserRouter>
        <SearchPage />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Resultados para:/i)).toBeInTheDocument();
      expect(screen.getByText('Search Result Movie')).toBeInTheDocument();
    });
  });

  it('should display search query in results', async () => {
    (tmdbApi.searchMovies as jest.Mock).mockResolvedValue(mockResponse);

    render(
      <BrowserRouter>
        <SearchPage />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/test/i)).toBeInTheDocument();
    });
  });

  it('should display total results count', async () => {
    (tmdbApi.searchMovies as jest.Mock).mockResolvedValue(mockResponse);

    render(
      <BrowserRouter>
        <SearchPage />
      </BrowserRouter>
    );

    await waitFor(() => {
      // The text might be formatted differently, check for parts of it
      expect(screen.getByText(/100/i)).toBeInTheDocument();
      expect(screen.getByText(/filme/i)).toBeInTheDocument();
    });
  });

  it('should display error message on fetch failure', async () => {
    (tmdbApi.searchMovies as jest.Mock).mockRejectedValue({
      message: 'Search failed',
    });

    render(
      <BrowserRouter>
        <SearchPage />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Search failed|Falha ao buscar filmes/i)).toBeInTheDocument();
    });
  });
});

