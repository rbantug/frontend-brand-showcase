import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import HomeHero from '@/pages/home/components/HomeHero.vue'

const RouterLinkStub = defineComponent({
  props: {
    to: { type: String, required: true },
  },
  setup(props, { slots }) {
    return () => h('a', { href: props.to }, slots.default?.())
  },
})

describe('HomeHero', () => {
  it('renders the exact headline as the page h1', () => {
    const wrapper = mount(HomeHero, { global: { stubs: { RouterLink: RouterLinkStub } } })

    expect(wrapper.find('h1').text()).toBe('The unexpected is worth tasting')
  })

  it('renders the hero image with the approved alt text and dimensions', () => {
    const wrapper = mount(HomeHero, { global: { stubs: { RouterLink: RouterLinkStub } } })
    const image = wrapper.find('img')

    expect(image.attributes('alt')).toBe(
      'Dark chocolate spheres and a flowing chocolate ribbon on a pale surface, with scattered cocoa crumbs and a broken piece',
    )
    expect(image.attributes('width')).toBe('1440')
    expect(image.attributes('height')).toBe('804')
    expect(image.attributes('src')).toContain('hero-1k')
    expect(image.attributes('srcset')).toContain('2880w')
    expect(image.attributes('srcset')).toContain('hero-2k')
    expect(image.attributes('sizes')).toBe('100vw')
    expect(image.attributes('fetchpriority')).toBe('high')
    expect(wrapper.find('section').attributes('style')).toContain('hero-1k-thumb')
    expect(image.classes()).not.toContain('is-loaded')
  })

  it('reveals the hero image on load over its blurred thumb', async () => {
    const wrapper = mount(HomeHero, { global: { stubs: { RouterLink: RouterLinkStub } } })
    const image = wrapper.find('img')

    await image.trigger('load')

    expect(image.classes()).toContain('is-loaded')
  })

  it('renders the creations CTA as a link to /creations', () => {
    const wrapper = mount(HomeHero, { global: { stubs: { RouterLink: RouterLinkStub } } })
    const cta = wrapper.find('a')

    expect(cta.attributes('href')).toBe('/creations')
    expect(cta.text()).toBe('Explore our creations')
  })
})
