import fs from 'node:fs'
import path from 'node:path'
import { expect, test, type Page, type TestInfo } from '@playwright/test'
import {
  LATEST_RELEASE_ANNOUNCEMENT_ID,
  RELEASE_ANNOUNCEMENT_STORAGE_KEY,
} from '../../src/i18n/release-announcement'
import { mockMapTiles } from './map-fixture'

const DESKTOP_PRIMARY = { width: 1440, height: 900 } as const
const DESKTOP_COMPACT = { width: 1280, height: 800 } as const
const MOBILE_VIEWPORT = { width: 390, height: 844 } as const

const AUDIT_ROUTES = [
  '/en',
  '/zh',
  '/en/programs',
  '/en/scholarships',
  '/en/universities',
  '/en/cities',
  '/en/tools',
  '/en/match',
  '/en/contact',
  '/en/pricing',
  '/en/universities/tsinghua-university',
] as const

const LOCALE_SPOT_ROUTES = ['/ru', '/de', '/fr', '/es'] as const

function screenshotPath(testInfo: TestInfo, filename: string): string {
  const targetDir = process.env.AUDIT_SCREENSHOT_DIR?.trim() || testInfo.outputDir
  fs.mkdirSync(targetDir, { recursive: true })
  return path.join(targetDir, filename)
}

async function seedAppState(page: Page, theme: 'craft' | 'night') {
  await mockMapTiles(page)
  await page.addInitScript(
    ({ key, id, selectedTheme }) => {
      window.localStorage.setItem(key, id)
      window.localStorage.setItem('studycn-theme', selectedTheme)
    },
    {
      key: RELEASE_ANNOUNCEMENT_STORAGE_KEY,
      id: LATEST_RELEASE_ANNOUNCEMENT_ID,
      selectedTheme: theme,
    },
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

async function assertNoSkippedHeadings(page: Page, label: string) {
  const headings = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('main h1, main h2, main h3, main h4, main h5, main h6'))
      .filter((el) => {
        let cur: Element | null = el
        while (cur) {
          const style = window.getComputedStyle(cur)
          if (style.display === 'none' || style.visibility === 'hidden' || cur.hasAttribute('hidden')) {
            return false
          }
          cur = cur.parentElement
        }
        return true
      })
      .map((el) => ({
        level: Number(el.tagName[1]),
        text: (el.textContent ?? '').trim().slice(0, 60),
      }))
  })

  expect(headings.length, `${label} should have main headings`).toBeGreaterThan(0)
  expect(headings[0]?.level, `${label} first main heading should be h1`).toBe(1)

  for (let i = 1; i < headings.length; i += 1) {
    const prev = headings[i - 1]!
    const curr = headings[i]!
    expect(
      curr.level,
      `${label} skipped heading level: h${prev.level} ("${prev.text}") -> h${curr.level} ("${curr.text}")`,
    ).toBeLessThanOrEqual(prev.level + 1)
  }
}

async function measureContrast(page: Page, selector: string): Promise<{ ratio: number; fg: string; bg: string } | null> {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel)
    if (!el) return null

    const parseRgba = (raw: string): [number, number, number, number] => {
      const match = raw.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i)
      if (!match) return [0, 0, 0, 1]
      return [
        Number(match[1]),
        Number(match[2]),
        Number(match[3]),
        match[4] === undefined ? 1 : Number(match[4]),
      ]
    }

    const blend = (
      fg: [number, number, number, number],
      bg: [number, number, number, number],
    ): [number, number, number, number] => {
      const a = fg[3]
      return [
        fg[0] * a + bg[0] * (1 - a),
        fg[1] * a + bg[1] * (1 - a),
        fg[2] * a + bg[2] * (1 - a),
        1,
      ]
    }

    const effectiveBg = (node: Element): [number, number, number, number] => {
      const layers: Array<[number, number, number, number]> = []
      let cur: Element | null = node
      while (cur) {
        const bg = parseRgba(window.getComputedStyle(cur).backgroundColor)
        if (bg[3] > 0) layers.push(bg)
        if (bg[3] >= 0.999) break
        cur = cur.parentElement
      }
      let acc: [number, number, number, number] = [21, 28, 28, 1]
      for (let i = layers.length - 1; i >= 0; i -= 1) {
        acc = blend(layers[i]!, acc)
      }
      return acc
    }

    const luminance = ([r, g, b]: [number, number, number, number]) => {
      const channel = (c: number) => {
        const s = c / 255
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
      }
      return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
    }

    const style = window.getComputedStyle(el)
    const bg = effectiveBg(el)
    const fgRaw = parseRgba(style.color)
    const fg = fgRaw[3] < 1 ? blend(fgRaw, bg) : fgRaw

    const l1 = luminance(fg)
    const l2 = luminance(bg)
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)

    return {
      ratio,
      fg: style.color,
      bg: `rgb(${Math.round(bg[0])}, ${Math.round(bg[1])}, ${Math.round(bg[2])})`,
    }
  }, selector)
}

