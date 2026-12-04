'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { textReveal, VIEWPORT_ONCE } from '@/lib/animations';
import { cn } from '@/lib/utils';

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Masked upward text reveal designed for display headlines and section intros.
 */
export function TextReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  return (
    <div className={cn('overflow-hidden', className)}>
      <motion.div
        variants={textReveal}
        initial="hidden"
        {...(immediate
          ? { animate: 'visible' }
          : { whileInView: 'visible', viewport: VIEWPORT_ONCE })}
        transition={delay ? { delay } : undefined}
      >
        {children}
      </motion.div>
    </div>
  );
}
