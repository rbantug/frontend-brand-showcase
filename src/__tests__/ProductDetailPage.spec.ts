import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { products } from '@/data/products'
import { routes } from '@/router'
import ProductDetailPage from '@/pages/creations/ProductDetailPage.vue'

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

async function mountDetailPage(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  await router.push(path)
  await router.isReady()
  const wrapper = mount(ProductDetailPage, {
    global: { plugins: [router] },
    attachTo: document.body,
  })
  await flushPromises()
  return { router, wrapper }
}

describe('ProductDetailPage', () => {
  beforeEach(() => {
    vi.stubGlobal('Image', MockImage)
    vi.stubGlobal('scrollTo', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders the Raspberry Noir copy panel verbatim from the data', async () => {
    const raspberryNoir = products[0]
    const { wrapper } = await mountDetailPage('/creations/raspberry-noir')

    expect(wrapper.find('h1').text()).toBe('Raspberry Noir')
    expect(wrapper.find('.creation-copy__label').text()).toBe('THE COLLECTION · 01 / 06')
    expect(wrapper.find('.creation-copy__descriptor').text()).toBe(raspberryNoir?.descriptor)
    expect(wrapper.find('.creation-copy__detailed').text()).toBe(raspberryNoir?.detailedDescription)
    expect(wrapper.find('.creation-copy__notes').text()).toBe(
      raspberryNoir?.tastingNotes.join(' · '),
    )
    expect(wrapper.find('.creation-copy__tasting-label').text()).toBe('TASTING NOTES')
    expect(wrapper.find('.creation-carousel__counter').text()).toBe('01 / 03')
    wrapper.unmount()
  })

  it('renders unavailable previous creation at 01 and links next creation', async () => {
    const { wrapper } = await mountDetailPage('/creations/raspberry-noir')

    const previous = wrapper.find('.creation-detail__neighbour--prev')
    expect(previous.element.tagName).toBe('SPAN')
    expect(previous.text()).toContain('(unavailable at 01)')

    const next = wrapper.find('.creation-detail__neighbour--next')
    expect(next.attributes('href')).toBe('/creations/pistachio-rose')
    expect(next.text()).toContain('NEXT CREATION')
    expect(next.text()).toContain('Pistachio Rose')
    wrapper.unmount()
  })

  it('drops long flavour names to the smaller desktop title size', async () => {
    const { wrapper: longNameWrapper } = await mountDetailPage('/creations/smoked-tea-caramel')
    expect(longNameWrapper.find('h1').classes()).toContain('creation-copy__name--long')
    longNameWrapper.unmount()

    const { wrapper: shortNameWrapper } = await mountDetailPage('/creations/raspberry-noir')
    expect(shortNameWrapper.find('h1').classes()).not.toContain('creation-copy__name--long')
    shortNameWrapper.unmount()
  })

  it('renders unavailable next creation at 06 and links previous creation', async () => {
    const { wrapper } = await mountDetailPage('/creations/smoked-tea-caramel')

    const next = wrapper.find('.creation-detail__neighbour--next')
    expect(next.element.tagName).toBe('SPAN')
    expect(next.text()).toContain('(unavailable at 06)')

    const previous = wrapper.find('.creation-detail__neighbour--prev')
    expect(previous.attributes('href')).toBe('/creations/citrus-ember')
    expect(previous.text()).toContain('Citrus Ember')
    expect(wrapper.find('.creation-copy__label').text()).toBe('THE COLLECTION · 06 / 06')
    wrapper.unmount()
  })

  it('resets to slide 01 and the new flavour on creation-to-creation navigation', async () => {
    const { router, wrapper } = await mountDetailPage('/creations/raspberry-noir')

    await wrapper.find('.creation-carousel__button--next').trigger('click')
    await wrapper.find('.creation-carousel__button--next').trigger('click')
    expect(wrapper.find('.creation-carousel__counter').text()).toBe('03 / 03')

    await router.push('/creations/pistachio-rose')
    await flushPromises()

    expect(wrapper.find('h1').text()).toBe('Pistachio Rose')
    expect(wrapper.find('.creation-carousel__counter').text()).toBe('01 / 03')
    expect(wrapper.find('.creation-copy__label').text()).toBe('THE COLLECTION · 02 / 06')
    wrapper.unmount()
  })

  it('renders the shared 404 in place for an unknown slug', async () => {
    const { wrapper } = await mountDetailPage('/creations/does-not-exist')

    expect(wrapper.find('.creation-carousel').exists()).toBe(false)
    expect(wrapper.find('.not-found__sr-title').text()).toBe('404 — Page Not Found')
    expect(wrapper.find('.not-found__heading').text()).toBe('A missing piece in the collection.')
    expect(wrapper.find('.not-found__link').attributes('href')).toBe('/')
    wrapper.unmount()
  })
})
