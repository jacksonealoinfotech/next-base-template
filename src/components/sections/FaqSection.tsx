import type { FAQItem } from '@/types';
import { homeFaqs } from '@/content/home';
import { Reveal } from '@/components/animations/Reveal';
import { Accordion } from '@/components/ui/Accordion';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

interface FaqSectionProps {
  items?: FAQItem[];
  eyebrow?: string;
  heading?: string;
  description?: string;
  surface?: 'default' | 'muted' | 'surface';
}

export function FaqSection({
  items = homeFaqs,
  eyebrow = 'Common Questions',
  heading = 'Clear answers before we kick off.',
  description = 'Everything teams typically ask about scope, code ownership, timelines, and post-launch support.',
  surface = 'muted',
}: FaqSectionProps) {
  return (
    <Section
      id="faq"
      ariaLabelledBy="faq-heading"
      surface={surface}
      bordered
      spacing="lg"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal variant="fadeUp">
              <Eyebrow className="mb-3">{eyebrow}</Eyebrow>
              <Heading as="h2" id="faq-heading">
                {heading}
              </Heading>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {description}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal variant="fadeIn">
              <Accordion items={items} defaultOpenIds={items[0] ? [items[0].id] : []} />
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
