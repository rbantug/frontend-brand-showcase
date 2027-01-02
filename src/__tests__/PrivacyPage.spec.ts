import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { privacySections } from '@/data/privacySections'
import PrivacyPage from '@/pages/privacy/PrivacyPage.vue'

function mountPrivacyPage() {
  return mount(PrivacyPage, { attachTo: document.body })
}

describe('PrivacyPage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('renders the intro with the last-updated constant', () => {
    const wrapper = mountPrivacyPage()

    expect(wrapper.find('.privacy-intro__eyebrow').text()).toBe('CACAO ATELIER / PRIVACY')
    expect(wrapper.find('h1').text()).toBe('Privacy Policy')
    expect(wrapper.find('.privacy-intro__supporting').text()).toBe(
      'Your privacy matters. This Privacy Policy explains what information Cacao Atelier may collect, how it may be used, and the choices available to you when interacting with us.',
    )
    expect(wrapper.find('.privacy-intro__date').text()).toBe('Last updated: 27 December 2026')
    wrapper.unmount()
  })

  it('renders all fifteen sections with matching ids and mailto-free contact addresses', () => {
    const wrapper = mountPrivacyPage()

    for (const section of privacySections) {
      const element = wrapper.find(`#${section.id}`)
      expect(element.exists()).toBe(true)
      expect(element.find('h2').text()).toBe(`${section.number}. ${section.title}`)
      expect(element.find('h2').attributes('tabindex')).toBe('-1')
    }

    expect(wrapper.findAll('h3').map((el) => el.text())).toEqual([
      '2.1 Information You Provide',
      '2.2 Technical Information Processed by Our Hosting Provider',
      '2.3 Sensitive Personal Information',
      '7.1 Essential Technologies',
      '7.2 Optional Technologies',
      '7.3 Managing Cookies',
    ])

    const bodyText = wrapper.find('.privacy-document').text()
    expect(bodyText).toContain('privacy@cacaoatelier.com')
    expect(wrapper.findAll('a[href^="mailto:privacy@"]')).toHaveLength(0)
    wrapper.unmount()
  })

  it('renders the desktop sidebar with fifteen links and the first item active by default', () => {
    const wrapper = mountPrivacyPage()
    const links = wrapper.findAll('.privacy-nav__link')

    expect(links).toHaveLength(15)
    expect(links.map((link) => link.text())).toEqual(
      privacySections.map((s) => `${s.number} ${s.title}`),
    )
    expect(links[0]?.attributes('href')).toBe('#introduction')
    expect(links[0]?.classes()).toContain('is-active')
    expect(links[0]?.attributes('aria-current')).toBe('true')
    expect(links[1]?.classes()).not.toContain('is-active')
    wrapper.unmount()
  })

  it('toggles the compact dropdown with aria-expanded and the plus/minus icon', async () => {
    const wrapper = mountPrivacyPage()
    const button = wrapper.find('.privacy-nav__control')

    expect(button.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('#privacy-dropdown-panel').exists()).toBe(false)
    expect(wrapper.find('.privacy-nav__control-icon').text()).toBe('+')

    await button.trigger('click')
    expect(button.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('#privacy-dropdown-panel').exists()).toBe(true)
    expect(wrapper.findAll('.privacy-nav__panel-link')).toHaveLength(15)
    expect(wrapper.find('.privacy-nav__control-icon').text()).toBe('−')

    await button.trigger('click')
    expect(button.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('#privacy-dropdown-panel').exists()).toBe(false)
    wrapper.unmount()
  })

  it('closes the dropdown on Escape and returns focus to the control button', async () => {
    const wrapper = mountPrivacyPage()
    const button = wrapper.find('.privacy-nav__control')

    await button.trigger('click')
    expect(wrapper.find('#privacy-dropdown-panel').exists()).toBe(true)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await flushPromises()

    expect(wrapper.find('#privacy-dropdown-panel').exists()).toBe(false)
    expect(document.activeElement).toBe(button.element)
    wrapper.unmount()
  })

  it('closes the dropdown on an outside press but not on presses inside it', async () => {
    const wrapper = mountPrivacyPage()

    await wrapper.find('.privacy-nav__control').trigger('click')
    expect(wrapper.find('#privacy-dropdown-panel').exists()).toBe(true)

    const panelLink = wrapper.find('.privacy-nav__panel-link')
    panelLink.element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    expect(wrapper.find('#privacy-dropdown-panel').exists()).toBe(true)

    document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    await flushPromises()
    expect(wrapper.find('#privacy-dropdown-panel').exists()).toBe(false)
    wrapper.unmount()
  })

  it('closes and focuses the heading when a dropdown item is selected', async () => {
    const wrapper = mountPrivacyPage()

    await wrapper.find('.privacy-nav__control').trigger('click')
    await wrapper.findAll('.privacy-nav__panel-link')[6]?.trigger('click')
    await flushPromises()

    expect(wrapper.find('#privacy-dropdown-panel').exists()).toBe(false)
    expect(document.activeElement).toBe(
      wrapper.find('#cookies-and-similar-technologies h2').element,
    )
    expect(window.location.hash).toBe('#cookies-and-similar-technologies')
    wrapper.unmount()
  })

  it('refreshes the cursor over the new element once scrolling settles after selection', async () => {
    const wrapper = mountPrivacyPage()
    const target = wrapper.find('#data-retention p').element
    Object.defineProperty(document, 'elementFromPoint', {
      configurable: true,
      value: vi.fn<() => Element | null>(() => target),
    })
    const moves: MouseEvent[] = []
    const onMove = (event: Event) => moves.push(event as MouseEvent)
    document.addEventListener('mousemove', onMove)

    try {
      await wrapper.find('.privacy-nav__control').trigger('click')
      await wrapper.findAll('.privacy-nav__panel-link')[8]?.trigger('click', {
        clientX: 120,
        clientY: 340,
      })
      await flushPromises()

      window.dispatchEvent(new Event('scrollend'))
      await flushPromises()

      const lastMove = moves[moves.length - 1]
      expect(lastMove?.clientX).toBe(120)
      expect(lastMove?.clientY).toBe(340)
      // Root cursor is forced to text for one frame (Gecko recalc), then restored.
      expect(document.documentElement.style.cursor).toBe('text')
      await new Promise((resolve) => requestAnimationFrame(resolve))
      expect(document.documentElement.style.cursor).toBe('')
    } finally {
      document.removeEventListener('mousemove', onMove)
      Reflect.deleteProperty(document, 'elementFromPoint')
    }
    wrapper.unmount()
  })

  it('marks the section in view as active during scroll (scroll-spy)', async () => {
    const wrapper = mountPrivacyPage()

    // jsdom reports every section at top=0; emulate the §07 heading having
    // scrolled above the activation line while §06 remains below it.
    const rectSpy = vi
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockImplementation(function (this: Element) {
        const id = this.id
        const index = privacySections.findIndex((s) => s.id === id)
        const viewportIndex = privacySections.findIndex(
          (s) => s.id === 'cookies-and-similar-technologies',
        )
        const top =
          index === -1 ? 9999 : index < viewportIndex ? -50 : viewportIndex === index ? 40 : 400
        return {
          x: 0,
          y: top,
          width: 800,
          height: 100,
          top,
          right: 800,
          bottom: top + 100,
          left: 0,
          toJSON: () => {},
        } as DOMRect
      })

    window.dispatchEvent(new Event('scroll'))
    await flushPromises()
    await new Promise((resolve) => requestAnimationFrame(resolve))
    await flushPromises()

    const activeLinks = wrapper.findAll('.privacy-nav__link.is-active')
    expect(activeLinks).toHaveLength(1)
    expect(activeLinks[0]?.text()).toBe('07 Cookies and Similar Technologies')
    expect(wrapper.find('.privacy-nav__control').attributes('aria-label')).toBe(
      'On this page · 07 Cookies and Similar Technologies',
    )
    rectSpy.mockRestore()
    wrapper.unmount()
  })

  it('renders the closing section and back-to-top link', () => {
    const wrapper = mountPrivacyPage()

    const section15 = wrapper.find('#about-this-policy')
    expect(section15.classes()).toContain('privacy-section--muted')
    expect(section15.text()).toContain('fictional brand created for portfolio')

    const backToTop = wrapper.find('.privacy-document__back-to-top-link')
    expect(backToTop.text()).toBe('Back to top ↑')
    expect(backToTop.attributes('href')).toBe('#introduction')
    wrapper.unmount()
  })
})
