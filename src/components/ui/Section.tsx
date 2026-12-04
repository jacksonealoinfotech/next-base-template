import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type SectionSurface = 'default' | 'muted' | 'surface' | 'dark' | 'primary';

interface SectionProps {
  children: ReactNode;
  id?: string;
  spacing?: SectionSpacing;
  surface?: SectionSurface;
  bordered?: boolean;
  className?: string;
  ariaLabelledBy?: string;
}

const spacingClasses: Record<SectionSpacing, string> = {
  none: 'py-0',
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-20',
  lg: 'py-20 md:py-28',
  xl: 'py-24 md:py-32',
};

const surfaceClasses: Record<SectionSurface, string> = {
  default: 'bg-background text-foreground',
  muted: 'bg-surface-muted text-foreground',
  surface: 'bg-surface text-foreground',
  dark: 'bg-dark text-dark-foreground',
  primary: 'bg-primary text-primary-foreground',
};

export function Section({
  children,
  id,
  spacing = 'lg',
  surface = 'default',
  bordered = false,
  className,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        'relative',
        spacingClasses[spacing],
        surfaceClasses[surface],
        bordered &&
          (surface === 'dark' ? 'border-y border-dark-border' : 'border-y border-border'),
        className,
      )}
    >
      {children}
    </section>
  );
}
