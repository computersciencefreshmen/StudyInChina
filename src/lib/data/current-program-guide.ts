import type { Program, Source } from './types'
import { rucBba } from './ruc-global-bba'

// A reviewed identity binds the original URL. When the school retires a
// document, project its checked successor only after identity validation.
// Both sources must be explicitly attached to this programme by the editor.
const replacements = new Map([
  ['src-program-review-2cfe49cc8dac', 'src-shutcm-acupuncture-2027-20261227'],
  [rucBba.originalSource, 'src-ruc-bba-process-20261227'],
])

export function currentProgramGuide(program: Program, sources: readonly Source[], today: string): Program {
  const previous = program.sourceIds.find(id => replacements.has(id))
  if (!previous) return program
  const next = replacements.get(previous)!
  if (!program.sourceIds.includes(next)) return program
  const from = sources.find(s => s.id === previous && s.official && s.url === program.programUrl)
  const to = sources.find(s => s.id === next && s.official)
  if (!from || !to || to.accessedAt > today || to.accessedAt <= from.accessedAt
    || !['program', 'admissions'].includes(to.kind) || !to.url.startsWith('https://')) return program
  // RUC has a separate admissions site for this program. Pin both URLs.
  if (previous === rucBba.originalSource) {
    if (program.id !== rucBba.programId || program.universityId !== rucBba.universityId
      || from.url !== rucBba.originalPage || to.url !== rucBba.process) return program
  } else if (new URL(from.url).origin !== new URL(to.url).origin) return program
  return { ...program, programUrl: to.url, sourceIds: program.sourceIds.filter(id => id !== previous) }
}
