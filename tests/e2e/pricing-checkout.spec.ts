import { expect, test, type Locator, type Page } from '@playwright/test'
import {
  LATEST_RELEASE_ANNOUNCEMENT_ID,
  RELEASE_ANNOUNCEMENT_STORAGE_KEY,
} from '../../src/i18n/release-announcement'

const PRICING_LOCALES = ['en', 'zh'] as const
const SEARCH_VERIFIED_QUERY: Record<(typeof PRICING_LOCALES)[number], string> = {
  en: 'Tsinghua',
  zh: '清华',
}

type CheckoutCall = {
  sku: string
  locale?: string
  targetCycleIds?: string[]
}

type MockPaddleCalls = {
  envs: string[]
  initTokens: string[]
  opened: Array<{
    transactionId: string
    settings?: {
      displayMode?: string
      locale?: string
      successUrl?: string
    }
  }>
}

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

async function setupPricingCheckoutMocks(page: Page, initialAuthenticated = false) {
  let authenticated = initialAuthenticated
  let tier: 'anon' | 'otp_free' | 'tier1_single' | 'tier2_season' = initialAuthenticated ? 'otp_free' : 'anon'
  let unlockedCycleIds: string[] = []
  const checkoutCalls: CheckoutCall[] = []

  await page.route('https://challenges.cloudflare.com/**', async route => {
    await route.fulfill({ status: 200, contentType: 'application/javascript', body: '' })
  })

  await page.route('https://cdn.paddle.com/paddle/v2/paddle.js', async route => {
    const body = `
      window.__paddleCalls = window.__paddleCalls || { envs: [], initTokens: [], opened: [] };
      (function () {
        let cb = null;
        window.Paddle = {
          Environment: {
            set: function (env) { window.__paddleCalls.envs.push(env); }
          },
          Initialize: function (opts) {
            window.__paddleCalls.initTokens.push(opts && opts.token || '');
            cb = opts && opts.eventCallback || null;
          },
          Checkout: {
            open: function (opts) {
              window.__paddleCalls.opened.push(opts);
              setTimeout(function () {
                if (cb) cb({ name: 'checkout.completed' });
              }, 20);
            }
          }
        };
      })();
    `
    await route.fulfill({ status: 200, contentType: 'application/javascript', body })
  })

  await page.route('**/api/student/session', async route => {
    const method = route.request().method()
    if (method === 'GET') {
      await route.fulfill({
        json: authenticated
          ? {
              available: true,
              authenticated: true,
              subject: 'stu_pricing_e2e',
              tier,
              status: 'active',
              remainingFreeEvals: tier === 'tier2_season' ? 20 : 2,
              unlockedCycleIds,
              playbookSlotsUsed: 0,
              playbookSlotsLimit: tier === 'tier2_season' ? 5 : tier === 'tier1_single' ? 1 : 0,
              paidUntil: tier === 'otp_free' ? null : '2027-06-30T00:00:00.000Z',
              upgradeCreditCents: tier === 'tier1_single' ? 990 : 0,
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

    const body = route.request().postDataJSON() as { email?: string; code?: string }
    if (body.code) {
      authenticated = true
      if (tier === 'anon') tier = 'otp_free'
      await route.fulfill({ json: { state: 'authenticated' } })
      return
    }
    await route.fulfill({ json: { state: 'sent' } })
  })

  await page.route('**/api/student/reminders', async route => {
    await route.fulfill({ json: { ok: true, subscribed: true } })
  })

  await page.route('**/api/billing/entitlements', async route => {
    await route.fulfill({
      json: {
        authenticated,
        ...(authenticated ? { subject: 'stu_pricing_e2e' } : {}),
        entitlement: authenticated && (tier === 'tier1_single' || tier === 'tier2_season')
          ? {
              subject: 'stu_pricing_e2e',
              tier,
              status: 'active',
              unlockedCycleIds,
              playbookCycleIds: [],
              evalCycleIds: [],
              deepEvalCount: 0,
              evalCap: tier === 'tier2_season' ? 20 : 1,
              playbookSlotsLimit: tier === 'tier2_season' ? 5 : 1,
              paidUntil: '2027-06-30T00:00:00.000Z',
              reminderOptIn: false,
              updatedAt: '2026-12-14T00:00:00.000Z',
            }
          : null,
        upgradeQuote: authenticated && tier === 'tier1_single'
          ? {
              eligible: true,
              appliedCreditOrderId: 'ord_t1_e2e',
              sourceCurrency: 'USD',
              targetCurrency: 'USD',
              tier2ListPriceCents: 2900,
              unusedCreditCents: 990,
              deltaCents: 1910,
            }
          : null,
        slotsRemainingThisWeek: 5,
      },
    })
  })

  await page.route('**/api/billing/checkout', async route => {
    const body = route.request().postDataJSON() as CheckoutCall
    checkoutCalls.push(body)

    if (!authenticated) {
      await route.fulfill({ status: 401, json: { error: 'unauthorized' } })
      return
    }

    if (body.sku === 'tier1_single_eval') {
      tier = 'tier1_single'
      unlockedCycleIds = body.targetCycleIds ?? []
    } else {
      tier = 'tier2_season'
    }

    const locale = body.locale ?? 'en'
    await route.fulfill({
      json: {
        provider: 'paddle',
        instantUpgrade: false,
        checkoutUrl: null,
        providerSessionId: `txn_sandbox_${body.sku}`,
        successUrl: `http://127.0.0.1:3100/${locale}/match?checkout=success`,
        paddle: {
          env: 'sandbox',
          clientToken: 'test_paddle_sandbox_token',
        },
      },
    })
  })

  return {
    checkoutCalls,
    readPaddleCalls: () =>
      page.evaluate(() => (window as unknown as { __paddleCalls?: MockPaddleCalls }).__paddleCalls ?? null),
  }
}

async function completeInlineOtp(page: Page, email = 'applicant-pricing@example.com') {
  const otpModal = page.getByTestId('inline-otp-modal')
  await expect(otpModal).toBeVisible()
  await otpModal.getByTestId('inline-otp-email').fill(email)
  await otpModal.getByTestId('inline-otp-send').click()

  const reminderCheckbox = otpModal.getByTestId('inline-otp-reminder-checkbox')
  await expect(reminderCheckbox).toBeVisible()
  await expect(reminderCheckbox).not.toBeChecked()

  await otpModal.getByTestId('inline-otp-code').fill('12345678')
  await otpModal.getByTestId('inline-otp-verify').click()
  await expect(otpModal).toBeHidden()
}

async function setVerifiedOnlyFilter(toggle: Locator, enabled: boolean) {
  const tagName = await toggle.evaluate(el => el.tagName.toLowerCase())
  if (tagName === 'input') {
    const checked = await toggle.isChecked()
    if (checked !== enabled) await toggle.click()
    return
  }
  const pressed = (await toggle.getAttribute('aria-pressed')) === 'true'
  if (pressed !== enabled) await toggle.click()
}

function findUniversityOptionButtons(selector: Locator) {
  return selector.locator(
    ':is(button, [role="option"]):not([data-testid="pricing-school-verified-only"]):not([data-testid="pricing-tier1-confirm-checkout"]):not(header button)',
  )
}

async function assertNoHorizontalOverflow(page: Page, label: string) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }))
  expect(
    metrics.scrollWidth,
    `${label} horizontal overflow: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`,
  ).toBeLessThanOrEqual(metrics.innerWidth)
}

