<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

import { privacySections, scrollToPrivacySection } from '@/data/privacySections'

const activeSectionId = ref<string | null>(null)
const isDropdownOpen = ref(false)
const controlWrapRef = ref<HTMLElement | null>(null)
const controlButtonRef = ref<HTMLButtonElement | null>(null)

const displayActiveId = computed(() => activeSectionId.value ?? privacySections[0]?.id)
const activeSection = computed(() =>
  privacySections.find((section) => section.id === activeSectionId.value),
)
const controlLabel = computed(() =>
  activeSection.value
    ? `On this page · ${activeSection.value.number} ${activeSection.value.title}`
    : 'On this page',
)

// Sticky offsets mirror the CSS scroll-margin-top values (120/136/128).
function activationOffset(): number {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 120
  if (window.matchMedia('(min-width: 64em)').matches) return 120
  if (window.matchMedia('(min-width: 48em)').matches) return 136
  return 128
}

function updateActiveSection() {
  const line = activationOffset() + 8
  let current: string | null = null
  for (const section of privacySections) {
    const element = document.getElementById(section.id)
    if (element && element.getBoundingClientRect().top <= line) current = section.id
  }
  activeSectionId.value = current
}

let scrollFrameScheduled = false
function onScroll() {
  if (scrollFrameScheduled) return
  scrollFrameScheduled = true
  window.requestAnimationFrame(() => {
    scrollFrameScheduled = false
    updateActiveSection()
  })
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!isDropdownOpen.value) return
  const wrap = controlWrapRef.value
  if (wrap && event.target instanceof Node && !wrap.contains(event.target)) {
    isDropdownOpen.value = false
  }
}

function onDocumentKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isDropdownOpen.value) {
    isDropdownOpen.value = false
    controlButtonRef.value?.focus()
  }
}

function onMediaChange(event: MediaQueryListEvent) {
  if (event.matches) isDropdownOpen.value = false
}

let desktopMedia: MediaQueryList | null = null

function onPointerMove(event: PointerEvent) {
  lastPointer.x = event.clientX
  lastPointer.y = event.clientY
}

onMounted(() => {
  updateActiveSection()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  document.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerdown', onDocumentPointerDown)
  document.addEventListener('keydown', onDocumentKeydown)
  if (typeof window.matchMedia === 'function') {
    desktopMedia = window.matchMedia('(min-width: 64em)')
    desktopMedia.addEventListener('change', onMediaChange)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  document.removeEventListener('pointermove', onPointerMove)
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onDocumentKeydown)
  desktopMedia?.removeEventListener('change', onMediaChange)
  pendingRefresh?.()
})

// After a nav click the panel link unmounts and the page smooth-scrolls
// under a stationary mouse; some engines then leave the cursor showing
// the removed link's `pointer` shape over text until the next click.
// Re-dispatching mousemove at the last pointer position once scrolling
// settles forces hit-testing/cursor recalculation on the new element.
const lastPointer = { x: 0, y: 0 }
let pendingRefresh: (() => void) | null = null
let pendingRefreshTimer: number | undefined

function refreshCursorAfterScroll(x: number, y: number) {
  pendingRefresh?.()
  const refresh = () => {
    if (pendingRefresh !== refresh) return
    pendingRefresh = null
    window.removeEventListener('scrollend', refresh)
    window.clearTimeout(pendingRefreshTimer)
    document
      .elementFromPoint(x, y)
      ?.dispatchEvent(
        new MouseEvent('mousemove', { bubbles: true, cancelable: true, clientX: x, clientY: y }),
      )
    // Gecko (Waterfox/Firefox) ignores synthetic mousemove for the native
    // cursor shape; forcing a cursor change on the root element makes it
    // recalculate immediately. Links keep their own pointer cursor (they
    // do not inherit `auto`), and the inline value is restored next frame.
    const root = document.documentElement
    const previousCursor = root.style.cursor
    root.style.cursor = 'text'
    window.requestAnimationFrame(() => {
      root.style.cursor = previousCursor
    })
  }
  pendingRefresh = refresh
  window.addEventListener('scrollend', refresh, { once: true })
  pendingRefreshTimer = window.setTimeout(refresh, 1000)
}

function scheduleCursorRefresh(event: MouseEvent) {
  const x = event.clientX || lastPointer.x
  const y = event.clientY || lastPointer.y
  if (x === 0 && y === 0) return
  refreshCursorAfterScroll(x, y)
}

function onSidebarClick(event: MouseEvent, id: string) {
  event.preventDefault()
  scrollToPrivacySection(id)
  scheduleCursorRefresh(event)
}

function onDropdownSelect(event: MouseEvent, id: string) {
  event.preventDefault()
  isDropdownOpen.value = false
  scrollToPrivacySection(id)
  ;(document.querySelector(`#${id} h2`) as HTMLElement | null)?.focus({ preventScroll: true })
  scheduleCursorRefresh(event)
}
</script>

