import { useState, useEffect, FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Film, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMovieStore } from '@/store/movieStore';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const favorites = useMovieStore((state) => state.favorites);
  const [searchQuery, setSearchQuery] = useState('');

  const isActive = (path: string) => location.pathname === path;

  // Get search query from URL if on search page
  const searchParams = new URLSearchParams(location.search);
  const urlQuery = searchParams.get('q') || '';

  // Update local state when URL changes
  useEffect(() => {
    if (location.pathname === '/search' && urlQuery) {
      setSearchQuery(urlQuery);
    } else if (location.pathname !== '/search') {
      setSearchQuery('');
    }
  }, [location.pathname, location.search]);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-primary/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary-foreground">
            <Film className="h-6 w-6 text-yellow-400" />
            <span className="text-yellow-400">MovieDB</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar filmes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background/50 border-background/20 text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </form>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <Button
              variant={isActive('/') ? 'default' : 'ghost'}
              asChild
              className={cn(
                isActive('/') && 'bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30'
              )}
            >
              <Link to="/" className="text-primary-foreground">Home</Link>
            </Button>
            <Button
              variant={isActive('/favorites') ? 'default' : 'ghost'}
              asChild
              className={cn(
                isActive('/favorites') && 'bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30'
              )}
            >
              <Link to="/favorites" className="flex items-center gap-2 text-primary-foreground">
                <Heart className="h-4 w-4" />
                <span>Favoritos</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

