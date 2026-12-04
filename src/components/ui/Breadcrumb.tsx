import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem } from '@/types';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  tone?: 'default' | 'light';
  className?: string;
}

export function Breadcrumb({ items, tone = 'default', className }: BreadcrumbProps) {
  const linkColor =
    tone === 'light'
      ? 'text-dark-muted hover:text-dark-foreground'
      : 'text-muted hover:text-foreground';
  const currentColor = tone === 'light' ? 'text-dark-foreground' : 'text-foreground';
  const separatorColor = tone === 'light' ? 'text-dark-muted/60' : 'text-subtle';

  return (
    <nav aria-label="Breadcrumb" className={cn('text-xs sm:text-sm', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li
              key={`${item.label}-${index}`}
              className="inline-flex items-center gap-1.5"
            >
              {index > 0 ? (
                <ChevronRight
                  className={cn('h-3.5 w-3.5 shrink-0', separatorColor)}
                  aria-hidden="true"
                />
              ) : null}

              {item.href && !isLast ? (
                <Link href={item.href} className={cn('transition-colors', linkColor)}>
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn('font-medium', currentColor)}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
