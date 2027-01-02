<script setup lang="ts">
import HomeClosingCta from '@/pages/home/components/HomeClosingCta.vue'
import HomeCraft from '@/pages/home/components/HomeCraft.vue'
import HomeFeaturedCreations from '@/pages/home/components/HomeFeaturedCreations.vue'
import HomeHero from '@/pages/home/components/HomeHero.vue'
import HomePhilosophy from '@/pages/home/components/HomePhilosophy.vue'
import { usePageMetadata } from '@/composables/usePageMetadata'

usePageMetadata({
  title: 'Home',
  description: 'Experimental chocolate bonbons and unexpected flavor pairings from Cacao Atelier.',
  path: '/',
})
</script>

<template>
  <HomeHero />
  <HomePhilosophy />
  <HomeFeaturedCreations />
  <HomeCraft />
  <HomeClosingCta />
</template>
