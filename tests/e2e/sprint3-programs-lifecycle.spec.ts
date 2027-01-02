import { expect, test } from '@playwright/test'
import {
  LATEST_RELEASE_ANNOUNCEMENT_ID,
  RELEASE_ANNOUNCEMENT_STORAGE_KEY,
} from '../../src/i18n/release-announcement'
import { mockMapTiles } from './map-fixture'

test.beforeEach(async ({ page }) => {
  await mockMapTiles(page)
  await page.addInitScript(({ key, id }) => {
    window.localStorage.setItem(key, id)
  }, {
    key: RELEASE_ANNOUNCEMENT_STORAGE_KEY,
    id: LATEST_RELEASE_ANNOUNCEMENT_ID,
  })
})

test('degree, language, and computing-data filters return active and recovered programs', async ({ page }) => {
  for (const query of [
    'degree=bachelor',
    'degree=master',
    'degree=doctorate',
    'degree=master&language=English&discipline=computing-data',
  ]) {
    const response = await page.goto(`/en/programs?${query}`, { waitUntil: 'domcontentloaded' })
    expect(response?.status(), query).toBe(200)
    expect(await page.locator('.record-card').count(), query).toBeGreaterThan(0)
  }
})

test('cached shortcuts keep semantic filters on navigation and language switches', async ({ page }) => {
  await page.goto('/en/programs?degree=master', { waitUntil: 'domcontentloaded' })
  const shortcut = page.locator('a[href="/en/programs?degree=master&language=English"]').first()
  await expect(shortcut).toBeVisible()
  await shortcut.click()
  await expect(page).toHaveURL(/\/en\/programs\?degree=master&language=English$/)
  await expect(page.locator('select[name="degree"]').first()).toHaveValue('master')
  await expect(page.locator('select[name="language"]').first()).toHaveValue('English')
  await expect(page.locator('.atlas-language-switcher a[hreflang="zh"]').first())
    .toHaveAttribute('href', '/zh/programs?degree=master&language=English')
  await expect(page.locator('a[href*="/catalog-snapshot/"]')).toHaveCount(0)
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/en\/programs$/)
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/)
})

test('retired pagination resolves once, retains filters and exposes stable crawlable links', async ({ page }) => {
  await page.goto('/en/programs?degree=master&page=9&partialPage=2&revision=2000-01-01.' + 'a'.repeat(64),
    { waitUntil: 'networkidle' })
  await expect(page).toHaveURL(/\/en\/programs\?degree=master#catalog-reset$/)
  await expect(page.locator('#catalog-reset')).toBeVisible()
  await expect(page.locator('select[name="degree"]').first()).toHaveValue('master')
  await expect(page.locator('a[href*="revision="]')).toHaveCount(0)
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/)
  const next = page.locator('a[rel="next"][data-page-revision]').first()
  await expect(next).toHaveAttribute('href', '/en/programs?degree=master&page=2')
  await next.click()
  await expect(page).toHaveURL(/page=2&revision=\d{4}-\d{2}-\d{2}\.[a-f0-9]{64}/)
  await expect(page.locator('[data-catalog-reset]')).toHaveCount(0)
  await page.goto('/en/programs?degree=master')
  await expect(page.locator('#catalog-reset')).toBeHidden()
})

test('scholarship=linked renders university-scoped scholarship badges in English and Chinese', async ({ page }) => {
  const enResponse = await page.goto('/en/programs?scholarship=linked', { waitUntil: 'domcontentloaded' })
  expect(enResponse?.status()).toBe(200)
  expect(await page.locator('.record-card').count()).toBeGreaterThan(0)
  await expect(page.locator('[data-scholarship-linkage="university_scope"]').first()).toContainText(
    'University-scoped scholarship — verify program eligibility',
  )

  const zhResponse = await page.goto('/zh/programs?scholarship=linked', { waitUntil: 'domcontentloaded' })
  expect(zhResponse?.status()).toBe(200)
  await expect(page.locator('[data-scholarship-linkage="university_scope"]').first()).toContainText(
    '所属高校有适用奖学金，请核实具体专业资格',
  )
})

