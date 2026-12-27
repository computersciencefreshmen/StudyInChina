import { expect, test, type Page } from '@playwright/test'
import { launchLocales } from '../../src/i18n/config'
import { supportsEvaluation } from '../../src/lib/billing/coverage'
import type { StudentMatchEntry } from '../../src/lib/student-matching'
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

async function submitProfile(page: Page) {
  const [response] = await Promise.all([
    page.waitForResponse(
      res => new URL(res.url()).pathname === '/api/student-match' && res.request().method() === 'POST',
      { timeout: 15_000 },
    ),
    matchForm(page).getByRole('button', { name: SUBMIT_NAME }).click(),
  ])
  expect(response.ok()).toBe(true)
  await expect(matchForm(page).getByRole('button', { name: SUBMIT_NAME })).toBeVisible()
  return response
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(({ key, id }) => window.localStorage.setItem(key, id), {
    key: RELEASE_ANNOUNCEMENT_STORAGE_KEY,
    id: LATEST_RELEASE_ANNOUNCEMENT_ID,
  })
})

test('shows pool-transparency banner immediately on /en/match and links to the full catalog', async ({ page }) => {
  await page.goto('/en/match', { waitUntil: 'domcontentloaded' })
  const banner = page.getByTestId('match-pool-banner')
  await expect(banner).toBeVisible()
  await expect(banner).toContainText(/deeply verified active cycles/i)
  const catalogLink = banner.getByRole('link', { name: /Browse full catalog/i })
  await expect(catalogLink).toBeVisible()
  await expect(catalogLink).toHaveAttribute('href', '/en/programs')
})

test('enforces school diversity, badges for each supported rank and bilingual matches across sort modes', async ({ page }) => {
  await page.goto('/en/match', { waitUntil: 'domcontentloaded' })
  await openManual(page)

  const form = matchForm(page)
  await form.getByLabel('Target degree').selectOption('master')
  await form.getByLabel('Teaching language').selectOption('English')
  const response = await submitProfile(page)
  const data: { confirmedMatches: Array<{ row: { cycleId: string; bestRank?: number; qsRank?: number } }> } = await response.json()
  const confirmed = new Map(data.confirmedMatches.map(({ row }) => [row.cycleId, row]))
  expect(confirmed.size).toBeGreaterThan(1)

  await expect(page.getByTestId('match-pool-banner')).toBeVisible()

  const confirmedGroup = page.locator('[data-group="confirmed"]')
  const confirmedCards = confirmedGroup.locator('[data-testid="match-card"]')
  await expect(confirmedCards.first()).toBeVisible()

  const sortGroup = page.getByRole('group', { name: 'Sort by' })
  for (const label of ['Best overall', 'University rank', 'Earliest deadline', 'Lowest tuition']) {
    const sortButton = sortGroup.getByRole('button', { name: label })
    await sortButton.click()
    await expect(sortButton).toHaveAttribute('aria-pressed', 'true')

    const cardCount = await confirmedCards.count()
    expect(cardCount).toBeGreaterThan(0)
    expect(cardCount).toBeLessThanOrEqual(5)

    const schoolCounts = new Map<string, number>()
    // Live evidence expires. The fixed pool test enforces the 80% data target.
    // On a changing date require every supported badge and no invented rank.
    for (let i = 0; i < cardCount; i++) {
      const card = confirmedCards.nth(i)
      const school = (await card.locator('p').first().innerText()).trim()
      schoolCounts.set(school, (schoolCounts.get(school) ?? 0) + 1)
      const cycleId = await card.getAttribute('data-cycle-id')
      const row = confirmed.get(cycleId ?? '')
      expect(row, cycleId ?? 'no cycle').toBeDefined()
      const rank = row!.bestRank ?? row!.qsRank
      const badges = card.locator('[data-rank="true"]')
      if (rank) await expect(badges.filter({ hasText: new RegExp(`\\b${rank}\\b`) }).first()).toBeVisible()
      else await expect(badges).toHaveCount(0)
    }

    for (const count of schoolCounts.values()) {
      expect(count).toBeLessThanOrEqual(2)
    }
  }

  // Expand confirmed matches (or filter by arts-design) to verify Bilingual programs appear without language conflict.
  await form.getByLabel('Field of study').selectOption('arts-design')
  await submitProfile(page)

  const showAllBtn = confirmedGroup.getByRole('button', { name: /Show all/i })
  if (await showAllBtn.isVisible()) {
    await showAllBtn.click()
  }

  const supported = page.locator('[data-testid="shortlist-cards"] article[data-verification-tier="verified"]')
  const tsinghuaCard = supported.filter({ hasText: 'Intelligent Art and Design Innovation' })
  const sjtuCard = supported.filter({ hasText: 'Master of Design (International)' })
  await expect(tsinghuaCard).toHaveCount(1)
  await expect(sjtuCard).toHaveCount(1)
  await expect(tsinghuaCard).not.toContainText(/Language: differs/i)
  await expect(sjtuCard).not.toContainText(/Language: differs/i)
})

