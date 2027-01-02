<script setup lang="ts">
import { navigationItems } from '@/components/navigation/navigationItems'

defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  navigate: []
}>()

const primaryItems = navigationItems.filter((item) => item.section === 'primary')
</script>

<template>
  <Transition name="mobile-nav">
    <nav v-if="open" id="mobile-navigation" class="mobile-nav" aria-label="Main navigation">
      <ul class="mobile-nav__list">
        <li v-for="item in primaryItems" :key="item.to" class="mobile-nav__item">
          <RouterLink class="mobile-nav__link" :to="item.to" @click="emit('navigate')">
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </Transition>
</template>

<style scoped lang="scss">
@use '../../assets/scss/mixins' as mixins;

.mobile-nav {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  z-index: -1;
  background: var(--header-panel-bg, #f5eee2);
  border-bottom: 1px solid var(--header-panel-border, transparent);
}

.mobile-nav-enter-active,
.mobile-nav-leave-active {
  transition:
    transform 300ms ease,
    opacity 300ms ease;
}

.mobile-nav-enter-from,
.mobile-nav-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .mobile-nav-enter-active,
  .mobile-nav-leave-active {
    transition: none;
  }
}

.mobile-nav__list {
  list-style: none;
  padding: 0.5rem 1.5rem 1.5rem;
}

.mobile-nav__link {
  transition: 200ms;
  display: flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.5rem 0;
  color: inherit;
  font-size: 1.125rem;
  font-weight: 500;
  text-decoration: none;

  @include mixins.focus-ring(var(--header-focus, #3b2417));

  &:hover {
    color: var(--header-link-hover, #9e5a38);
  }
}
</style>
