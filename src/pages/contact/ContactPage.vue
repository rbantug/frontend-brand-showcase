<script setup lang="ts">
import { usePageMetadata } from '@/composables/usePageMetadata'
import ContactFaq from '@/pages/contact/components/ContactFaq.vue'
import ContactForm from '@/pages/contact/components/ContactForm.vue'
import ContactMedia from '@/pages/contact/components/ContactMedia.vue'

usePageMetadata({
  title: 'Contact',
  description:
    'Have a custom chocolate creation in mind, a collaboration to explore, or a question? Get in touch with Cacao Atelier.',
  path: '/contact',
})
</script>

<template>
  <div class="contact-page">
    <section class="contact-intro" aria-label="Introduction">
      <div class="contact-intro__inner">
        <p class="contact-intro__eyebrow">GET IN TOUCH</p>
        <h1 class="contact-intro__heading">Let's start a conversation.</h1>
        <p class="contact-intro__supporting">
          Whether you have a custom creation in mind, a collaboration to explore, or simply a
          question, we'd love to hear from you.
        </p>
      </div>
    </section>

    <section class="contact-main" aria-label="Contact Cacao Atelier">
      <div class="contact-main__inner">
        <ContactForm class="contact-main__form" />
        <ContactMedia class="contact-main__media" />
      </div>
    </section>

    <ContactFaq />
  </div>
</template>

<style scoped lang="scss">
@use '../../assets/scss/variables' as *;

.contact-page {
  margin-inline: calc(50% - 50vw);
  background: $color-ivory;
  color: $color-deep-cocoa;
}

.contact-intro__inner {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 32px 16px 31px;
}

.contact-intro__eyebrow {
  margin: 0;
  color: $color-dark-terracotta;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 2px;
  line-height: 1.2;
}

.contact-intro__heading {
  margin: 11px 0 0;
  font-family: $font-family-display;
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.15;
}

.contact-intro__supporting {
  margin: 18px 0 0;
  color: $color-cocoa;
  font-size: 0.9375rem;
  line-height: 1.5;
}

.contact-main {
  background: $color-rose;
}

.contact-main__inner {
  display: grid;
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding-block: 16px 0;
}

.contact-main__form {
  margin-inline: 16px;
  border: 1px solid $color-ivory-field-stroke;
  background: $color-cream;
}

.contact-main__media {
  min-width: 0;
}

@media (min-width: 48em) {
  .contact-intro__inner {
    padding: 64px 48px 44px;
  }

  .contact-intro__heading {
    font-size: 2.75rem;
  }

  .contact-intro__supporting {
    margin-top: 15px;
    font-size: 1rem;
  }

  .contact-main__inner {
    grid-template-columns: 1fr 1fr;
    padding-block: 0;
  }

  .contact-main__form {
    grid-column: 2;
    grid-row: 1;
    margin-inline: 0;
    border-width: 0 0 0 1px;
  }

  .contact-main__media {
    grid-column: 1;
    grid-row: 1;
  }
}

@media (min-width: 64em) {
  .contact-intro__inner {
    padding: 80px 96px 38px;
  }

  .contact-intro__heading {
    margin-top: 13px;
    font-size: 3.25rem;
  }

  .contact-intro__supporting {
    margin-top: 18px;
    max-width: 620px;
  }
}
</style>
