<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

import { markImageLoaded, revealLoadedImages } from '@/composables/useBlurUp'
import type { Product } from '@/data/products'

type CreationGalleryItemVariant = 'feature' | 'card' | 'split' | 'framed' | 'fullwidth'

const props = defineProps<{
  product: Product
  number: string
  variant: CreationGalleryItemVariant
}>()

// Gallery pair descriptor (e.g. "DARK CHOCOLATE / RASPBERRY") is the
// flavour's first two tasting notes, uppercased — derived from product data.
const flavourPair = computed(() => {
  const [first = '', second = ''] = props.product.tastingNotes
  return `${first} / ${second}`.toUpperCase()
})

const ctaLabel = computed(() => `Discover the creation — ${props.product.name}`)

const itemRef = ref<HTMLElement | null>(null)

onMounted(() => {
  revealLoadedImages(itemRef.value)
})
</script>

<template>
  <article ref="itemRef" class="creation-gallery-item" :class="`creation-gallery-item--${variant}`">
    <div class="creation-gallery-item__media-frame">
      <div
        class="creation-gallery-item__media"
        :style="{ backgroundImage: `url(${product.images.main.thumb})` }"
      >
        <img
          v-if="variant === 'fullwidth'"
          class="creation-gallery-item__image"
          :src="product.images.main.src"
          :srcset="`${product.images.main.src} 1440w, ${product.images.main.src2k} 2880w`"
          sizes="(min-width: 64em) 1248px, (min-width: 48em) calc(100vw - 96px), calc(100vw - 48px)"
          :alt="product.images.main.alt"
          loading="lazy"
          @load="markImageLoaded"
        />
        <img
          v-else
          class="creation-gallery-item__image"
          :src="product.images.main.src"
          :alt="product.images.main.alt"
          loading="lazy"
          @load="markImageLoaded"
        />
      </div>
    </div>
    <div class="creation-gallery-item__text">
      <p class="creation-gallery-item__number">{{ number }}</p>
      <h2 class="creation-gallery-item__name">{{ product.name }}</h2>
      <p class="creation-gallery-item__pair">{{ flavourPair }}</p>
      <p class="creation-gallery-item__description">{{ product.descriptor }}</p>
      <RouterLink
        class="creation-gallery-item__cta"
        :to="`/creations/${product.slug}`"
        :aria-label="ctaLabel"
        >Discover the creation</RouterLink
      >
    </div>
  </article>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

.creation-gallery-item {
  display: flex;
  flex-direction: column;
}

.creation-gallery-item__media {
  overflow: hidden;
  border: 1px solid $color-rose-field-stroke;
  background: $color-rose-image;
  background-size: cover;
  background-position: center;
}

.creation-gallery-item__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.creation-gallery-item__image.is-loaded {
  opacity: 1;
}

.creation-gallery-item--feature .creation-gallery-item__media {
  aspect-ratio: 327 / 237;
}

.creation-gallery-item--card {
  padding: 15px 15px 12px;
  border: 1px solid $color-ivory-field-stroke;
  background: $color-ivory;
}

.creation-gallery-item--card .creation-gallery-item__media {
  aspect-ratio: 295 / 143;
}

.creation-gallery-item--split .creation-gallery-item__media {
  aspect-ratio: 327 / 145;
}

.creation-gallery-item--framed .creation-gallery-item__media {
  aspect-ratio: 327 / 204;
}

.creation-gallery-item--fullwidth .creation-gallery-item__media {
  aspect-ratio: 327 / 126;
}

.creation-gallery-item__text {
  margin-top: 30px;
}

.creation-gallery-item--card .creation-gallery-item__text {
  margin-top: 12px;
}

.creation-gallery-item--split .creation-gallery-item__text {
  order: -1;
  margin-top: 0;
}

.creation-gallery-item--split .creation-gallery-item__media {
  margin-top: 60px;
}

.creation-gallery-item__number {
  font-family: $font-family-display;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.2;
  color: $color-muted-on-rose;
}

.creation-gallery-item__name {
  margin-top: 14px;
  font-family: $font-family-display;
  font-weight: 600;
  line-height: 1.2;
  color: $color-cocoa;
}

