import 'server-only'

import { isCurrentOfficialReferenceTuition } from '@/lib/data/admission'
import { getDeadlineUrgency, type DeadlineUrgency } from '@/lib/data/deadline-urgency'
import { formatDate, formatTuition, localize } from '@/lib/data/format'
import { getCatalogData } from '@/lib/data/load'
import { getDataReleaseDate } from '@/lib/data/release'
import { getMessages } from '@/i18n/messages'
import { parseProgramCatalogFilters, selectProgramCatalogItems } from '@/lib/program-catalog'
import { collectedDisplayName, officialDisplayName } from '@/lib/program-display-name'
import { getProgramFeedIndex } from '@/lib/program-feed'
import {
  combineProgramRecords,
  unifiedCatalogRevision,
  type CollectedProgramItem,
} from '@/lib/unified-programs'

export const SEA_COUNTRY_SLUGS = ['thailand', 'vietnam', 'indonesia'] as const
export type SeaCountrySlug = (typeof SEA_COUNTRY_SLUGS)[number]

export function isSeaCountrySlug(value: string): value is SeaCountrySlug {
  return (SEA_COUNTRY_SLUGS as readonly string[]).includes(value)
}

export interface SeaCountryFaq {
  question: string
  answer: string
}

export interface SeaCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface SeaCountryProfile {
  slug: SeaCountrySlug
  countryName: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  description: string
  quickAnswer: string
  stats: [string, string, string, string]
  statLabels: [string, string, string, string]
  trackComparisonRows: Array<[string, string, string, string]>
  antiScamChecklist: string[]
  officialSources: SeaCountryOfficialSource[]
  faqs: SeaCountryFaq[]
  alertTargetLabel: string
}

