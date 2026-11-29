import { headSymbol } from '@unhead/vue'
import { createHead } from '@unhead/vue/legacy'
import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { describe, expect, it } from 'vitest'

import { useStructuredData } from '@/composables/useStructuredData'
import { products } from '@/data/products'
import { siteName, siteUrl } from '@/data/site'
import {
  createOrganizationJsonLd,
  createProductJsonLd,
  serializeJsonLd,
} from '@/data/structuredData'
import type { StructuredData } from '@/data/structuredData'

const forbiddenKeys = [
  'offers',
  'price',
  'priceCurrency',
  'availability',
  'sku',
  'gtin',
  'aggregateRating',
  'ratingValue',
  'reviewCount',
  'review',
]

function allKeys(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(allKeys)
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, nested]) => [key, ...allKeys(nested)])
  }
  return []
}

function defined(data: StructuredData | undefined): StructuredData {
  expect(data).toBeDefined()
  if (!data) throw new Error('Expected structured data')
  return data
}

describe('createOrganizationJsonLd', () => {
  it('is valid Organization data using the configured site URL', () => {
    const data = createOrganizationJsonLd('https://cacao.example/')

    expect(data['@context']).toBe('https://schema.org')
    expect(data['@type']).toBe('Organization')
    expect(data.name).toBe(siteName)
    expect(data.url).toBe('https://cacao.example/')
    expect(JSON.parse(JSON.stringify(data))).toEqual(data)
    expect(allKeys(data)).not.toEqual(expect.arrayContaining(forbiddenKeys))
  })

  it('uses the documented development placeholder when no URL is configured', () => {
    expect(createOrganizationJsonLd().url).toBe('https://example.com/')
  })
})

describe('createProductJsonLd', () => {
  it('derives every product block from centralized product data', () => {
    for (const product of products) {
      const data = defined(createProductJsonLd(product, 'https://cacao.example'))

      expect(data['@context']).toBe('https://schema.org')
      expect(data['@type']).toBe('Product')
      expect(data.name).toBe(product.name)
      expect(data.description).toBe(product.description)
      expect(data.url).toBe(`https://cacao.example/creations/${product.slug}`)
      expect(data.brand).toEqual({ '@type': 'Brand', name: siteName })
    }
  })

  it('omits fabricated prices, availability, ratings and identifiers', () => {
    for (const product of products) {
      expect(allKeys(defined(createProductJsonLd(product, siteUrl)))).not.toEqual(
        expect.arrayContaining(forbiddenKeys),
      )
    }
  })

  it('emits no Product data for an unknown product', () => {
    expect(createProductJsonLd(undefined, siteUrl)).toBeUndefined()
  })
})

describe('serializeJsonLd', () => {
  it('produces parseable JSON that cannot break out of a script element', () => {
    const data = defined(createProductJsonLd(products[0], siteUrl))
    const serialized = serializeJsonLd(data)

    expect(serialized).not.toContain('<')
    expect(JSON.parse(serialized)).toEqual(data)
  })
})

describe('useStructuredData', () => {
  async function jsonLdTags(product?: (typeof products)[number]) {
    const head = createHead()
    const TestComponent = defineComponent({
      setup() {
        useStructuredData({ organization: true, product: () => product })
        return () => h('div')
      },
    })
    const wrapper = mount(TestComponent, {
      global: { provide: { [headSymbol]: head } },
    })
    const tags = (await head.resolveTags()).filter(
      (tag) => tag.tag === 'script' && tag.props.type === 'application/ld+json',
    )
    wrapper.unmount()
    return tags
  }

  it('registers Organization and Product scripts for a known product', async () => {
    const tags = await jsonLdTags(products[0])

    expect(tags).toHaveLength(2)
    expect(JSON.parse(String(tags[0]?.textContent))['@type']).toBe('Organization')
    expect(JSON.parse(String(tags[1]?.textContent))['@type']).toBe('Product')
  })

  it('registers no Product script for an unknown slug', async () => {
    const tags = await jsonLdTags()

    expect(tags).toHaveLength(1)
    expect(JSON.parse(String(tags[0]?.textContent))['@type']).toBe('Organization')
  })
})
