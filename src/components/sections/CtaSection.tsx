import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Reveal } from '@/components/animations/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

interface CtaSectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaSection({
  eyebrow = siteConfig.cta.eyebrow,
  heading = siteConfig.cta.heading,
  description = siteConfig.cta.description,
  primaryLabel = siteConfig.cta.primaryLabel,
  primaryHref = siteConfig.cta.primaryHref,
  secondaryLabel = siteConfig.cta.secondaryLabel,
  secondaryHref = siteConfig.cta.secondaryHref,
}: CtaSectionProps) {
  return (
    <Section ariaLabelledBy="cta-heading" spacing="lg">
      <Container>
        <Reveal variant="scaleIn">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-primary px-6 py-14 text-primary-foreground shadow-lg sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Eyebrow tone="light" className="mb-3 text-white/75">
                  {eyebrow}
                </Eyebrow>
                <Heading as="h2" id="cta-heading" className="text-white">
                  {heading}
                </Heading>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
                  {description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3.5 lg:col-span-5 lg:justify-end">
                <ButtonLink href={primaryHref} variant="light" size="lg">
                  <span>{primaryLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                <ButtonLink
                  href={secondaryHref}
                  variant="ghost"
                  size="lg"
                  className="border border-white/25 text-white hover:bg-white/10"
                >
                  <span>{secondaryLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
