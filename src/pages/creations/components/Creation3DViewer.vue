<script setup lang="ts">
import { defineComponent, onErrorCaptured, onMounted, onUnmounted, ref, watch } from 'vue'
import type { PropType } from 'vue'
import { TresCanvas, useLoop, useTresContext } from '@tresjs/core'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

import {
  createDefaultView,
  rotateViewByDrag,
  rotateViewByKeyboard,
  zoomViewByFactor,
  zoomViewByWheel,
  zoomViewToDistance,
} from './creation3DControls'
import type { Creation3DView } from './creation3DControls'

const INSTRUCTION = 'DRAG TO ROTATE · SCROLL / PINCH TO ZOOM'
const KEY_ROTATE_STEP = 0.15

const props = withDefaults(
  defineProps<{
    modelPath: string
    posterPath: string
    isActive?: boolean
  }>(),
  { isActive: false },
)

type ViewerLoadState = 'loading' | 'ready' | 'error'

const loadState = ref<ViewerLoadState>('loading')
const loadAttempt = ref(0)
const view = ref<Creation3DView>(createDefaultView())
const hasInteracted = ref(false)
const viewerRef = ref<HTMLElement | null>(null)

function resetView() {
  view.value = createDefaultView()
  hasInteracted.value = false
}

// Boarded composition (Penpot 3D slide boards): the object sits clear of
// the copy panel — right of centre on desktop, above the panel band on
// tablet — with the instruction directly below it. Offsets are expressed
// in world units via the default camera's visible height at the default
// distance (fov 45 => 2 * 3.2 * tan(22.5deg) ~= 2.65 units).
const VISIBLE_HEIGHT_UNITS = 2.65
const frameOffset = ref({ x: 0, y: 0, scale: 1 })

function updateFrameOffset() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
  const stageHeight = viewerRef.value?.clientHeight || 852
  const unitsPerPixel = VISIBLE_HEIGHT_UNITS / stageHeight
  if (window.matchMedia('(min-width: 64em)').matches) {
    // Desktop board: object centre ~210px right of stage centre.
    frameOffset.value = { x: 210 * unitsPerPixel, y: 0, scale: 1 }
  } else if (window.matchMedia('(min-width: 48em)').matches) {
    // Tablet board: object lifted above the panel band (bottom 84px +
    // min-height 340px in ProductDetailPage), framed slightly smaller
    // so it clears both the stage top and the instruction below it.
    frameOffset.value = { x: 0, y: 202 * unitsPerPixel, scale: 0.92 }
  } else {
    frameOffset.value = { x: 0, y: 0, scale: 1 }
  }
}

// Reset orientation/zoom whenever slide 04 is (re-)activated.
watch(
  () => props.isActive,
  (isActive) => {
    if (isActive) resetView()
  },
)

function onModelLoad() {
  if (loadState.value === 'loading') loadState.value = 'ready'
}

function onModelError() {
  loadState.value = 'error'
}

function retryLoad() {
  resetView()
  loadState.value = 'loading'
  loadAttempt.value += 1
}

// Nothing inside the viewer may break the product page: mount/render
// failures (e.g. WebGL context creation) become the in-stage retry state.
onErrorCaptured(() => {
  loadState.value = 'error'
  return false
})

// --- Pointer drag / pinch -------------------------------------------------
const pointers = new Map<number, { x: number; y: number }>()
let pinchStartDistance = 0
let pinchStartViewDistance = view.value.distance

function pointerDistance(): number {
  const [a, b] = [...pointers.values()]
  if (!a || !b) return 0
  return Math.hypot(a.x - b.x, a.y - b.y)
}

function onPointerDown(event: PointerEvent) {
  if (loadState.value === 'error') return
  hasInteracted.value = true
  try {
    viewerRef.value?.setPointerCapture?.(event.pointerId)
  } catch {
    // Pointer capture is a nicety; drags still work without it.
  }
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
  if (pointers.size === 2) {
    pinchStartDistance = pointerDistance()
    pinchStartViewDistance = view.value.distance
  }
}

function onPointerMove(event: PointerEvent) {
  const previous = pointers.get(event.pointerId)
  if (!previous) return
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
  if (pointers.size === 1) {
    view.value = rotateViewByDrag(
      view.value,
      event.clientX - previous.x,
      event.clientY - previous.y,
    )
  } else if (pointers.size === 2 && pinchStartDistance > 0) {
    const distance = pointerDistance()
    if (distance > 0) {
      view.value = zoomViewToDistance(
        view.value,
        pinchStartViewDistance * (pinchStartDistance / distance),
      )
    }
  }
}

