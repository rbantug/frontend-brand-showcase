import { productSlugs } from './productSlugs.ts'

/**
 * Public, indexable site-relative paths in deterministic order.
 *
 * Static routes come first, followed by product detail routes in centralized
 * product-data order. The catch-all/404 route and the unresolved `:slug`
 * pattern are intentionally excluded.
 */
export function getIndexablePaths(): string[] {
  return [
    ...new Set([
      '/',
      '/creations',
      '/contact',
      '/privacy',
      ...productSlugs.map((slug) => `/creations/${slug}`),
    ]),
  ]
}
