'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { headerCta, mainNavItems } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { useEscapeKey } from '@/hooks';
import { mobileMenuMotion } from '@/lib/animations';
import { cn } from '@/lib/utils';
import { ButtonLink } from '@/components/ui/Button';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const [expandedGroup, setExpandedGroup] = useState<string | null>('Services');

  useEscapeKey(open, onClose);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          variants={mobileMenuMotion}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-x-0 top-[var(--header-height)] bottom-0 z-40 overflow-y-auto border-t border-border bg-background px-5 py-6 lg:hidden"
        >
          <nav aria-label="Mobile menu" className="space-y-1">
            {mainNavItems.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = expandedGroup === item.label;
              const active = isActive(item.href);

              if (!hasChildren) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      active
                        ? 'bg-primary-soft text-primary'
                        : 'text-foreground hover:bg-surface-muted',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  className="rounded-xl border border-border/80 bg-surface"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedGroup(isExpanded ? null : item.label)}
                    className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-base font-medium text-foreground"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-muted transition-transform duration-200',
                        isExpanded && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded ? (
                    <div className="space-y-1 border-t border-border px-2 py-2">
                      {item.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          className={cn(
                            'block rounded-lg px-3 py-2 text-sm transition-colors',
                            pathname === child.href
                              ? 'bg-primary-soft font-medium text-primary'
                              : 'text-muted hover:bg-surface-muted hover:text-foreground',
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="mt-6 space-y-4 border-t border-border pt-6">
            <ButtonLink
              href={headerCta.href}
              onClick={onClose}
              className="w-full justify-between"
              size="lg"
            >
              <span>{headerCta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>

            <div className="rounded-xl bg-surface-muted p-4 text-xs text-muted">
              <p className="font-medium text-foreground">{siteConfig.contact.email}</p>
              <p className="mt-1">{siteConfig.contact.availabilityLabel}</p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
