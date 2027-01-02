import { describe, expect, it } from 'vitest'

import { products } from '@/data/products'
import { createRobotsTxt, createSitemapXml, normalizeSiteUrl } from '@/data/seoFiles'

function locs(xml: string): string[] {
  return Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (match) => String(match[1]))
}

describe('normalizeSiteUrl', () => {
  it('removes trailing slashes and whitespace', () => {
    expect(normalizeSiteUrl('  https://cacao.example///  ')).toBe('https://cacao.example')
  })

  it('falls back to the documented development placeholder when unset or empty', () => {
    expect(normalizeSiteUrl(undefined)).toBe('https://example.com')
    expect(normalizeSiteUrl('   ')).toBe('https://example.com')
  })
})

describe('createSitemapXml', () => {
  it('one well-formed document with exactly ten absolute loc entries by default', () => {
    const xml = createSitemapXml()
    const document = new DOMParser().parseFromString(xml, 'application/xml')

    expect(document.querySelector('parsererror')).toBeNull()
    expect(document.documentElement.tagName).toBe('urlset')
    expect(document.documentElement.getAttribute('xmlns')).toBe(
      'http://www.sitemaps.org/schemas/sitemap/0.9',
    )
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true)
    expect(locs(xml)).toHaveLength(10)
  })

  it('uses the configured site URL with a single slash on root and none on nested paths', () => {
    const xml = createSitemapXml('https://cacao.example/')
    const urls = locs(xml)

    expect(urls[0]).toBe('https://cacao.example/')
    expect(urls).toContain('https://cacao.example/creations')
    expect(urls).toContain('https://cacao.example/contact')
    expect(urls).toContain('https://cacao.example/privacy')
    for (const product of products) {
      expect(urls).toContain(`https://cacao.example/creations/${product.slug}`)
    }
    expect(urls.every((url) => url.startsWith('https://cacao.example/'))).toBe(true)
    expect(xml).not.toContain('https://cacao.example//')
    expect(urls.slice(1).some((url) => url.endsWith('/'))).toBe(false)
  })

  it('uses the development placeholder when no site URL is configured', () => {
    const urls = locs(createSitemapXml(undefined))

    expect(urls).toHaveLength(10)
    expect(urls[0]).toBe('https://example.com/')
    expect(urls.every((url) => url.startsWith('https://example.com/'))).toBe(true)
  })

  it('XML-escapes reserved characters in URLs', () => {
    const xml = createSitemapXml('https://example.com', ['/a?x=1&y=<b>"c"\'d'])

    expect(locs(xml)).toEqual(['https://example.com/a?x=1&amp;y=&lt;b&gt;&quot;c&quot;&apos;d'])
    expect(xml).not.toContain('&amp;amp;')
  })
})

describe('createRobotsTxt', () => {
  it('contains allow-all directives and a sitemap URL matching the sitemap base', () => {
    const robots = createRobotsTxt('https://cacao.example/')
    const sitemapUrl = robots.match(/^Sitemap: (.*)$/m)?.[1]

    expect(robots).toContain('User-agent: *')
    expect(robots).toContain('Allow: /')
    expect(sitemapUrl).toBe('https://cacao.example/sitemap.xml')
    expect(
      locs(createSitemapXml('https://cacao.example/')).every((url) =>
        url.startsWith('https://cacao.example/'),
      ),
    ).toBe(true)
    expect(robots).not.toContain('Disallow:')
  })

  it('uses the placeholder sitemap URL when no site URL is configured', () => {
    expect(createRobotsTxt()).toContain('Sitemap: https://example.com/sitemap.xml')
  })
})
