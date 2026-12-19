import { z } from 'zod'
import { cvEducationLevels, stripCvContacts } from '../cv-profile'
import type {
  CvDeepInsights,
  ProgramFitChatResponse,
  ProgramFitEvaluation,
  ProgramFitFactCategory,
  ProgramFitGroundSource,
} from '../cv-insights-types'
import { PROGRAM_FIELD_KEYS } from '../data/fields'
import type { ApplicantTier } from '../student-matching'
import type { DeepCvProfile, PlaybookDraft, PlaybookDraftKind, PlaybookDraftSection } from './minimax-types'

export const cvProfileSchema = z.object({
  education: z.enum(cvEducationLevels).nullable(),
  field: z.enum(PROGRAM_FIELD_KEYS).nullable(),
}).strict()

const focusKeywordRegex = /^[\p{L}\p{N}\s.&+/-]+$/u
const allowedVerdicts = new Set(['strong', 'moderate', 'stretch', 'verify'] as const)
const allowedGroundSources = new Set<ProgramFitGroundSource>([
  'eligibility',
  'language',
  'deadline',
  'tuition',
  'materials',
  'profile',
])
const allowedFactCategories = new Set<ProgramFitFactCategory>([
  'passport',
  'scores',
  'budget',
  'timeline',
  'other',
])

export function normalizeStringList(value: unknown, maxItems: number, maxChars = 240): string[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((entry): entry is string => typeof entry === 'string')
    .map(entry => entry.replace(/\s+/gu, ' ').trim().slice(0, maxChars))
    .filter(Boolean)
    .slice(0, maxItems)
}

function normalizeFocusKeywords(value: unknown): string[] {
  return normalizeStringList(value, 5, 40).filter(entry => entry.length >= 2 && focusKeywordRegex.test(entry))
}

const allowedTargetDegrees = new Set(['bachelor', 'master', 'doctorate', 'language', 'foundation', 'other'] as const)
const allowedTeachingLanguages = new Set(['English', 'Chinese'] as const)
const allowedApplicantTiers = new Set<ApplicantTier>(['standard', 'strong', 'distinguished'])

export function normalizeDeepResult(raw: unknown): { profile: DeepCvProfile; insights: CvDeepInsights } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('cv_provider_schema_invalid')
  const record = raw as Record<string, unknown>
  const normalizeEduValue = (val: unknown) => {
    if (typeof val !== 'string') return null
    const lower = val.trim().toLowerCase()
    return (cvEducationLevels as readonly string[]).includes(lower) ? (lower as typeof cvEducationLevels[number]) : null
  }
  const edu = normalizeEduValue(record.education)
  const inProgressLevel = normalizeEduValue(record.inProgressLevel)
  const fld = typeof record.field === 'string' && (PROGRAM_FIELD_KEYS as readonly string[]).includes(record.field.trim())
    ? (record.field.trim() as typeof PROGRAM_FIELD_KEYS[number])
    : null
  const degRaw = typeof record.degree === 'string' ? record.degree.trim().toLowerCase() : ''
  const degree = allowedTargetDegrees.has(degRaw as NonNullable<DeepCvProfile['degree']>)
    ? (degRaw as NonNullable<DeepCvProfile['degree']>)
    : undefined
  const langRaw = typeof record.language === 'string' ? record.language.trim().toLowerCase() : ''
  const language = langRaw === 'english' || langRaw === '英语'
    ? 'English'
    : langRaw === 'chinese' || langRaw === '中文' || langRaw === '汉语'
      ? 'Chinese'
      : undefined
  const tierRaw = typeof record.applicantTier === 'string' ? record.applicantTier.trim().toLowerCase() : ''
  const applicantTier = allowedApplicantTiers.has(tierRaw as ApplicantTier)
    ? (tierRaw as ApplicantTier)
    : undefined
  const summary = typeof record.summary === 'string' && record.summary.trim()
    ? record.summary.replace(/\s+/gu, ' ').trim().slice(0, 380)
    : null
  return {
    profile: {
      education: edu,
      field: fld,
      ...(inProgressLevel ? { inProgressLevel } : {}),
      ...(degree && allowedTargetDegrees.has(degree) ? { degree } : {}),
      ...(language && allowedTeachingLanguages.has(language) ? { language } : {}),
      ...(applicantTier ? { applicantTier } : {}),
    },
    insights: {
      focusKeywords: normalizeFocusKeywords(record.focusKeywords),
      strengths: normalizeStringList(record.strengths, 3, 240),
      gapsToVerify: normalizeStringList(record.gapsToVerify, 3, 240),
      summary,
    },
  }
}

export function normalizeFitEvaluation(raw: unknown): ProgramFitEvaluation {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('cv_provider_schema_invalid')
  const record = raw as Record<string, unknown>
  const verdictRaw = typeof record.fitVerdict === 'string' ? record.fitVerdict.trim().toLowerCase() : ''
  if (!allowedVerdicts.has(verdictRaw as ProgramFitEvaluation['fitVerdict'])) throw new Error('cv_provider_schema_invalid')
  const headline = typeof record.headline === 'string' ? record.headline.replace(/\s+/gu, ' ').trim().slice(0, 260) : ''
  if (!headline) throw new Error('cv_provider_schema_invalid')
  return {
    fitVerdict: verdictRaw as ProgramFitEvaluation['fitVerdict'],
    headline,
    advantages: normalizeStringList(record.advantages, 4, 240),
    risks: normalizeStringList(record.risks, 4, 240),
    actionPlan: normalizeStringList(record.actionPlan, 4, 240),
    questionsForAdmissions: normalizeStringList(record.questionsForAdmissions, 3, 240),
  }
}

