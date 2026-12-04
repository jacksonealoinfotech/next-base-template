import type { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    slug: 'server-first-nextjs-architecture-for-agencies',
    title: 'Server-First Next.js Architecture for High-Velocity Client Sites',
    excerpt:
      'Why separating business data, design tokens, and small interactive client islands produces faster websites that stay maintainable for years.',
    category: 'Engineering',
    publishedAt: '2026-10-14',
    updatedAt: '2026-11-02',
    author: {
      name: 'Clara Vance',
      role: 'Principal Frontend Architect',
    },
    image: {
      src: '/images/hero-showcase.png',
      alt: 'Architectural engineering studio workspace',
      width: 1376,
      height: 768,
    },
    tags: ['Next.js', 'Architecture', 'Performance'],
    sections: [
      {
        heading: 'The hidden cost of client-heavy marketing sites',
        paragraphs: [
          'Many agency builds ship an entire client-side React tree just to render static typography, navigation links, and a contact form. The result is larger JavaScript bundles, delayed hydration on mid-tier mobile devices, and fragile state coupling.',
          'By keeping pages, layouts, and content sections as Server Components by default, the browser only downloads JavaScript for genuinely interactive islands: dropdowns, drawers, filters, and validated forms.',
        ],
      },
      {
        heading: 'Designing a clean boundary between content and UI',
        paragraphs: [
          'When copy, navigation, and metadata live inside typed configuration and content modules instead of JSX markup, onboarding a new client becomes predictable.',
        ],
        bullets: [
          'Centralize brand colors, radii, and shadows in CSS custom properties.',
          'Keep section components pure and composable so pages can be reordered safely.',
          'Validate every external input—especially lead forms—with shared Zod schemas.',
        ],
      },
      {
        heading: 'Built for the third year, not just launch week',
        paragraphs: [
          'A clean starter foundation pays dividends long after launch day. New landing pages reuse proven primitives, Lighthouse scores stay healthy under new campaigns, and internal teams inherit code they can actually read.',
        ],
      },
    ],
  },
  {
    slug: 'technical-seo-checklist-for-modern-app-router-sites',
    title: 'A Practical Technical SEO Checklist for Next.js App Router',
    excerpt:
      'From canonical URLs and structured JSON-LD to clean heading hierarchy, here are the engineering details that protect organic visibility.',
    category: 'Technical SEO',
    publishedAt: '2026-09-22',
    author: {
      name: 'Marcus Reid',
      role: 'Staff Web Engineer',
    },
    image: {
      src: '/images/project-commerce.png',
      alt: 'Clean editorial storefront showing structured product hierarchy',
      width: 1376,
      height: 768,
    },
    tags: ['SEO', 'Structured Data', 'Metadata'],
    sections: [
      {
        heading: 'Metadata is an engineering contract, not an afterthought',
        paragraphs: [
          'Every indexable route deserves a unique title, concise meta description, canonical URL, and properly sized Open Graph image. Centralizing metadata construction prevents missing fields when teams add dynamic service or article pages.',
        ],
      },
      {
        heading: 'Structured data without fabricated signals',
        paragraphs: [
          'JSON-LD helps search engines parse organization details, breadcrumbs, services, and long-form articles accurately. Just as importantly, never emit placeholder star ratings or synthetic reviews—schema should strictly reflect verifiable configuration.',
        ],
        bullets: [
          'Emit Organization and WebSite schema at the root or homepage.',
          'Pair visual breadcrumbs with matching BreadcrumbList JSON-LD.',
          'Generate dynamic sitemap.xml and robots.txt straight from source content.',
        ],
      },
    ],
  },
  {
    slug: 'purposeful-motion-respecting-reduced-motion-and-60fps',
    title: 'Purposeful Motion: Restraint, Performance, and Accessibility',
    excerpt:
      'How to craft calm, tactile interface transitions using transform and opacity while honoring user motion preferences.',
    category: 'Design Systems',
    publishedAt: '2026-08-18',
    author: {
      name: 'Elena Sato',
      role: 'Design Director',
    },
    image: {
      src: '/images/about-studio.png',
      alt: 'Minimalist studio table with design system layout studies',
      width: 1200,
      height: 896,
    },
    tags: ['Motion', 'Accessibility', 'Design Systems'],
    sections: [
      {
        heading: 'Motion should clarify hierarchy, never compete with reading',
        paragraphs: [
          'Over-animated websites feel exhausting within seconds. Great editorial motion behaves like physical joinery: smooth deceleration, subtle depth cues, and zero unnecessary bounce.',
        ],
      },
      {
        heading: 'Engineering guardrails for smooth transitions',
        paragraphs: [
          'Centralizing animation variants prevents scattered magic numbers and ensures consistent timing across headers, modals, and scroll reveals.',
        ],
        bullets: [
          'Animate compositor-friendly transform and opacity properties whenever possible.',
          'Wrap the application in MotionConfig with reducedMotion="user".',
          'Never delay route transitions in ways that break browser back/forward responsiveness.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
