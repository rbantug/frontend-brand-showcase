<script setup lang="ts"></script>

<template>
  <section class="home-craft" aria-label="Craft">
    <p class="home-craft__placeholder">Craft</p>
  </section>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/variables' as *;

.home-craft {
  padding-block: $space-48;
}

.home-craft__placeholder {
  font-family: $font-family-sans;
}
</style>
