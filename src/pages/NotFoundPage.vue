<script setup lang="ts">
import { usePageMetadata } from '@/composables/usePageMetadata'

usePageMetadata({
  title: 'Page Not Found',
  description: 'The page you were looking for could not be found.',
  // Unused: a noindex page emits no canonical or social tags.
  path: '/404',
  noIndex: true,
})
</script>

<template>
  <section class="not-found" aria-label="Page not found">
    <h1 class="not-found__sr-title">404 — Page Not Found</h1>
    <div class="not-found__copy">
      <div class="not-found__container">
        <div class="not-found__divider" aria-hidden="true"></div>
        <p class="not-found__eyebrow">A LITTLE DETOUR</p>
        <h2 class="not-found__heading">A missing piece in the collection.</h2>
        <p class="not-found__description">
          This page seems to be elsewhere. Let's take you back to something worth discovering.
        </p>
        <RouterLink class="not-found__link" to="/"
          >BACK TO HOME <span aria-hidden="true">→</span></RouterLink
        >
      </div>
    </div>
    <div class="not-found__artwork" aria-hidden="true">
      <div class="not-found__artwork-inner">
        <span class="not-found__numeral not-found__numeral--1">4</span>
        <span class="not-found__numeral not-found__numeral--2">0</span>
        <span class="not-found__numeral not-found__numeral--3">4</span>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../assets/scss/mixins' as mixins;
@use '../assets/scss/variables' as *;

.not-found {
  display: flex;
  flex-direction: column;
  min-height: calc(100svh - $header-height-mobile);
  margin-inline: calc(50% - 50vw);
  padding-bottom: 56px;
  background: $color-deep-cocoa;
  color: $color-cream;
}

.not-found__sr-title {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.not-found__copy {
  order: 2;
}

.not-found__container {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding-inline: 24px;
}

.not-found__artwork {
  order: -1;
  height: 330px;
  overflow: hidden;
}

.not-found__artwork-inner {
  position: relative;
  height: 100%;
  max-width: 327px;
  margin-inline: auto;
}

.not-found__numeral {
  position: absolute;
  font-family: $font-family-display;
  font-weight: 400;
  line-height: 1;
  color: $color-cream;
  animation: not-found-rise 0.6s ease-out both;
}

.not-found__numeral--1 {
  top: 31px;
  left: 0;
  font-size: 247px;
}

.not-found__numeral--2 {
  top: -37px;
  left: 97px;
  font-size: 279px;
  animation-delay: 0.09s;
}

.not-found__numeral--3 {
  top: -1px;
  left: 216px;
  font-size: 247px;
  animation-delay: 0.18s;
}

@keyframes not-found-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.not-found__divider {
  height: 3px;
  margin-top: 4px;
  background: $color-terracotta;
}

.not-found__eyebrow {
  max-width: 327px;
  margin-top: 44px;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.4;
  color: $color-rose;
}

.not-found__heading {
  max-width: 327px;
  margin-top: 18px;
  font-family: $font-family-display;
  font-size: 2rem;
  font-weight: 600;
  line-height: 1.2;
}

.not-found__description {
  max-width: 327px;
  margin-top: 17px;
  font-size: 1.125rem;
  line-height: 1.6;
  color: $color-supporting-on-dark;
}

.not-found__link {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: 24px;
  color: $color-cream;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: underline;

  @include mixins.focus-ring($color-cream);

  &:hover {
    color: $color-terracotta;
  }
}

@media (min-width: 48em) {
  .not-found {
    min-height: calc(100svh - $header-height-tablet);
    padding-bottom: 64px;
  }

  .not-found__container {
    padding-inline: 48px;
  }

  .not-found__artwork {
    height: 430px;
  }

  .not-found__artwork-inner {
    max-width: 672px;
  }

  .not-found__numeral--1 {
    top: 32px;
    left: 232px;
    font-size: 305px;
  }

  .not-found__numeral--2 {
    top: -57px;
    left: 352px;
    font-size: 345px;
  }

  .not-found__numeral--3 {
    top: -9px;
    left: 502px;
    font-size: 310px;
  }

  .not-found__eyebrow {
    max-width: 560px;
    margin-top: 41px;
  }

  .not-found__heading {
    max-width: 560px;
    font-size: 2.5rem;
    line-height: 1.15;
  }

  .not-found__description {
    max-width: 560px;
    margin-top: 16px;
  }
}

@media (min-width: 64em) {
  .not-found {
    min-height: calc(100svh - $header-height-desktop);
    padding-bottom: 82px;
  }

  .not-found__container {
    padding-inline: 96px;
  }

  .not-found__artwork {
    height: 404px;
  }

  .not-found__artwork-inner {
    max-width: 1248px;
  }

  .not-found__numeral--1 {
    top: -10px;
    left: 737px;
    font-size: 360px;
  }

  .not-found__numeral--2 {
    top: -117px;
    left: 882px;
    font-size: 405px;
  }

  .not-found__numeral--3 {
    top: -60px;
    left: 1062px;
    font-size: 365px;
  }

  .not-found__eyebrow,
  .not-found__heading,
  .not-found__description {
    max-width: 520px;
  }

  .not-found__description {
    margin-top: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .not-found__numeral {
    animation: none;
  }
}
</style>
