import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

interface SiteLogoProps {
  tone?: 'dark' | 'light';
  className?: string;
}

export function SiteLogo({ tone = 'dark', className }: SiteLogoProps) {
  const textColor = tone === 'light' ? 'text-dark-foreground' : 'text-foreground';
  const subColor = tone === 'light' ? 'text-dark-muted' : 'text-muted';

  return (
    <Link
      href="/"
      className={cn(
        'inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
        className,
      )}
      aria-label={`${siteConfig.name} home`}
    >
      <Image
        src={siteConfig.logo.src}
        alt={siteConfig.logo.alt}
        width={34}
        height={34}
        className="h-8 w-8 shrink-0 rounded-lg"
        priority
      />
      <span className={cn('text-base font-semibold tracking-tight', textColor)}>
        {siteConfig.logo.text}
        {siteConfig.logo.subtext ? (
          <span className={cn('ml-1 font-normal', subColor)}>
            {siteConfig.logo.subtext}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
