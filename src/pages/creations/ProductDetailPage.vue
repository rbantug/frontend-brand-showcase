<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { usePageMetadata } from '@/composables/usePageMetadata'
import { useStructuredData } from '@/composables/useStructuredData'
import { getProductBySlug } from '@/data/products'

const route = useRoute()
const product = computed(() => {
  const slug = route.params.slug
  const value = Array.isArray(slug) ? slug[0] : slug
  return value ? getProductBySlug(value) : undefined
})

usePageMetadata({
  title: () => product.value?.name ?? 'Creation not found',
  description: () => product.value?.description ?? 'This creation could not be found.',
  path: () => `/creations/${product.value?.slug}`,
  noIndex: () => !product.value,
})

useStructuredData({ product: () => product.value })
</script>

<template>
  <h1>Product: {{ route.params.slug }}</h1>
</template>
