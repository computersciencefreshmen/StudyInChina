import { expect, test } from '@playwright/test'
import { RELEASE_ANNOUNCEMENT_STORAGE_KEY, LATEST_RELEASE_ANNOUNCEMENT_ID } from '../../src/i18n/release-announcement'

const ids = ['offline-public-test', 'online-only-test']
const reviewAfter = '2099-12-31'
const verifiedAt = '2025-12-01'

test('only selected public program cards survive a disconnected reload', async ({ context, page }) => {
  await context.addInitScript(({ favorites, announcementKey, announcementId }) => {
    localStorage.setItem('studycn:favorites:v1', JSON.stringify(favorites))
    localStorage.setItem(announcementKey, announcementId)
  }, { favorites: ids, announcementKey: RELEASE_ANNOUNCEMENT_STORAGE_KEY, announcementId: LATEST_RELEASE_ANNOUNCEMENT_ID })
  await context.route('**/api/v1/programs/compare?*', async (route) => {
    await route.fulfill({ json: {
      data: {
        missingIds: [],
        items: ids.map((id, index) => ({
          program: {
            id, slug: id, name: { en: index === 0 ? 'Saved for the train' : 'Second program' },
            university: { name: { en: 'Test University' } },
            degreeLevel: 'master', discipline: 'engineering', verificationScope: 'facts',
            status: 'verified', verifiedAt, reviewAfter, fieldMeta: {},
          },
          currentCycle: null, linkedScholarshipCount: 0,
        })),
      },
      meta: {},
    } })
  })

  await page.goto('/en/favorites')
  await expect(page.locator('head link[rel="manifest"]')).toHaveAttribute('href', /manifest\.webmanifest/)
  await expect(page.getByRole('heading', { name: 'Saved for the train' })).toBeVisible()
  await page.getByRole('button', { name: 'Save offline' }).first().click()
  await expect(page.getByText('Ready to view offline.', { exact: true })).toBeVisible({ timeout: 15_000 })

  const cachePaths = await page.evaluate(async () => {
    const names = (await caches.keys()).filter((name) => name.startsWith('studycn-offline-shell:'))
    const keys = await Promise.all(names.map(async (name) => (await caches.open(name)).keys()))
    return keys.flat().map((request) => new URL(request.url).pathname).sort()
  })
  expect(cachePaths).toEqual(['/saved-offline.css', '/saved-offline.html', '/saved-offline.js'])

  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Offline programs' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Saved for the train' })).toBeVisible()
  await expect(page.getByText(/^Last checked ·/u)).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Second program' })).toHaveCount(0)
  await expect(page.getByRole('link', { name: /apply|view current program/i })).toHaveCount(0)
  await page.getByRole('button', { name: 'Remove offline copy' }).click()
  await expect(page.getByText('No offline copies on this device.')).toBeVisible()
})
