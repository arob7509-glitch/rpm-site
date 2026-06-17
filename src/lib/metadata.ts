import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/data/content'

interface PageMetaOptions {
  title: string
  description: string
  /** Relative path, e.g. /work/brand-film-acme */
  path?: string
  /** OG image URL — absolute or relative */
  ogImage?: string
  /** Set to true for internal pages that shouldn't be indexed */
  noIndex?: boolean
}

/**
 * Build a full Next.js Metadata object for any page.
 * Import and spread in each page's generateMetadata or static metadata export.
 */
export function buildMetadata({
  title,
  description,
  path = '',
  ogImage = '/og-image.jpg',
  noIndex = false,
}: PageMetaOptions): Metadata {
  const url = `${SITE_CONFIG.url}${path}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Robertson Pro Media`,
      description,
      url,
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Robertson Pro Media`,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  }
}

/**
 * Shorthand for generating a BreadcrumbList JSON-LD item list.
 * Pass an array of { name, href } in order from home → current page.
 */
export function buildBreadcrumbSchema(
  crumbs: Array<{ name: string; href: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_CONFIG.url}${crumb.href}`,
    })),
  }
}
