'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks vertical scroll offset with passive listener & rAF throttling
 * to avoid layout thrashing during scroll-linked UI transitions.
 */
export function useScrollPosition(threshold = 24): {
  scrollY: number;
  isScrolled: boolean;
} {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      setScrollY(window.scrollY);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return {
    scrollY,
    isScrolled: scrollY > threshold,
  };
}
