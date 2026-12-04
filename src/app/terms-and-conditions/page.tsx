import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, constructMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = constructMetadata({
  title: 'Terms & Conditions',
  description: `Website terms of use and service disclaimers for ${siteConfig.legalName}.`,
  path: '/terms-and-conditions',
});

const breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Last updated: November 1, 2026 · ${siteConfig.legalName}`}
      />

      <Section spacing="lg">
        <Container
          size="narrow"
          className="space-y-8 text-base leading-relaxed text-muted"
        >
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using this website operated by {siteConfig.legalName}, you
              agree to comply with these Terms &amp; Conditions and applicable laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">
              2. Intellectual Property
            </h2>
            <p>
              All editorial copy, visual design, brand marks, and sample case study
              materials published on this site belong to {siteConfig.legalName} or its
              respective licensors unless governed by a separate client agreement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">
              3. Client Engagements
            </h2>
            <p>
              Information on this site is provided for general informational purposes and
              does not constitute a binding offer. All commercial engagements are governed
              by a mutually executed Master Services Agreement and Statement of Work.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">4. Questions</h2>
            <p>
              For questions regarding these terms, please contact{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-primary underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </Container>
      </Section>
    </>
  );
}