<template>
  <nav class="privacy-nav__sidebar" aria-labelledby="privacy-nav-label">
    <p id="privacy-nav-label" class="privacy-nav__label">On this page</p>
    <ul class="privacy-nav__list">
      <li v-for="section in privacySections" :key="section.id">
        <a
          class="privacy-nav__link"
          :class="{ 'is-active': section.id === displayActiveId }"
          :href="`#${section.id}`"
          :aria-current="section.id === displayActiveId ? 'true' : undefined"
          @click="onSidebarClick($event, section.id)"
          >{{ section.number }} {{ section.title }}</a
        >
      </li>
    </ul>
  </nav>

  <div ref="controlWrapRef" class="privacy-nav__control-wrap">
    <button
      ref="controlButtonRef"
      class="privacy-nav__control"
      type="button"
      :aria-expanded="isDropdownOpen"
      aria-controls="privacy-dropdown-panel"
      :aria-label="controlLabel"
      @click="isDropdownOpen = !isDropdownOpen"
    >
      <span class="privacy-nav__control-label" aria-hidden="true">{{ controlLabel }}</span>
      <span class="privacy-nav__control-icon" aria-hidden="true">{{
        isDropdownOpen ? '−' : '+'
      }}</span>
    </button>
    <nav
      v-if="isDropdownOpen"
      id="privacy-dropdown-panel"
      class="privacy-nav__panel"
      aria-label="Privacy Policy contents"
    >
      <ul class="privacy-nav__panel-list">
        <li v-for="section in privacySections" :key="section.id" class="privacy-nav__panel-item">
          <a
            class="privacy-nav__panel-link"
            :class="{ 'is-active': section.id === displayActiveId }"
            :href="`#${section.id}`"
            :aria-current="section.id === displayActiveId ? 'true' : undefined"
            @click="onDropdownSelect($event, section.id)"
            >{{ section.number }} {{ section.title }}</a
          >
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

// --- Desktop sidebar -------------------------------------------------------
.privacy-nav__sidebar {
  display: none;
}

@media (min-width: 64em) {
  .privacy-nav__sidebar {
    position: sticky;
    top: 120px;
    display: block;
    align-self: start;
  }

  .privacy-nav__label {
    margin: 0 0 16px;
    color: $color-espresso;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.5;
  }

  .privacy-nav__list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .privacy-nav__link {
    transition: 200ms;
    position: relative;
    display: block;
    padding: 7px 0 7px 16px;
    color: $color-muted-on-light;
    font-size: 1rem;
    line-height: 1.375;
    text-decoration: none;

    @include mixins.focus-ring($color-espresso);

    &.is-active {
      color: $color-deep-cocoa;
      font-weight: 600;

      &::before {
        position: absolute;
        top: 50%;
        left: 0;
        width: 3px;
        height: 18px;
        margin-top: -9px;
        background: $color-terracotta;
        content: '';
      }
    }

    &:hover {
      color: $color-dark-terracotta;
    }
  }
}

// --- Compact control + dropdown (tablet/mobile) ---------------------------
.privacy-nav__control-wrap {
  --privacy-header-offset: 64px;

  position: sticky;
  top: var(--privacy-header-offset);
  z-index: 30;
  margin-bottom: 32px;
}

.privacy-nav__control {
  transition: 200ms;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 1px solid $color-ivory-field-stroke;
  border-radius: 0;
  background: $color-cream;
  color: $color-espresso;
  font-family: $font-family-sans;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.2;
  text-align: left;
  cursor: pointer;

  @include mixins.focus-ring($color-espresso);
}

.privacy-nav__control-label {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.privacy-nav__control-icon {
  flex: none;
  width: 28px;
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.2;
  text-align: center;
}

.privacy-nav__panel {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  max-height: min(55dvh, calc(100dvh - var(--privacy-header-offset) - 48px - 24px));
  overflow-y: auto;
  border: 1px solid $color-ivory-field-stroke;
  background: $color-cream;
}

.privacy-nav__panel-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.privacy-nav__panel-link {
  transition: 200ms;
  position: relative;
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0 20px;
  color: $color-espresso;
  font-size: 0.9375rem;
  line-height: 1.4;
  text-decoration: none;

  @include mixins.focus-ring($color-espresso);

  &.is-active {
    color: $color-deep-cocoa;
    font-weight: 600;

    &::before {
      position: absolute;
      top: 50%;
      left: 8px;
      width: 3px;
      height: 18px;
      margin-top: -9px;
      background: $color-terracotta;
      content: '';
    }
  }

  &:hover {
    color: $color-dark-terracotta;
  }
}

.privacy-nav__panel-item + .privacy-nav__panel-item {
  border-top: 1px solid $color-ivory-field-stroke;
}

@media (min-width: 48em) {
  .privacy-nav__control-wrap {
    --privacy-header-offset: 72px;
    margin-bottom: 40px;
  }
}

@media (min-width: 64em) {
  .privacy-nav__control-wrap {
    display: none;
  }
}
</style>
