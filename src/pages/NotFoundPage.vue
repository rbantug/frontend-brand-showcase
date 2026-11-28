<script setup lang="ts">
import { usePageMetadata } from '@/composables/usePageMetadata'

usePageMetadata({
  title: 'Page Not Found',
  description: 'The page you were looking for could not be found.',
  // Unused: a noindex page emits no canonical or social tags.
  path: '/404',
  noIndex: true,
})
</script>

<template>
  <h1>Page not found</h1>
</template>
