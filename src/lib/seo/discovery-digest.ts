import 'server-only'

import type { salesMode } from '@/lib/billing/availability'
import { getDataReleaseDate } from '@/lib/data/release'
import { getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import { getPublicScholarshipEnrichment } from '@/lib/data/scholarship-notices'
import type { DataBundle } from '@/lib/data/types'
import { isIndexableProgram, isIndexableScholarship } from './indexability'

// Feed summaries use the same review and publication decisions as the sitemap.
// Eligibility for inclusion is observable here. Search engine indexing is not.
export function discoveryDigest(data: DataBundle, totalPrograms: number, today: string, mode: ReturnType<typeof salesMode> = 'inquiry') {
  const reviewed = data.programs.filter(program => !program.needsRefresh).length
  const awaiting = data.programs.length - reviewed
  const collected = Math.max(0, totalPrograms - data.programs.length)
  const programPages = data.programs.filter(item => isIndexableProgram(item, data.admissionCycles, today)).length
  const scholarships = getMergedCatalogScholarships(data.scholarships)
    .filter(item => isIndexableScholarship(item, today))
  const datedAwards = scholarships.flatMap(item => {
    const extra = getPublicScholarshipEnrichment(item.slug, today)
    if (!extra?.deadline2027 || !extra.dateReview) return []
    return [{ item, deadline: extra.deadline2027, checked: extra.dateReview.reviewedOn,
      source: extra.dateReview.url, scope: extra.dateReview.scope.en }]
  }).sort((a, b) => a.deadline.localeCompare(b.deadline))

  return {
    datedAwards,
    summary: [
      `Directory snapshot ${getDataReleaseDate(data)}, evaluated ${today} (China time).`,
      `${data.universities.length} universities, ${totalPrograms} total catalog programs`,
      `(${reviewed} official-source program records within review + ${awaiting} official-source records awaiting review + ${collected} source-collected listings).`,
      `${programPages} program pages and ${scholarships.length} scholarship references meet sitemap criteria in each primary language.`,
      `${datedAwards.length} of those scholarship references include a 2027 deadline and a source link. Review status alone does not mean applications are open.`,
    ].join(' '),
    sales: mode === 'live'
      ? 'Check the program and current checkout price before paying. No admission or scholarship is guaranteed.'
      : mode === 'inquiry'
        ? 'Paid plans are not on sale. Use free matching or ask about coverage. An inquiry creates no order.'
        : 'Preview environment. Listed prices are illustrative and checkout is for testing only.',
    displayPaidPlans: mode !== 'inquiry',
  }
}
