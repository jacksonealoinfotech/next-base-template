import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getServiceBySlug, services } from '@/content/services';
import { buildBreadcrumbJsonLd, buildServiceJsonLd, constructMetadata } from '@/lib/seo';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { Reveal } from '@/components/animations/Reveal';
import { CtaSection, FaqSection, PageHeader } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return constructMetadata({
      title: 'Service Not Found',
      description: 'Requested service could not be found.',
      noIndex: true,
    });
  }

  return constructMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image.src,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: service.shortTitle },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildServiceJsonLd(service)} />

      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={service.category}
        title={service.title}
        description={service.description}
        aside={
          <ButtonLink href={`/contact?service=${service.slug}`} size="lg">
            <span>Request a Proposal</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
      />

      <Section spacing="lg">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ImageReveal className="rounded-2xl border border-border bg-surface p-2 shadow-card">
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    width={service.image.width}
                    height={service.image.height}
                    priority
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </ImageReveal>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <Reveal variant="fadeUp">
                <div className="rounded-2xl border border-border bg-surface p-7 shadow-xs">
                  <Eyebrow className="mb-3">Engagement Profile</Eyebrow>
                  <dl className="divide-y divide-border text-sm">
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted">Typical Timeline</dt>
                      <dd className="font-medium text-foreground">{service.timeline}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted">Best Suited For</dt>
                      <dd className="text-right font-medium text-foreground">
                        {service.idealFor}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 border-t border-border pt-6">
                    <p className="font-mono text-xs tracking-wider text-subtle uppercase">
                      Expected Outcomes
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {service.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm text-foreground"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="muted" bordered spacing="lg">
        <Container>
          <Reveal variant="fadeUp" className="max-w-2xl">
            <Eyebrow className="mb-3">Scope &amp; Deliverables</Eyebrow>
            <Heading as="h2">What ships with this engagement.</Heading>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {service.deliverables.map((item, idx) => (
              <Reveal key={item.title} variant="fadeUp" delay={idx * 0.05}>
                <article className="h-full rounded-xl border border-border bg-surface p-7">
                  <Badge variant="primary">0{idx + 1}</Badge>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <FaqSection
        items={service.faqs}
        eyebrow="Service FAQ"
        heading={`Questions about ${service.shortTitle}.`}
        surface="default"
      />

      <CtaSection />
    </>
  );
}
