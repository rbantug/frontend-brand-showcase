import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it, vi } from 'vitest'

import { getProductBySlug, product3DAssets, products } from '@/data/products'
import { productSlugs } from '@/data/productSlugs'

const expectedSlugs = [
  'raspberry-noir',
  'pistachio-rose',
  'passionfruit-caramel',
  'matcha-sesame',
  'citrus-ember',
  'smoked-tea-caramel',
]

const expectedImageFiles: Record<string, string[]> = {
  'raspberry-noir': [
    'creations/01-raspberry-noir/raspberry-noir-1-1k.avif',
    'creations/01-raspberry-noir/raspberry-noir-1-additional-1k.avif',
    'creations/01-raspberry-noir/raspberry-noir-1-macro-1k.avif',
  ],
  'pistachio-rose': [
    'creations/02-pistachio-rose/pistachio-rose-5-1k.avif',
    'creations/02-pistachio-rose/pistachio-rose-additional-1k.avif',
    'creations/02-pistachio-rose/pistachio-rose-macro-1k.avif',
  ],
  'passionfruit-caramel': [
    'creations/03-passionfruit-caramel/passionfruit-caramel-4-1k.avif',
    'creations/03-passionfruit-caramel/passionfruit-caramel-additional-1k.avif',
    'creations/03-passionfruit-caramel/passionfruit-caramel-macro-1k.avif',
  ],
  'matcha-sesame': [
    'creations/04-matcha-sesame/matcha-sesame-2-1k.avif',
    'creations/04-matcha-sesame/matcha-sesame-additional-1k.avif',
    'creations/04-matcha-sesame/matcha-sesame-macro-1k.avif',
  ],
  'citrus-ember': [
    'creations/05-citrus-ember/citrus-ember-1-1k.avif',
    'creations/05-citrus-ember/citrus-ember-additional-1k.avif',
    'creations/05-citrus-ember/citrus-ember-macro-1k.avif',
  ],
  'smoked-tea-caramel': [
    'creations/06-smoked-tea-caramel/smoked-tea-caramel-1-1k.avif',
    'creations/06-smoked-tea-caramel/smoked-tea-caramel-additional-1k.avif',
    'creations/06-smoked-tea-caramel/smoked-tea-caramel-macro-1k.avif',
  ],
}

