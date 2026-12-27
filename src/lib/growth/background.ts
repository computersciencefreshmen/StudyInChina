import 'server-only'

import { after } from 'next/server'

// An optional measurement must never fail a receipt or cause a webhook retry.
// Start immediately, then let Next keep the invocation alive after the response.
export function background(task: () => Promise<void>) {
  try {
    const pending = task().catch(() => undefined)
    after(() => pending)
  } catch {
    // Direct handler tests may run outside Next's request context.
  }
}
