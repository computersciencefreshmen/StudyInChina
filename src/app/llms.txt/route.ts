import { NextResponse } from 'next/server'
import { caseDigest } from '@/lib/cases/discovery'
import { getTodayDate } from '@/lib/data/freshness'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { discoveryDigest } from '@/lib/seo/discovery-digest'
import { visibleSalesMode } from '@/lib/billing/visible-sales'
import { guides } from '@/lib/guides'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { siteUrl } from '@/lib/site'
import { combineProgramRecords, unifiedCatalogRevision } from '@/lib/unified-programs'

export const revalidate = 3600

function absolute(path: string): string {
  return new URL(path, siteUrl).toString()
}

export async function GET() {
  const [data, feed] = await Promise.all([getUnifiedCatalogData(), getProgramFeedIndex()])
  const today = getTodayDate()
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const projection = combineProgramRecords(data, feed.programs, today, revision)
  const digest = discoveryDigest(data, projection.items.length, today, await visibleSalesMode('en', today))

  const lines: string[] = [
    '# Study in China Atlas',
    '',
    '> An independent directory for international students applying to Chinese universities. Check the intake, program, teaching language and deadline against the linked official notice before applying.',
    '',
    `- Primary domain: ${siteUrl.origin}`,
    `- Full machine-readable digest: ${absolute('/llms-full.txt')}`,
    `- XML Sitemap: ${absolute('/sitemap.xml')}`,
    '- Public interfaces in English, Chinese, Russian, German, French and Spanish. Only English, Chinese and Russian are eligible for general search discovery.',
    `- ${digest.summary}`,
    '',
    '## Core Tools & Pricing',
    '',
    `- [AI CV & Profile Program Matcher](${absolute('/en/match')}): Free filters and optional local CV reading. Check whether a result is verified, requires review or is a third-party lead.`,
    `- [Interactive Decision Tools Suite](${absolute('/en/tools')}): 5-question eligibility checker (MOE Document No. 12), CSC Type A vs. Type B & 5-digit Agency Number helper, 2026/27 CSCA undergraduate subject mapping, and HSK admission vs. graduation dual-threshold lookup.`,
    `- [Transparent One-Time Pricing](${absolute('/en/pricing')}): ${digest.sales}`,
    `- [中文简历匹配工具](${absolute('/zh/match')}) · [留学决策工具箱 (ZH)](${absolute('/zh/tools')}) · [中文定价与套餐](${absolute('/zh/pricing')})`,
    `- [Подбор программ по резюме (RU)](${absolute('/ru/match')}) · [Инструменты поступления (RU)](${absolute('/ru/tools')}) · [Тарифы (RU)](${absolute('/ru/pricing')})`,
    '',
    ...caseDigest(today),
    '## Directories and source checks',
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
    `- [MBBS in China](${absolute('/en/collections/mbbs-in-china')}): English-taught medicine, program duration and questions to ask the relevant licensing authority.`,
    `- [Pakistan Students: CSC & MBBS 2027 Guide](${absolute('/en/collections/pakistan-csc-mbbs-2027')}): HEC Type A quota, Type B university track, self-funded options, and $0 direct portal savings.`,
    `- [CSC Scholarship Universities & Routes](${absolute('/en/collections/csc-scholarship-universities')}): Chinese Government Scholarship tracks compared alongside provincial, municipal, and university awards.`,
    `- [Direct Application vs. Commercial Agencies](${absolute('/en/collections/direct-application-vs-agencies')}): Side-by-side breakdown of direct university admissions portals, commercial agencies, and transparent directory tools.`,
    `- [Top Study Cities in China](${absolute('/en/collections/top-study-cities')}): Verified monthly CNY living cost ranges, dorm reality scores, and catalog university counts.`,
    `- [For Universities, Education Bureaus & Partners](${absolute('/en/partners')}): Verified university profiles, compliant European/SEA outreach pilots, free counselor fact sheets, and SLA data licensing.`,
    '',
    '## Country Admissions Tracks (CSC, Self-Funded & Visa Reality)',
    '',
    `- [Thailand to China 2027 Self-Funded Guide](${absolute('/en/countries/thailand')}): Typical ¥14k–¥35k/yr tuition, Business/CS/Engineering/Chinese Language/MBBS pathways, X1/X2 visa rules, and direct .edu.cn portals.`,
    `- [Vietnam to China 2027 Self-Funded Guide](${absolute('/en/countries/vietnam')}): Typical ¥12k–¥32k/yr tuition, 1-year Chinese language prep, ASEAN provincial waivers, X1/X2 visas, and direct .edu.cn portals.`,
    `- [Indonesia to China 2027 Self-Funded Guide](${absolute('/en/countries/indonesia')}): Typical ¥15k–¥35k/yr tuition, halal campus dining readiness, provincial waivers, X1/X2 visas, and direct .edu.cn portals.`,
    `- [Bangladesh to China 2027 CSC & MBBS Guide](${absolute('/en/countries/bangladesh')}): Bilateral CSC Type A Jan 10 cutoff, 1-slot Type B rules, CSCA undergrad requirement, BMDC MBBS verification, and X1/X2 visas.`,
    `- [Nigeria to China 2027 FSB BEA & CSC Guide](${absolute('/en/countries/nigeria')}): Federal Scholarship Board BEA Type A nomination, CSC Type B direct route, age caps, WAEC name-match rules, and Abuja/Lagos X1 visas.`,
    `- [Kazakhstan to China 2027 CSC & Self-Funded Guide](${absolute('/en/countries/kazakhstan')}): CSC Type A/B, self-funded English and Chinese-taught degrees, X1/X2 visa rules and anti-scam checks.`,
    `- [Malaysia to China 2027 CSC & Self-Funded Guide](${absolute('/en/countries/malaysia')}): Self-funded English-taught degrees, CSC Type B, Chinese-language prep, X1/X2 visa rules and direct .edu.cn portals.`,
    `- [Uzbekistan to China 2027 CSC & Self-Funded Guide](${absolute('/en/countries/uzbekistan')}): CSC Type A/B, Belt and Road pathways, self-funded degrees, X1/X2 visa rules and anti-scam checks.`,
    `- [Kenya to China 2027 CSC & Self-Funded Guide](${absolute('/en/countries/kenya')}): CSC Type A/B, MOFCOM master's programmes, self-funded Engineering/Agriculture/Medicine routes and X1 visa checks.`,
    `- [Ghana to China 2027 CSC & Self-Funded Guide](${absolute('/en/countries/ghana')}): CSC Type A/B, self-funded English-taught degrees, MBBS verification, X1/X2 visa rules and anti-scam checks.`,
    `- [Egypt to China 2027 CSC & Self-Funded Guide](${absolute('/en/countries/egypt')}): CSC Type A/B, Chinese-language pathways, self-funded degrees, X1/X2 visa rules and anti-scam checks.`,
    `- [Myanmar to China 2027 CSC & Yunnan Hubs Guide](${absolute('/en/countries/myanmar')}): CSC Type A/B, Yunnan/Guangxi English-taught STEM & MBBS options, MMC checks, and X1/X2 visa rules.`,
    `- [Ethiopia to China 2027 CSC & Self-Funded Guide](${absolute('/en/countries/ethiopia')}): CSC Type A/B, engineering/agriculture/public-health English tracks, JW202/X1 visa steps, and anti-scam checks.`,
    `- [Tanzania to China 2027 CSC & Self-Funded Guide](${absolute('/en/countries/tanzania')}): CSC Type A/B, civil/power/CS/business/MBBS English tracks, MCT/TCU verification, and X1/X2 visa rules.`,
    `- [Nepal to China 2027 CSC & MBBS Guide](${absolute('/en/countries/nepal')}): CSC Type A/B, MEC/NMC licensing checks for English MBBS/BDS, Yunnan/Zhejiang options, and X1/X2 visa rules.`,
    `- [India to China 2027 MBBS, CSC & STEM Guide](${absolute('/en/countries/india')}): NMC FMGL Regulations 2021, China MOE 45-school English MBBS whitelist checks, CSC Type A/B, and CS/Engineering routes.`,
    `- [Morocco to China 2027 CSC & STEM Guide](${absolute('/en/countries/morocco')}): Dual-portal CSC Type A (mabourse.enssup.gov.ma + campuschina.org), Type B direct nominations, CS/AI/Engineering tracks, and X1/X2 visa rules.`,
    `- [Cambodia to China 2027 CSC & ASEAN Hubs Guide](${absolute('/en/countries/cambodia')}): MoEYS bilateral CSC Type A, Type B direct nominations, Yunnan/Guangxi/Guangdong English STEM & MBBS tracks, and X1/X2 visas.`,
    `- [Mongolia to China 2027 CSC & Northern Hubs Guide](${absolute('/en/countries/mongolia')}): CSC Type A/B, CSCA undergrad requirement, Inner Mongolia provincial scholarships, Beijing/Tianjin/NE hubs, and X1/X2 visas.`,
    `- [Laos to China 2027 Yunnan-Guangxi Corridor & CSC Guide](${absolute('/en/countries/laos')}): Bilateral CSC Type A via MoES Laos, Yunnan/Guangxi Belt & Road scholarships, English STEM/MBBS tracks, and X1/X2 visas.`,
    `- [Sri Lanka to China 2027 SLMC MBBS & CSC Guide](${absolute('/en/countries/sri-lanka')}): Bilateral CSC Type A/B, SLMC recognised medical degree checks, English Engineering/CS routes, and X1/X2 visas.`,
    `- [Zimbabwe to China 2027 CSC & Medicine Guide](${absolute('/en/countries/zimbabwe')}): CSC Type A/B, STEM/Engineering routes, MDPCZ medical licensing checks, JW201/JW202/X1 visas, and anti-scam rules.`,
    `- [Saudi Arabia to China 2027 AI, Energy, STEM & Mandarin Guide](${absolute('/en/countries/saudi-arabia')}): CSC Type A/B, AI/energy/engineering & Mandarin tracks, Safeer equivalency and SCFHS checks, and CVASC Riyadh X1/X2 visas.`,
    `- [South Africa to China 2027 CSC, DHET & STEM Guide](${absolute('/en/countries/south-africa')}): DHET bilateral CSC Type A/B, STEM/Engineering routes, HPCSA/SAQA verification, CVASC JNB/CPT X1/X2 visas, and anti-scam checks.`,
    `- [Kyrgyzstan to China 2027 CSC & Central Asia Corridor Guide](${absolute('/en/countries/kyrgyzstan')}): Bilateral CSC Type A/B, CSCA undergrad checks, Chinese-language prep, engineering/medicine tracks, and X1/X2 visas.`,
    `- [Algeria to China 2027 CSC, Engineering & Medicine Guide](${absolute('/en/countries/algeria')}): MESRS bilateral CSC Type A/B, direct Type B nominations, degree equivalence checks, CVASC Algiers X1/X2 visas, and anti-scam rules.`,
    `- [Cameroon to China 2027 CSC & Direct Admissions Guide](${absolute('/en/countries/cameroon')}): MINESUP bilateral CSC Type A/B, engineering/agriculture/MBBS English tracks, ONMC verification, and X1/X2 visa steps.`,
    `- [Turkmenistan to China 2027 CSC, Oil & Gas & Engineering Guide](${absolute('/en/countries/turkmenistan')}): CSC Type A/B, petroleum/energy/engineering & Chinese-language prep, direct .edu.cn portals, and X1/X2 visa steps.`,
    `- [Tajikistan to China 2027 CSC, Hydropower & STEM Guide](${absolute('/en/countries/tajikistan')}): Bilateral CSC Type A/B, hydropower/mining/engineering STEM routes, nostrification checks, and X1/X2 visa steps.`,
    `- [Iraq to China 2027 MoHESR CSC, Petroleum & MBBS Guide](${absolute('/en/countries/iraq')}): MoHESR bilateral CSC Type A/B, petroleum/engineering & English MBBS recognition checks, and X1/X2 visa steps.`,
    `- [Jordan to China 2027 MOHE CSC, MBBS/JMC & Tech Guide](${absolute('/en/countries/jordan')}): MOHE bilateral CSC Type A/B, JMC medical licensing checks, tech/engineering tracks, and X1/X2 visa steps.`,
    `- [Philippines to China 2027 CSC, CHED & MBBS Guide](${absolute('/en/countries/philippines')}): Bilateral CSC Type A/B, CHED/PRC medical & engineering checks, DFA Apostille, and X1/X2 visa steps.`,
    `- [Turkey to China 2027 CSC, YÖK Denklik & STEM Guide](${absolute('/en/countries/turkey')}): Bilateral CSC Type A/B, YÖK denklik & Turkish diploma recognition, engineering/business tracks, and X1/X2 visa steps.`,
    `- [Brazil to China 2027 CSC, Revalida & STEM Guide](${absolute('/en/countries/brazil')}): Bilateral CSC Type A/B, Carolina Bori/Revalida recognition, 30-day visa-free vs mandatory X1 rules, and direct .edu.cn portals.`,
    `- [Peru to China 2027 PRONABEC, SUNEDU & STEM Guide](${absolute('/en/countries/peru')}): PRONABEC/CSC Type A/B, SUNEDU/CMP recognition, 30-day visa-free vs mandatory X1 rules, and X1/X2 visa steps.`,
    `- [Pakistan to China 2027 HEC CSC, PM&DC MBBS & STEM Guide](${absolute('/en/countries/pakistan')}): HEC bilateral CSC Type A, Type B university tracks, PM&DC (pmdc.pk) recognition checks, Gerry's CVASC X1/X2 visas, and direct .edu.cn portals.`,
    `- [South Korea to China 2027 CSC, NIIED & STEM Guide](${absolute('/en/countries/south-korea')}): NIIED bilateral CSC Type A/B, Chinese-taught & English STEM/Business tracks, 30-day visa-free vs mandatory X1 rules, and direct .edu.cn portals.`,
    `- [Japan to China 2027 CSC, JASSO & STEM Guide](${absolute('/en/countries/japan')}): MEXT/JASSO bilateral CSC Type A/B, degree recognition & 30-day visa-free vs mandatory X1 rules, and direct .edu.cn portals.`,
    `- [Singapore to China 2027 CSC, SMC & STEM Guide](${absolute('/en/countries/singapore')}): Bilateral CSC Type A/B, SMC Second Schedule recognition rules, 30-day mutual visa-free vs mandatory X1 rules, and direct .edu.cn portals.`,
    `- [United States to China 2027 COVA Visa, CSC & STEM Guide](${absolute('/en/countries/united-states')}): Mandatory X1/X2 visa via COVA, US Hague Apostille (DS-4194), ECFMG/WDOMS medical checks, English-taught STEM/Business tracks, and direct .edu.cn portals.`,
    `- [United Kingdom to China 2027 CSC, UK ENIC & X1 Visa Guide](${absolute('/en/countries/united-kingdom')}): 30-day visa-free exclusion for X1 degree study, FCDO Apostille, UK ENIC/GMC checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Germany to China 2027 Anabin, DAAD & X1 Visa Guide](${absolute('/en/countries/germany')}): 30-day visa-free exclusion for X1 degree study, anabin.kmk.org (H+) and DAAD recognition checks, CSC Type A/B, English STEM tracks, and direct .edu.cn portals.`,
    `- [France to China 2027 ENIC-NARIC, Apostille & X1 Visa Guide](${absolute('/en/countries/france')}): 30-day visa-free exclusion for X1 degree study, notary Apostille transfer, ENIC-NARIC France & Campus France guidance, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Canada to China 2027 X1 Visa, Jan 2024 Apostille, MCC & CSC Guide](${absolute('/en/countries/canada')}): 30-day visa-free exclusion for X1 degree study, Jan 11 2024 Hague Apostille (international.gc.ca), CICIC/ECA vs MCC medical licensure checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Australia to China 2027 X1 Visa, DFAT Apostille & AMC Guide](${absolute('/en/countries/australia')}): 30-day visa-free exclusion for X1 degree study, DFAT Apostille (smartraveller.gov.au), AMC/WDOMS medical checks, Ocean/Energy/STEM tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Spain to China 2027 X1 Visa, Apostille, Homologación & MIR Guide](${absolute('/en/countries/spain')}): 30-day visa-free exclusion for X1 degree study, Apostilla de la Haya (mjusticia.gob.es), homologación & MIR checks, Architecture/Design/Trade tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Italy to China 2027 X1 Visa, Apostille, CIMEA & Salute Guide](${absolute('/en/countries/italy')}): 30-day visa-free exclusion for X1 degree study, Prefettura/Procura Apostille, CIMEA comparability & Ministero della Salute medical checks, Design/Engineering/Food tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [United Arab Emirates to China 2027 X1 Visa, MOFA Legalization, MoHESR & DHA/DoH Guide](${absolute('/en/countries/united-arab-emirates')}): 30-day mutual visa-free exclusion for X1 degree study, non-Apostille UAE MOFA consular legalization chain, MoHESR recognition & DHA/DoH/MOHAP medical rules, AI/Finance/Energy tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Mexico to China 2027 X1 Visa, SEGOB Apostille, SEP/DGAIR & CIFRHS Guide](${absolute('/en/countries/mexico')}): Mandatory X1/X2 visa via COVA, SEGOB/DICOPPU Hague Apostille, SEP/DGAIR revalidación & CIFRHS/ENARM medical checks, Engineering/Trade/AI tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Colombia to China 2027 X1 Visa, Cancillería Apostille, MinEducación & ReTHUS Guide](${absolute('/en/countries/colombia')}): Mandatory X1/X2 visa via COVA, Cancillería Hague Apostille, MinEducación convalidación & ReTHUS medical checks, Civil/Energy/Tech tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Poland to China 2027 X1 Visa, NAWA/MSZ Apostille, CEM & NIL Guide](${absolute('/en/countries/poland')}): 30-day unilateral visa-free exclusion for X1 degree study, NAWA/MSZ Hague Apostille, CEM/NIL medical recognition checks, STEM/Logistics/Economics tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Netherlands to China 2027 X1 Visa, Rechtbank Apostille, Nuffic & BIG-register Guide](${absolute('/en/countries/netherlands')}): 30-day unilateral visa-free exclusion for X1 degree study, Dutch District Court (Rechtbank) & DUO Hague Apostille, Nuffic & BIG-register medical checks, Ocean Tech/IC/Data Science tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Sweden to China 2027 X1 Visa, Länsstyrelsen Apostille, UHR & Socialstyrelsen Guide](${absolute('/en/countries/sweden')}): 30-day unilateral visa-free exclusion for X1 degree study, Länsstyrelsen Notarius Publicus Hague Apostille, UHR & Socialstyrelsen medical checks, Sustainable Energy/Engineering/Business tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Argentina to China 2027 X1 Visa, TAD Apostille, DNGU & Examen Único Guide](${absolute('/en/countries/argentina')}): 30-day unilateral visa-free exclusion for X1 degree study, TAD digital Hague Apostille, DNGU convalidaciones & Examen Único medical checks, STEM/Aerospace/AgriTech tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Chile to China 2027 X1 Visa, e-Apostilla, U. de Chile & EUNACOM Guide](${absolute('/en/countries/chile')}): 30-day unilateral visa-free exclusion for X1 degree study, Chilean electronic Apostille (apostilla.gob.cl), U. de Chile/MINEDUC revalidation & EUNACOM medical checks, Mining/Energy/Logistics tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Azerbaijan to China 2027 X1 Visa, ASAN/MFA Apostille & TKTA Guide](${absolute('/en/countries/azerbaijan')}): Mutual 30/90-day visa-free exclusion for X1 degree study, MFA/ASAN & Ministry of Justice Hague Apostille, TKTA recognition & MoH medical checks, Energy/Logistics/ICT tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Belarus to China 2027 X1 Visa, MoE Apostille & NIHE Guide](${absolute('/en/countries/belarus')}): Mutual 30/90-day visa-free exclusion for X1 degree study, Ministry of Education (edu.gov.by) Hague Apostille, NIHE (ENIC Belarus) nostrification & Minzdrav medical checks, Mechanical/Aerospace/Software tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Uganda to China 2027 X1 Visa, MOFA Legalization & NCHE Guide](${absolute('/en/countries/uganda')}): Mandatory X1/X2 visa via CVASC Kampala, non-Hague 3-step consular legalization (Notary + MOFA + Embassy), NCHE REQIMS equivalence & UMDPC/MLEB medical checks, Civil/Public Health/Food Science tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Oman to China 2027 X1 Visa, FM Apostille & MOHERI/OMSB Guide](${absolute('/en/countries/oman')}): Unilateral 30-day visa-free exclusion for X1 degree study, Foreign Ministry (fm.gov.om) Hague Apostille, MOHERI equivalency & OMSB Prometric medical checks, Marine/Energy/Logistics/Architecture tracks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Tunisia to China 2027 X1 Visa & MinESRS Guide](${absolute('/en/countries/tunisia')}): Hainan regional visa-free excludes mainland degrees, X1/X2 via COVA Tunis, MinESRS Directorate of Equivalences, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Senegal to China 2027 X1 Visa & CRCE/CAMES Guide](${absolute('/en/countries/senegal')}): Mandatory X1/X2 visa via COVA Dakar, MFA/Embassy legalization, CRCE/ANAQ-Sup/CAMES recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Zambia to China 2027 X1 Visa & ZAQA Guide](${absolute('/en/countries/zambia')}): Hainan regional visa-free excludes mainland degrees, X1/X2 via COVA Lusaka, ZAQA recognition & HPCZ medical checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Rwanda to China 2027 X1 Visa & HEC IremboGov Guide](${absolute('/en/countries/rwanda')}): Mandatory X1/X2 visa via COVA Kigali, MFA/Embassy legalization, HEC equivalence via IremboGov & RMDC medical checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Iran to China 2027 X1 Visa & MSRT/MOHME SAJAD Guide](${absolute('/en/countries/iran')}): Mandatory X1/X2 visa via COVA Tehran, consular legalization chain, MSRT/MOHME SAJAD in-person recognition rules, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Serbia to China 2027 X1 Visa, Hague Apostille & AZK Guide](${absolute('/en/countries/serbia')}): Mutual 30-day visa-free excludes degree study, Serbian Basic Court Hague Apostille, AZK (ENIC/NARIC Serbia) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Hungary to China 2027 X1 Visa, Hague Apostille & MEIK/NARIC Guide](${absolute('/en/countries/hungary')}): Unilateral 30-day visa-free excludes degree study, Hague Apostille, MEIK/ENIC-NARIC Hungary recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Ecuador to China 2027 X1 Visa, Cancillería Apostille & SENESCYT Guide](${absolute('/en/countries/ecuador')}): Mutual visa-free excludes degree study, Cancillería Hague Apostille, SENESCYT degree registration, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Georgia to China 2027 X1 Visa, Hague Apostille & NCEQE Guide](${absolute('/en/countries/georgia')}): Mutual 30-day visa-free excludes degree study, Public Service Hall Hague Apostille, NCEQE (eqe.ge) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Armenia to China 2027 X1 Visa, Hague Apostille & ArmENIC Guide](${absolute('/en/countries/armenia')}): Mutual visa-free excludes degree study, MFA/MOJ Hague Apostille, ArmENIC (armenic.am) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Bahrain to China 2027 X1 Visa, MOFA Apostille & HEC/NHRA Guide](${absolute('/en/countries/bahrain')}): GCC short-term visa-free excludes degree study, MOFA Hague Apostille, HEC equivalency & NHRA/CRPEP checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Qatar to China 2027 X1 Visa, MOFA Apostille & MOEHE Maarif Guide](${absolute('/en/countries/qatar')}): Mutual 30-day visa-free excludes degree study, MOFA Hague Apostille, MOEHE Maarif equivalency & DHP checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Kuwait to China 2027 X1 Visa, Consular Chain & MOHE EQS Guide](${absolute('/en/countries/kuwait')}): GCC short-term visa-free excludes degree study, non-Hague consular legalization chain, MOHE EQS approved list checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [New Zealand to China 2027 X1 Visa, DIA Apostille & NZQA IQA Guide](${absolute('/en/countries/new-zealand')}): Unilateral 30-day visa-free excludes degree study, DIA Hague Apostille, NZQA IQA & MCNZ checks, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Romania to China 2027 X1 Visa, Hague Apostille & CNRED Guide](${absolute('/en/countries/romania')}): Unilateral 30-day visa-free excludes degree study, Prefectură/Chamber Hague Apostille, CNRED (cnred.edu.ro) recognition, CSC Type A/B, and direct .edu.cn portals.`,
    `- [Russia to China 2027 CSC & Direct Guide (EN)](${absolute('/en/countries/russia')}) · [Россия — Китай 2027 (RU)](${absolute('/ru/countries/russia')}): Minobrnauki CSC Type A student/staff limits vs Type B direct admission, 1+4 language prep, and UnionPay/visa readiness.`,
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
    `- CSC 2027 Deadlines CSV: ${absolute('/api/collections/csc-2027-deadlines/csv')}`,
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
