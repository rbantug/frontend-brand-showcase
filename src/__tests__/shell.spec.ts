import { defineComponent, h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

import AppLayout from '@/components/layout/AppLayout.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'

const RouterLinkStub = defineComponent({
  props: {
    to: { type: String, required: true },
  },
  setup(props, { slots }) {
    return () => h('a', { href: props.to }, slots.default?.())
  },
})

interface MediaListener {
  callback: (event: { matches: boolean }) => void
}

function stubMatchMedia() {
  const listeners: MediaListener[] = []
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: (_event: string, callback: MediaListener['callback']) => {
      listeners.push({ callback })
    },
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }))
  return listeners
}

describe('SiteHeader mobile navigation', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  function mountHeader() {
    stubMatchMedia()
    return mount(SiteHeader, {
      global: { stubs: { RouterLink: RouterLinkStub } },
      attachTo: document.body,
    })
  }

  it('toggles the disclosure panel with aria-expanded', async () => {
    const wrapper = mountHeader()
    const toggle = wrapper.find('button[aria-controls="mobile-navigation"]')

    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('#mobile-navigation').exists()).toBe(false)

    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(wrapper.findAll('#mobile-navigation a').map((link) => link.attributes('href'))).toEqual([
      '/creations',
      '/contact',
    ])

    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('#mobile-navigation').exists()).toBe(false)
    wrapper.unmount()
  })

  it('closes on Escape and returns focus to the toggle button', async () => {
    const wrapper = mountHeader()
    const toggle = wrapper.find('button[aria-controls="mobile-navigation"]')

    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')

    document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()

    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(toggle.element)
    wrapper.unmount()
  })

  it('closes on outside press and on link activation', async () => {
    const wrapper = mountHeader()
    const toggle = wrapper.find('button[aria-controls="mobile-navigation"]')

    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')

    document.body.dispatchEvent(new window.PointerEvent('pointerdown', { bubbles: true }))
    await nextTick()
    expect(toggle.attributes('aria-expanded')).toBe('false')

    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')

    await wrapper.find('#mobile-navigation a').trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })

  it('closes when the viewport reaches the tablet breakpoint', async () => {
    const listeners = stubMatchMedia()
    const wrapper = mount(SiteHeader, {
      global: { stubs: { RouterLink: RouterLinkStub } },
      attachTo: document.body,
    })
    const toggle = wrapper.find('button[aria-controls="mobile-navigation"]')

    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')

    for (const listener of listeners) {
      listener.callback({ matches: true })
    }
    await nextTick()

    expect(toggle.attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })
})

describe('AppLayout not-found treatment', () => {
  const DummyPage = defineComponent({
    setup: () => () => h('div', 'Page'),
  })

  function mountLayout() {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', name: 'home', component: DummyPage },
        { path: '/creations', name: 'creations', component: DummyPage },
        { path: '/creations/:slug', name: 'product-detail', component: DummyPage },
        {
          path: '/:pathMatch(.*)*',
          name: 'not-found',
          component: DummyPage,
          meta: { isNotFound: true },
        },
      ],
    })
    const wrapper = mount(AppLayout, {
      global: { plugins: [router] },
      slots: { default: () => h('div', 'Content') },
    })
    return { router, wrapper }
  }

  it('renders the light header and footer on content routes', async () => {
    const { router, wrapper } = mountLayout()
    await router.push('/')

    expect(wrapper.find('footer').exists()).toBe(true)
    expect(wrapper.find('header').classes()).not.toContain('site-header--dark')
    wrapper.unmount()
  })

  it('renders the dark header without a footer on the not-found route', async () => {
    const { router, wrapper } = mountLayout()
    await router.push('/missing-page')

    expect(wrapper.find('footer').exists()).toBe(false)
    expect(wrapper.find('header').classes()).toContain('site-header--dark')
    wrapper.unmount()
  })

  it('renders the creation detail header with the shared footer on a valid creation route', async () => {
    const { router, wrapper } = mountLayout()
    await router.push('/creations/raspberry-noir')

    expect(wrapper.find('.creation-detail-header').exists()).toBe(true)
    expect(wrapper.find('.site-header').exists()).toBe(false)
    const backLink = wrapper.find('.creation-detail-header__back-link')
    expect(backLink.exists()).toBe(true)
    expect(backLink.text()).toBe('BACK TO CREATIONS')
    expect(wrapper.find('footer').exists()).toBe(true)
    wrapper.unmount()
  })

  it('renders the dark header without a footer for an unknown creation slug', async () => {
    const { router, wrapper } = mountLayout()
    await router.push('/creations/does-not-exist')

    expect(wrapper.find('.creation-detail-header').exists()).toBe(false)
    expect(wrapper.find('footer').exists()).toBe(false)
    expect(wrapper.find('header').classes()).toContain('site-header--dark')
    wrapper.unmount()
  })
})
