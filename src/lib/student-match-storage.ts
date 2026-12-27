import type {
  ProgramCycleAdvisorState,
  ProgramFitChatMessage,
  ProgramFitEvaluation,
  ProgramFitFactCategory,
  ProgramFitGroundSource,
  ProgramFitSupplementaryFact,
} from './cv-insights-types'
import type { StudentProfile } from './student-matching'

export const MATCH_STORAGE_KEY = 'studycn:match:state:v1'
export const MAX_CHECKLIST_SELECTED = 4
export const MAX_CHECKED_ITEMS = 40
export const MAX_SHARED_FACTS = 6
export const MAX_ADVISOR_CACHE_ENTRIES = 20

const FACT_CATEGORIES = new Set<ProgramFitFactCategory>(['passport', 'scores', 'budget', 'timeline', 'other'])
const FIT_VERDICTS = new Set<ProgramFitEvaluation['fitVerdict']>(['strong', 'moderate', 'stretch', 'verify'])
const GROUND_SOURCES = new Set<ProgramFitGroundSource>(['eligibility', 'language', 'deadline', 'tuition', 'materials', 'profile'])

export type PersistedChecklistState = {
  selectedIds: string[]
  checkedItems: Record<string, boolean>
}

// Selections survive filter changes. A shared task applies only to the set of
// cycles it was checked against, not to a new combination of universities.
export function toggleChecklistCycle(prev: PersistedChecklistState, id: string): PersistedChecklistState {
  if (prev.selectedIds.includes(id)) {
    return { selectedIds: prev.selectedIds.filter(value => value !== id), checkedItems: {} }
  }
  if (prev.selectedIds.length >= MAX_CHECKLIST_SELECTED) return prev
  return { selectedIds: [...prev.selectedIds, id], checkedItems: {} }
}

export type PersistedMatchWorkspaceState = {
  checklist: PersistedChecklistState
  sharedFacts: ProgramFitSupplementaryFact[]
  advisorCache: Record<string, ProgramCycleAdvisorState>
}

export function emptyPersistedMatchState(): PersistedMatchWorkspaceState {
  return {
    checklist: { selectedIds: [], checkedItems: {} },
    sharedFacts: [],
    advisorCache: {},
  }
}

export function computeAdvisorProfileSignature(profile: Partial<StudentProfile> | null | undefined): string {
  if (!profile) return ''
  const scores = Array.isArray(profile.languageScores)
    ? [...new Set(profile.languageScores.map(item => (typeof item === 'string' ? item.trim() : '')).filter(Boolean))].sort()
    : []
  return JSON.stringify([
    typeof profile.education === 'string' ? profile.education.trim() : '',
    typeof profile.inProgressLevel === 'string' ? profile.inProgressLevel.trim() : '',
    typeof profile.expectedGraduation === 'string' ? profile.expectedGraduation.trim() : '',
    scores,
  ])
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function sanitizeStringArray(value: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(value)) return []
  const out: string[] = []
  for (const item of value) {
    if (typeof item !== 'string') continue
    const clean = item.trim().slice(0, maxLen)
    if (clean) out.push(clean)
    if (out.length >= maxItems) break
  }
  return out
}

function sanitizeEvaluation(value: unknown): ProgramFitEvaluation | null {
  if (!isPlainRecord(value)) return null
  if (typeof value.fitVerdict !== 'string' || !FIT_VERDICTS.has(value.fitVerdict as ProgramFitEvaluation['fitVerdict'])) return null
  if (typeof value.headline !== 'string' || !value.headline.trim()) return null
  return {
    fitVerdict: value.fitVerdict as ProgramFitEvaluation['fitVerdict'],
    headline: value.headline.trim().slice(0, 400),
    advantages: sanitizeStringArray(value.advantages, 10, 400),
    risks: sanitizeStringArray(value.risks, 10, 400),
    actionPlan: sanitizeStringArray(value.actionPlan, 10, 400),
    questionsForAdmissions: sanitizeStringArray(value.questionsForAdmissions, 10, 400),
  }
}

