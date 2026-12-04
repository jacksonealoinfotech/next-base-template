'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { TRANSITION_FAST } from '@/lib/animations';

interface HoverLiftProps {
  children: ReactNode;
  className?: string;
  offsetY?: number;
}

/**
 * Subtle elevation lift on hover for interactive cards, respecting reduced motion.
 */
export function HoverLift({ children, className, offsetY = -4 }: HoverLiftProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: offsetY }}
      transition={TRANSITION_FAST}
      className={className}
    >
      {children}
    </motion.div>
  );
}
