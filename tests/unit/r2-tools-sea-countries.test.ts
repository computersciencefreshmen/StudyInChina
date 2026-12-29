import fs from 'node:fs'
import path from 'node:path'
import { createElement } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { connection } from 'next/server'
import { notFound } from 'next/navigation'

import { DecisionToolsSuite } from '@/components/features/DecisionToolsSuite'
import ToolsPage, {
  dynamic as toolsDynamic,
  generateMetadata as toolsMetadata,
} from '@/app/[locale]/tools/page'
import SeaCountryTrackPage, {
  dynamic as seaDynamic,
  generateMetadata as seaMetadata,
  generateStaticParams as seaStaticParams,
} from '@/app/[locale]/countries/[slug]/page'
import { allLocales, indexedLocales, launchLocales } from '@/i18n/config'
import { getToolsCopy } from '@/i18n/tools'
import {
  SEA_COUNTRY_SLUGS,
  getSeaCountryProfile,
  getSeaCountryTrackData,
  isSeaCountrySlug,
} from '@/lib/countries/sea-tracks'
import * as freshness from '@/lib/data/freshness'
import * as dataLoad from '@/lib/data/load'
import {
  CURATED_DEFAULT_UNIVERSITIES,
  evaluateAgencyTypeHelper,
  evaluateEligibilitySelfCheck,
  getCscaSubjectMapping,
  getHskDualThreshold,
} from '@/lib/tools/decision-helpers'

vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

vi.mock('next/navigation', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/navigation')>()
  return {
    ...actual,
    notFound: vi.fn(() => {
      throw new Error('NEXT_NOT_FOUND')
    }),
  }
})

const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i
const TEST_TODAY = '2026-12-11'

