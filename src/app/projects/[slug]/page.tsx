import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getProjectBySlug, projects } from '@/content/projects';
import { buildBreadcrumbJsonLd, constructMetadata } from '@/lib/seo';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { Reveal } from '@/components/animations/Reveal';
import { CtaSection, PageHeader } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return constructMetadata({
      title: 'Project Not Found',
      description: 'Requested case study could not be found.',
      noIndex: true,
    });
  }

  return constructMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: project.image.src,
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = getProjectBySlug(slug);

  if (!project || projectIndex === -1) {
    notFound();
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: project.client },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={`${project.category} · ${project.year}`}
        title={project.title}
        description={project.summary}
      />

      <Section spacing="lg">
        <Container>
          <ImageReveal className="rounded-2xl border border-border bg-surface p-2 shadow-card">
            <div className="overflow-hidden rounded-xl">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="h-auto w-full object-cover"
              />
            </div>
          </ImageReveal>

          {/* Metrics Strip */}
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <p className="font-mono text-2xl font-semibold text-primary sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm text-muted">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <Reveal variant="fadeUp">
                <Eyebrow className="mb-2">The Challenge</Eyebrow>
                <Heading as="h2" size="h3">
                  Where the legacy experience broke down.
                </Heading>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {project.challenge}
                </p>
              </Reveal>

              <Reveal variant="fadeUp">
                <Eyebrow className="mb-2">Our Solution</Eyebrow>
                <Heading as="h2" size="h3">
                  Architecture &amp; execution.
                </Heading>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {project.solution}
                </p>
              </Reveal>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-border bg-surface p-6">
                <h3 className="font-mono text-xs tracking-wider text-subtle uppercase">
                  Client
                </h3>
                <p className="mt-1.5 text-sm font-medium text-foreground">
                  {project.client}
                </p>

                <h3 className="mt-5 font-mono text-xs tracking-wider text-subtle uppercase">
                  Services Delivered
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-muted">
                  {project.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>

                <h3 className="mt-5 font-mono text-xs tracking-wider text-subtle uppercase">
                  Technology Stack
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {nextProject ? (
            <div className="mt-16 border-t border-border pt-10">
              <p className="font-mono text-xs tracking-wider text-subtle uppercase">
                Next Case Study
              </p>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group mt-2 inline-flex items-center gap-3 text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-primary sm:text-2xl"
              >
                <span>{nextProject.title}</span>
                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          ) : null}
        </Container>
      </Section>

      <CtaSection />
    </>
  );
}
