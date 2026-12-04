import { ArrowUpRight } from 'lucide-react';
import { getFeaturedProjects } from '@/content/projects';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { ProjectCard } from './ProjectCard';

export function FeaturedProjectsSection() {
  const featured = getFeaturedProjects();

  return (
    <Section id="featured-projects" ariaLabelledBy="projects-heading" spacing="lg">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="fadeUp" className="max-w-2xl">
            <Eyebrow className="mb-3">Selected Work</Eyebrow>
            <Heading as="h2" id="projects-heading">
              Platforms built to raise conversion and simplify engineering.
            </Heading>
          </Reveal>

          <Reveal variant="fadeIn">
            <ButtonLink href="/projects" variant="outline">
              <span>All case studies</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>

        <StaggerGroup className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
