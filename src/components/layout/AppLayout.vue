<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import CreationDetailHeader from '@/components/layout/CreationDetailHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import { getProductBySlug } from '@/data/products'

const route = useRoute()

const isProductDetail = computed(() => {
  if (route?.name !== 'product-detail') return false
  const slug = route.params.slug
  const value = Array.isArray(slug) ? slug[0] : slug
  return value ? getProductBySlug(value) !== undefined : false
})

const isNotFound = computed(
  () =>
    route?.name === 'not-found' ||
    route?.meta?.isNotFound === true ||
    (route?.name === 'product-detail' && !isProductDetail.value),
)
</script>

<template>
  <div class="app-layout" :class="{ 'app-layout--not-found': isNotFound }">
    <a class="app-layout__skip-link" href="#main-content">Skip to content</a>
    <CreationDetailHeader v-if="isProductDetail" />
    <SiteHeader v-else :theme="isNotFound ? 'dark' : 'light'" />
    <main id="main-content" class="app-layout__main" tabindex="-1">
      <slot />
    </main>
    <SiteFooter v-if="!isNotFound" />
  </div>
</template>

<style scoped lang="scss">
@use '../../assets/scss/mixins' as mixins;
@use '../../assets/scss/variables' as *;

.app-layout {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  font-family: $font-family-sans;
}

.app-layout--not-found {
  background: $color-deep-cocoa;
}

.app-layout__skip-link {
  position: absolute;
  top: 0;
  left: 0.5rem;
  z-index: 100;
  padding: 0.75rem 1rem;
  background: $color-ivory;
  color: $color-espresso;
  font-weight: 700;
  text-decoration: none;
  transform: translateY(-150%);

  @include mixins.focus-ring($color-espresso);

  &:focus {
    transform: translateY(0);
  }
}

.app-layout__main {
  flex: 1;
  width: 100%;
  max-width: 75rem;
  margin-inline: auto;
  padding: 0 clamp(1rem, 5vw, 3rem) 4rem;
}

@media (min-width: 48em) {
  .app-layout__main {
    padding-bottom: 5rem;
  }
}
</style>
