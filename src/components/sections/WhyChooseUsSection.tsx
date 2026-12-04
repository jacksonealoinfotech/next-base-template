import { whyChooseUsItems } from '@/content/home';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

export function WhyChooseUsSection() {
  return (
    <Section id="why-us" ariaLabelledBy="why-us-heading" spacing="lg">
      <Container>
        <Reveal variant="fadeUp" className="max-w-2xl">
          <Eyebrow className="mb-3">Why teams choose Kestrel</Eyebrow>
          <Heading as="h2" id="why-us-heading">
            Engineered for longevity, not just launch-day screenshots.
          </Heading>
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUsItems.map((item) => (
            <StaggerItem key={item.title}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 shadow-xs">
                <div>
                  {item.metric ? (
                    <span className="font-mono text-xs font-semibold text-primary">
                      {item.metric}
                    </span>
                  ) : null}
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
