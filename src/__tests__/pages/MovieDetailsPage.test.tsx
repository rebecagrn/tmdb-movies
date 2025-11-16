import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import MovieDetailsPage from '@/pages/MovieDetailsPage';
import { tmdbApi } from '@/services/tmdbApi';
import { useMovieStore } from '@/store/movieStore';
import type { MovieDetails } from '@/types';

jest.mock('@/services/tmdbApi');
jest.mock('@/store/movieStore');
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => ({ id: '1' }),
}));

const mockUseMovieStore = useMovieStore as jest.MockedFunction<typeof useMovieStore>;

const mockMovieDetails: MovieDetails = {
  id: 1,
  title: 'Test Movie',
  overview: 'Test overview',
  poster_path: '/poster.jpg',
  backdrop_path: '/backdrop.jpg',
  release_date: '2024-01-01',
  vote_average: 8.5,
  vote_count: 1000,
  popularity: 100,
  genres: [
    { id: 1, name: 'Action' },
    { id: 2, name: 'Adventure' },
  ],
  runtime: 120,
  budget: 1000000,
  revenue: 5000000,
  production_companies: [
    { id: 1, name: 'Studio 1', logo_path: null, origin_country: 'US' },
  ],
  spoken_languages: [
    { english_name: 'English', iso_639_1: 'en', name: 'English' },
  ],
  status: 'Released',
  tagline: 'Test tagline',
};

describe('MovieDetailsPage', () => {
  const mockAddToFavorites = jest.fn();
  const mockRemoveFromFavorites = jest.fn();
  const mockIsFavorite = jest.fn(() => false);

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseMovieStore.mockReturnValue({
      favorites: [],
      addToFavorites: mockAddToFavorites,
      removeFromFavorites: mockRemoveFromFavorites,
      isFavorite: mockIsFavorite,
      clearFavorites: jest.fn(),
    });
  });

  it('should render movie details', async () => {
    (tmdbApi.getMovieDetails as jest.Mock).mockResolvedValue(mockMovieDetails);

    render(
      <BrowserRouter>
        <MovieDetailsPage />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Test Movie')).toBeInTheDocument();
      expect(screen.getByText('Test overview')).toBeInTheDocument();
      expect(screen.getByText('Action')).toBeInTheDocument();
      expect(screen.getByText('Adventure')).toBeInTheDocument();
    });
  });

  it('should display movie rating', async () => {
    (tmdbApi.getMovieDetails as jest.Mock).mockResolvedValue(mockMovieDetails);

    render(
      <BrowserRouter>
        <MovieDetailsPage />
      </BrowserRouter>
    );

    await waitFor(() => {
      // Rating might be displayed with emoji or formatted differently
      expect(screen.getByText(/8\.5|⭐.*8\.5/i)).toBeInTheDocument();
    });
  });

  it('should call addToFavorites when favorite button is clicked', async () => {
    (tmdbApi.getMovieDetails as jest.Mock).mockResolvedValue(mockMovieDetails);

    render(
      <BrowserRouter>
        <MovieDetailsPage />
      </BrowserRouter>
    );

    await waitFor(() => {
      const favoriteButton = screen.getByText('Adicionar aos Favoritos');
      favoriteButton.click();
      expect(mockAddToFavorites).toHaveBeenCalledWith(mockMovieDetails);
    });
  });

  it('should call removeFromFavorites when movie is already favorite', async () => {
    mockIsFavorite.mockReturnValue(true);
    (tmdbApi.getMovieDetails as jest.Mock).mockResolvedValue(mockMovieDetails);

    render(
      <BrowserRouter>
        <MovieDetailsPage />
      </BrowserRouter>
    );

    await waitFor(() => {
      const favoriteButton = screen.getByText('Remover dos Favoritos');
      favoriteButton.click();
      expect(mockRemoveFromFavorites).toHaveBeenCalledWith(mockMovieDetails.id);
    });
  });
});

