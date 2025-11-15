import { Link, useLocation } from 'react-router-dom';
import { Heart, Film } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMovieStore } from '@/store/movieStore';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const location = useLocation();
  const favorites = useMovieStore((state) => state.favorites);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="border-b bg-card">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold">
            <Film className="h-6 w-6" />
            <span>TMDB Movies</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button
              variant={isActive('/') ? 'default' : 'ghost'}
              asChild
            >
              <Link to="/">Home</Link>
            </Button>
            <Button
              variant={isActive('/favorites') ? 'default' : 'ghost'}
              asChild
              className="relative"
            >
              <Link to="/favorites" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                <span>Favorites</span>
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                    {favorites.length}
                  </span>
                )}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

