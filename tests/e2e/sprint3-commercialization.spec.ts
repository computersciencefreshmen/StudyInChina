import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
import {
  LATEST_RELEASE_ANNOUNCEMENT_ID,
  RELEASE_ANNOUNCEMENT_STORAGE_KEY,
} from '../../src/i18n/release-announcement'
import { TODAY, directoryData, rawData } from './catalog-fixture'
import { selectDetailedPublicPrograms } from '../../src/lib/data/public-program-quality'

const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i
const publicPrograms = selectDetailedPublicPrograms(directoryData, TODAY, rawData).programs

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

async function assertNoForbiddenBranding(page: Page, contextLabel: string) {
  const bodyText = await page.locator('body').innerText()
  expect(bodyText, `${contextLabel} must not render forbidden branding`).not.toMatch(FORBIDDEN_BRANDING)
}

test('R1.1: /en/contact, ?program=..., and ?service=application-writing remove dev config dead-ends, show fallback channels, and submit 202', async ({ page }, testInfo) => {
  const sampleProgram = publicPrograms[0]
  expect(sampleProgram).toBeDefined()

  const contactRoutes = [
    { url: '/en/contact', needsEmail: false },
    { url: `/en/contact?program=${encodeURIComponent(sampleProgram!.id)}`, needsEmail: true },
    { url: '/en/contact?service=application-writing', needsEmail: true },
  ] as const

  const projectOffset = testInfo.project.name === 'mobile' ? 50 : 10
  for (const [idx, { url, needsEmail }] of contactRoutes.entries()) {
    await page.setExtraHTTPHeaders({ 'x-forwarded-for': `203.0.113.${projectOffset + idx}` })
    await page.goto(url, { waitUntil: 'domcontentloaded' })
    await assertNoForbiddenBranding(page, url)

    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/Turnstile, Resend and rate-limit variables are configured/i)
    expect(bodyText).not.toMatch(/requestsUnavailable|currently unavailable/i)

    const fallbackBox = page.getByTestId('contact-fallback-channels').first()
    await expect(fallbackBox).toBeVisible()
    await expect(fallbackBox.locator('a[href^="mailto:"]').first()).toBeVisible()
    const hasConfiguredWhatsApp = Boolean(
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim(),
    )
    const whatsappLocator = fallbackBox.locator('a[href*="wa.me"], a[href*="whatsapp.com"]')
    if (hasConfiguredWhatsApp) {
      await expect(whatsappLocator.first()).toBeVisible()
    } else {
      await expect(whatsappLocator).toHaveCount(0)
    }

    const form = page.locator('main form.form-stack')
    const submitButton = form.locator('button[type="submit"]')
    await expect(submitButton).toBeEnabled()

    await form.locator('#feedback-message').fill(`E2E contact verification for ${url}`)
    if (needsEmail) {
      await form.locator('#feedback-email').fill('applicant-e2e@example.com')
    }
    await form.locator('input[name="consent"]').check()

    const [res] = await Promise.all([
      page.waitForResponse(
        r => new URL(r.url()).pathname === '/api/feedback' && r.request().method() === 'POST',
        { timeout: 15_000 },
      ),
      submitButton.click(),
    ])
    expect(res.status()).toBe(202)
    await expect(form.locator('.form-status--success')).toBeVisible()
  }
})

test('R1.2: AppHeader shows Sign-in/Account control on desktop and mobile without eager session fetch on mount', async ({ page }) => {
  let sessionGetCount = 0
  let authenticated = false

  await page.route('**/api/student/session', async route => {
    if (route.request().method() === 'GET') {
      sessionGetCount++
      await route.fulfill({
        json: authenticated
          ? {
              available: true,
              authenticated: true,
              subject: 'stu_header_1',
              tier: 'tier1_single',
              status: 'active',
              remainingFreeEvals: 1,
              unlockedCycleIds: ['cycle-1'],
              playbookSlotsUsed: 0,
              playbookSlotsLimit: 1,
              paidUntil: null,
              upgradeCreditCents: 990,
              reminderOptIn: false,
            }
          : {
              available: true,
              authenticated: false,
              tier: 'anon',
              status: 'active',
              remainingFreeEvals: 1,
              anonUnlockedCycleId: null,
              anonChatTurnsUsed: 0,
              unlockedCycleIds: [],
              playbookSlotsUsed: 0,
              playbookSlotsLimit: 0,
              paidUntil: null,
              upgradeCreditCents: 0,
              reminderOptIn: false,
            },
      })
      return
    }
    await route.fulfill({ json: { state: 'sent' } })
  })

  await page.route('**/api/billing/entitlements', async route => {
    await route.fulfill({ json: { authenticated, entitlement: null, upgradeQuote: null, slotsRemainingThisWeek: 5 } })
  })

  await page.goto('/en/match', { waitUntil: 'networkidle' })
  expect(sessionGetCount).toBe(0)

  const header = page.locator('header.atlas-site-header')
  const visibleAccountBtn = header.locator('[data-testid="header-account-button"]:visible')
  if (await visibleAccountBtn.count() === 0) {
    await header.locator('details.atlas-site-header__mobile-menu > summary').click()
  }
  await expect(visibleAccountBtn).toHaveCount(1)
  await expect(visibleAccountBtn).toBeVisible()

  await Promise.all([
    page.waitForResponse(r => new URL(r.url()).pathname === '/api/student/session' && r.request().method() === 'GET'),
    visibleAccountBtn.click(),
  ])
  expect(sessionGetCount).toBe(1)
  await expect(page.getByTestId('inline-otp-modal')).toBeVisible()
  await page.getByTestId('inline-otp-modal').getByRole('button', { name: /close/i }).click()

  // Switch to authenticated state and verify Account dialog renders on click.
  authenticated = true
  await page.evaluate(() => window.dispatchEvent(new Event('studycn:student-session-changed')))
  if (await visibleAccountBtn.count() === 0) {
    await header.locator('details.atlas-site-header__mobile-menu > summary').click()
  }
  await visibleAccountBtn.click()
  await expect(page.getByTestId('header-account-dialog')).toBeVisible()
})

