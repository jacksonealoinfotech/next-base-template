import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { footerColumns } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { socialLinks } from '@/config/social';
import { Container } from '@/components/ui/Container';
import { SiteLogo } from './SiteLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-dark-border bg-dark text-dark-foreground">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Contact Summary */}
          <div className="space-y-6 lg:col-span-5">
            <SiteLogo tone="light" />
            <p className="max-w-md text-sm leading-relaxed text-dark-muted">
              {siteConfig.description}
            </p>

            <div className="space-y-2.5 text-sm text-dark-muted">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-dark-foreground"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary-soft" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              {siteConfig.contact.phone ? (
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-dark-foreground"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-primary-soft"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.phone}</span>
                </a>
              ) : null}
              {siteConfig.address ? (
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft"
                    aria-hidden="true"
                  />
                  <span>
                    {siteConfig.address.streetAddress},{' '}
                    {siteConfig.address.addressLocality},{' '}
                    {siteConfig.address.addressRegion} {siteConfig.address.postalCode}
                  </span>
                </p>
              ) : null}
            </div>
          </div>

          {/* Configurable Footer Columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-xs font-medium tracking-[0.14em] text-dark-muted uppercase">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-1 text-sm text-dark-foreground/85 transition-colors hover:text-white"
                      >
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-dark-border pt-8 text-xs text-dark-muted sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.legalName}. All rights reserved.
          </p>

          <ul className="flex flex-wrap items-center gap-5">
            {socialLinks.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-dark-foreground"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
