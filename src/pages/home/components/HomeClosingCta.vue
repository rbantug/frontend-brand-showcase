<script setup lang="ts"></script>

<template>
  <section class="home-closing-cta" aria-label="Closing call to action">
    <p class="home-closing-cta__placeholder">Closing call to action</p>
  </section>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/variables' as *;

.home-closing-cta {
  padding-block: $space-48;
}

.home-closing-cta__placeholder {
  font-family: $font-family-sans;
}
</style>
