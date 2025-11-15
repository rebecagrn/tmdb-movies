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
    <div className="space-y-6">
      <Button variant="ghost" asChild>
        <Link to="/" className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Link>
      </Button>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Imagem Backdrop à esquerda */}
        <div className="space-y-4">
          <img
            src={getImageUrl(movie.backdrop_path, 'original')}
            alt={movie.title}
            className="w-full rounded-lg object-cover"
          />
        </div>

        {/* Conteúdo à direita */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
            
            {/* Gêneros */}
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genres.map((genre) => (
                <Badge key={genre.id} variant="secondary" className="bg-blue-500/20 text-blue-300">
                  {genre.name}
                </Badge>
              ))}
            </div>

            {/* Data de lançamento */}
            <p className="text-muted-foreground mb-2">
              <strong>Data de lançamento:</strong>{' '}
              {new Date(movie.release_date).toLocaleDateString('pt-BR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>

            {/* Nota TMDB */}
            <div className="flex items-center gap-2 mb-6">
              <span className="text-muted-foreground">Nota TMDB:</span>
              <Badge className="bg-yellow-500 text-black font-semibold text-base px-3 py-1">
                {movie.vote_average.toFixed(1)}
              </Badge>
            </div>
          </div>

          {/* Sinopse */}
          <div>
            <h2 className="text-2xl font-semibold mb-3">Sinopse</h2>
            <p className="text-muted-foreground leading-relaxed">{movie.overview}</p>
          </div>

          {/* Botão de favoritar */}
          <Button
            size="lg"
            variant={favorite ? 'destructive' : 'default'}
            onClick={handleFavoriteToggle}
            className={cn(
              'w-full',
              favorite ? 'bg-red-500 hover:bg-red-600' : 'bg-red-600 hover:bg-red-700'
            )}
          >
            <Heart className={cn('mr-2 h-5 w-5', favorite && 'fill-current')} />
            {favorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;

