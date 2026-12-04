import type { Metadata } from 'next';
import { buildBreadcrumbJsonLd, constructMetadata } from '@/lib/seo';
import {
  CtaSection,
  FaqSection,
  PageHeader,
  ServicesOverviewSection,
  WorkProcessSection,
} from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { ButtonLink } from '@/components/ui/Button';

export const metadata: Metadata = constructMetadata({
  title: 'Services & Capabilities',
  description:
    'Next.js web platforms, tokenized design systems, SaaS product engineering, and technical SEO audits tailored for ambitious teams.',
  path: '/services',
});

const breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'Services' }];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Capabilities"
        title="Full-lifecycle design & Next.js engineering."
        description="Structured, fixed-milestone engagements built to turn complex product and marketing goals into fast, maintainable web software."
        aside={
          <ButtonLink href="/contact" size="lg">
            Discuss Scope &amp; Timeline
          </ButtonLink>
        }
      />

      <ServicesOverviewSection showViewAll={false} surface="default" />
      <WorkProcessSection />
      <FaqSection surface="default" />
      <CtaSection />
    </>
  );
}