test('intake, applicationState, sorting, source-declared badges, and partialPage pagination beyond 24 work end-to-end', async ({ page }) => {
  const openEn = await page.goto('/en/programs?applicationState=open&sort=deadline', { waitUntil: 'domcontentloaded' })
  expect(openEn?.status()).toBe(200)
  expect(await page.locator('.record-card').count()).toBeGreaterThan(0)
  await expect(page.locator('[data-source-declared="true"]').first()).toContainText(
    'Source-declared · Verify on official site',
  )

  const partialSection = page.getByTestId('partial-evidence-results')
  await expect(partialSection).toBeVisible()
  expect(await partialSection.locator('[data-testid="partial-evidence-card"]').count()).toBe(24)

  const partialNext = partialSection.locator('a[rel="next"]')
  await expect(partialNext).toHaveAttribute('href', /partialPage=2/)
  await partialNext.click()
  await expect(page).toHaveURL(/partialPage=2/)
  await expect(page.getByTestId('partial-evidence-results')).toBeVisible()
  expect(await page.getByTestId('partial-evidence-results').locator('[data-testid="partial-evidence-card"]').count()).toBeGreaterThan(0)

  const openZh = await page.goto('/zh/programs?applicationState=open&sort=deadline', { waitUntil: 'domcontentloaded' })
  expect(openZh?.status()).toBe(200)
  await expect(page.locator('[data-source-declared="true"]').first()).toContainText('来源声明·待官网核验')

  for (const query of ['applicationState=open', 'intake=autumn', 'sort=tuition-asc', 'sort=deadline']) {
    const res = await page.goto(`/en/programs?${query}`, { waitUntil: 'domcontentloaded' })
    expect(res?.status(), query).toBe(200)
    expect(await page.locator('.record-card').count(), query).toBeGreaterThan(0)
  }
})

test('ranking and city filters return valid non-empty results', async ({ page }) => {
  for (const query of [
    'qsRankMax=ranked',
    'qsRankMax=unverified',
    'city=beijing',
    'city=shanghai',
  ]) {
    const res = await page.goto(`/en/programs?${query}`, { waitUntil: 'domcontentloaded' })
    expect(res?.status(), query).toBe(200)
    expect(await page.locator('.record-card').count(), query).toBeGreaterThan(0)
  }
})

test('/en/match AI matching flow returns non-empty shortlist results for Master English computing-data', async ({ page }) => {
  const res = await page.goto('/en/match?degree=master&field=computing-data&language=English', { waitUntil: 'networkidle' })
  expect(res?.status()).toBe(200)
  await expect(page.getByTestId('match-pool-banner')).toBeVisible()

  await page.getByRole('button', { name: 'Confirm choices and find programs' }).click()
  await expect(page.locator('#match-results')).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId('shortlist-cards')).toBeVisible()
  expect(await page.getByTestId('shortlist-cards').locator('article').count()).toBeGreaterThan(0)
})

test('archived detail route returns HTTP 200 with noindex, archive banner, 3 active alternatives, and is excluded from catalog search', async ({ page }) => {
  const archivedSlug = 'tsinghua-university-business-administration-master'
  const res = await page.goto(`/en/programs/${archivedSlug}`, { waitUntil: 'domcontentloaded' })
  expect(res?.status()).toBe(200)

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^noindex,\s*follow$/i)
  await expect(page.locator('[data-program-lifecycle="archived"]')).toBeVisible()

  const alternatives = page.getByTestId('archived-alternatives')
  await expect(alternatives).toBeVisible()
  const altLinks = alternatives.locator('.record-card a[href^="/en/programs/"]')
  await expect(altLinks).toHaveCount(3)

  const firstAltHref = await altLinks.first().getAttribute('href')
  expect(firstAltHref).toBeTruthy()
  expect(firstAltHref).not.toContain(archivedSlug)

  const altRes = await page.goto(firstAltHref!, { waitUntil: 'domcontentloaded' })
  expect(altRes?.status()).toBe(200)

  await page.goto('/en/programs?q=Tsinghua+University+Business+Administration', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.record-card')).toHaveCount(0)
})

test('withdrawn routes return HTTP 410 and SN Mandarin is absent from program search', async ({ page }) => {
  for (const slug of ['cucas-63457', 'sicas-27165']) {
    const res = await page.goto(`/en/programs/${slug}`, { waitUntil: 'domcontentloaded' })
    expect(res?.status(), slug).toBe(410)
  }

  const searchRes = await page.goto('/en/programs?q=SN+Mandarin', { waitUntil: 'domcontentloaded' })
  expect(searchRes?.status()).toBe(200)
  await expect(page.locator('.record-card')).toHaveCount(0)
})

test('cycle_closed detail route returns HTTP 200 with prior-cycle reference and Notify me when next cycle opens lead capture', async ({ page }) => {
  const res = await page.goto('/en/programs/tsinghua-university-chinese-language-program-language', {
    waitUntil: 'domcontentloaded',
  })
  expect(res?.status()).toBe(200)
  await expect(page.locator('[data-program-lifecycle="cycle_closed"]')).toBeVisible()
  const alertSection = page.locator('[data-cycle-closed-alert="true"]')
  await expect(alertSection).toBeVisible()
  await expect(alertSection).toContainText('Notify me when next cycle opens')
})
