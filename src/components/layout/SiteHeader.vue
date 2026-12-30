<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import LogoLockup from '@/components/layout/LogoLockup.vue'
import MainNavigation from '@/components/navigation/MainNavigation.vue'
import MobileNav from '@/components/navigation/MobileNav.vue'

withDefaults(
  defineProps<{
    theme?: 'light' | 'dark'
  }>(),
  { theme: 'light' },
)

const route = useRoute()
const menuOpen = ref(false)
const headerRef = ref<HTMLElement | null>(null)
const toggleButtonRef = ref<HTMLButtonElement | null>(null)

function closeMenu(returnFocus = false) {
  menuOpen.value = false
  if (returnFocus) {
    toggleButtonRef.value?.focus()
  }
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function onPointerDown(event: PointerEvent) {
  if (!menuOpen.value) return
  const header = headerRef.value
  if (header && event.target instanceof Node && !header.contains(event.target)) {
    closeMenu()
  }
}

function onKeyDown(event: KeyboardEvent) {
  if (menuOpen.value && event.key === 'Escape') {
    closeMenu(true)
  }
}

let mediaQuery: MediaQueryList | null = null

function onMediaChange(event: MediaQueryListEvent) {
  if (event.matches) {
    closeMenu()
  }
}

watch(
  () => route?.fullPath,
  () => closeMenu(),
)

onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeyDown)
  if (typeof window.matchMedia === 'function') {
    mediaQuery = window.matchMedia('(min-width: 48em)')
    mediaQuery.addEventListener('change', onMediaChange)
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeyDown)
  mediaQuery?.removeEventListener('change', onMediaChange)
})
</script>

<template>
  <header ref="headerRef" class="site-header" :class="{ 'site-header--dark': theme === 'dark' }">
    <div class="site-header__inner">
      <RouterLink class="site-header__brand" to="/" aria-label="Cacao Atelier">
        <LogoLockup class="site-header__logo site-header__logo--lockup" />
        <LogoLockup variant="wordmark" class="site-header__logo site-header__logo--wordmark" />
      </RouterLink>
      <MainNavigation />
      <button
        ref="toggleButtonRef"
        class="site-header__toggle"
        type="button"
        :aria-expanded="menuOpen"
        :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'"
        aria-controls="mobile-navigation"
        @click="toggleMenu"
      >
        <span class="site-header__toggle-line" aria-hidden="true"></span>
        <span class="site-header__toggle-line" aria-hidden="true"></span>
        <span class="site-header__toggle-line" aria-hidden="true"></span>
      </button>
    </div>
    <MobileNav :open="menuOpen" @navigate="closeMenu()" />
  </header>
</template>

<style scoped lang="scss">
@use '../../assets/scss/mixins' as mixins;
@use '../../assets/scss/variables' as *;

.site-header {
  --header-focus: #{$color-espresso};
  --header-link-hover: #{$color-dark-terracotta};
  --header-panel-bg: #{$color-ivory};
  --header-panel-border: #{$color-ivory-field-stroke};

  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid $color-ivory-field-stroke;
  background: $color-ivory;
  color: $color-espresso;
}

.site-header--dark {
  --header-focus: #{$color-cream};
  --header-link-hover: #{$color-terracotta};
  --header-panel-bg: #{$color-deep-cocoa};
  --header-panel-border: transparent;

  position: static;
  border-bottom: none;
  background: $color-deep-cocoa;
  color: $color-cream;
}

.site-header__inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: $header-height-mobile;
  padding-inline: 1.5rem;
}

.site-header__brand {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: inherit;
  text-decoration: none;

  @include mixins.focus-ring(var(--header-focus));

  &:hover {
    text-decoration: underline;
  }
}

.site-header__logo--lockup {
  display: none;
  width: 190px;
}

.site-header__logo--wordmark {
  width: 92px;
}

.site-header__toggle {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;

  @include mixins.focus-ring(var(--header-focus));
}

.site-header__toggle-line {
  display: block;
  width: 24px;
  height: 2px;
  background: currentColor;
}

@media (min-width: 48em) {
  .site-header__inner {
    height: $header-height-tablet;
    padding-inline: 3rem;
  }

  .site-header__logo--lockup {
    display: block;
  }

  .site-header__logo--wordmark {
    display: none;
  }

  .site-header__toggle {
    display: none;
  }
}

@media (min-width: 64em) {
  .site-header__inner {
    height: $header-height-desktop;
    padding-inline: 6rem;
  }

  .site-header__logo--lockup {
    width: 242px;
  }
}
</style>
