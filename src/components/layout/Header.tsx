'use client';

import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { headerCta } from '@/config/navigation';
import { useScrollPosition } from '@/hooks';
import { cn } from '@/lib/utils';
import { DesktopNav } from '@/components/navigation/DesktopNav';
import { MobileNav } from '@/components/navigation/MobileNav';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SiteLogo } from './SiteLogo';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isScrolled } = useScrollPosition(16);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 h-[var(--header-height)] w-full transition-all duration-300',
          isScrolled || mobileMenuOpen
            ? 'border-b border-border bg-background/95 shadow-xs backdrop-blur-md'
            : 'border-b border-transparent bg-background/80 backdrop-blur-sm',
        )}
      >
        <Container className="flex h-full items-center justify-between gap-4">
          <SiteLogo />

          <DesktopNav />

          <div className="flex items-center gap-3">
            <ButtonLink
              href={headerCta.href}
              size="sm"
              variant="dark"
              className="hidden sm:inline-flex"
            >
              <span>{headerCta.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-surface-muted lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </header>

      <MobileNav open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
