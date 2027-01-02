import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { describe, expect, it } from 'vitest'

import ContactPage from '@/pages/contact/ContactPage.vue'

const RouterLinkStub = defineComponent({
  name: 'RouterLink',
  props: { to: { type: String, required: true } },
  setup(props, { slots }) {
    return () => h('a', { href: props.to }, slots.default?.())
  },
})

function mountContactPage() {
  return mount(ContactPage, {
    global: { stubs: { RouterLink: RouterLinkStub } },
  })
}

describe('ContactPage', () => {
  it('renders the intro copy verbatim', () => {
    const wrapper = mountContactPage()

    expect(wrapper.find('.contact-intro__eyebrow').text()).toBe('GET IN TOUCH')
    expect(wrapper.find('h1').text()).toBe("Let's start a conversation.")
    expect(wrapper.find('.contact-intro__supporting').text()).toBe(
      "Whether you have a custom creation in mind, a collaboration to explore, or simply a question, we'd love to hear from you.",
    )
    wrapper.unmount()
  })

  it('renders the enquiry form fields with boarded labels and required states', () => {
    const wrapper = mountContactPage()

    expect(wrapper.find('.contact-form__heading').text()).toBe('Send us an enquiry')
    expect(wrapper.find('.contact-form__required-note').text()).toBe('* Required fields')
    expect(wrapper.find('label[for="contact-name"]').text()).toBe('Name')
    expect(wrapper.find('label[for="contact-email"]').text()).toBe('Email address')
    expect(wrapper.find('label[for="contact-enquiry-type"]').text()).toBe('Enquiry type')
    expect(wrapper.find('label[for="contact-subject"]').text()).toBe('Subject (optional)')
    expect(wrapper.find('label[for="contact-message"]').text()).toBe('Message')

    for (const selector of [
      '#contact-name',
      '#contact-email',
      '#contact-enquiry-type',
      '#contact-message',
      '#contact-consent',
    ]) {
      expect(wrapper.find(selector).attributes('required')).toBeDefined()
    }
    expect(wrapper.find('#contact-subject').attributes('required')).toBeUndefined()
    expect((wrapper.find('#contact-consent').element as HTMLInputElement).checked).toBe(false)
    wrapper.unmount()
  })

  it('provides the four enquiry types with no preselection', () => {
    const wrapper = mountContactPage()
    const select = wrapper.find('#contact-enquiry-type')

    const options = select.findAll('option')
    expect(options.map((option) => option.text())).toEqual([
      'Select an enquiry type',
      'Custom Chocolate Enquiry',
      'Collaboration',
      'General Question',
      'Other',
    ])
    expect(options[0]?.attributes('value')).toBe('')
    expect((select.element as HTMLSelectElement).value).toBe('')
    wrapper.unmount()
  })

  it('counts message characters against the 2,000 limit and announces near the limit', async () => {
    const wrapper = mountContactPage()
    const textarea = wrapper.find('#contact-message')

    expect(textarea.attributes('maxlength')).toBe('2000')
    expect(wrapper.find('.contact-form__counter').text()).toBe('0 / 2,000')

    await textarea.setValue('Hello')
    expect(wrapper.find('.contact-form__counter').text()).toBe('5 / 2,000')

    await textarea.setValue('a'.repeat(1900))
    expect(wrapper.find('.contact-form__counter').text()).toBe('1,900 / 2,000')
    expect(wrapper.find('.contact-form__live').text()).toContain('100 characters remaining')
    wrapper.unmount()
  })

  it('links the consent copy to the privacy page', () => {
    const wrapper = mountContactPage()

    const privacyLinks = wrapper.findAll('.contact-form__consent-link')
    expect(privacyLinks).toHaveLength(2)
    for (const link of privacyLinks) {
      expect(link.text()).toBe('Privacy Policy')
      expect(link.attributes('href')).toBe('/privacy')
    }
    expect(wrapper.find('.contact-form__consent-note').text()).toContain(
      'Your information will only be used to respond to your enquiry.',
    )
    wrapper.unmount()
  })

  it('renders the packaging photograph with the approved alt text and email alternative', () => {
    const wrapper = mountContactPage()

    const image = wrapper.find('.contact-media__image')
    expect(image.attributes('src')).toContain('cacao-atelier-box-hands-portrait-2')
    expect(image.attributes('alt')).toBe(
      'A gloved hand placing a chocolate into an open box of six chocolates, with a flavour card beside it',
    )

    const emailLink = wrapper.find('.contact-media__email-link')
    expect(emailLink.attributes('href')).toBe('mailto:hello@cacaoatelier.com')
    expect(emailLink.text()).toBe('Write to us at hello@cacaoatelier.com →')
    wrapper.unmount()
  })

  it('starts with all FAQ items collapsed and toggles items independently', async () => {
    const wrapper = mountContactPage()
    const buttons = wrapper.findAll('.contact-faq__button')

    expect(buttons).toHaveLength(6)
    for (const button of buttons) {
      expect(button.attributes('aria-expanded')).toBe('false')
    }
    expect(wrapper.findAll('.contact-faq__panel.is-open')).toHaveLength(0)

    await buttons[0]?.trigger('click')
    expect(buttons[0]?.attributes('aria-expanded')).toBe('true')
    expect(wrapper.findAll('.contact-faq__panel.is-open')).toHaveLength(1)
    expect(wrapper.findAll('.contact-faq__icon')[0]?.text()).toBe('−')

    await buttons[2]?.trigger('click')
    expect(wrapper.findAll('.contact-faq__panel.is-open')).toHaveLength(2)

    await buttons[0]?.trigger('click')
    expect(buttons[0]?.attributes('aria-expanded')).toBe('false')
    expect(buttons[2]?.attributes('aria-expanded')).toBe('true')
    expect(wrapper.findAll('.contact-faq__panel.is-open')).toHaveLength(1)
    wrapper.unmount()
  })

  it('renders the approved FAQ questions and answers verbatim', () => {
    const wrapper = mountContactPage()

    expect(wrapper.find('.contact-faq__eyebrow').text()).toBe('GOOD TO KNOW')
    expect(wrapper.find('.contact-faq__heading').text()).toBe(
      'A few things you might be wondering.',
    )
    expect(wrapper.findAll('.contact-faq__question').map((el) => el.text())).toEqual([
      'Do you accept custom chocolate orders?',
      'Can I request specific flavours or ingredient combinations?',
      'Do you create chocolates for special occasions and events?',
      'How far in advance should I make an enquiry?',
      'Do you accept collaboration proposals?',
      'How will I know if my enquiry has been received?',
    ])
    expect(wrapper.findAll('.contact-faq__answer')[5]?.text()).toBe(
      "Once your enquiry has been submitted successfully, you'll see a confirmation message on this page. If you don't see one, please try again or contact us directly by email.",
    )
    wrapper.unmount()
  })
})
