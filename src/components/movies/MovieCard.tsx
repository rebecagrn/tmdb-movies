import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useMovieStore } from '@/store/movieStore';
import { getImageUrl } from '@/services/tmdbApi';
import { truncateText } from '@/lib/utils';
import type { Movie } from '@/types';
import { cn } from '@/lib/utils';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieStore();
  const favorite = isFavorite(movie.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  return (
    <Link to={`/movie/${movie.id}`}>
      <Card className="group h-full transition-all hover:shadow-lg">
        <div className="relative overflow-hidden">
          <img
            src={getImageUrl(movie.poster_path, 'w500')}
            alt={movie.title}
            className="h-[400px] w-full object-cover transition-transform group-hover:scale-105"
            loading="lazy"
          />
          <Button
            size="icon"
            variant="secondary"
            className={cn(
              'absolute right-2 top-2',
              favorite && 'bg-red-500 text-white hover:bg-red-600'
            )}
            onClick={handleFavoriteClick}
          >
            <Heart className={cn('h-4 w-4', favorite && 'fill-current')} />
          </Button>
        </div>
        <CardHeader>
          <h3 className="line-clamp-2 font-semibold">{movie.title}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{new Date(movie.release_date).getFullYear()}</span>
            <span>•</span>
            <span>⭐ {movie.vote_average.toFixed(1)}</span>
          </div>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-3 text-sm text-muted-foreground">
            {truncateText(movie.overview, 120)}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default MovieCard;

