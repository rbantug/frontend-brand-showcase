<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'

import { usePageMetadata } from '@/composables/usePageMetadata'
import { useStructuredData } from '@/composables/useStructuredData'
import { getProductBySlug, products } from '@/data/products'
import NotFoundPage from '@/pages/NotFoundPage.vue'
import CreationCarousel from '@/pages/creations/components/CreationCarousel.vue'
import CreationCopyPanel from '@/pages/creations/components/CreationCopyPanel.vue'

const route = useRoute()
const product = computed(() => {
  const slug = route.params.slug
  const value = Array.isArray(slug) ? slug[0] : slug
  return value ? getProductBySlug(value) : undefined
})

usePageMetadata({
  title: () => product.value?.name ?? 'Page Not Found',
  description: () =>
    product.value?.descriptor ?? 'The page you were looking for could not be found.',
  path: () => (product.value ? `/creations/${product.value.slug}` : '/404'),
  noIndex: () => !product.value,
})

useStructuredData({ product: () => product.value })

const productIndex = computed(() =>
  product.value ? products.findIndex((candidate) => candidate.slug === product.value?.slug) : -1,
)
const previousProduct = computed(() =>
  productIndex.value > 0 ? products[productIndex.value - 1] : undefined,
)
const nextProduct = computed(() =>
  productIndex.value >= 0 && productIndex.value < products.length - 1
    ? products[productIndex.value + 1]
    : undefined,
)
const positionLabel = computed(() => {
  if (!product.value || productIndex.value < 0) return ''
  const current = String(productIndex.value + 1).padStart(2, '0')
  const total = String(products.length).padStart(2, '0')
  return `${current} / ${total}`
})
const unavailableLabel = computed(() => {
  if (!product.value || productIndex.value < 0) return ''
  return `(unavailable at ${String(productIndex.value + 1).padStart(2, '0')})`
})

watch(
  () => product.value?.slug,
  () => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0)
  },
)
</script>

<template>
  <NotFoundPage v-if="!product" />
  <div v-else class="creation-detail">
    <div class="creation-detail__stage">
      <CreationCarousel :key="product.slug" :product="product" />
    </div>
    <div class="creation-detail__panel">
      <CreationCopyPanel :product="product" :position="positionLabel" />
    </div>
    <nav class="creation-detail__neighbours" aria-label="Creation navigation">
      <RouterLink
        v-if="previousProduct"
        class="creation-detail__neighbour creation-detail__neighbour--prev"
        :to="`/creations/${previousProduct.slug}`"
      >
        <span class="creation-detail__neighbour-label">
          <span class="creation-detail__neighbour-arrow" aria-hidden="true">←</span> PREVIOUS
          CREATION</span
        >
        <span class="creation-detail__neighbour-value">{{ previousProduct.name }}</span>
      </RouterLink>
      <span
        v-else
        class="creation-detail__neighbour creation-detail__neighbour--prev is-disabled"
        aria-disabled="true"
      >
        <span class="creation-detail__neighbour-label">
          <span class="creation-detail__neighbour-arrow" aria-hidden="true">←</span> PREVIOUS
          CREATION</span
        >
        <span class="creation-detail__neighbour-value">{{ unavailableLabel }}</span>
      </span>
      <RouterLink
        v-if="nextProduct"
        class="creation-detail__neighbour creation-detail__neighbour--next"
        :to="`/creations/${nextProduct.slug}`"
      >
        <span class="creation-detail__neighbour-label">
          NEXT CREATION
          <span class="creation-detail__neighbour-arrow" aria-hidden="true">→</span></span
        >
        <span class="creation-detail__neighbour-value">{{ nextProduct.name }}</span>
      </RouterLink>
      <span
        v-else
        class="creation-detail__neighbour creation-detail__neighbour--next is-disabled"
        aria-disabled="true"
      >
        <span class="creation-detail__neighbour-label">
          NEXT CREATION
          <span class="creation-detail__neighbour-arrow" aria-hidden="true">→</span></span
        >
        <span class="creation-detail__neighbour-value">{{ unavailableLabel }}</span>
      </span>
    </nav>
  </div>
</template>

<style scoped lang="scss">
@use '../../assets/scss/mixins' as mixins;
@use '../../assets/scss/variables' as *;

