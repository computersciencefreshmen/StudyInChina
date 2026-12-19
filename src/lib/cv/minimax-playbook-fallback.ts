import type { LaunchLocale } from '@/i18n/config'
import { stripCvContacts } from '../cv-profile'
import type { MatchOpportunity, StudentProfile } from '../student-matching'
import { draftLocaleCopy } from './minimax-draft-copy'
import { sanitizeSupplementaryNotes } from './minimax-normalizers'
import type { DraftContext, PlaybookDraft, PlaybookDraftKind, PlaybookDraftSection } from './minimax-types'

function buildDraftContext(
  input: {
    profile: StudentProfile
    academicExcerpt?: string
    supplementaryNotes?: string[]
    opportunity: MatchOpportunity
  },
): DraftContext {
  const safeExcerpt = input.academicExcerpt ? stripCvContacts(input.academicExcerpt).replaceAll('[removed]', '').replace(/\s+/gu, ' ').trim() : ''
  const notes = sanitizeSupplementaryNotes(input.supplementaryNotes)
  const eduParts = [
    input.profile.education ? `completed ${input.profile.education}` : '',
    input.profile.inProgressLevel ? `in-progress ${input.profile.inProgressLevel}` : '',
    input.profile.expectedGraduation ? `expected ${input.profile.expectedGraduation}` : '',
  ].filter(Boolean)
  const focusList = [
    ...(input.profile.focusKeywords ?? []),
    ...(input.profile.field ? [input.profile.field.replace(/-/gu, ' ')] : []),
  ].filter(Boolean)
  const langParts = [
    ...(input.profile.languageScores ?? []),
    ...(input.profile.language ? [input.profile.language] : []),
  ].filter(Boolean)

  return {
    university: input.opportunity.university,
    program: input.opportunity.name,
    year: input.opportunity.year,
    track: input.opportunity.track || input.opportunity.language?.value?.join('/') || 'English/Chinese',
    intake: input.opportunity.intake?.value || input.profile.intake || input.opportunity.year,
    educationSummary: eduParts.length ? eduParts.join(', ') : 'prior academic training',
    fieldFocus: focusList.length ? focusList.slice(0, 4).join(', ') : input.opportunity.name,
    excerptSnippet: safeExcerpt ? safeExcerpt.slice(0, 140) : 'relevant coursework and academic projects',
    languageSummary: langParts.length ? langParts.join(', ') : 'official track language preparation',
    notesSummary: notes.length ? notes.slice(0, 2).join('; ') : '',
    duration: input.opportunity.duration?.value ?? '',
  }
}

export function buildFallbackPlaybookDraft(
  input: {
    locale: LaunchLocale
    draftKind: PlaybookDraftKind
    profile: StudentProfile
    academicExcerpt?: string
    supplementaryNotes?: string[]
    opportunity: MatchOpportunity
  },
): PlaybookDraft {
  const copy = draftLocaleCopy[input.locale] ?? draftLocaleCopy.en
  const ctx = buildDraftContext(input)
  const headings = copy.headings[input.draftKind]
  const guidance = copy.guidance[input.draftKind]
  const builders = copy.paragraphs[input.draftKind]

  const sections: PlaybookDraftSection[] = [0, 1, 2].map(idx => ({
    heading: headings[idx],
    guidance: guidance[idx],
    draftParagraph: builders[idx](ctx),
  }))

  const checklistReminders: string[] = []
  if (input.opportunity.deadline?.value) {
    checklistReminders.push(copy.deadlineReminder(input.opportunity.deadline.value))
  }
  if (input.opportunity.languageConditions?.value?.length) {
    checklistReminders.push(copy.languageReminder(input.opportunity.languageConditions.value.slice(0, 2).join('; ')))
  }
  if (input.opportunity.materials?.value?.length) {
    checklistReminders.push(copy.materialsReminder(input.opportunity.materials.value.slice(0, 4).join(', ')))
  }
  for (const item of copy.defaultReminders) {
    if (checklistReminders.length < 5) checklistReminders.push(item)
  }

  return {
    kind: input.draftKind,
    title: `${copy.titles[input.draftKind]} — ${input.opportunity.university}`,
    sections,
    checklistReminders,
    disclaimer: copy.disclaimer,
  }
}
