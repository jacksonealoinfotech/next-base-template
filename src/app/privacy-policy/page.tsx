import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, constructMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = constructMetadata({
  title: 'Privacy Policy',
  description: `Privacy policy explaining how ${siteConfig.legalName} handles inquiries and website analytics.`,
  path: '/privacy-policy',
});

const breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Effective date: November 1, 2026 · ${siteConfig.legalName}`}
      />

      <Section spacing="lg">
        <Container
          size="narrow"
          className="space-y-8 text-base leading-relaxed text-muted"
        >
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project inquiry through our website,{' '}
              {siteConfig.legalName} collects the contact details you voluntarily
              provide—including your name, email address, optional phone number, company
              name, and project description.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">
              2. How We Use Information
            </h2>
            <p>
              We use submitted contact information solely to respond to your inquiry,
              evaluate project fit, and prepare proposals or technical recommendations. We
              do not sell, rent, or trade personal data to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">
              3. Data Retention &amp; Security
            </h2>
            <p>
              Inquiry records are retained only as long as necessary for active client
              communication or legal compliance. Reasonable technical safeguards protect
              form submissions in transit and at rest.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">
              4. Your Rights &amp; Contact
            </h2>
            <p>
              You may request access, correction, or deletion of personal data we hold
              about you at any time by writing to{' '}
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
