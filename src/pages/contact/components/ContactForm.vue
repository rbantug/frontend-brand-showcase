<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

const messageLimit = 2000
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const defaultTimeoutMs = 10000

const name = ref('')
const email = ref('')
const enquiryType = ref('')
const subject = ref('')
const message = ref('')
const consent = ref(false)

const enquiryOptions = [
  'Custom Chocolate Enquiry',
  'Collaboration',
  'General Question',
  'Other',
] as const

// CRM-01 mapping: HubSpot's internal value for the first option is
// "Custom Chocolate" (label differs, value immutable there); the other
// three internal values match their labels.
const enquiryTypeValues: Record<string, string> = {
  'Custom Chocolate Enquiry': 'Custom Chocolate',
}

const messageCount = computed(() => `${message.value.length.toLocaleString('en-GB')} / 2,000`)
const remaining = computed(() => messageLimit - message.value.length)

// Screen-reader announcement only near the limit (100/50/10/0 remain),
// so the live region does not chatter on every keystroke.
const limitAnnouncement = ref('')
watch(remaining, (value) => {
  if ([100, 50, 10, 0].includes(value)) {
    limitAnnouncement.value =
      value === 0 ? 'You have reached the 2,000 character limit.' : `${value} characters remaining.`
  }
})

// --- Validation (CRM-03): submit-only, approved microcopy -----------------
type FieldKey = 'name' | 'email' | 'enquiryType' | 'message' | 'consent'

const fieldOrder: FieldKey[] = ['name', 'email', 'enquiryType', 'message', 'consent']
const fieldElementIds: Record<FieldKey, string> = {
  name: 'contact-name',
  email: 'contact-email',
  enquiryType: 'contact-enquiry-type',
  message: 'contact-message',
  consent: 'contact-consent',
}

const errors = ref<Partial<Record<FieldKey, string>>>({})

function validateForm(): Partial<Record<FieldKey, string>> {
  const next: Partial<Record<FieldKey, string>> = {}
  if (!name.value.trim()) next.name = 'Please enter your name.'
  if (!email.value.trim()) {
    next.email = 'Please enter your email address.'
  } else if (!emailPattern.test(email.value.trim())) {
    next.email = 'Please enter a valid email address.'
  }
  if (!enquiryType.value) next.enquiryType = 'Please select an enquiry type.'
  if (!message.value.trim()) next.message = 'Please enter a message.'
  if (!consent.value) next.consent = 'Please confirm you have read and agree to the Privacy Policy.'
  return next
}

function clearErrorWhenValid(key: FieldKey, isValid: boolean) {
  if (isValid && errors.value[key]) {
    const next = { ...errors.value }
    delete next[key]
    errors.value = next
  }
}

watch(name, (value) => clearErrorWhenValid('name', value.trim() !== ''))
watch(email, (value) => clearErrorWhenValid('email', emailPattern.test(value.trim())))
watch(enquiryType, (value) => clearErrorWhenValid('enquiryType', value !== ''))
watch(message, (value) => clearErrorWhenValid('message', value.trim() !== ''))
watch(consent, (value) => clearErrorWhenValid('consent', value))

// --- Submission state machine ---------------------------------------------
type SubmissionState = 'idle' | 'sending' | 'success' | 'failure' | 'uncertain'

const submissionState = ref<SubmissionState>('idle')
const isSending = computed(() => submissionState.value === 'sending')
const isSuccess = computed(() => submissionState.value === 'success')
const successMessageRef = ref<HTMLElement | null>(null)

function configuredTimeoutMs(): number {
  const parsed = Number(import.meta.env.VITE_HUBSPOT_TIMEOUT_MS)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : defaultTimeoutMs
}

function buildPayload() {
  const [firstName, ...rest] = name.value.trim().split(/\s+/)
  const fields = [
    { name: 'firstname', value: firstName ?? '' },
    ...(rest.length > 0 ? [{ name: 'lastname', value: rest.join(' ') }] : []),
    { name: 'email', value: email.value.trim() },
    {
      name: 'enquiry_type',
      value: enquiryTypeValues[enquiryType.value] ?? enquiryType.value,
    },
    ...(subject.value.trim() ? [{ name: 'subject', value: subject.value.trim() }] : []),
    { name: 'message', value: message.value.trim() },
  ]
  return {
    fields,
    context: {
      pageUri: window.location.href,
      pageName: document.title || 'Contact | Cacao Atelier',
    },
  }
}

function resetFormFields() {
  name.value = ''
  email.value = ''
  enquiryType.value = ''
  subject.value = ''
  message.value = ''
  consent.value = false
  errors.value = {}
}

