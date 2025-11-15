import { useState, useEffect, FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Film, Search, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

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

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setShowMobileSearch(false);
  }, [location.pathname]);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setShowMobileSearch(false);
    }
  };

  const NavigationLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      <Button
        variant="ghost"
        asChild
        className={cn(
          mobile ? "w-full justify-start h-12 text-base" : "h-10 px-3 sm:px-4 rounded-lg transition-all duration-300",
          isActive('/') 
            ? "glass-strong text-white shadow-lg shadow-yellow-400/20" 
            : "text-slate-300 hover:text-white hover:bg-white/5"
        )}
      >
        <Link to="/" onClick={() => mobile && setIsMobileMenuOpen(false)}>Home</Link>
      </Button>
      <Button
        variant="ghost"
        asChild
        className={cn(
          mobile ? "w-full justify-start h-12 text-base" : "h-10 px-3 sm:px-4 rounded-lg transition-all duration-300",
          isActive('/favorites')
            ? "glass-strong text-white shadow-lg shadow-yellow-400/20" 
            : "text-slate-300 hover:text-white hover:bg-white/5"
        )}
      >
        <Link 
          to="/favorites" 
          className="flex items-center gap-2"
          onClick={() => mobile && setIsMobileMenuOpen(false)}
        >
          <Heart className={cn("h-4 w-4 transition-all", isActive('/favorites') && "fill-red-500 text-red-500")} />
          <span>Favoritos</span>
        </Link>
      </Button>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10 shadow-lg shadow-black/20">
      <div className="container mx-auto px-3 sm:px-4 lg:px-8">
        {/* Desktop & Tablet Layout */}
        <div className="hidden md:flex h-16 lg:h-20 items-center justify-between gap-3 lg:gap-4">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 lg:gap-2.5 text-lg lg:text-xl font-bold transition-all duration-300 hover:scale-105 flex-shrink-0"
          >
            <div className="relative">
              <Film className="h-6 w-6 lg:h-7 lg:w-7 text-yellow-400 drop-shadow-lg" />
              <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full" />
            </div>
            <span className="gradient-text font-semibold tracking-tight hidden lg:inline">MovieDB</span>
            <span className="gradient-text font-semibold tracking-tight lg:hidden">MDB</span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="flex-1 max-w-lg mx-2 lg:mx-4">
            <div className="relative group">
              <Search className="absolute left-3 lg:left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-yellow-400" />
              <Input
                type="text"
                placeholder="Buscar filmes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 lg:pl-11 pr-3 lg:pr-4 h-9 lg:h-11 glass-strong border-white/20 text-white placeholder:text-slate-400 focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300 text-sm lg:text-base"
              />
            </div>
          </form>

          {/* Navigation - Desktop */}
          <div className="flex items-center gap-1 lg:gap-2 flex-shrink-0">
            <NavigationLinks />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="flex md:hidden h-16 items-center justify-between gap-2">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 text-lg font-bold transition-all duration-300 hover:scale-105 flex-shrink-0"
          >
            <div className="relative">
              <Film className="h-6 w-6 text-yellow-400 drop-shadow-lg" />
              <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full" />
            </div>
            <span className="gradient-text font-semibold tracking-tight">MovieDB</span>
          </Link>

          {/* Mobile Search Toggle & Menu */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="h-9 w-9 glass-strong border-white/20 text-white hover:bg-white/10"
            >
              <Search className="h-4 w-4" />
            </Button>

            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 glass-strong border-white/20 text-white hover:bg-white/10"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="glass-strong border-white/20 w-72 sm:w-80">
                <div className="flex flex-col gap-4 mt-4">
                  <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
                    <div className="relative">
                      <Film className="h-7 w-7 text-yellow-400 drop-shadow-lg" />
                      <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full" />
                    </div>
                    <span className="gradient-text font-semibold text-xl">MovieDB</span>
                  </div>
                  <NavigationLinks mobile />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showMobileSearch && (
          <div className="md:hidden pb-3 animate-slide-up">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-yellow-400" />
                <Input
                  type="text"
                  placeholder="Buscar filmes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 h-10 glass-strong border-white/20 text-white placeholder:text-slate-400 focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                  autoFocus
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowMobileSearch(false)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg glass-strong border-white/20 opacity-80 hover:opacity-100 hover:bg-white/10 hover:scale-110 transition-all duration-300"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4 text-yellow-400" />
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