const SEA_COUNTRY_PROFILES: Record<SeaCountrySlug, SeaCountryProfile> = {
  thailand: {
    slug: 'thailand',
    countryName: 'Thailand',
    metaTitle: 'Study in China from Thailand (2027): Self-Funded Costs, Tracks & X1 Visa Guide',
    metaDescription:
      'English-language 2027 guide for ~34,000 Thai students studying in China: self-funded tuition (¥14k–¥35k/yr), Business/CS/Engineering/Chinese Language/MBBS routes, X1/X2 visas, and direct .edu.cn admissions.',
    eyebrow: 'Southeast Asia Country Track · English Only',
    title: 'Thailand to China: 2027 Self-Funded & Tuition-Waiver Pathways',
    description:
      'Compare affordable English-taught degrees, 1-year Chinese language prep, provincial waivers, and direct university portal rules for Thai applicants.',
    quickAnswer:
      'Around 34,000 Thai students study in China each year, with strong demand for self-funded Business, Computer Science, Engineering, Chinese Language/TCSOL, and English-taught MBBS tracks. Expect tuition of roughly ¥14,000–¥35,000/year at tier-1 and tier-2 public universities plus ¥1,800–¥3,200/month for campus dorms and living outside Beijing/Shanghai. Apply directly on official .edu.cn portals ($0 agent fee), use JW201/JW202 forms for X1 visas (>180 days) or X2 visas (≤180 days), and verify HSK 4 graduation rules early.',
    stats: ['~34,000', '¥14k–¥35k/yr', 'X1 (>180d) / X2', '$0 Portal Fee'],
    statLabels: [
      'Thai students in China (est.)',
      'Typical annual tuition range',
      'Student visa categories',
      'Direct .edu.cn portal markup',
    ],
    trackComparisonRows: [
      [
        '1. Self-Funded English Bachelor / Master',
        'Thai high-school or bachelor graduates with IELTS 6.0 / TOEFL 80+',
        '¥18,000–¥35,000/yr tuition + ¥1,800–¥3,200/mo living in tier-2 hubs',
        'Apply directly on university .edu.cn portals; check HSK 4 exit rule before graduation',
      ],
      [
        '2. Chinese-Taught Degree + 1-Yr Language Prep',
        'Students targeting Business, Trade, or Chinese-taught Engineering',
        '¥12,000–¥22,000/yr language year; ¥16,000–¥28,000/yr degree tuition',
        'Reach HSK 4 (180+) or HSK 5 before degree entry; verify CSCA if applying for undergrad',
      ],
      [
        '3. Provincial & University Tuition Waivers',
        'Strong GPA Thai applicants hedging beyond competitive national quotas',
        '50%–100% tuition waiver + optional dorm subsidy in Jiangsu, Zhejiang, Sichuan, Guangxi',
        'Can apply to multiple universities concurrently between Jan and May 2027',
      ],
      [
        '4. CSC Type A / Type B Full Scholarship',
        'Top-ranked Thai Master’s, PhD, or bilateral embassy nominees',
        'Full tuition + dorm + ¥2,500–¥3,500/mo stipend ($0 application on campuschina.org)',
        'Strictly 1 active Type B slot; confirm 5-digit Agency Number directly on .edu.cn',
      ],
    ],
    antiScamChecklist: [
      'Pay tuition and deposits only to the official university bank account listed on an `.edu.cn` domain—never wire fees to personal or third-party agent accounts.',
      'Confirm whether your study duration requires an X1 visa (>180 days, needing JW201/JW202 + Residence Permit registration within 30 days of arrival) or an X2 visa (≤180 days).',
      'For English-taught MBBS or Bachelor degrees, verify both Medical Council of Thailand recognition (if clinical medicine) and China MOE’s mandatory HSK 4 graduation standard.',
      'Check if your target undergraduate program requires 2026/27 CSCA exam scores before formal admission.',
      'Prepare notarized/legalized high school or bachelor transcripts, non-criminal record, and Foreigner Physical Examination Form well ahead of March–June deadlines.',
    ],
    officialSources: [
      {
        title: 'China Scholarship Council Official Portal (CSC)',
        publisher: 'China Scholarship Council',
        url: 'https://www.campuschina.org/',
      },
      {
        title: 'National Immigration Administration — X1/X2 Visa & Residence Rules',
        publisher: 'National Immigration Administration of China',
        url: 'https://en.nia.gov.cn/',
      },
      {
        title: 'CHSI — China Higher Education Student Information & Credential Verification',
        publisher: 'Ministry of Education of China',
        url: 'https://www.chsi.com.cn/en/',
      },
      {
        title: 'Embassy of the People’s Republic of China in the Kingdom of Thailand',
        publisher: 'Chinese Embassy in Thailand',
        url: 'http://th.china-embassy.gov.cn/eng/',
      },
    ],
    faqs: [
      {
        question: 'How much does self-funded study in China cost for Thai students?',
        answer:
          'At public Chinese universities outside Beijing and Shanghai, self-funded tuition typically ranges from ¥14,000 to ¥35,000 per academic year, with on-campus dorms and living expenses averaging ¥1,800–¥3,200 per month.',
      },
      {
        question: 'Which majors are most popular for Thai applicants to China?',
        answer:
          'Thai students most frequently choose International Business, E-Commerce, Computer Science, Engineering, Chinese Language / TCSOL, and English-taught MBBS programs.',
      },
      {
        question: 'Do Thai students need an agent to apply to Chinese universities?',
        answer:
          'No. Official university portals on `.edu.cn` domains accept direct international applications, and CSC applications on `campuschina.org` cost $0 to submit.',
      },
      {
        question: 'What is the difference between X1 and X2 visas for China?',
        answer:
          'An X1 visa is required for degree or long-term study exceeding 180 days (and must be converted to a Residence Permit within 30 days of arrival in China), while X2 covers short-term study of 180 days or less.',
      },
      {
        question: 'Can Thai students work part-time while studying in China?',
        answer:
          'Foreign students cannot take unauthorized off-campus employment. Paid internships or on-campus work-study require prior approval from both the university international office and the local Exit-Entry Administration.',
      },
    ],
    alertTargetLabel: 'Thailand 2027 Self-Funded & Tuition Waiver Updates',
  },

  vietnam: {
    slug: 'vietnam',
    countryName: 'Vietnam',
    metaTitle: 'Study in China from Vietnam (2027): Self-Funded Tuition, Majors & X1 Visa Guide',
    metaDescription:
      'English-language 2027 guide for ~28,000 Vietnamese students in China: affordable tuition (¥12k–¥32k/yr), Chinese Language + degree pathways, CS/Business/Engineering/MBBS, X1/X2 visas & direct .edu.cn portals.',
    eyebrow: 'Southeast Asia Country Track · English Only',
    title: 'Vietnam to China: 2027 Self-Funded & Scholarship Pathways',
    description:
      'Explore direct-entry English degrees, 1-year Chinese language prep, border-province waivers, and verified 2027 admission checklists for Vietnamese students.',
    quickAnswer:
      'Approximately 28,000 Vietnamese students study across China, favoring Business, International Trade, Computer Science, Engineering, Chinese Language, and Medical tracks. Self-funded tuition at public universities commonly runs ¥12,000–¥32,000/year, with living costs of ¥1,800–¥3,000/month in major regional hubs such as Guangzhou, Nanning, Kunming, Wuhan, Nanjing, and Xi’an. Apply directly through `.edu.cn` university admissions portals without agency markups, prepare JW201/JW202 documents for an X1 (>180 days) or X2 (≤180 days) visa, and verify HSK and CSCA rules early.',
    stats: ['~28,000', '¥12k–¥32k/yr', 'X1 (>180d) / X2', '$0 Portal Fee'],
    statLabels: [
      'Vietnamese students in China (est.)',
      'Typical annual tuition range',
      'Student visa categories',
      'Direct .edu.cn portal markup',
    ],
    trackComparisonRows: [
      [
        '1. Self-Funded English Bachelor / Master',
        'Vietnamese graduates with IELTS 6.0+ / TOEFL 80+ targeting CS, Engineering, Business',
        '¥16,000–¥32,000/yr tuition + ¥1,800–¥3,000/mo living in regional hubs',
        'Apply directly on university .edu.cn portals; complete HSK 4 before graduation for Bachelor/MBBS',
      ],
      [
        '2. 1-Year Chinese Language + Degree Track',
        'High school / university grads building HSK 4–5 before degree study',
        '¥12,000–¥20,000/yr language tuition; lower degree tuition in Chinese-taught majors',
        'Pass HSK 4 (180+) or HSK 5 before formal degree transition; check CSCA subject rules',
      ],
      [
        '3. Guangxi / Yunnan / Provincial Waivers',
        'Vietnamese applicants targeting ASEAN-linked provincial & university scholarships',
        'Full or partial tuition waiver + dorm allowance in ASEAN-focused provinces & tier-2 cities',
        'Watch Jan–May municipal/provincial deadlines; combine multiple direct applications',
      ],
      [
        '4. Bilateral MOET / CSC Type A & Type B',
        'Top-GPA Vietnamese candidates seeking full tuition + dorm + monthly stipend',
        'Full CSC coverage + ¥2,500–¥3,500/mo stipend ($0 portal fee)',
        'Track MOET Type A bilateral calls early; Type B allows strictly 1 active university slot',
      ],
    ],
    antiScamChecklist: [
      'Verify every university admission notice and bank wire instruction directly on an `.edu.cn` domain; never pay "guaranteed seat" deposits to brokers.',
      'Check X1 (>180 days, requires JW201/JW202 + Residence Permit within 30 days) vs. X2 (≤180 days) requirements with the Chinese Visa Application Service Center in Hanoi, Da Nang, or Ho Chi Minh City.',
      'If applying for undergraduate CSC or top C9/985 bachelor tracks in 2026/27, confirm mandatory CSCA exam subjects and exam language on the university portal.',
      'Translate and notarize Vietnamese transcripts, diplomas, and non-criminal records into English or Chinese per the university’s exact checklist.',
      'Confirm whether the university requires HSK 4 (Bachelor/MBBS) or HSK 3 (Master/PhD) prior to graduation even for English-taught programs.',
    ],
    officialSources: [
      {
        title: 'China Scholarship Council Official Portal (CSC)',
        publisher: 'China Scholarship Council',
        url: 'https://www.campuschina.org/',
      },
      {
        title: 'National Immigration Administration — Study Visa & Residence Permit Guide',
        publisher: 'National Immigration Administration of China',
        url: 'https://en.nia.gov.cn/',
      },
      {
        title: 'CHSI — China Higher Education Credential Verification',
        publisher: 'Ministry of Education of China',
        url: 'https://www.chsi.com.cn/en/',
      },
      {
        title: 'Embassy of the People’s Republic of China in Vietnam',
        publisher: 'Chinese Embassy in Vietnam',
        url: 'http://vn.china-embassy.gov.cn/eng/',
      },
    ],
    faqs: [
      {
        question: 'What is a realistic annual budget for Vietnamese self-funded students in China?',
        answer:
          'In affordable hubs such as Wuhan, Xi’an, Chengdu, Kunming, or Nanning, combined tuition (¥12,000–¥32,000/yr) and dorm/living costs (¥1,800–¥3,000/mo) typically total ¥34,000–¥68,000 per year.',
      },
      {
        question: 'Are ASEAN / border-province scholarships available to Vietnamese students?',
        answer:
          'Yes. Several provinces including Guangxi, Yunnan, Jiangsu, and Zhejiang offer provincial or university tuition-waiver scholarships for ASEAN nationals alongside national CSC Type A/B awards.',
      },
      {
        question: 'Can I switch from a 1-year Chinese language program into a Bachelor’s or Master’s degree?',
        answer:
          'Yes, provided you achieve the target program’s HSK threshold (commonly HSK 4 ≥ 180 for STEM or HSK 5 ≥ 180–210 for Humanities/Business) and submit any required CSCA scores for undergraduate admission.',
      },
      {
        question: 'How do Vietnamese students apply without paying middleman fees?',
        answer:
          'Submit directly through each university’s official `.edu.cn` international admissions portal and pay only published application fees directly to the university.',
      },
      {
        question: 'What happens after arriving in China on an X1 student visa?',
        answer:
          'You must register your temporary residence and apply for a Foreigner’s Residence Permit for Study at the local Public Security Bureau within 30 days of entry.',
      },
    ],
    alertTargetLabel: 'Vietnam 2027 Self-Funded & ASEAN Scholarship Updates',
  },

  indonesia: {
    slug: 'indonesia',
    countryName: 'Indonesia',
    metaTitle: 'Study in China from Indonesia (2027): Self-Funded Costs, Tracks & X1 Visa Guide',
    metaDescription:
      'English-language 2027 guide for ~18,000 Indonesian students studying in China: self-funded tuition (¥15k–¥35k/yr), CS/Business/Engineering/MBBS/TCSOL routes, campus life, X1/X2 visas, and direct .edu.cn portals.',
    eyebrow: 'Southeast Asia Country Track · English Only',
    title: 'Indonesia to China: 2027 Self-Funded & Scholarship Pathways',
    description:
      'Compare English-taught degrees, Chinese language tracks, provincial tuition waivers, and verified campus cost & visa checklists for Indonesian applicants.',
    quickAnswer:
      'Around 18,000 Indonesian students pursue degrees and language programs in China, led by Business, Computer Science, Engineering, MBBS, and Chinese Language / TCSOL. Self-funded tuition at public universities typically ranges from ¥15,000 to ¥35,000/year, with living costs of ¥2,000–¥3,200/month in cities with well-established Muslim/halal dining infrastructure such as Beijing, Shanghai, Xi’an, Wuhan, Guangzhou, and Kunming. Apply directly on `.edu.cn` portals ($0 agent fee), use JW201/JW202 for X1 (>180 days) or X2 (≤180 days) visas, and plan for HSK 4 graduation rules.',
    stats: ['~18,000', '¥15k–¥35k/yr', 'X1 (>180d) / X2', '$0 Portal Fee'],
    statLabels: [
      'Indonesian students in China (est.)',
      'Typical annual tuition range',
      'Student visa categories',
      'Direct .edu.cn portal markup',
    ],
    trackComparisonRows: [
      [
        '1. Self-Funded English Bachelor / Master',
        'Indonesian graduates with IELTS 6.0+ / TOEFL 80+ in CS, Engineering, or Business',
        '¥18,000–¥35,000/yr tuition + ¥2,000–¥3,200/mo living (halal canteens on major campuses)',
        'Apply directly on .edu.cn portals; clear HSK 4 before graduation for undergrad/MBBS',
      ],
      [
        '2. Chinese-Taught + 1-Yr Language Foundation',
        'Students aiming for Mandarin fluency alongside Commerce, Engineering, or TCSOL',
        '¥14,000–¥22,000/yr language prep; ¥16,000–¥28,000/yr degree tuition',
        'Requires HSK 4 (180+) or HSK 5 at degree entry; verify CSCA for 2026/27 undergrad',
      ],
      [
        '3. Provincial / University Freshman Waivers',
        'Strong SMA / S1 graduates looking to reduce out-of-pocket tuition',
        '50%–100% tuition reduction + dorm support across Zhejiang, Jiangsu, Hubei, Shaanxi',
        'Apply concurrently to multiple participating universities between Dec and May',
      ],
      [
        '4. CSC Type A / Type B Full Scholarship',
        'High-achieving Indonesian S2/S3 or bilateral embassy-nominated candidates',
        'Full tuition + dorm + ¥2,500–¥3,500/mo stipend ($0 portal fee on campuschina.org)',
        'Type B strictly limits applicants to 1 active university; prepare supervisor outreach early',
      ],
    ],
    antiScamChecklist: [
      'Use only official `.edu.cn` admissions systems and pay fees strictly to university institutional bank accounts—reject "guaranteed CSC" agency packages.',
      'Check X1 (>180 days, requiring JW201/JW202 + Residence Permit within 30 days) vs. X2 (≤180 days) visa rules at the Chinese Visa Application Center in Jakarta, Surabaya, Medan, or Denpasar.',
      'Confirm halal canteen availability and on-campus international dormitory allocation windows before paying an enrollment deposit.',
      'If targeting medical degrees (MBBS), verify Indonesia KKI / Konsil Kedokteran Indonesia equivalency rules alongside MOE’s HSK 4 clinical/graduation standard.',
      'Verify 2026/27 CSCA exam requirements if applying for undergraduate scholarships or top C9/985 bachelor tracks.',
    ],
    officialSources: [
      {
        title: 'China Scholarship Council Official Portal (CSC)',
        publisher: 'China Scholarship Council',
        url: 'https://www.campuschina.org/',
      },
      {
        title: 'National Immigration Administration — Student Visas & Residence Permits',
        publisher: 'National Immigration Administration of China',
        url: 'https://en.nia.gov.cn/',
      },
      {
        title: 'CHSI — China Higher Education Credential Verification',
        publisher: 'Ministry of Education of China',
        url: 'https://www.chsi.com.cn/en/',
      },
      {
        title: 'Embassy of the People’s Republic of China in Indonesia',
        publisher: 'Chinese Embassy in Indonesia',
        url: 'http://id.china-embassy.gov.cn/eng/',
      },
    ],
    faqs: [
      {
        question: 'How much does it cost for Indonesian students to self-fund a degree in China?',
        answer:
          'Public Chinese universities typically charge ¥15,000–¥35,000/year for English- or Chinese-taught degrees, while dormitories and daily living cost roughly ¥2,000–¥3,200/month in cities like Xi’an, Wuhan, Nanjing, and Kunming.',
      },
      {
        question: 'Do Chinese university campuses provide halal food options?',
        answer:
          'Yes. Almost all major Chinese public universities operate dedicated halal (Qingzhen / 清真) campus canteens, especially in cities such as Beijing, Xi’an, Shanghai, Wuhan, Guangzhou, and Kunming.',
      },
      {
        question: 'What documents do Indonesian applicants need for direct .edu.cn admission?',
        answer:
          'Typically a valid passport (≥12 months), SMA/S1 diploma and notarized transcripts, IELTS/TOEFL or HSK certificate, Foreigner Physical Examination Form, non-criminal record certificate, and study plan.',
      },
      {
        question: 'Does English-taught study in China still require HSK before graduation?',
        answer:
          'Yes. China’s MOE Quality Standards require HSK Level 4 before graduation for English-taught Bachelor’s/MBBS students and HSK Level 3 for English-taught Master’s/PhD graduates.',
      },
      {
        question: 'Should Indonesian applicants use education agents to apply for CSC?',
        answer:
          'No. Official CSC applications on `campuschina.org` are free ($0), and paying an agency does not unlock extra quota or guaranteed admission.',
      },
    ],
    alertTargetLabel: 'Indonesia 2027 Self-Funded & Tuition Waiver Updates',
  },
}