function collectStrings(value: unknown, trail = ''): Array<{ path: string; text: string }> {
  if (typeof value === 'string') return [{ path: trail, text: value }]
  if (Array.isArray(value)) {
    return value.flatMap((entry, idx) => collectStrings(entry, `${trail}[${idx}]`))
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, entry]) =>
      collectStrings(entry, trail ? `${trail}.${key}` : key),
    )
  }
  return []
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(connection).mockResolvedValue(undefined)
  vi.spyOn(freshness, 'getTodayDate').mockReturnValue(TEST_TODAY)
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('R2.1 deterministic applicant decision helpers', () => {
  it('evaluates 5-question eligibility self-check rules deterministically', () => {
    const strongMaster = evaluateEligibilitySelfCheck({
      citizenship: 'foreign_passport',
      highestDegree: 'bachelor',
      targetDegree: 'master',
      languageProficiency: 'english_certified',
      fundingTrack: 'csc_full',
    })
    expect(strongMaster.verdict).toBe('eligible_strong')
    expect(strongMaster.flags).toContain('supervisor_letter_recommended')
    expect(strongMaster.recommendedRoutes).toContain('csc_type_b_university')
    expect(strongMaster.matchHrefQuery).toEqual({
      degree: 'master',
      language: 'English',
      budget: '0',
    })

    const dualCitizenCheck = evaluateEligibilitySelfCheck({
      citizenship: 'former_chinese_or_dual',
      highestDegree: 'high_school',
      targetDegree: 'bachelor',
      languageProficiency: 'hsk_4',
      fundingTrack: 'self_funded_budget',
    })
    expect(dualCitizenCheck.verdict).toBe('action_required_citizenship')
    expect(dualCitizenCheck.flags).toContain('citizenship_4yr_foreign_rule')
    expect(dualCitizenCheck.matchHrefQuery).toEqual({
      degree: 'bachelor',
      language: 'Chinese',
      budget: '25000',
    })

    const degreeMismatch = evaluateEligibilitySelfCheck({
      citizenship: 'foreign_passport',
      highestDegree: 'bachelor',
      targetDegree: 'doctorate',
      languageProficiency: 'english_certified',
      fundingTrack: 'csc_full',
    })
    expect(degreeMismatch.verdict).toBe('action_required_prereq')
    expect(degreeMismatch.flags).toContain('degree_progression_mismatch')

    const cscUndergrad = evaluateEligibilitySelfCheck({
      citizenship: 'foreign_passport',
      highestDegree: 'high_school',
      targetDegree: 'bachelor',
      languageProficiency: 'hsk_below_4',
      fundingTrack: 'csc_full',
    })
    expect(cscUndergrad.verdict).toBe('eligible_conditional')
    expect(cscUndergrad.flags).toContain('csca_mandatory_csc_undergrad')
    expect(cscUndergrad.flags).toContain('hsk_upgrade_needed')
  })

  it('evaluates CSC Type A vs Type B rules and filters catalog universities by name or 5-digit code', () => {
    const typeAUndergrad = evaluateAgencyTypeHelper({
      trackChoice: 'unsure',
      degreeLevel: 'bachelor',
      countryOrRegion: 'thailand',
      universityQuery: '',
    })
    expect(typeAUndergrad.recommendedTrack).toBe('type_a')
    expect(typeAUndergrad.applicationCapRule).toContain('2–3 school preferences')
    expect(typeAUndergrad.matchedUniversities.length).toBeLessThanOrEqual(8)
    expect(typeAUndergrad.matchedUniversities.length).toBeGreaterThan(0)

    const typeBMaster = evaluateAgencyTypeHelper({
      trackChoice: 'unsure',
      degreeLevel: 'master',
      countryOrRegion: 'pakistan',
      universityQuery: '10003',
    })
    expect(typeBMaster.recommendedTrack).toBe('type_b')
    expect(typeBMaster.applicationCapRule).toContain('Strictly 1 active university application')
    expect(typeBMaster.countryDispatchHintKey).toBe('dispatch_hint_pakistan')
    expect(typeBMaster.matchedUniversities.some((u) => u.slug === 'tsinghua-university')).toBe(true)
    expect(typeBMaster.verificationCaveat).toContain('.edu.cn')

    const undergradTypeBWarning = evaluateAgencyTypeHelper({
      trackChoice: 'type_b',
      degreeLevel: 'bachelor',
      countryOrRegion: 'vietnam',
      universityQuery: 'Shanghai Jiao Tong',
    })
    expect(undergradTypeBWarning.recommendedTrack).toBe('parallel_warning')
    expect(undergradTypeBWarning.matchedUniversities[0]?.referenceAgencyCode).toBe('10248')
  })

  it('maps 2026/27 CSCA subjects and exam language rules accurately', () => {
    const cscStemChinese = getCscaSubjectMapping({
      majorCluster: 'stem_engineering_cs',
      teachingLanguage: 'Chinese',
      fundingTrack: 'csc_undergrad',
    })
    expect(cscStemChinese.cscaRequired).toBe(true)
    expect(cscStemChinese.mandatorySubjects).toContain('Mathematics')
    expect(cscStemChinese.mandatorySubjects).toContain('Professional Chinese (Science & Engineering)')
    expect(cscStemChinese.electiveOrTrackSubjects).toContain('Physics')

    const selfFundedMedEnglish = getCscaSubjectMapping({
      majorCluster: 'medicine_life_sciences',
      teachingLanguage: 'English',
      fundingTrack: 'self_funded_undergrad',
    })
    expect(selfFundedMedEnglish.cscaRequired).toBe('check_university')
    expect(selfFundedMedEnglish.mandatorySubjects).toEqual(['Mathematics'])
    expect(selfFundedMedEnglish.electiveOrTrackSubjects).toContain('Chemistry')
    expect(selfFundedMedEnglish.examLanguageRule).toContain('English')

    const chineseHumanities = getCscaSubjectMapping({
      majorCluster: 'humanities_arts_law',
      teachingLanguage: 'Chinese',
      fundingTrack: 'csc_undergrad',
    })
    expect(chineseHumanities.mandatorySubjects).toContain('Professional Chinese (Arts & Humanities)')
  })

  it('returns HSK admission vs graduation dual thresholds for English, Chinese, and Bilingual tracks', () => {
    const englishMbbs = getHskDualThreshold({
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      majorCluster: 'medicine_mbbs',
    })
    expect(englishMbbs.admissionThreshold.level).toBe(0)
    expect(englishMbbs.graduationThreshold.level).toBe(4)
    expect(englishMbbs.warningKey).toBe('warning_english_bachelor_hsk4_graduation_surprise')

    const englishPhd = getHskDualThreshold({
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      majorCluster: 'stem_engineering_cs',
    })
    expect(englishPhd.admissionThreshold.level).toBe(0)
    expect(englishPhd.graduationThreshold.level).toBe(3)

    const chineseHumanitiesMaster = getHskDualThreshold({
      degreeLevel: 'master',
      teachingLanguage: 'Chinese',
      majorCluster: 'humanities_arts_law_business',
    })
    expect(chineseHumanitiesMaster.admissionThreshold).toMatchObject({ level: 5, minScore: 210 })
    expect(chineseHumanitiesMaster.graduationThreshold.level).toBe(6)

    const chineseStemBachelor = getHskDualThreshold({
      degreeLevel: 'bachelor',
      teachingLanguage: 'Chinese',
      majorCluster: 'stem_engineering_cs',
    })
    expect(chineseStemBachelor.admissionThreshold).toMatchObject({ level: 4, minScore: 180 })
    expect(chineseStemBachelor.graduationThreshold.level).toBe(5)
  })

  it('resolves every CSCA, eligibility, agency, and HSK key across all 6 LaunchLocales without falling back to raw English', () => {
    const cscaClusters = [
      'stem_engineering_cs',
      'medicine_life_sciences',
      'economics_business',
      'humanities_arts_law',
    ] as const
    const cscaLanguages = ['English', 'Chinese'] as const
    const cscaFundings = ['csc_undergrad', 'self_funded_undergrad'] as const

    const citizenships = ['foreign_passport', 'former_chinese_or_dual'] as const
    const highestDegrees = ['high_school', 'bachelor', 'master'] as const
    const targetDegrees = ['bachelor', 'master', 'doctorate', 'chinese_language'] as const
    const langProfs = [
      'english_certified',
      'english_pending',
      'hsk_4',
      'hsk_5_plus',
      'hsk_below_4',
    ] as const
    const fundingTracks = [
      'csc_full',
      'provincial_or_uni',
      'self_funded_budget',
      'self_funded_flexible',
    ] as const

    const agencyTracks = ['unsure', 'type_a', 'type_b'] as const
    const agencyDegrees = ['bachelor', 'master', 'doctorate'] as const
    const agencyCountries = [
      'pakistan',
      'thailand',
      'vietnam',
      'indonesia',
      'bangladesh',
      'africa_central_asia',
      'other',
    ] as const

    const hskDegrees = ['bachelor', 'master', 'doctorate'] as const
    const hskLangs = ['Chinese', 'English', 'Bilingual'] as const
    const hskClusters = [
      'stem_engineering_cs',
      'medicine_mbbs',
      'humanities_arts_law_business',
      'chinese_language_tcsol',
    ] as const

    for (const locale of launchLocales) {
      const copy = getToolsCopy(locale)

      for (const majorCluster of cscaClusters) {
        for (const teachingLanguage of cscaLanguages) {
          for (const fundingTrack of cscaFundings) {
            const res = getCscaSubjectMapping({ majorCluster, teachingLanguage, fundingTrack })
            for (const subj of [...res.mandatorySubjects, ...res.electiveOrTrackSubjects]) {
              expect(
                Object.hasOwn(copy.csca.subjectLabels, subj),
                `${locale} missing csca.subjectLabels["${subj}"]`,
              ).toBe(true)
              expect(copy.csca.subjectLabels[subj]?.trim().length).toBeGreaterThan(0)
            }
          }
        }
      }

      for (const citizenship of citizenships) {
        for (const highestDegree of highestDegrees) {
          for (const targetDegree of targetDegrees) {
            for (const languageProficiency of langProfs) {
              for (const fundingTrack of fundingTracks) {
                const res = evaluateEligibilitySelfCheck({
                  citizenship,
                  highestDegree,
                  targetDegree,
                  languageProficiency,
                  fundingTrack,
                })
                expect(copy.eligibility.verdicts[res.verdict]).toBeDefined()
                for (const route of res.recommendedRoutes) {
                  expect(
                    Object.hasOwn(copy.eligibility.routeLabels, route),
                    `${locale} missing eligibility.routeLabels["${route}"]`,
                  ).toBe(true)
                }
                for (const flag of res.flags) {
                  expect(copy.eligibility.flagLabels[flag]).toBeTruthy()
                }
              }
            }
          }
        }
      }

      for (const trackChoice of agencyTracks) {
        for (const degreeLevel of agencyDegrees) {
          for (const countryOrRegion of agencyCountries) {
            const res = evaluateAgencyTypeHelper({
              trackChoice,
              degreeLevel,
              countryOrRegion,
              universityQuery: '',
            })
            expect(copy.agency.trackTitles[res.recommendedTrack]).toBeTruthy()
            expect(
              Object.hasOwn(copy.agency.countryHints, res.countryDispatchHintKey),
              `${locale} missing agency.countryHints["${res.countryDispatchHintKey}"]`,
            ).toBe(true)
          }
        }
      }

      for (const degreeLevel of hskDegrees) {
        for (const teachingLanguage of hskLangs) {
          for (const majorCluster of hskClusters) {
            const res = getHskDualThreshold({ degreeLevel, teachingLanguage, majorCluster })
            expect(
              Object.hasOwn(copy.hsk.notes, res.admissionThreshold.noteKey),
              `${locale} missing hsk.notes["${res.admissionThreshold.noteKey}"]`,
            ).toBe(true)
            expect(
              Object.hasOwn(copy.hsk.notes, res.graduationThreshold.noteKey),
              `${locale} missing hsk.notes["${res.graduationThreshold.noteKey}"]`,
            ).toBe(true)
            expect(
              Object.hasOwn(copy.hsk.warnings, res.warningKey),
              `${locale} missing hsk.warnings["${res.warningKey}"]`,
            ).toBe(true)
          }
        }
      }
    }
  })
})

