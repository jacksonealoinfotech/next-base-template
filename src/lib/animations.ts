import type { Transition, Variants } from 'motion/react';

/**
 * Architectural easing curves & transitions tuned for calm, purposeful motion.
 * Prefer transform and opacity properties to maintain 60fps compositing.
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_STANDARD = [0.22, 1, 0.36, 1] as const;

export const TRANSITION_FAST: Transition = {
  duration: 0.22,
  ease: EASE_STANDARD,
};

export const TRANSITION_BASE: Transition = {
  duration: 0.45,
  ease: EASE_OUT_EXPO,
};

export const TRANSITION_SLOW: Transition = {
  duration: 0.65,
  ease: EASE_OUT_EXPO,
};

export const SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.85,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: TRANSITION_BASE,
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_BASE,
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_BASE,
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: TRANSITION_BASE,
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: TRANSITION_BASE,
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: TRANSITION_BASE,
  },
};

export const scrollReveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_SLOW,
  },
};

export const textReveal: Variants = {
  hidden: { opacity: 0, y: '18%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_BASE,
  },
};

export const hoverLift = {
  rest: { y: 0 },
  hover: {
    y: -4,
    transition: TRANSITION_FAST,
  },
} as const;

export const buttonTap = {
  whileHover: { scale: 1.015 },
  whileTap: { scale: 0.985 },
  transition: TRANSITION_FAST,
} as const;

export const dropdownMotion: Variants = {
  hidden: {
    opacity: 0,
    y: 6,
    scale: 0.98,
    transition: { duration: 0.14, ease: EASE_STANDARD },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.18, ease: EASE_OUT_EXPO },
  },
};

export const mobileMenuMotion: Variants = {
  hidden: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.18, ease: EASE_STANDARD },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: EASE_OUT_EXPO },
  },
};

export const accordionContentMotion: Variants = {
  hidden: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.2, ease: EASE_STANDARD },
  },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.28, ease: EASE_OUT_EXPO },
  },
};

export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.26,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const revealVariantsMap = {
  fadeIn,
  fadeUp,
  fadeDown,
  fadeLeft,
  fadeRight,
  scaleIn,
  scrollReveal,
} as const;

export type RevealVariantName = keyof typeof revealVariantsMap;
