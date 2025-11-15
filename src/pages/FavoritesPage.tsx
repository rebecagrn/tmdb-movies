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
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Meus Filmes Favoritos</h1>
          <p className="mt-2 text-muted-foreground">
            {favorites.length} {favorites.length === 1 ? 'filme' : 'filmes'} favoritado{favorites.length !== 1 ? 's' : ''}
          </p>
        </div>
        {favorites.length > 0 && (
          <div className="flex items-center gap-4">
            <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Ordenar por:" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="title-asc">Título (A-Z)</SelectItem>
                <SelectItem value="title-desc">Título (Z-A)</SelectItem>
                <SelectItem value="rating-desc">Nota (Maior-Menor)</SelectItem>
                <SelectItem value="rating-asc">Nota (Menor-Maior)</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="destructive" onClick={clearFavorites}>
              Limpar Tudo
            </Button>
          </div>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Film className="mb-6 h-24 w-24 text-purple-400/50" />
          <h2 className="mb-2 text-2xl font-semibold text-muted-foreground">
            Nenhum filme favorito ainda
          </h2>
          <p className="mb-6 text-muted-foreground max-w-md">
            Comece explorando filmes populares e adicione seus favoritos!
          </p>
          <Button asChild size="lg">
            <Link to="/">Explorar Filmes</Link>
          </Button>
        </div>
      ) : (
        <MovieGrid
          movies={sortedFavorites}
          showTrash={true}
          onRemove={handleRemove}
        />
      )}
    </div>
  );
};

export default FavoritesPage;

