import { useMovieStore } from '@/store/movieStore';
import MovieGrid from '@/components/movies/MovieGrid';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

const FavoritesPage = () => {
  const { favorites, clearFavorites } = useMovieStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Favorites</h1>
          <p className="mt-2 text-muted-foreground">
            {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'} saved
          </p>
        </div>
        {favorites.length > 0 && (
          <Button variant="destructive" onClick={clearFavorites}>
            Clear All
          </Button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Heart className="mb-4 h-16 w-16 text-muted-foreground" />
          <h2 className="mb-2 text-2xl font-semibold">No favorites yet</h2>
          <p className="mb-4 text-muted-foreground">
            Start exploring movies and add them to your favorites!
          </p>
          <Button asChild>
            <a href="/">Explore Movies</a>
          </Button>
        </div>
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </div>
  );
};

export default FavoritesPage;

