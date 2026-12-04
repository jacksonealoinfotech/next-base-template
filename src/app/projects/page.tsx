import type { Metadata } from 'next';
import { projects } from '@/content/projects';
import { buildBreadcrumbJsonLd, constructMetadata } from '@/lib/seo';
import {
  CtaSection,
  PageHeader,
  ProjectsFilterGrid,
  TestimonialsSection,
} from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = constructMetadata({
  title: 'Selected Projects & Case Studies',
  description:
    'Explore recent web platforms, design systems, e-commerce storefronts, and SaaS products shipped by Kestrel Studio.',
  path: '/projects',
});

const breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'Projects' }];

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Portfolio"
        title="Selected client work & outcomes."
        description="Real-world web platforms, tokenized design systems, and SaaS applications built with measurable speed and maintainability."
      />

      <Section spacing="lg">
        <Container>
          <ProjectsFilterGrid projects={projects} />
        </Container>
      </Section>

      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