async function submitForm() {
  if (submissionState.value === 'sending') return
  submissionState.value = 'idle'

  const validation = validateForm()
  errors.value = validation
  const firstInvalid = fieldOrder.find((key) => validation[key])
  if (firstInvalid) {
    await nextTick()
    document.getElementById(fieldElementIds[firstInvalid])?.focus()
    return
  }

  const portalId = import.meta.env.VITE_HUBSPOT_PORTAL_ID
  const formGuid = import.meta.env.VITE_HUBSPOT_FORM_GUID
  if (!portalId || !formGuid) {
    submissionState.value = 'failure'
    return
  }

  submissionState.value = 'sending'
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), configuredTimeoutMs())
  try {
    const response = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
        signal: controller.signal,
      },
    )
    window.clearTimeout(timer)
    if (response.ok) {
      resetFormFields()
      submissionState.value = 'success'
      await nextTick()
      successMessageRef.value?.focus()
    } else {
      // HubSpot explicitly responded: the enquiry was not accepted.
      submissionState.value = 'failure'
    }
  } catch {
    window.clearTimeout(timer)
    // Timeout or network failure: receipt is unconfirmed, so the visitor
    // is directed to email rather than retrying blindly.
    submissionState.value = 'uncertain'
  }
}
</script>

<template>
  <form class="contact-form" novalidate @submit.prevent="submitForm">
    <div class="contact-form__heading-row">
      <h2 class="contact-form__heading">Send us an enquiry</h2>
      <p v-if="!isSuccess" class="contact-form__required-note">* Required fields</p>
    </div>

    <div
      v-if="submissionState === 'failure'"
      class="contact-form__banner contact-form__banner--failure"
      role="alert"
    >
      <p class="contact-form__banner-text">
        We couldn't send your enquiry. Please try again or contact us by email.
      </p>
    </div>
    <div
      v-else-if="submissionState === 'uncertain'"
      class="contact-form__banner contact-form__banner--uncertain"
      role="alert"
    >
      <p class="contact-form__banner-text">
        We couldn't confirm whether your enquiry was received. Please contact us by email before
        trying again.
      </p>
    </div>

    <div v-if="isSuccess" class="contact-form__success-wrap">
      <p ref="successMessageRef" class="contact-form__success" tabindex="-1" role="status">
        Thank you for reaching out. Your enquiry has been received. We'll be in touch soon.
      </p>
    </div>

    <div v-if="!isSuccess" class="contact-form__fields">
      <div class="contact-form__field">
        <label class="contact-form__label" for="contact-name"
          >Name<span aria-hidden="true">*</span></label
        >
        <input
          id="contact-name"
          v-model="name"
          class="contact-form__input"
          :class="{ 'is-invalid': !!errors.name }"
          type="text"
          name="name"
          autocomplete="name"
          required
          aria-required="true"
          :aria-invalid="errors.name ? 'true' : undefined"
          :aria-describedby="errors.name ? 'contact-name-error' : undefined"
        />
        <p v-if="errors.name" id="contact-name-error" class="contact-form__error">
          {{ errors.name }}
        </p>
      </div>

      <div class="contact-form__field">
        <label class="contact-form__label" for="contact-email"
          >Email address<span aria-hidden="true">*</span></label
        >
        <input
          id="contact-email"
          v-model="email"
          class="contact-form__input"
          :class="{ 'is-invalid': !!errors.email }"
          type="email"
          name="email"
          autocomplete="email"
          required
          aria-required="true"
          :aria-invalid="errors.email ? 'true' : undefined"
          :aria-describedby="errors.email ? 'contact-email-error' : undefined"
        />
        <p v-if="errors.email" id="contact-email-error" class="contact-form__error">
          {{ errors.email }}
        </p>
      </div>

      <div class="contact-form__field">
        <label class="contact-form__label" for="contact-enquiry-type"
          >Enquiry type<span aria-hidden="true">*</span></label
        >
        <div class="contact-form__select-wrap">
          <select
            id="contact-enquiry-type"
            v-model="enquiryType"
            class="contact-form__input contact-form__select"
            :class="{
              'is-placeholder': enquiryType === '',
              'is-invalid': !!errors.enquiryType,
            }"
            name="enquiry_type"
            required
            aria-required="true"
            :aria-invalid="errors.enquiryType ? 'true' : undefined"
            :aria-describedby="errors.enquiryType ? 'contact-enquiry-type-error' : undefined"
          >
            <option value="" disabled selected hidden>Select an enquiry type</option>
            <option v-for="option in enquiryOptions" :key="option" :value="option">
              {{ option }}
            </option>
          </select>
          <span class="contact-form__chevron" aria-hidden="true">▾</span>
        </div>
        <p v-if="errors.enquiryType" id="contact-enquiry-type-error" class="contact-form__error">
          {{ errors.enquiryType }}
        </p>
      </div>

      <div class="contact-form__field">
        <label class="contact-form__label" for="contact-subject">Subject (optional)</label>
        <input
          id="contact-subject"
          v-model="subject"
          class="contact-form__input"
          type="text"
          name="subject"
        />
      </div>

      <div class="contact-form__field">
        <label class="contact-form__label" for="contact-message"
          >Message<span aria-hidden="true">*</span></label
        >
        <textarea
          id="contact-message"
          v-model="message"
          class="contact-form__input contact-form__textarea"
          :class="{ 'is-invalid': !!errors.message }"
          name="message"
          :maxlength="messageLimit"
          required
          aria-required="true"
          :aria-invalid="errors.message ? 'true' : undefined"
          :aria-describedby="
            errors.message
              ? 'contact-message-counter contact-message-error'
              : 'contact-message-counter'
          "
        ></textarea>
        <p v-if="errors.message" id="contact-message-error" class="contact-form__error">
          {{ errors.message }}
        </p>
        <p id="contact-message-counter" class="contact-form__counter">{{ messageCount }}</p>
        <p class="contact-form__live" aria-live="polite" aria-atomic="true">
          {{ limitAnnouncement }}
        </p>
      </div>
    </div>

    <div v-if="!isSuccess" class="contact-form__consent">
      <label class="contact-form__consent-label" for="contact-consent">
        <input
          id="contact-consent"
          v-model="consent"
          class="contact-form__checkbox"
          :class="{ 'is-invalid': !!errors.consent }"
          type="checkbox"
          name="consent"
          required
          aria-required="true"
          :aria-invalid="errors.consent ? 'true' : undefined"
          :aria-describedby="errors.consent ? 'contact-consent-error' : undefined"
        />
        <span>
          I have read and agree to the
          <RouterLink class="contact-form__consent-link" to="/privacy">Privacy Policy</RouterLink>
          and consent to Cacao Atelier using my information to respond to my enquiry.<span
            aria-hidden="true"
            >*</span
          >
        </span>
      </label>
      <p class="contact-form__consent-note">
        Your information will only be used to respond to your enquiry. Read our
        <RouterLink class="contact-form__consent-link" to="/privacy">Privacy Policy</RouterLink>
        for details.
      </p>
      <p v-if="errors.consent" id="contact-consent-error" class="contact-form__consent-error">
        {{ errors.consent }}
      </p>
    </div>

    <button v-if="!isSuccess" class="contact-form__submit" type="submit" :disabled="isSending">
      {{ isSending ? 'SENDING…' : 'SEND ENQUIRY' }}
    </button>
  </form>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

