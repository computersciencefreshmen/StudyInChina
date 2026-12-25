import 'server-only'
import { z } from 'zod'
import { isPublicLocale, type LaunchLocale } from '@/i18n/config'
import { callMiniMaxJson } from './cv/minimax-client'
import {
  cvProfileSchema,
  normalizeDeepResult,
  normalizeFitChatResponse,
  normalizeFitEvaluation,
  normalizePlaybookDraft,
  sanitizeSupplementaryNotes,
} from './cv/minimax-normalizers'
import { buildFallbackPlaybookDraft } from './cv/minimax-playbook-fallback'
import {
  buildCvProfileSystemPrompt,
  buildDeepCvSystemPrompt,
  buildOfficialCyclePayload,
  buildPlaybookDraftSystemPrompt,
  buildProgramFitChatSystemPrompt,
  buildProgramFitSystemPrompt,
} from './cv/minimax-prompts'
import type { DeepCvProfile, PlaybookDraft, PlaybookDraftKind } from './cv/minimax-types'
import { CV_EXCERPT_MAX, stripCvContacts } from './cv-profile'
import type {
  CvDeepInsights,
  ProgramFitChatResponse,
  ProgramFitChatTurn,
  ProgramFitEvaluation,
  ProgramFitQuickPromptId,
} from './cv-insights-types'
import type { MatchOpportunity, StudentProfile } from './student-matching'

// Public API of the CV / MiniMax integration. Implementation lives in ./cv/minimax-*.
export type {
  CvDeepInsights,
  ProgramFitChatResponse,
  ProgramFitEvaluation,
} from './cv-insights-types'
export type {
  DeepCvProfile,
  PlaybookDraft,
  PlaybookDraftKind,
  PlaybookDraftSection,
} from './cv/minimax-types'

export const cvAnalysisRequest = z.object({
  excerpt: z.string().trim().min(1).max(CV_EXCERPT_MAX),
  consent: z.literal(true),
  turnstileToken: z.string().trim().max(2_048).optional(),
  website: z.string().max(200).optional(),
  mode: z.enum(['basic', 'deep']).optional(),
  locale: z.string().refine(isPublicLocale).optional(),
}).strict()

export async function interpretCv(excerpt: string, key: string, fetcher: typeof fetch = fetch) {
  const parsed = await callMiniMaxJson(key, {
    effort: 'low',
    maxTokens: 2_048,
    timeoutMs: 12_000,
    maxBodyChars: 1_024,
    system: buildCvProfileSystemPrompt(),
    userPayload: { academicExcerpt: stripCvContacts(excerpt).slice(0, CV_EXCERPT_MAX) },
  }, fetcher)
  return cvProfileSchema.parse(parsed)
}

export async function interpretCvDeep(
  excerpt: string,
  key: string,
  locale: LaunchLocale = 'en',
  fetcher: typeof fetch = fetch,
): Promise<{ profile: DeepCvProfile; insights: CvDeepInsights }> {
  const parsed = await callMiniMaxJson(key, {
    effort: 'low',
    adaptiveThinking: true,
    maxTokens: 8_192,
    timeoutMs: 42_000,
    maxBodyChars: 8_000,
    system: buildDeepCvSystemPrompt(locale),
    userPayload: { academicExcerpt: stripCvContacts(excerpt).slice(0, CV_EXCERPT_MAX) },
  }, fetcher)
  return normalizeDeepResult(parsed)
}

export async function evaluateProgramFit(
  input: {
    locale: LaunchLocale
    profile: StudentProfile
    academicExcerpt?: string
    supplementaryNotes?: string[]
    opportunity: MatchOpportunity
  },
  key: string,
  fetcher: typeof fetch = fetch,
): Promise<ProgramFitEvaluation> {
  const safeExcerpt = input.academicExcerpt ? stripCvContacts(input.academicExcerpt).slice(0, 1_000).trim() : ''
  const supplementaryStudentFacts = sanitizeSupplementaryNotes(input.supplementaryNotes)
  const parsed = await callMiniMaxJson(key, {
    effort: 'low',
    adaptiveThinking: true,
    maxTokens: 8_192,
    timeoutMs: 42_000,
    maxBodyChars: 8_000,
    system: buildProgramFitSystemPrompt(input.locale),
    userPayload: {
      studentProfile: input.profile,
      ...(safeExcerpt ? { academicExcerpt: safeExcerpt } : {}),
      ...(supplementaryStudentFacts.length ? { supplementaryStudentFacts } : {}),
      officialProgramCycle: buildOfficialCyclePayload(input.opportunity),
    },
  }, fetcher)
  return normalizeFitEvaluation(parsed)
}

