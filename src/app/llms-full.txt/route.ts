import { NextResponse } from 'next/server'
import { caseDigest } from '@/lib/cases/discovery'
import { getTodayDate } from '@/lib/data/freshness'
import { universityNotice } from '@/lib/data/university-notices'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { discoveryDigest } from '@/lib/seo/discovery-digest'
import { visibleSalesMode } from '@/lib/billing/visible-sales'
import { guides } from '@/lib/guides'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { localizeScholarshipName } from '@/lib/scholarship-display-name'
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
  const digest = discoveryDigest(data, projection.items.length, today, await visibleSalesMode('en', today))
  const notices = data.universities.flatMap(uni => {
    const note = universityNotice(uni.slug, 'en', today)
    if (!note) return []
    const name = cleanCell(uni.name.en ?? uni.slug)
    return [`- [${name}](${absolute('/en/universities/' + uni.slug)}). ${note.answer} [${note.title}](${note.url}) · Checked ${note.checked}.`]
  })
  const cityById = new Map(data.cities.map(city => [city.id, city]))

  const topUniversities = data.universities.filter(item => item.status === 'verified' && item.verifiedAt <= today && item.reviewAfter >= today)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.slug.localeCompare(b.slug))
    .slice(0, 40)


  const lines: string[] = [
    '# Study in China Atlas — Structured Knowledge Digest',
    '',
    `> Independent directory for international applicants. ${digest.summary}`,
    '',
    '## Methodology & Freshness',
    '',
    '- Program review, the current admission cycle and evidence for individual fields are checked separately. A program listing cannot establish the current tuition or deadline.',
    '- Unannounced deadlines or tuition fees are never guessed or extrapolated across academic years; unconfirmed values remain explicitly marked.',
    '- For admissions rules cite the university or government notice. For a comparison cite the relevant Atlas page and preserve its review date and scope.',
    '- Browser CV reading and OCR stay on the device. Optional AI analysis sends the approved excerpt for processing.',
    '',
    ...caseDigest(today, true),
    '## Transparent Pricing & Plans (No Auto-Renewal)',
    digest.sales,
    '| Plan | Price | Access & Scope | Refund Policy | Link |',
    '| :--- | :--- | :--- | :--- | :--- |',
    `| Open Directory & Starter AI Match | $0 | Browse, filter and check evidence | Free | ${absolute('/en/match')} |`,
    ...(digest.displayPaidPlans ? [
      `| Single-School Pack | $9.90 | One eligible application cycle | [Terms](${absolute('/en/refund')}) | ${absolute('/en/pricing')} |`,
      `| 180-Day Season Pass | $29.00 | See coverage and usage limits before checkout | [Terms](${absolute('/en/refund')}) | ${absolute('/en/pricing')} |`,
    ] : []),
    '',
    `## Featured & Verified Chinese Universities (sample of ${topUniversities.length})`,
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
    ...(notices.length ? ['## Selected university application steps', ...notices, ''] : []),
    '## Verified Scholarships — 2027 deadlines checked by route',
    'Only the date and route were checked. Funding amounts require separate confirmation. Confirm the eligible nationality, funding route and program with the linked provider. A future deadline does not establish that applications are open.',
    '',
    '| Scholarship | 2027 deadline | Applies to | Checked | Source | Atlas Page |',
    '| :--- | :--- | :--- | :--- | :--- | :--- |',
    ...digest.datedAwards.map(({ item, deadline, scope, checked, source }) => {
      const name = cleanCell(localizeScholarshipName(item, 'en'))
      return `| ${name} | ${deadline}${deadline < today ? ' (passed)' : ''} | ${cleanCell(scope)} | ${checked} | ${cleanCell(source)} | ${absolute(`/en/scholarships/${item.slug}`)} |`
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
    `- [Tunisia X1 Visa & MinESRS Guide (English Only)](${absolute('/en/countries/tunisia')}): Hainan regional visa-free excludes mainland degrees, X1/X2 via COVA Tunis, MinESRS Directorate of Equivalences, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Senegal X1 Visa & CRCE/CAMES Guide (English Only)](${absolute('/en/countries/senegal')}): Mandatory X1/X2 visa via COVA Dakar, MFA/Embassy legalization, CRCE/ANAQ-Sup/CAMES recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Zambia X1 Visa & ZAQA Guide (English Only)](${absolute('/en/countries/zambia')}): Hainan regional visa-free excludes mainland degrees, X1/X2 via COVA Lusaka, ZAQA recognition & HPCZ medical checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Rwanda X1 Visa & HEC IremboGov Guide (English Only)](${absolute('/en/countries/rwanda')}): Mandatory X1/X2 visa via COVA Kigali, MFA/Embassy legalization, HEC equivalence via IremboGov & RMDC medical checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Iran X1 Visa & MSRT/MOHME SAJAD Guide (English Only)](${absolute('/en/countries/iran')}): Mandatory X1/X2 visa via COVA Tehran, consular legalization chain, MSRT/MOHME SAJAD in-person recognition rules, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Serbia X1 Visa, Hague Apostille & AZK Guide (English Only)](${absolute('/en/countries/serbia')}): Mutual 30-day visa-free excludes degree study, Serbian Basic Court Hague Apostille, AZK (ENIC/NARIC Serbia) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Hungary X1 Visa, Hague Apostille & MEIK/NARIC Guide (English Only)](${absolute('/en/countries/hungary')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, MEIK/ENIC-NARIC Hungary recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Ecuador X1 Visa, Cancillería Apostille & SENESCYT Guide (English Only)](${absolute('/en/countries/ecuador')}): Mutual visa-free excludes degree study, Cancillería Hague Apostille, SENESCYT degree registration, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Georgia X1 Visa, Hague Apostille & NCEQE Guide (English Only)](${absolute('/en/countries/georgia')}): Mutual 30-day visa-free excludes degree study, Public Service Hall Hague Apostille, NCEQE (eqe.ge) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Armenia X1 Visa, Hague Apostille & ArmENIC Guide (English Only)](${absolute('/en/countries/armenia')}): Mutual visa-free excludes degree study, MFA/MOJ Hague Apostille, ArmENIC (armenic.am) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Bahrain X1 Visa, MOFA Apostille & HEC/NHRA Guide (English Only)](${absolute('/en/countries/bahrain')}): GCC short-term visa-free excludes degree study, MOFA Hague Apostille, HEC equivalency & NHRA/CRPEP checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Qatar X1 Visa, MOFA Apostille & MOEHE Maarif Guide (English Only)](${absolute('/en/countries/qatar')}): Mutual 30-day visa-free excludes degree study, MOFA Hague Apostille, MOEHE Maarif equivalency & DHP checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Kuwait X1 Visa, Consular Chain & MOHE EQS Guide (English Only)](${absolute('/en/countries/kuwait')}): GCC short-term visa-free excludes degree study, non-Hague consular legalization chain, MOHE EQS approved list checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [New Zealand X1 Visa, DIA Apostille & NZQA IQA Guide (English Only)](${absolute('/en/countries/new-zealand')}): Unilateral 30-day visa-free excludes degree study, DIA Hague Apostille, NZQA IQA & MCNZ checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Romania X1 Visa, Hague Apostille & CNRED Guide (English Only)](${absolute('/en/countries/romania')}): Unilateral 30-day visa-free excludes degree study, Prefectură/Chamber Hague Apostille, CNRED (cnred.edu.ro) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Portugal X1 Visa, PGR Apostille & DGES NARIC Guide (English Only)](${absolute('/en/countries/portugal')}): Unilateral 30-day visa-free (to 2028) excludes degree study, PGR Hague Apostille, DGES NARIC recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Belgium X1 Visa, e-Apostille & NARIC Guide (English Only)](${absolute('/en/countries/belgium')}): Unilateral 30-day visa-free excludes degree study, FPS Foreign Affairs Apostille, NARIC-Vlaanderen/FWB recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Switzerland X1 Visa, Hague Apostille & swissuniversities Guide (English Only)](${absolute('/en/countries/switzerland')}): Unilateral 30-day visa-free excludes degree study, Cantonal/Federal Apostille, Swiss ENIC & MEBEKO checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Austria X1 Visa, Hague Apostille & ENIC NARIC Austria Guide (English Only)](${absolute('/en/countries/austria')}): Unilateral 30-day visa-free excludes degree study, Austrian Apostille, OeAD ENIC NARIC recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Ireland X1 Visa, DFA Apostille & QQI NARIC Guide (English Only)](${absolute('/en/countries/ireland')}): Unilateral 30-day visa-free excludes degree study, DFA Apostille, QQI NARIC Ireland & Medical Council checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Norway X1 Visa, Hague Apostille & HK-dir Guide (English Only)](${absolute('/en/countries/norway')}): Unilateral 30-day visa-free excludes degree study, Statsforvalteren Apostille, HK-dir recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Finland X1 Visa, DVV Apostille & EDUFI Guide (English Only)](${absolute('/en/countries/finland')}): Unilateral 30-day visa-free excludes degree study, DVV Apostille, EDUFI (OPH) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Denmark X1 Visa, MFA Apostille & UFSN Guide (English Only)](${absolute('/en/countries/denmark')}): Unilateral 30-day visa-free excludes degree study, MFA Apostille, UFSN recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Greece X1 Visa, Hague Apostille & DOATAP Guide (English Only)](${absolute('/en/countries/greece')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, DOATAP recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Czech Republic X1 Visa, Hague Apostille & MŠMT Guide (English Only)](${absolute('/en/countries/czech-republic')}): Unilateral 30-day visa-free excludes degree study, MFA/MOJ Apostille, MŠMT ENIC-NARIC recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Brunei X1 Visa, Hague Apostille & BDNAC Guide (English Only)](${absolute('/en/countries/brunei')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, BDNAC (MOE) accreditation, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Mauritius X1 Visa, Hague Apostille & HEC Guide (English Only)](${absolute('/en/countries/mauritius')}): Mutual 60-day visa-free excludes degree study, PMO Hague Apostille, HEC Mauritius recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Mozambique X1 Visa, Consular Chain & CNAQ Guide (English Only)](${absolute('/en/countries/mozambique')}): Mandatory X1/X2 visa via COVA Maputo, non-Hague consular legalization, CNAQ/MINEDH equivalence, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Angola X1 Visa, MIREX Apostille & INAAREES Guide (English Only)](${absolute('/en/countries/angola')}): Mandatory X1/X2 visa via COVA Luanda, Hague Apostille check, INAAREES (SEPE) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Uruguay X1 Visa, MRREE Apostille & MEC/UdelaR Guide (English Only)](${absolute('/en/countries/uruguay')}): Unilateral 30-day visa-free excludes degree study, MRREE Hague Apostille, MEC/UdelaR revalidation, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Slovakia X1 Visa, Apostille & MINEDU CRD Guide (English Only)](${absolute('/en/countries/slovakia')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, MINEDU CRD recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Croatia X1 Visa, Apostille & AZVO ENIC/NARIC Guide (English Only)](${absolute('/en/countries/croatia')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, AZVO recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Bulgaria X1 Visa, Apostille & NACID Guide (English Only)](${absolute('/en/countries/bulgaria')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, NACID ENIC/NARIC, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Slovenia X1 Visa, Apostille & ENIC-NARIC SI Guide (English Only)](${absolute('/en/countries/slovenia')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, ENIC-NARIC Slovenia, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Lithuania X1/X2 Visa, Apostille & SKVC Guide (English Only)](${absolute('/en/countries/lithuania')}): Not on 30-day unilateral list (240h transit only), Hague Apostille, SKVC recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Latvia X1 Visa, Apostille & AIC ENIC/NARIC Guide (English Only)](${absolute('/en/countries/latvia')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, AIC recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Estonia X1 Visa, Apostille & Harno ENIC/NARIC Guide (English Only)](${absolute('/en/countries/estonia')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, Harno recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Costa Rica X1 Visa, Apostille & CONARE/CONESUP Guide (English Only)](${absolute('/en/countries/costa-rica')}): Mandatory X1/X2 visa via COVA San José, Hague Apostille, CONARE/CONESUP recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Panama X1 Visa, Apostille & UP/UTP Guide (English Only)](${absolute('/en/countries/panama')}): Mandatory X1/X2 visa via COVA Panama City, Hague Apostille, UP/UTP reválida, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Bolivia X1 Visa, Apostille & MINEDU/CEUB Guide (English Only)](${absolute('/en/countries/bolivia')}): Mandatory X1/X2 visa for mainland China, Hague Apostille, MINEDU/CEUB recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Jamaica X1 Visa, Apostille & UCJ Guide (English Only)](${absolute('/en/countries/jamaica')}): Mandatory X1/X2 visa for mainland China, Hague Apostille, UCJ accreditation, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Namibia X1 Visa, Apostille & NQA Guide (English Only)](${absolute('/en/countries/namibia')}): Mandatory X1/X2 visa via COVA Windhoek, Hague Apostille, NQA evaluation, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Botswana X1 Visa, Apostille & BQA Guide (English Only)](${absolute('/en/countries/botswana')}): Mandatory X1/X2 visa via COVA Gaborone, Hague Apostille, BQA evaluation, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Lebanon X1 Visa, Consular Chain & MEHE Guide (English Only)](${absolute('/en/countries/lebanon')}): Mandatory X1/X2 visa via COVA Beirut, non-Hague consular legalization, MEHE Equivalence, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Fiji X1 Visa, Apostille & HEC Fiji Guide (English Only)](${absolute('/en/countries/fiji')}): 30-day mutual exemption excludes degree study, Hague Apostille, HEC Fiji qualifications, CSC Type A/B, and direct .edu.cn portals.`,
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