function onPointerUp(event: PointerEvent) {
  pointers.delete(event.pointerId)
  if (pointers.size < 2) pinchStartDistance = 0
}

// --- Wheel zoom (non-passive so the page layout never moves) --------------
function onWheel(event: WheelEvent) {
  if (loadState.value === 'error') return
  event.preventDefault()
  view.value = zoomViewByWheel(view.value, event.deltaY)
}

onMounted(() => {
  updateFrameOffset()
  window.addEventListener('resize', updateFrameOffset)
  viewerRef.value?.addEventListener('wheel', onWheel, { passive: false })
})

onUnmounted(() => {
  window.removeEventListener('resize', updateFrameOffset)
  viewerRef.value?.removeEventListener('wheel', onWheel)
  pointers.clear()
})

// --- Keyboard controls (only while the viewer itself is focused) ----------
function onKeydown(event: KeyboardEvent) {
  if (loadState.value === 'error') return
  switch (event.key) {
    case 'ArrowLeft':
      view.value = rotateViewByKeyboard(view.value, -KEY_ROTATE_STEP, 0)
      break
    case 'ArrowRight':
      view.value = rotateViewByKeyboard(view.value, KEY_ROTATE_STEP, 0)
      break
    case 'ArrowUp':
      view.value = rotateViewByKeyboard(view.value, 0, -KEY_ROTATE_STEP)
      break
    case 'ArrowDown':
      view.value = rotateViewByKeyboard(view.value, 0, KEY_ROTATE_STEP)
      break
    case '+':
    case '=':
      view.value = zoomViewByFactor(view.value, 1.1)
      break
    case '-':
    case '_':
      view.value = zoomViewByFactor(view.value, 1 / 1.1)
      break
    case '0':
    case 'r':
    case 'R':
      resetView()
      break
    default:
      return
  }
  // Handled keys rotate/zoom the model, never the carousel behind it.
  event.preventDefault()
  event.stopPropagation()
}

// --- Scene content (runs inside the TresCanvas context) -------------------
function normalizeModel(root: THREE.Object3D) {
  const box = new THREE.Box3().setFromObject(root)
  if (box.isEmpty()) return
  const sphere = box.getBoundingSphere(new THREE.Sphere())
  const scale = sphere.radius > 0 ? 1 / sphere.radius : 1
  root.scale.setScalar(scale)
  root.position.set(-sphere.center.x * scale, -sphere.center.y * scale, -sphere.center.z * scale)
}

function disposeObject(root: THREE.Object3D) {
  root.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose()
      const materials = Array.isArray(object.material) ? object.material : [object.material]
      for (const material of materials) {
        for (const map of Object.values(material)) {
          if (map instanceof THREE.Texture) map.dispose()
        }
        material.dispose()
      }
    }
  })
}

const ViewerSceneContent = defineComponent({
  name: 'Creation3DViewerScene',
  props: {
    modelPath: { type: String, required: true },
    view: { type: Object as PropType<Creation3DView>, required: true },
    frameOffset: {
      type: Object as PropType<{ x: number; y: number; scale: number }>,
      required: true,
    },
    onLoad: { type: Function as PropType<() => void>, required: true },
    onError: { type: Function as PropType<() => void>, required: true },
  },
  setup(sceneProps) {
    const { scene, camera } = useTresContext()
    const group = new THREE.Group()
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2.4)
    directionalLight.position.set(3, 4, 5)

    scene.value.add(group)
    scene.value.add(ambientLight)
    scene.value.add(directionalLight)

    let disposed = false
    let modelRoot: THREE.Object3D | null = null

    void (async () => {
      try {
        const gltf = await new GLTFLoader().loadAsync(sceneProps.modelPath)
        if (disposed) {
          disposeObject(gltf.scene)
          return
        }
        normalizeModel(gltf.scene)
        modelRoot = gltf.scene
        group.add(modelRoot)
        sceneProps.onLoad()
      } catch {
        if (!disposed) sceneProps.onError()
      }
    })()

    const { off } = useLoop().onBeforeRender(() => {
      group.position.set(sceneProps.frameOffset.x, sceneProps.frameOffset.y, 0)
      group.scale.setScalar(sceneProps.frameOffset.scale)
      group.rotation.x = sceneProps.view.rotationX
      group.rotation.y = sceneProps.view.rotationY
      const activeCamera = camera.activeCamera.value
      if (activeCamera) {
        activeCamera.position.set(0, 0, sceneProps.view.distance)
        activeCamera.lookAt(0, 0, 0)
      }
    })

    onUnmounted(() => {
      disposed = true
      off()
      scene.value.remove(group)
      scene.value.remove(ambientLight)
      scene.value.remove(directionalLight)
      disposeObject(group)
    })

    return () => null
  },
})
</script>

