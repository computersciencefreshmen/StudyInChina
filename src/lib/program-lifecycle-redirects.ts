import { isWithdrawnProgramSlugOrId } from './program-publication-policy.mjs'

/**
 * Lightweight pure-JS route lifecycle lookup for src/proxy.ts.
 * Must stay free of `server-only` and multi-MB JSON imports.
 */
export const PROGRAM_REPLACEMENT_SLUGS: Readonly<Record<string, string>> = {}

export const WITHDRAWN_OFFICIAL_PROGRAM_SLUGS: ReadonlySet<string> = new Set()

export type ProgramRouteLifecycleResolution =
  | { kind: 'redirect'; replacementSlug: string }
  | { kind: 'withdrawn' }
  | null

function normalizeRouteSegment(slugOrId: string): string {
  const trimmed = slugOrId.trim()
  if (!trimmed) return ''
  let decoded = trimmed
  try {
    decoded = decodeURIComponent(trimmed)
  } catch {
    decoded = trimmed
  }
  return decoded
    .normalize('NFKC')
    .trim()
    .replace(/^\/+|\/+$/gu, '')
    .replace(/^(?:[a-z]{2}(?:-[a-z0-9]{2,4})?\/)?programs\//iu, '')
    .replace(/^\/+|\/+$/gu, '')
}

export function getProgramReplacementSlug(slugOrId: string): string | undefined {
  const normalized = normalizeRouteSegment(slugOrId)
  if (!normalized) return undefined
  return PROGRAM_REPLACEMENT_SLUGS[normalized] ?? PROGRAM_REPLACEMENT_SLUGS[normalized.toLowerCase()]
}

export function isWithdrawnProgramRouteSlug(slugOrId: string): boolean {
  const normalized = normalizeRouteSegment(slugOrId)
  if (!normalized) return false
  return isWithdrawnProgramSlugOrId(normalized) || WITHDRAWN_OFFICIAL_PROGRAM_SLUGS.has(normalized.toLowerCase())
}

export function resolveProgramRouteLifecycle(slugOrId: string): ProgramRouteLifecycleResolution {
  const replacementSlug = getProgramReplacementSlug(slugOrId)
  if (replacementSlug) return { kind: 'redirect', replacementSlug }
  if (isWithdrawnProgramRouteSlug(slugOrId)) return { kind: 'withdrawn' }
  return null
}
