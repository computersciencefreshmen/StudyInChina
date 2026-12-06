import { expect, test } from '@playwright/test'
import {
  LATEST_RELEASE_ANNOUNCEMENT_ID,
  RELEASE_ANNOUNCEMENT_STORAGE_KEY,
} from '../../src/i18n/release-announcement'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(({ key, id }) => window.localStorage.setItem(key, id), {
    key: RELEASE_ANNOUNCEMENT_STORAGE_KEY,
    id: LATEST_RELEASE_ANNOUNCEMENT_ID,
  })
})

async function openMobileMenu(page: import('@playwright/test').Page, project: string) {
  if (project === 'mobile') await page.getByRole('banner').locator('.atlas-site-header__mobile-menu > summary').click()
}

test('the user can apply a studio theme, change it in the header, and retain it across reloads', async ({ page }, testInfo) => {
  await page.goto('/themes', { waitUntil: 'networkidle' })
  await page.getByRole('group', { name: '网站主题' }).getByRole('button', { name: /深夜墨绿/ }).click()
  await page.getByRole('button', { name: '使用这个主题' }).click()
  expect(await page.evaluate(() => localStorage.getItem('studycn-theme'))).toBe('night')
  await page.goto('/en/universities', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(21, 28, 28)')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('color', 'rgb(233, 240, 235)')
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')
  await openMobileMenu(page, testInfo.project.name)
  const theme = page.getByRole('banner').getByRole('combobox', { name: 'Theme', exact: true })
  await expect(theme).toHaveAttribute('value', 'night')
  await theme.click()
  await page.getByRole('option', { name: 'Ocean Studio', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'ocean')
  expect(await page.evaluate(() => localStorage.getItem('studycn-theme'))).toBe('ocean')
  await page.goto('/en/programs', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'ocean')
  await page.screenshot({ path: `.tmp/public-theme-ocean-${testInfo.project.name}.png` })
})

test('public headers fit all six languages on desktop and mobile', async ({ page }, testInfo) => {
  for (const locale of ['zh', 'en', 'ru', 'de', 'fr', 'es']) {
    await page.goto(`/${locale}/universities`, { waitUntil: 'domcontentloaded' })
    // Retained Activity trees are hidden from the accessibility tree. Still
    // require one visible banner so an actual duplicate header cannot pass.
    const header = page.getByRole('banner')
    await expect(header).toHaveCount(1)
    await expect(page.locator('.atlas-site-header:visible')).toHaveCount(1)
    await expect(header.locator('.atlas-site-header__brand')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    for (const selector of ['.atlas-site-header__brand', '.atlas-site-header__tools', '.atlas-site-header__nav', '.atlas-site-header__mobile-menu > summary']) {
      const element = header.locator(selector)
      if (await element.isVisible()) {
        const rect = await element.boundingBox()
        expect(rect!.x).toBeGreaterThanOrEqual(0)
        expect(rect!.x + rect!.width).toBeLessThanOrEqual(page.viewportSize()!.width)
      }
    }
    const brandRect = await header.locator('.atlas-site-header__brand').boundingBox()
    const nav = header.locator('.atlas-site-header__nav')
    const tools = header.locator('.atlas-site-header__tools')
    if (await nav.isVisible() && await tools.isVisible()) {
      const navRect = await nav.boundingBox()
      const toolsRect = await tools.boundingBox()
      expect(brandRect!.x + brandRect!.width).toBeLessThanOrEqual(navRect!.x + 1)
      expect(navRect!.x + navRect!.width).toBeLessThanOrEqual(toolsRect!.x + 1)
    }
    if (testInfo.project.name === 'mobile') {
      await openMobileMenu(page, testInfo.project.name)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    }
  }

  if (testInfo.project.name !== 'mobile') {
    for (const width of [1040, 1180, 1280, 1440]) {
      await page.setViewportSize({ width, height: 800 })
      for (const locale of ['en', 'zh', 'de']) {
        await page.goto(`/${locale}/match`, { waitUntil: 'domcontentloaded' })
        const header = page.getByRole('banner')
        const brandRect = await header.locator('.atlas-site-header__brand').boundingBox()
        const nav = header.locator('.atlas-site-header__nav')
        const tools = header.locator('.atlas-site-header__tools')
        if (await nav.isVisible() && await tools.isVisible()) {
          const navRect = await nav.boundingBox()
          const toolsRect = await tools.boundingBox()
          expect(brandRect!.x + brandRect!.width).toBeLessThanOrEqual(navRect!.x + 1)
          expect(navRect!.x + navRect!.width).toBeLessThanOrEqual(toolsRect!.x + 1)
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
      }
    }
  }
})
