import 'server-only'
import { readFileSync, statSync } from 'node:fs'
import path from 'node:path'

let cachedExcludedCollected: { path: string; mtimeMs: number; ids: ReadonlySet<string> } | undefined

/**
 * Collected programme ids that maintenance has excluded from public catalogues.
 *
 * The default location is traced statically to `content/maintenance/inspection-state.json`.
 * A caller-supplied path (tests) is opted out of Turbopack tracing to avoid
 * whole-project dynamic `fs` trace warnings.
 */
export function loadExcludedCollectedIds(stateFilePath?: string): ReadonlySet<string> {
  try {
    const defaultPath = path.join(process.cwd(), 'content', 'maintenance', 'inspection-state.json')
    const resolvedPath = stateFilePath ?? defaultPath
    const stat = stateFilePath === undefined
      ? statSync(defaultPath)
      : statSync(/* turbopackIgnore: true */ stateFilePath)
    if (
      cachedExcludedCollected
      && cachedExcludedCollected.path === resolvedPath
      && cachedExcludedCollected.mtimeMs === stat.mtimeMs
    ) {
      return cachedExcludedCollected.ids
    }
    const raw = stateFilePath === undefined
      ? readFileSync(defaultPath, 'utf8')
      : readFileSync(/* turbopackIgnore: true */ stateFilePath, 'utf8')
    const parsed = JSON.parse(raw) as { excludedCollectedIds?: unknown }
    const ids = new Set(
      Array.isArray(parsed?.excludedCollectedIds)
        ? parsed.excludedCollectedIds.filter((id): id is string => typeof id === 'string' && id.trim().length > 0)
        : [],
    )
    cachedExcludedCollected = { path: resolvedPath, mtimeMs: stat.mtimeMs, ids }
    return ids
  } catch {
    return new Set()
  }
}
