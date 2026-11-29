import { describe, expect, it } from 'vitest'

import { products } from '@/data/products'
import { getIndexablePaths } from '@/data/seoRoutes'

describe('getIndexablePaths', () => {
  it('returns exactly ten unique paths', () => {
    const paths = getIndexablePaths()

    expect(paths).toHaveLength(10)
    expect(new Set(paths).size).toBe(10)
  })

  it('includes the four static indexable routes first', () => {
    expect(getIndexablePaths().slice(0, 4)).toEqual(['/', '/creations', '/contact', '/privacy'])
  })

  it('includes all six product routes from centralized product data', () => {
    const paths = getIndexablePaths()

    for (const product of products) {
      expect(paths).toContain(`/creations/${product.slug}`)
    }
    expect(paths.filter((path) => path.startsWith('/creations/'))).toHaveLength(products.length)
  })

  it('excludes the catch-all/404 route and the unresolved slug pattern', () => {
    const paths = getIndexablePaths()

    expect(paths.some((path) => path.includes(':') || path.includes('*'))).toBe(false)
    expect(paths).not.toContain('/404')
    expect(paths).not.toContain('/creations/:slug')
  })

  it('is deterministic and ordered static routes first, then products in data order', () => {
    const expected = [
      '/',
      '/creations',
      '/contact',
      '/privacy',
      ...products.map((product) => `/creations/${product.slug}`),
    ]

    expect(getIndexablePaths()).toEqual(expected)
    expect(getIndexablePaths()).toEqual(getIndexablePaths())
  })
})
