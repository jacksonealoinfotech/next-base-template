import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';
export type HeadingSize = 'display' | 'h1' | 'h2' | 'h3' | 'h4';

interface HeadingProps {
  children: ReactNode;
  as?: HeadingLevel;
  size?: HeadingSize;
  id?: string;
  className?: string;
}

const sizeClasses: Record<HeadingSize, string> = {
  display:
    'text-4xl leading-[1.06] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[3.75rem]',
  h1: 'text-3xl leading-[1.1] font-semibold tracking-[-0.025em] sm:text-4xl lg:text-5xl',
  h2: 'text-2xl leading-[1.16] font-semibold tracking-[-0.02em] sm:text-3xl lg:text-[2.35rem]',
  h3: 'text-xl leading-[1.25] font-semibold tracking-[-0.015em] sm:text-2xl',
  h4: 'text-lg leading-[1.35] font-semibold tracking-[-0.01em]',
};

export function Heading({ children, as: Tag = 'h2', size, id, className }: HeadingProps) {
  const visualSize = size ?? Tag;

  return (
    <Tag id={id} className={cn('text-balance', sizeClasses[visualSize], className)}>
      {children}
    </Tag>
  );
}

interface EyebrowProps {
  children: ReactNode;
  tone?: 'default' | 'primary' | 'light';
  className?: string;
}

export function Eyebrow({ children, tone = 'primary', className }: EyebrowProps) {
  const toneClasses = {
    default: 'text-muted',
    primary: 'text-primary',
    light: 'text-dark-muted',
  } as const;

  return (
    <p
      className={cn(
        'font-mono text-xs font-medium tracking-[0.14em] uppercase',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </p>
  );
}
