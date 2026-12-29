import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import HomeClosingCta from '@/pages/home/components/HomeClosingCta.vue'

const RouterLinkStub = defineComponent({
  props: {
    to: { type: String, required: true },
  },
  setup(props, { slots }) {
    return () => h('a', { href: props.to }, slots.default?.())
  },
})

function mountClosingCta() {
  return mount(HomeClosingCta, { global: { stubs: { RouterLink: RouterLinkStub } } })
}

describe('HomeClosingCta', () => {
  it('renders the exact headline as an h2', () => {
    const wrapper = mountClosingCta()

    expect(wrapper.find('h2').text()).toBe('Curiosity tastes different.')
  })

  it('renders the verbatim supporting copy', () => {
    const wrapper = mountClosingCta()

    expect(wrapper.find('p').text()).toBe(
      'Discover unexpected flavour combinations and creations that challenge the familiar.',
    )
  })

  it('renders the button as a link to /creations', () => {
    const wrapper = mountClosingCta()
    const button = wrapper.find('a')

    expect(button.attributes('href')).toBe('/creations')
    expect(button.text()).toBe('Explore our creations')
  })

  it('renders the decorative pattern hidden from assistive technology with no focusable content', () => {
    const wrapper = mountClosingCta()
    const pattern = wrapper.find('.home-closing-cta__pattern')

    expect(pattern.attributes('aria-hidden')).toBe('true')
    expect(pattern.findAll('a, button').length).toBe(0)
    expect(wrapper.findAll('a').length).toBe(1)
  })
})
