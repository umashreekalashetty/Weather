import React from 'react';
import { AlertCircle } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { GlassButton } from './GlassButton';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  className = '',
}) => {
  return (
    <GlassCard className={`p-6 ${className}`}>
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-full bg-rose-500/20 flex items-center justify-center mb-4">
          <AlertCircle className="w-6 h-6 text-rose-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">Error</h3>
        <p className="text-slate-400 mb-4">{message}</p>
        {onRetry && (
          <GlassButton onClick={onRetry} variant="primary">
            Try Again
          </GlassButton>
        )}
      </div>
    </GlassCard>
  );
};

export default ErrorMessage;
