<script setup lang="ts">
import AppLayout from '@/components/layout/AppLayout.vue'
import { useStructuredData } from '@/composables/useStructuredData'

useStructuredData({ organization: true })
</script>

<template>
  <AppLayout>
    <RouterView />
  </AppLayout>
</template>
