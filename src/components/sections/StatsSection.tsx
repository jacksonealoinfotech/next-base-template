import { studioStats } from '@/content/home';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

export function StatsSection() {
  return (
    <Section
      id="achievements"
      ariaLabelledBy="stats-heading"
      surface="dark"
      bordered
      spacing="lg"
      className="bg-dark-grid"
    >
      <Container>
        <Reveal variant="fadeUp" className="max-w-2xl">
          <Eyebrow tone="light" className="mb-3">
            Track Record
          </Eyebrow>
          <Heading as="h2" id="stats-heading" className="text-dark-foreground">
            Measured outcomes across product design and web performance.
          </Heading>
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {studioStats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-dark-border bg-dark-elevated/90 p-6">
                <div>
                  <p className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-base font-medium text-dark-foreground">
                    {stat.label}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-dark-muted">
                  {stat.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