function sanitizeMessages(value: unknown): ProgramFitChatMessage[] {
  if (!Array.isArray(value)) return []
  const out: ProgramFitChatMessage[] = []
  for (const item of value) {
    if (!isPlainRecord(item)) continue
    if (item.role !== 'user' && item.role !== 'assistant') continue
    if (typeof item.id !== 'string' || !item.id.trim()) continue
    if (typeof item.content !== 'string' || !item.content.trim()) continue
    const createdAt = typeof item.createdAt === 'number' && Number.isFinite(item.createdAt) ? item.createdAt : 0
    const msg: ProgramFitChatMessage = {
      id: item.id.trim().slice(0, 80),
      role: item.role,
      content: item.content.slice(0, 4_000),
      createdAt,
    }
    if (Array.isArray(item.groundedIn)) {
      msg.groundedIn = [...new Set(item.groundedIn.filter(
        (src): src is ProgramFitGroundSource => typeof src === 'string' && GROUND_SOURCES.has(src as ProgramFitGroundSource),
      ))].slice(0, 6)
    }
    if (typeof item.unconfirmedNote === 'string' || item.unconfirmedNote === null) {
      msg.unconfirmedNote = item.unconfirmedNote === null ? null : item.unconfirmedNote.slice(0, 500)
    }
    if (Array.isArray(item.detectedFacts)) {
      const detected = item.detectedFacts
        .filter((fact): fact is { category: ProgramFitFactCategory; text: string } =>
          isPlainRecord(fact)
          && typeof fact.category === 'string'
          && FACT_CATEGORIES.has(fact.category as ProgramFitFactCategory)
          && typeof fact.text === 'string'
          && Boolean(fact.text.trim()),
        )
        .slice(0, 6)
        .map(fact => ({ category: fact.category, text: fact.text.trim().slice(0, 160) }))
      if (detected.length) msg.detectedFacts = detected
    }
    if (typeof item.suggestReevaluate === 'boolean') msg.suggestReevaluate = item.suggestReevaluate
    if (item.kind === 'message' || item.kind === 'reevaluated') msg.kind = item.kind
    out.push(msg)
  }
  return out.slice(-50)
}

function sanitizeAdvisorState(value: unknown): ProgramCycleAdvisorState | null {
  if (!isPlainRecord(value)) return null
  const evaluation = value.evaluation === null || value.evaluation === undefined ? null : sanitizeEvaluation(value.evaluation)
  if (value.evaluation !== null && value.evaluation !== undefined && !evaluation) return null
  const evaluationVersion = typeof value.evaluationVersion === 'number' && Number.isInteger(value.evaluationVersion) && value.evaluationVersion >= 0
    ? Math.min(value.evaluationVersion, 1_000_000)
    : (evaluation ? 1 : 0)
  const evaluatedFactsSnapshot = sanitizeStringArray(value.evaluatedFactsSnapshot, MAX_SHARED_FACTS, 160)
  const messages = sanitizeMessages(value.messages)
  const draft = typeof value.draft === 'string' ? value.draft.slice(0, 400) : ''
  const evaluatedProfileSignature = typeof value.evaluatedProfileSignature === 'string'
    ? value.evaluatedProfileSignature.slice(0, 400)
    : undefined

  return {
    evaluation,
    evaluationVersion,
    evaluatedFactsSnapshot,
    ...(evaluatedProfileSignature !== undefined ? { evaluatedProfileSignature } : {}),
    messages,
    draft,
  }
}

