import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { products } from '@/data/products'
import type { Product } from '@/data/products'
import CreationCarousel from '@/pages/creations/components/CreationCarousel.vue'

// The real viewer entry mounts a TresGL canvas, which jsdom cannot run;
// stub the lazily imported module so carousel tests only assert wiring.
vi.mock('@/pages/creations/components/Creation3DViewer.vue', async () => {
  const { defineComponent, h } = await import('vue')
  return {
    default: defineComponent({
      name: 'Creation3DViewer',
      props: {
        modelPath: { type: String, default: '' },
        posterPath: { type: String, default: '' },
        isActive: { type: Boolean, default: false },
      },
      setup(props) {
        return () =>
          h('div', {
            class: 'creation-3d-viewer-stub',
            'data-poster': props.posterPath,
            'data-model': props.modelPath,
            'data-active': String(props.isActive),
          })
      },
    }),
  }
})

class MockImage {
  onload: (() => void) | null = null
  onerror: (() => void) | null = null
  srcset = ''
  sizes = ''
  private source = ''

  set src(value: string) {
    this.source = value
    queueMicrotask(() => this.onload?.())
  }

  get src() {
    return this.source
  }
}

const raspberryNoir: Product = (() => {
  const found = products.find((product) => product.slug === 'raspberry-noir')
  if (!found) throw new Error('Expected raspberry-noir fixture product')
  return found
})()

function mountCarousel() {
  return mount(CreationCarousel, {
    props: { product: raspberryNoir },
  })
}

function counterText(wrapper: ReturnType<typeof mountCarousel>) {
  return wrapper.find('.creation-carousel__counter').text()
}

function stubWebGLAvailable(available: boolean) {
  return vi
    .spyOn(HTMLCanvasElement.prototype, 'getContext')
    .mockImplementation((() =>
      available ? {} : null) as typeof HTMLCanvasElement.prototype.getContext)
}

