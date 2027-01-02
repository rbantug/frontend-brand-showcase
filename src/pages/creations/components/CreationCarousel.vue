<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { Component } from 'vue'

import type { Product, ProductImage } from '@/data/products'
import { markImageLoaded, revealLoadedImages } from '@/composables/useBlurUp'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'
import { isWebGLAvailable } from '@/composables/useWebGLSupport'

// Lazily loaded (3D-01): the viewer module — and with it TresJS/Three —
// is only imported on the client after slide 04 is first entered, so no
// 3D code executes during SSG prerender and non-3D routes never
// download it. If the import fails the poster fallback stays in place.
const loaded3DViewer = ref<Component | null>(null)
let viewerLoadPromise: Promise<void> | null = null

function load3DViewer(): Promise<void> {
  if (loaded3DViewer.value) return Promise.resolve()
  viewerLoadPromise ??= import('./Creation3DViewer.vue')
    .then((module) => {
      loaded3DViewer.value = module.default
    })
    .catch(() => {
      viewerLoadPromise = null
    })
  return viewerLoadPromise
}

const props = defineProps<{
  product: Product
}>()

interface CarouselSlide {
  key: string
  image: ProductImage
}

// Detected after mount on the client only (3D-01), so prerendered HTML and
// no-WebGL visitors never get slide 04 and the counter stays at / 03.
const isWebGLSupported = ref(false)

const slides = computed<CarouselSlide[]>(() => [
  { key: 'main', image: props.product.images.main },
  { key: 'additional', image: props.product.images.additional },
  { key: 'macro', image: props.product.images.macro },
])

const threeDSlideIndex = computed(() => slides.value.length)
// Unsupported/uninitialised 3D (no WebGL, or no model/poster in data)
// omits slide 04 entirely, leaving the / 03 counter.
const has3DSlide = computed(
  () =>
    props.product.has3D &&
    isWebGLSupported.value &&
    Boolean(props.product.modelPath) &&
    Boolean(props.product.posterPath),
)

const activeIndex = ref(0)
const isLoading = ref(true)
const isLeaving = ref(false)
const loadedCount = ref(0)
const failedSlides = ref<Set<number>>(new Set())
const attemptedSlides = ref<Set<number>>(new Set())
const retryAttempts = ref(0)
const touchStartX = ref<number | null>(null)
const carouselRef = ref<HTMLElement | null>(null)

const totalSlides = computed(() => slides.value.length + (has3DSlide.value ? 1 : 0))
const isFirstSlide = computed(() => activeIndex.value === 0)
const isLastSlide = computed(() => activeIndex.value === totalSlides.value - 1)
const is3DSlideActive = computed(
  () => has3DSlide.value && activeIndex.value === threeDSlideIndex.value,
)
const loadingProgress = computed(() =>
  slides.value.length > 0 ? Math.round((loadedCount.value / slides.value.length) * 100) : 100,
)
// Fraction 0..1, applied via transform (see .creation-carousel__progress-fill).
const slideProgressFraction = computed(() =>
  totalSlides.value > 0 ? (activeIndex.value + 1) / totalSlides.value : 1,
)
const counterText = computed(
  () =>
    `${String(activeIndex.value + 1).padStart(2, '0')} / ${String(totalSlides.value).padStart(2, '0')}`,
)
const announcement = computed(() => `Slide ${activeIndex.value + 1} of ${totalSlides.value}`)

function slideSrc(index: number, image: ProductImage): string {
  return attemptedSlides.value.has(index) ? `${image.src}?retry=${retryAttempts.value}` : image.src
}

function slideSrcset(index: number, image: ProductImage): string {
  const base = attemptedSlides.value.has(index)
    ? `${image.src}?retry=${retryAttempts.value}`
    : image.src
  const base2k = attemptedSlides.value.has(index)
    ? `${image.src2k}?retry=${retryAttempts.value}`
    : image.src2k
  return `${base} 1440w, ${base2k} 2880w`
}