export function sanitizePersistedMatchState(raw: unknown): PersistedMatchWorkspaceState {
  const empty = emptyPersistedMatchState()
  if (!isPlainRecord(raw)) return empty

  const rawChecklist = isPlainRecord(raw.checklist) ? raw.checklist : {}
  const selectedSet = new Set<string>()
  if (Array.isArray(rawChecklist.selectedIds)) {
    for (const id of rawChecklist.selectedIds) {
      if (typeof id !== 'string') continue
      const clean = id.trim()
      if (clean && clean.length <= 200 && !selectedSet.has(clean)) {
        selectedSet.add(clean)
        if (selectedSet.size >= MAX_CHECKLIST_SELECTED) break
      }
    }
  }

  const checkedItems: Record<string, boolean> = {}
  if (isPlainRecord(rawChecklist.checkedItems)) {
    for (const [key, val] of Object.entries(rawChecklist.checkedItems)) {
      if (typeof val !== 'boolean') continue
      const cleanKey = key.trim()
      if (cleanKey.startsWith('check-source:')) {
        if (!selectedSet.has(cleanKey.slice('check-source:'.length))) continue
      } else if (!cleanKey || cleanKey.length > 64) continue
      checkedItems[cleanKey] = val
      if (Object.keys(checkedItems).length >= MAX_CHECKED_ITEMS) break
    }
  }

  const sharedFacts: ProgramFitSupplementaryFact[] = []
  const seenFactText = new Set<string>()
  if (Array.isArray(raw.sharedFacts)) {
    for (const item of raw.sharedFacts) {
      if (!isPlainRecord(item)) continue
      if (typeof item.category !== 'string' || !FACT_CATEGORIES.has(item.category as ProgramFitFactCategory)) continue
      if (typeof item.text !== 'string') continue
      const cleanText = item.text.trim().slice(0, 160)
      if (!cleanText || seenFactText.has(cleanText.toLowerCase())) continue
      seenFactText.add(cleanText.toLowerCase())
      const cleanId = typeof item.id === 'string' && item.id.trim()
        ? item.id.trim().slice(0, 80)
        : `fact-${sharedFacts.length + 1}`
      sharedFacts.push({
        id: cleanId,
        category: item.category as ProgramFitFactCategory,
        text: cleanText,
      })
      if (sharedFacts.length >= MAX_SHARED_FACTS) break
    }
  }

  const advisorEntries: Array<[string, ProgramCycleAdvisorState]> = []
  if (isPlainRecord(raw.advisorCache)) {
    for (const [cycleId, entry] of Object.entries(raw.advisorCache)) {
      const cleanId = cycleId.trim()
      if (!cleanId || cleanId.length > 200) continue
      const sanitized = sanitizeAdvisorState(entry)
      if (sanitized) advisorEntries.push([cleanId, sanitized])
    }
  }
  const prunedEntries = advisorEntries.slice(-MAX_ADVISOR_CACHE_ENTRIES)
  const advisorCache = Object.fromEntries(prunedEntries)

  return {
    checklist: {
      selectedIds: [...selectedSet],
      checkedItems,
    },
    sharedFacts,
    advisorCache,
  }
}

export function readMatchStorage(): PersistedMatchWorkspaceState {
  if (typeof window === 'undefined') return emptyPersistedMatchState()
  try {
    const raw = window.localStorage.getItem(MATCH_STORAGE_KEY)
    if (!raw) return emptyPersistedMatchState()
    return sanitizePersistedMatchState(JSON.parse(raw))
  } catch {
    return emptyPersistedMatchState()
  }
}

function isQuotaError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false
  const err = error as { name?: string; code?: number }
  return err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED' || err.code === 22 || err.code === 1014
}

export function writeMatchStorage(state: Partial<PersistedMatchWorkspaceState>): PersistedMatchWorkspaceState {
  const sanitized = sanitizePersistedMatchState(state)
  if (typeof window === 'undefined') return sanitized

  const entries = Object.entries(sanitized.advisorCache)
  let current: PersistedMatchWorkspaceState = sanitized

  for (let start = 0; start <= entries.length; start++) {
    current = start === 0
      ? sanitized
      : {
          ...sanitized,
          advisorCache: Object.fromEntries(entries.slice(start)),
        }
    try {
      window.localStorage.setItem(MATCH_STORAGE_KEY, JSON.stringify(current))
      return current
    } catch (error) {
      if (!isQuotaError(error) || start === entries.length) {
        return current
      }
    }
  }

  return current
}
