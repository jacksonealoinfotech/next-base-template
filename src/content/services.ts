import type { Service } from '@/types';

export const services: Service[] = [
  {
    slug: 'web-platforms',
    title: 'Web Platforms & Next.js Architecture',
    shortTitle: 'Web Platforms',
    category: 'Web Engineering',
    icon: 'code',
    summary:
      'High-converting marketing websites and editorial platforms engineered with Next.js App Router, strict TypeScript, and clean CMS foundations.',
    description:
      'We architect fast, resilient web platforms built to rank, convert, and scale cleanly. Every build pairs Server Components with structured metadata, accessible markup, and intuitive editorial workflows so your team can publish without developer bottlenecks.',
    timeline: '5 – 8 weeks',
    idealFor: 'Series A–C startups, B2B teams, and modern service firms',
    image: {
      src: '/images/hero-showcase.png',
      alt: 'Architectural digital product studio desk with Next.js web interface',
      width: 1376,
      height: 768,
    },
    deliverables: [
      {
        title: 'Technical & Information Architecture',
        description:
          'Sitemap modeling, URL strategy, and modular content schemas mapped directly to business goals.',
      },
      {
        title: 'Server-First Next.js Implementation',
        description:
          'App Router pages with static generation, minimal client bundles, and crisp responsive layouts.',
      },
      {
        title: 'Editorial & Lead Capture Integration',
        description:
          'Validated inquiry flows, webhook/CRM adapters, and clean content separation.',
      },
      {
        title: 'Launch Readiness & Handover',
        description:
          'Full accessibility pass, technical SEO verification, and concise documentation for your internal team.',
      },
    ],
    outcomes: [
      'Clean Core Web Vitals foundations with zero layout shift',
      'Modular section architecture your team can rearrange independently',
      'Accessible keyboard navigation and WCAG 2.2 AA contrast compliance',
    ],
    faqs: [
      {
        id: 'wp-1',
        question: 'Can our marketing team update pages without touching React code?',
        answer:
          'Yes. We separate business content from presentation components and can connect headless CMS tools like Sanity, Contentful, or Markdown pipelines depending on your workflow.',
      },
      {
        id: 'wp-2',
        question: 'Do we own the full repository and intellectual property?',
        answer:
          'Completely. Every project ships in your Git organization with clean TypeScript, linting, formatting, and deployment scripts.',
      },
    ],
  },
  {
    slug: 'design-systems',
    title: 'Design Systems & Component Libraries',
    shortTitle: 'Design Systems',
    category: 'Product Design',
    icon: 'layers',
    summary:
      'Tokenized UI foundations and accessible React component kits that align product and marketing teams around a single source of truth.',
    description:
      'Growing product teams slow down when every new feature reinvents buttons, spacing, and dialogs. We design and engineer cohesive token systems and documented React primitives that cut UI defects and accelerate shipping.',
    timeline: '4 – 6 weeks',
    idealFor: 'Multi-product teams unifying brand and application UI',
    image: {
      src: '/images/about-studio.png',
      alt: 'Design system typography and component specifications in studio',
      width: 1200,
      height: 896,
    },
    deliverables: [
      {
        title: 'Design Token Architecture',
        description:
          'Semantic color, typography, spacing, radius, and elevation tokens synced between Figma and CSS.',
      },
      {
        title: 'Accessible Primitive Library',
        description:
          'Keyboard-navigable forms, dialogs, accordions, navigation menus, and data display cards.',
      },
      {
        title: 'Motion & Interaction Guidelines',
        description:
          'Centralized animation presets that respect reduced-motion preferences and stay under 60fps budgets.',
      },
      {
        title: 'Usage Documentation',
        description:
          'Clear composition guidelines and code examples so engineers adopt patterns consistently.',
      },
    ],
    outcomes: [
      'Consistent visual identity across marketing sites and core web apps',
      'Faster onboarding for new frontend engineers and designers',
      'Built-in accessibility semantics across interactive controls',
    ],
    faqs: [
      {
        id: 'ds-1',
        question: 'Can you retrofit a design system onto an existing codebase?',
        answer:
          'Yes. We routinely introduce semantic tokens and incremental primitive replacements without halting feature delivery.',
      },
      {
        id: 'ds-2',
        question: 'Which styling stack do you recommend?',
        answer:
          'We favor CSS custom properties paired with Tailwind CSS v4 and strict TypeScript component APIs for clarity and bundle efficiency.',
      },
    ],
  },
  {
    slug: 'saas-engineering',
    title: 'SaaS Product Engineering',
    shortTitle: 'SaaS Engineering',
    category: 'Full-Stack Applications',
    icon: 'sparkles',
    summary:
      'End-to-end TypeScript web applications designed for clarity, multi-tenant reliability, and thoughtful customer onboarding.',
    description:
      'We partner with founders and product leads to turn complex workflows into calm, intuitive browser software. From validated onboarding flows to interactive dashboards, we build maintainable codebases ready for real customers.',
    timeline: '8 – 14 weeks',
    idealFor: 'Founding teams launching v1 or modernizing legacy web apps',
    image: {
      src: '/images/project-analytics.png',
      alt: 'Modern SaaS telemetry and financial analytics dashboard on monitor',
      width: 1376,
      height: 768,
    },
    deliverables: [
      {
        title: 'Product Flows & Interface Design',
        description:
          'Task-oriented information architecture and high-craft UI tailored to power users.',
      },
      {
        title: 'Typed API & Schema Contracts',
        description:
          'End-to-end Zod validation across client forms, route handlers, and backend integrations.',
      },
      {
        title: 'Interactive State & Motion',
        description:
          'Responsive tables, filters, optimistic feedback, and calm micro-interactions.',
      },
      {
        title: 'Automated Quality Gates',
        description:
          'Strict TypeScript checks, ESLint rules, and CI-ready build verification.',
      },
    ],
    outcomes: [
      'Reduced onboarding friction for new customer workspaces',
      'Type-safe contracts that catch integration bugs before production',
      'Clean separation between server data fetching and client interactivity',
    ],
    faqs: [
      {
        id: 'se-1',
        question: 'Do you work alongside our internal backend engineers?',
        answer:
          'Frequently. We integrate seamlessly with REST, GraphQL, or tRPC backends and collaborate directly in your pull request workflow.',
      },
      {
        id: 'se-2',
        question: 'How do you scope multi-month product builds?',
        answer:
          'We break engagements into two-week milestones with shippable previews at every checkpoint so priorities stay transparent.',
      },
    ],
  },
  {
    slug: 'performance-seo',
    title: 'Performance & Technical SEO',
    shortTitle: 'Performance & SEO',
    category: 'Optimization & Audits',
    icon: 'gauge',
    summary:
      'Deep technical audits and targeted engineering to improve Core Web Vitals, search crawlability, structured data, and accessibility.',
    description:
      'Slow pages and broken metadata silently erode acquisition spend. We diagnose rendering bottlenecks, bundle bloat, schema gaps, and heading/accessibility defects, then ship verified fixes directly into your codebase.',
    timeline: '2 – 4 weeks',
    idealFor: 'Established teams scaling organic acquisition or re-platforming',
    image: {
      src: '/images/project-commerce.png',
      alt: 'High-speed editorial web storefront across desktop and tablet screens',
      width: 1376,
      height: 768,
    },
    deliverables: [
      {
        title: 'Rendering & Bundle Audit',
        description:
          'Client hydration profiling, image sizing fixes, font loading optimization, and layout-shift elimination.',
      },
      {
        title: 'Structured Data & Metadata',
        description:
          'Canonical URL enforcement, dynamic Open Graph, sitemap/robots setup, and JSON-LD schema.',
      },
      {
        title: 'Accessibility Remediation',
        description:
          'Semantic landmark review, keyboard trap removal, focus management, and contrast adjustments.',
      },
      {
        title: 'Verification & Playbook',
        description:
          'Before/after engineering report and guardrails to prevent regressions.',
      },
    ],
    outcomes: [
      'Lower JavaScript payload sent to mobile devices',
      'Accurate search indexing across service, portfolio, and editorial routes',
      'Durable technical foundation that compounds organic visibility',
    ],
    faqs: [
      {
        id: 'ps-1',
        question: 'Do you implement the fixes or only hand over a PDF audit?',
        answer:
          'We implement the fixes directly via clean pull requests so you get measurable engineering improvements rather than another slide deck.',
      },
      {
        id: 'ps-2',
        question: 'Can you help preserve rankings during a site migration?',
        answer:
          'Yes. We map legacy URLs to clean redirects, verify canonical tags, and validate sitemaps before cutover.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
