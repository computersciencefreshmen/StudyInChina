import { expect, test } from '@playwright/test'
import { directoryData as data } from './catalog-fixture'
import { getTodayDate } from '../../src/lib/data/freshness'
import { LATEST_RELEASE_ANNOUNCEMENT_ID, RELEASE_ANNOUNCEMENT_STORAGE_KEY } from '../../src/i18n/release-announcement'

for (const collection of ['universities', 'programs', 'scholarships'] as const) {
  test(`${collection} detail separates evidence review from application deadlines`, async ({ page }) => {
    await page.addInitScript(({ key, id }) => localStorage.setItem(key, id), {
      key: RELEASE_ANNOUNCEMENT_STORAGE_KEY, id: LATEST_RELEASE_ANNOUNCEMENT_ID,
    })
    const record = [...data[collection]].find(item => item.status === 'verified') ?? data[collection][0]
    expect(record).toBeDefined()
    const path = `/zh/${collection}/${record.slug}`
    const start = new Date()
    const response = await page.goto(path, { waitUntil: 'networkidle' })
    expect(response?.status()).toBe(200)
    // Only approved, anonymous details may share a dated snapshot. Check
    // the day carried by the rendered page, not just a response header.
    const control = response?.headers()['cache-control']
    if (collection === 'scholarships' || record.status !== 'verified') {
      expect(control).toContain('no-store')
    } else if (control?.includes('no-store')) {
      // The server can cross the last-minute cutoff while the browser loads.
      expect(getTodayDate(start)).not.toBe(getTodayDate(new Date(Date.now() + 60_000)))
    } else {
      expect(control).toMatch(/(?:^|,\s*)s-maxage=60(?:,|$)/)
      expect(await response!.text()).toContain(getTodayDate())
      const privatePage = await page.request.get(path, { headers: { cookie: 'studyin-student-session=invalid' } })
      expect(privatePage.status()).toBe(200)
      expect(privatePage.headers()['cache-control']).toContain('no-store')
    }
    const panel = page.getByRole('region', { name: '信息来源与时效' })
    await expect(panel).toBeVisible()
    await expect(panel.getByText('记录核验日期').first()).toBeVisible()
    await expect(panel.getByText('下次复核日期').first()).toBeVisible()
    await expect(panel.getByText(/并非申请截止日期/)).toBeVisible()
    const evidenceLink = panel.getByRole('link', { name: /查看官方证据/ })
    await expect(evidenceLink).toHaveAttribute('href', '#official-evidence')
    await evidenceLink.click()
    await expect(page.locator('#official-evidence')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
  })
}
