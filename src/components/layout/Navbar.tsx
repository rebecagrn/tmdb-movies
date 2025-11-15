import { useState, useEffect, FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Film, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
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
    <nav className="sticky top-0 z-50 glass border-b border-white/10 shadow-lg shadow-black/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2.5 text-xl font-bold transition-all duration-300 hover:scale-105"
          >
            <div className="relative">
              <Film className="h-7 w-7 text-yellow-400 drop-shadow-lg" />
              <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full" />
            </div>
            <span className="gradient-text font-semibold tracking-tight">MovieDB</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-lg mx-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-yellow-400" />
              <Input
                type="text"
                placeholder="Buscar filmes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 pr-4 h-11 glass-strong border-white/20 text-white placeholder:text-slate-400 focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
              />
            </div>
          </form>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              asChild
              className={cn(
                "h-10 px-4 rounded-lg transition-all duration-300",
                isActive('/') 
                  ? "glass-strong text-white shadow-lg shadow-yellow-400/20" 
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              )}
            >
              <Link to="/">Home</Link>
            </Button>
            <Button
              variant="ghost"
              asChild
              className={cn(
                "h-10 px-4 rounded-lg transition-all duration-300",
                isActive('/favorites')
                  ? "glass-strong text-white shadow-lg shadow-yellow-400/20" 
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              )}
            >
              <Link to="/favorites" className="flex items-center gap-2">
                <Heart className={cn("h-4 w-4 transition-all", isActive('/favorites') && "fill-red-500 text-red-500")} />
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

