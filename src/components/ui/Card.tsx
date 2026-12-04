import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type CardVariant = 'default' | 'elevated' | 'muted' | 'dark' | 'interactive';

interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  className?: string;
}

const cardVariantClasses: Record<CardVariant, string> = {
  default: 'bg-surface border border-border rounded-xl',
  elevated: 'bg-surface border border-border/80 rounded-xl shadow-card',
  muted: 'bg-surface-muted border border-border rounded-xl',
  dark: 'bg-dark-elevated border border-dark-border text-dark-foreground rounded-xl',
  interactive:
    'bg-surface border border-border rounded-xl shadow-xs transition-all duration-200 hover:border-border-strong hover:shadow-md',
};

export function Card({ children, variant = 'default', className }: CardProps) {
  return <div className={cn(cardVariantClasses[variant], className)}>{children}</div>;
}

export function CardHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn('p-6 pb-0', className)}>{children}</div>;
}

export function CardContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn('p-6', className)}>{children}</div>;
}

export function CardFooter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('border-t border-border px-6 py-4', className)}>{children}</div>
  );
}