test.describe('UI/UX audit polish — Desktop', () => {
  test('header clarity, tap targets, and zero overflow at 1440x900 and 1280x800 across core locales', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'mobile', 'Desktop viewport assertions run on chromium project')
    await seedAppState(page, 'craft')

    for (const viewport of [DESKTOP_PRIMARY, DESKTOP_COMPACT]) {
      await page.setViewportSize(viewport)

      for (const route of ['/en', '/zh', '/de']) {
        await page.goto(route, { waitUntil: 'domcontentloaded' })
        await assertNoHorizontalOverflow(page, `${route} @ ${viewport.width}x${viewport.height}`)

        const header = page.getByRole('banner')
        await expect(header).toHaveCount(1)

        const brandBox = await header.locator('.atlas-site-header__brand').boundingBox()
        const navBox = await header.locator('.atlas-site-header__nav').boundingBox()
        const toolsBox = await header.locator('.atlas-site-header__tools').boundingBox()
        expect(brandBox && navBox && toolsBox).toBeTruthy()
        expect(brandBox!.x + brandBox!.width).toBeLessThanOrEqual(navBox!.x + 1)
        expect(navBox!.x + navBox!.width).toBeLessThanOrEqual(toolsBox!.x + 1)

        // AI Match & Sign in text labels visible at both 1440x900 and 1280x800
        const matchLink = header.locator('.atlas-site-header__actions a[href$="/match"]')
        await expect(matchLink).toBeVisible()
        const matchLabel = matchLink.locator('span:not([aria-hidden])')
        await expect(matchLabel).toBeVisible()
        if (route === '/en') {
          await expect(matchLabel).toHaveText(/AI Match/i)
        }

        const accountBtn = header.locator('.atlas-site-header__actions [data-testid="header-account-button"]')
        await expect(accountBtn).toBeVisible()
        const accountLabel = accountBtn.locator('span:not([aria-hidden])')
        await expect(accountLabel).toBeVisible()
        if (route === '/en') {
          await expect(accountLabel).toHaveText(/Sign in/i)
        }

        // All visible header action controls have clean >= 44px height/width targets without overlap
        const actionControls = header.locator('.atlas-site-header__actions > :is(a, button):visible')
        const actionCount = await actionControls.count()
        expect(actionCount).toBeGreaterThanOrEqual(3)

        const boxes: Array<{ x: number; y: number; width: number; height: number }> = []
        for (let i = 0; i < actionCount; i += 1) {
          const box = await actionControls.nth(i).boundingBox()
          expect(box).not.toBeNull()
          expect(box!.height, `${route} action[${i}] height >= 44`).toBeGreaterThanOrEqual(43.5)
          expect(box!.width, `${route} action[${i}] width >= 44`).toBeGreaterThanOrEqual(43.5)
          boxes.push(box!)
        }

        for (let i = 1; i < boxes.length; i += 1) {
          expect(boxes[i - 1]!.x + boxes[i - 1]!.width).toBeLessThanOrEqual(boxes[i]!.x + 1)
        }
      }
    }
  })

  test('desktop craft & night routes: overflow, headings, counts, fold visibility, contact, pricing, and screenshots', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'mobile', 'Desktop viewport assertions run on chromium project')
    test.setTimeout(120_000)

    await page.setViewportSize(DESKTOP_PRIMARY)

    for (const theme of ['craft', 'night'] as const) {
      await seedAppState(page, theme)

      for (const route of AUDIT_ROUTES) {
        const res = await page.goto(route, { waitUntil: 'domcontentloaded' })
        expect(res?.ok(), `${route} (${theme}) HTTP status`).toBe(true)
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
        await assertNoHorizontalOverflow(page, `${route} (${theme}) desktop`)

        if (['/en/programs', '/en/scholarships', '/en/cities', '/en/tools'].includes(route)) {
          await assertNoSkippedHeadings(page, `${route} (${theme})`)
        }
      }

      // Locale parity spot-checks
      for (const localeRoute of LOCALE_SPOT_ROUTES) {
        const res = await page.goto(localeRoute, { waitUntil: 'domcontentloaded' })
        expect(res?.ok(), `${localeRoute} (${theme}) HTTP status`).toBe(true)
        await assertNoHorizontalOverflow(page, `${localeRoute} (${theme}) desktop`)
      }

      // /en homepage quick-starts 4-card grid balance + craft/night screenshot
      await page.goto('/en', { waitUntil: 'networkidle' })
      const quickStartsRowInfo = await page.evaluate(() => {
        const grid = document.querySelector('[class*="guideGridFour"]')
        if (!grid) return null
        const cols = window.getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length
        return { childCount: grid.children.length, cols }
      })
      expect(quickStartsRowInfo).not.toBeNull()
      expect(quickStartsRowInfo!.childCount).toBe(4)
      expect(quickStartsRowInfo!.childCount % quickStartsRowInfo!.cols).toBe(0)
      await page.screenshot({ path: screenshotPath(testInfo, `home-en__desktop__${theme}.png`), fullPage: false })

      // /en/programs: formatted count + Search input visible above 900px
      await page.goto('/en/programs', { waitUntil: 'networkidle' })
      const programsHeroText = await page.locator('.catalog-hero, .atlas-hero').first().innerText()
      expect(programsHeroText).not.toMatch(/\b\d{5}\b/)
      expect(programsHeroText).toMatch(/\d{1,3},\d{3}/)
      const progSearchBox = await page.locator('#program-search').boundingBox()
      expect(progSearchBox).not.toBeNull()
      expect(progSearchBox!.y + progSearchBox!.height).toBeLessThanOrEqual(900)
      await page.screenshot({ path: screenshotPath(testInfo, `programs__desktop__${theme}.png`), fullPage: false })

      // /en/scholarships: Search input visible above 900px
      await page.goto('/en/scholarships', { waitUntil: 'networkidle' })
      const schSearchBox = await page.locator('#scholarship-search').boundingBox()
      expect(schSearchBox).not.toBeNull()
      expect(schSearchBox!.y + schSearchBox!.height).toBeLessThanOrEqual(900)
      await page.screenshot({ path: screenshotPath(testInfo, `scholarships__desktop__${theme}.png`), fullPage: false })

      // /en/universities
      await page.goto('/en/universities', { waitUntil: 'networkidle' })
      await page.screenshot({ path: screenshotPath(testInfo, `universities__desktop__${theme}.png`), fullPage: false })

      // /en/cities
      await page.goto('/en/cities', { waitUntil: 'networkidle' })
      await page.screenshot({ path: screenshotPath(testInfo, `cities__desktop__${theme}.png`), fullPage: false })

      // /en/tools
      await page.goto('/en/tools', { waitUntil: 'networkidle' })
      const toolLinks = page.locator('[data-testid="tool-eligibility-checker"]').locator('xpath=preceding-sibling::nav[1]//a')
      await expect(toolLinks).toHaveCount(6)
      await page.screenshot({ path: screenshotPath(testInfo, `tools__desktop__${theme}.png`), fullPage: false })

      // /en/match
      await page.goto('/en/match', { waitUntil: 'networkidle' })
      await expect(page.locator('[class*="fileStatus"]')).toHaveCount(0)
      await expect(page.getByRole('button', { name: 'Paste CV text instead' })).toBeVisible()
      await page.screenshot({ path: screenshotPath(testInfo, `match__desktop__${theme}.png`), fullPage: false })

      // /en/contact: support email does not break mid-domain
      await page.goto('/en/contact', { waitUntil: 'networkidle' })
      const emailLayout = await page.evaluate(() => {
        const link = document.querySelector('[data-testid="contact-fallback-channels"] a[href^="mailto:support@studyinchinaatlas.com"]')
        if (!link) return null
        const style = window.getComputedStyle(link)
        return {
          text: link.textContent?.trim() ?? '',
          rects: link.getClientRects().length,
          overflowWrap: style.overflowWrap,
        }
      })
      expect(emailLayout).not.toBeNull()
      expect(emailLayout!.text).toBe('support@studyinchinaatlas.com')
      expect(emailLayout!.rects).toBe(1)
      expect(emailLayout!.overflowWrap).not.toBe('anywhere')
      await page.screenshot({ path: screenshotPath(testInfo, `contact__desktop__${theme}.png`), fullPage: false })

      // /en/pricing: SaaS passes intact
      await page.goto('/en/pricing', { waitUntil: 'networkidle' })
      await expect(page.locator('main')).toContainText('$9.90')
      await expect(page.locator('main')).toContainText('$29.00')
      await expect(page.locator('main')).toContainText('support@studyinchinaatlas.com')

      // /en/universities/tsinghua-university: VerificationBadge deduplication & ranking links spacing
      await page.goto('/en/universities/tsinghua-university', { waitUntil: 'networkidle' })
      await expect(page.locator('main')).not.toContainText(/Verified\s*·\s*Verified on/i)
      await page.screenshot({ path: screenshotPath(testInfo, `uni-detail__desktop__${theme}.png`), fullPage: false })
    }
  })

  test('Night Observatory (data-theme="night") passes WCAG AA >= 4.5:1 contrast on map and active controls', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'mobile', 'Desktop Night Observatory map audit runs on chromium project')
    await seedAppState(page, 'night')
    await page.setViewportSize(DESKTOP_PRIMARY)

    // 1. Homepage city map
    await page.goto('/en', { waitUntil: 'networkidle' })
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')

    const homeBubbleContrast = await measureContrast(page, '.city-marker__bubble')
    expect(homeBubbleContrast, '.city-marker__bubble should exist on /en').not.toBeNull()
    expect(
      homeBubbleContrast!.ratio,
      `.city-marker__bubble contrast (${homeBubbleContrast!.fg} on ${homeBubbleContrast!.bg}) >= 4.5`,
    ).toBeGreaterThanOrEqual(4.5)

    const homeMapBg = await page.evaluate(() => {
      const el = document.querySelector('.city-map.city-map--geographic')
      return el ? window.getComputedStyle(el).backgroundColor : null
    })
    expect(homeMapBg).not.toBe('rgb(200, 233, 223)')

    // 2. /en/cities map workspace & region pills
    await page.goto('/en/cities', { waitUntil: 'networkidle' })
    const regionButtons = page.locator('.city-region-list button')
    if (await regionButtons.count() > 0 && await page.locator(".city-region-list button[aria-pressed='true']").count() === 0) {
      await regionButtons.first().click()
    }

    const firstCityButton = page.locator('.city-map-results button').first()
    await expect(firstCityButton).toBeVisible()
    await firstCityButton.click()
    await expect(page.locator('.city-map-detail')).toBeVisible()

    for (const sel of [
      ".city-region-list button[aria-pressed='true'] b",
      ".city-map-results button[aria-pressed='true'] .city-map-results__pin",
      '.city-map-detail__actions a:first-child',
    ]) {
      const contrast = await measureContrast(page, sel)
      expect(contrast, `${sel} should exist on /en/cities`).not.toBeNull()
      expect(contrast!.ratio, `${sel} contrast (${contrast!.fg} on ${contrast!.bg}) >= 4.5`).toBeGreaterThanOrEqual(4.5)
    }

    const stageBg = await page.evaluate(() => {
      const stage = document.querySelector('.city-map-stage')
      const canvas = document.querySelector('.city-map-canvas__surface')
      return {
        stage: stage ? window.getComputedStyle(stage).backgroundColor : null,
        canvas: canvas ? window.getComputedStyle(canvas).backgroundColor : null,
      }
    })
    expect(stageBg.stage).not.toBe('rgb(228, 236, 231)')
    expect(stageBg.canvas).not.toBe('rgb(228, 236, 231)')
  })
})

