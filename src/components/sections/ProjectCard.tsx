import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types';
import { HoverLift } from '@/components/animations/HoverLift';
import { Badge } from '@/components/ui/Badge';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <HoverLift className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:border-border-strong hover:shadow-md">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] overflow-hidden bg-surface-muted"
        >
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-3">
              <Badge variant="primary">{project.category}</Badge>
              <span className="font-mono text-xs text-subtle">{project.year}</span>
            </div>

            <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors group-hover:text-primary"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.summary}</p>
          </div>

          <div className="mt-6 border-t border-border pt-4">
            <div className="flex items-center justify-between gap-4">
              {project.metrics[0] ? (
                <div className="text-xs">
                  <span className="font-mono font-semibold text-foreground">
                    {project.metrics[0].value}
                  </span>{' '}
                  <span className="text-muted">{project.metrics[0].label}</span>
                </div>
              ) : (
                <span className="text-xs text-muted">{project.client}</span>
              )}

              <Link
                href={`/projects/${project.slug}`}
                aria-label={`Read case study: ${project.title}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
              >
                <span>Case study</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </HoverLift>
  );
}
