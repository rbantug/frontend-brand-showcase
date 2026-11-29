import { headSymbol, useHead } from '@unhead/vue'
import { computed, inject, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

import type { Product } from '@/data/products'
import { siteUrl } from '@/data/site'
import {
  createOrganizationJsonLd,
  createProductJsonLd,
  serializeJsonLd,
} from '@/data/structuredData'

interface JsonLdScript {
  key: string
  type: string
  textContent: string
  [name: `data-${string}`]: string
}

export interface StructuredDataOptions {
  organization?: boolean
  product?: MaybeRefOrGetter<Product | undefined>
}

export function useStructuredData({ organization = false, product }: StructuredDataOptions = {}) {
  if (!inject(headSymbol, null)) return

  const script = computed<JsonLdScript[]>(() => {
    const blocks: JsonLdScript[] = []

    if (organization) {
      blocks.push({
        key: 'organization-json-ld',
        type: 'application/ld+json',
        textContent: serializeJsonLd(createOrganizationJsonLd(siteUrl)),
      })
    }

    if (product) {
      const data = createProductJsonLd(toValue(product), siteUrl)
      if (data) {
        blocks.push({
          key: 'product-json-ld',
          type: 'application/ld+json',
          textContent: serializeJsonLd(data),
        })
      }
    }

    return blocks
  })

  useHead(computed(() => ({ script: script.value })))
}
