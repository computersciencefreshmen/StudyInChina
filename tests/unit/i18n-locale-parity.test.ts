import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { launchLocales, betaLocales, type LaunchLocale } from '@/i18n/config'
import { applicationChecklistCopy } from '@/i18n/application-checklist'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { certaintyTiersCopyByLocale } from '@/i18n/certainty-tiers'
import { getCityGuideExperience } from '@/i18n/city-guide-experience'
import { getCityMapCopy, getCityMapPrivacy } from '@/i18n/city-map'
import {
  COLLECTION_SLUGS,
  collectionsNavLabel,
  getCollectionPageCopy,
  getCollectionUiLabels,
  getCollectionsHubCopy,
  getDirectComparisonRows,
} from '@/i18n/collections'
import { extraHubCardsByLocale, extraPageCopiesByLocale, type ExtraCollectionSlug } from '@/i18n/collections-extra'
import { getContactChannelCopy } from '@/i18n/contact-channels'
import { cvMatchAnalysis, cvMatchEntry, cvSummaryCopy, matchNavCopy } from '@/i18n/cv-match-entry'
import { getDataTrustCopy } from '@/i18n/data-trust'
import { getDecisionExperienceCopy } from '@/i18n/decision-experience'
import { getFactStatusMessage } from '@/i18n/fact-status'
import { getHomeExperienceCopy } from '@/i18n/home-experience'
import { COLLECTIONS_QUICK_STARTS, VALUE_AND_PARTNER_STRIP } from '@/i18n/home-funnel-extra'
import { getLifecycleCopy } from '@/i18n/lifecycle'
import { matchResultsCopy } from '@/i18n/match-results'
import { getMessages } from '@/i18n/messages'
import { betaContentFallbackNotice } from '@/i18n/navigation-experience'
import { partnersCopyByLocale } from '@/i18n/partners'
import { getPricingPageCopy, getTermsPageCopy } from '@/i18n/pricing-terms'
import { consultationLabels } from '@/i18n/program-consultation'
import { getReleaseAnnouncement } from '@/i18n/release-announcement'
import { cvFeatureCopy, matchEvidenceCopy, mobileMatchCopy, studentMatchCopy } from '@/i18n/student-match'
import { studentBillingAndReminderPrivacy, studentWorkspacePrivacy } from '@/i18n/student-workspace-privacy'
import { studentWorkspaceCopy } from '@/i18n/student-workspace'
import { getToolsCopy } from '@/i18n/tools'
import { officialReferenceTuitionCopy } from '@/i18n/tuition-reference'

const ROOT = process.cwd()
const I18N_DIR = path.join(ROOT, 'src', 'i18n')
const EXPECTED_LOCALES = ['en', 'zh', 'ru', 'de', 'fr', 'es'] as const
/** Same contract as sprint2-i18n-branding: no vendor/model branding in any user-visible copy. */
const FORBIDDEN_STRING_BRANDING = /minimax|\bm4\b|M4/i
const FORBIDDEN_SOURCE_BRANDING = /minimax|\bm4\b/i
const FORBIDDEN_UPPER_M4 = /M4/

const FACT_STATUSES = ['known', 'officially_not_announced', 'not_applicable', 'source_unavailable', 'conflict', 'stale'] as const
const EXTRA_COLLECTION_SLUGS: readonly ExtraCollectionSlug[] = ['csc-2027-deadlines', 'mbbs-in-china', 'pakistan-csc-mbbs-2027']

type Leaf = { kind: 'string' | 'number' | 'boolean' | 'function' | 'null'; value: unknown }

