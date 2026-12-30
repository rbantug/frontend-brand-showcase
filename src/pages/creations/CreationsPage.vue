<script setup lang="ts">
import { getProductBySlug } from '@/data/products'
import { usePageMetadata } from '@/composables/usePageMetadata'
import CreationGalleryItem from '@/pages/creations/components/CreationGalleryItem.vue'

usePageMetadata({
  title: 'Creations',
  description: 'Explore the Cacao Atelier collection of six experimental chocolate creations.',
  path: '/creations',
})

const raspberryNoir = getProductBySlug('raspberry-noir')
const pistachioRose = getProductBySlug('pistachio-rose')
const passionfruitCaramel = getProductBySlug('passionfruit-caramel')
const matchaSesame = getProductBySlug('matcha-sesame')
const citrusEmber = getProductBySlug('citrus-ember')
const smokedTeaCaramel = getProductBySlug('smoked-tea-caramel')
</script>

<template>
  <div class="creations">
    <div class="creations__inner">
      <p class="creations__eyebrow">THE COLLECTION</p>
      <h1 class="creations__heading">A World of Unexpected Flavours.</h1>
      <p class="creations__supporting">
        An exploration of cacao, creativity and unexpected pairings. Each creation brings together
        distinctive ingredients and thoughtful craftsmanship to create something worth discovering.
      </p>
      <div class="creations__rule" aria-hidden="true"></div>
      <div class="creations__items">
        <CreationGalleryItem
          v-if="raspberryNoir"
          :product="raspberryNoir"
          number="01"
          variant="feature"
        />
        <div class="creations__card-row">
          <CreationGalleryItem
            v-if="pistachioRose"
            :product="pistachioRose"
            number="02"
            variant="card"
          />
          <CreationGalleryItem
            v-if="passionfruitCaramel"
            :product="passionfruitCaramel"
            number="03"
            variant="card"
          />
        </div>
        <CreationGalleryItem
          v-if="matchaSesame"
          :product="matchaSesame"
          number="04"
          variant="split"
        />
        <CreationGalleryItem
          v-if="citrusEmber"
          :product="citrusEmber"
          number="05"
          variant="framed"
        />
        <CreationGalleryItem
          v-if="smokedTeaCaramel"
          :product="smokedTeaCaramel"
          number="06"
          variant="fullwidth"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../../assets/scss/variables' as *;

.creations {
  margin-inline: calc(50% - 50vw);
  // Pull the footer directly against this page, cancelling the
  // padding-bottom AppLayout applies to <main> (4rem, 5rem from 48em).
  margin-bottom: -4rem;
  background: $color-rose;
  color: $color-cocoa;
}

.creations__inner {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 72px 24px 80px;
}

.creations__eyebrow {
  font-family: $font-family-display;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.2;
  color: $color-muted-on-rose;
}

.creations__heading {
  margin-top: 14px;
  font-family: $font-family-display;
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.2;
  color: $color-cocoa;
}

.creations__supporting {
  margin-top: 13px;
  font-size: 0.875rem;
  line-height: 1.5;
  color: $color-muted-on-rose;
}

.creations__rule {
  height: 1px;
  margin-top: 6px;
  background: $color-terracotta;
}

.creations__items {
  display: flex;
  flex-direction: column;
  gap: 60px;
  margin-top: 31px;
}

.creations__card-row {
  display: flex;
  flex-direction: column;
  gap: 60px;
}

@media (min-width: 48em) {
  .creations {
    margin-bottom: -5rem;
  }

  .creations__inner {
    padding: 64px 48px 80px;
  }

  .creations__heading {
    margin-top: 12px;
    font-size: 2rem;
  }

  .creations__supporting {
    margin-top: 8px;
  }

  .creations__rule {
    margin-top: 37px;
  }

  .creations__items {
    margin-top: 44px;
  }
}

@media (min-width: 64em) {
  .creations__inner {
    padding: 48px 96px 84px;
  }

  .creations__heading {
    max-width: 1000px;
    margin-top: 16px;
    font-size: 2.25rem;
  }

  .creations__supporting {
    max-width: 1000px;
    margin-top: 17px;
    font-size: 0.9375rem;
  }

  .creations__rule {
    margin-top: 25px;
  }

  .creations__items {
    gap: 64px;
    margin-top: 42px;
  }

  .creations__card-row {
    flex-direction: row;
    width: 78.846%;
    margin-left: 14.7436%;
    gap: 56px;
  }

  .creations__card-row .creation-gallery-item {
    flex: 1 1 0;
  }
}
</style>
