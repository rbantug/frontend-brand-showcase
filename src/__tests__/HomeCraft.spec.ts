import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import HomeCraft from '@/pages/home/components/HomeCraft.vue'

describe('HomeCraft', () => {
  it('renders the exact headline as an h2', () => {
    const wrapper = mount(HomeCraft)

    expect(wrapper.find('h2').text()).toBe('Crafted with Passion. Refined with Purpose.')
  })

  it('renders the verbatim body copy', () => {
    const wrapper = mount(HomeCraft)

    expect(wrapper.find('p').text()).toBe(
      'Our chocolatiers are passionate about all things cacao, bringing curiosity, care, and dedication to every creation. From selecting the finest ingredients to the final finishing touches, every step is thoughtfully and meticulously carried out to ensure each chocolate is crafted to perfection.',
    )
  })

  it('renders the craft image with the approved alt text, dimensions and lazy loading', () => {
    const wrapper = mount(HomeCraft)
    const image = wrapper.find('img')

    expect(image.attributes('alt')).toBe(
      'A chocolatier in a white uniform, cap, mask and black gloves sorting cacao beans spread on a tray, a bowl of beans beside them',
    )
    expect(image.attributes('width')).toBe('1440')
    expect(image.attributes('height')).toBe('1284')
    expect(image.attributes('src')).toContain('craft-img-1')
    expect(image.attributes('loading')).toBe('lazy')
    expect(wrapper.find('.home-craft__media').attributes('style')).toContain('craft-img-1-thumb')
    expect(image.classes()).not.toContain('is-loaded')
  })

  it('reveals the craft image on load over its blurred thumb', async () => {
    const wrapper = mount(HomeCraft)
    const image = wrapper.find('img')

    await image.trigger('load')

    expect(image.classes()).toContain('is-loaded')
  })
})