/** Flattens a dictionary into `path -> leaf` so structure, not values, can be compared across locales. */
function flatten(value: unknown, trail = '', out = new Map<string, Leaf>(), seen = new WeakSet<object>()): Map<string, Leaf> {
  if (typeof value === 'string') out.set(trail, { kind: 'string', value })
  else if (typeof value === 'number') out.set(trail, { kind: 'number', value })
  else if (typeof value === 'boolean') out.set(trail, { kind: 'boolean', value })
  else if (typeof value === 'function') out.set(trail, { kind: 'function', value })
  else if (value === null || value === undefined) out.set(trail, { kind: 'null', value })
  else if (Array.isArray(value)) {
    out.set(`${trail}.length`, { kind: 'number', value: value.length })
    value.forEach((item, index) => flatten(item, `${trail}[${index}]`, out, seen))
  } else if (typeof value === 'object') {
    if (seen.has(value)) return out
    seen.add(value)
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      flatten(entry, trail ? `${trail}.${key}` : key, out, seen)
    }
  }
  return out
}

type DictionarySource = { name: string; get: (locale: LaunchLocale) => unknown }

const SOURCES: DictionarySource[] = [
  { name: 'application-checklist', get: (l) => applicationChecklistCopy(l) },
  { name: 'billing-playbook', get: (l) => getBillingPlaybookCopy(l) },
  { name: 'certainty-tiers', get: (l) => certaintyTiersCopyByLocale[l] },
  { name: 'city-guide-experience', get: (l) => getCityGuideExperience(l) },
  { name: 'city-map.copy', get: (l) => getCityMapCopy(l) },
  { name: 'city-map.privacy', get: (l) => getCityMapPrivacy(l) },
  { name: 'collections.nav', get: (l) => collectionsNavLabel(l) },
  { name: 'collections.ui', get: (l) => getCollectionUiLabels(l) },
  { name: 'collections.hub', get: (l) => getCollectionsHubCopy(l) },
  {
    name: 'collections.direct-comparison',
    get: (l) => getDirectComparisonRows(l, { freePrice: '$0', tier1Price: '$9.90', tier2Price: '$29' }),
  },
  ...COLLECTION_SLUGS.map((slug) => ({ name: `collections.page.${slug}`, get: (l: LaunchLocale) => getCollectionPageCopy(slug, l) })),
  { name: 'collections-extra.hub', get: (l) => extraHubCardsByLocale[l] },
  ...EXTRA_COLLECTION_SLUGS.map((slug) => ({ name: `collections-extra.page.${slug}`, get: (l: LaunchLocale) => extraPageCopiesByLocale[slug][l] })),
  { name: 'contact-channels', get: (l) => getContactChannelCopy(l) },
  { name: 'cv-match-entry.entry', get: (l) => cvMatchEntry(l) },
  { name: 'cv-match-entry.nav', get: (l) => matchNavCopy(l) },
  { name: 'cv-match-entry.analysis', get: (l) => cvMatchAnalysis(l) },
  { name: 'cv-match-entry.summary', get: (l) => cvSummaryCopy(l) },
  { name: 'data-trust', get: (l) => getDataTrustCopy(l) },
  { name: 'decision-experience', get: (l) => getDecisionExperienceCopy(l) },
  ...FACT_STATUSES.map((status) => ({ name: `fact-status.${status}`, get: (l: LaunchLocale) => getFactStatusMessage(l, status) })),
  { name: 'home-experience', get: (l) => getHomeExperienceCopy(l) },
  { name: 'home-funnel-extra.quick-starts', get: (l) => COLLECTIONS_QUICK_STARTS[l] },
  { name: 'home-funnel-extra.value-strip', get: (l) => VALUE_AND_PARTNER_STRIP[l] },
  { name: 'lifecycle', get: (l) => getLifecycleCopy(l) },
  { name: 'match-results', get: (l) => matchResultsCopy(l) },
  { name: 'messages', get: (l) => getMessages(l) },
  { name: 'partners', get: (l) => partnersCopyByLocale[l] },
  { name: 'pricing', get: (l) => getPricingPageCopy(l) },
  { name: 'terms', get: (l) => getTermsPageCopy(l) },
  { name: 'program-consultation', get: (l) => consultationLabels[l] },
  { name: 'release-announcement', get: (l) => getReleaseAnnouncement(l) },
  { name: 'student-match.match', get: (l) => studentMatchCopy(l) },
  { name: 'student-match.cv-feature', get: (l) => cvFeatureCopy(l) },
  { name: 'student-match.mobile', get: (l) => mobileMatchCopy(l) },
  { name: 'student-match.evidence', get: (l) => matchEvidenceCopy(l) },
  { name: 'student-workspace', get: (l) => studentWorkspaceCopy(l) },
  { name: 'student-workspace-privacy.workspace', get: (l) => studentWorkspacePrivacy(l) },
  { name: 'student-workspace-privacy.billing', get: (l) => studentBillingAndReminderPrivacy(l) },
  { name: 'tools', get: (l) => getToolsCopy(l) },
  { name: 'tuition-reference', get: (l) => officialReferenceTuitionCopy(l) },
]

