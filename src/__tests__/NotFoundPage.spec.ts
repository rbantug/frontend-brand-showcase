import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import NotFoundPage from '@/pages/NotFoundPage.vue'

const RouterLinkStub = defineComponent({
  props: {
    to: { type: String, required: true },
  },
  setup(props, { slots }) {
    return () => h('a', { href: props.to }, slots.default?.())
  },
})

describe('NotFoundPage', () => {
  it('renders the approved copy with a visually hidden h1 and visible h2', () => {
    const wrapper = mount(NotFoundPage, { global: { stubs: { RouterLink: RouterLinkStub } } })

    expect(wrapper.find('h1').text()).toBe('404 — Page Not Found')
    expect(wrapper.find('.not-found__eyebrow').text()).toBe('A LITTLE DETOUR')
    expect(wrapper.find('h2').text()).toBe('A missing piece in the collection.')
    expect(wrapper.find('.not-found__description').text()).toBe(
      "This page seems to be elsewhere. Let's take you back to something worth discovering.",
    )
    wrapper.unmount()
  })

  it('renders the recovery link to home as the only link', () => {
    const wrapper = mount(NotFoundPage, { global: { stubs: { RouterLink: RouterLinkStub } } })
    const links = wrapper.findAll('a')

    expect(links).toHaveLength(1)
    expect(links[0]?.attributes('href')).toBe('/')
    expect(links[0]?.text()).toContain('BACK TO HOME')
    wrapper.unmount()
  })

  it('renders the numeral artwork hidden from assistive technology with no focusable content', () => {
    const wrapper = mount(NotFoundPage, { global: { stubs: { RouterLink: RouterLinkStub } } })
    const artwork = wrapper.find('.not-found__artwork')

    expect(artwork.attributes('aria-hidden')).toBe('true')
    expect(artwork.findAll('.not-found__numeral').map((el) => el.text())).toEqual(['4', '0', '4'])
    expect(artwork.findAll('a, button').length).toBe(0)
    wrapper.unmount()
  })
})
