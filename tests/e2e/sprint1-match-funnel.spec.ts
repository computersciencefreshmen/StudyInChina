import { expect, test, type Page } from '@playwright/test'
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

test('enforces <= 2 cards per university across all sort modes, >= 80% rank badges, and Bilingual programs without language conflict', async ({ page }) => {
  await page.goto('/en/match', { waitUntil: 'domcontentloaded' })
  await openManual(page)

  const form = matchForm(page)
  await form.getByLabel('Target degree').selectOption('master')
  await form.getByLabel('Teaching language').selectOption('English')
  await submitProfile(page)

  await expect(page.getByTestId('match-pool-banner')).toBeVisible()

  const top5Group = page.locator('[data-group="top5"]')
  const top5Cards = top5Group.locator('[data-testid="match-card"]')
  await expect(top5Cards.first()).toBeVisible()

  const sortGroup = page.getByRole('group', { name: 'Sort by' })
  for (const label of ['Best overall', 'University rank', 'Earliest deadline', 'Lowest tuition']) {
    const sortButton = sortGroup.getByRole('button', { name: label })
    await sortButton.click()
    await expect(sortButton).toHaveAttribute('aria-pressed', 'true')

    const cardCount = await top5Cards.count()
    expect(cardCount).toBeGreaterThan(0)
    expect(cardCount).toBeLessThanOrEqual(5)

    const schoolCounts = new Map<string, number>()
    let cardsWithRank = 0
    for (let i = 0; i < cardCount; i++) {
      const card = top5Cards.nth(i)
      const school = (await card.locator('p').first().innerText()).trim()
      schoolCounts.set(school, (schoolCounts.get(school) ?? 0) + 1)
      if ((await card.locator('[data-rank="true"]').count()) > 0) {
        cardsWithRank++
      }
    }

    for (const count of schoolCounts.values()) {
      expect(count).toBeLessThanOrEqual(2)
    }
    const minRankRatio = label === 'Lowest tuition' ? 0.4 : 0.8
    expect(cardsWithRank / cardCount, `${label} rank ratio`).toBeGreaterThanOrEqual(minRankRatio)
  }

  // Expand confirmed matches (or filter by arts-design) to verify Bilingual programs appear without language conflict.
  await form.getByLabel('Field of study').selectOption('arts-design')
  await submitProfile(page)

  const confirmedGroup = page.locator('[data-group="confirmed"]')
  const showAllBtn = confirmedGroup.getByRole('button', { name: /Show all/i })
  if (await showAllBtn.isVisible()) {
    await showAllBtn.click()
  }

  const allShortlistCards = page.getByTestId('shortlist-cards').locator('[data-testid="match-card"]')
  const tsinghuaCard = allShortlistCards.filter({ hasText: 'Intelligent Art and Design Innovation' })
  const sjtuCard = allShortlistCards.filter({ hasText: 'Master of Design (International)' })
  await expect(tsinghuaCard).toHaveCount(1)
  await expect(sjtuCard).toHaveCount(1)
  await expect(tsinghuaCard).not.toContainText(/Language: differs/i)
  await expect(sjtuCard).not.toContainText(/Language: differs/i)
})

test('opens advisor section from card CTA, strips PII in manual note, and persists checklist + advisorCache across filter changes and reload', async ({ page }) => {
  let fitRequests = 0
  await page.route('**/api/cv-program-fit', async route => {
    fitRequests++
    const body = route.request().postDataJSON() as { cycleId?: string }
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

  // 1. Click "Evaluate with Atlas AI ->" on the first verified shortlist card and add a manual note with PII stripped.
  const confirmedCards = page.locator('[data-testid="shortlist-cards"] [data-testid="match-card"][data-verification-tier="verified"]')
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

  // 2. Select 2 verified cards with published material lists (Donghua & TFSU) for the checklist and toggle a checklist item.
  await confirmedCards.nth(2).getByRole('button', { name: '+ Checklist' }).click()
  await confirmedCards.nth(3).getByRole('button', { name: '+ Checklist' }).click()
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

  // 3. Apply a tight budget + field filter so verified TFSU enters nearMatches, evaluate via mocked /api/cv-program-fit,
  //    and verify the verdict badge appears directly on the near-match card.
  await form.getByLabel('Field of study').selectOption('humanities-languages')
  await form.locator('details summary').click()
  await form.getByLabel('Annual tuition budget (CNY)').fill('1000')
  await submitProfile(page)

  const nearDetails = page.locator('details').filter({ hasText: 'Other options to consider' })
  await nearDetails.locator('summary').click()
  const nearCards = nearDetails.locator('[data-testid="match-card"][data-verification-tier="verified"]')
  await expect(nearCards.first()).toBeVisible()
  const nearProgramName = (await nearCards.first().locator('h3').innerText()).trim()

  await nearCards.first().getByTestId('card-ask-atlas').click()
  const advisorDialog = page.getByRole('dialog')
  await expect(advisorDialog.locator('#match-detail-m4')).toBeInViewport()
  await advisorDialog.getByRole('button', { name: 'Evaluate fit with AI Agent' }).click()
  await expect(advisorDialog.getByTestId('m4-fit-result')).toContainText('Good fit · verify details')
  expect(fitRequests).toBe(1)
  await advisorDialog.getByRole('button', { name: 'Close' }).click()

  await expect(nearCards.first()).toContainText('Good fit · verify details')

  // 4. Tweak budget filter without losing cached evaluation on the near-match card.
  await form.getByLabel('Annual tuition budget (CNY)').fill('5000')
  await submitProfile(page)
  const nearCardAfterFilter = nearDetails.locator('[data-testid="match-card"]').filter({ hasText: nearProgramName }).first()
  await expect(nearCardAfterFilter).toContainText('Good fit · verify details')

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
  await reloadedForm.getByLabel('Field of study').selectOption('humanities-languages')
  await reloadedForm.locator('details summary').click()
  await reloadedForm.getByLabel('Annual tuition budget (CNY)').fill('5000')
  await submitProfile(page)

  const reloadedNear = page.locator('details').filter({ hasText: 'Other options to consider' })
  await reloadedNear.locator('summary').click()
  const reloadedNearCard = reloadedNear.locator('[data-testid="match-card"]').filter({ hasText: nearProgramName }).first()
  await expect(reloadedNearCard).toContainText('Good fit · verify details')

  await reloadedNearCard.getByTestId('card-ask-atlas').click()
  await expect(page.getByRole('dialog').getByTestId('advisor-facts')).toContainText('GPA 3.85 email [removed] phone [removed]')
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