test('R1.3: /api/student-match evaluates >135 programs, separates verified vs collected_third_party, and /en/programs shows partial-evidence results on narrowing filters', async ({ page }) => {
  await page.goto('/en/match', { waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: 'Enter details manually', exact: true }).click()

  const form = page.locator('main form').filter({
    has: page.getByRole('button', { name: 'Confirm choices and find programs' }),
  })
  await form.getByLabel('Teaching language').selectOption('English')

  const [matchRes] = await Promise.all([
    page.waitForResponse(
      r => new URL(r.url()).pathname === '/api/student-match' && r.request().method() === 'POST',
      { timeout: 15_000 },
    ),
    form.getByRole('button', { name: 'Confirm choices and find programs' }).click(),
  ])
  expect(matchRes.ok()).toBe(true)
  const payload = await matchRes.json() as {
    totals?: { matching?: number; confirmed?: number; needsVerification?: number }
    confirmedMatches?: Array<{ row?: { verificationTier?: string } }>
    needsVerification?: Array<{ row?: { verificationTier?: string } }>
  }
  expect(payload.totals?.matching ?? 0).toBeGreaterThan(135)
  expect((payload.needsVerification ?? []).some(m => m.row?.verificationTier === 'collected_third_party')).toBe(true)

  const confirmedGroup = page.locator('[data-group="confirmed"]')
  await expect(confirmedGroup.locator('[data-verification-tier="verified"]').first()).toBeVisible()

  const verifyGroup = page.locator('[data-group="verify"]')
  await expect(verifyGroup).toBeVisible()
  const showAllVerify = verifyGroup.getByRole('button', { name: /Show all/i })
  if (await showAllVerify.isVisible()) {
    await showAllVerify.click()
  }
  await expect(verifyGroup.locator('[data-verification-tier="collected_third_party"]').first()).toBeVisible()

  // Explorer partial-evidence UX under narrowing tuition + degree + language filters.
  await page.goto('/en/programs?tuition=under-20000&degree=master&language=English', { waitUntil: 'domcontentloaded' })
  const partialSection = page.getByTestId('partial-evidence-results')
  await expect(partialSection).toBeVisible()
  const partialCards = partialSection.getByTestId('partial-evidence-card')
  expect(await partialCards.count()).toBeGreaterThan(0)
  await expect(partialSection.locator('.record-card')).toHaveCount(0)
  await expect(partialSection.locator('[data-program-preview]')).toHaveCount(0)
})

test('R2.1: /en/tools renders all 4 interactive helpers with deterministic state changes and zero forbidden branding', async ({ page }) => {
  await page.goto('/en/tools', { waitUntil: 'domcontentloaded' })
  await assertNoForbiddenBranding(page, '/en/tools')

  const eligibility = page.locator('#eligibility-checker')
  const agency = page.locator('#agency-type-ab')
  const csca = page.locator('#csca-mapping')
  const hsk = page.locator('#hsk-thresholds')

  await expect(eligibility).toBeVisible()
  await expect(agency).toBeVisible()
  await expect(csca).toBeVisible()
  await expect(hsk).toBeVisible()

  // 1. Eligibility self-checker
  await eligibility.locator('select').nth(0).selectOption('former_chinese_or_dual')
  await expect(eligibility).toContainText(/4|passport|citizenship/i)

  // 2. Agency Type A/B + university lookup
  await agency.locator('select').first().selectOption('type_b')
  await agency.locator('input').first().fill('Tsinghua')
  await expect(agency).toContainText(/1 active|Tsinghua/i)

  // 3. CSCA subject mapping
  await csca.locator('select').nth(0).selectOption('stem_engineering_cs')
  await csca.locator('select').nth(1).selectOption('English')
  await csca.locator('select').nth(2).selectOption('csc_undergrad')
  await expect(csca).toContainText(/Mathematics/i)

  // 4. HSK dual-threshold lookup
  await hsk.locator('select').nth(0).selectOption('bachelor')
  await hsk.locator('select').nth(1).selectOption('English')
  await hsk.locator('select').nth(2).selectOption('medicine_mbbs')
  await expect(hsk).toContainText(/HSK 4/i)
})