.creation-gallery-item--feature .creation-gallery-item__name,
.creation-gallery-item--fullwidth .creation-gallery-item__name {
  font-size: 1.5rem;
}

.creation-gallery-item--card .creation-gallery-item__name {
  font-size: 1.25rem;
}

.creation-gallery-item--split .creation-gallery-item__name,
.creation-gallery-item--framed .creation-gallery-item__name {
  font-size: 1.375rem;
}

// Darkened from boarded terracotta for AA contrast (axe TEST-06):
// muted-on-rose passes on both rose and ivory grounds, terracotta does not.
.creation-gallery-item__pair {
  margin-top: 13px;
  font-size: 0.6875rem;
  font-weight: 500;
  line-height: 1.2;
  color: $color-muted-on-rose;
}

.creation-gallery-item--card .creation-gallery-item__pair {
  margin-top: 14px;
}

.creation-gallery-item--split .creation-gallery-item__pair,
.creation-gallery-item--framed .creation-gallery-item__pair {
  margin-top: 16px;
}

.creation-gallery-item__description {
  margin-top: 17px;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: $color-muted-on-rose;
}

.creation-gallery-item--feature .creation-gallery-item__description {
  color: $color-cocoa;
}

.creation-gallery-item__cta {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 240px;
  max-width: 100%;
  height: 44px;
  margin-top: 12px;
  background: $color-dark-terracotta;
  color: $color-cream;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;

  @include mixins.focus-ring($color-espresso);

  &:hover {
    background: $color-espresso;
  }

  &:active {
    background: $color-deep-cocoa;
  }
}

.creation-gallery-item--feature .creation-gallery-item__cta,
.creation-gallery-item--fullwidth .creation-gallery-item__cta {
  font-size: 0.8125rem;
}

.creation-gallery-item--card .creation-gallery-item__cta {
  margin-top: 13px;
}

@media (min-width: 48em) {
  .creation-gallery-item--feature .creation-gallery-item__media {
    aspect-ratio: 672 / 487;
  }

  .creation-gallery-item--card .creation-gallery-item__media {
    aspect-ratio: 640 / 311;
  }

  .creation-gallery-item--split .creation-gallery-item__media {
    aspect-ratio: 672 / 299;
  }

  .creation-gallery-item--framed .creation-gallery-item__media {
    aspect-ratio: 672 / 420;
  }

  .creation-gallery-item--fullwidth .creation-gallery-item__media {
    aspect-ratio: 672 / 258;
  }

  .creation-gallery-item__number {
    font-size: 0.8125rem;
  }

  .creation-gallery-item--feature .creation-gallery-item__name {
    font-size: 1.75rem;
  }

  .creation-gallery-item--card .creation-gallery-item__name {
    font-size: 1.375rem;
  }

  .creation-gallery-item--split .creation-gallery-item__name,
  .creation-gallery-item--framed .creation-gallery-item__name,
  .creation-gallery-item--fullwidth .creation-gallery-item__name {
    font-size: 1.625rem;
  }

  .creation-gallery-item__name {
    margin-top: 12px;
  }

  .creation-gallery-item__pair {
    margin-top: 13px;
    font-size: 0.75rem;
  }

  .creation-gallery-item--feature .creation-gallery-item__pair {
    margin-top: 10px;
  }

  .creation-gallery-item--card .creation-gallery-item__pair {
    margin-top: 14px;
  }

  .creation-gallery-item--split .creation-gallery-item__pair,
  .creation-gallery-item--framed .creation-gallery-item__pair,
  .creation-gallery-item--fullwidth .creation-gallery-item__pair {
    margin-top: 10px;
  }

  .creation-gallery-item__description {
    margin-top: 14px;
    font-size: 0.875rem;
  }

  .creation-gallery-item__cta {
    height: 40px;
    margin-top: 31px;
  }

  .creation-gallery-item--card .creation-gallery-item__cta {
    margin-top: 35px;
  }

  .creation-gallery-item--card {
    padding-bottom: 19px;
  }

  .creation-gallery-item--feature .creation-gallery-item__cta,
  .creation-gallery-item--fullwidth .creation-gallery-item__cta {
    width: 260px;
    height: 48px;
    font-size: 0.875rem;
  }
}

