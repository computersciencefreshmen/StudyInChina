import { expect, test } from '@playwright/test'
import { mockMapTiles } from './map-fixture'

test.beforeEach(async ({ page }) => { await mockMapTiles(page) })
import { TODAY, directoryData, rawData, readPublicProgramIds } from './catalog-fixture'
import { isCurrentVerifiedRecord } from '../../src/lib/data/freshness'
import { getApplicationState } from '../../src/lib/data/admission'
import { getProgramDisplayDetails } from '../../src/lib/data/program-details'
import { getProgramDetails } from '../../src/lib/data/program-detail-enrichment'
import {
  getReleaseAnnouncement,
  LATEST_RELEASE_ANNOUNCEMENT_ID,
  RELEASE_ANNOUNCEMENT_STORAGE_KEY,
} from '../../src/i18n/release-announcement'
import { isIndexableProgram } from '../../src/lib/seo/indexability'
import { selectDetailedPublicPrograms } from '../../src/lib/data/public-program-quality'
import { localize, localizeProgramText } from '../../src/lib/data/format'
import { languageConditionText } from '../../src/lib/match-requirements'

const locales = ['en', 'zh', 'ru', 'de', 'fr', 'es'] as const
const coreRoutes = ['', 'universities', 'programs', 'scholarships', 'cities', 'guides'] as const
const releaseAnnouncementTestTitle = 'new catalogue releases announce data and product changes once'
const publicData = selectDetailedPublicPrograms(directoryData, TODAY, rawData)

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.title === releaseAnnouncementTestTitle) return
  await page.addInitScript(({ key, id }) => {
    window.localStorage.setItem(key, id)
  }, {
    key: RELEASE_ANNOUNCEMENT_STORAGE_KEY,
    id: LATEST_RELEASE_ANNOUNCEMENT_ID,
  })
})

test(releaseAnnouncementTestTitle, async ({ page }) => {
  await page.goto('/zh', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('dialog')).toHaveCount(0)

  await page.goto('/en', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('dialog')).toHaveCount(0)

  await page.goto('/zh/updates', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { level: 2, name: getReleaseAnnouncement('zh').copy.title })).toBeVisible()
})

for (const locale of locales) {
  test(`${locale} core routes render inside the localized shell`, async ({ page }) => {
    for (const route of coreRoutes) {
      const response = await page.goto(`/${locale}${route ? `/${route}` : ''}`, { waitUntil: 'domcontentloaded' })

      expect(response?.ok(), `${locale}/${route || 'home'} should respond successfully`).toBe(true)
      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
      const header = page.locator('header.atlas-site-header')
      await expect(header).toHaveCount(1)
      await expect(header).toBeVisible()
      await expect(page.locator('main#main-content')).toBeVisible()
      if (['universities', 'programs', 'scholarships'].includes(route)) {
        // Large nested filter forms must remain in normal flow above their results.
        const filters = page.getByRole('search')
        await expect(filters).toHaveCSS('display', 'block')
        await expect(filters).toHaveCSS('position', 'static')
      }
    }
  })
}

test('the public root opens English while explicit locale routes remain available', async ({ browser }) => {
  const context = await browser.newContext({
    locale: 'zh-CN',
    extraHTTPHeaders: { 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8' },
  })
  const page = await context.newPage()

  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(page).toHaveURL(/\/en\/?$/)
  await page.goto('/zh', { waitUntil: 'domcontentloaded' })
  await expect(page).toHaveURL(/\/zh\/?$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh')

  await context.close()
})

test('the skip link moves keyboard focus into the main content', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'networkidle' })

  const skipLink = page.locator('.atlas-skip-link')
  await expect(skipLink).toHaveCount(1)
  await page.evaluate(() => {
    document.body.tabIndex = -1
    document.body.focus()
    document.body.removeAttribute('tabindex')
  })
  await page.keyboard.press('Tab')
  await expect(skipLink).toBeFocused()
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL(/#main-content$/)
  await expect(page.locator('main#main-content')).toBeFocused()
})

