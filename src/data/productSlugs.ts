/**
 * Asset-free product slug list in collection order.
 *
 * The Node build config (`vite.config.ts`, via `seoFiles`/`seoRoutes`) must
 * not import `products.ts`, which imports image assets that the config
 * bundler cannot load. `products.spec.ts` asserts the product records use
 * exactly these slugs in this order.
 */
export const productSlugs = [
  'raspberry-noir',
  'pistachio-rose',
  'passionfruit-caramel',
  'matcha-sesame',
  'citrus-ember',
  'smoked-tea-caramel',
] as const

export type ProductSlug = (typeof productSlugs)[number]
