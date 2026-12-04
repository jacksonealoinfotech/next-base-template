import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import type { BlogPost } from '@/types';
import { calculateReadingTime, formatDate } from '@/lib/utils';
import { HoverLift } from '@/components/animations/HoverLift';
import { Badge } from '@/components/ui/Badge';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const readingMinutes = calculateReadingTime(
    post.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
  );

  return (
    <HoverLift className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:border-border-strong hover:shadow-md">
        <Link
          href={`/blog/${post.slug}`}
          className="relative block aspect-[16/10] overflow-hidden bg-surface-muted"
        >
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-muted">
              <Badge variant="primary">{post.category}</Badge>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{readingMinutes} min read</span>
              </span>
            </div>

            <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
              <Link
                href={`/blog/${post.slug}`}
                className="transition-colors group-hover:text-primary"
              >
                {post.title}
              </Link>
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-muted">{post.excerpt}</p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
            <div>
              <p className="font-medium text-foreground">{post.author.name}</p>
              <time dateTime={post.publishedAt} className="text-muted">
                {formatDate(post.publishedAt)}
              </time>
            </div>

            <Link
              href={`/blog/${post.slug}`}
              aria-label={`Read article: ${post.title}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover"
            >
              <span>Read</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </HoverLift>
  );
}
