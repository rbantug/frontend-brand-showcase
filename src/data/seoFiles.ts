import { getIndexablePaths } from './seoRoutes.ts'

/**
 * Reserved placeholder domain used when no production URL is configured.
 * This is a development-only value and is not the website's production domain.
 */
export const developmentPlaceholderUrl = 'https://example.com'

/**
 * Trim a configured site URL and remove trailing slashes so paths can be joined
 * with exactly one slash. Pure and dependency-free: safe to import from the
 * Node build config as well as from application code.
 */
export function normalizeSiteUrl(raw?: string): string {
  return (raw?.trim() || developmentPlaceholderUrl).replace(/\/+$/, '')
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function absoluteUrl(siteUrl: string, path: string): string {
  return `${siteUrl}/${path.replace(/^\/+/, '')}`
}

/** Build the sitemap document for the given site URL and indexable paths. */
export function createSitemapXml(
  rawSiteUrl?: string,
  paths: string[] = getIndexablePaths(),
): string {
  const siteUrl = normalizeSiteUrl(rawSiteUrl)
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => `  <url><loc>${escapeXml(absoluteUrl(siteUrl, path))}</loc></url>`),
    '</urlset>',
  ]

  return `${lines.join('\n')}\n`
}

/** Build robots.txt for the given site URL. */
export function createRobotsTxt(rawSiteUrl?: string): string {
  const siteUrl = normalizeSiteUrl(rawSiteUrl)
  return `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`
}
