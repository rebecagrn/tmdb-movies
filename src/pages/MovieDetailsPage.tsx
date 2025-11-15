import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Calendar, Clock, DollarSign, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import ErrorMessage from '@/components/shared/ErrorMessage';
import { tmdbApi, getImageUrl } from '@/services/tmdbApi';
import { useMovieStore } from '@/store/movieStore';
import type { MovieDetails, ApiError } from '@/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const MovieDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieStore();
  const favorite = movie ? isFavorite(movie.id) : false;

  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);
        const data = await tmdbApi.getMovieDetails(Number(id));
        setMovie(data);
      } catch (err) {
        const apiError = err as ApiError;
        const errorMessage = apiError.message || 'Failed to fetch movie details';
        setError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  const handleFavoriteToggle = () => {
    if (!movie) return;

    if (favorite) {
      removeFromFavorites(movie.id);
      toast.success('Removed from favorites');
    } else {
      addToFavorites(movie);
      toast.success('Added to favorites');
    }
  };

  if (loading) {
    return <LoadingSpinner size="lg" />;
  }

  if (error || !movie) {
    return (
      <ErrorMessage
        message={error || 'Movie not found'}
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <Button 
        variant="ghost" 
        asChild
        className="glass-strong border-white/20 hover:scale-105 transition-all duration-300"
      >
        <Link to="/" className="flex items-center gap-2 text-white hover:text-yellow-400">
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-2 animate-slide-up">
        {/* Imagem Backdrop à esquerda */}
        <div className="space-y-4">
          <div className="relative group overflow-hidden rounded-2xl glass border-white/10">
            <img
              src={getImageUrl(movie.backdrop_path, 'original')}
              alt={movie.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>

        {/* Conteúdo à direita */}
        <div className="space-y-6">
          <div className="glass-strong border-white/20 rounded-2xl p-6">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-white gradient-text">
              {movie.title}
            </h1>
            
            {/* Gêneros */}
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genres.map((genre) => (
                <Badge 
                  key={genre.id} 
                  className="glass border-blue-400/30 bg-blue-500/20 text-blue-300 font-medium px-3 py-1"
                >
                  {genre.name}
                </Badge>
              ))}
            </div>

            {/* Data de lançamento */}
            <p className="text-slate-300 mb-3">
              <strong className="text-white">Data de lançamento:</strong>{' '}
              {new Date(movie.release_date).toLocaleDateString('pt-BR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>

            {/* Nota TMDB */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-slate-300">Nota TMDB:</span>
              <Badge className="glass-strong border-yellow-400/30 bg-yellow-400/20 text-yellow-300 font-bold text-lg px-4 py-2">
                ⭐ {movie.vote_average.toFixed(1)}
              </Badge>
            </div>
          </div>

          {/* Sinopse */}
          <div className="glass-strong border-white/20 rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-4 text-white">Sinopse</h2>
            <p className="text-slate-300 leading-relaxed text-lg">{movie.overview}</p>
          </div>

          {/* Botão de favoritar */}
          <Button
            size="lg"
            onClick={handleFavoriteToggle}
            className={cn(
              'w-full h-14 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg',
              favorite 
                ? 'bg-red-500/90 hover:bg-red-600 text-white border-red-400/30' 
                : 'glass-strong border-red-400/30 bg-red-500/20 text-red-300 hover:bg-red-500/30'
            )}
          >
            <Heart className={cn('mr-2 h-5 w-5 transition-all duration-300', favorite && 'fill-current scale-110')} />
            {favorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;

