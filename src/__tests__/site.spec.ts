import { describe, expect, it } from 'vitest'

import { resolveSiteUrl, siteUrl } from '@/data/site'

describe('resolveSiteUrl', () => {
  it('normalizes trailing slashes on the configured site URL', () => {
    expect(siteUrl).not.toMatch(/\/$/)
  })

  it('resolves the root path with exactly one trailing slash', () => {
    expect(resolveSiteUrl('/')).toBe(`${siteUrl}/`)
  })

  it('resolves a nested product path', () => {
    expect(resolveSiteUrl('/creations/raspberry-noir')).toBe(`${siteUrl}/creations/raspberry-noir`)
  })

  it('collapses extra leading slashes in the path', () => {
    expect(resolveSiteUrl('///creations')).toBe(`${siteUrl}/creations`)
  })

  it('produces distinct URLs for distinct paths', () => {
    expect(resolveSiteUrl('/')).not.toBe(resolveSiteUrl('/creations'))
    expect(resolveSiteUrl('/creations/raspberry-noir')).not.toBe(
      resolveSiteUrl('/creations/citrus-ember'),
    )
  })
})
