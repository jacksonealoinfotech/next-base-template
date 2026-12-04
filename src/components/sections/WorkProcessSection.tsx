import { workProcessSteps } from '@/content/home';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

export function WorkProcessSection() {
  return (
    <Section
      id="process"
      ariaLabelledBy="process-heading"
      surface="muted"
      bordered
      spacing="lg"
    >
      <Container>
        <Reveal variant="fadeUp" className="max-w-2xl">
          <Eyebrow className="mb-3">How We Work</Eyebrow>
          <Heading as="h2" id="process-heading">
            A calm, transparent cadence from kickoff to launch.
          </Heading>
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {workProcessSteps.map((step) => (
            <StaggerItem key={step.step}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-widest text-primary">
                      STEP {step.step}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full bg-primary/40"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {step.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-mono text-[11px] tracking-wider text-subtle uppercase">
                    Deliverable
                  </p>
                  <p className="mt-1 text-xs font-medium text-foreground">
                    {step.deliverable}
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
