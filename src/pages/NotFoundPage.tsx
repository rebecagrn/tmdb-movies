import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="glass-strong border-white/20 rounded-3xl p-12 max-w-md">
        <h1 className="mb-4 text-8xl font-bold gradient-text">404</h1>
        <h2 className="mb-4 text-3xl font-semibold text-white">Página Não Encontrada</h2>
        <p className="mb-8 text-slate-400 text-lg">
          A página que você está procurando não existe.
        </p>
        <Button 
          asChild
          className="glass-strong border-yellow-400/30 bg-yellow-400/20 text-yellow-300 hover:bg-yellow-400/30 transition-all duration-300 hover:scale-105"
        >
          <Link to="/" className="flex items-center gap-2">
            <Home className="h-4 w-4" />
            Voltar para Home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;

