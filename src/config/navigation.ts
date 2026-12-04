import type { FooterColumn, NavItem } from '@/types';

export const mainNavItems: NavItem[] = [
  {
    label: 'Services',
    href: '/services',
    children: [
      {
        label: 'All Services',
        href: '/services',
        description: 'Overview of our product, brand, and engineering capabilities.',
      },
      {
        label: 'Web Platforms & Next.js',
        href: '/services/web-platforms',
        description: 'Search-ready marketing sites and editorial publishing systems.',
      },
      {
        label: 'Design Systems',
        href: '/services/design-systems',
        description:
          'Tokenized component libraries built for long-term product velocity.',
      },
      {
        label: 'SaaS Product Engineering',
        href: '/services/saas-engineering',
        description: 'Full-stack TypeScript web applications from MVP to scale.',
      },
      {
        label: 'Performance & Technical SEO',
        href: '/services/performance-seo',
        description: 'Core Web Vitals audits, structured data, and accessibility fixes.',
      },
    ],
  },
  {
    label: 'Projects',
    href: '/projects',
  },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Journal',
    href: '/blog',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
];

export const headerCta = {
  label: 'Start a Project',
  href: '/contact',
};

export const footerColumns: FooterColumn[] = [
  {
    title: 'Capabilities',
    links: [
      { label: 'Web Platforms', href: '/services/web-platforms' },
      { label: 'Design Systems', href: '/services/design-systems' },
      { label: 'SaaS Engineering', href: '/services/saas-engineering' },
      { label: 'Performance & SEO', href: '/services/performance-seo' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Selected Work', href: '/projects' },
      { label: 'Journal', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    ],
  },
];
