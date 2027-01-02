import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import HomePhilosophy from '@/pages/home/components/HomePhilosophy.vue'

describe('HomePhilosophy', () => {
  it('renders the exact headline as an h2', () => {
    const wrapper = mount(HomePhilosophy)

    expect(wrapper.find('h2').text()).toBe('Beyond the Expected.')
  })

  it('renders the verbatim body copy', () => {
    const wrapper = mount(HomePhilosophy)

    expect(wrapper.find('p').text()).toBe(
      'We create made-to-order chocolates that turn unexpected flavours into unique experiences. Thoughtfully crafted for each client, every creation is an opportunity to make someone feel truly special.',
    )
  })
})
