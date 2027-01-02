import { headSymbol, useHead } from '@unhead/vue'
import { computed, inject, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

import { resolveSiteUrl, siteName } from '@/data/site'

export interface PageMetadata {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  path: MaybeRefOrGetter<string>
  noIndex?: MaybeRefOrGetter<boolean>
  image?: MaybeRefOrGetter<string>
}

export function usePageMetadata({
  title,
  description,
  path,
  noIndex = false,
  image,
}: PageMetadata) {
  if (!inject(headSymbol, null)) return

  const pageTitle = () => `${toValue(title)} | ${siteName}`
  const canonicalUrl = () => resolveSiteUrl(toValue(path))

  const head = computed(() => {
    const indexable = !toValue(noIndex)
    // Default social image (owner decision): hero-derived OG JPEG.
    // The 404 view is noIndex, so it stays imageless per spec.
    const socialImage = (image && toValue(image)) || '/og-image.jpg'

    return {
      title: pageTitle,
      meta: [
        { name: 'description', content: () => toValue(description) },
        ...(indexable
          ? [
              { property: 'og:title', content: pageTitle },
              { property: 'og:description', content: () => toValue(description) },
              { property: 'og:url', content: canonicalUrl },
              { property: 'og:type', content: 'website' },
              { property: 'og:site_name', content: siteName },
              {
                name: 'twitter:card',
                content: socialImage ? 'summary_large_image' : 'summary',
              },
              { name: 'twitter:title', content: pageTitle },
              { name: 'twitter:description', content: () => toValue(description) },
              ...(socialImage
                ? [
                    { property: 'og:image', content: resolveSiteUrl(socialImage) },
                    { name: 'twitter:image', content: resolveSiteUrl(socialImage) },
                  ]
                : []),
            ]
          : [{ name: 'robots', content: 'noindex, nofollow' }]),
      ],
      link: indexable ? [{ rel: 'canonical', href: canonicalUrl }] : [],
    }
  })

  useHead(head)
}