test('pricing Tier 2 CTA does not navigate to /match and auto-resumes Paddle Sandbox checkout after OTP on /en/pricing and /zh/pricing', async ({ page }) => {
  for (const locale of PRICING_LOCALES) {
    const { checkoutCalls, readPaddleCalls } = await setupPricingCheckoutMocks(page, false)

    await page.goto(`/${locale}/pricing`, { waitUntil: 'networkidle' })
    const coverage = page.getByTestId('pricing-coverage')
    await expect(coverage).toBeVisible()
    const publicCount = Number(await coverage.getAttribute('data-public-schools'))
    const supported = Number(await coverage.getAttribute('data-supported-schools'))
    expect(publicCount).toBeGreaterThan(0)
    expect(supported).toBeGreaterThan(0)
    expect(supported).toBeLessThanOrEqual(publicCount)
    await expect(coverage).toContainText(String(publicCount))
    await expect(coverage).toContainText(String(supported))

    const tier1Cta = page.getByTestId('pricing-tier1-cta')
    const tier2Cta = page.getByTestId('pricing-tier2-cta')
    await expect(tier1Cta).toBeVisible()
    await expect(tier2Cta).toBeVisible()
    expect(await tier1Cta.evaluate(el => el.tagName.toLowerCase())).toBe('button')
    expect(await tier2Cta.evaluate(el => el.tagName.toLowerCase())).toBe('button')
    expect(await tier1Cta.getAttribute('href')).toBeNull()
    expect(await tier2Cta.getAttribute('href')).toBeNull()

    await tier2Cta.click()
    expect(new URL(page.url()).pathname).toBe(`/${locale}/pricing`)

    await completeInlineOtp(page)

    await expect(page.getByTestId('pricing-checkout-success')).toBeVisible()
    expect(new URL(page.url()).pathname).toBe(`/${locale}/pricing`)

    const resumedCall = checkoutCalls.findLast(c => c.sku === 'tier2_season_pass')
    expect(resumedCall).toMatchObject({
      sku: 'tier2_season_pass',
      locale,
    })

    const paddleCalls = await readPaddleCalls()
    expect(paddleCalls).not.toBeNull()
    expect(paddleCalls!.envs).toContain('sandbox')
    expect(paddleCalls!.opened).toHaveLength(1)
    expect(paddleCalls!.opened[0]?.transactionId).toBe('txn_sandbox_tier2_season_pass')
    expect(paddleCalls!.opened[0]?.settings?.successUrl).toBeUndefined()

    await expect(page.getByTestId('pricing-tier2-active')).toBeVisible()
    await expect(tier1Cta).toBeDisabled()
  }
})

