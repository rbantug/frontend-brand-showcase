<script setup lang="ts">
import { ref } from 'vue'

interface FaqItem {
  question: string
  answer: string
}

const faqItems: FaqItem[] = [
  {
    question: 'Do you accept custom chocolate orders?',
    answer:
      'Yes. Cacao Atelier creates chocolates on a made-to-order basis and welcomes enquiries for bespoke creations. Each project is discussed individually to understand your vision and determine how we can bring it to life.',
  },
  {
    question: 'Can I request specific flavours or ingredient combinations?',
    answer:
      "Absolutely. You can share flavour ideas, preferred ingredients, or combinations you'd like to explore. We'll discuss their compatibility and availability with you.",
  },
  {
    question: 'Do you create chocolates for special occasions and events?',
    answer:
      'Cacao Atelier welcomes enquiries for weddings, corporate gifting, celebrations, and other special occasions. Each request is considered individually based on its requirements, scale, and availability.',
  },
  {
    question: 'How far in advance should I make an enquiry?',
    answer:
      'We recommend getting in touch as early as possible. The time needed to develop a creation depends on its complexity and the details of your enquiry.',
  },
  {
    question: 'Do you accept collaboration proposals?',
    answer:
      "We're always open to exploring thoughtful collaborations. Tell us a little about your idea, the people involved, and what you have in mind. We'll review your proposal and get back to you.",
  },
  {
    question: 'How will I know if my enquiry has been received?',
    answer:
      "Once your enquiry has been submitted successfully, you'll see a confirmation message on this page. If you don't see one, please try again or contact us directly by email.",
  },
]

const openIndexes = ref<Set<number>>(new Set())

function isOpen(index: number): boolean {
  return openIndexes.value.has(index)
}

function toggleItem(index: number) {
  const next = new Set(openIndexes.value)
  if (next.has(index)) {
    next.delete(index)
  } else {
    next.add(index)
  }
  openIndexes.value = next
}
</script>

<template>
  <section class="contact-faq" aria-label="Frequently asked questions">
    <div class="contact-faq__inner">
      <div class="contact-faq__heading-block">
        <p class="contact-faq__eyebrow">GOOD TO KNOW</p>
        <h2 class="contact-faq__heading">A few things you might be wondering.</h2>
      </div>

      <div class="contact-faq__accordion">
        <div v-for="(item, index) in faqItems" :key="item.question" class="contact-faq__item">
          <h3 class="contact-faq__question-heading">
            <button
              :id="`contact-faq-button-${index}`"
              class="contact-faq__button"
              type="button"
              :aria-expanded="isOpen(index)"
              :aria-controls="`contact-faq-panel-${index}`"
              @click="toggleItem(index)"
            >
              <span class="contact-faq__question">{{ item.question }}</span>
              <span class="contact-faq__icon" aria-hidden="true">{{
                isOpen(index) ? '−' : '+'
              }}</span>
            </button>
          </h3>
          <div
            :id="`contact-faq-panel-${index}`"
            class="contact-faq__panel"
            :class="{ 'is-open': isOpen(index) }"
            role="region"
            :aria-labelledby="`contact-faq-button-${index}`"
          >
            <div class="contact-faq__panel-inner">
              <p class="contact-faq__answer">{{ item.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

.contact-faq {
  // Pull the footer directly against this page, cancelling the
  // padding-bottom AppLayout applies to <main> (4rem, 5rem from 48em).
  margin-bottom: -4rem;
  padding-bottom: 49px;
  background: $color-ivory;
  color: $color-deep-cocoa;
}

.contact-faq__inner {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 32px 16px 0;
}

.contact-faq__eyebrow {
  margin: 0;
  color: $color-dark-terracotta;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 2px;
  line-height: 1.2;
}

.contact-faq__heading {
  margin: 11px 0 0;
  font-family: $font-family-display;
  font-size: 1.875rem;
  font-weight: 500;
  line-height: 1.15;
}

.contact-faq__accordion {
  margin-top: 10px;
}

.contact-faq__question-heading {
  margin: 0;
}

.contact-faq__button {
  transition: 200ms;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  min-height: 76px;
  padding: 12px 0;
  border: 0;
  border-bottom: 1px solid $color-ivory-field-stroke;
  background: transparent;
  color: $color-deep-cocoa;
  font-family: $font-family-sans;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;

  @include mixins.focus-ring($color-espresso);

  &:hover {
    color: $color-dark-terracotta;
  }
}

.contact-faq__icon {
  flex: none;
  width: 44px;
  color: $color-dark-terracotta;
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.2;
  text-align: center;
}

.contact-faq__panel {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition:
    grid-template-rows 0.35s ease,
    visibility 0.35s;

  &.is-open {
    grid-template-rows: 1fr;
    visibility: visible;
    transition:
      grid-template-rows 0.35s ease,
      visibility 0s;
  }
}

.contact-faq__panel-inner {
  min-height: 0;
  overflow: hidden;
}

.contact-faq__answer {
  margin: 0;
  padding: 5px 0 10px;
  color: $color-cocoa;
  font-size: 0.9375rem;
  line-height: 1.5;
}

@media (min-width: 48em) {
  .contact-faq {
    margin-bottom: -5rem;
  }

  .contact-faq__inner {
    padding: 32px 48px 0;
  }

  .contact-faq__heading {
    font-size: 2.25rem;
  }

  .contact-faq__accordion {
    margin-top: 72px;
  }

  .contact-faq__button {
    min-height: 64px;
  }
}

@media (min-width: 64em) {
  .contact-faq {
    padding-bottom: 93px;
  }

  .contact-faq__inner {
    display: grid;
    grid-template-columns: 400px 1fr;
    gap: 84px;
    padding: 36px 96px 0;
  }

  .contact-faq__heading {
    font-size: 2.5rem;
  }

  .contact-faq__accordion {
    margin-top: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-faq__panel {
    transition: none;
  }
}
</style>
