'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { imageReveal, VIEWPORT_ONCE } from '@/lib/animations';
import { cn } from '@/lib/utils';

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}

/**
 * Smooth scale-and-fade container for Next.js Image elements without layout shift.
 */
export function ImageReveal({
  children,
  className,
  immediate = false,
}: ImageRevealProps) {
  return (
    <motion.div
      variants={imageReveal}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: VIEWPORT_ONCE })}
      className={cn('overflow-hidden', className)}
    >
      {children}
    </motion.div>
  );
}
