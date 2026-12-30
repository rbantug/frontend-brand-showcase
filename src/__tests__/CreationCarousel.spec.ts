import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { products } from '@/data/products'
import type { Product } from '@/data/products'
import CreationCarousel from '@/pages/creations/components/CreationCarousel.vue'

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

describe('CreationCarousel', () => {
  beforeEach(() => {
    vi.stubGlobal('Image', MockImage)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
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
})
