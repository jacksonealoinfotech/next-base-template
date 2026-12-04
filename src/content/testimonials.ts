import type { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: 'meridian',
    quote:
      'Kestrel brought rare architectural discipline to both our design system and our Next.js codebase. Our product and marketing teams now ship from the same clean foundation without stepping on each other.',
    author: 'Hannah Lindqvist',
    role: 'VP of Product',
    company: 'Meridian Financial Systems',
    projectSlug: 'meridian-treasury-platform',
  },
  {
    id: 'atelier',
    quote:
      'They stripped away every ounce of theme bloat and gave our brand the quiet editorial presence it deserved. Mobile speed improved overnight and organic discovery followed immediately.',
    author: 'Soren Halvorsen',
    role: 'Co-Founder',
    company: 'Atelier Nord Copenhagen',
    projectSlug: 'atelier-nord-storefront',
  },
  {
    id: 'northbeam',
    quote:
      'Working with Kestrel felt like adding two senior staff engineers and a design director to our team. Every PR was thoughtful, accessible, and ready for production.',
    author: 'David Okafor',
    role: 'Head of Growth Engineering',
    company: 'Northbeam Analytics',
    projectSlug: 'northbeam-climate-atlas',
  },
];
