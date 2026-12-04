import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { aboutIntroContent } from '@/content/home';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { Reveal } from '@/components/animations/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

export function AboutIntroSection() {
  return (
    <Section id="about-intro" ariaLabelledBy="about-intro-heading" spacing="lg">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <ImageReveal className="rounded-2xl border border-border bg-surface p-2 shadow-card">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src={aboutIntroContent.image.src}
                  alt={aboutIntroContent.image.alt}
                  width={aboutIntroContent.image.width}
                  height={aboutIntroContent.image.height}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </ImageReveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <Reveal variant="fadeUp">
              <Eyebrow className="mb-3">{aboutIntroContent.eyebrow}</Eyebrow>
              <Heading as="h2" id="about-intro-heading" className="text-foreground">
                {aboutIntroContent.heading}
              </Heading>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {aboutIntroContent.description}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {aboutIntroContent.secondaryDescription}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                {aboutIntroContent.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-2.5 text-sm font-medium text-foreground"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <ButtonLink href={aboutIntroContent.ctaHref} variant="secondary">
                  <span>{aboutIntroContent.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
