<script setup lang="ts">
import { computed } from 'vue'

import type { Product } from '@/data/products'

const props = defineProps<{
  product: Product
  position: string
}>()

const tastingNotes = computed(() => props.product.tastingNotes.join(' · '))

// Long flavour names drop to the 52px title size on desktop (boards 03/06)
// so the name stays on one line inside the panel.
const isLongName = computed(() => props.product.name.length > 16)
</script>

<template>
  <div class="creation-copy">
    <p class="creation-copy__label">THE COLLECTION · {{ position }}</p>
    <div class="creation-copy__rule" aria-hidden="true"></div>
    <h1 class="creation-copy__name" :class="{ 'creation-copy__name--long': isLongName }">
      {{ product.name }}
    </h1>
    <p class="creation-copy__descriptor">{{ product.descriptor }}</p>
    <p class="creation-copy__detailed-label">DETAILED DESCRIPTION</p>
    <p class="creation-copy__detailed">{{ product.detailedDescription }}</p>
    <p class="creation-copy__tasting-label">TASTING NOTES</p>
    <p class="creation-copy__notes">{{ tastingNotes }}</p>
  </div>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/variables' as *;

.creation-copy {
  color: $color-cream;
}

.creation-copy__label {
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 2px;
  line-height: 1.2;
}

.creation-copy__rule {
  width: 56px;
  height: 3px;
  margin-top: 10px;
  background: $color-terracotta;
}

.creation-copy__name {
  margin-top: 11px;
  font-family: $font-family-display;
  font-size: 2rem;
  font-weight: 600;
  line-height: 1.2;
}

.creation-copy__descriptor {
  margin-top: 16px;
  font-size: 1rem;
  line-height: 1.5;
  color: $color-supporting-on-dark;
}

.creation-copy__detailed-label,
.creation-copy__tasting-label {
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 2px;
  line-height: 1.2;
  color: $color-terracotta;
}

.creation-copy__detailed-label {
  margin-top: 24px;
}

.creation-copy__detailed {
  margin-top: 8px;
  font-size: 0.8125rem;
  line-height: 1.65;
  color: $color-detailed-on-dark;
}

.creation-copy__tasting-label {
  margin-top: 25px;
}

.creation-copy__notes {
  margin-top: 6px;
  font-size: 0.8125rem;
  line-height: 1.2;
}

@media (min-width: 48em) {
  // Over-photo panel text lightened for AA contrast (UI-04 spot-checks);
  // mobile solid-ground colours above stay as boarded.
  .creation-copy__label {
    color: #ffffff;
    font-size: 0.6875rem;
  }

  .creation-copy__rule {
    margin-top: 11px;
  }

  .creation-copy__name {
    margin-top: 9px;
    font-size: 3.25rem;
    font-weight: 500;
    line-height: 1.15;
  }

  .creation-copy__descriptor {
    margin-top: 12px;
  }

  .creation-copy__detailed-label {
    display: none;
  }

  .creation-copy__detailed {
    margin-top: 8px;
    color: $color-cream;
    font-size: 0.9375rem;
    line-height: 1.5;
  }

  .creation-copy__tasting-label {
    margin-top: 14px;
    color: $color-cream;
  }
}

@media (min-width: 64em) {
  .creation-copy__rule {
    margin-top: 13px;
  }

  .creation-copy__name {
    margin-top: 11px;
    font-size: 4.5rem;
    font-weight: 500;
    line-height: 1.12;
  }

  .creation-copy__name--long {
    font-size: 3.25rem;
    line-height: 1.15;
  }

  .creation-copy__descriptor {
    margin-top: 9px;
  }

  .creation-copy__tasting-label {
    margin-top: 16px;
  }
}
</style>