.contact-form {
  --field-height: 48px;
  --message-height: 110px;

  padding: 16px;
  color: $color-espresso;
}

.contact-form__heading {
  margin: 0;
  color: $color-deep-cocoa;
  font-family: $font-family-display;
  font-size: 1.75rem;
  font-weight: 500;
  line-height: 1.2;
}

.contact-form__required-note {
  margin: 6px 0 0;
  color: $color-muted-on-light;
  font-size: 0.75rem;
  line-height: 1.2;
}

.contact-form__fields {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
}

.contact-form__label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.2;
}

.contact-form__input.is-invalid,
.contact-form__checkbox.is-invalid {
  border-color: $color-form-error;
  border-width: 1.5px;
}

.contact-form__error {
  margin: 2px 0 0;
  color: $color-form-error;
  font-size: 0.75rem;
  line-height: 1.2;
}

.contact-form__banner {
  display: flex;
  align-items: center;
  min-height: 64px;
  margin: 10px 0 20px;
  padding: 14px 16px;
  border: 1px solid;

  &--failure {
    border-color: $color-form-error;
    background: $color-form-error-bg;
  }

  &--uncertain {
    border-color: $color-form-warning-stroke;
    background: $color-form-warning-bg;
  }
}

.contact-form__banner-text {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.4;

  .contact-form__banner--failure & {
    color: $color-form-error-text;
  }

  .contact-form__banner--uncertain & {
    color: $color-form-warning-text;
  }
}

.contact-form__success-wrap {
  margin-top: 16px;
}

.contact-form__success {
  margin: 0;
  color: $color-deep-cocoa;
  font-family: $font-family-display;
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.3;

  &:focus {
    outline: none;
  }
}

