import { createElement } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApplicationChecklistSheet } from '@/components/features/ApplicationChecklistSheet'
import { ProgramFitAdvisor } from '@/components/features/ProgramFitAdvisor'
import { StudentWorkspace } from '@/components/features/StudentWorkspace'
import { launchLocales } from '@/i18n/config'
import { matchResultsCopy } from '@/i18n/match-results'
import type { ProgramCycleAdvisorState, ProgramFitSupplementaryFact } from '@/lib/cv-insights-types'
import { studentWorkspaceSchema } from '@/lib/student-account-schema'
import {
  computeAdvisorProfileSignature,
  MATCH_STORAGE_KEY,
  readMatchStorage,
  writeMatchStorage,
} from '@/lib/student-match-storage'
import type { MatchOpportunity } from '@/lib/student-matching'

function makeAdvisorEntry(index: number): ProgramCycleAdvisorState {
  return {
    evaluation: {
      fitVerdict: 'strong',
      headline: `Strong fit for cycle ${index}`,
      advantages: ['Matches bachelor requirement'],
      risks: [],
      actionPlan: ['Prepare transcripts'],
      questionsForAdmissions: [],
    },
    evaluationVersion: 1,
    evaluatedFactsSnapshot: ['GPA 3.8'],
    evaluatedProfileSignature: computeAdvisorProfileSignature({ education: 'bachelor' }),
    messages: [
      {
        id: `msg-${index}`,
        role: 'user',
        content: `Question ${index}`,
        createdAt: 1_700_000_000_000 + index,
      },
    ],
    draft: '',
  }
}

const sampleOpportunity: MatchOpportunity = {
  id: 'prog-1',
  slug: 'prog-1',
  cycleId: 'cycle-1',
  name: 'Computer Science',
  university: 'Test University',
  year: '2027',
  track: 'English',
  round: 'round-1',
  education: { value: ['Bachelor degree required'], url: 'https://example.edu.cn/prog-1' },
  language: { value: ['English'], url: 'https://example.edu.cn/prog-1' },
  budget: { value: 30000, url: 'https://example.edu.cn/prog-1' },
  intake: { value: '2027-autumn', url: 'https://example.edu.cn/prog-1' },
  languageConditions: { value: ['IELTS 6.5'], url: 'https://example.edu.cn/prog-1' },
  materials: {
    value: ['Valid passport bio page', 'Bachelor diploma and transcripts'],
    url: 'https://example.edu.cn/prog-1',
  },
  officialUrl: 'https://example.edu.cn/prog-1',
  applicationState: 'open',
  verifiedAt: '2026-12-05',
}

