import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useMovieStore } from '@/store/movieStore';
import { getImageUrl } from '@/services/tmdbApi';
import type { Movie } from '@/types';
import { cn } from '@/lib/utils';

interface MovieCardProps {
  movie: Movie;
  searchTerm?: string; // Termo de busca para destacar no título
  showTrash?: boolean; // Mostrar ícone de lixeira (para página de favoritos)
  onRemove?: () => void; // Callback para remover
}

const MovieCard = ({ movie, searchTerm, showTrash = false, onRemove }: MovieCardProps) => {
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

  const handleRemoveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onRemove) {
      onRemove();
    }
  };

  // Função para destacar o termo de busca no título
  const highlightSearchTerm = (text: string, term?: string) => {
    if (!term || !text) return text;
    
    const regex = new RegExp(`(${term})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <span key={index} className="bg-yellow-400 text-black font-semibold">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <Link to={`/movie/${movie.id}`}>
      <Card className="group h-full transition-all hover:shadow-lg">
        <div className="relative overflow-hidden">
          <img
            src={getImageUrl(movie.poster_path, 'w300')}
            alt={movie.title}
            className="h-[450px] w-full object-cover transition-transform group-hover:scale-105"
            loading="lazy"
          />
          {showTrash ? (
            <Button
              size="icon"
              variant="destructive"
              className="absolute right-2 top-2 bg-white/90 hover:bg-white text-destructive"
              onClick={handleRemoveClick}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          ) : (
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
          )}
          {/* Badge de nota no canto inferior esquerdo */}
          <Badge className="absolute bottom-2 left-2 bg-yellow-500 text-black font-semibold">
            {movie.vote_average.toFixed(1)}
          </Badge>
        </div>
        <CardHeader>
          <h3 className="line-clamp-2 font-semibold">
            {searchTerm ? highlightSearchTerm(movie.title, searchTerm) : movie.title}
          </h3>
        </CardHeader>
      </Card>
    </Link>
  );
};

export default MovieCard;