.contact-form__input {
  transition: 200ms;
  box-sizing: border-box;
  width: 100%;
  height: var(--field-height);
  padding: 0 16px;
  border: 1px solid $color-input-stroke;
  border-radius: 0;
  background: #ffffff;
  color: $color-espresso;
  font-family: $font-family-sans;
  font-size: 1rem;
  line-height: 1.2;

  @include mixins.focus-ring($color-espresso);
}

.contact-form__select-wrap {
  position: relative;
}

.contact-form__select {
  appearance: none;
  padding-right: 44px;

  &.is-placeholder {
    color: $color-muted-on-light;
  }

  option {
    color: $color-espresso;
  }
}

.contact-form__chevron {
  position: absolute;
  top: 50%;
  right: 12px;
  width: 20px;
  transform: translateY(-50%);
  color: $color-muted-on-light;
  font-size: 0.9375rem;
  line-height: 1;
  text-align: center;
  pointer-events: none;
}

.contact-form__textarea {
  height: var(--message-height);
  padding-block: 12px;
  resize: vertical;
}

.contact-form__counter {
  margin: 6px 0 0;
  color: $color-muted-on-light;
  font-size: 0.75rem;
  line-height: 1.2;
  text-align: right;
}

.contact-form__live {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.contact-form__consent {
  margin-top: 6px;
}

.contact-form__consent-label {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-height: 44px;
  padding-block: 6px;
  font-size: 0.8125rem;
  line-height: 1.5;
  cursor: pointer;
}

.contact-form__checkbox {
  appearance: none;
  flex: none;
  width: 20px;
  height: 20px;
  margin: 2px 0 0;
  border: 1px solid $color-input-stroke;
  border-radius: 0;
  background: #ffffff;
  cursor: pointer;

  @include mixins.focus-ring($color-espresso);

  &:checked {
    border-color: $color-espresso;
    background: $color-espresso;
  }

  &:checked::after {
    display: block;
    color: $color-cream;
    font-size: 0.8125rem;
    line-height: 18px;
    text-align: center;
    content: '✓';
  }
}

.contact-form__consent-link {
  color: inherit;
  text-decoration: none;

  @include mixins.text-link-hover($color-dark-terracotta);
  @include mixins.focus-ring($color-espresso);
}

.contact-form__consent-note {
  margin: 6px 0 0 32px;
  color: $color-muted-on-light;
  font-size: 0.75rem;
  line-height: 1.5;
}

.contact-form__consent-error {
  margin: 19px 0 0;
  color: $color-form-error;
  font-size: 0.75rem;
  line-height: 1.2;
}

.contact-form__submit {
  transition: 200ms;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 200px;
  max-width: 100%;
  height: 52px;
  margin-top: 24px;
  padding: 0 24px;
  border: 1.5px solid $color-espresso;
  border-radius: 0;
  background: $color-cream;
  color: $color-deep-cocoa;
  font-family: $font-family-sans;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 1px;
  line-height: 1.2;
  cursor: pointer;

  @include mixins.focus-ring($color-espresso);

  &:hover {
    background: $color-rose;
  }

  &:active {
    border-color: $color-deep-cocoa;
    background: $color-espresso;
    color: $color-cream;
  }

  &:disabled {
    opacity: 0.55;
    cursor: default;

    &:hover {
      background: $color-cream;
    }
  }
}

@media (min-width: 48em) {
  .contact-form {
    --message-height: 120px;

    padding: 24px 24px 34px;
  }

  .contact-form__heading {
    font-size: 1.875rem;
  }

  .contact-form__fields {
    margin-top: 18px;
  }

  .contact-form__success-wrap {
    margin-top: 15px;
  }

  .contact-form__consent {
    margin-top: 8px;
  }

  .contact-form__submit {
    width: 220px;
    margin-top: 31px;
  }
}

@media (min-width: 64em) {
  .contact-form {
    --field-height: 52px;
    --message-height: 144px;

    padding: 32px 24px 40px;
  }

  .contact-form__heading-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24px;
  }

  .contact-form__heading {
    font-size: 2rem;
  }

  .contact-form__required-note {
    margin: 12px 0 0;
    white-space: nowrap;
  }

  .contact-form__fields {
    gap: 20px;
    margin-top: 22px;
  }

  .contact-form__success-wrap {
    margin-top: 22px;
  }

  .contact-form__success {
    font-size: 1.875rem;
  }

  .contact-form__consent {
    margin-top: 22px;
  }

  .contact-form__consent-note {
    margin-top: 10px;
  }

  .contact-form__submit {
    width: 280px;
    height: 56px;
    margin-top: 29px;
  }
}
</style>
