<script setup lang="ts">
import { usePageMetadata } from '@/composables/usePageMetadata'
import PrivacyContentsNav from '@/pages/privacy/components/PrivacyContentsNav.vue'
import PrivacyDocument from '@/pages/privacy/components/PrivacyDocument.vue'

const lastUpdated = '27 December 2026'

usePageMetadata({
  title: 'Privacy Policy',
  description:
    'Your privacy matters. This Privacy Policy explains what information Cacao Atelier may collect, how it may be used, and the choices available to you when interacting with us.',
  path: '/privacy',
})
</script>

<template>
  <div class="privacy-page">
    <section class="privacy-intro" aria-label="Introduction">
      <div class="privacy-intro__inner">
        <p class="privacy-intro__eyebrow">CACAO ATELIER / PRIVACY</p>
        <h1 class="privacy-intro__heading">Privacy Policy</h1>
        <p class="privacy-intro__supporting">
          Your privacy matters. This Privacy Policy explains what information Cacao Atelier may
          collect, how it may be used, and the choices available to you when interacting with us.
        </p>
        <p class="privacy-intro__date">Last updated: {{ lastUpdated }}</p>
      </div>
    </section>

    <div class="privacy__document-inner">
      <PrivacyContentsNav />
      <PrivacyDocument />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../../assets/scss/variables' as *;

.privacy-page {
  margin-inline: calc(50% - 50vw);
  background: $color-ivory;
  color: $color-deep-cocoa;
}

.privacy-intro {
  background: $color-deep-cocoa;
}

.privacy-intro__inner {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 48px 24px 72px;
}

.privacy-intro__eyebrow {
  margin: 0;
  color: $color-rose;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.5;
}

.privacy-intro__heading {
  margin: 16px 0 0;
  color: $color-cream;
  font-family: $font-family-display;
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.12;
}

.privacy-intro__supporting {
  margin: 24px 0 0;
  color: $color-supporting-on-dark;
  font-size: 1.125rem;
  line-height: 1.5;
}

.privacy-intro__date {
  margin: 16px 0 0;
  color: $color-supporting-on-dark;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.5;
}

.privacy__document-inner {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 32px 24px 49px;
}

@media (min-width: 48em) {
  .privacy-intro__inner {
    padding: 64px 48px 55px;
  }

  .privacy-intro__heading {
    font-size: 3.25rem;
  }

  .privacy-intro__supporting {
    margin-top: 15px;
  }

  .privacy-intro__date {
    margin-top: 16px;
  }

  .privacy__document-inner {
    padding: 48px 48px 49px;
  }
}

@media (min-width: 64em) {
  .privacy-intro__inner {
    padding: 96px 96px;
  }

  .privacy-intro__heading {
    font-size: 4.5rem;
  }

  .privacy-intro__supporting {
    margin-top: 24px;
    max-width: 820px;
    font-size: 1.25rem;
  }

  .privacy-intro__date {
    margin-top: 20px;
  }

  .privacy__document-inner {
    display: grid;
    grid-template-columns: 352px 1fr;
    gap: 96px;
    padding: 80px 96px 80px;
  }
}
</style>