test('R2.2: English-only SEA country tracks render 200 for thailand/vietnam/indonesia and 404 for non-English routes', async ({ page }) => {
  for (const slug of ['thailand', 'vietnam', 'indonesia'] as const) {
    const res = await page.goto(`/en/countries/${slug}`, { waitUntil: 'domcontentloaded' })
    expect(res?.status(), `/en/countries/${slug}`).toBe(200)
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('table').first()).toBeVisible()
    await expect(page.locator('input[type="email"]').first()).toBeVisible()
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1)
    await assertNoForbiddenBranding(page, `/en/countries/${slug}`)
  }

  for (const blocked of ['/zh/countries/thailand', '/th/countries/thailand']) {
    const res = await page.goto(blocked, { waitUntil: 'domcontentloaded' })
    expect(res?.status(), `${blocked} must return 404`).toBe(404)
  }
})

test('R3.1: /en/pricing certainty tiers ($49/$79/$99/$699–$999) require non-guarantee consent and submit to /api/certainty/inquiry', async ({ page }) => {
  await page.goto('/en/pricing', { waitUntil: 'networkidle' })
  await assertNoForbiddenBranding(page, '/en/pricing')

  const banner = page.getByTestId('certainty-compliance-banner')
  await expect(banner).toBeVisible()
  await expect(banner).toContainText(/no admission/i)
  await expect(banner).toContainText(/campuschina\.org/i)
  await expect(banner).toContainText(/\$0|free/i)

  const bodyText = await page.locator('body').innerText()
  expect(bodyText).toContain('$49')
  expect(bodyText).toContain('$79')
  expect(bodyText).toContain('$99')
  expect(bodyText).toMatch(/\$699/)

  const checkbox = page.getByTestId('certainty-no-guarantee-checkbox')
  await expect(checkbox).not.toBeChecked()

  const certaintyForm = page.locator('form').filter({ has: checkbox })
  const submitBtn = certaintyForm.locator('button[type="submit"]')
  await expect(submitBtn).toBeDisabled()

  const emailInput = certaintyForm.locator('input[type="email"]')
  await expect(async () => {
    await emailInput.fill('certainty-e2e@example.com')
    await expect(emailInput).toHaveValue('certainty-e2e@example.com')
    await checkbox.check()
    await expect(checkbox).toBeChecked()
  }).toPass({ timeout: 10_000 })
  await expect(submitBtn).toBeEnabled()

  const [res] = await Promise.all([
    page.waitForResponse(
      r => new URL(r.url()).pathname === '/api/certainty/inquiry' && r.request().method() === 'POST',
      { timeout: 15_000 },
    ),
    submitBtn.click(),
  ])
  expect([200, 202]).toContain(res.status())
})

test('R3.2 & R3.3: CSC 2027 deadline CSV downloads valid CSV and /en/partners renders B2B packages matrix', async ({ page }) => {
  await page.goto('/en/collections/csc-2027-deadlines', { waitUntil: 'domcontentloaded' })
  await assertNoForbiddenBranding(page, '/en/collections/csc-2027-deadlines')

  const csvLink = page.getByTestId('csc-csv-download')
  await expect(csvLink).toBeVisible()

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    csvLink.click(),
  ])
  const csvResponse = await page.request.get('/api/collections/csc-2027-deadlines/csv')
  expect(csvResponse.status()).toBe(200)
  expect(csvResponse.headers()['content-type']).toContain('text/csv')

  const csvPath = await download.path()
  expect(csvPath).toBeTruthy()
  const csvContent = readFileSync(csvPath!, 'utf8')
  const lines = csvContent.trim().split(/\r?\n/)
  expect(lines.length).toBeGreaterThan(1)
  expect(lines[0]).toBe(
    'id,title,provider,universities_count,tuition_coverage,stipend_cny_month,deadline_iso,urgency_state,verified_at,official_source_url,application_url,atlas_url',
  )
  expect(csvContent).not.toMatch(FORBIDDEN_BRANDING)

  await page.goto('/en/partners', { waitUntil: 'domcontentloaded' })
  await assertNoForbiddenBranding(page, '/en/partners')
  const matrix = page.getByTestId('b2b-packages-matrix')
  await expect(matrix).toBeVisible()
  await expect(matrix).toContainText(/\$15–\$40|\$50–\$120/)
  await expect(matrix).toContainText(/\$49–\$199/)
  await expect(page.locator('body')).toContainText('¥29,800')
})
