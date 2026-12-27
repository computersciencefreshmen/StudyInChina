import cycles from '../../content/data/admission-cycles.json'
import sources from '../../content/data/sources.json'
import { ENRICHED_PROGRAM_DETAILS } from '@/lib/data/program-detail-enrichment'
import { hasDetailedPublicProgram } from '@/lib/data/public-program-quality'
import type { AdmissionCycle, LocalizedText, Program } from '@/lib/data/types'

export { EXPECTED_ENRICHED_COUNT } from '@/lib/data/program-detail-enrichment'

// These programmes publish their requirements per intake. Do not invent a
// course list or a second copy of their applicant materials in a static shard.
export const REVIEWED_SUPPLEMENTARY_SLUGS = [
  'cjlu-computer-science-and-technology-bachelor',
  'huazhong-university-of-science-and-technology-clinical-medicine-mbbs-bachelor',
  'jiangsu-university-clinical-medicine-mbbs-bachelor',
  'xjtu-computer-science-and-technology-doctorate-school-of-software-chinese',
  'xjtu-cyberspace-security-doctorate-chinese',
] as const
export const EXPECTED_PROGRAM_COUNT = 2486 + REVIEWED_SUPPLEMENTARY_SLUGS.length

const official = new Set(sources.filter(s => s.official && s.url.startsWith('https://')).map(s => s.id))
const bilingual = (text?: LocalizedText) => Boolean(text?.en?.trim() && text.zh?.trim())

export function hasOfficialProgramDetails(program: Program): boolean {
  if (program.details || Object.hasOwn(ENRICHED_PROGRAM_DETAILS, program.slug)) return true
  if (!REVIEWED_SUPPLEMENTARY_SLUGS.some(slug => slug === program.slug)) return false
  const details = program.supplementaryDetails
  if (!bilingual(details?.faculty) || !bilingual(details?.overview)) return false
  if (!program.sourceIds.length || !program.sourceIds.every(id => official.has(id))) return false
  const admissions = (cycles as AdmissionCycle[]).filter(c => c.programId === program.id && c.academicYear === '2027')
  // This is an audit of published content at review time. Live expiry stays
  // under the separate date-based directory and public quality tests.
  return admissions.length > 0 && admissions.every(c =>
    c.sourceIds.length > 0 && c.sourceIds.every(id => official.has(id))
    && hasDetailedPublicProgram(program, [c], c.verifiedAt)
    && Boolean(c.eligibility?.length && c.eligibility.every(bilingual))
    && Boolean(c.applicationMaterials?.length && c.applicationMaterials.every(bilingual)))
}
