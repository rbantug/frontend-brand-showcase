<script setup lang="ts">
import LogoSeal from '@/components/layout/LogoSeal.vue'
import { navigationItems } from '@/components/navigation/navigationItems'

const secondaryItems = navigationItems.filter((item) => item.section === 'secondary')
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <LogoSeal class="site-footer__seal" />
      <p class="site-footer__motto">The unexpected is worth tasting.</p>
      <nav class="site-footer__nav" aria-label="Footer navigation">
        <ul class="site-footer__list">
          <li v-for="item in secondaryItems" :key="item.to" class="site-footer__item">
            <RouterLink class="site-footer__link" :to="item.to">
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
      <div class="site-footer__rule" aria-hidden="true"></div>
      <p class="site-footer__smallprint">© 2026 Cacao Atelier — fictional portfolio concept</p>
    </div>
  </footer>
</template>

<style scoped lang="scss">
@use '../../assets/scss/mixins' as mixins;
@use '../../assets/scss/variables' as *;

.site-footer {
  background: $color-cocoa;
  color: $color-cream;
}

.site-footer__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.875rem 1.5rem 2.875rem;
  text-align: center;
}

.site-footer__seal {
  width: 78px;
  color: $color-cream;
}

.site-footer__motto {
  margin-top: 0.75rem;
  color: $color-supporting-on-dark;
  font-size: 0.8125rem;
  line-height: 1.5;
}

.site-footer__nav {
  margin-top: 1.625rem;
}

.site-footer__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  list-style: none;
}

.site-footer__link {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.125rem 1.25rem;
  color: $color-cream;
  font-size: 0.8125rem;
  font-weight: 500;
  text-decoration: none;

  @include mixins.focus-ring($color-cream);

  &:hover {
    color: $color-supporting-on-dark;
    text-decoration: underline;
  }
}

.site-footer__rule {
  width: 101px;
  height: 3px;
  margin-top: 2.0625rem;
  background: $color-terracotta;
}

.site-footer__smallprint {
  margin-top: 2.4375rem;
  color: $color-detailed-on-dark;
  font-size: 0.625rem;
  line-height: 1.6;
}

@media (min-width: 48em) {
  .site-footer__inner {
    padding: 0.75rem 3rem 2rem;
  }

  .site-footer__seal {
    width: 108px;
  }

  .site-footer__motto {
    margin-top: 0.3125rem;
    font-size: 0.875rem;
  }

  .site-footer__nav {
    margin-top: 1.125rem;
  }

  .site-footer__link {
    min-height: 1.5rem;
    font-size: 0.8125rem;
  }

  .site-footer__rule {
    width: 96px;
    margin-top: 0.375rem;
  }

  .site-footer__smallprint {
    margin-top: 1.3125rem;
    font-size: 0.6875rem;
  }
}

@media (min-width: 64em) {
  .site-footer__inner {
    padding: 1rem 6rem 2.125rem;
  }

  .site-footer__motto {
    margin-top: 0.625rem;
    font-size: 1rem;
  }

  .site-footer__nav {
    margin-top: 0.75rem;
  }

  .site-footer__link {
    min-height: 1.75rem;
    font-size: 0.875rem;
  }

  .site-footer__rule {
    width: 56px;
    margin-top: 0.75rem;
  }

  .site-footer__smallprint {
    margin-top: 1.1875rem;
    font-size: 0.75rem;
  }
}
</style>
