import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

import {
  allLocales,
  launchLocales,
  previewLocales,
  publicLocales,
} from '@/i18n/config'
import { readValidatedCatalogBundle } from '@/lib/data/raw-snapshot'

vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

const ROOT = process.cwd()
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

const SECRET_ENV_NAMES = [
  'RESEND_API_KEY',
  'TURNSTILE_SECRET_KEY',
  'STUDENT_WORKSPACE_SECRET',
  'UPSTASH_REDIS_REST_TOKEN',
  'PADDLE_API_KEY',
  'PADDLE_WEBHOOK_SECRET',
  'CONTACT_RECIPIENT',
  'RATE_LIMIT_SALT',
] as const

const ADMIN_SECRET_RE = /\bADMIN_[A-Z0-9_]+\b/

const WAVE2_NEW_FILES = [
  'src/lib/feedback/channels.ts',
  'src/lib/feedback/inquiry-log.ts',
  'src/i18n/contact-channels.ts',
  'src/components/layout/HeaderAccountControl.tsx',
  'src/lib/tools/decision-helpers.ts',
  'src/i18n/tools.ts',
  'src/components/features/DecisionToolsSuite.tsx',
  'src/components/features/DecisionToolsSuite.module.css',
  'src/app/[locale]/tools/page.tsx',
  'src/lib/countries/sea-tracks.ts',
  'src/app/[locale]/countries/[slug]/page.tsx',
  'src/lib/billing/certainty-tiers.ts',
  'src/i18n/certainty-tiers.ts',
  'src/app/api/certainty/inquiry/route.ts',
  'src/components/features/CertaintyTiersSection.tsx',
  'src/components/features/CertaintyTiersSection.module.css',
  'src/lib/collections/csc-deadlines-csv.ts',
  'src/app/api/collections/csc-2027-deadlines/csv/route.ts',
  'docs/growth/b2b-outreach-pack.md',
] as const

function walkFiles(dir: string, exts: readonly string[]): string[] {
  if (!existsSync(dir)) return []
  const out: string[] = []
  for (const entry of readdirSync(dir)) {
    const abs = path.join(dir, entry)
    const st = statSync(abs)
    if (st.isDirectory()) {
      out.push(...walkFiles(abs, exts))
    } else if (exts.some(ext => abs.endsWith(ext))) {
      out.push(abs)
    }
  }
  return out
}

