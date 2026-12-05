import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { launchLocales } from '../../src/i18n/config'
import {
  LATEST_RELEASE_ANNOUNCEMENT_ID,
  RELEASE_ANNOUNCEMENT_STORAGE_KEY,
} from '../../src/i18n/release-announcement'

const MANUAL_NAME = 'Enter details manually'
const SUBMIT_NAME = 'Confirm choices and find programs'

function matchForm(page: Page) {
  return page.locator('main form').filter({ has: page.getByRole('button', { name: SUBMIT_NAME }) })
}

async function openManual(page: Page) {
  const degree = matchForm(page).getByLabel('Target degree')
  await expect(async () => {
    if (!await degree.isVisible()) {
      await page.getByRole('button', { name: MANUAL_NAME, exact: true }).click({ timeout: 1_500 })
    }
    await expect(degree).toBeVisible({ timeout: 1_500 })
  }).toPass({ timeout: 15_000 })
}

async function submitMasterEnglishMatch(page: Page) {
  await openManual(page)
  const form = matchForm(page)
  await form.getByLabel('Target degree').selectOption('master')
  await form.getByLabel('Teaching language').selectOption('English')
  const [response] = await Promise.all([
    page.waitForResponse(
      res => new URL(res.url()).pathname === '/api/student-match' && res.request().method() === 'POST',
      { timeout: 15_000 },
    ),
    form.getByRole('button', { name: SUBMIT_NAME }).click(),
  ])
  expect(response.ok()).toBe(true)

  const sortGroup = page.getByRole('group', { name: 'Sort by' })
  await sortGroup.getByRole('button', { name: 'Earliest deadline' }).click()
  await expect(page.locator('[data-group="confirmed"] [data-testid="match-card"]').first()).toBeVisible()
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(({ key, id }) => window.localStorage.setItem(key, id), {
    key: RELEASE_ANNOUNCEMENT_STORAGE_KEY,
    id: LATEST_RELEASE_ANNOUNCEMENT_ID,
  })
})

test('strict lazy fetch: /en/match triggers zero session or entitlements calls on mount and search', async ({ page }) => {
  const eagerAuthRequests: string[] = []
  page.on('request', req => {
    const pathname = new URL(req.url()).pathname
    if (pathname === '/api/student/session' || pathname === '/api/billing/entitlements') {
      eagerAuthRequests.push(`${req.method()} ${pathname}`)
    }
  })

  await page.goto('/en/match', { waitUntil: 'networkidle' })
  await expect(page.getByTestId('match-pool-banner')).toBeVisible()
  expect(eagerAuthRequests).toEqual([])

  await submitMasterEnglishMatch(page)
  expect(eagerAuthRequests).toEqual([])
})

