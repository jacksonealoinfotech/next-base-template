import Link from 'next/link';
import {
  ArrowUpRight,
  Code2,
  Compass,
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { services } from '@/content/services';
import type { ServiceIconName } from '@/types';
import { HoverLift } from '@/components/animations/HoverLift';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

const serviceIconMap: Record<ServiceIconName, LucideIcon> = {
  compass: Compass,
  layers: Layers,
  code: Code2,
  sparkles: Sparkles,
  gauge: Gauge,
  shield: ShieldCheck,
};

interface ServicesOverviewSectionProps {
  showViewAll?: boolean;
  surface?: 'default' | 'muted' | 'surface';
}

export function ServicesOverviewSection({
  showViewAll = true,
  surface = 'muted',
}: ServicesOverviewSectionProps) {
  return (
    <Section
      id="services"
      ariaLabelledBy="services-heading"
      surface={surface}
      bordered
      spacing="lg"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="fadeUp" className="max-w-2xl">
            <Eyebrow className="mb-3">Capabilities</Eyebrow>
            <Heading as="h2" id="services-heading">
              Focused disciplines from architecture to production launch.
            </Heading>
          </Reveal>

          {showViewAll ? (
            <Reveal variant="fadeIn">
              <ButtonLink href="/services" variant="outline">
                <span>View all services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </Reveal>
          ) : null}
        </div>

        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => {
            const Icon = serviceIconMap[service.icon];

            return (
              <StaggerItem key={service.slug}>
                <HoverLift className="h-full">
                  <Card variant="interactive" className="flex h-full flex-col">
                    <CardContent className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <Badge variant="outline">{service.timeline}</Badge>
                        </div>

                        <p className="mt-6 font-mono text-xs tracking-wider text-subtle uppercase">
                          {service.category}
                        </p>
                        <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">
                          <Link
                            href={`/services/${service.slug}`}
                            className="transition-colors hover:text-primary focus-visible:outline-none"
                          >
                            {service.title}
                          </Link>
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                          {service.summary}
                        </p>
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                        <span className="text-xs text-muted">{service.idealFor}</span>
                        <Link
                          href={`/services/${service.slug}`}
                          aria-label={`Explore ${service.title}`}
                          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
                        >
                          <span>Details</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </HoverLift>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
