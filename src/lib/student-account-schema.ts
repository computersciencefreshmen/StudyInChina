import { z } from 'zod'
import { PROGRAM_FIELD_KEYS } from './data/fields'
import type { StudentProfile } from './student-matching'

export const STUDENT_FAVORITES_MAX = 80

export const studentPreferencesSchema = z.object({
  degree: z.enum(['', 'bachelor', 'master', 'doctorate', 'language', 'foundation', 'other']).optional(),
  language: z.enum(['', 'English', 'Chinese']).optional(),
  field: z.enum(['', ...PROGRAM_FIELD_KEYS]).optional(),
  intake: z.string().regex(/^(?:20\d\d-(?:spring|autumn))?$/).optional(),
  budget: z.string().regex(/^\d{0,9}$/).optional(),
}).strict()

export type StudentPreferences = z.infer<typeof studentPreferencesSchema>

export const studentProgramIdSchema = z.string().min(1).max(128).regex(/^[a-zA-Z0-9][a-zA-Z0-9:_-]*$/)

export const studentChecklistSchema = z.object({
  selectedIds: z.array(z.string().min(1).max(200)).max(4),
  checkedItems: z.record(z.string().min(1).max(64), z.boolean()).refine(obj => Object.keys(obj).length <= 40),
}).strict()

export const studentFactSchema = z.object({
  id: z.string().min(1).max(80),
  category: z.enum(['passport', 'scores', 'budget', 'timeline', 'other']),
  text: z.string().trim().min(1).max(160),
}).strict()

const advisorEvaluationSchema = z.object({
  fitVerdict: z.enum(['strong', 'moderate', 'stretch', 'verify']),
  headline: z.string().min(1).max(400),
  advantages: z.array(z.string().max(400)).max(10),
  risks: z.array(z.string().max(400)).max(10),
  actionPlan: z.array(z.string().max(400)).max(10),
  questionsForAdmissions: z.array(z.string().max(400)).max(10),
}).strict()

const advisorDetectedFactSchema = z.object({
  category: z.enum(['passport', 'scores', 'budget', 'timeline', 'other']),
  text: z.string().trim().min(1).max(160),
}).strict()

const advisorMessageSchema = z.object({
  id: z.string().min(1).max(80),
  role: z.enum(['user', 'assistant']),
  content: z.string().min(1).max(4_000),
  createdAt: z.number().finite(),
  groundedIn: z.array(z.enum(['eligibility', 'language', 'deadline', 'tuition', 'materials', 'profile'])).max(6).optional(),
  unconfirmedNote: z.string().max(500).nullable().optional(),
  detectedFacts: z.array(advisorDetectedFactSchema).max(6).optional(),
  suggestReevaluate: z.boolean().optional(),
  kind: z.enum(['message', 'reevaluated']).optional(),
}).strict()

export const advisorCacheEntrySchema = z.object({
  evaluation: advisorEvaluationSchema.nullable(),
  evaluationVersion: z.number().int().min(0).max(1_000_000),
  evaluatedFactsSnapshot: z.array(z.string().max(160)).max(6),
  evaluatedProfileSignature: z.string().max(400).optional(),
  messages: z.array(advisorMessageSchema).max(50),
  draft: z.string().max(400),
}).strict()

export const studentWorkspaceSchema = z.object({
  revision: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER - 1),
  favorites: z.array(studentProgramIdSchema).max(STUDENT_FAVORITES_MAX).transform(ids => [...new Set(ids)]),
  preferences: studentPreferencesSchema,
  checklist: studentChecklistSchema.optional(),
  sharedFacts: z.array(studentFactSchema).max(6).optional(),
  advisorCache: z.record(z.string().min(1).max(200), advisorCacheEntrySchema)
    .refine(obj => Object.keys(obj).length <= 20)
    .optional(),
}).strict()

export type StudentWorkspaceData = z.infer<typeof studentWorkspaceSchema>

export function confirmedStudentPreferences(profile: StudentProfile): StudentPreferences {
  const { degree, language, field, intake, budget } = profile
  return studentPreferencesSchema.parse({ degree, language, field, intake, budget })
}
