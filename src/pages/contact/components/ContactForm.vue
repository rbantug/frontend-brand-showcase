<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

const messageLimit = 2000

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
</script>

<template>
  <!--
    CRM-02: form UI only. Validation and HubSpot submission arrive in
    CRM-03; novalidate + prevented submit keep this interim state inert.
  -->
  <form class="contact-form" novalidate @submit.prevent>
    <div class="contact-form__heading-row">
      <h2 class="contact-form__heading">Send us an enquiry</h2>
      <p class="contact-form__required-note">* Required fields</p>
    </div>

    <div class="contact-form__fields">
      <div class="contact-form__field">
        <label class="contact-form__label" for="contact-name">Name</label>
        <input
          id="contact-name"
          v-model="name"
          class="contact-form__input"
          type="text"
          name="name"
          autocomplete="name"
          required
          aria-required="true"
        />
      </div>

      <div class="contact-form__field">
        <label class="contact-form__label" for="contact-email">Email address</label>
        <input
          id="contact-email"
          v-model="email"
          class="contact-form__input"
          type="email"
          name="email"
          autocomplete="email"
          required
          aria-required="true"
        />
      </div>

      <div class="contact-form__field">
        <label class="contact-form__label" for="contact-enquiry-type">Enquiry type</label>
        <div class="contact-form__select-wrap">
          <select
            id="contact-enquiry-type"
            v-model="enquiryType"
            class="contact-form__input contact-form__select"
            :class="{ 'is-placeholder': enquiryType === '' }"
            name="enquiry_type"
            required
            aria-required="true"
          >
            <option value="" disabled selected hidden>Select an enquiry type</option>
            <option v-for="option in enquiryOptions" :key="option" :value="option">
              {{ option }}
            </option>
          </select>
          <span class="contact-form__chevron" aria-hidden="true">▾</span>
        </div>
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
        <label class="contact-form__label" for="contact-message">Message</label>
        <textarea
          id="contact-message"
          v-model="message"
          class="contact-form__input contact-form__textarea"
          name="message"
          :maxlength="messageLimit"
          required
          aria-required="true"
          aria-describedby="contact-message-counter"
        ></textarea>
        <p id="contact-message-counter" class="contact-form__counter">{{ messageCount }}</p>
        <p class="contact-form__live" aria-live="polite" aria-atomic="true">
          {{ limitAnnouncement }}
        </p>
      </div>
    </div>

    <div class="contact-form__consent">
      <label class="contact-form__consent-label" for="contact-consent">
        <input
          id="contact-consent"
          v-model="consent"
          class="contact-form__checkbox"
          type="checkbox"
          name="consent"
          required
          aria-required="true"
        />
        <span>
          I have read and agree to the
          <RouterLink class="contact-form__consent-link" to="/privacy">Privacy Policy</RouterLink>
          and consent to Cacao Atelier using my information to respond to my enquiry.
        </span>
      </label>
      <p class="contact-form__consent-note">
        Your information will only be used to respond to your enquiry. Read our
        <RouterLink class="contact-form__consent-link" to="/privacy">Privacy Policy</RouterLink>
        for details.
      </p>
    </div>

    <button class="contact-form__submit" type="submit">SEND ENQUIRY</button>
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