describe('student-match-storage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('roundtrips checklist, sharedFacts, and advisorCache under studycn:match:state:v1', () => {
    const entry = makeAdvisorEntry(1)
    const state = {
      checklist: {
        selectedIds: ['cycle-1', 'cycle-2'],
        checkedItems: { passport: true, diploma_transcript: false },
      },
      sharedFacts: [
        { id: 'fact-1', category: 'scores' as const, text: 'GPA 3.8/4.0' },
      ],
      advisorCache: {
        'cycle-1': entry,
      },
    }

    const written = writeMatchStorage(state)
    expect(written).toEqual(state)
    expect(window.localStorage.getItem(MATCH_STORAGE_KEY)).toBeTruthy()
    expect(readMatchStorage()).toEqual(state)
  })

  it('enforces max bounds and LRU prunes advisorCache to 20 entries', () => {
    const advisorCache: Record<string, ProgramCycleAdvisorState> = {}
    for (let i = 1; i <= 24; i++) {
      advisorCache[`cycle-${i}`] = makeAdvisorEntry(i)
    }
    const checkedItems: Record<string, boolean> = {}
    for (let i = 1; i <= 45; i++) {
      checkedItems[`item-${i}`] = i % 2 === 0
    }
    const sharedFacts: ProgramFitSupplementaryFact[] = Array.from({ length: 8 }, (_, idx) => ({
      id: `f-${idx}`,
      category: 'other',
      text: `Shared note ${idx + 1}`,
    }))

    const saved = writeMatchStorage({
      checklist: {
        selectedIds: ['c1', 'c2', 'c2', 'c3', 'c4', 'c5'],
        checkedItems,
      },
      sharedFacts,
      advisorCache,
    })

    expect(saved.checklist.selectedIds).toEqual(['c1', 'c2', 'c3', 'c4'])
    expect(Object.keys(saved.checklist.checkedItems)).toHaveLength(40)
    expect(saved.sharedFacts).toHaveLength(6)
    const cachedKeys = Object.keys(saved.advisorCache)
    expect(cachedKeys).toHaveLength(20)
    expect(cachedKeys[0]).toBe('cycle-5')
    expect(cachedKeys[19]).toBe('cycle-24')
  })

  it('handles malformed JSON safely and recovers from QuotaExceededError by pruning advisorCache', () => {
    window.localStorage.setItem(MATCH_STORAGE_KEY, '{not-valid-json')
    expect(readMatchStorage()).toEqual({
      checklist: { selectedIds: [], checkedItems: {} },
      sharedFacts: [],
      advisorCache: {},
    })

    const advisorCache: Record<string, ProgramCycleAdvisorState> = {}
    for (let i = 1; i <= 6; i++) {
      advisorCache[`cycle-${i}`] = makeAdvisorEntry(i)
    }

    const realSetItem = Storage.prototype.setItem
    let attempts = 0
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (this: Storage, key: string, value: string) {
      attempts++
      if (attempts <= 3) {
        throw new DOMException('Quota exceeded', 'QuotaExceededError')
      }
      return realSetItem.call(this, key, value)
    })

    const saved = writeMatchStorage({
      checklist: { selectedIds: ['cycle-6'], checkedItems: { passport: true } },
      sharedFacts: [{ id: 'f1', category: 'budget', text: '120k CNY budget' }],
      advisorCache,
    })

    expect(attempts).toBe(4)
    expect(Object.keys(saved.advisorCache)).toEqual(['cycle-4', 'cycle-5', 'cycle-6'])
    expect(readMatchStorage().checklist.selectedIds).toEqual(['cycle-6'])
  })

  it('computes advisor profile signature independent of minor filter tweaks', () => {
    const base = computeAdvisorProfileSignature({
      education: 'bachelor',
      inProgressLevel: 'master',
      expectedGraduation: '2027-06',
      languageScores: ['IELTS 7.0', 'HSK 5 (210)'],
      budget: '50000',
      intake: '2027-autumn',
      degree: 'doctorate',
      field: 'computing-data',
      language: 'English',
    })
    const tweaked = computeAdvisorProfileSignature({
      education: 'bachelor',
      inProgressLevel: 'master',
      expectedGraduation: '2027-06',
      languageScores: ['HSK 5 (210)', 'IELTS 7.0'],
      budget: '120000',
      intake: '2028-spring',
      degree: 'master',
      field: 'business-economics',
      language: 'Chinese',
    })
    const academicChanged = computeAdvisorProfileSignature({
      education: 'master',
      inProgressLevel: 'master',
      expectedGraduation: '2027-06',
      languageScores: ['IELTS 7.0', 'HSK 5 (210)'],
    })

    expect(base).toBe(tweaked)
    expect(base).not.toBe(academicChanged)
  })
})

