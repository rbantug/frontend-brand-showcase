import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import HomeFeaturedCreations from '@/pages/home/components/HomeFeaturedCreations.vue'

const RouterLinkStub = defineComponent({
  props: {
    to: { type: String, required: true },
  },
  setup(props, { slots }) {
    return () => h('a', { href: props.to }, slots.default?.())
  },
})

function mountFeatured() {
  return mount(HomeFeaturedCreations, { global: { stubs: { RouterLink: RouterLinkStub } } })
}

describe('HomeFeaturedCreations', () => {
  it('renders the section heading as a visually hidden h2', () => {
    const wrapper = mountFeatured()

    expect(wrapper.find('h2').text()).toBe('Featured creations')
  })

  it('renders the dominant and supporting creations from the product data', () => {
    const wrapper = mountFeatured()
    const headings = wrapper.findAll('h3')

    expect(headings.map((heading) => heading.text())).toEqual([
      'Raspberry Noir',
      'Pistachio Rose',
      'Passion Fruit Caramel',
    ])
    expect(wrapper.text()).toContain(
      'Tart raspberry meets the deep, rich intensity of dark chocolate.',
    )
    expect(wrapper.text()).toContain(
      'Delicate rose notes blend with the buttery richness of pistachio.',
    )
    expect(wrapper.text()).toContain('Bright, tangy passion fruit meets smooth, golden caramel.')
    expect(wrapper.text()).not.toContain('Matcha Sesame')
    expect(wrapper.text()).not.toContain('Citrus Ember')
    expect(wrapper.text()).not.toContain('Smoked Tea Caramel')
  })

  it('links each card to its creation detail route', () => {
    const wrapper = mountFeatured()
    const cardLinks = wrapper.findAll('a[href^="/creations/"]')

    expect(cardLinks.map((link) => link.attributes('href'))).toEqual([
      '/creations/raspberry-noir',
      '/creations/pistachio-rose',
      '/creations/passionfruit-caramel',
    ])
  })

  it('renders the main image with the approved alt text for each featured creation', () => {
    const wrapper = mountFeatured()
    const images = wrapper.findAll('img')

    expect(images).toHaveLength(3)
    expect(images.map((image) => image.attributes('alt'))).toEqual([
      'Cracked dark chocolate sphere revealing glossy red raspberry filling, a fresh raspberry beside it',
      'Cluster of dark chocolate pieces with one halved to show pale green filling, pistachios and rose petals scattered beside',
      'Halved faceted dark chocolate dome with golden passion fruit filling, beside a halved passion fruit and a caramel ribbon',
    ])
    for (const image of images) {
      expect(image.attributes('loading')).toBe('lazy')
      expect(image.attributes('src')).toBeTruthy()
    }
    const medias = wrapper.findAll('.home-featured-creations__media')
    expect(medias).toHaveLength(3)
    for (const media of medias) {
      expect(media.attributes('style')).toContain('-thumb')
    }
  })

  it('renders the explore link to the creations collection', () => {
    const wrapper = mountFeatured()
    const exploreLink = wrapper.findAll('a').find((link) => link.text() === 'Explore all creations')

    expect(exploreLink?.attributes('href')).toBe('/creations')
  })
})
