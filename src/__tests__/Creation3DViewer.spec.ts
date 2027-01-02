import { flushPromises, mount } from '@vue/test-utils'
import * as THREE from 'three'
import { nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  loadAsync: vi.fn<(path: string) => Promise<unknown>>(),
  sceneAdd: vi.fn<(...args: unknown[]) => void>(),
  sceneRemove: vi.fn<(...args: unknown[]) => void>(),
  loopFn: null as null | (() => void),
  loopOff: vi.fn<() => void>(),
  camera: null as THREE.PerspectiveCamera | null,
  throwCanvas: false,
}))

vi.mock('@tresjs/core', async () => {
  const { defineComponent, h } = await import('vue')
  return {
    TresCanvas: defineComponent({
      name: 'TresCanvas',
      props: {
        alpha: { type: Boolean, default: false },
        clearAlpha: { type: Number, default: 1 },
      },
      setup(props, { slots }) {
        if (mocks.throwCanvas) throw new Error('WebGL context creation failed')
        return () =>
          h(
            'div',
            {
              class: 'tres-canvas-stub',
              'data-alpha': String(props.alpha),
              'data-clear-alpha': String(props.clearAlpha),
            },
            slots.default?.(),
          )
      },
    }),
    useTresContext: () => ({
      scene: {
        value: {
          add: (...args: unknown[]) => mocks.sceneAdd(...args),
          remove: (...args: unknown[]) => mocks.sceneRemove(...args),
        },
      },
      camera: { activeCamera: { value: mocks.camera } },
    }),
    useLoop: () => ({
      onBeforeRender: (fn: () => void) => {
        mocks.loopFn = fn
        return { off: () => mocks.loopOff() }
      },
    }),
  }
})

vi.mock('three/addons/loaders/GLTFLoader.js', () => ({
  GLTFLoader: class {
    loadAsync = (path: string) => mocks.loadAsync(path)
  },
}))

import Creation3DViewer from '@/pages/creations/components/Creation3DViewer.vue'

const POSTER = '/3d/rubber-duck.webp'
const MODEL = '/3d/toon_cat_free.glb'

function makeFakeGLTF() {
  const geometry = new THREE.BoxGeometry(4, 2, 2)
  const material = new THREE.MeshBasicMaterial()
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(10, 0, 0)
  const scene = new THREE.Group()
  scene.add(mesh)
  return { scene, geometry, material }
}

function mountViewer(props: Record<string, unknown> = {}) {
  return mount(Creation3DViewer, {
    attachTo: document.body,
    props: { modelPath: MODEL, posterPath: POSTER, isActive: true, ...props },
  })
}

function addedGroup(): THREE.Group {
  const call = mocks.sceneAdd.mock.calls.find((args) => args[0] instanceof THREE.Group)
  if (!call) throw new Error('Expected a THREE.Group to be added to the scene')
  return call[0] as THREE.Group
}

function runLoop() {
  mocks.loopFn?.()
}

function dispatchPointer(
  element: Element,
  type: string,
  pointerId: number,
  clientX: number,
  clientY: number,
) {
  const event = new Event(type, { bubbles: true, cancelable: true })
  Object.defineProperties(event, {
    pointerId: { value: pointerId },
    clientX: { value: clientX },
    clientY: { value: clientY },
  })
  element.dispatchEvent(event)
}