<template>
  <div
    ref="viewerRef"
    class="creation-3d-viewer"
    :class="{ 'is-interacted': hasInteracted, 'is-ready': loadState === 'ready' }"
    tabindex="0"
    role="group"
    :aria-label="INSTRUCTION"
    :aria-busy="loadState === 'loading'"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @keydown="onKeydown"
  >
    <img
      class="creation-3d-viewer__poster"
      :src="posterPath"
      alt=""
      aria-hidden="true"
      draggable="false"
    />
    <TresCanvas
      v-if="loadState !== 'error'"
      alpha
      :clear-alpha="0"
      class="creation-3d-viewer__canvas"
    >
      <ViewerSceneContent
        :key="loadAttempt"
        :model-path="modelPath"
        :view="view"
        :frame-offset="frameOffset"
        :on-load="onModelLoad"
        :on-error="onModelError"
      />
    </TresCanvas>
    <p class="creation-3d-viewer__instruction" aria-hidden="true">{{ INSTRUCTION }}</p>
    <div v-if="loadState === 'error'" class="creation-3d-viewer__failure">
      <p class="creation-3d-viewer__failure-message">MEDIA COULD NOT LOAD</p>
      <button class="creation-3d-viewer__retry" type="button" @click.stop="retryLoad">
        TRY AGAIN
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

.creation-3d-viewer {
  position: absolute;
  inset: 0;
  touch-action: none;
  cursor: grab;

  @include mixins.focus-ring($color-cream);

  &:active {
    cursor: grabbing;
  }
}

.creation-3d-viewer__poster {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: opacity 0.4s ease;
}

// The poster is instant paint while loading and the failure fallback;
// once the model is ready it gives way to the canvas.
.creation-3d-viewer.is-ready .creation-3d-viewer__poster {
  opacity: 0;
}

.creation-3d-viewer__canvas {
  position: absolute;
  inset: 0;

  canvas {
    display: block;
  }
}

// Boarded placement (Penpot 3D slide boards): directly below the object,
// above the carousel controls, clear of the copy panel. Mobile: centred
// above the stage bottom clear of the counter row. Tablet: centred just
// above the panel band (bottom 84px + min-height 340px). Desktop: under
// the right-of-centre object (board centre x980/1440), 123px above the
// stage bottom.
.creation-3d-viewer__instruction {
  position: absolute;
  right: 24px;
  bottom: 104px;
  left: 24px;
  margin: 0;
  color: $color-cream;
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 1px;
  line-height: 1.5;
  text-align: center;
  white-space: nowrap;
  pointer-events: none;
  text-shadow: 0 1px 12px rgba(36, 21, 9, 0.65);
  transition: opacity 0.4s ease;
}

@media (min-width: 48em) {
  .creation-3d-viewer__instruction {
    right: auto;
    bottom: 436px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.6875rem;
    letter-spacing: 2px;
  }
}

@media (min-width: 64em) {
  .creation-3d-viewer__instruction {
    bottom: 123px;
    left: 68%;
  }
}

.creation-3d-viewer.is-interacted .creation-3d-viewer__instruction {
  opacity: 0;
}

// Keyboard controls are revealed again while the viewer holds focus.
.creation-3d-viewer:focus-visible .creation-3d-viewer__instruction {
  opacity: 1;
}

.creation-3d-viewer__failure {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding-inline: 24px;
  text-align: center;
}

.creation-3d-viewer__failure-message {
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 3px;
  line-height: 1.2;
}

.creation-3d-viewer__retry {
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

@media (prefers-reduced-motion: reduce) {
  .creation-3d-viewer__poster,
  .creation-3d-viewer__instruction {
    transition: none;
  }
}
</style>