test.describe('UI/UX audit polish — Mobile 390x844', () => {
  test('mobile 390x844 zero overflow, compact university filter drawer, and screenshots across craft & night', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'Mobile viewport assertions run on mobile project')
    test.setTimeout(120_000)

    await page.setViewportSize(MOBILE_VIEWPORT)

    for (const theme of ['craft', 'night'] as const) {
      await seedAppState(page, theme)

      for (const route of AUDIT_ROUTES) {
        const res = await page.goto(route, { waitUntil: 'domcontentloaded' })
        expect(res?.ok(), `${route} (${theme}) mobile HTTP status`).toBe(true)
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
        await assertNoHorizontalOverflow(page, `${route} (${theme}) mobile 390x844`)
      }

      for (const localeRoute of LOCALE_SPOT_ROUTES) {
        const res = await page.goto(localeRoute, { waitUntil: 'domcontentloaded' })
        expect(res?.ok(), `${localeRoute} (${theme}) mobile HTTP status`).toBe(true)
        await assertNoHorizontalOverflow(page, `${localeRoute} (${theme}) mobile 390x844`)
      }

      // /en/universities mobile compact filter drawer brings first card much higher
      await page.goto('/en/universities', { waitUntil: 'networkidle' })
      const toggle = page.getByTestId('mobile-filter-toggle')
      const drawer = page.getByTestId('collapsible-filter-drawer')
      await expect(toggle).toBeVisible()
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(drawer).toHaveAttribute('data-open', 'false')

      const toggleBox = await toggle.boundingBox()
      const firstCardBox = await page.locator('.record-card').first().boundingBox()
      expect(toggleBox).not.toBeNull()
      expect(firstCardBox).not.toBeNull()
      expect(toggleBox!.height).toBeGreaterThanOrEqual(44)
      expect(firstCardBox!.y).toBeLessThan(900)
      await page.screenshot({ path: screenshotPath(testInfo, `universities__mobile__${theme}.png`), fullPage: false })

      // Mobile screenshots for key flows
      await page.goto('/en', { waitUntil: 'networkidle' })
      await page.screenshot({ path: screenshotPath(testInfo, `home-en__mobile__${theme}.png`), fullPage: false })

      await page.goto('/en/programs', { waitUntil: 'networkidle' })
      await page.screenshot({ path: screenshotPath(testInfo, `programs__mobile__${theme}.png`), fullPage: false })

      await page.goto('/en/scholarships', { waitUntil: 'networkidle' })
      await page.screenshot({ path: screenshotPath(testInfo, `scholarships__mobile__${theme}.png`), fullPage: false })

      await page.goto('/en/tools', { waitUntil: 'networkidle' })
      await page.screenshot({ path: screenshotPath(testInfo, `tools__mobile__${theme}.png`), fullPage: false })

      await page.goto('/en/match', { waitUntil: 'networkidle' })
      await expect(page.locator('[class*="fileStatus"]')).toHaveCount(0)
      await expect(page.getByRole('button', { name: 'Paste CV text instead' })).toBeVisible()
      await page.screenshot({ path: screenshotPath(testInfo, `match__mobile__${theme}.png`), fullPage: false })
    }
  })
})
