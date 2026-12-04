export type ServiceIconName =
  'compass' | 'layers' | 'code' | 'sparkles' | 'gauge' | 'shield';

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  icon: ServiceIconName;
  summary: string;
  description: string;
  timeline: string;
  idealFor: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  deliverables: ServiceDeliverable[];
  outcomes: string[];
  faqs: FAQItem[];
}

export type ProjectCategory =
  'Web Platform' | 'Brand & Design System' | 'E-Commerce' | 'SaaS Product';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  summary: string;
  challenge: string;
  solution: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  services: string[];
  stack: string[];
  metrics: ProjectMetric[];
  liveUrl?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectSlug?: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt?: string;
  author: {
    name: string;
    role: string;
  };
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  tags: string[];
  sections: BlogSection[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface BrandPartner {
  name: string;
  sector: string;
}

export interface ValueItem {
  title: string;
  description: string;
  metric?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  specialty: string;
}
