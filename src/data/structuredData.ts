import type { Product } from './products.ts'
import { normalizeSiteUrl } from './seoFiles.ts'
import { siteName } from './site.ts'

const schemaContext = 'https://schema.org'

export interface StructuredData {
  '@context': string
  '@type': string
  [key: string]: unknown
}

function absoluteUrl(rawSiteUrl: string | undefined, path: string): string {
  return `${normalizeSiteUrl(rawSiteUrl)}/${path.replace(/^\/+/, '')}`
}

/** Site-level facts only: no invented identity, contact details or logo. */
export function createOrganizationJsonLd(rawSiteUrl?: string): StructuredData {
  return {
    '@context': schemaContext,
    '@type': 'Organization',
    name: siteName,
    url: absoluteUrl(rawSiteUrl, '/'),
  }
}

/** Product facts come only from centralized product data; unknown products emit nothing. */
export function createProductJsonLd(
  product: Product | undefined,
  rawSiteUrl?: string,
): StructuredData | undefined {
  if (!product) return undefined

  return {
    '@context': schemaContext,
    '@type': 'Product',
    name: product.name,
    description: product.description,
    url: absoluteUrl(rawSiteUrl, `/creations/${product.slug}`),
    brand: { '@type': 'Brand', name: siteName },
  }
}

/** Escape `<` so product text cannot terminate the surrounding script element. */
export function serializeJsonLd(data: StructuredData): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
