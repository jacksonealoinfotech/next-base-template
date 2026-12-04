import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoadingIndicatorProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showLabel?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
} as const;

export function LoadingIndicator({
  size = 'md',
  label = 'Loading',
  showLabel = false,
  className,
}: LoadingIndicatorProps) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn('inline-flex items-center gap-2', className)}
    >
      <Loader2 className={cn('animate-spin', sizeClasses[size])} aria-hidden="true" />
      <span className={showLabel ? 'text-sm text-muted' : 'sr-only'}>{label}</span>
    </span>
  );
}
