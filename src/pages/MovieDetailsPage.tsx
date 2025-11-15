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
          Back to Home
        </Link>
      </Button>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <img
            src={getImageUrl(movie.poster_path, 'w500')}
            alt={movie.title}
            className="w-full rounded-lg object-cover"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold">{movie.title}</h1>
              {movie.tagline && (
                <p className="mt-2 text-lg italic text-muted-foreground">
                  {movie.tagline}
                </p>
              )}
            </div>
            <Button
              size="icon"
              variant={favorite ? 'default' : 'outline'}
              onClick={handleFavoriteToggle}
              className={cn(favorite && 'bg-red-500 hover:bg-red-600')}
            >
              <Heart className={cn('h-5 w-5', favorite && 'fill-current')} />
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <Badge key={genre.id} variant="secondary">
                {genre.name}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="flex items-center gap-2 pt-6">
                <Star className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <p className="font-semibold">{movie.vote_average.toFixed(1)} / 10</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center gap-2 pt-6">
                <Calendar className="h-5 w-5" />
                <div>
                  <p className="text-sm text-muted-foreground">Release Date</p>
                  <p className="font-semibold">
                    {new Date(movie.release_date).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>

            {movie.runtime > 0 && (
              <Card>
                <CardContent className="flex items-center gap-2 pt-6">
                  <Clock className="h-5 w-5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Runtime</p>
                    <p className="font-semibold">{movie.runtime} min</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {movie.status && (
              <Card>
                <CardContent className="flex items-center gap-2 pt-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="font-semibold">{movie.status}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <Card>
            <CardContent className="pt-6">
              <h2 className="mb-2 text-xl font-semibold">Overview</h2>
              <p className="text-muted-foreground">{movie.overview}</p>
            </CardContent>
          </Card>

          {movie.production_companies.length > 0 && (
            <Card>
              <CardContent className="pt-6">
                <h2 className="mb-2 text-xl font-semibold">Production Companies</h2>
                <div className="flex flex-wrap gap-2">
                  {movie.production_companies.map((company) => (
                    <Badge key={company.id} variant="outline">
                      {company.name}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;