describe('Creation3DViewer', () => {
  beforeEach(() => {
    mocks.loadAsync.mockReset()
    mocks.sceneAdd.mockReset()
    mocks.sceneRemove.mockReset()
    mocks.loopOff.mockReset()
    mocks.loopFn = null
    mocks.throwCanvas = false
    mocks.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
  })

  afterEach(() => {
    document.body.innerHTML = ''
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('shows the poster while loading, then centres/scales the mocked GLB into the scene', async () => {
    let resolveLoad: (value: ReturnType<typeof makeFakeGLTF>) => void = () => {}
    const pending = new Promise<ReturnType<typeof makeFakeGLTF>>((resolve) => {
      resolveLoad = resolve
    })
    mocks.loadAsync.mockReturnValue(pending)

    const wrapper = mountViewer()
    await flushPromises()

    const poster = wrapper.find('.creation-3d-viewer__poster')
    expect(poster.exists()).toBe(true)
    expect(poster.attributes('src')).toBe(POSTER)
    expect(wrapper.find('.creation-3d-viewer__failure').exists()).toBe(false)
    expect(wrapper.find('.creation-3d-viewer').attributes('aria-busy')).toBe('true')

    const fake = makeFakeGLTF()
    resolveLoad(fake)
    await flushPromises()

    expect(mocks.loadAsync).toHaveBeenCalledWith(MODEL)
    expect(wrapper.find('.creation-3d-viewer').attributes('aria-busy')).toBe('false')
    // Ready state fades the poster fallback out (see .is-ready rules).
    expect(wrapper.find('.creation-3d-viewer').classes()).toContain('is-ready')
    expect(wrapper.find('.tres-canvas-stub').attributes('data-clear-alpha')).toBe('0')

    const group = addedGroup()
    expect(group.children).toContain(fake.scene)
    // Box spans x 8..12 (centre 10); bounding sphere radius is the half-diagonal.
    expect(fake.scene.scale.x).toBeCloseTo(2 / Math.sqrt(24))
    expect(fake.scene.position.x).toBeCloseTo(-20 / Math.sqrt(24))

    runLoop()
    expect(mocks.camera?.position.z).toBeCloseTo(3.2)
    expect(wrapper.find('.creation-3d-viewer__instruction').text()).toBe(
      'DRAG TO ROTATE · SCROLL / PINCH TO ZOOM',
    )
    wrapper.unmount()
  })

  it('keeps the poster and offers retry when the GLB fails to load, then recovers', async () => {
    mocks.loadAsync.mockRejectedValueOnce(new Error('404')).mockResolvedValueOnce(makeFakeGLTF())

    const wrapper = mountViewer()
    await flushPromises()

    expect(wrapper.find('.creation-3d-viewer__failure-message').text()).toBe('MEDIA COULD NOT LOAD')
    expect(wrapper.find('.creation-3d-viewer__poster').exists()).toBe(true)

    await wrapper.find('.creation-3d-viewer__retry').trigger('click')
    await flushPromises()

    expect(mocks.loadAsync).toHaveBeenCalledTimes(2)
    expect(wrapper.find('.creation-3d-viewer__failure').exists()).toBe(false)
    expect(addedGroup()).toBeInstanceOf(THREE.Group)
    wrapper.unmount()
  })

  it('turns a canvas mount failure into the retry state instead of breaking the page', async () => {
    mocks.throwCanvas = true
    mocks.loadAsync.mockResolvedValue(makeFakeGLTF())

    const wrapper = mountViewer()
    await flushPromises()

    expect(wrapper.find('.creation-3d-viewer__failure').exists()).toBe(true)

    mocks.throwCanvas = false
    await wrapper.find('.creation-3d-viewer__retry').trigger('click')
    await flushPromises()

    expect(wrapper.find('.creation-3d-viewer__failure').exists()).toBe(false)
    wrapper.unmount()
  })

  it('rotates on pointer drag, clamps on wheel zoom, and fades the instruction', async () => {
    mocks.loadAsync.mockResolvedValue(makeFakeGLTF())
    const wrapper = mountViewer()
    await flushPromises()
    const group = addedGroup()
    const root = wrapper.find('.creation-3d-viewer').element

    dispatchPointer(root, 'pointerdown', 1, 100, 100)
    dispatchPointer(root, 'pointermove', 1, 200, 150)
    dispatchPointer(root, 'pointerup', 1, 200, 150)
    await nextTick()

    expect(wrapper.find('.creation-3d-viewer').classes()).toContain('is-interacted')
    runLoop()
    expect(group.rotation.y).toBeCloseTo(0.5)
    expect(group.rotation.x).toBeCloseTo(0.25)

    const wheel = new Event('wheel', { bubbles: true, cancelable: true })
    Object.defineProperty(wheel, 'deltaY', { value: -100000 })
    const notDefaulted = root.dispatchEvent(wheel)
    expect(notDefaulted).toBe(false)
    await nextTick()
    runLoop()
    expect(mocks.camera?.position.z).toBeCloseTo(1.8)
    wrapper.unmount()
  })

  it('handles keyboard rotate/zoom/reset without leaking keys to ancestors', async () => {
    mocks.loadAsync.mockResolvedValue(makeFakeGLTF())
    const wrapper = mountViewer()
    await flushPromises()
    const group = addedGroup()
    const root = wrapper.find('.creation-3d-viewer').element

    const ancestorSpy = vi.fn<() => void>()
    root.parentElement?.addEventListener('keydown', ancestorSpy)

    root.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    expect(ancestorSpy).not.toHaveBeenCalled()
    await nextTick()
    runLoop()
    expect(group.rotation.y).toBeCloseTo(0.15)

    root.dispatchEvent(new KeyboardEvent('keydown', { key: '+', bubbles: true }))
    await nextTick()
    runLoop()
    expect(mocks.camera?.position.z).toBeCloseTo(3.2 / 1.1)

    root.dispatchEvent(new KeyboardEvent('keydown', { key: '0', bubbles: true }))
    await nextTick()
    runLoop()
    expect(group.rotation.y).toBeCloseTo(0)
    expect(mocks.camera?.position.z).toBeCloseTo(3.2)
    wrapper.unmount()
  })

  it('resets orientation and zoom on slide activation', async () => {
    mocks.loadAsync.mockResolvedValue(makeFakeGLTF())
    const wrapper = mountViewer({ isActive: false })
    await flushPromises()
    const group = addedGroup()
    const root = wrapper.find('.creation-3d-viewer').element

    dispatchPointer(root, 'pointerdown', 1, 0, 0)
    dispatchPointer(root, 'pointermove', 1, 100, 0)
    await nextTick()
    runLoop()
    expect(group.rotation.y).toBeCloseTo(0.5)

    await wrapper.setProps({ isActive: true })
    runLoop()
    expect(group.rotation.y).toBeCloseTo(0)
    expect(mocks.camera?.position.z).toBeCloseTo(3.2)
    wrapper.unmount()
  })

  it('offsets the model right of centre at desktop widths to clear the copy panel', async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn<(query: string) => MediaQueryList>((query) => ({
        matches: query.includes('64em'),
        media: query,
        onchange: null,
        addEventListener: vi.fn<() => void>(),
        removeEventListener: vi.fn<() => void>(),
        addListener: vi.fn<() => void>(),
        removeListener: vi.fn<() => void>(),
        dispatchEvent: vi.fn<() => boolean>(),
      })),
    )
    mocks.loadAsync.mockResolvedValue(makeFakeGLTF())

    const wrapper = mountViewer()
    await flushPromises()
    const group = addedGroup()

    runLoop()
    // 210px boarded offset at the 852px stage height, in world units.
    expect(group.position.x).toBeCloseTo((210 * 2.65) / 852)
    expect(group.position.y).toBeCloseTo(0)
    wrapper.unmount()
  })

  it('lifts and slightly scales down the model at tablet widths to clear the panel band', async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn<(query: string) => MediaQueryList>((query) => ({
        matches: query.includes('48em') && !query.includes('64em'),
        media: query,
        onchange: null,
        addEventListener: vi.fn<() => void>(),
        removeEventListener: vi.fn<() => void>(),
        addListener: vi.fn<() => void>(),
        removeListener: vi.fn<() => void>(),
        dispatchEvent: vi.fn<() => boolean>(),
      })),
    )
    mocks.loadAsync.mockResolvedValue(makeFakeGLTF())

    const wrapper = mountViewer()
    await flushPromises()
    const group = addedGroup()

    runLoop()
    expect(group.position.y).toBeCloseTo((202 * 2.65) / 852)
    expect(group.position.x).toBeCloseTo(0)
    expect(group.scale.x).toBeCloseTo(0.92)
    wrapper.unmount()
  })

  it('disposes model resources and removes the group on unmount', async () => {
    const fake = makeFakeGLTF()
    const geometryDispose = vi.spyOn(fake.geometry, 'dispose')
    const materialDispose = vi.spyOn(fake.material, 'dispose')
    mocks.loadAsync.mockResolvedValue(fake)

    const wrapper = mountViewer()
    await flushPromises()
    const group = addedGroup()

    wrapper.unmount()

    expect(mocks.sceneRemove).toHaveBeenCalledWith(group)
    expect(geometryDispose).toHaveBeenCalled()
    expect(materialDispose).toHaveBeenCalled()
  })
})