export function normalizeFitChatResponse(raw: unknown): ProgramFitChatResponse {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('cv_provider_schema_invalid')
  const record = raw as Record<string, unknown>
  const replyText = typeof record.reply === 'string' ? record.reply.replace(/\s+/gu, ' ').trim().slice(0, 1_200) : ''
  if (!replyText) throw new Error('cv_provider_schema_invalid')
  const groundedIn = Array.isArray(record.groundedIn)
    ? [...new Set(record.groundedIn
        .filter((entry): entry is string => typeof entry === 'string')
        .map(entry => entry.trim().toLowerCase())
        .filter((entry): entry is ProgramFitGroundSource => allowedGroundSources.has(entry as ProgramFitGroundSource)))]
    : []
  const unconfirmedNote = typeof record.unconfirmedNote === 'string' && record.unconfirmedNote.trim()
    ? record.unconfirmedNote.replace(/\s+/gu, ' ').trim().slice(0, 280)
    : null
  const detectedFacts = Array.isArray(record.detectedFacts)
    ? record.detectedFacts
        .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === 'object' && !Array.isArray(entry)))
        .map(entry => {
          const catRaw = typeof entry.category === 'string' ? entry.category.trim().toLowerCase() : 'other'
          const category = allowedFactCategories.has(catRaw as ProgramFitFactCategory)
            ? (catRaw as ProgramFitFactCategory)
            : 'other'
          const clean = typeof entry.text === 'string'
            ? stripCvContacts(entry.text).replaceAll('[removed]', '').replace(/\s+/gu, ' ').trim().slice(0, 160)
            : ''
          return clean ? { category, text: clean } : null
        })
        .filter((entry): entry is { category: ProgramFitFactCategory; text: string } => entry !== null)
        .slice(0, 3)
    : []
  return {
    reply: replyText,
    groundedIn,
    unconfirmedNote,
    detectedFacts,
    suggestReevaluate: Boolean(record.suggestReevaluate && detectedFacts.length > 0),
  }
}

export function sanitizeSupplementaryNotes(notes?: string[]): string[] {
  if (!notes?.length) return []
  return notes
    .map(note => stripCvContacts(note).replaceAll('[removed]', '').replace(/\s+/gu, ' ').trim().slice(0, 160))
    .filter(Boolean)
    .slice(0, 6)
}

export function capClauses(items: string[] | undefined, maxItems = 8, maxChars = 240): string[] {
  if (!items?.length) return []
  return items.slice(0, maxItems).map(item => item.replace(/\s+/gu, ' ').trim().slice(0, maxChars)).filter(Boolean)
}

function scrubVendorBrandTokens(text: string): string {
  return text
    .replace(/\bminimax(?:[-\s]*m4)?\b/giu, 'Atlas AI')
    .replace(/\bm4\b/giu, 'Atlas AI')
}

export function normalizePlaybookDraft(
  raw: unknown,
  draftKind: PlaybookDraftKind,
  fallback: PlaybookDraft,
): PlaybookDraft {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('cv_provider_schema_invalid')
  }
  const record = raw as Record<string, unknown>
  const titleRaw = typeof record.title === 'string'
    ? scrubVendorBrandTokens(record.title.replace(/\s+/gu, ' ').trim()).slice(0, 200)
    : ''
  const title = titleRaw || fallback.title

  const rawSections = Array.isArray(record.sections) ? record.sections : []
  const sections: PlaybookDraftSection[] = rawSections
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === 'object' && !Array.isArray(entry)))
    .map(entry => {
      const heading = typeof entry.heading === 'string'
        ? scrubVendorBrandTokens(entry.heading.replace(/\s+/gu, ' ').trim()).slice(0, 160)
        : ''
      const guidance = typeof entry.guidance === 'string'
        ? scrubVendorBrandTokens(entry.guidance.replace(/\s+/gu, ' ').trim()).slice(0, 400)
        : ''
      const draftParagraph = typeof entry.draftParagraph === 'string'
        ? scrubVendorBrandTokens(entry.draftParagraph.replace(/\r\n/gu, '\n').trim()).slice(0, 1_500)
        : ''
      return heading && guidance && draftParagraph ? { heading, guidance, draftParagraph } : null
    })
    .filter((entry): entry is PlaybookDraftSection => entry !== null)
    .slice(0, 6)

  if (sections.length === 0) {
    throw new Error('cv_provider_schema_invalid')
  }

  const checklistReminders = normalizeStringList(record.checklistReminders, 6, 240)
    .map(scrubVendorBrandTokens)
  const disclaimerRaw = typeof record.disclaimer === 'string'
    ? scrubVendorBrandTokens(record.disclaimer.replace(/\s+/gu, ' ').trim()).slice(0, 400)
    : ''

  return {
    kind: draftKind,
    title,
    sections,
    checklistReminders: checklistReminders.length ? checklistReminders : fallback.checklistReminders,
    disclaimer: disclaimerRaw || fallback.disclaimer,
  }
}
