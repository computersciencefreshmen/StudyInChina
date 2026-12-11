import { NextResponse } from 'next/server'
import { getTodayDate } from '@/lib/data/freshness'
import { getCatalogData } from '@/lib/data/load'
import { getDataReleaseDate } from '@/lib/data/release'
import { guides } from '@/lib/guides'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { siteUrl } from '@/lib/site'
import { combineProgramRecords, unifiedCatalogRevision } from '@/lib/unified-programs'

export const revalidate = 3600

function absolute(path: string): string {
  return new URL(path, siteUrl).toString()
}

export async function GET() {
  const [data, feed] = await Promise.all([getCatalogData(), getProgramFeedIndex()])
  const today = getTodayDate()
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const projection = combineProgramRecords(data, feed.programs, today, revision)
  const totalPrograms = projection.items.length
  const reviewedPrograms = data.programs.length
  const collectedLeads = Math.max(0, totalPrograms - reviewedPrograms)
  const releaseDate = getDataReleaseDate(data)
  const officialSources = data.sources.filter(source => source.official).length

  const lines: string[] = [
    '# Study in China Atlas',
    '',
    '> Independent, source-verified directory and self-application platform for international students applying to Chinese universities. 0% university commission kickbacks; every deadline, tuition figure, and scholarship requirement links back to its official university or government source.',
    '',
    `- Primary domain: ${siteUrl.origin}`,
    `- Full machine-readable digest: ${absolute('/llms-full.txt')}`,
    `- XML Sitemap: ${absolute('/sitemap.xml')}`,
    `- Public interface languages: en, zh, ru, de, fr, es (en/zh/ru fully indexed)`,
    `- Dataset snapshot (${releaseDate}): ${data.universities.length} universities, ${totalPrograms} total indexed programs (${reviewedPrograms} editorially reviewed official-source programs + ${collectedLeads} source-collected listings clearly labeled by origin), ${data.scholarships.length} scholarships, ${data.cities.length} study cities, ${officialSources} official sources`,
    '',
    '## Core Tools & Pricing',
    '',
    `- [AI CV & Profile Program Matcher](${absolute('/en/match')}): Free local browser CV reading (on-device OCR) + 1 anonymous evaluation + 2 additional free evaluations after email verification.`,
    `- [Transparent One-Time Pricing](${absolute('/en/pricing')}): $0 Free Directory; $9.90 / ¥69 Single-School Pack (180-day access, 100% upgrade credit); $29.00 / ¥199 180-Day Season Pass (with regional purchasing-power pricing $14.90–$19.00 and 14-day refund policy).`,
    `- [中文简历匹配工具](${absolute('/zh/match')}) · [中文定价与套餐](${absolute('/zh/pricing')})`,
    `- [Подбор программ по резюме (RU)](${absolute('/ru/match')}) · [Тарифы (RU)](${absolute('/ru/pricing')})`,
    '',
    '## Verified Directories',
    '',
    `- [Universities Directory](${absolute('/en/universities')}): ${data.universities.length} Chinese universities with official admissions links and global ranking filters.`,
    `- [Double First-Class Universities](${absolute('/en/double-first-class')}): China Double First-Class initiative institutions.`,
    `- [Programs Catalog](${absolute('/en/programs')}): Degree level, teaching language, tuition, and verified admission cycle status.`,
    `- [Scholarships Directory](${absolute('/en/scholarships')}): CSC, provincial, municipal, and university scholarships with tuition/stipend coverage.`,
    `- [Student Cities & Reality Checks](${absolute('/en/cities')}): Monthly living cost ranges, climate, and campus life overview.`,
    '',
    '## Curated Comparison Collections & Partnerships',
    '',
    `- [Collections Hub](${absolute('/en/collections')}): Source-backed comparisons for international self-applicants with 0% commission.`,
    `- [CSC Scholarship 2027 Deadlines, Type A/B & CSCA Guide](${absolute('/en/collections/csc-2027-deadlines')}): Type A vs Type B rules, Agency Numbers, CSCA exam mandate, RMB stipends, and verified 2027 deadlines.`,
    `- [English-Taught Master's in China](${absolute('/en/collections/english-taught-masters')}): Reviewed English-medium Master's tuition, 2027 deadlines, and separated third-party leads.`,
    `- [MBBS in China (2027 English-Taught Medical Programs & Licensing)](${absolute('/en/collections/mbbs-in-china')}): Verified medical programs, NMC/PMDC/BMDC home-country licensing realities, and anti-scam checks.`,
    `- [Pakistan Students: CSC & MBBS 2027 Guide](${absolute('/en/collections/pakistan-csc-mbbs-2027')}): HEC Type A quota, Type B university track, self-funded options, and $0 direct portal savings.`,
    `- [CSC Scholarship Universities & Routes](${absolute('/en/collections/csc-scholarship-universities')}): Chinese Government Scholarship tracks compared alongside provincial, municipal, and university awards.`,
    `- [Direct Application vs. Commercial Agencies](${absolute('/en/collections/direct-application-vs-agencies')}): Side-by-side breakdown of direct university admissions portals, commercial agencies, and transparent directory tools.`,
    `- [Top Study Cities in China](${absolute('/en/collections/top-study-cities')}): Verified monthly CNY living cost ranges, dorm reality scores, and catalog university counts.`,
    `- [For Universities, Education Bureaus & Partners](${absolute('/en/partners')}): Verified university profiles, compliant European/SEA outreach pilots, free counselor fact sheets, and SLA data licensing.`,
    '',
    '## Application Guides',
    '',
    ...guides.map(guide => {
      const title = guide.title.en ?? guide.slug
      const summary = (guide.summary.en ?? '').replace(/\s+/g, ' ').trim()
      return `- [${title}](${absolute(`/en/guides/${guide.slug}`)}): ${summary}`
    }),
    '',
    '## Public Read-Only Data APIs',
    '',
    `- Institutions JSON: ${absolute('/api/v1/institutions')}`,
    `- Programs JSON: ${absolute('/api/v1/programs')}`,
    `- Scholarships JSON: ${absolute('/api/v1/scholarships')}`,
    `- Double First-Class JSON: ${absolute('/api/v1/double-first-class')}`,
    '',
    '## Trust, Verification & Policies',
    '',
    `- [About & Editorial Independence](${absolute('/en/about')})`,
    `- [Data Sources & Verification Policy](${absolute('/en/data-policy')})`,
    `- [Terms of Service](${absolute('/en/terms')})`,
    `- [Privacy Policy](${absolute('/en/privacy')})`,
    `- [Disclaimer & 14-Day Refund Policy](${absolute('/en/disclaimer')})`,
  ]

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'X-Robots-Tag': 'noindex',
    },
  })
}
