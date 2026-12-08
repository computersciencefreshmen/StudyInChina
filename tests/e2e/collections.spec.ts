import { expect, test } from '@playwright/test'
import {
  LATEST_RELEASE_ANNOUNCEMENT_ID,
  RELEASE_ANNOUNCEMENT_STORAGE_KEY,
} from '../../src/i18n/release-announcement'

const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

test.beforeEach(async ({ page }) => {
  await page.addInitScript(
    ({ key, id }) => {
      window.localStorage.setItem(key, id)
    },
    {
      key: RELEASE_ANNOUNCEMENT_STORAGE_KEY,
      id: LATEST_RELEASE_ANNOUNCEMENT_ID,
    },
  )
})

const comparisonCases = [
  {
    url: '/en/collections/english-taught-masters',
    locale: 'en',
    matchPrefix: '/en/match',
  },
  {
    url: '/zh/collections/csc-scholarship-universities',
    locale: 'zh',
    matchPrefix: '/zh/match',
  },
  {
    url: '/ru/collections/direct-application-vs-agencies',
    locale: 'ru',
    matchPrefix: '/ru/match',
  },
  {
    url: '/en/collections/top-study-cities',
    locale: 'en',
    matchPrefix: '/en/match',
  },
] as const

test('collections hub renders citation summary, single JSON-LD without FAQPage, and navigates to comparison pages', async ({
  page,
}) => {
  await page.goto('/en/collections', { waitUntil: 'domcontentloaded' })

  const h1 = page.locator('h1')
  await expect(h1).toBeVisible()
  expect((await h1.innerText()).trim().length).toBeGreaterThan(0)

  const matchCta = page.locator('main a[href^="/en/match"]').first()
  await expect(matchCta).toBeVisible()

  await expect(page.locator('time').first()).toBeVisible()

  const jsonLdScripts = page.locator('script[type="application/ld+json"]')
  await expect(jsonLdScripts).toHaveCount(1)
  const parsed = JSON.parse((await jsonLdScripts.first().textContent()) ?? '{}') as {
    '@graph'?: Array<{ '@type'?: string }>
  }
  const graphTypes = (parsed['@graph'] ?? []).map((node) => node['@type'])
  expect(graphTypes).toContain('CollectionPage')
  expect(graphTypes).toContain('BreadcrumbList')
  expect(graphTypes).toContain('ItemList')
  expect(graphTypes).not.toContain('FAQPage')

  const bodyText = await page.locator('body').innerText()
  expect(bodyText).not.toMatch(FORBIDDEN_BRANDING)

  const mastersLink = page.locator('a[href="/en/collections/english-taught-masters"]').first()
  await expect(mastersLink).toBeVisible()
  await mastersLink.click()
  await expect(page).toHaveURL(/\/en\/collections\/english-taught-masters$/)
  await expect(page.locator('h1')).toBeVisible()
})

for (const { url, matchPrefix } of comparisonCases) {
  test(`comparison page ${url} renders table, https links, time, match CTA, interactive FAQ, single JSON-LD, and zero forbidden branding`, async ({
    page,
  }) => {
    await page.goto(url, { waitUntil: 'domcontentloaded' })

    const h1 = page.locator('h1')
    await expect(h1).toBeVisible()
    expect((await h1.innerText()).trim().length).toBeGreaterThan(0)

    await expect(page.locator(`main a[href^="${matchPrefix}"]`).first()).toBeVisible()
    await expect(page.locator('time').first()).toBeVisible()

    const firstTable = page.locator('table').first()
    await expect(firstTable).toBeVisible()
    const officialTableLinks = page.locator('table a[href^="https://"]')
    expect(await officialTableLinks.count()).toBeGreaterThan(0)

    const jsonLdScripts = page.locator('script[type="application/ld+json"]')
    await expect(jsonLdScripts).toHaveCount(1)
    const parsed = JSON.parse((await jsonLdScripts.first().textContent()) ?? '{}') as {
      '@graph'?: Array<{ '@type'?: string; mainEntity?: unknown[] }>
    }
    const graphTypes = (parsed['@graph'] ?? []).map((node) => node['@type'])
    expect(graphTypes).toContain('CollectionPage')
    expect(graphTypes).toContain('BreadcrumbList')
    expect(graphTypes).toContain('ItemList')
    expect(graphTypes).toContain('FAQPage')

    const faqItems = page.locator('.guide-faq details')
    expect(await faqItems.count()).toBeGreaterThanOrEqual(4)
    const firstFaq = faqItems.first()
    await expect(firstFaq).not.toHaveAttribute('open', '')
    await firstFaq.locator('summary').click()
    await expect(firstFaq).toHaveAttribute('open', '')
    await expect(firstFaq.locator('p')).toBeVisible()

    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(FORBIDDEN_BRANDING)
  })
}
