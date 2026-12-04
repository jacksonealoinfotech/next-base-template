import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock } from 'lucide-react';
import { blogPosts, getBlogPostBySlug } from '@/content/blog';
import { buildArticleJsonLd, buildBreadcrumbJsonLd, constructMetadata } from '@/lib/seo';
import { calculateReadingTime, formatDate } from '@/lib/utils';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { BlogCard, CtaSection } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return constructMetadata({
      title: 'Article Not Found',
      description: 'Requested journal article could not be found.',
      noIndex: true,
    });
  }

  return constructMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image.src,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    authors: [post.author.name],
    tags: post.tags,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readingMinutes = calculateReadingTime(
    post.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
  );

  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Journal', href: '/blog' },
    { label: post.category },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildArticleJsonLd(post)} />

      <article>
        <header className="border-b border-border bg-surface-muted/65 pt-10 pb-12 md:pt-14 md:pb-16">
          <Container size="narrow">
            <Breadcrumb items={breadcrumbs} className="mb-8" />

            <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
              <Badge variant="primary">{post.category}</Badge>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{readingMinutes} min read</span>
              </span>
              <span>·</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </div>

            <Heading as="h1" size="h1" className="mt-5 text-foreground">
              {post.title}
            </Heading>

            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-7 flex items-center justify-between border-t border-border pt-5 text-sm">
              <div>
                <p className="font-semibold text-foreground">{post.author.name}</p>
                <p className="text-xs text-muted">{post.author.role}</p>
              </div>
              {post.updatedAt ? (
                <p className="text-xs text-subtle">
                  Updated {formatDate(post.updatedAt)}
                </p>
              ) : null}
            </div>
          </Container>
        </header>

        <Section spacing="md">
          <Container size="default">
            <ImageReveal
              immediate
              className="mx-auto max-w-4xl rounded-2xl border border-border bg-surface p-2 shadow-card"
            >
              <div className="overflow-hidden rounded-xl">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  width={post.image.width}
                  height={post.image.height}
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="h-auto w-full object-cover"
                />
              </div>
            </ImageReveal>
          </Container>

          <Container size="narrow" className="mt-12 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-[1.75] text-muted sm:text-[1.0625rem]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="space-y-2.5 rounded-xl border border-border bg-surface-muted/60 p-5 text-sm leading-relaxed text-foreground sm:text-base">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    #{tag}
                  </Badge>
                ))}
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All articles</span>
              </Link>
            </div>
          </Container>
        </Section>
      </article>

      {relatedPosts.length > 0 ? (
        <Section surface="muted" bordered spacing="lg">
          <Container>
            <Heading as="h2" size="h3" className="mb-8">
              Continue reading
            </Heading>
            <div className="grid gap-7 md:grid-cols-2">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaSection />
    </>
  );
}
