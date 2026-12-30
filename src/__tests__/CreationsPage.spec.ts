import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { products } from '@/data/products'
import CreationsPage from '@/pages/creations/CreationsPage.vue'

const RouterLinkStub = defineComponent({
  props: {
    to: { type: String, required: true },
  },
  setup(props, { slots }) {
    return () => h('a', { href: props.to }, slots.default?.())
  },
})

function mountCreationsPage() {
  return mount(CreationsPage, { global: { stubs: { RouterLink: RouterLinkStub } } })
}

describe('CreationsPage', () => {
  it('renders the exact intro copy with the heading as the page h1', () => {
    const wrapper = mountCreationsPage()

    expect(wrapper.find('.creations__eyebrow').text()).toBe('THE COLLECTION')
    expect(wrapper.find('h1').text()).toBe('A World of Unexpected Flavours.')
    expect(wrapper.find('.creations__supporting').text()).toBe(
      'An exploration of cacao, creativity and unexpected pairings. Each creation brings together distinctive ingredients and thoughtful craftsmanship to create something worth discovering.',
    )
  })

  it('renders all six creations in collection order with numbers, names, pairs and descriptions from the data', () => {
    const wrapper = mountCreationsPage()

    expect(wrapper.findAll('h2').map((heading) => heading.text())).toEqual(
      products.map((product) => product.name),
    )
    expect(wrapper.findAll('.creation-gallery-item__number').map((el) => el.text())).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
    ])
    expect(wrapper.findAll('.creation-gallery-item__pair').map((el) => el.text())).toEqual([
      'DARK CHOCOLATE / RASPBERRY',
      'PISTACHIO / ROSE',
      'PASSION FRUIT / CARAMEL',
      'MATCHA / TOASTED SESAME',
      'CITRUS / DARK CHOCOLATE',
      'SMOKED TEA / SALTED CARAMEL',
    ])
    expect(wrapper.findAll('.creation-gallery-item__description').map((el) => el.text())).toEqual(
      products.map((product) => product.descriptor),
    )
  })

  it('links each creation call to action to its detail route', () => {
    const wrapper = mountCreationsPage()
    const ctas = wrapper.findAll('a')

    expect(ctas).toHaveLength(6)
    expect(ctas.map((cta) => cta.attributes('href'))).toEqual(
      products.map((product) => `/creations/${product.slug}`),
    )
    for (const [index, cta] of ctas.entries()) {
      expect(cta.text()).toBe('Discover the creation')
      expect(cta.attributes('aria-label')).toContain(products[index]?.name ?? '')
    }
  })

  it('renders each main image with the approved alt text and lazy loading', () => {
    const wrapper = mountCreationsPage()
    const images = wrapper.findAll('img')

    expect(images).toHaveLength(6)
    expect(images.map((image) => image.attributes('alt'))).toEqual(
      products.map((product) => product.images.main.alt),
    )
    for (const image of images) {
      expect(image.attributes('loading')).toBe('lazy')
      expect(image.attributes('src')).toBeTruthy()
    }
    const medias = wrapper.findAll('.creation-gallery-item__media')
    expect(medias).toHaveLength(6)
    for (const media of medias) {
      expect(media.attributes('style')).toContain('-thumb')
    }
  })

  it('provides a 2k srcset candidate for the full-width final image', () => {
    const wrapper = mountCreationsPage()
    const images = wrapper.findAll('img')
    const fullwidthImage = images[5]

    expect(fullwidthImage?.attributes('srcset')).toContain('2880w')
    expect(fullwidthImage?.attributes('srcset')).toContain('1440w')
  })
})
