import { headSymbol, useHead } from '@unhead/vue'
import { inject, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

export interface PageMetadata {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
}

const siteName = 'Cacao Atelier'

export function usePageMetadata({ title, description }: PageMetadata) {
  if (!inject(headSymbol, null)) return

  useHead({
    title: () => `${toValue(title)} | ${siteName}`,
    meta: [
      {
        name: 'description',
        content: () => toValue(description),
      },
    ],
  })
}
