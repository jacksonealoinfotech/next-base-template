import type { ReactNode } from 'react';
import type { BreadcrumbItem } from '@/types';
import { Reveal } from '@/components/animations/Reveal';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description: string;
  aside?: ReactNode;
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  aside,
}: PageHeaderProps) {
  return (
    <section className="bg-architectural-grid relative border-b border-border bg-surface-muted/65 pt-10 pb-14 md:pt-14 md:pb-18">
      <Container>
        <Breadcrumb items={breadcrumbs} className="mb-8" />

        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className={aside ? 'lg:col-span-8' : 'max-w-3xl lg:col-span-12'}>
            <Reveal variant="fadeUp" immediate>
              {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
              <Heading as="h1" size="h1" className="text-foreground">
                {title}
              </Heading>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            </Reveal>
          </div>

          {aside ? (
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Reveal variant="fadeIn" delay={0.1} immediate>
                {aside}
              </Reveal>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
