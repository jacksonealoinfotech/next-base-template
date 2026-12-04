import type { Metadata } from 'next';
import { blogPosts } from '@/content/blog';
import { buildBreadcrumbJsonLd, constructMetadata } from '@/lib/seo';
import { BlogFilterGrid, CtaSection, PageHeader } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = constructMetadata({
  title: 'Journal & Engineering Notes',
  description:
    'Essays and technical field notes on Next.js architecture, design systems, accessibility, and technical SEO.',
  path: '/blog',
});

const breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'Journal' }];

export default function BlogPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Journal"
        title="Field notes on design & web engineering."
        description="Practical architecture patterns, accessibility checklists, and technical SEO lessons from client launches."
      />

      <Section spacing="lg">
        <Container>
          <BlogFilterGrid posts={blogPosts} />
        </Container>
      </Section>

      <CtaSection />
    </>
  );
}
