import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant =
  'default' | 'primary' | 'accent' | 'outline' | 'dark' | 'success';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-surface-muted text-foreground border border-border',
  primary: 'bg-primary-soft text-primary border border-primary/15',
  accent: 'bg-accent-soft text-accent border border-accent/20',
  outline: 'bg-transparent text-muted border border-border-strong',
  dark: 'bg-dark-elevated text-dark-foreground border border-dark-border',
  success: 'bg-success-soft text-success border border-success/20',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-tight',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
