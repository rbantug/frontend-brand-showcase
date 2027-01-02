<script setup lang="ts">
import { inject, onMounted, ref } from 'vue'
import { headSymbol, useHead } from '@unhead/vue'

import { markImageLoaded, revealLoadedImages } from '@/composables/useBlurUp'
import heroImage1k from '@/assets/images/home/hero/hero-1k.avif'
import heroImage2k from '@/assets/images/home/hero/hero-2k.avif'
import heroThumb from '@/assets/images/home/hero/hero-1k-thumb.avif'

if (inject(headSymbol, null)) {
  useHead({
    link: [
      {
        rel: 'preload',
        as: 'image',
        fetchpriority: 'high',
        imagesrcset: `${heroImage1k} 1440w, ${heroImage2k} 2880w`,
        sizes: '100vw',
      },
    ],
  })
}

const heroRef = ref<HTMLElement | null>(null)

onMounted(() => {
  revealLoadedImages(heroRef.value)
})
</script>

<template>
  <section
    ref="heroRef"
    class="home-hero"
    aria-label="Hero"
    :style="{ backgroundImage: `url(${heroThumb})` }"
  >
    <img
      class="home-hero__image"
      :src="heroImage1k"
      :srcset="`${heroImage1k} 1440w, ${heroImage2k} 2880w`"
      sizes="100vw"
      alt="Dark chocolate spheres and a flowing chocolate ribbon on a pale surface, with scattered cocoa crumbs and a broken piece"
      width="1440"
      height="804"
      fetchpriority="high"
      @load="markImageLoaded"
    />
    <div class="home-hero__content">
      <h1 class="home-hero__headline">The unexpected is worth tasting</h1>
      <RouterLink class="home-hero__cta" to="/creations">Explore our creations</RouterLink>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

.home-hero {
  --hero-thumb-position: 88% 50%;

  position: relative;
  display: flex;
  min-height: 500px;
  margin-inline: calc(50% - 50vw);
  overflow: hidden;
  color: $color-espresso;
  background: $color-ivory;
  background-size: cover;
  background-position: var(--hero-thumb-position);
}

.home-hero__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 88% 50%;
  opacity: 0;
}

.home-hero__image.is-loaded {
  opacity: 1;
}

.home-hero__content {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 5rem 1.5rem 0;
}

.home-hero__headline {
  max-width: 327px;
  font-family: $font-family-display;
  font-size: 2.25rem;
  font-weight: 600;
  line-height: 1.08;
}

.home-hero__cta {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: center;
  width: 280px;
  max-width: 100%;
  height: 52px;
  margin-top: 7.5rem;
  border: 1px solid #ffffff;
  color: #ffffff;
  font-weight: 500;
  font-size: 1rem;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  transition: 200ms;

  @include mixins.focus-ring($color-espresso);

  &:hover {
    border-color: $color-espresso;
    background: $color-rose;
    color: $color-espresso;
  }

  &:active {
    border-color: $color-deep-cocoa;
    background: $color-espresso;
    color: $color-cream;
  }
}

@media (min-width: 48em) {
  .home-hero {
    --hero-thumb-position: 70% 50%;

    min-height: 480px;
  }

  .home-hero__image {
    object-position: 70% 50%;
  }

  .home-hero__content {
    padding: 7.5rem 3rem 0;
  }

  .home-hero__headline {
    max-width: 600px;
    font-size: 3.75rem;
  }

  .home-hero__cta {
    align-self: flex-start;
    height: 56px;
    margin-top: 6.875rem;
    border-color: $color-espresso;
    color: $color-espresso;
  }
}

@media (min-width: 64em) {
  .home-hero {
    --hero-thumb-position: 60% 50%;

    min-height: min(900px, 100svh);
  }

  .home-hero__image {
    object-position: 60% 50%;
  }

  .home-hero__content {
    padding: 16.25rem 6rem 0;
  }

  .home-hero__headline {
    max-width: 800px;
    font-size: 5.5rem;
  }

  .home-hero__cta {
    width: 300px;
    height: 64px;
    margin-top: 10.625rem;
    font-size: 1.125rem;
  }
}
</style>
