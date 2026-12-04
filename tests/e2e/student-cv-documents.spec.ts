import { expect, test, type FileChooser, type Page } from '@playwright/test'
import { join } from 'node:path'
import { getReleaseAnnouncement } from '../../src/i18n/release-announcement'

const fixtureDir = join(process.cwd(), 'tests/fixtures/student-cv')
const privateMarker = 'cv-local-fixture-76ea124a'
const uploadName = 'Upload CV'
const manualName = 'Enter details manually'
const submitName = 'Confirm choices and find programs'

function matchForm(page: Page) {
  return page.locator('main form').filter({ has: page.getByRole('button', { name: submitName }) })
}

function shortlistCards(page: Page) {
  return page.locator('[data-testid="shortlist-cards"] [data-testid="match-card"]')
}

async function selectCv(page: Page, files: Parameters<FileChooser['setFiles']>[0]) {
  const upload = page.getByRole('button', { name: uploadName, exact: true })
  // Verify the public action opens the picker after hydration instead of assigning the file to a hidden control.
  await expect(async () => {
    const [picker] = await Promise.all([
      page.waitForEvent('filechooser', { timeout: 1_500 }),
      upload.click({ timeout: 1_500 }),
    ])
    await picker.setFiles(files)
  }).toPass({ timeout: 15_000 })
}

async function openManual(page: Page) {
  const degree = matchForm(page).getByLabel('Target degree')
  await expect(async () => {
    if (!await degree.isVisible()) await page.getByRole('button', { name: manualName, exact: true }).click({ timeout: 1_500 })
    await expect(degree).toBeVisible({ timeout: 1_500 })
  }).toPass({ timeout: 15_000 })
}

async function submitProfile(page: Page) {
  const [response] = await Promise.all([
    page.waitForResponse(response =>
      new URL(response.url()).pathname === '/api/student-match' && response.request().method() === 'POST',
    { timeout: 15_000 }),
    matchForm(page).getByRole('button', { name: submitName }).click(),
  ])
  expect(response.ok()).toBe(true)
}

test.beforeEach(async ({ page }) => {
  await page.goto('/en/match?utm_source=whatsapp', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('dialog', { name: getReleaseAnnouncement('en').copy.title })).toHaveCount(0)
})

test('leads with the CV picker and reveals only the main fields for manual entry', async ({ page }) => {
  const upload = page.getByRole('button', { name: uploadName, exact: true })
  const manual = page.getByRole('button', { name: manualName, exact: true })
  const form = matchForm(page)
  await expect(upload).toBeVisible()
  await expect(manual).toBeVisible()
  const [uploadBox, manualBox] = await Promise.all([upload.boundingBox(), manual.boundingBox()])
  expect(uploadBox?.y).toBeLessThan(manualBox?.y ?? 0)
  for (const button of [upload, manual]) {
    expect(await button.evaluate(element =>
      Number.parseFloat(getComputedStyle(element).borderTopLeftRadius) >= element.getBoundingClientRect().height / 2)).toBe(true)
  }
  await expect(form.getByLabel('Target degree')).toBeHidden()
  await openManual(page)
  await expect(form.getByLabel('Target degree')).toBeVisible()
  await expect(form.getByLabel('Field of study')).toBeVisible()
  await expect(form.getByLabel('Teaching language')).toBeVisible()
  await expect(form.getByLabel('Annual tuition budget (CNY)')).toBeHidden()
  await expect(form.getByLabel('Highest completed qualification')).toBeHidden()

  await form.getByLabel('Teaching language').selectOption('English')
  await submitProfile(page)
  await expect(shortlistCards(page).first()).toBeVisible()
})

