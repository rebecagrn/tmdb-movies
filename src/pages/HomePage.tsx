import { useState, useEffect, useCallback, useRef } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MovieGrid from '@/components/movies/MovieGrid';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import ErrorMessage from '@/components/shared/ErrorMessage';
import { tmdbApi } from '@/services/tmdbApi';
import type { Movie, ApiError, TMDBResponse } from '@/types';
import { toast } from 'sonner';

type MovieCategory = 'popular' | 'top_rated' | 'now_playing';

const HomePage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<MovieCategory>('popular');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef<HTMLDivElement>(null);

  const fetchMovies = useCallback(async (cat: MovieCategory, pageNum: number = 1, append: boolean = false) => {
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      let response: TMDBResponse<Movie>;
      if (cat === 'popular') {
        response = await tmdbApi.getPopularMovies(pageNum);
      } else if (cat === 'top_rated') {
        response = await tmdbApi.getTopRatedMovies(pageNum);
      } else {
        response = await tmdbApi.getNowPlayingMovies(pageNum);
      }

      if (append) {
        setMovies((prev) => {
          // Filter out duplicates by movie ID
          const existingIds = new Set(prev.map(m => m.id));
          const newMovies = response.results.filter(m => !existingIds.has(m.id));
          return [...prev, ...newMovies];
        });
      } else {
        setMovies(response.results);
      }

      setHasMore(pageNum < response.total_pages);
    } catch (err) {
      const apiError = err as ApiError;
      const errorMessage = apiError.message || 'Falha ao carregar filmes';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchMovies(category, 1, false);
  }, [category, fetchMovies]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !loadingMore) {
          const nextPage = page + 1;
          setPage(nextPage);
          fetchMovies(category, nextPage, true);
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, loading, loadingMore, page, category, fetchMovies]);

  const handleCategoryChange = (value: string) => {
    setCategory(value as MovieCategory);
  };


  return (
    <div className="space-y-8 animate-fade-in">
      <Tabs value={category} onValueChange={handleCategoryChange} className="w-full">
        <TabsList className="glass-strong border-white/20 p-1.5 gap-2">
          <TabsTrigger 
            value="popular"
            className="data-[state=active]:glass data-[state=active]:text-yellow-400 data-[state=active]:shadow-lg data-[state=active]:shadow-yellow-400/20 transition-all duration-300 rounded-lg px-6"
          >
            Populares
          </TabsTrigger>
          <TabsTrigger 
            value="top_rated"
            className="data-[state=active]:glass data-[state=active]:text-yellow-400 data-[state=active]:shadow-lg data-[state=active]:shadow-yellow-400/20 transition-all duration-300 rounded-lg px-6"
          >
            Mais Bem Avaliados
          </TabsTrigger>
          <TabsTrigger 
            value="now_playing"
            className="data-[state=active]:glass data-[state=active]:text-yellow-400 data-[state=active]:shadow-lg data-[state=active]:shadow-yellow-400/20 transition-all duration-300 rounded-lg px-6"
          >
            Em Cartaz
          </TabsTrigger>
        </TabsList>

        <TabsContent value={category} className="mt-8 animate-slide-up">
          {loading && movies.length === 0 ? (
            <LoadingSpinner />
          ) : error && movies.length === 0 ? (
            <ErrorMessage
              message={error}
              onRetry={() => fetchMovies(category, 1, false)}
            />
          ) : (
            <>
              <MovieGrid movies={movies} isLoading={false} />
              {loadingMore && (
                <div className="mt-12 flex justify-center">
                  <LoadingSpinner />
                </div>
              )}
              <div ref={observerTarget} className="h-10" />
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HomePage;