test('progressive 1+2 identity funnel: anon 1st cycle passes, 2nd cycle opens InlineOtpModal with unchecked GDPR reminder opt-in and retries chat without duplicate bubbles', async ({ page }) => {
  let authenticated = false
  let anonUnlockedCycleId: string | null = null
  const fitCalls: Array<{ cycleId: string; action: string }> = []
  const reminderPayloads: unknown[] = []

  await page.route('**/api/student/session', async route => {
    const method = route.request().method()
    if (method === 'GET') {
      await route.fulfill({
        json: authenticated
          ? {
              available: true,
              authenticated: true,
              subject: 'stu_test_1',
              tier: 'otp_free',
              status: 'active',
              remainingFreeEvals: 2,
              unlockedCycleIds: anonUnlockedCycleId ? [anonUnlockedCycleId] : [],
              playbookSlotsUsed: 0,
              playbookSlotsLimit: 0,
              paidUntil: null,
              upgradeCreditCents: 0,
              reminderOptIn: reminderPayloads.length > 0,
            }
          : {
              available: true,
              authenticated: false,
              tier: 'anon',
              status: 'active',
              remainingFreeEvals: anonUnlockedCycleId ? 0 : 1,
              anonUnlockedCycleId,
              anonChatTurnsUsed: 0,
              unlockedCycleIds: anonUnlockedCycleId ? [anonUnlockedCycleId] : [],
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
      await route.fulfill({ json: { state: 'authenticated' } })
      return
    }
    await route.fulfill({ json: { state: 'sent' } })
  })

  await page.route('**/api/student/reminders', async route => {
    reminderPayloads.push(route.request().postDataJSON())
    await route.fulfill({ json: { ok: true, subscribed: true } })
  })

  await page.route('**/api/billing/entitlements', async route => {
    await route.fulfill({
      json: {
        authenticated,
        entitlement: null,
        upgradeQuote: null,
        slotsRemainingThisWeek: 5,
      },
    })
  })

  await page.route('**/api/cv-program-fit', async route => {
    const body = route.request().postDataJSON() as {
      action?: 'evaluate' | 'chat'
      cycleId: string
      message?: string
    }
    const action = body.action ?? 'evaluate'
    fitCalls.push({ cycleId: body.cycleId, action })

    if (!authenticated) {
      if (!anonUnlockedCycleId) {
        anonUnlockedCycleId = body.cycleId
      } else if (body.cycleId !== anonUnlockedCycleId) {
        await route.fulfill({
          status: 402,
          json: {
            error: 'otp_required',
            code: 'otp_required',
            remainingFree: 0,
            unlockedCycleId: anonUnlockedCycleId,
          },
        })
        return
      }
    }

    if (action === 'chat') {
      await route.fulfill({
        json: {
          chat: {
            reply: `Atlas AI chat answer for ${body.cycleId}`,
            groundedIn: ['cycle'],
            unconfirmedNote: '',
          },
          evaluatedOn: '2026-12-05',
        },
      })
      return
    }

    await route.fulfill({
      json: {
        evaluation: {
          fitVerdict: 'strong',
          headline: `Strong fit for ${body.cycleId}`,
          advantages: ['Bachelor degree matches entry requirements'],
          risks: ['Check tuition deposit timeline'],
          actionPlan: ['Prepare official transcripts'],
          questionsForAdmissions: ['Confirm scholarship deadline'],
        },
        evaluatedOn: '2026-12-05',
      },
    })
  })

  await page.goto('/en/match', { waitUntil: 'domcontentloaded' })
  await submitMasterEnglishMatch(page)

  const confirmedCards = page.locator('[data-group="confirmed"] [data-testid="match-card"]')
  await expect(confirmedCards.nth(1)).toBeVisible()

  // 1st cycle: evaluate + follow-up chat succeed as anon.
  await confirmedCards.nth(0).getByTestId('card-ask-atlas').click()
  const dialog1 = page.getByRole('dialog').first()
  await expect(dialog1).toBeVisible()

  await dialog1.getByTestId('advisor-evaluate-cta').click()
  await expect(dialog1.getByTestId('m4-fit-result')).toContainText('Strong fit for')

  const chatPrompt1 = 'What is the exact tuition fee?'
  await dialog1.locator('[data-testid="advisor-chat"] textarea').fill(chatPrompt1)
  await dialog1.getByTestId('advisor-chat-send').click()
  await expect(dialog1.locator('[data-role="user"]').filter({ hasText: chatPrompt1 })).toHaveCount(1)
  await expect(dialog1.locator('[data-role="assistant"]').first()).toContainText('Atlas AI chat answer for')

  await dialog1.getByRole('button', { name: 'Close' }).click()
  await expect(dialog1).toBeHidden()

  // 2nd distinct cycle: sending chat receives 402 otp_required -> opens InlineOtpModal inside ProgramFitAdvisor.
  await confirmedCards.nth(1).getByTestId('card-ask-atlas').click()
  const dialog2 = page.getByRole('dialog').first()
  await expect(dialog2).toBeVisible()

  const chatPrompt2 = 'Does my IELTS 7.0 meet the language requirement?'
  await dialog2.locator('[data-testid="advisor-chat"] textarea').fill(chatPrompt2)
  await dialog2.getByTestId('advisor-chat-send').click()

  const otpModal = page.getByTestId('inline-otp-modal')
  await expect(otpModal).toBeVisible()

  // Step 1: submit email.
  await otpModal.getByTestId('inline-otp-email').fill('applicant@example.com')
  await otpModal.getByTestId('inline-otp-send').click()

  // Step 2: GDPR deadline-reminder checkbox MUST be unchecked by default.
  const reminderCheckbox = otpModal.getByTestId('inline-otp-reminder-checkbox')
  await expect(reminderCheckbox).toBeVisible()
  await expect(reminderCheckbox).not.toBeChecked()

  await reminderCheckbox.check()
  await otpModal.getByTestId('inline-otp-code').fill('12345678')
  await otpModal.getByTestId('inline-otp-verify').click()

  // OTP completes -> reminder opt-in sent -> modal closes -> blocked chat auto-retries without duplicating user bubble.
  await expect(otpModal).toBeHidden()
  await expect(dialog2.locator('[data-role="assistant"]').first()).toContainText('Atlas AI chat answer for')
  await expect(dialog2.locator('[data-role="user"]').filter({ hasText: chatPrompt2 })).toHaveCount(1)

  expect(reminderPayloads).toEqual([
    expect.objectContaining({
      consent: true,
      email: 'applicant@example.com',
      locale: 'en',
    }),
  ])

  // Verify 2nd cycle evaluation also succeeds post-OTP.
  await dialog2.getByTestId('advisor-evaluate-cta').click()
  await expect(dialog2.getByTestId('m4-fit-result')).toContainText('Strong fit for')
  expect(fitCalls.some(c => c.action === 'chat')).toBe(true)
  expect(fitCalls.some(c => c.action === 'evaluate')).toBe(true)
})

test('live session sync via studycn:student-session-changed refreshes workspace or MatchDetail + PaywallPricingDrawer without page reload', async ({ page }) => {
  let authenticated = false
  let sessionGets = 0
  let entitlementsGets = 0
  const eagerMountAuthRequests: string[] = []
  let workspaceFetchCount = 0

  page.on('request', req => {
    const pathname = new URL(req.url()).pathname
    if (pathname === '/api/student/session' || pathname === '/api/billing/entitlements') {
      eagerMountAuthRequests.push(`${req.method()} ${pathname}`)
    }
  })

  await page.route('https://challenges.cloudflare.com/**', async route => {
    await route.fulfill({ status: 200, contentType: 'application/javascript', body: '' })
  })

  await page.route('**/api/student/workspace', async route => {
    workspaceFetchCount++
    await route.fulfill({
      json: authenticated
        ? {
            available: true,
            siteKey: 'mock-turnstile-site-key',
            workspace: {
              revision: 1,
              favorites: [],
              preferences: {},
            },
          }
        : {
            available: true,
            siteKey: 'mock-turnstile-site-key',
            workspace: null,
          },
    })
  })

  await page.route('**/api/student/session', async route => {
    const method = route.request().method()
    if (method === 'GET') {
      sessionGets++
      await route.fulfill({
        json: authenticated
          ? {
              available: true,
              authenticated: true,
              subject: 'stu_ws_1',
              tier: 'tier2_season',
              status: 'active',
              remainingFreeEvals: 20,
              unlockedCycleIds: [],
              playbookSlotsUsed: 0,
              playbookSlotsLimit: 5,
              paidUntil: '2027-06-05T00:00:00.000Z',
              upgradeCreditCents: 0,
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

    const body = route.request().postDataJSON() as { code?: string }
    if (body.code) {
      authenticated = true
      await route.fulfill({ json: { state: 'authenticated' } })
      return
    }
    await route.fulfill({ json: { state: 'sent' } })
  })

  await page.route('**/api/billing/entitlements', async route => {
    entitlementsGets++
    await route.fulfill({
      json: {
        authenticated,
        ...(authenticated ? { subject: 'stu_ws_1' } : {}),
        entitlement: authenticated
          ? {
              subject: 'stu_ws_1',
              tier: 'tier2_season',
              status: 'active',
              unlockedCycleIds: [],
              playbookCycleIds: [],
              evalCycleIds: [],
              deepEvalCount: 0,
              evalCap: 20,
              playbookSlotsLimit: 5,
              paidUntil: '2027-06-05T00:00:00.000Z',
              reminderOptIn: false,
              updatedAt: '2026-12-05T00:00:00.000Z',
            }
          : null,
        upgradeQuote: null,
        slotsRemainingThisWeek: 5,
      },
    })
  })

  await page.route('**/api/billing/checkout', async route => {
    if (!authenticated) {
      await route.fulfill({ status: 401, json: { error: 'unauthorized' } })
      return
    }
    await route.fulfill({
      json: {
        instantUpgrade: true,
        checkoutUrl: null,
        providerSessionId: 'up_sync_123',
      },
    })
  })

  await page.route('**/api/cv-program-fit', async route => {
    const body = route.request().postDataJSON() as { cycleId: string }
    if (!authenticated) {
      await route.fulfill({
        status: 402,
        json: {
          error: 'otp_required',
          code: 'otp_required',
          remainingFree: 0,
        },
      })
      return
    }
    await route.fulfill({
      json: {
        evaluation: {
          fitVerdict: 'strong',
          headline: `Synced fit evaluation for ${body.cycleId}`,
          advantages: ['Matches entry requirements'],
          risks: ['Verify deadline'],
          actionPlan: ['Prepare transcript'],
          questionsForAdmissions: ['Confirm scholarship'],
        },
        evaluatedOn: '2026-12-05',
      },
    })
  })

  await page.goto('/en/match', { waitUntil: 'networkidle' })
  await expect(page.getByTestId('match-pool-banner')).toBeVisible()
  expect(eagerMountAuthRequests).toEqual([])
  expect(workspaceFetchCount).toBe(0)

  const workspaceDetails = page.locator('details').filter({
    has: page.locator('summary', { hasText: 'Sync my shortlist' }),
  })
  const hasWorkspace = (await workspaceDetails.count()) > 0

  if (hasWorkspace) {
    // Open StudentWorkspace <details> BEFORE signing in so it hydrates unauthenticated state.
    await expect(workspaceDetails).toBeVisible()
    await Promise.all([
      page.waitForResponse(res => new URL(res.url()).pathname === '/api/student/workspace'),
      workspaceDetails.locator('summary').click(),
    ])
    await expect(workspaceDetails.getByLabel('Email address')).toBeVisible()
    await expect(workspaceDetails.getByRole('button', { name: 'Sign out' })).toHaveCount(0)
    expect(workspaceFetchCount).toBe(1)

    // Search and sign in via InlineOtpModal inside ProgramFitAdvisor.
    await submitMasterEnglishMatch(page)
    const confirmedCards = page.locator('[data-group="confirmed"] [data-testid="match-card"]')
    await confirmedCards.first().getByTestId('card-ask-atlas').click()

    const matchDialog = page.getByRole('dialog').first()
    await expect(matchDialog).toBeVisible()
    await matchDialog.getByTestId('advisor-evaluate-cta').click()

    const otpModal = page.getByTestId('inline-otp-modal')
    await expect(otpModal).toBeVisible()
    await otpModal.getByTestId('inline-otp-email').fill('sync-test@example.com')
    await otpModal.getByTestId('inline-otp-send').click()
    await otpModal.getByTestId('inline-otp-code').fill('12345678')

    await Promise.all([
      page.waitForResponse(res => new URL(res.url()).pathname === '/api/student/workspace' && res.status() === 200),
      otpModal.getByTestId('inline-otp-verify').click(),
    ])

    await expect(otpModal).toBeHidden()
    await expect(matchDialog.getByTestId('m4-fit-result')).toContainText('Synced fit evaluation for')
    await matchDialog.getByRole('button', { name: 'Close' }).click()
    await expect(matchDialog).toBeHidden()

    // StudentWorkspace refreshed via studycn:student-session-changed without page reload.
    expect(workspaceFetchCount).toBeGreaterThanOrEqual(2)
    await expect(workspaceDetails.getByRole('button', { name: /Save this device/i })).toBeVisible()
    await expect(workspaceDetails.getByRole('button', { name: 'Restore from the cloud' })).toBeVisible()
    await expect(workspaceDetails.getByRole('button', { name: 'Sign out' })).toBeVisible()
    return
  }

  // Default syncEnabled === false (no Upstash/Resend env vars in next start):
  // verify studycn:student-session-changed refreshes MatchDetail + PaywallPricingDrawer live after InlineOtpModal sign-in.
  await submitMasterEnglishMatch(page)
  const confirmedCards = page.locator('[data-group="confirmed"] [data-testid="match-card"]')
  await confirmedCards.first().getByTestId('card-ask-atlas').click()

  const matchDialog = page.getByRole('dialog').first()
  await expect(matchDialog).toBeVisible()
  await expect(matchDialog.getByTestId('playbook-locked')).toBeVisible()
  expect(sessionGets).toBe(1)

  // Open PaywallPricingDrawer while unauthenticated, then trigger InlineOtpModal via 401 checkout.
  await matchDialog.getByTestId('playbook-upgrade-cta').click()
  const paywall = page.getByTestId('paywall-drawer')
  await expect(paywall).toBeVisible()
  await expect(paywall.getByTestId('paywall-tier1-cta')).toBeEnabled()
  expect(entitlementsGets).toBe(1)

  await paywall.getByTestId('paywall-tier1-cta').click()
  const otpModal = page.getByTestId('inline-otp-modal')
  await expect(otpModal).toBeVisible()

  await otpModal.getByTestId('inline-otp-email').fill('sync-test@example.com')
  await otpModal.getByTestId('inline-otp-send').click()
  await otpModal.getByTestId('inline-otp-code').fill('12345678')

  await Promise.all([
    page.waitForResponse(res => new URL(res.url()).pathname === '/api/student/session' && res.request().method() === 'GET'),
    otpModal.getByTestId('inline-otp-verify').click(),
  ])

  await expect(otpModal).toBeHidden()
  // MatchDetail refreshed live via studycn:student-session-changed -> PlaybookPanel unlocked without reload.
  expect(sessionGets).toBeGreaterThanOrEqual(2)
  await expect(matchDialog.getByTestId('playbook-locked')).toHaveCount(0)
  await expect(matchDialog.getByTestId('playbook-generate-cta')).toBeVisible()

  // Verify PaywallPricingDrawer also refreshes live on studycn:student-session-changed without reload.
  await matchDialog.getByRole('button', { name: 'Close' }).click()
  await expect(matchDialog).toBeHidden()

  authenticated = false
  await page.goto('/en/universities/tsinghua-university', { waitUntil: 'domcontentloaded' })
  await page.getByTestId('reality-check-unlock-cta').click()
  const uniPaywall = page.getByTestId('paywall-drawer')
  await expect(uniPaywall).toBeVisible()
  await expect(uniPaywall.getByTestId('paywall-tier2-cta')).toBeVisible()
  const entitlementsBeforeEvent = entitlementsGets

  authenticated = true
  await Promise.all([
    page.waitForResponse(res => new URL(res.url()).pathname === '/api/billing/entitlements' && res.status() === 200),
    page.evaluate(() => window.dispatchEvent(new Event('studycn:student-session-changed'))),
  ])
  expect(entitlementsGets).toBe(entitlementsBeforeEvent + 1)
  await uniPaywall.getByRole('button', { name: 'Close' }).click()
  await expect(uniPaywall).toBeHidden()
  await expect(page.getByTestId('reality-check-tier2-unlocked')).toBeVisible()
})

test('paywall drawer, Tier 1 credit + Tier 3 waitlist, Tier 2 Playbook drafts, and PDF/.ics exports', async ({ page }) => {
  let tier: 'tier1_single' | 'tier2_season' = 'tier1_single'
  const waitlistSubmissions: unknown[] = []
  const draftRequests: Array<{ draftKind: string; cycleId: string }> = []

  await page.route('**/api/student/session', async route => {
    await route.fulfill({
      json: {
        available: true,
        authenticated: true,
        subject: 'stu_paid_1',
        tier,
        status: 'active',
        remainingFreeEvals: tier === 'tier2_season' ? 20 : 0,
        unlockedCycleIds: tier === 'tier2_season' ? ['cycle-unlocked-all'] : ['cycle-other-t1'],
        playbookSlotsUsed: 1,
        playbookSlotsLimit: tier === 'tier2_season' ? 5 : 1,
        paidUntil: '2027-06-05T00:00:00.000Z',
        upgradeCreditCents: tier === 'tier2_season' ? 0 : 990,
        reminderOptIn: false,
      },
    })
  })

  await page.route('**/api/billing/entitlements', async route => {
    await route.fulfill({
      json: {
        authenticated: true,
        subject: 'stu_paid_1',
        entitlement: {
          subject: 'stu_paid_1',
          tier,
          status: 'active',
          unlockedCycleIds: tier === 'tier2_season' ? [] : ['cycle-other-t1'],
          playbookCycleIds: [],
          evalCycleIds: ['cycle-other-t1'],
          deepEvalCount: 0,
          evalCap: tier === 'tier2_season' ? 20 : 1,
          playbookSlotsLimit: tier === 'tier2_season' ? 5 : 1,
          paidUntil: '2027-06-05T00:00:00.000Z',
          reminderOptIn: false,
          updatedAt: '2026-12-05T00:00:00.000Z',
        },
        upgradeQuote: tier === 'tier1_single'
          ? {
              eligible: true,
              appliedCreditOrderId: 'ord_t1_1',
              sourceCurrency: 'USD',
              targetCurrency: 'USD',
              tier2ListPriceCents: 2900,
              unusedCreditCents: 990,
              deltaCents: 1910,
            }
          : null,
        slotsRemainingThisWeek: 4,
      },
    })
  })

  await page.route('**/api/billing/waitlist', async route => {
    waitlistSubmissions.push(route.request().postDataJSON())
    await route.fulfill({ json: { status: 'waitlisted', slotsRemainingThisWeek: 3 } })
  })

  await page.route('**/api/billing/checkout', async route => {
    tier = 'tier2_season'
    await route.fulfill({
      json: {
        instantUpgrade: true,
        checkoutUrl: null,
        providerSessionId: 'up_t2_123',
      },
    })
  })

  await page.route('**/api/cv-program-fit', async route => {
    const body = route.request().postDataJSON() as { cycleId: string }
    if (tier !== 'tier2_season') {
      await route.fulfill({
        status: 402,
        json: {
          error: 'upgrade_required',
          code: 'upgrade_required',
          tier: 'tier1_single',
          upgradeEligible: true,
          unusedCreditCents: 990,
        },
      })
      return
    }
    await route.fulfill({
      json: {
        evaluation: {
          fitVerdict: 'strong',
          headline: `Season Pass evaluation for ${body.cycleId}`,
          advantages: ['Strong academic profile'],
          risks: ['Prepare notarized transcripts early'],
          actionPlan: ['Submit before deadline'],
          questionsForAdmissions: ['Verify scholarship slot'],
        },
        evaluatedOn: '2026-12-05',
      },
    })
  })

  await page.route('**/api/playbook/drafts', async route => {
    const body = route.request().postDataJSON() as {
      draftKind: 'personal_statement' | 'study_plan' | 'supervisor_email'
      cycleId: string
    }
    draftRequests.push({ draftKind: body.draftKind, cycleId: body.cycleId })
    await route.fulfill({
      json: {
        draft: {
          kind: body.draftKind,
          title: `Generated ${body.draftKind} draft`,
          sections: [
            {
              heading: 'Opening Positioning',
              guidance: 'Highlight research alignment and verified academic background.',
              draftParagraph: `Atlas AI tailored ${body.draftKind} paragraph for ${body.cycleId}.`,
            },
          ],
          checklistReminders: ['Verify official document format requirements'],
          disclaimer: 'Drafted by Atlas AI Agent. Tailor in your own voice.',
        },
        generatedOn: '2026-12-05',
      },
    })
  })

  await page.goto('/en/match', { waitUntil: 'domcontentloaded' })
  await submitMasterEnglishMatch(page)

  const confirmedCards = page.locator('[data-group="confirmed"] [data-testid="match-card"]')
  await expect(confirmedCards.nth(1)).toBeVisible()

  // Trigger 402 upgrade_required -> opens PaywallPricingDrawer.
  await confirmedCards.nth(0).getByTestId('card-ask-atlas').click()
  const matchDialog = page.getByRole('dialog').first()
  await matchDialog.getByTestId('advisor-evaluate-cta').click()

  const paywall = page.getByTestId('paywall-drawer')
  await expect(paywall).toBeVisible()
  await expect(paywall.getByTestId('paywall-reason-banner')).toBeVisible()
  await expect(paywall.getByTestId('anti-agency-banner')).toContainText(/Direct-Apply Toolkit/i)
  await expect(paywall.getByTestId('anti-agency-banner')).toContainText(/0% university kickbacks/i)
  await expect(paywall.getByTestId('paywall-tier1-card')).toContainText('$9.90 / ¥69')
  await expect(paywall.getByTestId('paywall-tier2-card')).toContainText('$29.00 / ¥199')
  await expect(paywall.getByTestId('paywall-tier2-card')).toContainText('$14.90–$19.00')
  await expect(paywall.getByTestId('paywall-upgrade-credit')).toContainText('-$9.90')
  await expect(paywall.getByTestId('paywall-tier2-cta')).toContainText('$19.10 delta')

  // Verify Tier 3 waitlist requires non-guarantee consent checkbox.
  const waitlistSection = paywall.getByTestId('paywall-tier3-waitlist')
  const noGuaranteeCheckbox = waitlistSection.getByTestId('tier3-no-guarantee-checkbox')
  const waitlistSubmit = waitlistSection.getByTestId('tier3-waitlist-submit')
  await expect(noGuaranteeCheckbox).not.toBeChecked()
  await expect(waitlistSubmit).toBeDisabled()

  await waitlistSection.locator('input[type="email"]').fill('waitlist@example.com')
  await noGuaranteeCheckbox.check()
  await expect(waitlistSubmit).toBeEnabled()
  await waitlistSubmit.click()
  await expect(waitlistSection.getByTestId('paywall-waitlist-success')).toBeVisible()
  expect(waitlistSubmissions).toEqual([
    expect.objectContaining({
      sku: 'tier3_doc_polish',
      email: 'waitlist@example.com',
      consentNoGuarantee: true,
    }),
  ])

  // Upgrade to Tier 2 Season Pass -> unlocks PlaybookPanel inside MatchDetail.
  await paywall.getByTestId('paywall-tier2-cta').click()
  await expect(paywall).toBeHidden()

  const playbook = matchDialog.getByTestId('playbook-panel')
  await expect(playbook).toBeVisible()
  await expect(playbook.getByTestId('playbook-locked')).toHaveCount(0)

  // Generate all 3 Playbook drafts (PS, Study Plan, Supervisor Email).
  for (const kind of ['personal_statement', 'study_plan', 'supervisor_email'] as const) {
    await playbook.getByTestId(`playbook-tab-${kind}`).click()
    await playbook.getByTestId('playbook-generate-cta').click()
    await expect(playbook.getByTestId('playbook-draft-result')).toContainText(`Generated ${kind} draft`)
  }
  expect(draftRequests.map(r => r.draftKind)).toEqual([
    'personal_statement',
    'study_plan',
    'supervisor_email',
  ])

  // Trigger .ics download from PlaybookPanel and verify RFC 5545 VCALENDAR output.
  const [playbookIcsDownload] = await Promise.all([
    page.waitForEvent('download'),
    playbook.getByTestId('playbook-export-ics').click(),
  ])
  const playbookIcsPath = await playbookIcsDownload.path()
  expect(playbookIcsPath).toBeTruthy()
  const playbookIcsText = readFileSync(playbookIcsPath!, 'utf8')
  expect(playbookIcsText).toContain('BEGIN:VCALENDAR')
  expect(playbookIcsText).toContain('BEGIN:VEVENT')
  expect(playbookIcsText).toContain('TRIGGER:-P30D')
  expect(playbookIcsText).toContain('TRIGGER:-P7D')
  expect(playbookIcsText).toContain('TRIGGER:-P1D')
  expect(playbookIcsText).toContain('END:VCALENDAR')

  // Trigger PDF/print packet export (in Chromium, noopener popup returns null and downloads HTML packet;
  // if a browser context allows popup, verify popup content and print invocation as well).
  await page.evaluate(() => {
    ;(window as unknown as { __origOpen?: typeof window.open }).__origOpen = window.open
    window.open = () => null
  })
  const [playbookHtmlDownload] = await Promise.all([
    page.waitForEvent('download'),
    playbook.getByTestId('playbook-export-pdf').click(),
  ])
  const playbookHtmlPath = await playbookHtmlDownload.path()
  expect(playbookHtmlPath).toBeTruthy()
  const playbookHtml = readFileSync(playbookHtmlPath!, 'utf8')
  expect(playbookHtml).toContain('Atlas AI')
  expect(playbookHtml).toContain('Generated personal_statement draft')
  expect(playbookHtml).toContain('Generated study_plan draft')
  expect(playbookHtml).toContain('Generated supervisor_email draft')
  expect(playbookHtml).not.toMatch(/minimax|\bm4\b/iu)

  await matchDialog.getByRole('button', { name: 'Close' }).click()
  await expect(matchDialog).toBeHidden()

  // Select 2 cards and export .ics from ApplicationChecklistSheet.
  await confirmedCards.nth(0).getByRole('button', { name: '+ Checklist' }).click()
  await confirmedCards.nth(1).getByRole('button', { name: '+ Checklist' }).click()
  await page.getByTestId('checklist-bar').getByRole('button', { name: /Build material diff/i }).click()

  const checklistDialog = page.getByRole('dialog').first()
  await expect(checklistDialog).toBeVisible()
  const [checklistIcsDownload] = await Promise.all([
    page.waitForEvent('download'),
    checklistDialog.getByTestId('checklist-export-ics').click(),
  ])
  const checklistIcsPath = await checklistIcsDownload.path()
  expect(checklistIcsPath).toBeTruthy()
  const checklistIcsText = readFileSync(checklistIcsPath!, 'utf8')
  expect(checklistIcsText).toContain('BEGIN:VCALENDAR')
  expect(checklistIcsText).toContain('BEGIN:VEVENT')
  expect(checklistIcsText).toContain('END:VCALENDAR')
})

test('dual-layer moat: RealityCheckCard renders outside #official-evidence with free teaser and locked Tier 2 preview on university, city, and program pages', async ({ page }) => {
  for (const routePath of [
    '/en/universities/tsinghua-university',
    '/en/cities/beijing',
    '/en/programs/vm-tsinghua-sigs-iadi-master',
  ]) {
    const response = await page.goto(routePath, { waitUntil: 'domcontentloaded' })
    expect(response?.status()).toBe(200)

    const realityCard = page.locator('[data-testid="reality-check-card"][data-layer="community-digest"]')
    await expect(realityCard).toBeVisible()
    await expect(realityCard).toContainText(/Student Reality Check/i)
    await expect(realityCard).toContainText(/¥/)
    await expect(realityCard.getByTestId('reality-check-tier2-locked')).toBeVisible()
    await expect(realityCard.getByTestId('reality-check-unlock-cta')).toBeVisible()

    if (!routePath.includes('/cities/')) {
      await expect(page.locator('#official-evidence')).toBeVisible()
      await expect(page.locator('#official-evidence [data-testid="reality-check-card"]')).toHaveCount(0)
    }
  }
})

test('6-locale branding check: zero MiniMax or M4 strings on privacy and university pages across all 6 locales', async ({ page }) => {
  for (const locale of launchLocales) {
    for (const suffix of ['privacy', 'universities/tsinghua-university']) {
      const response = await page.goto(`/${locale}/${suffix}`, { waitUntil: 'domcontentloaded' })
      expect(response?.status()).toBe(200)
      if (suffix.startsWith('universities/')) {
        await expect(page.getByTestId('reality-check-card')).toBeVisible()
      }
      const bodyText = await page.locator('body').innerText()
      expect(bodyText, `Unexpected vendor label on /${locale}/${suffix}`).not.toMatch(/minimax|\bm4\b/iu)
    }
  }
})