function listI18nSources(): string[] {
  return readdirSync(I18N_DIR).filter((file) => file.endsWith('.ts')).sort()
}

describe('i18n 6-locale parity gate', () => {
  it('pins the launch locale contract to en, zh, ru, de, fr, es', () => {
    expect([...launchLocales]).toEqual([...EXPECTED_LOCALES])
  })

  it('exposes at least 40 dictionary sources so the gate cannot silently shrink', () => {
    expect(SOURCES.length).toBeGreaterThanOrEqual(40)
  })

  describe.each(SOURCES)('$name', ({ name, get }) => {
    const english = flatten(get('en'))

    it('has a non-trivial English baseline', () => {
      expect(english.size, `${name} en baseline`).toBeGreaterThan(0)
    })

    it.each(EXPECTED_LOCALES.filter((locale) => locale !== 'en'))('%s mirrors every en key with matching types', (locale) => {
      const localized = flatten(get(locale))
      const missing = [...english.keys()].filter((key) => !localized.has(key))
      const extra = [...localized.keys()].filter((key) => !english.has(key))
      const mismatched = [...english.entries()]
        .filter(([key, leaf]) => localized.has(key) && localized.get(key)!.kind !== leaf.kind)
        .map(([key]) => key)
      expect({ missing, extra, mismatched }, `${name}:${locale} structural parity`).toEqual({ missing: [], extra: [], mismatched: [] })
    })

    it.each(EXPECTED_LOCALES)('%s has non-empty strings and no forbidden vendor tokens', (locale) => {
      const localized = flatten(get(locale))
      const empty: string[] = []
      const forbidden: string[] = []
      for (const [key, leaf] of localized) {
        if (leaf.kind === 'string' && (leaf.value as string).trim().length === 0) empty.push(key)
        if (leaf.kind === 'string' && FORBIDDEN_STRING_BRANDING.test(leaf.value as string)) forbidden.push(key)
        if (leaf.kind === 'null') empty.push(key)
      }
      expect({ empty, forbidden }, `${name}:${locale} content`).toEqual({ empty: [], forbidden: [] })
    })
  })

  it('exposes beta fallback notices for every beta locale', () => {
    for (const locale of betaLocales) {
      const notice = betaContentFallbackNotice(locale)
      expect(notice.trim().length, `beta notice ${locale}`).toBeGreaterThan(0)
      expect(notice).not.toMatch(FORBIDDEN_STRING_BRANDING)
    }
  })

  it('keeps every src/i18n/*.ts source file free of minimax / m4 / M4 strings', () => {
    const files = listI18nSources()
    expect(files.length).toBeGreaterThanOrEqual(25)
    const offenders = files.flatMap((file) => {
      const text = readFileSync(path.join(I18N_DIR, file), 'utf8')
      const literalOffenders = (text.match(/(['"`])(?:\\.|(?!\1).)*\1/gs) ?? []).flatMap((literal) =>
        FORBIDDEN_STRING_BRANDING.test(literal) ? [`${file} literal: ${literal.slice(0, 80)}`] : [],
      )
      const lineOffenders = text
        .split(/\r?\n/)
        .flatMap((line, index) =>
          FORBIDDEN_SOURCE_BRANDING.test(line) || FORBIDDEN_UPPER_M4.test(line)
            ? [`${file}:${index + 1}: ${line.trim().slice(0, 80)}`]
            : [],
        )
      return [...literalOffenders, ...lineOffenders]
    })
    expect(offenders).toEqual([])
  })
})