.creation-detail {
  position: relative;
  margin-inline: calc(50% - 50vw);
  // Pull the footer directly against this page, cancelling the
  // padding-bottom AppLayout applies to <main> (4rem, 5rem from 48em).
  margin-bottom: -4rem;
  background: $color-deep-cocoa;
  color: $color-cream;
}

.creation-detail__stage {
  // On mobile the carousel itself is the sticky element; with no wrapper
  // box of its own, its sticky containing block is the full page root.
  display: contents;
}

.creation-detail__panel {
  padding: 24px 16px 0;
}

.creation-detail__neighbours {
  display: flex;
  gap: 11px;
  padding: 28px 16px 17px;
}

.creation-detail__neighbour {
  transition: 200ms;
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 68px;
  padding: 8px 4px;
  border: 1.5px solid $color-terracotta;
  border-radius: 2px;
  background: $color-espresso;
  color: $color-cream;
  text-align: center;
  text-decoration: none;

  @include mixins.focus-ring($color-cream);

  &:hover {
    background: $color-cocoa;
  }
}

.creation-detail__neighbour-label {
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 1px;
  line-height: 1.2;
  color: $color-supporting-on-dark;
}

.creation-detail__neighbour-value {
  transition: 200ms;
  font-size: 0.8125rem;
  line-height: 1.2;
  color: $color-cream;
}

.creation-detail__neighbour.is-disabled {
  border-color: rgba(192, 122, 91, 0.55);
  background: rgba(59, 36, 23, 0.55);

  &:hover {
    background: rgba(59, 36, 23, 0.55);
  }
}

.creation-detail__neighbour.is-disabled .creation-detail__neighbour-label,
.creation-detail__neighbour.is-disabled .creation-detail__neighbour-value {
  color: rgba(216, 201, 188, 0.55);
}

@media (min-width: 48em) {
  .creation-detail {
    margin-bottom: -5rem;
  }

  .creation-detail__stage {
    display: block;
    // Board ratio (768/960), capped so the neighbour strip stays in view
    // on shorter tablet viewports.
    height: min(calc(100vw * 960 / 768), calc(100svh - 64px));
  }

  .creation-detail__panel {
    position: absolute;
    right: 0;
    bottom: 84px;
    left: 0;
    z-index: 1;
    min-height: 340px;
    padding: 12px 56px 20px;
    background: rgba(36, 21, 9, 0.55);
  }

  .creation-detail__neighbours {
    align-items: center;
    justify-content: space-between;
    height: 64px;
    padding: 10px 40px;
    border-top: 2px solid rgba(192, 122, 91, 0.7);
  }

  .creation-detail__neighbour {
    flex: none;
    gap: 4px;
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    text-align: left;

    &:hover {
      background: transparent;
    }
  }

  .creation-detail__neighbour--next {
    align-items: flex-end;
    text-align: right;
  }

  .creation-detail__neighbour-arrow {
    display: none;
  }

  .creation-detail__neighbour-label {
    letter-spacing: 2px;
    color: $color-cream;
  }

  .creation-detail__neighbour-value {
    font-size: 0.75rem;
  }

  .creation-detail__neighbour.is-disabled {
    border-color: transparent;
    background: transparent;

    &:hover {
      background: transparent;
    }
  }

  .creation-detail__neighbour.is-disabled .creation-detail__neighbour-label {
    color: $color-cream;
  }

  .creation-detail__neighbour.is-disabled .creation-detail__neighbour-value {
    color: $color-detailed-on-dark;
  }

  a.creation-detail__neighbour:hover .creation-detail__neighbour-value {
    color: $color-terracotta;
  }
}

@media (min-width: 64em) {
  .creation-detail__stage {
    // Board ratio (1440/852), capped at 852px and by viewport height so
    // stage + neighbour strip always fit the initial viewport.
    height: min(calc(100vw * 852 / 1440), 852px, calc(100svh - 48px));
  }

  .creation-detail__panel {
    right: auto;
    bottom: 48px;
    left: 48px;
    width: 604px;
    min-height: 336px;
    padding: 18px 32px 16px;
  }

  .creation-detail__neighbours {
    height: 48px;
    padding: 6px 64px;
  }
}
</style>
