'use client'

// Keep an explicitly chosen annual ceiling only for the current tab's
// client-side navigation. No URL parameter, persistent storage or events.
type Handoff = { readonly from: string; readonly budget: string; readonly expires: number }
let pending: Handoff | undefined

export function offerTuitionLimit(from: string, amount: number) {
  if (typeof window === 'undefined') return
  pending = undefined
  if (!Number.isSafeInteger(amount) || amount <= 0 || amount > 999999999) return
  const item = { from, budget: String(amount), expires: Date.now() + 30000 }
  pending = item
  window.setTimeout(() => clearTuitionLimit(item), 30000)
}

// React can retry a render. Read once in the initial state and consume only
// on commit, so an interrupted or strict-mode render cannot lose the amount.
export function pendingTuitionLimit(from?: string) {
  if (!from || !pending || pending.from !== from || pending.expires <= Date.now()) return
  return pending
}

export function clearTuitionLimit(item: Handoff | undefined) {
  if (pending === item) pending = undefined
}