test('preview locales redirect to the equivalent English route without publishing incomplete pages', async ({ page }) => {
  const response = await page.goto('/pt/programs?degree=master', { waitUntil: 'domcontentloaded' })

  expect(response?.ok()).toBe(true)
  await expect(page).toHaveURL(/\/en\/programs\?degree=master$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('primary navigation opens the program catalogue', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' })

  const header = page.getByRole('banner')
  await expect(header).toHaveCount(1)
  const visibleProgramLink = header.locator('a[href="/en/programs"]:visible')
  if (await visibleProgramLink.count() === 0) {
    await header.locator('details.atlas-site-header__mobile-menu > summary').click()
  }
  await expect(visibleProgramLink).toHaveCount(1)
  await visibleProgramLink.click()

  await expect(page).toHaveURL(/\/en\/programs\/?$/)
  await expect(page.getByRole('search')).toBeVisible()
})

test('the homepage exposes disciplines backed by the public program catalogue', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' })

  await expect(page.getByTestId('program-publication-note')).toHaveCount(0)
  expect(await page.locator('a[href^="/en/programs?discipline="]').count()).toBeGreaterThan(0)
})

test('the public program catalogue excludes draft templates', async ({ page }) => {
  await page.goto('/en/programs', { waitUntil: 'domcontentloaded' })
  const search = page.locator('#program-search')

  await expect(search).toBeVisible()
  await expect(page.getByTestId('program-publication-note')).toHaveCount(0)
  expect(await page.locator('.record-card').count()).toBeGreaterThan(0)
  await search.fill('Tsinghua University Business Administration')
  await search.press('Enter')
  await page.waitForURL(/q=Tsinghua\+University\+Business\+Administration/)
  await expect(page.locator('.record-card')).toHaveCount(0)
})

test('catalogue filters remain shareable and removable through browser history', async ({ page }) => {
  await page.goto('/en/programs?degree=master&tuition=known', { waitUntil: 'domcontentloaded' })

  await expect(page.locator('form[role="search"] details')).toHaveAttribute('open', '')
  await expect(page.getByRole('link', { name: /Remove filter: Degree level/ })).toBeVisible()
  const tuitionFilter = page.getByRole('link', { name: /Remove filter: Tuition data/ })
  await expect(tuitionFilter).toBeVisible()
  // Server-rendered links are visible before the client router has hydrated.
  await expect(page.locator('#program-degree')).toBeEnabled()
  await tuitionFilter.click()
  await expect.poll(() => new URL(page.url()).searchParams.get('degree')).toBe('master')
  await expect.poll(() => new URL(page.url()).searchParams.has('tuition')).toBe(false)

  await page.goBack({ waitUntil: 'domcontentloaded' })
  await expect.poll(() => new URL(page.url()).searchParams.get('tuition')).toBe('known')
})

test('the program catalogue exposes linked scholarships as a shareable evidence relationship', async ({ page }) => {
  await page.goto('/en/programs?scholarship=linked', { waitUntil: 'domcontentloaded' })

  await expect(page.locator('#program-scholarship')).toHaveAttribute('value', 'linked')
  await expect(page.getByRole('link', { name: /Remove filter: Scholarships/ })).toBeVisible()
  expect(await page.locator('.record-card').count()).toBeGreaterThan(0)
  await expect(page.locator('[data-scholarship-linkage="university_scope"]').first()).toBeVisible()
  expect(new URL(page.url()).searchParams.get('scholarship')).toBe('linked')
  await page.getByRole('link', { name: /Remove filter: Scholarships/ }).click()
  await expect.poll(() => new URL(page.url()).searchParams.has('scholarship')).toBe(false)
  await expect(page.locator('.record-card').first()).toBeVisible()
})

test('revived stale official programs render prior-cycle notice with noindex across all six locales', async ({ page }) => {
  const thin = directoryData.programs.find(program => !getProgramDisplayDetails(program)
    && !isIndexableProgram(program, directoryData.admissionCycles, TODAY)
    && !publicData.programs.some(visible => visible.id === program.id))!
  const stale = directoryData.programs.find(program => program.status === 'stale'
    && !publicData.programs.some(visible => visible.id === program.id))!
  expect(thin, 'use a real accepted thin identity, not a fabricated draft').toBeDefined()
  expect(stale, 'use a real accepted expired identity').toBeDefined()
  const targets = thin.id === stale.id ? [stale] : [thin, stale]
  for (const program of targets) for (const locale of locales) {
    const response = await page.goto(`/${locale}/programs/${program.slug}`, { waitUntil: 'domcontentloaded' })
    expect(response?.status(), `${locale}/${program.slug}`).toBe(200)
    await expect(page.locator('main')).toBeVisible()
    await expect(page.locator('[data-program-detail]')).toBeVisible()
    await expect(page.locator('[data-needs-refresh="true"]').first()).toBeVisible()
    await expect(page.getByRole('link', { name: /Apply on official site/ })).toHaveCount(0)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/i)
  }
})

