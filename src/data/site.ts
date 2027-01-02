import { normalizeSiteUrl } from './seoFiles'

export { normalizeSiteUrl } from './seoFiles'

export const siteName = 'Cacao Atelier'

export const siteUrl = normalizeSiteUrl(import.meta.env.VITE_SITE_URL)

/**
 * Join the configured site URL with a site-relative path using exactly one slash.
 * Reusable by the later sitemap ticket (SEO-03).
 */
export function resolveSiteUrl(path: string): string {
  return `${siteUrl}/${path.replace(/^\/+/, '')}`
}
