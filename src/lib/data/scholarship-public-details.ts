import rawScholarships from '../../../content/data/scholarships.json'
import { getTodayDate, isCurrentVerifiedRecord } from './freshness'
import { EXPANDED_SCHOLARSHIPS } from './scholarship-expanded-catalog'
import { getPublicScholarshipEnrichment } from './scholarship-notices'

/**
 * Build-only allowlist for the dated anonymous route. Base awards can leave
 * the public catalogue when a school, programme or receipt is withdrawn.
 * Only deployment-bundled additions with no possible base collision qualify.
 * Both the router and renderer must stop using an entry after its last day.
 */
export function publicScholarshipDetails(today = getTodayDate()) {
  const ids = new Set(rawScholarships.map(item => item.id))
  const slugs = new Set(rawScholarships.map(item => item.slug))
  const entries: { slug: string; through: string }[] = []
  for (const item of EXPANDED_SCHOLARSHIPS) {
    if (ids.has(item.id) || slugs.has(item.slug) || !/^[a-z0-9-]+$/.test(item.slug)
      || !isCurrentVerifiedRecord(item, today) || item.verifiedAt > today) continue
    const deadline = item.deadline ?? getPublicScholarshipEnrichment(item.slug, today)?.deadline2027
    const through = deadline && deadline < item.reviewAfter ? deadline : item.reviewAfter
    if (through >= today) entries.push({ slug: item.slug, through })
  }
  return entries
}