describe('studentWorkspaceSchema', () => {
  const basePayload = {
    revision: 0,
    favorites: ['program-open-day'],
    preferences: { degree: 'master', language: 'English', budget: '20000', intake: '2027-autumn' },
  }

  it('preserves backward compatibility and strict rejection of unknown keys', () => {
    expect(studentWorkspaceSchema.parse(basePayload)).toEqual(basePayload)
    expect(studentWorkspaceSchema.safeParse({ ...basePayload, cv: 'SYNTHETIC-CV-MARKER' }).success).toBe(false)
    expect(studentWorkspaceSchema.safeParse({ ...basePayload, extra: true }).success).toBe(false)
  })

  it('accepts optional checklist, sharedFacts, and advisorCache within bounds', () => {
    const withState = {
      ...basePayload,
      checklist: { selectedIds: ['cycle-1'], checkedItems: { passport: true } },
      sharedFacts: [{ id: 'fact-1', category: 'passport', text: 'Non-Chinese passport holder' }],
      advisorCache: { 'cycle-1': makeAdvisorEntry(1) },
    }
    expect(studentWorkspaceSchema.safeParse(withState).success).toBe(true)

    const tooManySelected = {
      ...withState,
      checklist: { selectedIds: ['c1', 'c2', 'c3', 'c4', 'c5'], checkedItems: {} },
    }
    expect(studentWorkspaceSchema.safeParse(tooManySelected).success).toBe(false)

    const tooManyCacheEntries: Record<string, ProgramCycleAdvisorState> = {}
    for (let i = 1; i <= 21; i++) tooManyCacheEntries[`cycle-${i}`] = makeAdvisorEntry(i)
    expect(studentWorkspaceSchema.safeParse({ ...withState, advisorCache: tooManyCacheEntries }).success).toBe(false)
  })
})