test('pricing Tier 1 opens 1-school/cycle selector, handles directory-only vs verified cycles, and resumes tier1_single_eval checkout after OTP', async ({ page }) => {
  for (const locale of PRICING_LOCALES) {
    const { checkoutCalls, readPaddleCalls } = await setupPricingCheckoutMocks(page, false)

    await page.goto(`/${locale}/pricing`, { waitUntil: 'networkidle' })
    const tier1Cta = page.getByTestId('pricing-tier1-cta')
    await tier1Cta.click()
    expect(new URL(page.url()).pathname).toBe(`/${locale}/pricing`)

    const selector = page.getByTestId('pricing-school-selector')
    await expect(selector).toBeVisible()
    const searchInput = selector.getByTestId('pricing-school-search')
    const verifiedToggle = selector.getByTestId('pricing-school-verified-only')
    const confirmCheckoutBtn = selector.getByTestId('pricing-tier1-confirm-checkout')
    await expect(searchInput).toBeVisible()
    await expect(verifiedToggle).toBeVisible()

    // Collect verified-only school names first, then disable filter and pick a directory-only university.
    await setVerifiedOnlyFilter(verifiedToggle, true)
    const optionButtons = findUniversityOptionButtons(selector)
    const verifiedNames = new Set(
      (await optionButtons.allInnerTexts())
        .map(text => text.trim())
        .filter(text => text.length > 0 && text !== '×'),
    )
    expect(verifiedNames.size).toBeGreaterThan(0)

    await setVerifiedOnlyFilter(verifiedToggle, false)
    const allCount = await optionButtons.count()
    let clickedDirectoryOnly = false
    for (let idx = allCount - 1; idx >= 0; idx -= 1) {
      const candidate = optionButtons.nth(idx)
      const label = (await candidate.innerText()).trim()
      if (!label || label === '×') continue
      if (!verifiedNames.has(label)) {
        await candidate.click()
        clickedDirectoryOnly = true
        break
      }
    }
    expect(clickedDirectoryOnly, `${locale} should expose directory-only universities`).toBe(true)
    await expect(selector.getByTestId('pricing-school-no-cycles-notice')).toBeVisible()
    await expect(confirmCheckoutBtn).toBeDisabled()

    // Filter to verified-only universities and search Tsinghua
    await setVerifiedOnlyFilter(verifiedToggle, true)
    await searchInput.fill(SEARCH_VERIFIED_QUERY[locale])
    const tsinghuaItem = selector
      .locator('button, [role="option"], label')
      .filter({ hasText: new RegExp(SEARCH_VERIFIED_QUERY[locale], 'i') })
      .first()
    await expect(tsinghuaItem).toBeVisible()
    await tsinghuaItem.click()

    await expect(selector.getByTestId('pricing-school-no-cycles-notice')).toHaveCount(0)
    await expect(confirmCheckoutBtn).toBeEnabled()

    // Initiate Tier 1 checkout -> closes selector, opens InlineOtpModal, auto-resumes with real targetCycleIds
    await confirmCheckoutBtn.click()
    await expect(selector).toBeHidden()

    await completeInlineOtp(page)

    await expect(page.getByTestId('pricing-checkout-success')).toBeVisible()
    expect(new URL(page.url()).pathname).toBe(`/${locale}/pricing`)

    const tier1Call = checkoutCalls.findLast(c => c.sku === 'tier1_single_eval')
    expect(tier1Call).toBeDefined()
    expect(tier1Call?.locale).toBe(locale)
    expect(tier1Call?.targetCycleIds).toHaveLength(1)
    const chosenCycleId = tier1Call?.targetCycleIds?.[0] ?? ''
    expect(chosenCycleId.length).toBeGreaterThan(0)
    expect(chosenCycleId).not.toMatch(/^(collected:|official:|university:)/)

    const paddleCalls = await readPaddleCalls()
    expect(paddleCalls).not.toBeNull()
    expect(paddleCalls!.envs).toContain('sandbox')
    expect(paddleCalls!.opened[0]?.transactionId).toBe('txn_sandbox_tier1_single_eval')
    expect(paddleCalls!.opened[0]?.settings?.successUrl).toBeUndefined()
  }
})