test('opens advisor section from card CTA, strips PII in manual note, and persists checklist + advisorCache across filter changes and reload', async ({ page }) => {
  let fitRequests = 0
  let evaluatedCycleId: string | undefined
  await page.route('**/api/cv-program-fit', async route => {
    fitRequests++
    const body = route.request().postDataJSON() as { cycleId?: string }
    evaluatedCycleId = body.cycleId
    await route.fulfill({
      json: {
        evaluation: {
          fitVerdict: 'moderate',
          headline: `Mock evaluation for ${body.cycleId ?? 'cycle'}`,
          advantages: ['Matches bachelor requirement'],
          risks: ['Check tuition budget gap'],
          actionPlan: ['Prepare official transcripts'],
          questionsForAdmissions: ['Confirm scholarship deadline'],
        },
        evaluatedOn: '2026-12-05',
        model: 'MiniMax-M4',
      },
    })
  })

  await page.goto('/en/match', { waitUntil: 'domcontentloaded' })
  await openManual(page)

  const form = matchForm(page)
  await form.getByLabel('Target degree').selectOption('master')
  await form.getByLabel('Teaching language').selectOption('English')
  await submitProfile(page)

  // 1. Click "Evaluate with Atlas AI ->" on the first confirmed card and add a manual note with PII stripped.
  const confirmedCards = page.locator('[data-group="confirmed"] [data-testid="match-card"]')
  await expect(confirmedCards.nth(1)).toBeVisible()

  await confirmedCards.first().getByTestId('card-ask-atlas').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('#match-detail-m4')).toBeInViewport()

  const factsBox = dialog.getByTestId('advisor-facts')
  const noteForm = dialog.getByTestId('advisor-add-fact-form')
  await expect(factsBox).toBeVisible()
  await expect(noteForm).toBeVisible()

  await noteForm.locator('select').selectOption('scores')
  await noteForm.locator('input[type="text"]').fill('GPA 3.85 email student@example.com phone +86 138 0013 8000')
  await noteForm.getByRole('button', { name: 'Add note' }).click()

  await expect(factsBox).toContainText('GPA 3.85 email [removed] phone [removed]')
  expect(fitRequests).toBe(0)

  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()

  // 2. Select 2 confirmed cards for the checklist and toggle a checklist item.
  await confirmedCards.nth(0).getByRole('button', { name: '+ Checklist' }).click()
  await confirmedCards.nth(1).getByRole('button', { name: '+ Checklist' }).click()
  await expect(page.getByTestId('checklist-bar')).toBeVisible()

  await page.getByTestId('checklist-bar').getByRole('button', { name: /Build material diff/i }).click()
  const checklistDialog = page.getByRole('dialog')
  await expect(checklistDialog).toBeVisible()
  const firstCheckbox = checklistDialog.getByRole('checkbox').first()
  await expect(firstCheckbox).toBeVisible()
  await firstCheckbox.check()
  await expect(firstCheckbox).toBeChecked()
  await checklistDialog.getByRole('button', { name: 'Close' }).click()
  await expect(checklistDialog).toBeHidden()

  // 3. Broad searches can return ten partial leads. Ask for computing and
  // select a verified cycle that remains over budget after the next filter.
  await form.getByLabel('Field of study').selectOption('computing-data')
  await form.locator('details summary').click()
  await form.getByLabel('Annual tuition budget (CNY)').fill('1000')
  const response = await submitProfile(page)
  const { nearMatches }: { nearMatches: StudentMatchEntry[] } = await response.json()
  const eligible = nearMatches.find(({ row, reasons }) => supportsEvaluation(row)
    && (row.budget?.value ?? 0) > 5000
    && reasons.some(reason => reason.key === 'budget' && reason.state === 'conflict'))
  expect(eligible, 'Expected an AI-eligible computing alternative above both budgets').toBeDefined()
  const { cycleId, name } = eligible!.row

  // A different degree or school can have the same name. Track the exact
  // cycle through rerenders and the reload, just like the advisor cache does.
  const nearDetails = page.locator('details').filter({ hasText: 'Other options to consider' })
  const nearCard = nearDetails.locator(`[data-testid="match-card"][data-cycle-id="${cycleId}"]`)
  async function showNearCard() {
    await expect(nearDetails).toBeVisible()
    if (await nearDetails.getAttribute('open') === null) await nearDetails.locator('summary').click()
    await expect(nearCard).toBeVisible()
    await expect(nearCard).toHaveAttribute('data-verification-tier', 'verified')
    await expect(nearCard.locator('h3')).toHaveText(name)
  }
  await showNearCard()
  await nearCard.getByTestId('card-ask-atlas').click()
  const advisorDialog = page.getByRole('dialog')
  await expect(advisorDialog.locator('#match-detail-m4')).toBeInViewport()
  await advisorDialog.getByRole('button', { name: 'Evaluate fit with AI Agent' }).click()
  await expect(advisorDialog.getByTestId('m4-fit-result')).toContainText('Good fit · verify details')
  expect(fitRequests).toBe(1)
  expect(evaluatedCycleId).toBe(cycleId)
  await advisorDialog.getByRole('button', { name: 'Close' }).click()

  await expect(nearCard).toContainText('Good fit · verify details')

  // 4. Tweak budget filter without losing cached evaluation on the near-match card.
  await form.getByLabel('Annual tuition budget (CNY)').fill('5000')
  await submitProfile(page)
  await showNearCard()
  await expect(nearCard).toContainText('Good fit · verify details')

  // 5. Reload page and verify checklist selection/items, advisorCache, and sharedFacts all persist.
  await page.reload({ waitUntil: 'domcontentloaded' })
  await openManual(page)
  const reloadedForm = matchForm(page)
  await reloadedForm.getByLabel('Target degree').selectOption('master')
  await reloadedForm.getByLabel('Teaching language').selectOption('English')
  await submitProfile(page)

  // Verify checklist selection and checked item persisted.
  await expect(page.getByTestId('checklist-bar')).toBeVisible()
  await expect(page.locator('[data-group="confirmed"] [data-testid="match-card"][data-selected="true"]')).toHaveCount(2)
  await page.getByTestId('checklist-bar').getByRole('button', { name: /Build material diff/i }).click()
  await expect(page.getByRole('dialog').getByRole('checkbox').first()).toBeChecked()
  await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click()

  // Verify near-match verdict badge and manual note persisted after reload.
  await reloadedForm.getByLabel('Field of study').selectOption('computing-data')
  await reloadedForm.locator('details summary').click()
  await reloadedForm.getByLabel('Annual tuition budget (CNY)').fill('5000')
  await submitProfile(page)

  await showNearCard()
  await expect(nearCard).toContainText('Good fit · verify details')

  await nearCard.getByTestId('card-ask-atlas').click()
  await expect(page.getByRole('dialog').getByTestId('advisor-facts')).toContainText('GPA 3.85 email [removed] phone [removed]')
  expect(fitRequests).toBe(1)
  await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click()
})

test('renders zero MiniMax or M4 strings on /match across all 6 launch locales', async ({ page }) => {
  for (const locale of launchLocales) {
    await page.goto(`/${locale}/match`, { waitUntil: 'domcontentloaded' })
    await expect(page.getByTestId('match-pool-banner')).toBeVisible()
    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/minimax|\bm4\b/iu)
  }
})
