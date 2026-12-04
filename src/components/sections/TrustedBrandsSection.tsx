import { trustedBrands } from '@/content/home';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';

export function TrustedBrandsSection() {
  return (
    <section
      aria-label="Trusted client partners"
      className="border-b border-border bg-surface py-10 md:py-12"
    >
      <Container>
        <Reveal variant="fadeIn">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-subtle uppercase">
              Trusted by product &amp; brand teams at
            </p>

            <ul className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:gap-x-10">
              {trustedBrands.map((brand) => (
                <li
                  key={brand.name}
                  className="flex items-baseline gap-2 text-foreground/80 transition-colors hover:text-foreground"
                >
                  <span className="text-sm font-semibold tracking-tight sm:text-base">
                    {brand.name}
                  </span>
                  <span className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                    {brand.sector}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
