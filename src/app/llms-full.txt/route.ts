import { NextResponse } from 'next/server'
import { caseDigest } from '@/lib/cases/discovery'
import { getTodayDate } from '@/lib/data/freshness'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { getDataReleaseDate } from '@/lib/data/release'
import { guides } from '@/lib/guides'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { localizeScholarshipName } from '@/lib/scholarship-display-name'
import { isIndexableScholarship } from '@/lib/seo/indexability'
import { siteUrl } from '@/lib/site'
import { combineProgramRecords, unifiedCatalogRevision } from '@/lib/unified-programs'

export const revalidate = 3600

function cleanCell(value: string | null | undefined): string {
  return (value ?? '—').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim() || '—'
}

function absolute(path: string): string {
  return new URL(path, siteUrl).toString()
}

export async function GET() {
  const [data, feed] = await Promise.all([getUnifiedCatalogData(), getProgramFeedIndex()])
  const today = getTodayDate()
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const projection = combineProgramRecords(data, feed.programs, today, revision)
  const totalPrograms = projection.items.length
  const activeVerifiedPrograms = data.programs.filter(program => !program.needsRefresh).length
  const needsRefreshPrograms = data.programs.filter(program => program.needsRefresh).length
  const collectedLeads = Math.max(0, totalPrograms - data.programs.length)
  const releaseDate = getDataReleaseDate(data)
  const cityById = new Map(data.cities.map(city => [city.id, city]))

  const topUniversities = [...data.universities]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.slug.localeCompare(b.slug))
    .slice(0, 40)

  const verifiedScholarships = data.scholarships
    .filter(isIndexableScholarship)
    .slice(0, 50)

  const lines: string[] = [
    '# Study in China Atlas — Structured Knowledge Digest',
    '',
    `> Source-verified directory for international students studying in China. Snapshot date: ${releaseDate}. Coverage: ${data.universities.length} universities, ${totalPrograms} total indexed programs (${activeVerifiedPrograms} active verified official-source programs + ${needsRefreshPrograms} official-source programs awaiting cycle refresh + ${collectedLeads} source-collected listings clearly labeled by origin), ${data.scholarships.length} scholarships, ${data.cities.length} study cities. Independent project maintained by Henry Yang with 0% university commission kickbacks.`,
    '',
    '## Methodology & Freshness',
    '',
    `- Multi-tier program index: ${activeVerifiedPrograms} active verified official-source programs carry current verified cycle dates/tuition; ${needsRefreshPrograms} official-source programs carry prior-cycle official evidence awaiting seasonal cycle refresh; ${collectedLeads} source-collected listings are clearly separated and flagged to verify on the university portal.`,
    '- Unannounced deadlines or tuition fees are never guessed or extrapolated across academic years; unconfirmed values remain explicitly marked.',
    '- Every university, scholarship, and admission cycle links directly to official university admissions pages or government portals.',
    '- CV parsing and image/scan OCR run locally in the student browser; original CV files stay on the user device.',
    '',
    ...caseDigest(today, true),
    '## Transparent Pricing & Plans (No Auto-Renewal)',
    '',
    '| Plan | Price | Access & Scope | Refund Policy | Link |',
    '| :--- | :--- | :--- | :--- | :--- |',
    `| Open Directory & Starter AI Match | $0 / ¥0 | Full directory (${data.universities.length} universities, ${data.scholarships.length} scholarships) + 1 anonymous & 2 email-verified AI evaluations | Free forever | ${absolute('/en/match')} |`,
    `| Single-School Pack | $9.90 / ¥69 | 180-day deep AI evaluation, structured eligibility checklist & PDF/.ics export for 1 cycle (100% credited toward Season Pass) | 14-day refund | ${absolute('/en/pricing')} |`,
    `| 180-Day Season Pass | $29.00 / ¥199 (PPP $14.90–$19.00) | 5 playbook schools, up to 20 deep AI evaluations, deadline alerts & full Student Reality Check | 14-day refund | ${absolute('/en/pricing')} |`,
    '',
    '## Featured & Verified Chinese Universities (Sample of 40)',
    '',
    '| University | City | Verified | Official Website | Atlas Page |',
    '| :--- | :--- | :--- | :--- | :--- |',
    ...topUniversities.map(uni => {
      const city = cityById.get(uni.cityId)
      const uniName = cleanCell(uni.name.en ?? uni.name.zh ?? uni.slug)
      const cityName = cleanCell(city?.name.en ?? city?.name.zh ?? uni.region ?? 'China')
      return `| ${uniName} | ${cityName} | ${cleanCell(uni.verifiedAt)} | ${cleanCell(uni.officialUrl)} | ${absolute(`/en/universities/${uni.slug}`)} |`
    }),
    '',
    '## Verified Scholarships',
    '',
    '| Scholarship | Provider | Tuition Coverage | Monthly Stipend (CNY) | Deadline | Atlas Page |',
    '| :--- | :--- | :--- | :--- | :--- | :--- |',
    ...verifiedScholarships.map(item => {
      const stipend = item.coverage.stipendCnyPerMonth !== null ? `¥${item.coverage.stipendCnyPerMonth}` : 'Not announced'
      return `| ${cleanCell(localizeScholarshipName(item, 'en'))} | ${cleanCell(item.providerType)} | ${cleanCell(item.coverage.tuition)} | ${stipend} | ${cleanCell(item.deadline)} | ${absolute(`/en/scholarships/${item.slug}`)} |`
    }),
    '',
    '## Application Guides',
    '',
    ...guides.map(guide => {
      const title = cleanCell(guide.title.en ?? guide.slug)
      const summary = cleanCell(guide.summary.en)
      return `### ${title}\n- Updated: ${guide.updatedAt}\n- URL: ${absolute(`/en/guides/${guide.slug}`)}\n- Summary: ${summary}\n`
    }),
    '## Curated Comparison Collections & Partnerships',
    '',
    `- [Curated Comparison Collections Hub](${absolute('/en/collections')}): Central comparison hub linking English-taught Master's, CSC scholarships, MBBS programs, direct portal applications, and student cities (0% commission).`,
    `- [CSC Scholarship 2027 Deadlines, Type A/B & CSCA Guide](${absolute('/en/collections/csc-2027-deadlines')}): Type A vs Type B rules, Agency Numbers, CSCA exam mandate, RMB stipends, and live verified deadlines.`,
    `- [English-Taught Master's Programs in China](${absolute('/en/collections/english-taught-masters')}): Compares reviewed official English-medium Master's programs (confirmed and official-reference tuition, deadlines, official links) separately from collected third-party leads.`,
    `- [MBBS in China (2027 Medical Programs & Licensing Reality)](${absolute('/en/collections/mbbs-in-china')}): Verified English-taught medical programs, home-country medical licensing checks (NMC/PMDC/BMDC), and anti-scam protection.`,
    `- [Pakistan Students: CSC & MBBS 2027 Guide](${absolute('/en/collections/pakistan-csc-mbbs-2027')}): HEC Type A quota, Type B university track, self-funded CS/Engineering/MBBS options, and $0 direct portal savings.`,
    `- [CSC Scholarship Universities & Alternative Funding](${absolute('/en/collections/csc-scholarship-universities')}): Compares verified Chinese Government Scholarship (CSC) tracks alongside provincial, city, university, and other awards, separating official application routes from source pages.`,
    `- [Direct Application vs. Commercial Agencies](${absolute('/en/collections/direct-application-vs-agencies')}): Compares commission-based agencies against direct university portal applications and Study in China Atlas's free directory and optional one-time CV tools.`,
    `- [Top Study Cities in China](${absolute('/en/collections/top-study-cities')}): Compares reality-checked student hubs (monthly CNY living costs, dorm ratings, English classroom readiness) alongside national catalog university counts without fabricating unverified city budgets.`,
    `- [For Universities, Education Bureaus & Institutional Partners](${absolute('/en/partners')}): Verified university profiles, compliant European/SEA recruitment pilots, free overseas counselor kits, and SLA-backed data licensing.`,
    '',
    '## Interactive Decision Tools, Country Tracks & Open CSV',
    '',
    `- [Interactive Decision Tools Suite](${absolute('/en/tools')}): 5-question eligibility self-checker (MOE Document No. 12), CSC Type A vs. Type B & 5-digit Agency Number helper, 2026/27 CSCA undergraduate subject mapping, and HSK admission vs. graduation dual-threshold lookup (also localized at /zh/tools and /ru/tools).`,
    `- [Thailand Self-Funded & Waiver Guide (English Only)](${absolute('/en/countries/thailand')}): Self-funded tuition (¥14k–¥35k/yr), Business/CS/Engineering/Chinese Language/MBBS routes, X1/X2 visas, and direct .edu.cn portals.`,
    `- [Vietnam Self-Funded & Waiver Guide (English Only)](${absolute('/en/countries/vietnam')}): Self-funded tuition (¥12k–¥32k/yr), 1-year Chinese language prep, ASEAN provincial waivers, X1/X2 visas, and direct .edu.cn portals.`,
    `- [Indonesia Self-Funded & Waiver Guide (English Only)](${absolute('/en/countries/indonesia')}): Self-funded tuition (¥15k–¥35k/yr), halal campus dining readiness, provincial waivers, X1/X2 visas, and direct .edu.cn portals.`,
    `- [Bangladesh CSC & BMDC MBBS Guide (English Only)](${absolute('/en/countries/bangladesh')}): CSC Type A Jan 10 window, university Type B, CSCA exam rule, BMDC foreign medical roster check, and direct .edu.cn admissions.`,
    `- [Nigeria FSB BEA & CSC Guide (English Only)](${absolute('/en/countries/nigeria')}): Federal Scholarship Board BEA Type A nomination, Type B university track, age ceilings, WAEC name-match rules, and Abuja/Lagos visas.`,
    `- [Kazakhstan CSC & Self-Funded Guide (English Only)](${absolute('/en/countries/kazakhstan')}): CSC Type A/B, self-funded English and Chinese-taught degrees, X1/X2 visa rules and anti-scam checks.`,
    `- [Malaysia CSC & Self-Funded Guide (English Only)](${absolute('/en/countries/malaysia')}): Self-funded English-taught degrees, CSC Type B, Chinese-language prep, X1/X2 visa rules and direct .edu.cn portals.`,
    `- [Uzbekistan CSC & Self-Funded Guide (English Only)](${absolute('/en/countries/uzbekistan')}): CSC Type A/B, Belt and Road pathways, self-funded degrees, X1/X2 visa rules and anti-scam checks.`,
    `- [Kenya CSC & Self-Funded Guide (English Only)](${absolute('/en/countries/kenya')}): CSC Type A/B, MOFCOM master's programmes, self-funded Engineering/Agriculture/Medicine routes and X1 visa checks.`,
    `- [Ghana CSC & Self-Funded Guide (English Only)](${absolute('/en/countries/ghana')}): CSC Type A/B, self-funded English-taught degrees, MBBS verification, X1/X2 visa rules and anti-scam checks.`,
    `- [Egypt CSC & Self-Funded Guide (English Only)](${absolute('/en/countries/egypt')}): CSC Type A/B, Chinese-language pathways, self-funded degrees, X1/X2 visa rules and anti-scam checks.`,
    `- [Myanmar CSC & Yunnan Hubs Guide (English Only)](${absolute('/en/countries/myanmar')}): CSC Type A/B, Yunnan/Guangxi English-taught STEM & MBBS options, MMC checks, JW202/X1 visa steps, and anti-scam rules.`,
    `- [Ethiopia CSC & Self-Funded Guide (English Only)](${absolute('/en/countries/ethiopia')}): CSC Type A/B, engineering/agriculture/public-health English tracks, JW202/X1 visa steps, and anti-scam checks.`,
    `- [Tanzania CSC & Self-Funded Guide (English Only)](${absolute('/en/countries/tanzania')}): CSC Type A/B, civil/power/CS/business/MBBS English tracks, MCT/TCU verification, and X1/X2 visa rules.`,
    `- [Nepal CSC & MBBS Guide (English Only)](${absolute('/en/countries/nepal')}): CSC Type A/B, MEC/NMC licensing checks for English MBBS/BDS, Yunnan/Zhejiang options, and X1/X2 visa rules.`,
    `- [India MBBS, CSC & STEM Guide (English Only)](${absolute('/en/countries/india')}): NMC FMGL Regulations 2021, China MOE 45-school English MBBS whitelist checks, CSC Type A/B, CS/Engineering tracks, and JW202/X1 visa steps.`,
    `- [Morocco CSC & STEM Guide (English Only)](${absolute('/en/countries/morocco')}): Dual-portal CSC Type A (mabourse.enssup.gov.ma + campuschina.org), Type B direct nominations, CS/AI/Engineering tracks, and JW202/X1 steps.`,
    `- [Cambodia CSC & ASEAN Hubs Guide (English Only)](${absolute('/en/countries/cambodia')}): MoEYS bilateral CSC Type A, Type B direct nominations, Yunnan/Guangxi/Guangdong English STEM & MBBS tracks, and X1/X2 visas.`,
    `- [Mongolia CSC & Northern Hubs Guide (English Only)](${absolute('/en/countries/mongolia')}): CSC Type A/B, CSCA undergrad exam rule, Inner Mongolia provincial scholarships, Beijing/Tianjin/NE hubs, and X1/X2 visas.`,
    `- [Laos Yunnan-Guangxi Corridor & CSC Guide (English Only)](${absolute('/en/countries/laos')}): Bilateral CSC Type A via MoES Laos, Yunnan/Guangxi Belt & Road scholarships, English STEM/MBBS tracks, and JW201/JW202/X1 visas.`,
    `- [Sri Lanka SLMC MBBS & CSC Guide (English Only)](${absolute('/en/countries/sri-lanka')}): Bilateral CSC Type A/B, SLMC recognised medical degree checks, English Engineering/CS routes, and X1/X2 visas.`,
    `- [Zimbabwe CSC & Medicine Guide (English Only)](${absolute('/en/countries/zimbabwe')}): CSC Type A/B, STEM/Engineering routes, MDPCZ medical licensing checks, JW201/JW202/X1 visas, and anti-scam rules.`,
    `- [Saudi Arabia AI, Energy, STEM & Mandarin Guide (English Only)](${absolute('/en/countries/saudi-arabia')}): CSC Type A/B, AI/energy/engineering & Mandarin tracks, Safeer equivalency and SCFHS checks, and CVASC Riyadh X1/X2 visas.`,
    `- [South Africa CSC, DHET & STEM Guide (English Only)](${absolute('/en/countries/south-africa')}): DHET bilateral CSC Type A/B, STEM/Engineering routes, HPCSA/SAQA verification, CVASC JNB/CPT X1/X2 visas, and anti-scam checks.`,
    `- [Kyrgyzstan CSC & Central Asia Corridor Guide (English Only)](${absolute('/en/countries/kyrgyzstan')}): Bilateral CSC Type A/B, CSCA undergrad checks, Chinese-language prep, engineering/medicine tracks, and X1/X2 visas.`,
    `- [Algeria CSC, Engineering & Medicine Guide (English Only)](${absolute('/en/countries/algeria')}): MESRS bilateral CSC Type A/B, direct Type B nominations, degree equivalence checks, CVASC Algiers X1/X2 visas, and anti-scam rules.`,
    `- [Cameroon CSC & Direct Admissions Guide (English Only)](${absolute('/en/countries/cameroon')}): MINESUP bilateral CSC Type A/B, engineering/agriculture/MBBS English tracks, ONMC verification, and X1/X2 visa steps.`,
    `- [Turkmenistan CSC, Oil & Gas & Engineering Guide (English Only)](${absolute('/en/countries/turkmenistan')}): CSC Type A/B, petroleum/energy/engineering & Chinese-language prep, direct .edu.cn portals, and X1/X2 visa steps.`,
    `- [Tajikistan CSC, Hydropower & STEM Guide (English Only)](${absolute('/en/countries/tajikistan')}): Bilateral CSC Type A/B, hydropower/mining/engineering STEM routes, nostrification checks, and X1/X2 visa steps.`,
    `- [Iraq MoHESR CSC, Petroleum & MBBS Guide (English Only)](${absolute('/en/countries/iraq')}): MoHESR bilateral CSC Type A/B, petroleum/engineering & English MBBS recognition checks, and X1/X2 visa steps.`,
    `- [Jordan MOHE CSC, MBBS/JMC & Tech Guide (English Only)](${absolute('/en/countries/jordan')}): MOHE bilateral CSC Type A/B, JMC medical licensing checks, tech/engineering tracks, and X1/X2 visa steps.`,
    `- [Philippines CSC, CHED & MBBS Guide (English Only)](${absolute('/en/countries/philippines')}): Bilateral CSC Type A/B, CHED/PRC medical & engineering checks, DFA Apostille, and X1/X2 visa steps.`,
    `- [Turkey CSC, YÖK Denklik & STEM Guide (English Only)](${absolute('/en/countries/turkey')}): Bilateral CSC Type A/B, YÖK denklik & Turkish diploma recognition, engineering/business tracks, and X1/X2 visa steps.`,
    `- [Brazil CSC, Revalida & STEM Guide (English Only)](${absolute('/en/countries/brazil')}): Bilateral CSC Type A/B, Carolina Bori/Revalida recognition, 30-day visa-free vs mandatory X1 rules, and direct .edu.cn portals.`,
    `- [Peru PRONABEC, SUNEDU & STEM Guide (English Only)](${absolute('/en/countries/peru')}): PRONABEC/CSC Type A/B, SUNEDU/CMP recognition, 30-day visa-free vs mandatory X1 rules, and X1/X2 visa steps.`,
    `- [Pakistan HEC CSC, PM&DC MBBS & STEM Guide (English Only)](${absolute('/en/countries/pakistan')}): HEC bilateral CSC Type A, Type B university tracks, PM&DC (pmdc.pk) recognition checks, Gerry's CVASC X1/X2 visas, and direct .edu.cn portals.`,
    `- [South Korea CSC, NIIED & STEM Guide (English Only)](${absolute('/en/countries/south-korea')}): NIIED bilateral CSC Type A/B, Chinese-taught & English STEM/Business tracks, 30-day visa-free vs mandatory X1 rules, and direct .edu.cn portals.`,
    `- [Japan CSC, JASSO & STEM Guide (English Only)](${absolute('/en/countries/japan')}): MEXT/JASSO bilateral CSC Type A/B, degree recognition & 30-day visa-free vs mandatory X1 rules, and direct .edu.cn portals.`,
    `- [Singapore CSC, SMC & STEM Guide (English Only)](${absolute('/en/countries/singapore')}): Bilateral CSC Type A/B, SMC Second Schedule recognition rules, 30-day mutual visa-free vs mandatory X1 rules, and direct .edu.cn portals.`,
    `- [United States COVA Visa, CSC & STEM Guide (English Only)](${absolute('/en/countries/united-states')}): Mandatory X1/X2 visa via COVA, US Hague Apostille (DS-4194), ECFMG/WDOMS medical checks, English STEM/Business tracks, and direct .edu.cn portals.`,
    `- [United Kingdom CSC, UK ENIC & X1 Visa Guide (English Only)](${absolute('/en/countries/united-kingdom')}): 30-day visa-free exclusion for X1 degree study, FCDO Apostille, UK ENIC/GMC checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Germany Anabin, DAAD & X1 Visa Guide (English Only)](${absolute('/en/countries/germany')}): 30-day visa-free exclusion for X1 degree study, anabin.kmk.org (H+) and DAAD recognition checks, CSC Type A/B, English STEM tracks, and direct .edu.cn portals.`,
    `- [France ENIC-NARIC, Apostille & X1 Visa Guide (English Only)](${absolute('/en/countries/france')}): 30-day visa-free exclusion for X1 degree study, notary Apostille transfer, ENIC-NARIC France & Campus France guidance, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Canada X1 Visa, Jan 2024 Apostille, MCC & CSC Guide (English Only)](${absolute('/en/countries/canada')}): 30-day visa-free exclusion for X1 degree study, Jan 11 2024 Hague Apostille (international.gc.ca), CICIC/ECA vs MCC medical checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Australia X1 Visa, DFAT Apostille & AMC Guide (English Only)](${absolute('/en/countries/australia')}): 30-day visa-free exclusion for X1 degree study, DFAT Apostille (smartraveller.gov.au), AMC/WDOMS medical checks, Ocean/Energy/STEM tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Spain X1 Visa, Apostille, Homologación & MIR Guide (English Only)](${absolute('/en/countries/spain')}): 30-day visa-free exclusion for X1 degree study, Apostilla de la Haya (mjusticia.gob.es), homologación & MIR checks, Architecture/Design/Trade tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Italy X1 Visa, Apostille, CIMEA & Salute Guide (English Only)](${absolute('/en/countries/italy')}): 30-day visa-free exclusion for X1 degree study, Prefettura/Procura Apostille, CIMEA comparability & Ministero della Salute medical checks, Design/Engineering/Food tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [United Arab Emirates X1 Visa, MOFA Legalization, MoHESR & DHA/DoH Guide (English Only)](${absolute('/en/countries/united-arab-emirates')}): 30-day mutual visa-free exclusion for X1 degree study, non-Apostille UAE MOFA consular legalization chain, MoHESR recognition & DHA/DoH/MOHAP medical checks, AI/Finance/Energy tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Mexico X1 Visa, SEGOB Apostille, SEP/DGAIR & CIFRHS Guide (English Only)](${absolute('/en/countries/mexico')}): Mandatory X1/X2 visa via COVA, SEGOB/DICOPPU Hague Apostille, SEP/DGAIR revalidación & CIFRHS/ENARM medical checks, Engineering/Trade/AI tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Colombia X1 Visa, Cancillería Apostille, MinEducación & ReTHUS Guide (English Only)](${absolute('/en/countries/colombia')}): Mandatory X1/X2 visa via COVA, Cancillería Hague Apostille, MinEducación convalidación & ReTHUS medical checks, Civil/Energy/Tech tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Poland X1 Visa, NAWA/MSZ Apostille, CEM & NIL Guide (English Only)](${absolute('/en/countries/poland')}): 30-day unilateral visa-free exclusion for X1 degree study, NAWA/MSZ Hague Apostille, CEM/NIL medical recognition checks, STEM/Logistics/Economics tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Netherlands X1 Visa, Rechtbank Apostille, Nuffic & BIG-register Guide (English Only)](${absolute('/en/countries/netherlands')}): 30-day unilateral visa-free exclusion for X1 degree study, Dutch District Court (Rechtbank) & DUO Hague Apostille, Nuffic & BIG-register medical checks, Ocean Tech/IC/Data Science tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Sweden X1 Visa, Länsstyrelsen Apostille, UHR & Socialstyrelsen Guide (English Only)](${absolute('/en/countries/sweden')}): 30-day unilateral visa-free exclusion for X1 degree study, Länsstyrelsen Notarius Publicus Hague Apostille, UHR & Socialstyrelsen medical checks, Sustainable Energy/Engineering/Business tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Argentina X1 Visa, TAD Apostille, DNGU & Examen Único Guide (English Only)](${absolute('/en/countries/argentina')}): 30-day unilateral visa-free exclusion for X1 degree study, TAD digital Hague Apostille, DNGU convalidaciones & Examen Único medical checks, STEM/Aerospace/AgriTech tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Chile X1 Visa, e-Apostilla, U. de Chile & EUNACOM Guide (English Only)](${absolute('/en/countries/chile')}): 30-day unilateral visa-free exclusion for X1 degree study, Chilean electronic Apostille (apostilla.gob.cl), U. de Chile/MINEDUC revalidation & EUNACOM medical checks, Mining/Energy/Logistics tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Azerbaijan X1 Visa, ASAN/MFA Apostille & TKTA Guide (English Only)](${absolute('/en/countries/azerbaijan')}): Mutual 30/90-day visa-free exclusion for X1 degree study, MFA/ASAN & Ministry of Justice Hague Apostille, TKTA recognition & MoH medical checks, Energy/Logistics/ICT tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Belarus X1 Visa, MoE Apostille & NIHE Guide (English Only)](${absolute('/en/countries/belarus')}): Mutual 30/90-day visa-free exclusion for X1 degree study, Ministry of Education (edu.gov.by) Hague Apostille, NIHE (ENIC Belarus) nostrification & Minzdrav medical checks, Mechanical/Aerospace/Software tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Uganda X1 Visa, MOFA Legalization & NCHE Guide (English Only)](${absolute('/en/countries/uganda')}): Mandatory X1/X2 visa via CVASC Kampala, non-Hague 3-step consular legalization (Notary + MOFA + Embassy), NCHE REQIMS equivalence & UMDPC/MLEB medical checks, Civil/Public Health/Food Science tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Oman X1 Visa, FM Apostille & MOHERI/OMSB Guide (English Only)](${absolute('/en/countries/oman')}): Unilateral 30-day visa-free exclusion for X1 degree study, Foreign Ministry (fm.gov.om) Hague Apostille, MOHERI equivalency & OMSB Prometric medical checks, Marine/Energy/Logistics/Architecture tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Russia CSC & Direct Admission Guide (EN)](${absolute('/en/countries/russia')}) · [Россия -> Китай 2027 (RU)](${absolute('/ru/countries/russia')}): Minobrnauki Type A restrictions vs direct Type B, 1-year language prep, CSCA undergrad rule, and banking/visa prep.`,
    `- [CSC 2027 Deadlines Open CSV](${absolute('/api/collections/csc-2027-deadlines/csv')}): Downloadable RFC 4180 CSV containing verified CSC 2027 deadlines, tuition coverage, monthly stipends, and official source URLs.`,
    '',
    '## Canonical Sitemap & Policies',
    '',
    `- Sitemap XML: ${absolute('/sitemap.xml')}`,
    `- Concise AI Overview: ${absolute('/llms.txt')}`,
    `- Terms of Service: ${absolute('/en/terms')}`,
    `- Privacy Policy: ${absolute('/en/privacy')}`,
    `- Disclaimer & Refund Policy: ${absolute('/en/disclaimer')}`,
    `- Data Verification Policy: ${absolute('/en/data-policy')}`,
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
