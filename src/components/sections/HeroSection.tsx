import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { heroContent } from '@/content/home';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-architectural-grid relative overflow-hidden border-b border-border bg-background pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle top radial accent wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-primary/6 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal variant="fadeDown" immediate>
              <Badge variant="primary" className="mb-6">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                />
                <span>{heroContent.eyebrow}</span>
              </Badge>
            </Reveal>

            <TextReveal immediate>
              <Heading
                as="h1"
                size="display"
                id="hero-heading"
                className="text-foreground"
              >
                {heroContent.titleStart}{' '}
                <span className="font-serif font-normal text-primary italic">
                  {heroContent.titleAccent}
                </span>{' '}
                {heroContent.titleEnd}
              </Heading>
            </TextReveal>

            <Reveal variant="fadeUp" delay={0.12} immediate>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {heroContent.description}
              </p>
            </Reveal>

            <Reveal variant="fadeUp" delay={0.2} immediate>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink href={heroContent.primaryCta.href} size="lg">
                  <span>{heroContent.primaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                <ButtonLink
                  href={heroContent.secondaryCta.href}
                  variant="outline"
                  size="lg"
                >
                  <span>{heroContent.secondaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal variant="fadeIn" delay={0.28} immediate>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-border pt-6 text-xs font-medium text-muted sm:text-sm">
                {heroContent.highlights.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <ImageReveal
              immediate
              className="rounded-2xl border border-border bg-surface p-2 shadow-lg"
            >
              <div className="overflow-hidden rounded-xl">
                <Image
                  src={heroContent.image.src}
                  alt={heroContent.image.alt}
                  width={heroContent.image.width}
                  height={heroContent.image.height}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-3 py-3 text-xs text-muted">
                <span className="font-mono tracking-wider uppercase">
                  Architecture &amp; Craft
                </span>
                <span>Next.js App Router · TypeScript</span>
              </div>
            </ImageReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
