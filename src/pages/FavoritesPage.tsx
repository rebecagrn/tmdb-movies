import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useMovieStore } from '@/store/movieStore';
import MovieGrid from '@/components/movies/MovieGrid';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, Film } from 'lucide-react';
import type { Movie } from '@/types';

type SortOption = 'title-asc' | 'title-desc' | 'rating-desc' | 'rating-asc';

const FavoritesPage = () => {
  const { favorites, clearFavorites, removeFromFavorites } = useMovieStore();
  const [sortBy, setSortBy] = useState<SortOption>('title-asc');

  const sortedFavorites = useMemo(() => {
    const sorted = [...favorites];
    
    switch (sortBy) {
      case 'title-asc':
        return sorted.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
      case 'title-desc':
        return sorted.sort((a, b) => b.title.localeCompare(a.title, 'pt-BR'));
      case 'rating-desc':
        return sorted.sort((a, b) => b.vote_average - a.vote_average);
      case 'rating-asc':
        return sorted.sort((a, b) => a.vote_average - b.vote_average);
      default:
        return sorted;
    }
  }, [favorites, sortBy]);

  const handleRemove = (movieId: number) => {
    removeFromFavorites(movieId);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="animate-slide-up">
          <h1 className="text-4xl font-bold gradient-text mb-2">Meus Filmes Favoritos</h1>
          <p className="text-slate-400 text-lg">
            {favorites.length} {favorites.length === 1 ? 'filme' : 'filmes'} favoritado{favorites.length !== 1 ? 's' : ''}
          </p>
        </div>
        {favorites.length > 0 && (
          <div className="flex items-center gap-4 animate-slide-up">
            <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
              <SelectTrigger className="w-[220px] glass-strong border-white/20 text-white">
                <SelectValue placeholder="Ordenar por:" />
              </SelectTrigger>
              <SelectContent className="glass-strong border-white/20">
                <SelectItem value="title-asc" className="text-white">Título (A-Z)</SelectItem>
                <SelectItem value="title-desc" className="text-white">Título (Z-A)</SelectItem>
                <SelectItem value="rating-desc" className="text-white">Nota (Maior-Menor)</SelectItem>
                <SelectItem value="rating-asc" className="text-white">Nota (Menor-Maior)</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="destructive" 
              onClick={clearFavorites}
              className="glass-strong border-red-400/30 bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-all duration-300 hover:scale-105"
            >
              Limpar Tudo
            </Button>
          </div>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
          <div className="relative mb-8">
            <Film className="h-32 w-32 text-purple-400/30" />
            <div className="absolute inset-0 bg-purple-400/20 blur-2xl rounded-full" />
          </div>
          <h2 className="mb-4 text-3xl font-semibold text-white">
            Nenhum filme favorito ainda
          </h2>
          <p className="mb-8 text-slate-400 max-w-md text-lg">
            Comece explorando filmes populares e adicione seus favoritos!
          </p>
          <Button 
            asChild 
            size="lg"
            className="glass-strong border-yellow-400/30 bg-yellow-400/20 text-yellow-300 hover:bg-yellow-400/30 transition-all duration-300 hover:scale-105 px-8"
          >
            <Link to="/">Explorar Filmes</Link>
          </Button>
        </div>
      ) : (
        <div className="animate-slide-up">
          <MovieGrid
            movies={sortedFavorites}
            showTrash={true}
            onRemove={handleRemove}
          />
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;

