'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  revealVariantsMap,
  VIEWPORT_ONCE,
  type RevealVariantName,
} from '@/lib/animations';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariantName;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Reusable scroll or immediate reveal wrapper using centralized animation variants.
 */
export function Reveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  className,
  immediate = false,
}: RevealProps) {
  const selectedVariant = revealVariantsMap[variant];

  return (
    <motion.div
      variants={selectedVariant}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: VIEWPORT_ONCE })}
      transition={delay ? { delay } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
