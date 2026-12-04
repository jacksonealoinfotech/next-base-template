'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { staggerContainer, staggerItem, VIEWPORT_ONCE } from '@/lib/animations';

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  immediate?: boolean;
}

export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.08,
  immediate = false,
}: StaggerGroupProps) {
  return (
    <motion.div
      variants={{
        ...staggerContainer,
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.04,
          },
        },
      }}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: VIEWPORT_ONCE })}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}