describe('ProgramFitAdvisor and ApplicationChecklistSheet', () => {
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
      this.setAttribute('open', '')
    })
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.removeAttribute('open')
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders advisor-add-fact-form, strips PII, and submits without forcing evaluate API call', () => {
    const onAddFacts = vi.fn()
    const onRunEvaluate = vi.fn()

    render(
      createElement(ProgramFitAdvisor, {
        locale: 'en',
        cycleId: 'cycle-1',
        sharedFacts: [],
        evaluating: false,
        chatting: false,
        onRunEvaluate,
        onCancelEvaluate: vi.fn(),
        onSendMessage: vi.fn(),
        onDraftChange: vi.fn(),
        onAddFacts,
        onRemoveFact: vi.fn(),
      }),
    )

    expect(screen.getByTestId('advisor-facts')).toBeInTheDocument()
    const form = screen.getByTestId('advisor-add-fact-form')
    const select = form.querySelector('select') as HTMLSelectElement
    const input = form.querySelector('input') as HTMLInputElement
    const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement

    expect(submitBtn).toBeDisabled()

    fireEvent.change(select, { target: { value: 'scores' } })
    fireEvent.change(input, { target: { value: 'GPA 3.85 email me@example.com phone +86 138 0013 8000' } })
    expect(submitBtn).not.toBeDisabled()

    fireEvent.submit(form)

    expect(onAddFacts).toHaveBeenCalledTimes(1)
    expect(onAddFacts).toHaveBeenCalledWith([
      {
        category: 'scores',
        text: 'GPA 3.85 email [removed] phone [removed]',
      },
    ])
    expect(onRunEvaluate).not.toHaveBeenCalled()
    expect(input.value).toBe('')
  })

  it('disables manual note submission when 6 sharedFacts already exist', () => {
    const sixFacts: ProgramFitSupplementaryFact[] = Array.from({ length: 6 }, (_, i) => ({
      id: `f-${i}`,
      category: 'other',
      text: `Note ${i + 1}`,
    }))
    const onAddFacts = vi.fn()

    render(
      createElement(ProgramFitAdvisor, {
        locale: 'en',
        cycleId: 'cycle-1',
        sharedFacts: sixFacts,
        evaluating: false,
        chatting: false,
        onRunEvaluate: vi.fn(),
        onCancelEvaluate: vi.fn(),
        onSendMessage: vi.fn(),
        onDraftChange: vi.fn(),
        onAddFacts,
        onRemoveFact: vi.fn(),
      }),
    )

    const form = screen.getByTestId('advisor-add-fact-form')
    const input = form.querySelector('input') as HTMLInputElement
    const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement
    expect(input).toBeDisabled()
    expect(submitBtn).toBeDisabled()
    fireEvent.submit(form)
    expect(onAddFacts).not.toHaveBeenCalled()
  })

  it('supports controlled checkedItems and onToggleItem in ApplicationChecklistSheet', () => {
    const onToggleItem = vi.fn()

    render(
      createElement(ApplicationChecklistSheet, {
        locale: 'en',
        selectedCycles: [sampleOpportunity],
        evaluatedOn: '2026-12-05',
        checkedItems: { passport: true, diploma_transcript: false },
        onToggleItem,
        onClose: vi.fn(),
      }),
    )

    const checkboxes = screen.getAllByRole('checkbox') as HTMLInputElement[]
    expect(checkboxes).toHaveLength(2)
    expect(checkboxes[0].checked).toBe(true)
    expect(checkboxes[1].checked).toBe(false)

    fireEvent.click(checkboxes[1])
    expect(onToggleItem).toHaveBeenCalledWith('diploma_transcript')
  })

  it('falls back to internal checked state when ApplicationChecklistSheet props are omitted', () => {
    render(
      createElement(ApplicationChecklistSheet, {
        locale: 'en',
        selectedCycles: [sampleOpportunity],
        evaluatedOn: '2026-12-05',
        onClose: vi.fn(),
      }),
    )

    const checkboxes = screen.getAllByRole('checkbox') as HTMLInputElement[]
    expect(checkboxes[0].checked).toBe(false)
    fireEvent.click(checkboxes[0])
    expect(checkboxes[0].checked).toBe(true)
  })

  it('persists matchState on StudentWorkspace save, omits on clear, and invokes onRestoreWorkspace', async () => {
    const remoteWorkspace = {
      revision: 2,
      favorites: ['prog-1'],
      preferences: { degree: 'master' as const },
      checklist: { selectedIds: ['cycle-1'], checkedItems: { passport: true } },
      sharedFacts: [{ id: 'f-1', category: 'scores' as const, text: 'GPA 3.9' }],
      advisorCache: { 'cycle-1': makeAdvisorEntry(1) },
    }
    const fetchMock = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ available: true, siteKey: 'test-key', workspace: { revision: 0, favorites: [], preferences: {} } }))
      .mockResolvedValueOnce(Response.json({ workspace: { ...remoteWorkspace, revision: 1 } }))
      .mockResolvedValueOnce(Response.json({ available: true, siteKey: 'test-key', workspace: remoteWorkspace }))
      .mockResolvedValueOnce(Response.json({ workspace: { revision: 3, favorites: [], preferences: {} } }))

    vi.stubGlobal('fetch', fetchMock)

    const onRestore = vi.fn()
    const onRestoreWorkspace = vi.fn()

    const { container } = render(
      createElement(StudentWorkspace, {
        locale: 'en',
        enabled: true,
        confirmed: { education: 'bachelor', language: 'English', budget: '30000', intake: '2027-autumn', degree: 'master' },
        onRestore,
        matchState: {
          checklist: remoteWorkspace.checklist,
          sharedFacts: remoteWorkspace.sharedFacts,
          advisorCache: remoteWorkspace.advisorCache,
        },
        onRestoreWorkspace,
      }),
    )

    const details = container.querySelector('details')!
    details.open = true
    fireEvent(details, new Event('toggle'))

    const saveBtn = await screen.findByRole('button', { name: /save/i })
    fireEvent.click(saveBtn)

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))
    const putInit = fetchMock.mock.calls[1][1]
    const putBody = JSON.parse(String(putInit?.body))
    expect(putBody.checklist).toEqual(remoteWorkspace.checklist)
    expect(putBody.sharedFacts).toEqual(remoteWorkspace.sharedFacts)
    expect(putBody.advisorCache['cycle-1'].evaluation.headline).toBe('Strong fit for cycle 1')

    const restoreBtn = screen.getByRole('button', { name: /restore/i })
    fireEvent.click(restoreBtn)

    await waitFor(() => expect(onRestoreWorkspace).toHaveBeenCalledTimes(1))
    expect(onRestore).toHaveBeenCalledWith(remoteWorkspace.preferences)
    expect(onRestoreWorkspace).toHaveBeenCalledWith({
      checklist: remoteWorkspace.checklist,
      sharedFacts: remoteWorkspace.sharedFacts,
      advisorCache: remoteWorkspace.advisorCache,
    })

    const clearBtn = screen.getByRole('button', { name: /clear/i })
    fireEvent.click(clearBtn)
    const confirmBtn = screen.getByRole('button', { name: /confirm/i })
    fireEvent.click(confirmBtn)

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(4))
    const clearInit = fetchMock.mock.calls[3][1]
    const clearBody = JSON.parse(String(clearInit?.body))
    expect(clearBody).toEqual({ revision: 2, favorites: [], preferences: {} })
  })
})

