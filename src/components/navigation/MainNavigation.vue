<script setup lang="ts">
import { navigationItems } from '@/components/navigation/navigationItems'

const primaryItems = navigationItems.filter((item) => item.section === 'primary')
</script>

<template>
  <nav class="main-navigation" aria-label="Main navigation">
    <ul class="main-navigation__list">
      <li v-for="item in primaryItems" :key="item.to" class="main-navigation__item">
        <RouterLink class="main-navigation__link" :to="item.to">
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped lang="scss">
@use '../../assets/scss/mixins' as mixins;

.main-navigation {
  display: none;
  min-width: 0;
}

.main-navigation__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 1.5rem;
  list-style: none;
}

.main-navigation__link {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  min-height: 1.5rem;
  padding: 0.125rem 0.5rem;
  color: inherit;
  font-weight: 500;
  text-decoration: none;

  @include mixins.focus-ring(var(--header-focus, #3b2417));

  &:hover {
    color: var(--header-link-hover, #9e5a38);
    text-decoration: underline;
  }
}

@media (min-width: 48em) {
  .main-navigation {
    display: block;
  }

  .main-navigation__link {
    font-size: 1rem;
  }
}

@media (min-width: 64em) {
  .main-navigation__list {
    gap: 0.25rem 2rem;
  }

  .main-navigation__link {
    font-size: 1.125rem;
  }
}
</style>
