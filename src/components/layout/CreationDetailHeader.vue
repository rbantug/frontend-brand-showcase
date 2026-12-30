<script setup lang="ts">
import LogoLockup from '@/components/layout/LogoLockup.vue'
</script>

<template>
  <header class="creation-detail-header">
    <div class="creation-detail-header__inner">
      <RouterLink class="creation-detail-header__brand" to="/" aria-label="Cacao Atelier">
        <LogoLockup class="creation-detail-header__logo" />
      </RouterLink>
      <RouterLink class="creation-detail-header__back-link" to="/creations"
        >BACK TO CREATIONS</RouterLink
      >
    </div>
  </header>
</template>

<style scoped lang="scss">
@use '../../assets/scss/mixins' as mixins;
@use '../../assets/scss/variables' as *;

.creation-detail-header {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 60;
  background: rgba(36, 21, 9, 0.6);
  color: $color-cream;
}

.creation-detail-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding-inline: 16px;
}

.creation-detail-header__brand {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: inherit;
  text-decoration: none;

  @include mixins.focus-ring($color-cream);
}

.creation-detail-header__logo {
  width: 136px;
}

.creation-detail-header__back-link {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: $color-cream;
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 1px;
  line-height: 1.2;
  text-decoration: none;

  @include mixins.focus-ring($color-cream);

  &:hover {
    color: $color-terracotta;
  }
}

@media (min-width: 48em) {
  .creation-detail-header__inner {
    height: 88px;
    padding-inline: 40px;
  }

  .creation-detail-header__logo {
    width: 204px;
  }

  .creation-detail-header__back-link {
    min-height: 24px;
    font-size: 0.75rem;
    letter-spacing: 2px;
  }
}

@media (min-width: 64em) {
  .creation-detail-header__inner {
    padding-inline: 64px;
  }

  .creation-detail-header__logo {
    width: 242px;
  }
}
</style>
