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
    <Link to={`/movie/${movie.id}`} className="block animate-fade-in">
      <Card className="group h-full glass border-white/10 overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-yellow-400/10 hover:border-yellow-400/30">
        <div className="relative overflow-hidden rounded-t-lg">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <img
            src={getImageUrl(movie.poster_path, 'w300')}
            alt={movie.title}
            className="h-[450px] w-full object-cover transition-all duration-700 group-hover:scale-110"
            loading="lazy"
          />
          {showTrash ? (
            <Button
              size="icon"
              variant="destructive"
              className="absolute right-3 top-3 glass-strong border-white/20 hover:scale-110 transition-all duration-300 shadow-lg z-20"
              onClick={handleRemoveClick}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              size="icon"
              variant="ghost"
              className={cn(
                'absolute right-3 top-3 glass-strong border-white/20 hover:scale-110 transition-all duration-300 shadow-lg z-20',
                favorite && 'bg-red-500/90 text-white hover:bg-red-600 border-red-400/30'
              )}
              onClick={handleFavoriteClick}
            >
              <Heart className={cn('h-4 w-4 transition-all duration-300', favorite && 'fill-current scale-110')} />
            </Button>
          )}
          {/* Badge de nota no canto inferior esquerdo */}
          <Badge className="absolute bottom-3 left-3 glass-strong border-yellow-400/30 bg-yellow-400/20 text-yellow-300 font-bold text-sm px-3 py-1.5 shadow-lg backdrop-blur-sm z-20">
            ⭐ {movie.vote_average.toFixed(1)}
          </Badge>
        </div>
        <CardHeader className="p-4">
          <h3 className="line-clamp-2 font-semibold text-white group-hover:text-yellow-400 transition-colors duration-300">
            {searchTerm ? highlightSearchTerm(movie.title, searchTerm) : movie.title}
          </h3>
        </CardHeader>
      </Card>
    </Link>
  );
};

export default MovieCard;

