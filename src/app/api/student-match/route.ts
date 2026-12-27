import { z } from 'zod'
import { isPublicLocale } from '@/i18n/config'
import { matchesProgramScope, programScopes } from '@/lib/cases/program-scope'
import { caseSchoolPriority } from '@/lib/cases/school-priority'
import { PROGRAM_FIELD_KEYS } from '@/lib/data/fields'
import { getTodayDate } from '@/lib/data/freshness'
import * as dataLoad from '@/lib/data/load'
import { getDataReleaseDate } from '@/lib/data/release'
import { isAllowedFeedbackOrigin, readFeedbackJson } from '@/lib/feedback'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { buildStudentMatches, matchOpportunity } from '@/lib/student-matching'
import { matchingSchool } from '@/lib/university-admissions'
import * as matchingData from '@/lib/student-matching-data'

const languageScoreSchema = z.string().regex(/^(?:IELTS \d(?:\.\d)?|TOEFL \d{2,3}|HSK [1-9](?: \(\d{2,3}\))?|Duolingo \d{2,3})$/)
const focusKeywordSchema = z.string().trim().min(2).max(40).regex(/^[\p{L}\p{N}\s.&+/-]+$/u)

const profileSchema = z.object({
  education: z.enum(['', 'secondary', 'bachelor', 'master', 'doctorate']),
  language: z.enum(['', 'English', 'Chinese']),
  budget: z.string().regex(/^\d{0,9}$/),
  intake: z.string().regex(/^(?:20\d{2}-(?:spring|autumn))?$/),
  degree: z.enum(['', 'bachelor', 'master', 'doctorate', 'language', 'foundation', 'other']).optional(),
  field: z.union([z.literal(''), z.enum(PROGRAM_FIELD_KEYS)]).optional(),
  inProgressLevel: z.enum(['', 'secondary', 'bachelor', 'master', 'doctorate']).optional(),
  expectedGraduation: z.string().regex(/^(?:20\d{2}(?:-(?:0[1-9]|1[0-2]))?)?$/).optional(),
  languageScores: z.array(languageScoreSchema).max(4).optional(),
  focusKeywords: z.array(focusKeywordSchema).max(6).optional(),
  applicantTier: z.enum(['standard', 'strong', 'distinguished']).optional(),
}).strict().refine(profile =>
  Boolean(profile.education || profile.language || profile.budget || profile.intake || profile.degree || profile.field)
)

const matchRequest = z.object({
  locale: z.string().refine(isPublicLocale),
  profile: profileSchema,
  programScope: z.enum(programScopes).optional(),
  preferredCase: z.string().max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  school: z.string().max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
}).strict()

const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }

async function loadMatchCatalogBundle(today: string) {
  let getUnified: typeof dataLoad.getUnifiedCatalogData | undefined
  try {
    getUnified = dataLoad.getUnifiedCatalogData
  } catch {
    getUnified = undefined
  }
  if (typeof getUnified === 'function') {
    return getUnified(today)
  }
  return dataLoad.getCatalogData()
}

export async function POST(request: Request) {
  if (!isAllowedFeedbackOrigin(request.headers.get('origin'), request.url)) {
    return Response.json({ error: 'forbidden' }, { status: 403, headers })
  }
  const result = matchRequest.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!result.success || !isPublicLocale(result.data.locale)) {
    return Response.json({ error: 'invalid_request' }, { status: 400, headers })
  }
  const { profile, locale, programScope, school } = result.data
  const evaluatedOn = getTodayDate()
  try {
    const data = await loadMatchCatalogBundle(evaluatedOn)
    if (school && !matchingSchool(school, data.universities)) {
      return Response.json({ error: 'invalid_school' }, { status: 400, headers })
    }
    let expandedFn: typeof matchingData.expandedStudentMatchCatalog | undefined
    try {
      expandedFn = matchingData.expandedStudentMatchCatalog
    } catch {
      expandedFn = undefined
    }
    let rows
    if (typeof expandedFn === 'function') {
      const feed = await getProgramFeedIndex().catch(() => ({ programs: [], revision: 'fallback' }))
      rows = expandedFn(
        data,
        feed.programs,
        locale,
        evaluatedOn,
        feed.revision,
      )
    } else {
      rows = matchingData.studentMatchCatalog(data, locale, evaluatedOn)
    }
    const catalogVersion = Array.isArray(data?.sources) ? getDataReleaseDate(data) : evaluatedOn
    // Narrow the entire pool before ranking, including alternatives and totals.
    const scoped = school ? rows.filter(row => row.universitySlug === school) : rows
    const pool = programScope ? scoped.filter(row => matchesProgramScope(row, programScope)
      && !matchOpportunity(profile, row).some(reason =>
        (reason.key === 'degree' || reason.key === 'language') && reason.state === 'conflict')) : scoped
    // Preserve the existing reach-school shortlist for the advanced applicant
    // setting. A scoped search always answers its specific evidence question.
    const prioritizeEvidence = Boolean(programScope || school) || profile.applicantTier !== 'distinguished'
    const preferredSchools = school || profile.focusKeywords?.length || !prioritizeEvidence
      ? undefined : caseSchoolPriority(result.data.preferredCase, evaluatedOn, profile, programScope)
    return Response.json({
      ...buildStudentMatches(profile, pool, { prioritizeEvidence, includeFallbacks: false, preferredSchools }),
      evaluatedOn, catalogVersion,
    }, { headers })
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 503, headers })
  }
}
