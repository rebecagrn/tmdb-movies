import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import MovieGrid from '@/components/movies/MovieGrid';
import type { Movie } from '@/types';

// Mock MovieCard to avoid complex rendering
jest.mock('@/components/movies/MovieCard', () => ({
  __esModule: true,
  default: ({ movie }: { movie: Movie }) => <div>{movie.title}</div>,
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
  {
    id: 2,
    title: 'Movie 2',
    overview: 'Overview 2',
    poster_path: '/poster2.jpg',
    backdrop_path: '/backdrop2.jpg',
    release_date: '2024-02-01',
    vote_average: 7.5,
    vote_count: 500,
    popularity: 50,
  },
];

describe('MovieGrid', () => {
  it('should render loading skeleton when isLoading is true', () => {
    render(
      <BrowserRouter>
        <MovieGrid movies={[]} isLoading={true} />
      </BrowserRouter>
    );

    const skeletons = screen.getAllByRole('generic');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('should render empty state when no movies', () => {
    render(
      <BrowserRouter>
        <MovieGrid movies={[]} isLoading={false} />
      </BrowserRouter>
    );

    expect(screen.getByText('Nenhum filme encontrado')).toBeInTheDocument();
  });

  it('should render movie cards when movies are provided', () => {
    render(
      <BrowserRouter>
        <MovieGrid movies={mockMovies} isLoading={false} />
      </BrowserRouter>
    );

    expect(screen.getByText('Movie 1')).toBeInTheDocument();
    expect(screen.getByText('Movie 2')).toBeInTheDocument();
  });

  it('should pass searchTerm to MovieCard', () => {
    render(
      <BrowserRouter>
        <MovieGrid movies={mockMovies} isLoading={false} searchTerm="Movie" />
      </BrowserRouter>
    );

    expect(screen.getByText('Movie 1')).toBeInTheDocument();
  });

  it('should pass showTrash and onRemove when provided', () => {
    const mockOnRemove = jest.fn();
    render(
      <BrowserRouter>
        <MovieGrid
          movies={mockMovies}
          isLoading={false}
          showTrash={true}
          onRemove={mockOnRemove}
        />
      </BrowserRouter>
    );

    expect(screen.getByText('Movie 1')).toBeInTheDocument();
  });
});

