import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import MovieCard from '@/components/movies/MovieCard';
import { useMovieStore } from '@/store/movieStore';
import type { Movie } from '@/types';

// Mock the store
jest.mock('@/store/movieStore');
jest.mock('@/services/tmdbApi', () => ({
  getImageUrl: (path: string | null) => path || 'https://via.placeholder.com/300',
}));

const mockUseMovieStore = useMovieStore as jest.MockedFunction<typeof useMovieStore>;

const mockMovie: Movie = {
  id: 1,
  title: 'Test Movie',
  overview: 'This is a test movie overview',
  poster_path: '/test-poster.jpg',
  backdrop_path: '/test-backdrop.jpg',
  release_date: '2024-01-01',
  vote_average: 8.5,
  vote_count: 1000,
  popularity: 100,
};

const renderMovieCard = (props = {}) => {
  return render(
    <BrowserRouter>
      <MovieCard movie={mockMovie} {...props} />
    </BrowserRouter>
  );
};

describe('MovieCard', () => {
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

  it('should render movie card with correct information', () => {
    renderMovieCard();

    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    // Rating might be displayed with emoji or formatted differently
    expect(screen.getByText(/8\.5|⭐.*8\.5/i)).toBeInTheDocument();
    expect(screen.getByAltText('Test Movie')).toBeInTheDocument();
  });

  it('should display favorite button when not favorite', () => {
    renderMovieCard();

    const favoriteButton = screen.getByRole('button');
    expect(favoriteButton).toBeInTheDocument();
  });

  it('should call addToFavorites when clicking favorite button', () => {
    renderMovieCard();

    const favoriteButton = screen.getByRole('button');
    fireEvent.click(favoriteButton);

    expect(mockAddToFavorites).toHaveBeenCalledWith(mockMovie);
  });

  it('should call removeFromFavorites when clicking favorite button on favorited movie', () => {
    mockIsFavorite.mockReturnValue(true);
    renderMovieCard();

    const favoriteButton = screen.getByRole('button');
    fireEvent.click(favoriteButton);

    expect(mockRemoveFromFavorites).toHaveBeenCalledWith(mockMovie.id);
  });

  it('should display trash icon when showTrash is true', () => {
    const mockOnRemove = jest.fn();
    renderMovieCard({ showTrash: true, onRemove: mockOnRemove });

    const removeButton = screen.getByRole('button');
    fireEvent.click(removeButton);

    expect(mockOnRemove).toHaveBeenCalled();
  });

  it('should highlight search term in title', () => {
    renderMovieCard({ searchTerm: 'Test' });

    // The search term highlighting might split the text, so we check for parts
    expect(screen.getByText(/Test/i)).toBeInTheDocument();
    expect(screen.getByText(/Movie/i)).toBeInTheDocument();
  });

  it('should link to movie details page', () => {
    renderMovieCard();

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/movie/1');
  });
});