export async function chatAboutProgramFit(
  input: {
    locale: LaunchLocale
    profile: StudentProfile
    academicExcerpt?: string
    supplementaryNotes?: string[]
    priorEvaluation?: Pick<ProgramFitEvaluation, 'fitVerdict' | 'headline'> & { risks?: string[] }
    history?: ProgramFitChatTurn[]
    message: string
    promptHint?: ProgramFitQuickPromptId
    opportunity: MatchOpportunity
  },
  key: string,
  fetcher: typeof fetch = fetch,
): Promise<ProgramFitChatResponse> {
  const safeExcerpt = input.academicExcerpt ? stripCvContacts(input.academicExcerpt).slice(0, 800).trim() : ''
  const supplementaryStudentFacts = sanitizeSupplementaryNotes(input.supplementaryNotes)
  const sanitizedMessage = stripCvContacts(input.message).replace(/\s+/gu, ' ').trim().slice(0, 400)
  if (!sanitizedMessage) throw new Error('cv_provider_result_invalid')
  const sanitizedHistory = (input.history ?? [])
    .slice(-6)
    .map(turn => ({
      role: turn.role,
      content: stripCvContacts(turn.content).replace(/\s+/gu, ' ').trim().slice(0, 360),
    }))
    .filter(turn => Boolean(turn.content))

  const parsed = await callMiniMaxJson(key, {
    effort: 'low',
    adaptiveThinking: true,
    maxTokens: 8_192,
    timeoutMs: 42_000,
    maxBodyChars: 6_000,
    system: buildProgramFitChatSystemPrompt(input.locale),
    userPayload: {
      studentProfile: input.profile,
      ...(safeExcerpt ? { academicExcerpt: safeExcerpt } : {}),
      ...(supplementaryStudentFacts.length ? { supplementaryStudentFacts } : {}),
      ...(input.priorEvaluation ? { priorEvaluation: input.priorEvaluation } : {}),
      ...(sanitizedHistory.length ? { conversationHistory: sanitizedHistory } : {}),
      ...(input.promptHint ? { promptHint: input.promptHint } : {}),
      followUpQuestion: sanitizedMessage,
      officialProgramCycle: buildOfficialCyclePayload(input.opportunity),
    },
  }, fetcher)
  return normalizeFitChatResponse(parsed)
}

export async function generatePlaybookDrafts(
  input: {
    locale: LaunchLocale
    draftKind: PlaybookDraftKind
    profile: StudentProfile
    academicExcerpt?: string
    supplementaryNotes?: string[]
    opportunity: MatchOpportunity
  },
  key?: string | null,
  fetcher: typeof fetch = fetch,
): Promise<PlaybookDraft> {
  const fallback = buildFallbackPlaybookDraft(input)
  const trimmedKey = key?.trim()
  if (!trimmedKey) {
    return fallback
  }

  const safeExcerpt = input.academicExcerpt ? stripCvContacts(input.academicExcerpt).slice(0, 1_000).trim() : ''
  const supplementaryStudentFacts = sanitizeSupplementaryNotes(input.supplementaryNotes)

  const parsed = await callMiniMaxJson(trimmedKey, {
    effort: 'low',
    adaptiveThinking: true,
    maxTokens: 8_192,
    timeoutMs: 42_000,
    maxBodyChars: 12_000,
    system: buildPlaybookDraftSystemPrompt(input.locale),
    userPayload: {
      draftKind: input.draftKind,
      studentProfile: input.profile,
      ...(safeExcerpt ? { academicExcerpt: safeExcerpt } : {}),
      ...(supplementaryStudentFacts.length ? { supplementaryStudentFacts } : {}),
      officialProgramCycle: buildOfficialCyclePayload(input.opportunity),
    },
  }, fetcher)

  return normalizePlaybookDraft(parsed, input.draftKind, fallback)
}
