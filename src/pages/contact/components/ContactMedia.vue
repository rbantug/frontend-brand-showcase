<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { markImageLoaded, revealLoadedImages } from '@/composables/useBlurUp'
import contactImage from '@/assets/images/contact/cacao-atelier-box-hands-portrait-2.avif'
import contactThumb from '@/assets/images/contact/cacao-atelier-box-hands-portrait-2-thumb.avif'

const mediaRef = ref<HTMLElement | null>(null)

onMounted(() => {
  revealLoadedImages(mediaRef.value)
})
</script>

<template>
  <div class="contact-media">
    <div
      ref="mediaRef"
      class="contact-media__photo"
      :style="{ backgroundImage: `url(${contactThumb})` }"
    >
      <img
        class="contact-media__image"
        :src="contactImage"
        alt="A gloved hand placing a chocolate into an open box of six chocolates, with a flavour card beside it"
        width="1440"
        height="1560"
        loading="lazy"
        @load="markImageLoaded"
      />
    </div>
    <div class="contact-media__email">
      <p class="contact-media__email-heading">Prefer email?</p>
      <a class="contact-media__email-link" href="mailto:hello@cacaoatelier.com">
        Write to us at hello@cacaoatelier.com →
      </a>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

.contact-media__photo {
  position: relative;
  aspect-ratio: 375 / 406;
  background-size: cover;
  background-position: center;
}

.contact-media__image {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.4s ease;

  &.is-loaded {
    opacity: 1;
  }
}

.contact-media__email {
  padding: 32px 16px 13px;
}

.contact-media__email-heading {
  margin: 0;
  color: $color-deep-cocoa;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.2;
}

.contact-media__email-link {
  // Boarded text position preserved while the mobile target reaches 44px
  // (negative top margin offsets the invisible padding).
  margin-top: -6px;
  padding-block: 13px;
  display: inline-block;
  color: $color-espresso;
  font-size: 0.9375rem;
  line-height: 1.2;
  text-decoration: underline;

  @include mixins.text-link-hover($color-dark-terracotta);
  @include mixins.focus-ring($color-espresso);
}

@media (min-width: 48em) {
  .contact-media__photo {
    aspect-ratio: 384 / 695;
  }

  .contact-media__email {
    padding: 16px 24px 44px;
  }

  .contact-media__email-link {
    margin-top: 4px;
    padding-block: 3px;
  }
}

@media (min-width: 64em) {
  .contact-media__photo {
    aspect-ratio: 720 / 780;
  }

  .contact-media__email {
    padding: 16px 48px 36px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-media__image {
    transition: none;
  }
}
</style>
