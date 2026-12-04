'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { mainNavItems } from '@/config/navigation';
import { useClickOutside, useEscapeKey } from '@/hooks';
import { dropdownMotion } from '@/lib/animations';
import { cn } from '@/lib/utils';

export function DesktopNav() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEscapeKey(openMenu !== null, () => setOpenMenu(null));
  useClickOutside(navRef, openMenu !== null, () => setOpenMenu(null));

  const isActiveRoute = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className="hidden items-center gap-1 lg:flex"
    >
      {mainNavItems.map((item) => {
        const active = isActiveRoute(item.href);
        const hasChildren = Boolean(item.children?.length);
        const isOpen = openMenu === item.label;

        if (!hasChildren) {
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-primary-soft text-primary'
                  : 'text-muted hover:bg-surface-muted hover:text-foreground',
              )}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <div
            key={item.href}
            className="relative"
            onMouseEnter={() => setOpenMenu(item.label)}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-haspopup="menu"
              onClick={() => setOpenMenu(isOpen ? null : item.label)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                active || isOpen
                  ? 'bg-primary-soft text-primary'
                  : 'text-muted hover:bg-surface-muted hover:text-foreground',
              )}
            >
              <span>{item.label}</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  isOpen && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {isOpen ? (
                <motion.div
                  role="menu"
                  aria-label={`${item.label} submenu`}
                  variants={dropdownMotion}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="absolute top-full left-0 z-50 mt-2 w-80 rounded-xl border border-border bg-surface p-2 shadow-lg"
                >
                  {item.children?.map((child) => {
                    const childActive = pathname === child.href;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className={cn(
                          'block rounded-lg px-3.5 py-2.5 transition-colors',
                          childActive
                            ? 'bg-primary-soft text-primary'
                            : 'hover:bg-surface-muted',
                        )}
                      >
                        <div className="text-sm font-medium text-foreground">
                          {child.label}
                        </div>
                        {child.description ? (
                          <div className="mt-0.5 text-xs leading-relaxed text-muted">
                            {child.description}
                          </div>
                        ) : null}
                      </Link>
                    );
                  })}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}
