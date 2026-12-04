import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, constructMetadata } from '@/lib/seo';
import { ContactForm } from '@/components/forms/ContactForm';
import { ProjectBriefModal } from '@/components/forms/ProjectBriefModal';
import { FaqSection, PageHeader } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = constructMetadata({
  title: 'Contact Us',
  description:
    'Start a project conversation with Kestrel Studio. Share your goals, timeline, and technical requirements.',
  path: '/contact',
});

const breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'Contact' }];

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Contact"
        title="Tell us what you are building."
        description="Every inquiry is read directly by a principal architect and design director—never routed to a generic sales script."
        aside={<ProjectBriefModal />}
      />

      <Section spacing="lg">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Form Card */}
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-10 lg:col-span-7">
              <div className="mb-8 border-b border-border pb-6">
                <Eyebrow className="mb-2">Project Inquiry</Eyebrow>
                <Heading as="h2" size="h3">
                  Share your project details
                </Heading>
              </div>

              <ContactForm defaultService={service ?? ''} />
            </div>

            {/* Direct Contact Sidebar */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-surface p-7">
                <Badge variant="success">{siteConfig.contact.availabilityLabel}</Badge>

                <h2 className="mt-5 text-xl font-semibold text-foreground">
                  Direct Channels
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Prefer email or a direct conversation? Reach our studio team using the
                  details below.
                </p>

                <dl className="mt-6 space-y-5 border-t border-border pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-subtle">Email</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="hover:text-primary hover:underline"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  {siteConfig.contact.phone ? (
                    <div className="flex items-start gap-3">
                      <Phone
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs text-subtle">Phone</dt>
                        <dd className="mt-0.5 font-medium text-foreground">
                          <a
                            href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                            className="hover:text-primary hover:underline"
                          >
                            {siteConfig.contact.phone}
                          </a>
                        </dd>
                      </div>
                    </div>
                  ) : null}

                  {siteConfig.address ? (
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs text-subtle">Studio Office</dt>
                        <dd className="mt-0.5 text-foreground">
                          {siteConfig.address.streetAddress}
                          <br />
                          {siteConfig.address.addressLocality},{' '}
                          {siteConfig.address.addressRegion}{' '}
                          {siteConfig.address.postalCode}
                        </dd>
                      </div>
                    </div>
                  ) : null}

                  {siteConfig.businessHours ? (
                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs text-subtle">Studio Hours</dt>
                        <dd className="mt-0.5 text-foreground">
                          {siteConfig.businessHours}
                        </dd>
                      </div>
                    </div>
                  ) : null}
                </dl>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <FaqSection />
    </>
  );
}
