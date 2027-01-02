<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { markImageLoaded, revealLoadedImages } from '@/composables/useBlurUp'
import { getProductBySlug } from '@/data/products'
import type { Product } from '@/data/products'

const sectionRef = ref<HTMLElement | null>(null)

onMounted(() => {
  revealLoadedImages(sectionRef.value)
})

const dominantProduct = getProductBySlug('raspberry-noir')
const supportingProducts = [
  getProductBySlug('pistachio-rose'),
  getProductBySlug('passionfruit-caramel'),
].filter((product): product is Product => product !== undefined)
</script>

<template>
  <section ref="sectionRef" class="home-featured-creations" aria-label="Featured creations">
    <div class="home-featured-creations__inner">
      <h2 class="home-featured-creations__heading">Featured creations</h2>
      <div class="home-featured-creations__layout">
        <article
          v-if="dominantProduct"
          class="home-featured-creations__card home-featured-creations__card--dominant"
        >
          <RouterLink
            class="home-featured-creations__card-link"
            :to="`/creations/${dominantProduct.slug}`"
          >
            <div
              class="home-featured-creations__media"
              :style="{ backgroundImage: `url(${dominantProduct.images.main.thumb})` }"
            >
              <img
                class="home-featured-creations__image"
                :src="dominantProduct.images.main.src"
                :alt="dominantProduct.images.main.alt"
                loading="lazy"
                @load="markImageLoaded"
              />
            </div>
            <div class="home-featured-creations__rule" aria-hidden="true"></div>
            <h3 class="home-featured-creations__name">{{ dominantProduct.name }}</h3>
            <p class="home-featured-creations__descriptor">{{ dominantProduct.descriptor }}</p>
          </RouterLink>
        </article>
        <div class="home-featured-creations__supporting">
          <article
            v-for="product in supportingProducts"
            :key="product.slug"
            class="home-featured-creations__card home-featured-creations__card--supporting"
          >
            <RouterLink
              class="home-featured-creations__card-link"
              :to="`/creations/${product.slug}`"
            >
              <div
                class="home-featured-creations__media"
                :style="{ backgroundImage: `url(${product.images.main.thumb})` }"
              >
                <img
                  class="home-featured-creations__image"
                  :src="product.images.main.src"
                  :alt="product.images.main.alt"
                  loading="lazy"
                  @load="markImageLoaded"
                />
              </div>
              <div class="home-featured-creations__rule" aria-hidden="true"></div>
              <h3 class="home-featured-creations__name">{{ product.name }}</h3>
              <p class="home-featured-creations__descriptor">{{ product.descriptor }}</p>
            </RouterLink>
          </article>
        </div>
      </div>
      <RouterLink class="home-featured-creations__explore-link" to="/creations"
        >Explore all creations</RouterLink
      >
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

.home-featured-creations {
  position: relative;
  min-height: 1280px;
  margin-inline: calc(50% - 50vw);
  background: $color-ivory;
  color: $color-espresso;
}

.home-featured-creations__inner {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 24px 24px 0;
}

