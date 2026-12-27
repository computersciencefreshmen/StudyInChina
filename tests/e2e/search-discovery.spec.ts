import { readFileSync } from 'node:fs'
import { test, expect } from '@playwright/test'
import { growthEventSchema } from '../../src/lib/growth/schema'

// These paths must survive the production build, proxy rules and locale redirects.
test('search ownership proofs and the case hub are served at their published URLs', async ({ request }) => {
  const files = [
    'google438e9e7b25ed6f9b.html',
    'BingSiteAuth.xml',
    'c4d91a7e5b3f8024d6a1c8e3f9b27405.txt',
  ]
  for (const file of files) {
    const response = await request.get('/' + file, { maxRedirects: 0 })
    expect(response.status(), file).toBe(200)
    expect((await response.text()).trim()).toEqual(readFileSync('public/' + file, 'utf8').trim())
  }

  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  const xml = await sitemap.text()
  for (const locale of ['en', 'zh', 'ru']) {
    const path = '/' + locale + '/cases'
    expect(xml).toContain(path + '</loc>')
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status(), path).toBe(200)
    expect(response.headers()['x-robots-tag'] ?? '').not.toMatch(/noindex/i)
    const html = await response.text()
    expect(html).toContain('rel="canonical"')
    expect(html).toContain(path + '"')
    expect(html).not.toMatch(/<meta name="robots" content="[^"]*noindex/i)
  }
})

test('default attribution transmits only first-touch labels and never query text or a visited URL', async ({ page }) => {
  const sent: unknown[] = []
  await page.route('**/api/growth/events', async route => {
    sent.push(route.request().postDataJSON())
    await route.fulfill({ status: 204 })
  })
  await page.goto('/en/cases?utm_source=chatgpt.com&utm_campaign=mbbs_2027&q=private-cv-marker')
  await expect.poll(() => sent.length).toBeGreaterThanOrEqual(2)
  await page.goto('/en/match?utm_source=partner&contact=private-person')
  await expect.poll(() => sent.length).toBeGreaterThanOrEqual(3)
  const events = sent.map(row => growthEventSchema.parse(row))
  expect(events.filter(item => item.event === 'visit')).toMatchObject([{ landing: 'directory' }])
  expect(events.every(item => item.source === 'chatgpt' && item.medium === 'ai' && item.campaign === 'mbbs_2027')).toBe(true)
  expect(new Set(events.map(item => item.sessionId)).size).toBe(1)
  expect(JSON.stringify(events)).not.toMatch(/private|utm_source|https?:|\/en\//)
})
