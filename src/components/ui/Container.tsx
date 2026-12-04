import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type ContainerSize = 'narrow' | 'default' | 'wide' | 'full';

interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  as?: ElementType;
  className?: string;
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: 'max-w-3xl',
  default: 'max-w-[78rem]',
  wide: 'max-w-[88rem]',
  full: 'max-w-none',
};

export function Container({
  children,
  size = 'default',
  as: Component = 'div',
  className,
}: ContainerProps) {
  return (
    <Component
      className={cn('mx-auto w-full px-5 sm:px-8 lg:px-10', sizeClasses[size], className)}
    >
      {children}
    </Component>
  );
}
