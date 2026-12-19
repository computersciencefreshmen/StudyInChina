import type { cvEducationLevels } from '../cv-profile'
import type { PROGRAM_FIELD_KEYS } from '../data/fields'
import type { ApplicantTier } from '../student-matching'

export type DeepCvProfile = {
  education: typeof cvEducationLevels[number] | null
  field: typeof PROGRAM_FIELD_KEYS[number] | null
  inProgressLevel?: typeof cvEducationLevels[number]
  degree?: 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
  language?: 'English' | 'Chinese'
  applicantTier?: ApplicantTier
}

export type PlaybookDraftKind = 'personal_statement' | 'study_plan' | 'supervisor_email'

export type PlaybookDraftSection = {
  heading: string
  guidance: string
  draftParagraph: string
}

export type PlaybookDraft = {
  kind: PlaybookDraftKind
  title: string
  sections: PlaybookDraftSection[]
  checklistReminders: string[]
  disclaimer: string
}

export type DraftLocaleCopy = {
  titles: Record<PlaybookDraftKind, string>
  disclaimer: string
  defaultReminders: string[]
  deadlineReminder: (deadline: string) => string
  languageReminder: (reqText: string) => string
  materialsReminder: (itemsText: string) => string
  headings: Record<PlaybookDraftKind, [string, string, string]>
  guidance: Record<PlaybookDraftKind, [string, string, string]>
  paragraphs: {
    personal_statement: [
      (ctx: DraftContext) => string,
      (ctx: DraftContext) => string,
      (ctx: DraftContext) => string,
    ]
    study_plan: [
      (ctx: DraftContext) => string,
      (ctx: DraftContext) => string,
      (ctx: DraftContext) => string,
    ]
    supervisor_email: [
      (ctx: DraftContext) => string,
      (ctx: DraftContext) => string,
      (ctx: DraftContext) => string,
    ]
  }
}

export type DraftContext = {
  university: string
  program: string
  year: string
  track: string
  intake: string
  educationSummary: string
  fieldFocus: string
  excerptSnippet: string
  languageSummary: string
  notesSummary: string
  duration: string
}