describe('R4 invariants: data integrity, zero vendor branding, zero leaked secrets, English-only SEA tracks', () => {
  it('keeps content/data/*.json untouched and structurally valid', () => {
    const dataDir = path.join(ROOT, 'content', 'data')
    expect(existsSync(dataDir)).toBe(true)

    const bundle = readValidatedCatalogBundle(dataDir)
    expect(bundle.universities.length).toBeGreaterThan(0)
    expect(bundle.programs.length).toBeGreaterThan(0)
    expect(bundle.scholarships.length).toBeGreaterThan(0)

    const identityAcceptances = JSON.parse(
      readFileSync(path.join(dataDir, 'identity-acceptances.json'), 'utf8'),
    ) as unknown
    const fieldVerifications = JSON.parse(
      readFileSync(path.join(dataDir, 'field-verifications.json'), 'utf8'),
    ) as unknown
    expect(identityAcceptances).toBeTruthy()
    expect(fieldVerifications).toBeTruthy()

    if (existsSync(path.join(ROOT, '.git'))) {
      const gitStatus = execFileSync(
        'git',
        ['status', '--porcelain', '--', 'content/data'],
        { cwd: ROOT, encoding: 'utf8' },
      )
      expect(gitStatus.trim(), 'content/data/*.json must have zero unreceipted mutations').toBe('')
    }
  })

  it('has zero forbidden vendor branding in all src/i18n/*.ts string literals', () => {
    const i18nDir = path.join(ROOT, 'src', 'i18n')
    const files = readdirSync(i18nDir).filter(file => file.endsWith('.ts'))
    expect(files.length).toBeGreaterThan(0)

    for (const file of files) {
      const content = readFileSync(path.join(i18nDir, file), 'utf8')
      const literals = content.match(/(['"`])(?:\\.|(?!\1).)*\1/gs) ?? []
      for (const literal of literals) {
        expect(
          literal,
          `src/i18n/${file} contains forbidden branding literal ${literal}`,
        ).not.toMatch(FORBIDDEN_BRANDING)
      }
    }
  })

  it('has zero forbidden vendor branding across Wave 2 new files and SEO routes', async () => {
    const filesToCheck = [
      ...WAVE2_NEW_FILES,
      'src/app/sitemap.ts',
      'src/app/llms.txt/route.ts',
      'src/app/llms-full.txt/route.ts',
    ]

    for (const relPath of filesToCheck) {
      const absPath = path.join(ROOT, relPath)
      if (!existsSync(absPath)) continue
      const content = readFileSync(absPath, 'utf8')
      expect(
        content,
        `${relPath} must not contain forbidden vendor branding (minimax / m4 / M4)`,
      ).not.toMatch(FORBIDDEN_BRANDING)
    }

    const csvRoutePath = path.join(ROOT, 'src/app/api/collections/csc-2027-deadlines/csv/route.ts')
    if (existsSync(csvRoutePath)) {
      const mod = await import('@/app/api/collections/csc-2027-deadlines/csv/route')
      const res = await mod.GET(new Request('https://studyinchinaatlas.com/api/collections/csc-2027-deadlines/csv'))
      expect(res.status).toBe(200)
      const csvText = await res.text()
      expect(csvText).not.toMatch(FORBIDDEN_BRANDING)
    }
  }, 30_000)

  it('never leaks private secret env vars into client bundles or fallback channel config', async () => {
    const srcFiles = walkFiles(path.join(ROOT, 'src'), ['.ts', '.tsx'])
    const clientFiles = srcFiles.filter(file => {
      const head = readFileSync(file, 'utf8').slice(0, 200)
      return /^\s*(['"])use client\1/.test(head)
    })
    expect(clientFiles.length).toBeGreaterThan(0)

    const channelsFile = path.join(ROOT, 'src/lib/feedback/channels.ts')
    const inspectedFiles = existsSync(channelsFile)
      ? [...clientFiles, channelsFile]
      : clientFiles

    for (const file of inspectedFiles) {
      const content = readFileSync(file, 'utf8')
      const rel = path.relative(ROOT, file).replace(/\\/g, '/')
      for (const secretName of SECRET_ENV_NAMES) {
        expect(content, `${rel} must not reference ${secretName}`).not.toContain(secretName)
      }
      expect(content, `${rel} must not read process.env.ADMIN_*`).not.toMatch(/process\.env\.ADMIN_[A-Z0-9_]+/)
      if (!rel.startsWith('src/components/admin/')) {
        expect(content, `${rel} must not reference ADMIN_* secrets`).not.toMatch(ADMIN_SECRET_RE)
      }
    }

    if (existsSync(channelsFile)) {
      const mod = await import('@/lib/feedback/channels')
      const channels = mod.getContactFallbackChannels(
        {
          CONTACT_RECIPIENT: 'private-owner@secret.example',
          RESEND_API_KEY: 're_super_secret_key',
          TURNSTILE_SECRET_KEY: 'turnstile_super_secret',
          STUDENT_WORKSPACE_SECRET: 'workspace_super_secret',
          UPSTASH_REDIS_REST_TOKEN: 'upstash_super_secret',
          PADDLE_API_KEY: 'paddle_super_secret',
          PADDLE_WEBHOOK_SECRET: 'paddle_webhook_secret',
          ADMIN_TOKEN: 'admin_super_secret',
        },
        'Program inquiry test',
      )
      const serialized = JSON.stringify(channels)
      expect(serialized).not.toContain('private-owner@secret.example')
      expect(serialized).not.toContain('re_super_secret_key')
      expect(serialized).not.toContain('turnstile_super_secret')
      expect(serialized).not.toContain('workspace_super_secret')
      expect(serialized).not.toContain('upstash_super_secret')
      expect(serialized).not.toContain('paddle_super_secret')
      expect(serialized).not.toContain('paddle_webhook_secret')
      expect(serialized).not.toContain('admin_super_secret')
      expect(channels.email).toBe('support@studyinchinaatlas.com')
    }
  })

  it('keeps src/i18n/config.ts, src/proxy.ts, and SEA country tracks strictly English-only (no th/vi/id locales)', async () => {
    for (const seaLocale of ['th', 'vi', 'id']) {
      expect(allLocales).not.toContain(seaLocale)
      expect(publicLocales).not.toContain(seaLocale)
      expect(launchLocales).not.toContain(seaLocale)
      expect(previewLocales).not.toContain(seaLocale)
    }

    const proxySource = readFileSync(path.join(ROOT, 'src', 'proxy.ts'), 'utf8')
    expect(proxySource).not.toMatch(/(['"`])(?:th|vi|id)\1/)

    const countryPagePath = path.join(ROOT, 'src/app/[locale]/countries/[slug]/page.tsx')
    if (existsSync(countryPagePath)) {
      const mod = await import('@/app/[locale]/countries/[slug]/page')
      if (typeof mod.generateStaticParams === 'function') {
        const staticParams = await mod.generateStaticParams()
        expect(staticParams).toEqual([
          { locale: 'en', slug: 'thailand' },
          { locale: 'en', slug: 'vietnam' },
          { locale: 'en', slug: 'indonesia' },
          { locale: 'en', slug: 'bangladesh' },
          { locale: 'en', slug: 'nigeria' },
          { locale: 'en', slug: 'russia' },
          { locale: 'ru', slug: 'russia' },
          { locale: 'en', slug: 'kazakhstan' },
          { locale: 'en', slug: 'malaysia' },
          { locale: 'en', slug: 'uzbekistan' },
          { locale: 'en', slug: 'kenya' },
          { locale: 'en', slug: 'ghana' },
          { locale: 'en', slug: 'egypt' },
          { locale: 'en', slug: 'myanmar' },
          { locale: 'en', slug: 'ethiopia' },
          { locale: 'en', slug: 'tanzania' },
          { locale: 'en', slug: 'nepal' },
          { locale: 'en', slug: 'india' },
          { locale: 'en', slug: 'morocco' },
          { locale: 'en', slug: 'cambodia' },
          { locale: 'en', slug: 'mongolia' },
          { locale: 'en', slug: 'laos' },
          { locale: 'en', slug: 'sri-lanka' },
          { locale: 'en', slug: 'zimbabwe' },
          { locale: 'en', slug: 'saudi-arabia' },
          { locale: 'en', slug: 'south-africa' },
          { locale: 'en', slug: 'kyrgyzstan' },
          { locale: 'en', slug: 'algeria' },
          { locale: 'en', slug: 'cameroon' },
          { locale: 'en', slug: 'turkmenistan' },
          { locale: 'en', slug: 'tajikistan' },
          { locale: 'en', slug: 'iraq' },
          { locale: 'en', slug: 'jordan' },
          { locale: 'en', slug: 'philippines' },
          { locale: 'en', slug: 'turkey' },
          { locale: 'en', slug: 'brazil' },
          { locale: 'en', slug: 'peru' },
          { locale: 'en', slug: 'pakistan' },
          { locale: 'en', slug: 'south-korea' },
          { locale: 'en', slug: 'japan' },
          { locale: 'en', slug: 'singapore' },
          { locale: 'en', slug: 'united-states' },
          { locale: 'en', slug: 'united-kingdom' },
          { locale: 'en', slug: 'germany' },
          { locale: 'en', slug: 'france' },
          { locale: 'en', slug: 'canada' },
          { locale: 'en', slug: 'australia' },
          { locale: 'en', slug: 'spain' },
          { locale: 'en', slug: 'italy' },
          { locale: 'en', slug: 'united-arab-emirates' },
          { locale: 'en', slug: 'mexico' },
          { locale: 'en', slug: 'colombia' },
          { locale: 'en', slug: 'poland' },
          { locale: 'en', slug: 'netherlands' },
          { locale: 'en', slug: 'sweden' },
          { locale: 'en', slug: 'argentina' },
          { locale: 'en', slug: 'chile' },
          { locale: 'en', slug: 'azerbaijan' },
          { locale: 'en', slug: 'belarus' },
          { locale: 'en', slug: 'uganda' },
          { locale: 'en', slug: 'oman' },
          { locale: 'en', slug: 'tunisia' },
          { locale: 'en', slug: 'senegal' },
          { locale: 'en', slug: 'zambia' },
          { locale: 'en', slug: 'rwanda' },
          { locale: 'en', slug: 'iran' },
          { locale: 'en', slug: 'serbia' },
          { locale: 'en', slug: 'hungary' },
          { locale: 'en', slug: 'ecuador' },
          { locale: 'en', slug: 'georgia' },
          { locale: 'en', slug: 'armenia' },
          { locale: 'en', slug: 'bahrain' },
          { locale: 'en', slug: 'qatar' },
          { locale: 'en', slug: 'kuwait' },
          { locale: 'en', slug: 'new-zealand' },
          { locale: 'en', slug: 'romania' },
          { locale: 'en', slug: 'portugal' },
          { locale: 'en', slug: 'belgium' },
          { locale: 'en', slug: 'switzerland' },
          { locale: 'en', slug: 'austria' },
          { locale: 'en', slug: 'ireland' },
          { locale: 'en', slug: 'norway' },
          { locale: 'en', slug: 'finland' },
          { locale: 'en', slug: 'denmark' },
          { locale: 'en', slug: 'greece' },
          { locale: 'en', slug: 'czech-republic' },
          { locale: 'en', slug: 'brunei' },
          { locale: 'en', slug: 'mauritius' },
          { locale: 'en', slug: 'mozambique' },
          { locale: 'en', slug: 'angola' },
          { locale: 'en', slug: 'uruguay' },
          { locale: 'en', slug: 'slovakia' },
          { locale: 'en', slug: 'croatia' },
          { locale: 'en', slug: 'bulgaria' },
          { locale: 'en', slug: 'slovenia' },
          { locale: 'en', slug: 'lithuania' },
          { locale: 'en', slug: 'latvia' },
          { locale: 'en', slug: 'estonia' },
          { locale: 'en', slug: 'costa-rica' },
          { locale: 'en', slug: 'panama' },
          { locale: 'en', slug: 'bolivia' },
          { locale: 'en', slug: 'jamaica' },
          { locale: 'en', slug: 'namibia' },
          { locale: 'en', slug: 'botswana' },
          { locale: 'en', slug: 'lebanon' },
          { locale: 'en', slug: 'fiji' },
        ])
      }

      if (typeof mod.generateMetadata === 'function') {
        const zhMeta = await mod.generateMetadata({
          params: Promise.resolve({ locale: 'zh', slug: 'thailand' }),
        })
        expect(zhMeta).toEqual({})
      }

      await expect(
        mod.default({ params: Promise.resolve({ locale: 'zh', slug: 'thailand' }) }),
      ).rejects.toThrow()
    }
  })
})
