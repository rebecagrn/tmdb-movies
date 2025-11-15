import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieGrid from '@/components/movies/MovieGrid';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import ErrorMessage from '@/components/shared/ErrorMessage';
import { tmdbApi } from '@/services/tmdbApi';
import type { Movie, ApiError, TMDBResponse } from '@/types';
import { toast } from 'sonner';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalResults, setTotalResults] = useState(0);
  const observerTarget = useRef<HTMLDivElement>(null);

  const fetchMovies = useCallback(async (searchQuery: string, pageNum: number = 1, append: boolean = false) => {
    if (!searchQuery.trim()) {
      setMovies([]);
      setLoading(false);
      return;
    }

    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const response: TMDBResponse<Movie> = await tmdbApi.searchMovies(searchQuery, pageNum);

      if (append) {
        setMovies((prev) => {
          // Filter out duplicates by movie ID
          const existingIds = new Set(prev.map(m => m.id));
          const newMovies = response.results.filter(m => !existingIds.has(m.id));
          return [...prev, ...newMovies];
        });
      } else {
        setMovies(response.results);
        setTotalResults(response.total_results);
      }

      setHasMore(pageNum < response.total_pages);
    } catch (err) {
      const apiError = err as ApiError;
      const errorMessage = apiError.message || 'Falha ao buscar filmes';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    if (query) {
      setPage(1);
      setHasMore(true);
      setTotalResults(0);
      fetchMovies(query, 1, false);
    } else {
      setMovies([]);
      setLoading(false);
    }
  }, [query, fetchMovies]);

  // Infinite scroll observer
  useEffect(() => {
    if (!query || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !loadingMore) {
          const nextPage = page + 1;
          setPage(nextPage);
          fetchMovies(query, nextPage, true);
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
  }, [hasMore, loading, loadingMore, page, query, fetchMovies]);

  if (!query) {
    return (
      <div className="py-12 text-center">
        <p className="text-lg text-muted-foreground">
          Digite um termo de busca na barra de pesquisa
        </p>
      </div>
    );
  }

  if (loading && movies.length === 0) {
    return <LoadingSpinner />;
  }

  if (error && movies.length === 0) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => fetchMovies(query, 1, false)}
      />
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="glass-strong border-white/20 rounded-2xl p-6 animate-slide-up">
        <h1 className="text-4xl font-bold mb-3 gradient-text">
          Resultados para: &quot;{query}&quot;
        </h1>
        {totalResults > 0 && (
          <p className="text-slate-400 text-lg">
            Encontrados <span className="text-yellow-400 font-semibold">{totalResults}</span> {totalResults === 1 ? 'filme' : 'filmes'}
          </p>
        )}
      </div>

      <div className="animate-slide-up">
        <MovieGrid movies={movies} searchTerm={query} isLoading={false} />
      </div>
      
      {loadingMore && (
        <div className="mt-12 flex justify-center">
          <LoadingSpinner />
        </div>
      )}
      
      <div ref={observerTarget} className="h-10" />
    </div>
  );
};

export default SearchPage;