function preloadSlide(index: number): Promise<void> {
  const slide = slides.value[index]
  if (!slide) return Promise.resolve()
  return new Promise((resolve) => {
    const image = new Image()
    image.onload = () => {
      failedSlides.value.delete(index)
      resolve()
    }
    image.onerror = () => {
      failedSlides.value = new Set(failedSlides.value).add(index)
      attemptedSlides.value = new Set(attemptedSlides.value).add(index)
      resolve()
    }
    image.srcset = slideSrcset(index, slide.image)
    image.sizes = '100vw'
    image.src = slideSrc(index, slide.image)
  })
}

async function preloadAll() {
  loadedCount.value = 0
  await Promise.all(
    slides.value.map(async (_slide, index) => {
      await preloadSlide(index)
      loadedCount.value += 1
    }),
  )
  revealLoadedImages(carouselRef.value)
  isLeaving.value = true
  const fadeDelay = usePrefersReducedMotion() ? 0 : 500
  window.setTimeout(() => {
    isLoading.value = false
  }, fadeDelay)
}

async function retryFailed() {
  const failed = [...failedSlides.value]
  if (failed.length === 0) return
  retryAttempts.value += 1
  await Promise.all(failed.map((index) => preloadSlide(index)))
}

function onImageError(index: number) {
  if (!failedSlides.value.has(index)) {
    failedSlides.value = new Set(failedSlides.value).add(index)
    attemptedSlides.value = new Set(attemptedSlides.value).add(index)
  }
}

function onSlideImageLoad(event: Event, index: number) {
  markImageLoaded(event)
  if (failedSlides.value.has(index)) {
    const nextFailed = new Set(failedSlides.value)
    nextFailed.delete(index)
    failedSlides.value = nextFailed
  }
}

function goToSlide(index: number) {
  if (index < 0 || index >= totalSlides.value || index === activeIndex.value) return
  activeIndex.value = index
}

function previousSlide() {
  goToSlide(activeIndex.value - 1)
}

function nextSlide() {
  goToSlide(activeIndex.value + 1)
}

function onKeydown(event: KeyboardEvent) {
  // On slide 04 the focused viewer owns the arrow keys (rotate); the
  // carousel only navigates when focus is in the region but outside it.
  if (
    is3DSlideActive.value &&
    event.target instanceof Element &&
    event.target.closest('.creation-3d-viewer')
  ) {
    return
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    previousSlide()
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    nextSlide()
  }
}

function onTouchStart(event: TouchEvent) {
  // Gesture arbitration (3D-02): on slide 04 the viewer owns touch
  // drag/pinch; carousel swipe is disabled there.
  if (is3DSlideActive.value) return
  if (event.target instanceof Element && event.target.closest('button')) return
  touchStartX.value = event.changedTouches[0]?.clientX ?? null
}

function onTouchEnd(event: TouchEvent) {
  if (is3DSlideActive.value) return
  const startX = touchStartX.value
  touchStartX.value = null
  if (startX === null) return
  const endX = event.changedTouches[0]?.clientX ?? startX
  const deltaX = endX - startX
  if (deltaX <= -48) {
    nextSlide()
  } else if (deltaX >= 48) {
    previousSlide()
  }
}

function slideClass(index: number): string {
  if (index === activeIndex.value) return 'is-active'
  return index < activeIndex.value ? 'is-before' : 'is-after'
}

watch(activeIndex, (index) => {
  if (index === threeDSlideIndex.value) void load3DViewer()
})

onMounted(() => {
  // Behind the loading overlay, so the counter settling on / 04 for
  // WebGL-capable browsers is never seen mid-hydration.
  isWebGLSupported.value = isWebGLAvailable()
  revealLoadedImages(carouselRef.value)
  void preloadAll()
})
</script>

