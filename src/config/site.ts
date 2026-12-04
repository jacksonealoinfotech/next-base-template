import type { SiteConfig } from '@/types';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  '',
);

export const siteConfig: SiteConfig = {
  name: 'Kestrel Studio',
  legalName: 'Kestrel Digital Studio LLC',
  tagline: 'Product design & web engineering for ambitious teams.',
  description:
    'Kestrel Studio is an independent product design and full-stack Next.js engineering studio helping technology companies and modern brands ship fast, accessible, search-ready digital experiences.',
  url: siteUrl,
  foundedYear: 2021,
  logo: {
    text: 'Kestrel',
    subtext: 'Studio',
    src: '/images/logo-mark.svg',
    alt: 'Kestrel Studio mark',
  },
  seo: {
    defaultTitle: 'Kestrel Studio — Product Design & Next.js Engineering',
    titleTemplate: '%s | Kestrel Studio',
    defaultDescription:
      'Independent digital product studio specializing in design systems, high-performance Next.js marketing platforms, and full-stack web applications.',
    keywords: [
      'Next.js agency',
      'digital product studio',
      'web engineering',
      'design systems',
      'technical SEO',
      'TypeScript development',
    ],
    ogImage: '/images/og-default.png',
    twitterHandle: '@kestrelstudio',
    locale: 'en_US',
  },
  contact: {
    email: 'hello@kestrelstudio.example',
    phone: '+1 (503) 555-0194',
    responseSla: 'Typically replies within 1 business day',
    availabilityLabel: 'Booking Q1 & Q2 client engagements',
  },
  address: {
    streetAddress: '412 NW Couch Street, Suite 310',
    addressLocality: 'Portland',
    addressRegion: 'OR',
    postalCode: '97209',
    addressCountry: 'US',
  },
  businessHours: 'Monday – Friday, 9:00 AM – 6:00 PM PT',
  cta: {
    eyebrow: 'Start a conversation',
    heading: 'Ready to ship a faster, sharper web presence?',
    description:
      'Tell us about your timeline, goals, and technical constraints. We partner with founding teams and marketing leaders from discovery through launch.',
    primaryLabel: 'Book a Discovery Call',
    primaryHref: '/contact',
    secondaryLabel: 'Explore Case Studies',
    secondaryHref: '/projects',
  },
};