describe('products', () => {
  it('contains the six flavours in collection order with unique slugs', () => {
    expect(products.map((product) => product.slug)).toEqual(expectedSlugs)
    expect([...productSlugs]).toEqual(expectedSlugs)
    expect(new Set(products.map((product) => product.slug)).size).toBe(products.length)
  })

  it('looks up products by slug and rejects unknown or legacy slugs', () => {
    for (const product of products) {
      expect(getProductBySlug(product.slug)).toBe(product)
    }
    expect(getProductBySlug('does-not-exist')).toBeUndefined()
    expect(getProductBySlug('passion-fruit-caramel')).toBeUndefined()
  })

  it('has complete copy for every product', () => {
    for (const product of products) {
      expect(product.name.length).toBeGreaterThan(0)
      expect(product.descriptor.length).toBeGreaterThan(0)
      expect(product.detailedDescription.length).toBeGreaterThan(0)
      expect(product.tastingNotes).toHaveLength(5)
      expect(product.tastingNotes.every((note) => note.length > 0)).toBe(true)
    }
  })

  it('has main, additional and macro images with approved-style alt text', () => {
    for (const product of products) {
      const images = [product.images.main, product.images.additional, product.images.macro]
      expect(images).toHaveLength(3)
      expect(new Set(images.map((image) => image.src)).size).toBe(3)
      for (const image of images) {
        expect(image.src.length).toBeGreaterThan(0)
        expect(image.alt.length).toBeGreaterThan(0)
        expect(image.alt).not.toContain('.avif')
        expect(image.alt.toLowerCase()).not.toContain('image of')
      }
    }
  })

  it('points at image files that exist in the organized asset folders', () => {
    for (const product of products) {
      for (const relativePath of expectedImageFiles[product.slug] ?? []) {
        expect(
          existsSync(join(process.cwd(), 'src/assets/images', relativePath)),
          `${product.slug}: ${relativePath}`,
        ).toBe(true)
      }
    }
  })

  it('provides 2k sources for every creation image slot', () => {
    for (const product of products) {
      const images = [product.images.main, product.images.additional, product.images.macro]
      for (const image of images) {
        expect(image.src2k.endsWith('-2k.avif')).toBe(true)
        expect(image.src2k).not.toBe(image.src)
      }
      for (const relativePath of expectedImageFiles[product.slug] ?? []) {
        const twoKPath = relativePath
          .replace(/-\d+-additional-1k\.avif$/, '-additional-2k.avif')
          .replace(/-\d+-macro-1k\.avif$/, '-macro-2k.avif')
          .replace(/-\d+-1k\.avif$/, '-2k.avif')
          .replace('-additional-1k.avif', '-additional-2k.avif')
          .replace('-macro-1k.avif', '-macro-2k.avif')
        expect(
          existsSync(join(process.cwd(), 'src/assets/images', twoKPath)),
          `${product.slug}: ${twoKPath}`,
        ).toBe(true)
      }
    }
  })

  it('provides blur-up thumbs for every creation image slot', () => {
    for (const product of products) {
      const images = [product.images.main, product.images.additional, product.images.macro]
      for (const image of images) {
        expect(image.thumb.endsWith('-thumb.avif')).toBe(true)
        expect(image.thumb).not.toBe(image.src)
      }
      for (const relativePath of expectedImageFiles[product.slug] ?? []) {
        const thumbPath = relativePath.replace('.avif', '-thumb.avif')
        expect(
          existsSync(join(process.cwd(), 'src/assets/images', thumbPath)),
          `${product.slug}: ${thumbPath}`,
        ).toBe(true)
      }
    }
  })

  it('has 1k and 2k variants for every creation image slot', () => {
    const creationsDir = join(process.cwd(), 'src/assets/images/creations')
    for (const entry of readdirSync(creationsDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const files = readdirSync(join(creationsDir, entry.name))
      expect(files.filter((file) => file.endsWith('-1k.avif'))).toHaveLength(3)
      expect(files.filter((file) => file.endsWith('-2k.avif'))).toHaveLength(3)
    }
  })

  it('enables 3D only for Raspberry Noir and Citrus Ember, using the shared final pair', () => {
    expect(products.filter((product) => product.has3D).map((product) => product.slug)).toEqual([
      'raspberry-noir',
      'citrus-ember',
    ])
    for (const product of products.filter((candidate) => candidate.has3D)) {
      expect(product.modelPath).toBe(product3DAssets.modelPath)
      expect(product.posterPath).toBe(product3DAssets.posterPath)
    }
    for (const product of products.filter((candidate) => !candidate.has3D)) {
      expect(product.modelPath).toBeUndefined()
      expect(product.posterPath).toBeUndefined()
    }
    expect(existsSync(join(process.cwd(), 'public', product3DAssets.modelPath))).toBe(true)
    expect(existsSync(join(process.cwd(), 'public', product3DAssets.posterPath))).toBe(true)
  })

  it('prefixes 3D asset paths with the configured base URL', async () => {
    vi.stubEnv('BASE_URL', '/cacao-atelier/')
    vi.resetModules()
    try {
      const based = await import('@/data/products')
      expect(based.product3DAssets.modelPath).toBe('/cacao-atelier/3d/toon_cat_free.glb')
      expect(based.product3DAssets.posterPath).toBe('/cacao-atelier/3d/rubber-duck.webp')
      expect(based.getProductBySlug('citrus-ember')?.posterPath).toBe(
        '/cacao-atelier/3d/rubber-duck.webp',
      )
    } finally {
      vi.unstubAllEnvs()
      vi.resetModules()
    }
  })
})