test('reviewed public programs expose their exact current annual core and official routes', async ({ page }) => {
  test.setTimeout(180_000)
  expect(publicData.programs.length).toBeGreaterThanOrEqual(5)
  expect((await readPublicProgramIds(page.request)).sort()).toEqual(publicData.programs.map(program => program.id).sort())
  for (const program of publicData.programs) {
    const cycles = publicData.admissionCycles.filter(cycle => cycle.programId === program.id)
    expect(cycles.length, program.id).toBeGreaterThan(0)
    const response = await page.goto(`/en/programs/${program.slug}`, { waitUntil: 'domcontentloaded' })
    expect(response?.ok(), program.slug).toBe(true)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(localize(program.name, 'en'))
    for (const cycle of cycles) {
      // An unscoped single-language programme keeps common terms on its
      // programme page. Never substitute them for missing annual track facts.
      const scoped = Boolean(cycle.teachingLanguage || cycle.applicationRound)
      if (!scoped) {
        expect(program.teachingLanguages, cycle.id).toHaveLength(1)
        expect(cycles, program.id).toHaveLength(1)
      }
      const eligibility = scoped ? cycle.eligibility : getProgramDisplayDetails(program)?.eligibility
      const language = scoped ? cycle.languageRequirements : program.languageRequirements
      const applyUrl = scoped ? cycle.applyUrl : program.applyUrl
      expect(eligibility?.length, cycle.id).toBeGreaterThan(0)
      expect(language?.length, cycle.id).toBeGreaterThan(0)
      expect(applyUrl, cycle.id).toBeTruthy()
      const track = page.locator(scoped ? `[data-track-cycle="${cycle.id}"]` : '[data-program-detail]')
      await expect(track).toContainText(cycle.academicYear)
      for (const requirement of language!) {
        const expected = languageConditionText(requirement.test, requirement.minimum ? localizeProgramText(requirement.minimum, 'en') : null)
        expect(expected.trim().length, cycle.id).toBeGreaterThan(0)
        await expect(track).toContainText(expected)
      }
      for (const condition of eligibility!) if (condition.en) await expect(track).toContainText(condition.en)
      const state = getApplicationState(cycle, TODAY)
      const submit = track.getByRole('link', { name: /Apply on official site/ })
      if (state === 'open' || state === 'rolling') {
        await expect(submit).toHaveAttribute('href', applyUrl!)
        await expect(submit).toHaveAttribute('data-growth-event', 'official_open')
      } else {
        await expect(submit).toHaveCount(0)
      }
      if (cycle.closesOn) await expect(track.locator(`time[datetime="${cycle.closesOn}"]`).first()).toBeVisible()
    }
    await expect(page.getByRole('link', { name: /Official source/ }).first()).toHaveAttribute('href', program.programUrl)
    // Missing marketing fragments are not invented to satisfy the core gate.
    const enrichedDetails = getProgramDetails(program.slug, program.details)
    const effectiveProgram = enrichedDetails && enrichedDetails !== program.details
      ? { ...program, details: enrichedDetails }
      : program
    if (!getProgramDisplayDetails(effectiveProgram)?.curriculumHighlights.length) {
      await expect(page.getByRole('heading', { name: 'Curriculum highlights', exact: true })).toHaveCount(0)
    }
  }
})