describe('R2.1 i18n tools dictionary, interactive UI, and /[locale]/tools route', () => {
  it('covers all 6 LaunchLocales in src/i18n/tools.ts with zero forbidden branding and real localization', () => {
    const enStrings = collectStrings(getToolsCopy('en'))
    const enByPath = new Map(enStrings.map((item) => [item.path, item.text]))

    for (const locale of launchLocales) {
      const copy = getToolsCopy(locale)
      const strings = collectStrings(copy)
      expect(strings.length).toBe(enStrings.length)

      for (const { path: fieldPath, text } of strings) {
        expect(text.trim().length, `${locale}:${fieldPath} non-empty`).toBeGreaterThan(0)
        expect(text, `${locale}:${fieldPath} no forbidden branding`).not.toMatch(FORBIDDEN_BRANDING)

        if (
          locale !== 'en'
          && !fieldPath.endsWith('.id')
          && fieldPath !== 'csca.subjectLabels.Mathematics'
          && !fieldPath.includes('Mathematics')
        ) {
          // Non-English localized copy should differ from English except invariant technical IDs
          if (fieldPath === 'metaTitle' || fieldPath === 'title' || fieldPath === 'description') {
            expect(text).not.toBe(enByPath.get(fieldPath))
          }
        }
      }
    }
  })

  it('updates all 4 decision helper panels interactively in DecisionToolsSuite', () => {
    render(
      createElement(DecisionToolsSuite, {
        locale: 'en',
        universities: CURATED_DEFAULT_UNIVERSITIES,
      }),
    )

    expect(screen.getByTestId('tool-eligibility-checker')).toBeInTheDocument()
    expect(screen.getByTestId('tool-agency-type-ab')).toBeInTheDocument()
    expect(screen.getByTestId('tool-csca-mapping')).toBeInTheDocument()
    expect(screen.getByTestId('tool-hsk-thresholds')).toBeInTheDocument()

    // Change citizenship to trigger MOE Document No. 12 flag
    fireEvent.change(screen.getByLabelText(/1\. Citizenship/i), {
      target: { value: 'former_chinese_or_dual' },
    })
    expect(screen.getByTestId('eligibility-result').textContent).toContain('MOE Document No. 12')

    // Search Tsinghua agency code
    fireEvent.change(screen.getByLabelText(/Search verified catalog university/i), {
      target: { value: '10003' },
    })
    expect(screen.getByTestId('agency-result').textContent).toContain('Tsinghua University')
    expect(screen.getByTestId('agency-result').textContent).toContain('10003')

    // Switch CSCA to Chinese Humanities
    fireEvent.change(screen.getByLabelText(/Intended undergraduate major cluster/i), {
      target: { value: 'humanities_arts_law' },
    })
    fireEvent.change(screen.getByLabelText(/Program teaching language/i), {
      target: { value: 'Chinese' },
    })
    expect(screen.getByTestId('csca-result').textContent).toContain('Arts & Humanities')

    // Switch HSK lookup to English Master's -> graduation HSK Level 3
    const hskSection = screen.getByTestId('tool-hsk-thresholds')
    fireEvent.change(within(hskSection).getByLabelText(/^Degree level$/i), {
      target: { value: 'master' },
    })
    expect(screen.getByTestId('hsk-result').textContent).toContain('HSK Level 3')
  })

  it('exports force-dynamic, pure generateMetadata, single JSON-LD, and zero forbidden branding on /[locale]/tools', async () => {
    expect(toolsDynamic).toBe('force-dynamic')

    const catalogSpy = vi.spyOn(dataLoad, 'getCatalogData')
    const todaySpy = vi.spyOn(freshness, 'getTodayDate')

    for (const locale of indexedLocales) {
      const meta = await toolsMetadata({ params: Promise.resolve({ locale }) })
      expect(meta.alternates?.canonical).toBe(`/${locale}/tools`)
      expect(meta.robots).toBeUndefined()
      expect(JSON.stringify(meta)).not.toMatch(FORBIDDEN_BRANDING)
    }

    const betaMeta = await toolsMetadata({ params: Promise.resolve({ locale: 'de' }) })
    expect(betaMeta.robots).toEqual({ index: false, follow: true })
    expect(catalogSpy).not.toHaveBeenCalled()
    expect(todaySpy).not.toHaveBeenCalled()

    const element = await ToolsPage({ params: Promise.resolve({ locale: 'en' }) })
    expect(connection).toHaveBeenCalled()

    const markup = renderToStaticMarkup(element)
    expect(markup).not.toMatch(FORBIDDEN_BRANDING)

    const doc = new DOMParser().parseFromString(markup, 'text/html')
    const scripts = doc.querySelectorAll('script[type="application/ld+json"]')
    expect(scripts).toHaveLength(1)

    const parsed = JSON.parse(scripts[0].textContent ?? '{}') as {
      '@context'?: string
      '@graph'?: Array<Record<string, unknown>>
    }
    expect(parsed['@context']).toBe('https://schema.org')
    const types = (parsed['@graph'] ?? []).map((n) => n['@type'])
    expect(types).toEqual(['WebApplication', 'BreadcrumbList', 'FAQPage'])
  }, 20_000)
})

