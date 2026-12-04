import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { socialLinks } from '@/config/social';
import type { BlogPost, BreadcrumbItem, PageMetadataInput, Service } from '@/types';
import { absoluteUrl } from './utils';

/**
 * Generates consistent Next.js Metadata for any page with canonical,
 * Open Graph, and Twitter/X card tags.
 */
export function constructMetadata({
  title,
  description,
  path = '/',
  image,
  noIndex = false,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
  tags,
}: PageMetadataInput): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const ogImageUrl = absoluteUrl(image ?? siteConfig.seo.ogImage);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: siteConfig.seo.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors?.length ? { authors } : {}),
      ...(tags?.length ? { tags } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
      ...(siteConfig.seo.twitterHandle ? { creator: siteConfig.seo.twitterHandle } : {}),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}

/**
 * Builds Organization JSON-LD only from configured fields.
 */
export function buildOrganizationJsonLd(): Record<string, unknown> {
  const sameAs = socialLinks.map((item) => item.href).filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.legalName || siteConfig.name,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo.src),
    description: siteConfig.description,
    ...(siteConfig.contact.email || siteConfig.contact.phone
      ? {
          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'customer support',
              ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
              ...(siteConfig.contact.phone
                ? { telephone: siteConfig.contact.phone }
                : {}),
            },
          ],
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/**
 * Builds LocalBusiness JSON-LD only when a physical address is configured.
 * Never fabricates ratings or reviews.
 */
export function buildLocalBusinessJsonLd(): Record<string, unknown> | null {
  if (!siteConfig.address) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.name,
    url: siteConfig.url,
    image: absoluteUrl(siteConfig.seo.ogImage),
    description: siteConfig.description,
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
  };
}

/**
 * Builds WebSite JSON-LD schema.
 */
export function buildWebSiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.seo.defaultDescription,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName || siteConfig.name,
    },
  };
}

/**
 * Builds BreadcrumbList JSON-LD schema from breadcrumb items.
 */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

/**
 * Builds Article JSON-LD schema for blog posts.
 */
export function buildArticleJsonLd(post: BlogPost): Record<string, unknown> {
  const url = absoluteUrl(`/blog/${post.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(post.image.src)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Person',
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName || siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(siteConfig.logo.src),
      },
    },
  };
}

/**
 * Builds Service JSON-LD schema for individual service pages.
 */
export function buildServiceJsonLd(service: Service): Record<string, unknown> {
  const url = absoluteUrl(`/services/${service.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    serviceType: service.category,
    url,
    provider: {
      '@type': 'Organization',
      name: siteConfig.legalName || siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: 'Worldwide',
  };
}