<template>
  <div
    ref="carouselRef"
    class="creation-carousel"
    tabindex="0"
    role="region"
    aria-roledescription="carousel"
    :aria-label="`${product.name} photographs. Use the left and right arrow keys to change photograph.`"
    @keydown="onKeydown"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <div class="creation-carousel__slides">
      <div
        v-for="(slide, index) in slides"
        :key="`${slide.key}-${retryAttempts}`"
        class="creation-carousel__slide"
        :class="slideClass(index)"
        :aria-hidden="index !== activeIndex"
        :style="{ backgroundImage: `url(${slide.image.thumb})` }"
      >
        <img
          class="creation-carousel__image"
          :src="slideSrc(index, slide.image)"
          :srcset="slideSrcset(index, slide.image)"
          sizes="100vw"
          :alt="index === activeIndex ? slide.image.alt : ''"
          @load="onSlideImageLoad($event, index)"
          @error="onImageError(index)"
        />
      </div>
      <div
        v-if="has3DSlide"
        class="creation-carousel__slide"
        :class="slideClass(threeDSlideIndex)"
        :aria-hidden="activeIndex !== threeDSlideIndex"
      >
        <component
          :is="loaded3DViewer"
          v-if="loaded3DViewer && product.posterPath && product.modelPath"
          :model-path="product.modelPath"
          :poster-path="product.posterPath"
          :is-active="is3DSlideActive"
        />
      </div>
    </div>

    <div
      v-if="!is3DSlideActive && failedSlides.has(activeIndex)"
      class="creation-carousel__failure"
    >
      <p class="creation-carousel__failure-message">MEDIA COULD NOT LOAD</p>
      <button class="creation-carousel__retry" type="button" @click="retryFailed">TRY AGAIN</button>
    </div>

    <div class="creation-carousel__backing" aria-hidden="true"></div>

    <div class="creation-carousel__controls">
      <p class="creation-carousel__counter">{{ counterText }}</p>
      <div class="creation-carousel__progress" aria-hidden="true">
        <span
          class="creation-carousel__progress-fill"
          :style="{ transform: `scaleX(${slideProgressFraction})` }"
        ></span>
      </div>
      <div class="creation-carousel__buttons">
        <button
          class="creation-carousel__button creation-carousel__button--prev"
          type="button"
          :disabled="isFirstSlide"
          @click="previousSlide"
        >
          <span aria-hidden="true">←</span> PREV
        </button>
        <button
          class="creation-carousel__button creation-carousel__button--next"
          type="button"
          :disabled="isLastSlide"
          @click="nextSlide"
        >
          NEXT <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>

    <p class="creation-carousel__live" aria-live="polite" role="status">{{ announcement }}</p>

    <div
      v-if="isLoading"
      class="creation-carousel__overlay"
      :class="{ 'is-leaving': isLeaving }"
      aria-hidden="true"
    >
      <p class="creation-carousel__overlay-message">PREPARING THE EXPERIENCE</p>
      <div class="creation-carousel__overlay-track">
        <span
          class="creation-carousel__overlay-fill"
          :style="{ width: `${loadingProgress}%` }"
        ></span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

.creation-carousel {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: $color-deep-cocoa;
  color: $color-cream;

  @include mixins.focus-ring($color-cream);
}

.creation-carousel__slides {
  position: absolute;
  inset: 0;
}

.creation-carousel__slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  background-size: cover;
  background-position: center;
  transition:
    opacity 0.6s ease,
    transform 0.6s ease;
}

.creation-carousel__slide.is-before {
  transform: translateX(-16px) scale(1.03);
}

.creation-carousel__slide.is-after {
  transform: translateX(16px) scale(1.03);
}

.creation-carousel__slide.is-active {
  opacity: 1;
  pointer-events: auto;
  transform: none;
}

.creation-carousel__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.creation-carousel__image.is-loaded {
  opacity: 1;
}

.creation-carousel__failure {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding-inline: 24px;
  text-align: center;
}

.creation-carousel__failure-message {
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 3px;
  line-height: 1.2;
}