describe('R2.2 English-only Southeast Asia country tracks (/en/countries/{thailand,vietnam,indonesia})', () => {
  it('does not add th, vi, or id locales to localeRegistry', () => {
    expect(allLocales).not.toContain('th')
    expect(allLocales).not.toContain('vi')
    expect(allLocales).not.toContain('id')
  })

  it('generates static params for English (60 tracks) plus Russian (/ru/countries/russia) and enforces strict locale guard via notFound()', async () => {
    expect(seaDynamic).toBe('force-dynamic')
    expect(seaStaticParams()).toEqual([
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

    for (const nonEnLocale of ['zh', 'ru', 'de', 'fr', 'es']) {
      const meta = await seaMetadata({
        params: Promise.resolve({ locale: nonEnLocale, slug: 'thailand' }),
      })
      expect(meta).toEqual({})

      await expect(
        SeaCountryTrackPage({
          params: Promise.resolve({ locale: nonEnLocale, slug: 'thailand' }),
        }),
      ).rejects.toThrow('NEXT_NOT_FOUND')
      expect(notFound).toHaveBeenCalled()
    }

    expect(isSeaCountrySlug('malaysia')).toBe(true)
    expect(isSeaCountrySlug('atlantis')).toBe(false)
    await expect(
      SeaCountryTrackPage({
        params: Promise.resolve({ locale: 'en', slug: 'atlantis' }),
      }),
    ).rejects.toThrow('NEXT_NOT_FOUND')
  })

  it.each(SEA_COUNTRY_SLUGS)(
    'renders /en/countries/%s with pure metadata, quick answer <= 150 words, live catalog data, single JSON-LD, and zero forbidden branding',
    async (slug) => {
      const catalogSpy = vi.spyOn(dataLoad, 'getCatalogData')
      const todaySpy = vi.spyOn(freshness, 'getTodayDate')

      const meta = await seaMetadata({ params: Promise.resolve({ locale: 'en', slug }) })
      expect(meta.alternates?.canonical).toBe(`/en/countries/${slug}`)
      expect(Object.keys(meta.alternates?.languages ?? {}).sort()).toEqual(['en', 'x-default'])
      expect(JSON.stringify(meta)).not.toMatch(FORBIDDEN_BRANDING)
      expect(catalogSpy).not.toHaveBeenCalled()
      expect(todaySpy).not.toHaveBeenCalled()

      const profile = getSeaCountryProfile(slug)
      const wordCount = profile.quickAnswer.trim().split(/\s+/).length
      expect(wordCount).toBeLessThanOrEqual(150)
      expect(profile.faqs).toHaveLength(5)

      const trackData = await getSeaCountryTrackData(slug, TEST_TODAY)
      expect(trackData.reviewedPrograms.length).toBeGreaterThan(0)
      expect(trackData.featuredUniversities.length).toBeGreaterThan(0)

      const element = await SeaCountryTrackPage({
        params: Promise.resolve({ locale: 'en', slug }),
      })
      expect(connection).toHaveBeenCalled()

      const markup = renderToStaticMarkup(element)
      expect(markup).not.toMatch(FORBIDDEN_BRANDING)

      const doc = new DOMParser().parseFromString(markup, 'text/html')
      const scripts = doc.querySelectorAll('script[type="application/ld+json"]')
      expect(scripts).toHaveLength(1)

      const parsed = JSON.parse(scripts[0].textContent ?? '{}') as {
        '@context'?: string
        '@graph'?: Array<Record<string, unknown>>
      }
      expect(parsed['@context']).toBe('https://schema.org')
      expect((parsed['@graph'] ?? []).map((n) => n['@type'])).toEqual([
        'CollectionPage',
        'BreadcrumbList',
        'ItemList',
        'FAQPage',
      ])

      expect(doc.querySelector('[data-testid="sea-quick-answer"]')).not.toBeNull()
      expect(doc.querySelector('[data-testid="sea-anti-scam-checklist"]')).not.toBeNull()
      expect(doc.querySelector('#deadline-alert')).not.toBeNull()
      expect(doc.querySelectorAll('table').length).toBeGreaterThanOrEqual(3)
    },
    25_000,
  )

  it('contains zero forbidden branding across all M2-owned source files', () => {
    const ownedFiles = [
      'src/lib/tools/decision-helpers.ts',
      'src/i18n/tools.ts',
      'src/components/features/DecisionToolsSuite.tsx',
      'src/components/features/DecisionToolsSuite.module.css',
      'src/app/[locale]/tools/page.tsx',
      'src/lib/countries/sea-tracks.ts',
      'src/app/[locale]/countries/[slug]/page.tsx',
    ]

    for (const relPath of ownedFiles) {
      const content = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8')
      expect(content, `${relPath} must not contain forbidden branding`).not.toMatch(FORBIDDEN_BRANDING)
    }
  })
})
