import type { Metadata } from 'next';
import Image from 'next/image';
import { aboutStory, studioValues, teamMembers } from '@/content/about';
import { buildBreadcrumbJsonLd, constructMetadata } from '@/lib/seo';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { CtaSection, PageHeader, StatsSection } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = constructMetadata({
  title: 'About Our Studio',
  description:
    'Learn how Kestrel Studio pairs principal product designers with senior Next.js engineers to ship durable digital products.',
  path: '/about',
});

const breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'About' }];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={aboutStory.eyebrow}
        title={aboutStory.title}
        description="Senior-led digital product design and engineering studio founded in 2021."
      />

      <Section spacing="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <Reveal variant="fadeUp">
                <Eyebrow className="mb-3">Philosophy</Eyebrow>
                <Heading as="h2">Direct collaboration, zero handoff friction.</Heading>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                  {aboutStory.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal className="rounded-2xl border border-border bg-surface p-2 shadow-card">
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={aboutStory.image.src}
                    alt={aboutStory.image.alt}
                    width={aboutStory.image.width}
                    height={aboutStory.image.height}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="muted" bordered spacing="lg">
        <Container>
          <Reveal variant="fadeUp" className="max-w-2xl">
            <Eyebrow className="mb-3">Operating Principles</Eyebrow>
            <Heading as="h2">How we make architectural decisions.</Heading>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {studioValues.map((value) => (
              <StaggerItem key={value.title}>
                <article className="h-full rounded-xl border border-border bg-surface p-7">
                  <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container>
          <Reveal variant="fadeUp" className="max-w-2xl">
            <Eyebrow className="mb-3">Leadership</Eyebrow>
            <Heading as="h2">Principals on every engagement.</Heading>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {teamMembers.map((member) => (
              <StaggerItem key={member.name}>
                <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-7 shadow-xs">
                  <div>
                    <Badge variant="primary">{member.role}</Badge>
                    <h3 className="mt-4 text-xl font-semibold text-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {member.bio}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-border pt-4 font-mono text-xs text-subtle">
                    {member.specialty}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      <StatsSection />
      <CtaSection />
    </>
  );
}