test('scholarship deadline claims follow current evidence and never claim applications are open', async ({ page }) => {
  const scholarship = publicData.scholarships.find(item => (
    isCurrentVerifiedRecord(item, TODAY) && item.deadline && item.deadline > TODAY && item.applicationUrl
  )) ?? publicData.scholarships.find(item => item.status === 'stale')
  expect(scholarship, 'a current future scholarship or retained stale identity must be public').toBeDefined()
  if (!scholarship) return
  const response = await page.goto(`/en/scholarships/${scholarship.slug}`, { waitUntil: 'domcontentloaded' })

  expect(response?.ok()).toBe(true)
  await expect(page.getByRole('link', { name: /Apply on official site/ })).toHaveCount(0)
  if (isCurrentVerifiedRecord(scholarship, TODAY)) {
    await expect(page.getByText('Deadline ahead', { exact: true }).first()).toBeVisible()
    await expect(page.locator(`time[datetime="${scholarship.deadline}"]`).first()).toBeVisible()
    const officialRoute = page.getByRole('link', { name: /Official application route/ }).first()
    await expect(officialRoute).toHaveClass(/atlas-button--secondary/)
    await expect(officialRoute).toHaveAttribute('href', scholarship.applicationUrl!)
  } else {
    await expect(page.getByText('Needs review', { exact: true }).first()).toBeVisible()
    await expect(page.getByText('Deadline ahead', { exact: true })).toHaveCount(0)
    await expect(page.getByRole('link', { name: /Official application route/ })).toHaveCount(0)
    const original = rawData.scholarships.find(item => item.id === scholarship.id)!
    // A source check or verification date can equal the expired deadline.
    // Only the funding summary's date would make an application deadline claim.
    if (original.deadline) await expect(page.locator('.detail-aside > section').locator(`time[datetime="${original.deadline}"]`)).toHaveCount(0)
    await expect(page.getByRole('link', { name: /Official source/ }).first()).toHaveAttribute('href', /^https:\/\//)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/i)
  }
})

test('a draft program detail is not publicly routable', async ({ page }) => {
  const program = rawData.programs.find(program => program.status === 'draft')!
  expect(program).toBeDefined()
  const response = await page.goto(`/en/programs/${program.slug}`, { waitUntil: 'domcontentloaded' })

  expect(response?.status()).toBe(404)
  await expect(page.locator('main')).toBeVisible()
})

test('an unaccepted stale official program renders with Needs refresh and noindex while staying out of the strict directory API', async ({ page }) => {
  const program = rawData.programs.find(program => program.status === 'stale' && !publicData.programs.some(accepted => accepted.id === program.id))!
  expect(program).toBeDefined()
  const response = await page.goto(`/en/programs/${program.slug}`, { waitUntil: 'domcontentloaded' })
  expect(response?.status()).toBe(200)
  await expect(page.locator('[data-program-detail]')).toBeVisible()
  await expect(page.locator('[data-needs-refresh="true"]').first()).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/i)
})

test('unknown localized paths return a real 404 response', async ({ page }) => {
  const response = await page.goto('/en/this-page-does-not-exist', { waitUntil: 'domcontentloaded' })

  expect(response?.status()).toBe(404)
  await expect(page.locator('main')).toBeVisible()
})
