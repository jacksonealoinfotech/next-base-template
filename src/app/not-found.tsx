import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { constructMetadata } from '@/lib/seo';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow, Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = constructMetadata({
  title: 'Page Not Found',
  description: 'The page you requested could not be found.',
  noIndex: true,
});

export default function NotFoundPage() {
  return (
    <Section spacing="xl">
      <Container size="narrow" className="text-center">
        <Eyebrow className="mb-3">Error 404</Eyebrow>
        <Heading as="h1" size="display">
          We couldn’t find that page.
        </Heading>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted">
          The link may have moved or no longer exists. You can return to the homepage or
          explore our services and case studies below.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <ButtonLink href="/" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </ButtonLink>
          <ButtonLink href="/projects" variant="outline" size="lg">
            <span>View Projects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost" size="lg">
            <span>Contact Us</span>
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