.home-featured-creations__heading {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.home-featured-creations__layout {
  display: flex;
  flex-direction: column;
}

.home-featured-creations__card-link {
  display: block;
  color: inherit;
  text-decoration: none;

  @include mixins.focus-ring($color-espresso);
}

.home-featured-creations__media {
  overflow: hidden;
  background: $color-ivory-image;
  background-size: cover;
  background-position: center;
}

.home-featured-creations__card--dominant .home-featured-creations__media {
  aspect-ratio: 327 / 250;
}

.home-featured-creations__card--supporting .home-featured-creations__media {
  aspect-ratio: 327 / 180;
}

.home-featured-creations__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.home-featured-creations__image.is-loaded {
  opacity: 1;
}

.home-featured-creations__rule {
  width: 56px;
  height: 3px;
  margin-top: 12px;
  background: $color-terracotta;
}

.home-featured-creations__card--supporting .home-featured-creations__rule {
  width: 40px;
}

.home-featured-creations__name {
  margin-top: 9px;
  font-family: $font-family-display;
  font-weight: 600;
  line-height: 1.2;
}

.home-featured-creations__card--dominant .home-featured-creations__name {
  font-size: 1.5rem;
}

.home-featured-creations__card--supporting .home-featured-creations__name {
  font-size: 1.25rem;
}

.home-featured-creations__descriptor {
  color: $color-muted-on-light;
  font-size: 0.875rem;
  line-height: 1.5;
}

.home-featured-creations__card--dominant .home-featured-creations__descriptor {
  margin-top: 7px;
}

.home-featured-creations__card--supporting .home-featured-creations__descriptor {
  margin-top: 8px;
  font-size: 0.8125rem;
}

.home-featured-creations__supporting {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 14px;
}

.home-featured-creations__explore-link {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: 41px;
  padding-block: 4px;
  color: $color-espresso;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.2;
  text-decoration: underline;

  @include mixins.focus-ring($color-espresso);

  &:hover {
    color: $color-dark-terracotta;
  }
}

@media (min-width: 48em) {
  .home-featured-creations {
    min-height: 1080px;
  }

  .home-featured-creations__inner {
    padding: 48px 48px 0;
  }

  .home-featured-creations__card--dominant {
    width: 89.2857%;
  }

  .home-featured-creations__card--dominant .home-featured-creations__media {
    aspect-ratio: 600 / 380;
  }

  .home-featured-creations__card--dominant .home-featured-creations__name {
    font-size: 1.75rem;
  }

  .home-featured-creations__card--dominant .home-featured-creations__descriptor {
    margin-top: 10px;
    max-width: 560px;
    font-size: 0.875rem;
  }

  .home-featured-creations__supporting {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 56px;
    width: 91.6667%;
    margin-top: 44px;
  }

  .home-featured-creations__card--supporting .home-featured-creations__media {
    aspect-ratio: 280 / 160;
  }

  .home-featured-creations__card--supporting .home-featured-creations__rule {
    margin-top: 8px;
  }

  .home-featured-creations__card--supporting .home-featured-creations__name {
    margin-top: 7px;
  }

  .home-featured-creations__card--supporting .home-featured-creations__descriptor {
    margin-top: 12px;
    font-size: 0.75rem;
  }

  .home-featured-creations__explore-link {
    min-height: 0;
    margin-top: 166px;
    font-size: 1rem;
  }
}

@media (min-width: 64em) {
  .home-featured-creations {
    min-height: 900px;
  }

  .home-featured-creations__inner {
    padding: 120px 96px 0;
  }

  .home-featured-creations__layout {
    display: grid;
    grid-template-columns: 720fr 464fr;
    align-items: start;
    gap: 64px;
  }

  .home-featured-creations__card--dominant {
    width: auto;
  }

  .home-featured-creations__card--dominant .home-featured-creations__media {
    aspect-ratio: 720 / 520;
  }

  .home-featured-creations__rule {
    margin-top: 16px;
  }

  .home-featured-creations__card--dominant .home-featured-creations__name {
    font-size: 2rem;
  }

  .home-featured-creations__card--dominant .home-featured-creations__descriptor {
    margin-top: 12px;
    max-width: 680px;
    font-size: 1rem;
  }

  .home-featured-creations__supporting {
    display: flex;
    flex-direction: column;
    gap: 44px;
    width: auto;
    margin-top: 0;
  }

  .home-featured-creations__card--supporting .home-featured-creations__media {
    aspect-ratio: 464 / 210;
    border: 1px solid $color-ivory-field-stroke;
  }

  .home-featured-creations__card--supporting .home-featured-creations__rule {
    margin-top: 12px;
  }

  .home-featured-creations__card--supporting .home-featured-creations__name {
    margin-top: 9px;
    font-size: 1.375rem;
    line-height: 1.25;
  }

  .home-featured-creations__card--supporting .home-featured-creations__descriptor {
    margin-top: 12px;
    max-width: 452px;
    font-size: 0.875rem;
  }

  .home-featured-creations__explore-link {
    margin-top: 74px;
    font-size: 1.125rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-featured-creations__image {
    transition: none;
  }
}
</style>
