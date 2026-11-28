<script setup lang="ts">
import { usePageMetadata } from '@/composables/usePageMetadata'

usePageMetadata({
  title: 'Page Not Found',
  description: 'The page you were looking for could not be found.',
})
</script>

<template>
  <h1>Page not found</h1>
</template>
