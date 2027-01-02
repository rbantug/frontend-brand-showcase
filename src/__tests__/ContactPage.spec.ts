import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import ContactPage from '@/pages/contact/ContactPage.vue'

const RouterLinkStub = defineComponent({
  name: 'RouterLink',
  props: { to: { type: String, required: true } },
  setup(props, { slots }) {
    return () => h('a', { href: props.to }, slots.default?.())
  },
})

function mountContactPage(options: { attach?: boolean } = {}) {
  return mount(ContactPage, {
    attachTo: options.attach ? document.body : undefined,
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
    expect(wrapper.find('label[for="contact-name"]').text()).toBe('Name*')
    expect(wrapper.find('label[for="contact-email"]').text()).toBe('Email address*')
    expect(wrapper.find('label[for="contact-enquiry-type"]').text()).toBe('Enquiry type*')
    expect(wrapper.find('label[for="contact-subject"]').text()).toBe('Subject (optional)')
    expect(wrapper.find('label[for="contact-message"]').text()).toBe('Message*')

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

describe('ContactPage submission (CRM-03)', () => {
  const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>()

  beforeEach(() => {
    vi.stubEnv('VITE_HUBSPOT_PORTAL_ID', 'portal-123')
    vi.stubEnv('VITE_HUBSPOT_FORM_GUID', 'guid-456')
    vi.stubEnv('VITE_HUBSPOT_TIMEOUT_MS', '10000')
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  async function fillValidForm(wrapper: ReturnType<typeof mountContactPage>) {
    await wrapper.find('#contact-name').setValue('Mary Jane Watson')
    await wrapper.find('#contact-email').setValue('mary@example.com')
    await wrapper.find('#contact-enquiry-type').setValue('Custom Chocolate Enquiry')
    await wrapper.find('#contact-subject').setValue('Wedding')
    await wrapper.find('#contact-message').setValue('Hello there')
    await wrapper.find('#contact-consent').setValue(true)
  }

  function lastPayload(): {
    fields: Array<{ name: string; value: string }>
    context: { pageUri: string; pageName: string }
  } {
    const [, init] = fetchMock.mock.calls[fetchMock.mock.calls.length - 1] as [string, RequestInit]
    return JSON.parse(String(init.body))
  }

  it('shows the approved empty-field errors on submit and focuses the first invalid field', async () => {
    const wrapper = mountContactPage({ attach: true })

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(fetchMock).not.toHaveBeenCalled()
    expect(wrapper.find('#contact-name-error').text()).toBe('Please enter your name.')
    expect(wrapper.find('#contact-email-error').text()).toBe('Please enter your email address.')
    expect(wrapper.find('#contact-enquiry-type-error').text()).toBe(
      'Please select an enquiry type.',
    )
    expect(wrapper.find('#contact-message-error').text()).toBe('Please enter a message.')
    expect(wrapper.find('#contact-consent-error').text()).toBe(
      'Please confirm you have read and agree to the Privacy Policy.',
    )
    expect(wrapper.find('#contact-name').attributes('aria-invalid')).toBe('true')
    expect(wrapper.find('#contact-name').attributes('aria-describedby')).toBe('contact-name-error')
    expect(document.activeElement).toBe(wrapper.find('#contact-name').element)
    wrapper.unmount()
  })

  it('uses the invalid-format variant for a malformed email and clears errors per field when corrected', async () => {
    const wrapper = mountContactPage({ attach: true })
    await fillValidForm(wrapper)
    await wrapper.find('#contact-email').setValue('not-an-email')

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('#contact-email-error').text()).toBe('Please enter a valid email address.')
    expect(wrapper.find('#contact-name-error').exists()).toBe(false)
    expect(document.activeElement).toBe(wrapper.find('#contact-email').element)

    await wrapper.find('#contact-email').setValue('mary@example.com')
    expect(wrapper.find('#contact-email-error').exists()).toBe(false)
    wrapper.unmount()
  })

  it('clears an individual empty-field error when that field is corrected', async () => {
    const wrapper = mountContactPage({ attach: true })

    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(wrapper.find('#contact-name-error').exists()).toBe(true)

    await wrapper.find('#contact-name').setValue('Mary')
    expect(wrapper.find('#contact-name-error').exists()).toBe(false)
    expect(wrapper.find('#contact-email-error').exists()).toBe(true)
    wrapper.unmount()
  })

  it('submits the CRM-01 mapping, then replaces the form with the focused success message', async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 204 } as Response)
    const wrapper = mountContactPage({ attach: true })
    await fillValidForm(wrapper)

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(
      'https://api.hsforms.com/submissions/v3/integration/submit/portal-123/guid-456',
    )
    expect(init.method).toBe('POST')
    expect(lastPayload().fields).toEqual([
      { name: 'firstname', value: 'Mary' },
      { name: 'lastname', value: 'Jane Watson' },
      { name: 'email', value: 'mary@example.com' },
      { name: 'enquiry_type', value: 'Custom Chocolate' },
      { name: 'subject', value: 'Wedding' },
      { name: 'message', value: 'Hello there' },
    ])
    expect(lastPayload().context.pageName).toBe('Contact | Cacao Atelier')

    const success = wrapper.find('.contact-form__success')
    expect(success.text()).toBe(
      "Thank you for reaching out. Your enquiry has been received. We'll be in touch soon.",
    )
    expect(wrapper.find('#contact-name').exists()).toBe(false)
    expect(document.activeElement).toBe(success.element)
    wrapper.unmount()
  })

  it('omits the optional subject and an empty last name from the payload', async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 204 } as Response)
    const wrapper = mountContactPage({ attach: true })
    await wrapper.find('#contact-name').setValue('Mary')
    await wrapper.find('#contact-email').setValue('mary@example.com')
    await wrapper.find('#contact-enquiry-type').setValue('Other')
    await wrapper.find('#contact-message').setValue('Hello')
    await wrapper.find('#contact-consent').setValue(true)

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(lastPayload().fields.map((field) => field.name)).toEqual([
      'firstname',
      'email',
      'enquiry_type',
      'message',
    ])
    wrapper.unmount()
  })

  it('disables the button as SENDING… while in flight and prevents duplicate submissions', async () => {
    let resolveFetch: (value: Response) => void = () => {}
    fetchMock.mockReturnValue(
      new Promise<Response>((resolve) => {
        resolveFetch = resolve
      }),
    )
    const wrapper = mountContactPage({ attach: true })
    await fillValidForm(wrapper)

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    const button = wrapper.find('.contact-form__submit')
    expect(button.text()).toBe('SENDING…')
    expect(button.attributes('disabled')).toBeDefined()

    await wrapper.find('form').trigger('submit')
    expect(fetchMock).toHaveBeenCalledTimes(1)

    resolveFetch({ ok: true, status: 204 } as Response)
    await flushPromises()
    expect(wrapper.find('.contact-form__success').exists()).toBe(true)
    wrapper.unmount()
  })

  it('shows the definite-failure banner on HTTP errors, preserves input, and retry succeeds', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: false, status: 400 } as Response)
      .mockResolvedValueOnce({ ok: true, status: 204 } as Response)
    const wrapper = mountContactPage({ attach: true })
    await fillValidForm(wrapper)

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    const banner = wrapper.find('.contact-form__banner--failure')
    expect(banner.exists()).toBe(true)
    expect(banner.text()).toBe(
      "We couldn't send your enquiry. Please try again or contact us by email.",
    )
    expect((wrapper.find('#contact-name').element as HTMLInputElement).value).toBe(
      'Mary Jane Watson',
    )
    expect(wrapper.find('.contact-form__submit').text()).toBe('SEND ENQUIRY')
    expect(wrapper.find('.contact-form__submit').attributes('disabled')).toBeUndefined()

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('.contact-form__banner--failure').exists()).toBe(false)
    expect(wrapper.find('.contact-form__success').exists()).toBe(true)
    wrapper.unmount()
  })

  it('treats HTTP 5xx responses as definite failures', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 503 } as Response)
    const wrapper = mountContactPage({ attach: true })
    await fillValidForm(wrapper)

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('.contact-form__banner--failure').exists()).toBe(true)
    expect(wrapper.find('.contact-form__banner--uncertain').exists()).toBe(false)
    wrapper.unmount()
  })

  it('shows the uncertain banner on timeout and on network failure', async () => {
    fetchMock.mockRejectedValue(
      Object.assign(new Error('The operation was aborted'), { name: 'AbortError' }),
    )
    const wrapper = mountContactPage({ attach: true })
    await fillValidForm(wrapper)

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    const banner = wrapper.find('.contact-form__banner--uncertain')
    expect(banner.exists()).toBe(true)
    expect(banner.text()).toBe(
      "We couldn't confirm whether your enquiry was received. Please contact us by email before trying again.",
    )
    expect((wrapper.find('#contact-message').element as HTMLTextAreaElement).value).toBe(
      'Hello there',
    )

    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))
    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(wrapper.find('.contact-form__banner--uncertain').exists()).toBe(true)
    wrapper.unmount()
  })
})
