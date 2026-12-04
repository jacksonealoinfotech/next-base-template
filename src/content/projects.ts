import type { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'meridian-treasury-platform',
    title: 'Meridian Treasury — Real-Time Cashflow Workspace',
    client: 'Meridian Financial Systems',
    category: 'SaaS Product',
    year: '2026',
    featured: true,
    summary:
      'Redesigned and engineered a multi-entity treasury dashboard and marketing platform for finance teams managing global liquidity.',
    challenge:
      'Meridian’s legacy React dashboard suffered from cluttered data tables, inconsistent UI patterns across teams, and slow initial loads that frustrated CFOs during morning close.',
    solution:
      'We established a tokenized design system, rebuilt core reporting views using Next.js Server Components with streamed data boundaries, and unified their public product site on the same component architecture.',
    image: {
      src: '/images/project-analytics.png',
      alt: 'Meridian Treasury real-time cashflow analytics interface on desktop display',
      width: 1376,
      height: 768,
    },
    services: ['SaaS Product Engineering', 'Design Systems'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion', 'Zod'],
    metrics: [
      { label: 'Client JS Bundle', value: '-42%' },
      { label: 'Onboarding Completion', value: '+31%' },
      { label: 'Design Token Coverage', value: '100%' },
    ],
  },
  {
    slug: 'atelier-nord-storefront',
    title: 'Atelier Nord — Architectural Goods Storefront',
    client: 'Atelier Nord Copenhagen',
    category: 'E-Commerce',
    year: '2025',
    featured: true,
    summary:
      'Built an editorial-first headless storefront with instant collection filtering, crisp product photography, and localized technical SEO.',
    challenge:
      'A bloated theme slowed mobile browsing to a crawl and failed to convey the tactile craftsmanship of Atelier Nord’s lighting and furniture collections.',
    solution:
      'We crafted a bespoke Next.js storefront pairing calm Swiss typography with AVIF/WebP image optimization, structured product metadata, and frictionless keyboard-friendly navigation.',
    image: {
      src: '/images/project-commerce.png',
      alt: 'Atelier Nord editorial commerce storefront on laptop and tablet',
      width: 1376,
      height: 768,
    },
    services: ['Web Platforms & Next.js', 'Performance & Technical SEO'],
    stack: ['Next.js App Router', 'TypeScript', 'Tailwind CSS', 'Next/Image'],
    metrics: [
      { label: 'Mobile Page Weight', value: '-54%' },
      { label: 'Organic Landing Traffic', value: '+64%' },
      { label: 'Checkout Drop-off', value: '-22%' },
    ],
  },
  {
    slug: 'northbeam-climate-atlas',
    title: 'Northbeam — Enterprise Climate Risk Platform',
    client: 'Northbeam Analytics',
    category: 'Web Platform',
    year: '2025',
    featured: true,
    summary:
      'Architected a modular marketing and research publishing platform with structured JSON-LD and enterprise lead routing.',
    challenge:
      'Northbeam’s research team published weekly climate briefings, yet their old static site lacked clean taxonomy, schema markup, and fast editorial publishing.',
    solution:
      'We delivered a clean content-driven Next.js architecture with automated sitemap generation, Article and Organization schema, and a modular section kit for campaign launches.',
    image: {
      src: '/images/hero-showcase.png',
      alt: 'Northbeam web platform showcased on minimalist studio workspace',
      width: 1376,
      height: 768,
    },
    services: ['Web Platforms & Next.js', 'Performance & Technical SEO'],
    stack: ['Next.js', 'TypeScript', 'React Hook Form', 'Zod'],
    metrics: [
      { label: 'Publish Time', value: '< 10 min' },
      { label: 'Demo Inquiries', value: '+48%' },
      { label: 'Accessibility Checks', value: 'WCAG AA' },
    ],
  },
  {
    slug: 'kanso-design-foundation',
    title: 'Kanso Health — Unified Brand & UI System',
    client: 'Kanso Health Technologies',
    category: 'Brand & Design System',
    year: '2025',
    featured: false,
    summary:
      'Created a multi-brand design system and accessible patient-portal component library built for clinical clarity.',
    challenge:
      'Three acquired clinics operated separate portals with conflicting forms, low-contrast typography, and zero keyboard accessibility compliance.',
    solution:
      'We audited every patient touchpoint and delivered 38 WCAG 2.2 AA components backed by semantic CSS tokens and reduced-motion-aware interaction states.',
    image: {
      src: '/images/about-studio.png',
      alt: 'Kanso Health design system guidelines and studio architecture',
      width: 1200,
      height: 896,
    },
    services: ['Design Systems', 'Performance & Technical SEO'],
    stack: ['TypeScript', 'Tailwind CSS', 'Motion', 'React'],
    metrics: [
      { label: 'Shared Components', value: '38' },
      { label: 'Form Error Rate', value: '-37%' },
      { label: 'Release Cadence', value: '2.4x' },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}