describe('match-results i18n across all 6 locales', () => {
  it('provides all required Sprint 1 strings and zero MiniMax/M4 references', () => {
    const sampleCounts = { activeCycles: 120, activePrograms: 95, activeUniversities: 32, fullCatalogTotal: 23322 }

    for (const locale of launchLocales) {
      const copy = matchResultsCopy(locale)
      expect(copy.poolBannerTitle.trim()).not.toBe('')
      expect(copy.poolBannerBody(sampleCounts)).toContain('120')
      expect(copy.poolBannerBody(sampleCounts)).toMatch(/23[.,\s\u00a0]?322/)
      expect(copy.poolBannerCatalogCta.trim()).not.toBe('')
      expect(copy.evaluateWithAtlasAi.trim()).not.toBe('')
      expect(copy.evaluateWithAtlasAi.length).toBeLessThan(36)
      expect(copy.bestRankTag(11, 'the')).toBe('THE #11')
      expect(copy.bestRankTag(18, 'arwu')).toBe('ARWU #18')
      expect(copy.bestRankTag(37, 'usnews')).toBe('U.S. News #37')
      expect(copy.bestRankTag(25)).toContain('#25')
      expect(copy.addNoteHeading.trim()).not.toBe('')
      expect(copy.addNotePlaceholder.trim()).not.toBe('')
      expect(copy.addNoteButton.trim()).not.toBe('')
      expect(copy.addNoteLimitReached.trim()).not.toBe('')
      for (const cat of ['other', 'passport', 'scores', 'budget', 'timeline'] as const) {
        expect(copy.noteCategories[cat].trim()).not.toBe('')
      }

      const renderedStrings = [
        copy.poolBannerTitle,
        copy.poolBannerBody(sampleCounts),
        copy.poolBannerCatalogCta,
        copy.evaluateWithAtlasAi,
        copy.bestRankTag(11, 'the'),
        copy.bestRankTag(15),
        copy.addNoteHeading,
        copy.addNotePlaceholder,
        copy.addNoteButton,
        copy.addNoteLimitReached,
        ...Object.values(copy.noteCategories),
        ...Object.values(copy).filter((v): v is string => typeof v === 'string'),
        ...Object.values(copy.m4Verdicts),
        ...Object.values(copy.m4ChatSources),
        ...Object.values(copy.sortModes),
        copy.m4QuickPrompts.passport.label,
        copy.m4QuickPrompts.passport.template,
        copy.m4QuickPrompts.scores.label,
        copy.m4QuickPrompts.scores.template,
        copy.m4QuickPrompts.budget.label,
        copy.m4QuickPrompts.budget.template,
        copy.m4QuickPrompts.deadline.label,
        copy.m4QuickPrompts.deadline.question,
      ]

      for (const text of renderedStrings) {
        expect(text).not.toMatch(/minimax|\bm4\b/iu)
      }
    }
  })
})
