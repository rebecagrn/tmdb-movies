import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
      <div className="relative mb-6">
        <AlertCircle className="h-16 w-16 text-red-400" />
        <div className="absolute inset-0 bg-red-400/20 blur-2xl rounded-full" />
      </div>
      <p className="mb-6 text-lg text-slate-300 max-w-md">{message}</p>
      {onRetry && (
        <Button 
          onClick={onRetry} 
          className="glass-strong border-yellow-400/30 bg-yellow-400/20 text-yellow-300 hover:bg-yellow-400/30 transition-all duration-300 hover:scale-105"
        >
          Tentar Novamente
        </Button>
      )}
    </div>
  );
};

export default ErrorMessage;

