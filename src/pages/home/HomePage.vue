<script setup lang="ts">
import { usePageMetadata } from '@/composables/usePageMetadata'

usePageMetadata({
  title: 'Home',
  description: 'Experimental chocolate bonbons and unexpected flavor pairings from Cacao Atelier.',
  path: '/',
})
</script>

<template>
  <div>Homepage</div>
</template>

<style scoped lang="scss">
.example-card {
  &__title {
    position: block;
  }

  &--featured {
    position: block;
  }
}
</style>
