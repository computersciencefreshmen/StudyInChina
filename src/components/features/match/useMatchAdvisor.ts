import { useEffect, useRef, useState } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { matchResultsCopy } from '@/i18n/match-results'
import type {
  ProgramCycleAdvisorState,
  ProgramFitChatMessage,
  ProgramFitChatResponse,
  ProgramFitEvaluation,
  ProgramFitFactCategory,
  ProgramFitQuickPromptId,
  ProgramFitSupplementaryFact,
} from '@/lib/cv-insights-types'
import { computeAdvisorProfileSignature } from '@/lib/student-match-storage'
import type { StudentProfile } from '@/lib/student-matching'
import type { PaywallReasonCode, ProgramFitErrorCode } from '../ProgramFitAdvisor'
import {
  emptyAdvisorState,
  parseProgramFitErrorCode,
  type CycleLoadingState,
  type PendingQuotaAction,
} from './match-results-utils'

type AdvisorCache = Record<string, ProgramCycleAdvisorState>

export function useMatchAdvisor({ locale, confirmed, consentedExcerpt, sharedFacts, onAddFacts, persistedAdvisorCache, onAdvisorCacheChange }: {
  locale: LaunchLocale
  confirmed: StudentProfile | null
  consentedExcerpt?: string
  sharedFacts: ProgramFitSupplementaryFact[]
  onAddFacts: (facts: Array<{ category: ProgramFitFactCategory; text: string }>) => ProgramFitSupplementaryFact[]
  persistedAdvisorCache?: AdvisorCache
  onAdvisorCacheChange?: (updater: (prev: AdvisorCache) => AdvisorCache) => void
}) {
  const r = matchResultsCopy(locale)
  const [internalAdvisorCache, setInternalAdvisorCache] = useState<Record<string, ProgramCycleAdvisorState>>({})
  const [loadingMap, setLoadingMap] = useState<Record<string, CycleLoadingState>>({})
  const [otpModalOpen, setOtpModalOpen] = useState(false)
  const [paywallState, setPaywallState] = useState<{ open: boolean; reason?: PaywallReasonCode }>({ open: false })
  const pendingActionRef = useRef<PendingQuotaAction | null>(null)
  const evalControllers = useRef<Map<string, AbortController>>(new Map())
  const chatControllers = useRef<Map<string, AbortController>>(new Map())
  const confirmedKey = confirmed ? JSON.stringify(confirmed) : ''
  const advisorKey = (cycleId: string) => cycleId
  const advisorCache = persistedAdvisorCache ?? internalAdvisorCache

  function handleQuotaBlocked(errCode: ProgramFitErrorCode, pending: PendingQuotaAction) {
    pendingActionRef.current = pending
    if (errCode === 'otp_required') {
      setOtpModalOpen(true)
      return
    }
    if (
      errCode === 'upgrade_required'
      || errCode === 'playbook_slots_full'
      || errCode === 'season_eval_cap_reached'
      || errCode === 'clawback_suspended'
    ) {
      setPaywallState({ open: true, reason: errCode })
    }
  }

  useEffect(() => {
    const evals = evalControllers.current
    const chats = chatControllers.current
    return () => {
      evals.forEach(controller => controller.abort())
      chats.forEach(controller => controller.abort())
    }
  }, [confirmedKey])

  function updateLoading(cycleId: string, patch: Partial<CycleLoadingState>, key = advisorKey(cycleId)) {
    setLoadingMap(prev => ({
      ...prev,
      [key]: { ...(prev[key] ?? { evaluating: false, chatting: false }), ...patch },
    }))
  }

  function updateAdvisor(cycleId: string, updater: (prev: ProgramCycleAdvisorState) => ProgramCycleAdvisorState, key = advisorKey(cycleId)) {
    if (onAdvisorCacheChange) {
      onAdvisorCacheChange(prev => ({
        ...prev,
        [key]: updater(prev[key] ?? emptyAdvisorState()),
      }))
      return
    }
    setInternalAdvisorCache(prev => ({
      ...prev,
      [key]: updater(prev[key] ?? emptyAdvisorState()),
    }))
  }

  function cancelEvaluate(cycleId: string) {
    const key = advisorKey(cycleId)
    evalControllers.current.get(key)?.abort()
    evalControllers.current.delete(key)
    updateLoading(cycleId, { evaluating: false }, key)
  }

  async function runEvaluate(cycleId: string, factsOverride?: ProgramFitSupplementaryFact[]) {
    if (!confirmed) return
    const key = advisorKey(cycleId)
    evalControllers.current.get(key)?.abort()
    const controller = new AbortController()
    evalControllers.current.set(key, controller)
    updateLoading(cycleId, { evaluating: true, evalError: undefined }, key)

    const activeFacts = factsOverride ?? sharedFacts
    const supplementaryNotes = activeFacts.map(fact => fact.text).slice(0, 6)
    const profileSignature = computeAdvisorProfileSignature(confirmed)
    try {
      const response = await fetch('/api/cv-program-fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          action: 'evaluate',
          locale,
          cycleId,
          consent: true,
          profile: confirmed,
          ...(consentedExcerpt ? { excerpt: consentedExcerpt.slice(0, 1_400) } : {}),
          ...(supplementaryNotes.length ? { supplementaryNotes } : {}),
        }),
      })
      if (!response.ok) {
        if (!controller.signal.aborted) {
          const errorBody = await response.json().catch(() => ({})) as { code?: unknown; error?: unknown }
          const errCode = parseProgramFitErrorCode(response.status, errorBody.code ?? errorBody.error)
          updateLoading(cycleId, { evalError: errCode }, key)
          if (response.status === 402) {
            handleQuotaBlocked(errCode, { kind: 'evaluate', cycleId })
          }
        }
        return
      }
      const data = await response.json() as { evaluation: ProgramFitEvaluation }
      if (!controller.signal.aborted) {
        updateAdvisor(cycleId, cur => {
          const hadPrior = Boolean(cur.evaluation)
          const milestone: ProgramFitChatMessage[] = hadPrior
            ? [{ id: `reeval-${Date.now()}`, role: 'assistant', content: r.m4FitReevaluatedNote, createdAt: Date.now(), kind: 'reevaluated' }]
            : []
          return {
            ...cur,
            evaluation: data.evaluation,
            evaluationVersion: (cur.evaluationVersion ?? 0) + 1,
            evaluatedFactsSnapshot: supplementaryNotes,
            evaluatedProfileSignature: profileSignature,
            messages: [...cur.messages, ...milestone],
          }
        }, key)
      }
    } catch {
      if (!controller.signal.aborted) updateLoading(cycleId, { evalError: 'generic' }, key)
    } finally {
      if (evalControllers.current.get(key) === controller) {
        evalControllers.current.delete(key)
        updateLoading(cycleId, { evaluating: false }, key)
      }
    }
  }

  async function sendMessage(cycleId: string, message: string, promptHint?: ProgramFitQuickPromptId) {
    if (!confirmed) return
    const clean = message.trim().slice(0, 400)
    if (!clean) return
    const key = advisorKey(cycleId)

    chatControllers.current.get(key)?.abort()
    const controller = new AbortController()
    chatControllers.current.set(key, controller)
    updateLoading(cycleId, { chatting: true, chatError: undefined }, key)

    const currentState = advisorCache[key] ?? emptyAdvisorState()
    const history = currentState.messages
      .filter(msg => msg.kind !== 'reevaluated')
      .slice(-6)
      .map(msg => ({ role: msg.role, content: msg.content.slice(0, 360) }))
    const userMessage: ProgramFitChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: clean,
      createdAt: Date.now(),
    }
    updateAdvisor(cycleId, cur => ({
      ...cur,
      draft: '',
      messages: [...cur.messages, userMessage],
    }), key)

    const supplementaryNotes = sharedFacts.map(fact => fact.text).slice(0, 6)
    const priorEvaluation = currentState.evaluation
      ? {
          fitVerdict: currentState.evaluation.fitVerdict,
          headline: currentState.evaluation.headline.slice(0, 260),
          risks: currentState.evaluation.risks.slice(0, 4),
        }
      : undefined

    try {
      const response = await fetch('/api/cv-program-fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          action: 'chat',
          locale,
          cycleId,
          consent: true,
          profile: confirmed,
          ...(consentedExcerpt ? { excerpt: consentedExcerpt.slice(0, 1_000) } : {}),
          ...(supplementaryNotes.length ? { supplementaryNotes } : {}),
          ...(priorEvaluation ? { priorEvaluation } : {}),
          history,
          message: clean,
          ...(promptHint ? { promptHint } : {}),
        }),
      })
      if (!response.ok) {
        if (!controller.signal.aborted) {
          const errorBody = await response.json().catch(() => ({})) as { code?: unknown; error?: unknown }
          const errCode = parseProgramFitErrorCode(response.status, errorBody.code ?? errorBody.error)
          updateLoading(cycleId, { chatError: errCode }, key)
          updateAdvisor(cycleId, cur => ({
            ...cur,
            draft: cur.draft || clean,
            messages: cur.messages.filter(msg => msg.id !== userMessage.id),
          }), key)
          if (response.status === 402) {
            handleQuotaBlocked(errCode, { kind: 'chat', cycleId, message: clean, promptHint })
          }
        }
        return
      }
      const data = await response.json() as { chat: ProgramFitChatResponse }
      if (!controller.signal.aborted) {
        const replyMsg: ProgramFitChatMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.chat.reply,
          createdAt: Date.now(),
          groundedIn: data.chat.groundedIn,
          unconfirmedNote: data.chat.unconfirmedNote,
          detectedFacts: data.chat.detectedFacts,
          suggestReevaluate: data.chat.suggestReevaluate,
        }
        updateAdvisor(cycleId, cur => ({
          ...cur,
          messages: [...cur.messages, replyMsg],
        }), key)
      }
    } catch {
      if (!controller.signal.aborted) {
        updateLoading(cycleId, { chatError: 'generic' }, key)
        updateAdvisor(cycleId, cur => ({
          ...cur,
          draft: cur.draft || clean,
          messages: cur.messages.filter(msg => msg.id !== userMessage.id),
        }), key)
      }
    } finally {
      if (chatControllers.current.get(key) === controller) {
        chatControllers.current.delete(key)
        updateLoading(cycleId, { chatting: false }, key)
      }
    }
  }

  function handleAddFactsAndReevaluate(facts: Array<{ category: ProgramFitFactCategory; text: string }>, reevaluateCycleId?: string) {
    const updatedFacts = onAddFacts(facts)
    if (reevaluateCycleId) void runEvaluate(reevaluateCycleId, updatedFacts)
  }

  function consumePendingAction() {
    const pending = pendingActionRef.current
    pendingActionRef.current = null
    return pending
  }

  function closeOverlays() {
    setOtpModalOpen(false)
    setPaywallState({ open: false })
  }

  return {
    advisorKey, advisorCache, loadingMap, otpModalOpen, setOtpModalOpen, paywallState, setPaywallState,
    runEvaluate, cancelEvaluate, sendMessage, updateAdvisor, updateLoading,
    handleAddFactsAndReevaluate, consumePendingAction, closeOverlays,
  }
}
