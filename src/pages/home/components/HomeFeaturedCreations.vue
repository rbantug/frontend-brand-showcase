<script setup lang="ts"></script>

<template>
  <section class="home-featured-creations" aria-label="Featured creations">
    <p class="home-featured-creations__placeholder">Featured creations</p>
  </section>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/variables' as *;

.home-featured-creations {
  padding-block: $space-48;
}

.home-featured-creations__placeholder {
  font-family: $font-family-sans;
}
</style>