.creation-carousel__retry {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 240px;
  max-width: 100%;
  height: 44px;
  border: 0;
  border-radius: 4px;
  background: $color-terracotta;
  color: $color-cream;
  font-family: $font-family-sans;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 2px;
  line-height: 1.2;
  cursor: pointer;

  @include mixins.focus-ring($color-cream);

  &:hover {
    background: $color-dark-terracotta;
  }
}

.creation-carousel__backing {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 1;
  width: 255px;
  height: 140px;
  background: radial-gradient(
    130% 130% at 100% 100%,
    rgba(36, 21, 9, 0.55) 0%,
    rgba(36, 21, 9, 0.65) 25%,
    rgba(36, 21, 9, 0.35) 45%,
    rgba(36, 21, 9, 0) 80%
  );
  pointer-events: none;
}

.creation-carousel__controls {
  position: absolute;
  right: 16px;
  bottom: 8px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.creation-carousel__counter {
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 2px;
  line-height: 1.2;
}

.creation-carousel__progress {
  width: 144px;
  height: 2px;
  margin-top: 9px;
  background: rgba(245, 238, 226, 0.35);
}

// Transform-driven (compositor) instead of width (layout) so the bar
// glides smoothly alongside the 0.6s slide dissolve it belongs to.
.creation-carousel__progress-fill {
  display: block;
  width: 100%;
  height: 100%;
  background: $color-terracotta;
  transform-origin: left center;
  transition: transform 0.6s ease;
}

.creation-carousel__buttons {
  display: flex;
  gap: 4px;
  margin-top: -14px;
}

.creation-carousel__button {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  min-height: 44px;
  padding: 0 4px;
  border: 0;
  background: transparent;
  color: $color-cream;
  font-family: $font-family-sans;
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 1px;
  line-height: 1.2;
  cursor: pointer;

  @include mixins.focus-ring($color-cream);

  &:disabled {
    opacity: 0.45;
    cursor: default;
  }
}

.creation-carousel__button--prev {
  min-width: 80px;
}

.creation-carousel__button--next {
  min-width: 116px;
}

.creation-carousel__live {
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

.creation-carousel__overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background: $color-deep-cocoa;
  transition: opacity 0.5s ease;
}

.creation-carousel__overlay.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.creation-carousel__overlay-message {
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 4px;
  line-height: 1.2;
  text-align: center;
}

.creation-carousel__overlay-track {
  width: 300px;
  max-width: calc(100vw - 48px);
  height: 2px;
  background: rgba(245, 238, 226, 0.35);
}

.creation-carousel__overlay-fill {
  display: block;
  height: 100%;
  background: $color-cream;
  transition: width 0.3s ease;
}

@media (max-width: 47.999em) {
  .creation-carousel {
    position: sticky;
    top: 0;
    z-index: 2;
    height: min(560px, 62dvh);
  }

  .creation-carousel__button--prev {
    margin-top: 1rem;
  }

  .creation-carousel__button--next {
    margin-top: 1rem;
  }
}

@media (min-width: 48em) {
  .creation-carousel__backing {
    display: none;
  }

  .creation-carousel__controls {
    right: 40px;
    bottom: 52px;
  }

  .creation-carousel__counter {
    font-size: 0.75rem;
  }

  .creation-carousel__progress {
    width: 160px;
    margin-top: 12px;
  }

  .creation-carousel__buttons {
    gap: 4px;
    margin-top: 10px;
  }

  .creation-carousel__button {
    min-height: 24px;
    font-size: 0.75rem;
  }

  .creation-carousel__button--next {
    min-width: 76px;
  }
}

@media (min-width: 64em) {
  .creation-carousel__backing {
    display: block;
    width: 397px;
    height: 190px;
  }

  .creation-carousel__controls {
    right: 64px;
    bottom: 36px;
  }

  .creation-carousel__buttons {
    gap: 8px;
  }

  .creation-carousel__button--next {
    min-width: 132px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .creation-carousel__slide,
  .creation-carousel__image,
  .creation-carousel__overlay,
  .creation-carousel__overlay-fill,
  .creation-carousel__progress-fill {
    transition: none;
  }
}
</style>