export function getSeaCountryProfile(slug: SeaCountrySlug): SeaCountryProfile {
  return SEA_COUNTRY_PROFILES[slug]
}

export interface SeaReviewedProgramRow {
  id: string
  slug: string
  name: string
  degreeLabel: string
  universityName: string
  cityName: string | null
  tuition: string
  closesOn: string | null
  urgency: DeadlineUrgency
  portalUrl: string
}

export interface SeaFeaturedUniversityRow {
  slug: string
  name: string
  cityName: string | null
  officialUrl: string
  atlasHref: string
  verifiedAt: string
}

export interface SeaCollectedLeadRow {
  id: string
  name: string
  schoolName: string
  provider: string
  tuition: string | null
  href: string
  sourceUrl: string | null
}

export interface SeaCountryTrackData {
  releaseDate: string
  reviewedCount: number
  collectedAffordableCount: number
  reviewedPrograms: SeaReviewedProgramRow[]
  featuredUniversities: SeaFeaturedUniversityRow[]
  collectedLeads: SeaCollectedLeadRow[]
}

export async function getSeaCountryTrackData(
  slug: SeaCountrySlug,
  today: string,
): Promise<SeaCountryTrackData> {
  const [data, feed] = await Promise.all([getCatalogData(), getProgramFeedIndex()])
  const messages = getMessages('en')
  const releaseDate = getDataReleaseDate(data)
  const citiesById = new Map(data.cities.map((c) => [c.id, c]))

  const periodLabels = {
    program: messages.programs.tuitionProgram,
    semester: messages.programs.tuitionSemester,
    'academic-year': messages.programs.tuitionAcademicYear,
    month: messages.programs.tuitionMonth,
    other: messages.programs.tuitionOther,
  }

  const allEnglishReviewed = selectProgramCatalogItems(
    data,
    parseProgramCatalogFilters({ language: 'English' }),
    today,
  )

  const affordableMatches = allEnglishReviewed.filter(({ cycle }) => {
    if (!cycle || cycle.tuitionCny === null) return false
    const validStatus =
      cycle.tuitionStatus === 'confirmed' || isCurrentOfficialReferenceTuition(cycle, today)
    return validStatus && cycle.tuitionCny <= 25_000
  })

  const selectedRaw = (affordableMatches.length >= 6 ? affordableMatches : allEnglishReviewed).slice(
    0,
    18,
  )

  const reviewedPrograms: SeaReviewedProgramRow[] = await Promise.all(
    selectedRaw.map(async ({ program, university, cycle }) => {
      const city = citiesById.get(university.cityId)
      const name = await officialDisplayName(program, university, 'en')
      const ref = cycle && isCurrentOfficialReferenceTuition(cycle, today)
      const tuition =
        cycle?.tuitionCny != null && (cycle.tuitionStatus === 'confirmed' || ref)
          ? formatTuition(
              cycle,
              'en',
              periodLabels[cycle.tuitionPeriod || 'other'],
              messages.common.unknown,
            )
          : messages.common.unknown

      return {
        id: program.id,
        slug: program.slug,
        name,
        degreeLabel: program.degreeLevel,
        universityName: localize(university.name, 'en'),
        cityName: city ? localize(city.name, 'en') : null,
        tuition,
        closesOn: cycle?.closesOn ?? null,
        urgency: getDeadlineUrgency(cycle?.closesOn, today, 'en'),
        portalUrl:
          program.applyUrl || program.programUrl || university.admissionsUrl || university.officialUrl,
      }
    }),
  )

  const countryUniversityPreference: Record<SeaCountrySlug, readonly string[]> = {
    thailand: [
      'sun-yat-sen-university',
      'zhejiang-university',
      'nanjing-university',
      'wuhan-university',
      'sichuan-university',
      'xian-jiaotong-university',
      'xiamen-university',
      'fudan-university',
    ],
    vietnam: [
      'sun-yat-sen-university',
      'wuhan-university',
      'sichuan-university',
      'zhejiang-university',
      'nanjing-university',
      'chongqing-university',
      'xian-jiaotong-university',
      'tianjin-university',
    ],
    indonesia: [
      'tsinghua-university',
      'fudan-university',
      'zhejiang-university',
      'wuhan-university',
      'xian-jiaotong-university',
      'sun-yat-sen-university',
      'sichuan-university',
      'beijing-language-and-culture-university',
    ],
  }

  const preferredOrder = new Map(
    countryUniversityPreference[slug].map((uSlug, idx) => [uSlug, idx]),
  )

  const featuredUniversities: SeaFeaturedUniversityRow[] = [...data.universities]
    .filter((u) => (u.featured || preferredOrder.has(u.slug)) && u.officialUrl.startsWith('https://'))
    .sort((a, b) => {
      const aRank = preferredOrder.get(a.slug) ?? 999
      const bRank = preferredOrder.get(b.slug) ?? 999
      if (aRank !== bRank) return aRank - bRank
      return (a.name.en ?? a.slug).localeCompare(b.name.en ?? b.slug)
    })
    .slice(0, 10)
    .map((u) => {
      const city = citiesById.get(u.cityId)
      return {
        slug: u.slug,
        name: localize(u.name, 'en'),
        cityName: city ? localize(city.name, 'en') : null,
        officialUrl: u.admissionsUrl || u.officialUrl,
        atlasHref: `/en/universities/${u.slug}`,
        verifiedAt: formatDate(u.verifiedAt, 'en', u.verifiedAt),
      }
    })

  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const projection = combineProgramRecords(data, feed.programs, today, revision)
  const collectedEnglish = projection.items.filter(
    (item): item is CollectedProgramItem =>
      'collected' in item
      && item.languages.includes('English')
      && /\b(business|computer|engineering|mbbs|medicine|economics|trade|chinese)\b/i.test(
        item.collected.name,
      ),
  )

  const collectedLeads: SeaCollectedLeadRow[] = await Promise.all(
    collectedEnglish.slice(0, 10).map(async (item) => ({
      id: item.collected.id,
      name: await collectedDisplayName(item.collected, 'en'),
      schoolName: item.university ? localize(item.university.name, 'en') : item.collected.schoolName,
      provider: item.collected.provider,
      tuition: item.collected.fields.tuition || null,
      href: `/en/programs/${encodeURIComponent(item.collected.id)}`,
      sourceUrl: item.collected.sourceUrl,
    })),
  )

  return {
    releaseDate,
    reviewedCount: allEnglishReviewed.length,
    collectedAffordableCount: collectedEnglish.length,
    reviewedPrograms,
    featuredUniversities,
    collectedLeads,
  }
}