for (const document of ['text-layer.pdf', 'education-table.docx']) {
  test(`prefills a real ${document} locally and opens structured program details on click`, async ({ page, context }) => {
    const form = matchForm(page)
    const cards = shortlistCards(page)
    const sensitiveRequests: string[] = [], uploads: unknown[] = []
    context.on('request', request => {
      const payload = request.postDataBuffer(), url = request.url()
      if ([document, privateMarker].some(value => url.includes(value) || payload?.includes(Buffer.from(value))))
        sensitiveRequests.push(request.method() + ' ' + new URL(url).pathname)
      if (request.method() === 'POST' && new URL(url).pathname.startsWith('/api/')) {
        uploads.push({ url: new URL(url).pathname, body: request.postDataJSON() })
      }
    })

    await expect(cards).toHaveCount(0)
    await selectCv(page, join(fixtureDir, document))
    await expect(page.getByText(document, { exact: true })).toBeVisible()
    await expect(page.getByRole('status').filter({ hasText: /CV read/i })).toBeVisible({ timeout: 15_000 })
    await expect(form.getByLabel('Highest completed qualification')).toHaveValue('bachelor')
    await expect(form.getByLabel('Teaching language')).toHaveValue('English')
    await expect(cards).toHaveCount(0)
    expect(uploads).toEqual([])
    await submitProfile(page)
    await expect(cards.first()).toBeVisible()
    const count = await cards.count()
    expect(count).toBeGreaterThan(0)
    expect(await page.locator('[data-group="confirmed"] [data-testid="match-card"]').count()).toBeLessThanOrEqual(5)
    expect(await page.locator('[data-group="verify"] [data-testid="match-card"]').count()).toBeLessThanOrEqual(5)

    // Compact cards stay concise and do not inline full admission paragraphs.
    const firstCardText = await cards.first().innerText()
    expect(firstCardText.length).toBeLessThan(420)
    expect(firstCardText).toContain('View details')

    // Clicking a card opens the full structured detail dialog with official sources.
    await cards.first().getByRole('button', { name: /.+/ }).first().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('heading', { name: 'How it fits your profile' })).toBeVisible()
    await expect(dialog.getByRole('heading', { name: 'Admission requirements' })).toBeVisible()
    await expect(dialog.getByRole('link', { name: /official source/i }).first()).toBeVisible()
    await expect(dialog.getByRole('link', { name: /Open full program page/i })).toBeVisible()
    await dialog.getByRole('button', { name: 'Close' }).click()
    await expect(dialog).toBeHidden()

    expect(sensitiveRequests).toEqual([])
    expect(uploads).toEqual([{ url: '/api/student-match', body: { locale: 'en', profile: {
      budget: '', degree: '', field: expect.any(String), intake: '', education: 'bachelor', language: 'English',
    } } }])
  })
}

test('image-only PDF cannot invent profile fields and offers paste-text and manual recovery', async ({ page }) => {
  const form = matchForm(page)
  await selectCv(page, join(fixtureDir, 'image-only.pdf'))
  await expect(page.getByRole('status').filter({ hasText: /scanned|text layer|selectable text|readable text/i })).toBeVisible({ timeout: 15_000 })
  const pasteBox = page.getByLabel(/Paste academic background/i)
  await expect(pasteBox).toBeVisible()
  await expect(form.getByLabel('Teaching language')).toBeVisible()
  await expect(form.getByLabel('Teaching language')).toHaveValue('')

  // Paste-text recovery distinguishes completed vs in-progress degrees and language scores locally.
  await pasteBox.fill([
    'EDUCATION',
    'Master of Science in Computer Science Sep. 2026 - Aug. 2027',
    'BEng in Software Engineering Sept. 2022 - Jun. 2026',
    'IELTS 7.0',
  ].join('\n'))
  await page.getByRole('button', { name: 'Read pasted text' }).click()
  await expect(form.getByLabel('Highest completed qualification')).toHaveValue('bachelor')
  await expect(page.getByText(/expected 2027/i)).toBeVisible()
  await expect(page.getByText('IELTS 7.0')).toBeVisible()

  await form.getByLabel('Teaching language').selectOption('English')
  await submitProfile(page)
  await expect(shortlistCards(page).first()).toBeVisible()
})

test('distinguishes readable text without enough profile evidence from a reading error', async ({ page }) => {
  const form = matchForm(page)
  await selectCv(page, {
    name: 'unstructured-cv.txt', mimeType: 'text/plain',
    buffer: Buffer.from('Employment\nProject coordinator at Sample Company\nOrganized the annual team conference.'),
  })
  await expect(page.getByRole('status').filter({ hasText: /CV read/i })).toBeVisible()
  await expect(form.getByLabel('Field of study')).toHaveValue('')
  await expect(form.getByLabel('Teaching language')).toHaveValue('')
  await expect(form.getByRole('button', { name: submitName })).toBeDisabled()
})

