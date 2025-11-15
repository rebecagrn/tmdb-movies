import MovieCard from './MovieCard';
import type { Movie } from '@/types';

interface MovieGridProps {
  movies: Movie[];
  isLoading?: boolean;
  searchTerm?: string;
  showTrash?: boolean;
  onRemove?: (movieId: number) => void;
}

const MovieGrid = ({ movies, isLoading, searchTerm, showTrash, onRemove }: MovieGridProps) => {
  if (isLoading && movies.length === 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="h-[500px] sm:h-[550px] lg:h-[600px] animate-pulse rounded-lg glass border-white/10"
          />
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-lg text-muted-foreground">Nenhum filme encontrado</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          searchTerm={searchTerm}
          showTrash={showTrash}
          onRemove={onRemove ? () => onRemove(movie.id) : undefined}
        />
      ))}
    </div>
  );
};

export default MovieGrid;

