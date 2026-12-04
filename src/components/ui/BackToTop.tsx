'use client';

import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '@/hooks';
import { fadeUp } from '@/lib/animations';

export function BackToTop() {
  const { isScrolled } = useScrollPosition(480);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isScrolled ? (
        <motion.button
          type="button"
          onClick={handleScrollToTop}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          exit="hidden"
          aria-label="Back to top"
          className="fixed right-5 bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-foreground shadow-md transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground sm:right-8 sm:bottom-8"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
