<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'lockup' | 'wordmark'
  }>(),
  { variant: 'lockup' },
)
</script>

<template>
  <svg
    v-if="variant === 'lockup'"
    class="logo-lockup"
    viewBox="96 12 242 64"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M103.81 21.33 C112.8 33.08 115.56 47.6 103.81 71.79 C92.06 47.6 94.82 33.08 103.81 21.33"
      fill="none"
      stroke="currentColor"
      stroke-width="1.152"
    />
    <path
      d="M103.81 24.1 C105.88 38.61 105.88 54.51 103.81 69.02"
      fill="none"
      stroke="currentColor"
      stroke-width="0.634"
    />
    <path
      d="M98.63 28.24 C94.82 41.38 95.52 55.2 99.66 65.57"
      fill="none"
      stroke="currentColor"
      stroke-width="0.634"
    />
    <path
      d="M108.99 28.24 C112.8 41.38 112.1 55.2 107.96 65.57"
      fill="none"
      stroke="currentColor"
      stroke-width="0.634"
    />
    <ellipse cx="103.81" cy="37.92" rx="1.09" ry="2.05" fill="currentColor" />
    <ellipse cx="103.81" cy="46.56" rx="1.09" ry="2.05" fill="currentColor" />
    <ellipse cx="103.81" cy="55.2" rx="1.09" ry="2.05" fill="currentColor" />
    <rect class="logo-lockup__divider" x="150.85" y="17.12" width="0.64" height="58.88" />
    <text class="logo-lockup__cacao" x="245.25" y="36" text-anchor="middle">CACAO</text>
    <text class="logo-lockup__atelier" x="245.25" y="66.7" text-anchor="middle">ATELIER</text>
  </svg>
  <svg v-else class="logo-lockup" viewBox="20 7 92 42" aria-hidden="true" focusable="false">
    <text class="logo-lockup__wordmark-cacao" x="66" y="26" text-anchor="middle">CACAO</text>
    <text class="logo-lockup__wordmark-atelier" x="66" y="46.5" text-anchor="middle">ATELIER</text>
  </svg>
</template>

<style scoped lang="scss">
.logo-lockup {
  display: block;
  width: 100%;
  height: auto;
}

.logo-lockup__divider {
  fill: #9a7a5e;
}

.logo-lockup__cacao {
  fill: currentColor;
  font-family: 'Cormorant Garamond', 'Times New Roman', serif;
  font-size: 29.4px;
  font-weight: 600;
}

.logo-lockup__atelier {
  fill: currentColor;
  font-family: 'Cormorant SC', 'Cormorant Garamond', serif;
  font-size: 13px;
  font-weight: 500;
}

.logo-lockup__wordmark-cacao {
  fill: currentColor;
  font-family: 'Cormorant Garamond', 'Times New Roman', serif;
  font-size: 24px;
  font-weight: 600;
}

.logo-lockup__wordmark-atelier {
  fill: currentColor;
  font-family: 'Cormorant SC', 'Cormorant Garamond', serif;
  font-size: 13px;
  font-weight: 500;
}
</style>
