import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ size = 'default' }: { size?: 'sm' | 'default' | 'lg' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    default: 'h-10 w-10',
    lg: 'h-16 w-16',
  };

  return (
    <div className="flex items-center justify-center py-12">
      <div className="relative">
        <Loader2 className={`${sizeClasses[size]} animate-spin text-yellow-400`} />
        <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full animate-pulse" />
      </div>
    </div>
  );
};

export default LoadingSpinner;

