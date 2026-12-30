<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { markImageLoaded, revealLoadedImages } from '@/composables/useBlurUp'
import craftImage from '@/assets/images/home/craft/craft-img-1.avif'
import craftThumb from '@/assets/images/home/craft/craft-img-1-thumb.avif'

const craftRef = ref<HTMLElement | null>(null)

onMounted(() => {
  revealLoadedImages(craftRef.value)
})
</script>

<template>
  <section ref="craftRef" class="home-craft" aria-label="Craft">
    <div class="home-craft__inner">
      <div class="home-craft__text">
        <div class="home-craft__rule" aria-hidden="true"></div>
        <h2 class="home-craft__headline">Crafted with Passion. Refined with Purpose.</h2>
        <p class="home-craft__body">
          Our chocolatiers are passionate about all things cacao, bringing curiosity, care, and
          dedication to every creation. From selecting the finest ingredients to the final finishing
          touches, every step is thoughtfully and meticulously carried out to ensure each chocolate
          is crafted to perfection.
        </p>
      </div>
      <div class="home-craft__media" :style="{ backgroundImage: `url(${craftThumb})` }">
        <img
          class="home-craft__image"
          :src="craftImage"
          alt="A chocolatier in a white uniform, cap, mask and black gloves sorting cacao beans spread on a tray, a bowl of beans beside them"
          width="1440"
          height="1284"
          loading="lazy"
          @load="markImageLoaded"
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/variables' as *;

.home-craft {
  min-height: 760px;
  margin-inline: calc(50% - 50vw);
  background: $color-rose;
  color: $color-cocoa;
}

.home-craft__inner {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 24px 24px 0;
}

.home-craft__media {
  order: -1;
  aspect-ratio: 327 / 280;
  overflow: hidden;
  background: $color-rose-image;
  background-size: cover;
  background-position: center;
}

.home-craft__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.home-craft__image.is-loaded {
  opacity: 1;
}

.home-craft__rule {
  width: 56px;
  height: 3px;
  margin-top: 12px;
  background: $color-terracotta;
}

.home-craft__headline {
  margin-top: 9px;
  font-family: $font-family-display;
  font-size: 1.75rem;
  font-weight: 500;
  line-height: 1.15;
}

.home-craft__body {
  margin-top: 18px;
  color: $color-muted-on-rose;
  font-size: 1rem;
  line-height: 1.55;
}

@media (min-width: 48em) {
  .home-craft {
    min-height: 720px;
  }

  .home-craft__inner {
    padding: 48px 48px 0;
  }

  .home-craft__media {
    width: 89.2857%;
    aspect-ratio: 600 / 340;
  }

  .home-craft__text {
    width: 89.2857%;
  }

  .home-craft__rule {
    margin-top: 16px;
  }

  .home-craft__headline {
    font-size: 2.5rem;
  }

  .home-craft__body {
    margin-top: 22px;
  }
}

@media (min-width: 64em) {
  .home-craft {
    min-height: 800px;
  }

  .home-craft__inner {
    display: grid;
    grid-template-columns: 560fr 584fr;
    align-items: start;
    gap: 104px;
    padding: 140px 96px 0;
  }

  .home-craft__text {
    width: auto;
    padding-top: 92px;
  }

  .home-craft__media {
    order: 0;
    width: auto;
    aspect-ratio: 584 / 520;
    border: 1px solid $color-rose-field-stroke;
  }

  .home-craft__rule {
    margin-top: 0;
  }

  .home-craft__headline {
    margin-top: 13px;
    font-size: 3.25rem;
  }

  .home-craft__body {
    margin-top: 50px;
    max-width: 520px;
    font-size: 1.125rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-craft__image {
    transition: none;
  }
}
</style>