@media (min-width: 64em) {
  .creation-gallery-item--feature {
    display: grid;
    grid-template-columns: 720fr 476fr;
    align-items: start;
    gap: 44px;
    max-width: 1240px;
  }

  .creation-gallery-item--feature .creation-gallery-item__media {
    aspect-ratio: 720 / 520;
  }

  .creation-gallery-item--feature .creation-gallery-item__text {
    margin-top: 16px;
  }

  .creation-gallery-item--feature .creation-gallery-item__number {
    font-size: 0.875rem;
  }

  .creation-gallery-item--feature .creation-gallery-item__name {
    margin-top: 18px;
    font-size: 1.875rem;
  }

  .creation-gallery-item--feature .creation-gallery-item__pair {
    margin-top: 12px;
    font-size: 0.8125rem;
  }

  .creation-gallery-item--feature .creation-gallery-item__description {
    margin-top: 20px;
    font-size: 0.9375rem;
  }

  .creation-gallery-item--feature .creation-gallery-item__cta {
    margin-top: 57px;
  }

  .creation-gallery-item--card {
    padding-bottom: 15px;
  }

  .creation-gallery-item--card .creation-gallery-item__media {
    aspect-ratio: 432 / 210;
  }

  .creation-gallery-item--card .creation-gallery-item__text {
    margin-top: 6px;
  }

  .creation-gallery-item--card .creation-gallery-item__name {
    margin-top: 12px;
    font-size: 1.5rem;
  }

  .creation-gallery-item--card .creation-gallery-item__pair {
    margin-top: 10px;
  }

  .creation-gallery-item--card .creation-gallery-item__description {
    font-size: 0.8125rem;
  }

  .creation-gallery-item--card .creation-gallery-item__cta {
    margin-top: 19px;
  }

  .creation-gallery-item--split {
    display: grid;
    grid-template-columns: 476fr 720fr;
    align-items: start;
    gap: 52px;
  }

  .creation-gallery-item--split .creation-gallery-item__media {
    aspect-ratio: 720 / 320;
    margin-top: 0;
  }

  .creation-gallery-item--split .creation-gallery-item__name {
    margin-top: 12px;
    font-size: 1.75rem;
  }

  .creation-gallery-item--split .creation-gallery-item__pair {
    margin-top: 6px;
  }

  .creation-gallery-item--split .creation-gallery-item__cta {
    margin-top: 39px;
  }

  .creation-gallery-item--framed {
    display: grid;
    grid-template-columns: 480fr 500fr;
    align-items: start;
    gap: 44px;
    max-width: 1024px;
  }

  .creation-gallery-item--framed .creation-gallery-item__media-frame {
    padding: 15px 15px 83px;
    border: 1px solid $color-ivory-field-stroke;
    background: $color-ivory;
  }

  .creation-gallery-item--framed .creation-gallery-item__media {
    aspect-ratio: 448 / 280;
  }

  .creation-gallery-item--framed .creation-gallery-item__text {
    margin-top: 16px;
  }

  .creation-gallery-item--framed .creation-gallery-item__name {
    margin-top: 14px;
    font-size: 1.625rem;
  }

  .creation-gallery-item--framed .creation-gallery-item__pair {
    margin-top: 11px;
  }

  .creation-gallery-item--framed .creation-gallery-item__description {
    margin-top: 14px;
    font-size: 0.875rem;
  }

  .creation-gallery-item--framed .creation-gallery-item__cta {
    margin-top: 38px;
  }

  .creation-gallery-item--fullwidth .creation-gallery-item__media {
    aspect-ratio: 1248 / 480;
  }

  .creation-gallery-item--fullwidth .creation-gallery-item__name {
    margin-top: 12px;
    font-size: 1.75rem;
  }

  .creation-gallery-item--fullwidth .creation-gallery-item__pair {
    margin-top: 10px;
  }

  .creation-gallery-item--fullwidth .creation-gallery-item__cta {
    margin-top: 39px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .creation-gallery-item__image {
    transition: none;
  }
}
</style>