describe('CreationCarousel', () => {
  beforeEach(() => {
    vi.stubGlobal('Image', MockImage)
    // Default: no WebGL (jsdom), so slide 04 is omitted as in prerender.
    stubWebGLAvailable(false)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('shows the loading overlay on entry until photographs are preloaded', async () => {
    const wrapper = mountCarousel()

    expect(wrapper.find('.creation-carousel__overlay').exists()).toBe(true)
    expect(wrapper.find('.creation-carousel__overlay-message').text()).toBe(
      'PREPARING THE EXPERIENCE',
    )

    await flushPromises()
    await new Promise((resolve) => setTimeout(resolve, 550))
    await flushPromises()

    expect(wrapper.find('.creation-carousel__overlay').exists()).toBe(false)
    wrapper.unmount()
  })

  it('starts on slide 01 of 03 with PREV disabled and announces the slide', async () => {
    const wrapper = mountCarousel()
    await flushPromises()

    expect(counterText(wrapper)).toBe('01 / 03')
    expect(wrapper.find('.creation-carousel__live').text()).toBe('Slide 1 of 3')
    expect(wrapper.find('.creation-carousel__button--prev').attributes('disabled')).toBeDefined()
    expect(wrapper.find('.creation-carousel__button--next').attributes('disabled')).toBeUndefined()
    wrapper.unmount()
  })

  it('advances and retreats without looping, dimming controls at the boundaries', async () => {
    const wrapper = mountCarousel()
    await flushPromises()

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    expect(counterText(wrapper)).toBe('02 / 03')
    expect(wrapper.find('.creation-carousel__live').text()).toBe('Slide 2 of 3')
    expect(wrapper.find('.creation-carousel__button--prev').attributes('disabled')).toBeUndefined()

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    expect(counterText(wrapper)).toBe('03 / 03')
    expect(wrapper.find('.creation-carousel__button--next').attributes('disabled')).toBeDefined()

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    expect(counterText(wrapper)).toBe('03 / 03')

    await wrapper.find('.creation-carousel__button--prev').trigger('click')
    expect(counterText(wrapper)).toBe('02 / 03')
    wrapper.unmount()
  })

  it('shows the approved alt text for the active slide only', async () => {
    const wrapper = mountCarousel()
    await flushPromises()

    const activeAlt = () =>
      wrapper
        .findAll('.creation-carousel__slide.is-active img')
        .map((image) => image.attributes('alt'))

    expect(activeAlt()).toEqual([raspberryNoir?.images.main.alt])

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    expect(activeAlt()).toEqual([raspberryNoir?.images.additional.alt])

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    expect(activeAlt()).toEqual([raspberryNoir?.images.macro.alt])
    wrapper.unmount()
  })

  it('navigates with arrow keys only when focus is inside the carousel region', async () => {
    const wrapper = mountCarousel()
    await flushPromises()
    const region = wrapper.find('.creation-carousel')

    document.body.dispatchEvent(
      new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
    )
    await flushPromises()
    expect(counterText(wrapper)).toBe('01 / 03')

    await region.trigger('keydown', { key: 'ArrowRight' })
    expect(counterText(wrapper)).toBe('02 / 03')

    await wrapper.find('.creation-carousel__button--next').trigger('keydown', {
      key: 'ArrowRight',
    })
    expect(counterText(wrapper)).toBe('03 / 03')

    await region.trigger('keydown', { key: 'ArrowLeft' })
    expect(counterText(wrapper)).toBe('02 / 03')
    wrapper.unmount()
  })

  it('changes slide on touch swipe', async () => {
    const wrapper = mountCarousel()
    await flushPromises()
    const region = wrapper.find('.creation-carousel')

    const start = new Event('touchstart')
    Object.defineProperty(start, 'changedTouches', { value: [{ clientX: 300 }] })
    region.element.dispatchEvent(start)
    const end = new Event('touchend')
    Object.defineProperty(end, 'changedTouches', { value: [{ clientX: 100 }] })
    region.element.dispatchEvent(end)
    await flushPromises()

    expect(counterText(wrapper)).toBe('02 / 03')
    wrapper.unmount()
  })

  it('shows blurred thumbs behind slides and reveals each image on load', async () => {
    const wrapper = mountCarousel()
    await flushPromises()

    const slides = wrapper.findAll('.creation-carousel__slide')
    expect(slides).toHaveLength(3)
    for (const slide of slides) {
      expect(slide.attributes('style')).toContain('-thumb')
    }

    const firstImage = wrapper.find('.creation-carousel__image')
    expect(firstImage.classes()).not.toContain('is-loaded')
    await firstImage.trigger('load')
    expect(firstImage.classes()).toContain('is-loaded')
    wrapper.unmount()
  })

  it('clears the media failure state when the slide image loads', async () => {
    const wrapper = mountCarousel()
    await flushPromises()

    const firstImage = wrapper.find('.creation-carousel__image')
    await firstImage.trigger('error')
    expect(wrapper.find('.creation-carousel__failure').exists()).toBe(true)
    expect(wrapper.find('.creation-carousel__failure-message').text()).toBe('MEDIA COULD NOT LOAD')

    await firstImage.trigger('load')
    expect(wrapper.find('.creation-carousel__failure').exists()).toBe(false)
    expect(firstImage.classes()).toContain('is-loaded')
    wrapper.unmount()
  })

  it('provides 1k and 2k srcset candidates for every slide', async () => {
    const wrapper = mountCarousel()
    await flushPromises()

    const images = wrapper.findAll('img')
    expect(images).toHaveLength(3)
    for (const image of images) {
      expect(image.attributes('srcset')).toContain('1440w')
      expect(image.attributes('srcset')).toContain('2880w')
      expect(image.attributes('sizes')).toBe('100vw')
    }
    wrapper.unmount()
  })

  it('omits slide 04 entirely when WebGL is unavailable', async () => {
    const wrapper = mountCarousel()
    await flushPromises()

    expect(counterText(wrapper)).toBe('01 / 03')
    expect(wrapper.findAll('.creation-carousel__slide')).toHaveLength(3)
    expect(wrapper.find('.creation-3d-viewer-stub').exists()).toBe(false)

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    await wrapper.find('.creation-carousel__button--next').trigger('click')
    expect(counterText(wrapper)).toBe('03 / 03')
    expect(wrapper.find('.creation-carousel__button--next').attributes('disabled')).toBeDefined()
    wrapper.unmount()
  })

  it('adds slide 04 with the data-wired poster and mounts the viewer only on entry when WebGL is available', async () => {
    stubWebGLAvailable(true)
    const wrapper = mountCarousel()
    await flushPromises()

    expect(counterText(wrapper)).toBe('01 / 04')
    expect(wrapper.findAll('.creation-carousel__slide')).toHaveLength(4)

    // Viewer entry is lazy: not mounted until slide 04 is entered.
    expect(wrapper.find('.creation-3d-viewer-stub').exists()).toBe(false)

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    await wrapper.find('.creation-carousel__button--next').trigger('click')
    expect(wrapper.find('.creation-3d-viewer-stub').exists()).toBe(false)

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    await flushPromises()

    expect(counterText(wrapper)).toBe('04 / 04')
    expect(wrapper.find('.creation-carousel__live').text()).toBe('Slide 4 of 4')
    expect(wrapper.find('.creation-carousel__button--next').attributes('disabled')).toBeDefined()

    const viewer = wrapper.find('.creation-3d-viewer-stub')
    expect(viewer.exists()).toBe(true)
    expect(viewer.attributes('data-poster')).toBe(raspberryNoir?.posterPath)
    expect(viewer.attributes('data-model')).toBe(raspberryNoir?.modelPath)
    expect(viewer.attributes('data-active')).toBe('true')
    wrapper.unmount()
  })

  it('disables carousel swipe on slide 04 so the viewer owns touch gestures', async () => {
    stubWebGLAvailable(true)
    const wrapper = mountCarousel()
    await flushPromises()

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    await wrapper.find('.creation-carousel__button--next').trigger('click')
    await wrapper.find('.creation-carousel__button--next').trigger('click')
    await flushPromises()
    expect(counterText(wrapper)).toBe('04 / 04')

    const region = wrapper.find('.creation-carousel')
    const start = new Event('touchstart')
    Object.defineProperty(start, 'changedTouches', { value: [{ clientX: 300 }] })
    region.element.dispatchEvent(start)
    const end = new Event('touchend')
    Object.defineProperty(end, 'changedTouches', { value: [{ clientX: 100 }] })
    region.element.dispatchEvent(end)

    // PREV remains tap-only and still works from slide 04.
    expect(counterText(wrapper)).toBe('04 / 04')
    await wrapper.find('.creation-carousel__button--prev').trigger('click')
    expect(counterText(wrapper)).toBe('03 / 04')
    wrapper.unmount()
  })
})
