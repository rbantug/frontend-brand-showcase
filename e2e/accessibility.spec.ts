import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

/**
 * TEST-06 axe audit: zero critical/serious violations (WCAG 2.x A/AA)
 * per route/state. Moderate/minor findings are reported in test output
 * via the assertion message when critical/serious are present.
 */
async function expectNoCriticalOrSeriousViolations(page: Page) {
  // Axe analysis on image-heavy pages can exceed the 30s default under
  // parallel load; allow generous headroom.
  test.setTimeout(120_000)
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .exclude('vite-plugin-vue-devtools')
    .analyze()

  const blocking = results.violations.filter(
    (violation) => violation.impact === 'critical' || violation.impact === 'serious',
  )
  expect(
    blocking,
    blocking.map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.length} node(s)`).join('\n'),
  ).toEqual([])
}

const routes = [
  '/',
  '/creations',
  '/creations/raspberry-noir',
  '/creations/passionfruit-caramel',
  '/creations/citrus-ember',
  '/contact',
  '/privacy',
  '/this-page-does-not-exist',
]

for (const path of routes) {
  test(`no critical/serious axe violations on ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' })
    await page
      .waitForSelector('.creation-carousel__overlay', { state: 'detached', timeout: 15000 })
      .catch(() => {})
    await expectNoCriticalOrSeriousViolations(page)
  })
}

test('no critical/serious axe violations on the detail 3D slide', async ({ page }) => {
  await page.goto('/creations/raspberry-noir', { waitUntil: 'networkidle' })
  await page
    .waitForSelector('.creation-carousel__overlay', { state: 'detached', timeout: 15000 })
    .catch(() => {})
  await page.click('.creation-carousel__button--next')
  await page.waitForTimeout(800)
  await page.click('.creation-carousel__button--next')
  await page.waitForTimeout(800)
  await page.click('.creation-carousel__button--next')
  await page.waitForTimeout(2500)
  await expectNoCriticalOrSeriousViolations(page)
})

test('no critical/serious axe violations on contact validation errors', async ({ page }) => {
  await page.goto('/contact', { waitUntil: 'networkidle' })
  await page.click('.contact-form__submit')
  await page.waitForTimeout(400)
  await expectNoCriticalOrSeriousViolations(page)
})

test.describe('mobile privacy dropdown', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test('no critical/serious axe violations with the dropdown open', async ({ page }) => {
    await page.goto('/privacy', { waitUntil: 'networkidle' })
    await page.click('.privacy-nav__control')
    await page.waitForTimeout(400)
    await expectNoCriticalOrSeriousViolations(page)
  })
})
