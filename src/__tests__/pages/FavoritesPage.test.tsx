import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import FavoritesPage from '@/pages/FavoritesPage';
import { useMovieStore } from '@/store/movieStore';
import type { Movie } from '@/types';

jest.mock('@/store/movieStore');

const mockUseMovieStore = useMovieStore as jest.MockedFunction<typeof useMovieStore>;

const mockMovies: Movie[] = [
  {
    id: 1,
    title: 'Favorite Movie 1',
    overview: 'Overview 1',
    poster_path: '/poster1.jpg',
    backdrop_path: '/backdrop1.jpg',
    release_date: '2024-01-01',
    vote_average: 8.5,
    vote_count: 1000,
    popularity: 100,
  },
  {
    id: 2,
    title: 'Favorite Movie 2',
    overview: 'Overview 2',
    poster_path: '/poster2.jpg',
    backdrop_path: '/backdrop2.jpg',
    release_date: '2024-02-01',
    vote_average: 7.5,
    vote_count: 500,
    popularity: 50,
  },
];

describe('FavoritesPage', () => {
  const mockClearFavorites = jest.fn();
  const mockRemoveFromFavorites = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseMovieStore.mockReturnValue({
      favorites: mockMovies,
      clearFavorites: mockClearFavorites,
      removeFromFavorites: mockRemoveFromFavorites,
      addToFavorites: jest.fn(),
      isFavorite: jest.fn((id) => mockMovies.some((m) => m.id === id)),
    });
  });

  it('should render favorites page with movies', () => {
    render(
      <BrowserRouter>
        <FavoritesPage />
      </BrowserRouter>
    );

    expect(screen.getByText('Meus Filmes Favoritos')).toBeInTheDocument();
    expect(screen.getByText('Favorite Movie 1')).toBeInTheDocument();
    expect(screen.getByText('Favorite Movie 2')).toBeInTheDocument();
  });

  it('should display empty state when no favorites', () => {
    mockUseMovieStore.mockReturnValue({
      favorites: [],
      clearFavorites: mockClearFavorites,
      removeFromFavorites: mockRemoveFromFavorites,
      addToFavorites: jest.fn(),
      isFavorite: jest.fn(() => false),
    });

    render(
      <BrowserRouter>
        <FavoritesPage />
      </BrowserRouter>
    );

    expect(screen.getByText('Nenhum filme favorito ainda')).toBeInTheDocument();
    expect(screen.getByText('Explorar Filmes')).toBeInTheDocument();
  });

  it('should call clearFavorites when clear button is clicked', () => {
    render(
      <BrowserRouter>
        <FavoritesPage />
      </BrowserRouter>
    );

    const clearButton = screen.getByText('Limpar Tudo');
    fireEvent.click(clearButton);

    expect(mockClearFavorites).toHaveBeenCalled();
  });

  it('should render sort dropdown', () => {
    render(
      <BrowserRouter>
        <FavoritesPage />
      </BrowserRouter>
    );

    // The Select component may render the placeholder differently
    // Check for the select trigger or any text related to sorting
    const selectTrigger = screen.getByRole('combobox');
    expect(selectTrigger).toBeInTheDocument();
  });

  it('should display correct favorite count', () => {
    render(
      <BrowserRouter>
        <FavoritesPage />
      </BrowserRouter>
    );

    expect(screen.getByText(/2 filmes favoritados/i)).toBeInTheDocument();
  });
});

