import type { BrandPartner, FAQItem, ProcessStep, StatItem, ValueItem } from '@/types';

export const heroContent = {
  eyebrow: 'Independent Design & Engineering Studio',
  titleStart: 'We build calm, high-performing',
  titleAccent: 'digital products',
  titleEnd: 'and web platforms.',
  description:
    'Kestrel Studio partners with ambitious product and marketing teams to design unified systems and engineer fast, accessible Next.js websites built to scale.',
  primaryCta: {
    label: 'Start a Project',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Selected Work',
    href: '/projects',
  },
  highlights: [
    'Server-first Next.js & TypeScript',
    'WCAG 2.2 AA accessibility built in',
    'Technical SEO & structured data',
  ],
  image: {
    src: '/images/hero-showcase.png',
    alt: 'Kestrel Studio workspace displaying architectural product UI',
    width: 1376,
    height: 768,
  },
};

export const trustedBrands: BrandPartner[] = [
  { name: 'Meridian Systems', sector: 'Fintech' },
  { name: 'Atelier Nord', sector: 'Architecture' },
  { name: 'Northbeam', sector: 'Climate Tech' },
  { name: 'Kanso Health', sector: 'Digital Health' },
  { name: 'Helios Logistics', sector: 'Supply Chain' },
  { name: 'Verge Robotics', sector: 'Automation' },
];

export const aboutIntroContent = {
  eyebrow: 'About Kestrel Studio',
  heading: 'Senior craft without agency layers.',
  description:
    'Traditional agencies hand projects off to junior teams after kickoff. At Kestrel, the principal architects and design directors you meet on day one design, write, and ship every pull request.',
  secondaryDescription:
    'We treat visual restraint, clean semantic markup, and measurable performance as inseparable parts of brand credibility.',
  ctaLabel: 'Explore our studio philosophy',
  ctaHref: '/about',
  image: {
    src: '/images/about-studio.png',
    alt: 'Daylit studio interior with oak worktable and design system layouts',
    width: 1200,
    height: 896,
  },
  pillars: [
    'Direct principal-to-team collaboration',
    'Tokenized, maintainable codebases',
    'Transparent weekly milestones',
  ],
};

export const whyChooseUsItems: ValueItem[] = [
  {
    title: 'Architecture built for handoff',
    description:
      'Clean component boundaries, centralized tokens, and strict TypeScript mean your internal team can extend the site effortlessly after launch.',
    metric: '01',
  },
  {
    title: 'Performance by subtraction',
    description:
      'Server Components, responsive AVIF/WebP imagery, and lean client islands keep pages crisp on both fiber connections and cellular networks.',
    metric: '02',
  },
  {
    title: 'Search & accessibility native',
    description:
      'Canonical URLs, structured JSON-LD, semantic headings, and keyboard focus management are engineered into every component from day one.',
    metric: '03',
  },
  {
    title: 'Restrained, purposeful motion',
    description:
      'Compositor-friendly transitions clarify hierarchy without distracting bouncing or violating user reduced-motion preferences.',
    metric: '04',
  },
];

export const studioStats: StatItem[] = [
  {
    value: '40+',
    label: 'Production Launches',
    detail: 'Marketing platforms, SaaS apps, and design systems shipped since 2021.',
  },
  {
    value: '99%',
    label: 'On-Schedule Milestones',
    detail: 'Predictable two-week sprint delivery with live staging previews.',
  },
  {
    value: '< 100ms',
    label: 'Target Interaction Feel',
    detail: 'Server-first rendering paired with minimal client hydration overhead.',
  },
  {
    value: 'WCAG AA',
    label: 'Accessibility Baseline',
    detail: 'Keyboard navigation, contrast verification, and semantic landmarks.',
  },
];

export const workProcessSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    summary:
      'We audit existing analytics, positioning, and technical debt, then align on site architecture, content models, and measurable launch goals.',
    deliverable: 'Technical brief & sitemap',
  },
  {
    step: '02',
    title: 'Design System & Direction',
    summary:
      'We establish typography, color tokens, spacing rhythm, and interactive prototypes before writing production page templates.',
    deliverable: 'Tokens & key page prototypes',
  },
  {
    step: '03',
    title: 'Full-Stack Engineering',
    summary:
      'We build modular sections, typed data layers, validated forms, SEO metadata, and calibrated Motion interactions in clean pull requests.',
    deliverable: 'Production Next.js repository',
  },
  {
    step: '04',
    title: 'QA, Launch & Enablement',
    summary:
      'We verify responsive behavior, accessibility, sitemaps, and redirects, then train your team with clear customization documentation.',
    deliverable: 'Verified launch & playbook',
  },
];

export const homeFaqs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How quickly can a new engagement kick off?',
    answer:
      'We typically schedule new projects 2 to 3 weeks in advance. Once scope is confirmed, we begin discovery immediately with a shared project channel and staging URL.',
  },
  {
    id: 'faq-2',
    question: 'Is this foundation easy to adapt to our own brand guidelines?',
    answer:
      'Yes. All brand colors, typography variables, navigation menus, SEO metadata, and business content are isolated in dedicated configuration and content files.',
  },
  {
    id: 'faq-3',
    question: 'Do you support headless CMS and CRM integrations?',
    answer:
      'We design clean data adapters so you can connect Sanity, Contentful, HubSpot, Resend, or custom REST/GraphQL endpoints without rewriting UI components.',
  },
  {
    id: 'faq-4',
    question: 'What happens after launch?',
    answer:
      'Every project includes a post-launch stabilization window and comprehensive documentation. Many clients also retain us quarterly for new campaign pages and optimization.',
  },
];
