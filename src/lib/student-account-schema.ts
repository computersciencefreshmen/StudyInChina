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

export const studentWorkspaceSchema = z.object({
  revision: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER - 1),
  favorites: z.array(studentProgramIdSchema).max(STUDENT_FAVORITES_MAX).transform(ids => [...new Set(ids)]),
  preferences: studentPreferencesSchema,
}).strict()

export type StudentWorkspaceData = z.infer<typeof studentWorkspaceSchema>

export function confirmedStudentPreferences(profile: StudentProfile): StudentPreferences {
  const { degree, language, field, intake, budget } = profile
  return studentPreferencesSchema.parse({ degree, language, field, intake, budget })
}