test('clearing an imported CV preserves manual choices and drops pending recommendations', async ({ page }) => {
  const form = matchForm(page)
  let releaseMatch: () => void = () => undefined
  const pendingMatch = new Promise<void>(resolve => { releaseMatch = resolve })
  await page.route('**/api/student-match', async route => {
    await pendingMatch
    await route.fulfill({ json: { matches: [], nearMatches: [], evaluatedOn: '2026-12-04', totals: { matching: 0, conflicts: 0 } } })
      .catch(() => undefined)
  })
  await openManual(page)
  await form.getByLabel('Target degree').selectOption('master')
  await selectCv(page, join(fixtureDir, 'education-table.docx'))
  await expect(form.getByLabel('Highest completed qualification')).toHaveValue('bachelor')
  const matchRequested = page.waitForRequest('**/api/student-match')
  await form.getByRole('button', { name: submitName }).click()
  await matchRequested
  await page.getByRole('button', { name: 'Clear this CV' }).click()
  releaseMatch()
  await expect(page.getByRole('status').filter({ hasText: 'CV cleared.' })).toBeVisible()
  await expect(form.getByLabel('Teaching language')).toHaveValue('')
  await expect(form.getByLabel('Target degree')).toHaveValue('master')
  await expect(page.getByRole('heading', { name: 'Your shortlist' })).toHaveCount(0)
})

test('old Word format and JPG image offer clear recovery paths', async ({ page }) => {
  const form = matchForm(page)
  await selectCv(page, { name: 'legacy.doc', mimeType: 'application/msword',
    buffer: Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]) })
  await expect(page.getByRole('status').filter({ hasText: /\.docx|Word 2007/i })).toBeVisible()
  await expect(page.getByLabel(/Paste academic background/i)).toBeVisible()
  await expect(form.getByLabel('Teaching language')).toHaveValue('')
  await expect(form.getByRole('button', { name: submitName })).toBeDisabled()

  await selectCv(page, { name: 'scan.jpg', mimeType: 'image/jpeg', buffer: Buffer.from([0xff, 0xd8, 0xff]) })
  await expect(page.getByRole('status').filter({ hasText: /JPG\/PNG/i })).toBeVisible()
  await expect(page.getByLabel(/Paste academic background/i)).toBeVisible()
})

test('groups unknown teaching-language results under Worth verifying and supports visible 503 retry', async ({ page }) => {
  await openManual(page)
  const form = matchForm(page)
  await form.getByLabel('Target degree').selectOption('bachelor')
  await form.getByLabel('Field of study').selectOption('computing-data')
  await form.getByLabel('Teaching language').selectOption('English')

  let attempt = 0
  await page.route('**/api/student-match', async route => {
    attempt++
    if (attempt === 1) {
      await route.fulfill({ status: 503, json: { error: 'unavailable' } })
      return
    }
    await route.continue()
  })

  await form.getByRole('button', { name: submitName }).click()
  const errorBox = page.getByTestId('match-error')
  await expect(errorBox).toBeVisible()
  await expect(errorBox.getByRole('button', { name: 'Retry program search' })).toBeVisible()

  await errorBox.getByRole('button', { name: 'Retry program search' }).click()
  await expect(errorBox).toBeHidden()
  await expect(page.locator('[data-group="confirmed"] [data-testid="match-card"]')).toHaveCount(0)
  await expect(page.locator('[data-group="verify"] [data-testid="match-card"]').first()).toBeVisible()
})

test('builds a cycle-bound 2-program material diff table and application checklist preview', async ({ page }) => {
  await openManual(page)
  const form = matchForm(page)
  await form.getByLabel('Target degree').selectOption('bachelor')
  await form.getByLabel('Field of study').selectOption('computing-data')
  await submitProfile(page)

  const cards = shortlistCards(page)
  await expect(cards.first()).toBeVisible()
  expect(await cards.count()).toBeGreaterThanOrEqual(2)

  // Verify user-selectable sort modes work cleanly client-side.
  const sortGroup = page.getByRole('group', { name: 'Sort by' })
  await expect(sortGroup).toBeVisible()
  await sortGroup.getByRole('button', { name: 'University rank' }).click()
  await expect(sortGroup.getByRole('button', { name: 'University rank' })).toHaveAttribute('aria-pressed', 'true')
  await sortGroup.getByRole('button', { name: 'Best overall' }).click()

  // Select two programs for the checklist without opening the detail dialog.
  await cards.nth(0).getByRole('button', { name: '+ Checklist' }).click()
  await expect(page.getByTestId('checklist-bar')).toBeVisible()
  await cards.nth(1).getByRole('button', { name: '+ Checklist' }).click()

  await page.getByTestId('checklist-bar').getByRole('button', { name: /Build material diff/i }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('heading', { name: 'Application checklist & material diff' })).toBeVisible()
  await expect(dialog.getByRole('heading', { name: 'Deadlines, fees & official portals' })).toBeVisible()
  await expect(dialog.getByRole('heading', { name: 'Shared materials (prepare once)' })).toBeVisible()
  await expect(dialog.getByRole('link', { name: /official source/i }).first()).toBeVisible()
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()
})
