import { expect, test } from '@playwright/test'
import { join } from 'node:path'
import { getReleaseAnnouncement } from '../../src/i18n/release-announcement'

const fixtureDir = join(process.cwd(), 'tests/fixtures/student-cv')
const privateMarker = 'cv-local-fixture-76ea124a'

test.beforeEach(async ({ page }) => {
  await page.goto('/en/match?utm_source=whatsapp', { waitUntil: 'domcontentloaded' })
  const form = page.locator('form').filter({ has: page.locator('input[type=file]') })
  const budget = form.getByLabel('Annual tuition budget (CNY)')
  const confirm = form.getByRole('button', { name: 'Confirm choices and find programs' })
  // Exercise the hydrated form before selecting a file. Other page requests can still be in flight.
  await expect(async () => {
    await budget.fill('')
    await budget.fill('1')
    await expect(confirm).toBeEnabled({ timeout: 500 })
  }).toPass({ timeout: 15000 })
  await budget.fill('')
  await expect(confirm).toBeDisabled()
  await expect(page.getByRole('dialog', { name: getReleaseAnnouncement('en').copy.title })).toHaveCount(0)
  await form.getByText('Read a CV for help', { exact: true }).click()
})

for (const document of ['text-layer.pdf', 'education-table.docx']) {
  test(`prefills a real ${document} locally and recommends only after confirmation`, async ({ page, context }) => {
    const file = page.locator('input[type=file]'), form = page.locator('form').filter({ has: file })
    const recommendations = page.locator('main h3 a[href*="/programs/"]')
    const sensitiveRequests: string[] = [], uploads: unknown[] = []
    context.on('request', request => {
      const payload = request.postDataBuffer(), url = request.url()
      if ([document, privateMarker].some(value => url.includes(value) || payload?.includes(Buffer.from(value))))
        sensitiveRequests.push(request.method() + ' ' + new URL(url).pathname)
      if (request.method() === 'POST' && new URL(url).pathname.startsWith('/api/')) {
        uploads.push({ url: new URL(url).pathname, body: request.postDataJSON() })
      }
    })

    await expect(recommendations).toHaveCount(0)
    await file.setInputFiles(join(fixtureDir, document))
    await expect(form.getByLabel('Highest completed qualification')).toHaveValue('bachelor')
    await expect(form.getByLabel('Teaching language')).toHaveValue('English')
    await expect(recommendations).toHaveCount(0)
    expect(uploads).toEqual([])
    await form.getByRole('button', { name: 'Confirm choices and find programs' }).click()
    await expect(recommendations.first()).toBeVisible()
    expect(await recommendations.count()).toBeLessThanOrEqual(3)
    await expect(page.locator('main').getByRole('link', { name: /official source/i }).first()).toBeVisible()
    const firstCard = recommendations.first().locator('xpath=ancestor::article')
    await firstCard.getByText('Ask about this intake', { exact: true }).click()
    await expect(firstCard.getByRole('button', { name: 'What language proof is accepted?' })).toHaveAttribute('aria-pressed', 'true')
    await firstCard.getByRole('button', { name: 'When is the deadline?' }).click()
    await expect(firstCard.getByRole('button', { name: 'When is the deadline?' })).toHaveAttribute('aria-pressed', 'true')
    expect(sensitiveRequests).toEqual([])
    expect(uploads).toEqual([{ url: '/api/student-match', body: { locale: 'en', profile: {
      budget: '', degree: '', field: expect.any(String), intake: '', education: 'bachelor', language: 'English',
    } } }])
    const reveal = page.getByRole('button', { name: 'Show more recommendations' })
    if (await reveal.isVisible()) {
      await reveal.click()
      expect(await recommendations.count()).toBeLessThanOrEqual(5)
      expect(await recommendations.count()).toBeGreaterThan(3)
    }
  })
}

test('image-only PDF cannot invent profile fields and manual matching remains available', async ({ page }) => {
  const file = page.locator('input[type=file]'), form = page.locator('form').filter({has:file})
  await file.setInputFiles(join(fixtureDir, 'image-only.pdf'))
  await expect(form.getByRole('status')).toContainText(/scanned|text layer|selectable text|readable text/i)
  await expect(form.getByLabel('Highest completed qualification')).toHaveValue('')
  await expect(form.getByLabel('Teaching language')).toHaveValue('')
  await form.getByLabel('Teaching language').selectOption('English')
  await form.getByRole('button', { name: 'Confirm choices and find programs' }).click()
  await expect(page.locator('main h3 a[href*="/programs/"]').first()).toBeVisible()
})

test('clearing an imported CV preserves manual choices and drops pending recommendations', async ({ page }) => {
  const file = page.locator('input[type=file]'), form = page.locator('form').filter({ has: file })
  let releaseMatch: () => void = () => undefined
  const pendingMatch = new Promise<void>(resolve => { releaseMatch = resolve })
  await page.route('**/api/student-match', async route => {
    await pendingMatch
    await route.fulfill({ json: { matches: [], nearMatches: [], evaluatedOn: '2026-12-04', totals: { matching: 0, conflicts: 0 } } })
      .catch(() => undefined)
  })
  await form.getByLabel('Annual tuition budget (CNY)').fill('20000')
  await file.setInputFiles(join(fixtureDir, 'education-table.docx'))
  await expect(form.getByLabel('Highest completed qualification')).toHaveValue('bachelor')
  const matchRequested = page.waitForRequest('**/api/student-match')
  await form.getByRole('button', { name: 'Confirm choices and find programs' }).click()
  await matchRequested
  await form.getByRole('button', { name: 'Clear this CV' }).click()
  releaseMatch()
  await expect(form.getByRole('status')).toContainText('CV cleared.')
  await expect(form.getByLabel('Highest completed qualification')).toHaveValue('')
  await expect(form.getByLabel('Teaching language')).toHaveValue('')
  await expect(form.getByLabel('Annual tuition budget (CNY)')).toHaveValue('20000')
  await expect(page.getByRole('heading', { name: 'Your shortlist' })).toHaveCount(0)
})

test('old Word format offers a supported conversion path', async ({ page }) => {
  const file = page.locator('input[type=file]'), form = page.locator('form').filter({has:file})
  await file.setInputFiles({ name:'legacy.doc', mimeType:'application/msword',
    buffer:Buffer.from([0xd0,0xcf,0x11,0xe0,0xa1,0xb1,0x1a,0xe1]) })
  await expect(form.getByRole('status')).toContainText(/\.docx|Word 2007/i)
  await expect(form.getByLabel('Highest completed qualification')).toHaveValue('')
  await expect(form.getByRole('button', { name:'Confirm choices and find programs' })).toBeDisabled()
})

