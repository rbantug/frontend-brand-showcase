/**
 * Reserved placeholder domain used when no production URL is configured.
 * This is a development-only value and is not the website's production domain.
 */
const developmentPlaceholderUrl = 'https://example.com'

export const siteName = 'Cacao Atelier'

const configuredUrl = import.meta.env.VITE_SITE_URL?.trim()

// Trailing slashes are removed so paths can be joined with exactly one slash.
export const siteUrl = (configuredUrl || developmentPlaceholderUrl).replace(/\/+$/, '')

/**
 * Join the configured site URL with a site-relative path using exactly one slash.
 * Reusable by the later sitemap ticket (SEO-03).
 */
export function resolveSiteUrl(path: string): string {
  return `${siteUrl}/${path.replace(/^\/+/, '')}`
}
