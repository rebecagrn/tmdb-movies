import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SearchBar from '@/components/shared/SearchBar';
import MovieGrid from '@/components/movies/MovieGrid';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import ErrorMessage from '@/components/shared/ErrorMessage';
import { tmdbApi } from '@/services/tmdbApi';
import type { Movie, ApiError } from '@/types';
import { toast } from 'sonner';

type MovieCategory = 'popular' | 'top_rated' | 'now_playing' | 'search';

const HomePage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<MovieCategory>('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const fetchMovies = async (cat: MovieCategory, query: string = '', pageNum: number = 1) => {
    try {
      setLoading(true);
      setError(null);

      let response;
      if (cat === 'search' && query) {
        response = await tmdbApi.searchMovies(query, pageNum);
      } else if (cat === 'popular') {
        response = await tmdbApi.getPopularMovies(pageNum);
      } else if (cat === 'top_rated') {
        response = await tmdbApi.getTopRatedMovies(pageNum);
      } else {
        response = await tmdbApi.getNowPlayingMovies(pageNum);
      }

      if (pageNum === 1) {
        setMovies(response.results);
      } else {
        setMovies((prev) => [...prev, ...response.results]);
      }
    } catch (err) {
      const apiError = err as ApiError;
      const errorMessage = apiError.message || 'Failed to fetch movies';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (category === 'search' && !searchQuery) {
      setMovies([]);
      setLoading(false);
      return;
    }
    fetchMovies(category, searchQuery, 1);
    setPage(1);
  }, [category]);

  useEffect(() => {
    if (category === 'search' && searchQuery) {
      fetchMovies('search', searchQuery, 1);
      setPage(1);
    }
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCategory('search');
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value as MovieCategory);
    setSearchQuery('');
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    fetchMovies(category, searchQuery, nextPage);
    setPage(nextPage);
  };

  if (error && movies.length === 0) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => fetchMovies(category, searchQuery, page)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Discover Movies</h1>
        <SearchBar onSearch={handleSearch} />
      </div>

      <Tabs value={category} onValueChange={handleCategoryChange}>
        <TabsList>
          <TabsTrigger value="popular">Popular</TabsTrigger>
          <TabsTrigger value="top_rated">Top Rated</TabsTrigger>
          <TabsTrigger value="now_playing">Now Playing</TabsTrigger>
          {searchQuery && <TabsTrigger value="search">Search Results</TabsTrigger>}
        </TabsList>

        <TabsContent value={category} className="mt-6">
          {loading && movies.length === 0 ? (
            <LoadingSpinner />
          ) : (
            <>
              <MovieGrid movies={movies} isLoading={false} />
              {movies.length > 0 && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={handleLoadMore}
                    disabled={loading}
                    className="rounded-md bg-primary px-6 py-2 text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    {loading ? 'Loading...' : 'Load More'}
                  </button>
                </div>
              )}
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HomePage;