test('mobile viewport (375x812) has zero horizontal overflow on /en/pricing, /zh/pricing, school selector, and OTP modal', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })

  for (const locale of PRICING_LOCALES) {
    await setupPricingCheckoutMocks(page, false)
    await page.goto(`/${locale}/pricing`, { waitUntil: 'networkidle' })
    await assertNoHorizontalOverflow(page, `/${locale}/pricing mobile`)

    await page.getByTestId('pricing-tier1-cta').click()
    const selector = page.getByTestId('pricing-school-selector')
    await expect(selector).toBeVisible()
    await assertNoHorizontalOverflow(page, `/${locale}/pricing school selector mobile`)
    const selectorBox = await selector.boundingBox()
    expect(selectorBox).not.toBeNull()
    expect(selectorBox!.x).toBeGreaterThanOrEqual(-1)
    expect(selectorBox!.x + selectorBox!.width).toBeLessThanOrEqual(376)

    await selector.locator('button[aria-label]').first().click()
    await expect(selector).toBeHidden()

    await page.getByTestId('pricing-tier2-cta').click()
    const otpModal = page.getByTestId('inline-otp-modal')
    await expect(otpModal).toBeVisible()
    await assertNoHorizontalOverflow(page, `/${locale}/pricing OTP step 1 mobile`)
    const otpBox = await otpModal.boundingBox()
    expect(otpBox).not.toBeNull()
    expect(otpBox!.x).toBeGreaterThanOrEqual(-1)
    expect(otpBox!.x + otpBox!.width).toBeLessThanOrEqual(376)

    await otpModal.getByTestId('inline-otp-email').fill('mobile-check@example.com')
    await otpModal.getByTestId('inline-otp-send').click()
    await expect(otpModal.getByTestId('inline-otp-code')).toBeVisible()
    await assertNoHorizontalOverflow(page, `/${locale}/pricing OTP step 2 mobile`)
  }
})
