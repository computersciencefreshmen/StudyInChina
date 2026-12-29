import 'server-only'
import { publishedCountryLocales, type CountryTrackLocale } from './locales'

import { isCurrentOfficialReferenceTuition } from '@/lib/data/admission'
import { getDeadlineUrgency, type DeadlineUrgency } from '@/lib/data/deadline-urgency'
import { formatDate, formatTuition, localize } from '@/lib/data/format'
import { degreeLabels } from '@/lib/data/labels'
import { getCatalogData, getUnifiedCatalogData } from '@/lib/data/load'
import { getDataReleaseDate } from '@/lib/data/release'
import { getMessages } from '@/i18n/messages'
import { parseProgramCatalogFilters, selectProgramCatalogItems } from '@/lib/program-catalog'
import { collectedDisplayName, officialDisplayName } from '@/lib/program-display-name'
import { getProgramFeedIndex } from '@/lib/program-feed'
import {
  AFRICA_CA_2_COUNTRY_PROFILES,
  AFRICA_CA_2_COUNTRY_SLUGS,
  AFRICA_CA_2_PREFERRED_UNIVERSITIES,
} from './country-shard-africa-ca-2'
import { AFRICA_MENA_COUNTRY_PROFILES } from './country-shard-africa-mena'
import { CENTRAL_ASIA_SEA_SHARD_PROFILES } from './country-shard-central-asia-sea'
import {
  COMMONWEALTH_EU_COUNTRY_PROFILES,
  COMMONWEALTH_EU_COUNTRY_SLUGS,
  COMMONWEALTH_EU_PREFERRED_UNIVERSITIES,
} from './country-shard-commonwealth-eu'
import {
  EAST_SOUTH_ASIA_COUNTRY_PROFILES,
  EAST_SOUTH_ASIA_COUNTRY_SLUGS,
  EAST_SOUTH_ASIA_PREFERRED_UNIVERSITIES,
} from './country-shard-east-south-asia'
import {
  EMEA_SOUTH_ASIA_COUNTRY_PROFILES,
  EMEA_SOUTH_ASIA_COUNTRY_SLUGS,
  EMEA_SOUTH_ASIA_PREFERRED_UNIVERSITIES,
} from './country-shard-emea-south-asia'
import {
  EUROPE_AMERICAS_COUNTRY_PROFILES,
  EUROPE_AMERICAS_COUNTRY_SLUGS,
  EUROPE_AMERICAS_PREFERRED_UNIVERSITIES,
} from './country-shard-europe-americas'
import {
  GLOBAL_GROWTH_COUNTRY_PROFILES,
  GLOBAL_GROWTH_COUNTRY_SLUGS,
  GLOBAL_GROWTH_PREFERRED_UNIVERSITIES,
} from './country-shard-global-growth'
import {
  GLOBAL_SOUTH_COUNTRY_PROFILES,
  GLOBAL_SOUTH_COUNTRY_SLUGS,
  GLOBAL_SOUTH_PREFERRED_UNIVERSITIES,
} from './country-shard-global-south'
import {
  LATAM_APAC_COUNTRY_PROFILES,
  LATAM_APAC_COUNTRY_SLUGS,
  LATAM_APAC_PREFERRED_UNIVERSITIES,
} from './country-shard-latam-apac'
import {
  MENA_CA_3_COUNTRY_PROFILES,
  MENA_CA_3_COUNTRY_SLUGS,
  MENA_CA_3_PREFERRED_UNIVERSITIES,
} from './country-shard-mena-ca-3'
import {
  MENA_SEA_AF_COUNTRY_PROFILES,
  MENA_SEA_AF_COUNTRY_SLUGS,
  MENA_SEA_AF_PREFERRED_UNIVERSITIES,
} from './country-shard-mena-sea-af'
import {
  NORDIC_LATAM_COUNTRY_PROFILES,
  NORDIC_LATAM_COUNTRY_SLUGS,
  NORDIC_LATAM_PREFERRED_UNIVERSITIES,
} from './country-shard-nordic-latam'
import {
  EURASIA_GULF_AF_COUNTRY_PROFILES,
  EURASIA_GULF_AF_COUNTRY_SLUGS,
  EURASIA_GULF_AF_PREFERRED_UNIVERSITIES,
} from './country-shard-eurasia-gulf-af'
import {
  WAVE_Q_GLOBAL_COUNTRY_PROFILES,
  WAVE_Q_GLOBAL_COUNTRY_SLUGS,
  WAVE_Q_GLOBAL_PREFERRED_UNIVERSITIES,
} from './country-shard-wave-q-global'
import {
  WAVE_Q3_GLOBAL_COUNTRY_PROFILES,
  WAVE_Q3_GLOBAL_COUNTRY_SLUGS,
  WAVE_Q3_GLOBAL_PREFERRED_UNIVERSITIES,
} from './country-shard-wave-q3-global'
import {
  WAVE_Q4_GLOBAL_COUNTRY_PROFILES,
  WAVE_Q4_GLOBAL_COUNTRY_SLUGS,
  WAVE_Q4_GLOBAL_PREFERRED_UNIVERSITIES,
} from './country-shard-wave-q4-global'
import {
  combineProgramRecords,
  unifiedCatalogRevision,
  type CollectedProgramItem,
} from '@/lib/unified-programs'

export const SEA_COUNTRY_SLUGS = ['thailand', 'vietnam', 'indonesia'] as const
export const ALL_COUNTRY_SLUGS = [
  'thailand',
  'vietnam',
  'indonesia',
  'bangladesh',
  'nigeria',
  'russia',
  'kazakhstan',
  'malaysia',
  'uzbekistan',
  'kenya',
  'ghana',
  'egypt',
  ...GLOBAL_SOUTH_COUNTRY_SLUGS,
  ...EMEA_SOUTH_ASIA_COUNTRY_SLUGS,
  ...MENA_SEA_AF_COUNTRY_SLUGS,
  ...AFRICA_CA_2_COUNTRY_SLUGS,
  ...MENA_CA_3_COUNTRY_SLUGS,
  ...LATAM_APAC_COUNTRY_SLUGS,
  ...EAST_SOUTH_ASIA_COUNTRY_SLUGS,
  ...EUROPE_AMERICAS_COUNTRY_SLUGS,
  ...COMMONWEALTH_EU_COUNTRY_SLUGS,
  ...GLOBAL_GROWTH_COUNTRY_SLUGS,
  ...NORDIC_LATAM_COUNTRY_SLUGS,
  ...EURASIA_GULF_AF_COUNTRY_SLUGS,
  ...WAVE_Q_GLOBAL_COUNTRY_SLUGS,
  ...WAVE_Q3_GLOBAL_COUNTRY_SLUGS,
  ...WAVE_Q4_GLOBAL_COUNTRY_SLUGS,
] as const
export type SeaCountrySlug = (typeof ALL_COUNTRY_SLUGS)[number]
export type CountryTrackSlug = SeaCountrySlug
export type { CountryTrackLocale } from './locales'

export function isSeaCountrySlug(value: string): value is SeaCountrySlug {
  return (ALL_COUNTRY_SLUGS as readonly string[]).includes(value)
}

export function getAllowedLocalesForCountrySlug(
  slug: CountryTrackSlug,
): readonly CountryTrackLocale[] {
  return publishedCountryLocales(slug)
}

export function isCountryLocaleAllowed(
  locale: string,
  slug: CountryTrackSlug,
): locale is CountryTrackLocale {
  return (getAllowedLocalesForCountrySlug(slug) as readonly string[]).includes(locale)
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
  ...CENTRAL_ASIA_SEA_SHARD_PROFILES,
  ...AFRICA_MENA_COUNTRY_PROFILES,
  ...GLOBAL_SOUTH_COUNTRY_PROFILES,
  ...EMEA_SOUTH_ASIA_COUNTRY_PROFILES,
  ...MENA_SEA_AF_COUNTRY_PROFILES,
  ...AFRICA_CA_2_COUNTRY_PROFILES,
  ...MENA_CA_3_COUNTRY_PROFILES,
  ...LATAM_APAC_COUNTRY_PROFILES,
  ...EAST_SOUTH_ASIA_COUNTRY_PROFILES,
  ...EUROPE_AMERICAS_COUNTRY_PROFILES,
  ...COMMONWEALTH_EU_COUNTRY_PROFILES,
  ...GLOBAL_GROWTH_COUNTRY_PROFILES,
  ...NORDIC_LATAM_COUNTRY_PROFILES,
  ...EURASIA_GULF_AF_COUNTRY_PROFILES,
  ...WAVE_Q_GLOBAL_COUNTRY_PROFILES,
  ...WAVE_Q3_GLOBAL_COUNTRY_PROFILES,
  ...WAVE_Q4_GLOBAL_COUNTRY_PROFILES,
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
      'Approximately 28,000 Vietnamese students study across China, favoring Business, International Trade, Computer Science, Engineering, Chinese Language, and Medical tracks. Self-funded tuition at public universities commonly runs ¥12,000–¥32,000/year, with living costs of ¥1,800–¥3,000/month in major regional hubs such as Guangzhou, Nanning, Kunming, Wuhan, Nanjing, and Xi’an. For 2027, monitor the Vietnam bilateral CSC Type A window (reference cutoff: 2027-02-10; verify MOET and embassy notices for exact cycle dates). Apply directly through `.edu.cn` university admissions portals without agency markups, prepare JW201/JW202 documents for an X1 (>180 days) or X2 (≤180 days) visa, and verify HSK and CSCA rules early.',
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
      'Around 18,000 Indonesian students pursue degrees and language programs in China, led by Business, Computer Science, Engineering, MBBS, and Chinese Language / TCSOL. Self-funded tuition at public universities typically ranges from ¥15,000 to ¥35,000/year, with living costs of ¥2,000–¥3,200/month in cities with well-established Muslim/halal dining infrastructure such as Beijing, Shanghai, Xi’an, Wuhan, Guangzhou, and Kunming. For 2027, monitor bilateral CSC Type A embassy notices (reference cutoff: 2027-02-14; confirm exact cycle deadline on campuschina.org and the Jakarta embassy site). Apply directly on `.edu.cn` portals ($0 agent fee), use JW201/JW202 for X1 (>180 days) or X2 (≤180 days) visas, and plan for HSK 4 graduation rules.',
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
  bangladesh: {
    slug: 'bangladesh',
    countryName: 'Bangladesh',
    metaTitle: 'Study in China from Bangladesh (2027): CSC Jan 10, BMDC MBBS & Direct Guide',
    metaDescription:
      'English-language 2027 guide for Bangladeshi students: CSC Type A Jan 10 deadline, university Type B tracks, CSCA undergrad exam, BMDC MBBS licensing checks, and X1/X2 visas.',
    eyebrow: 'South Asia Country Track · English Only',
    title: 'Bangladesh to China: 2027 CSC Scholarships, BMDC MBBS & Direct Admissions',
    description:
      'Navigate the Bangladesh bilateral CSC Type A deadline, university Type B quotas, mandatory CSCA undergrad exams, and BMDC medical licensing before paying any agent.',
    quickAnswer:
      'Bangladeshi students target both CSC scholarships and affordable English-taught MBBS, Engineering, and Computer Science degrees in China. For 2027, the Bangladesh bilateral CSC Type A reference cutoff is 2027-01-10—confirm the exact current submission deadline directly with the Chinese Embassy in Dhaka and Ministry of Education, check whether CSC undergraduate applicants must sit the mandatory CSCA exam, and remember CSC Type B allows only one active university choice on campuschina.org. For MBBS, check Bangladesh Medical and Dental Council (BMDC) foreign school eligibility and SSC/HSC GPA rules before enrolling; apply directly via .edu.cn portals ($0 agent markup) and verify X1 visas (>180 days) with genuine JW201/JW202 forms.',
    stats: ['Jan 10 Window', 'BMDC Verify', '1 Active Type B', '$0 CSC / Portal'],
    statLabels: [
      'Typical Dhaka CSC Type A cutoff',
      'Mandatory MBBS recognition check',
      'Simultaneous Type B CSC limit',
      'Official CSC / .edu.cn markup',
    ],
    trackComparisonRows: [
      [
        '1. CSC Type A (Bilateral / Dhaka Embassy)',
        'High-achieving Bangladeshi Bachelor, Master’s & PhD applicants via MoE/Embassy quota',
        'Full tuition + dorm + ¥2,500–¥3,500/mo stipend ($0 official CSC fee)',
        'Track Jan 2027 Dhaka embassy/MoE cutoff and undergrad CSCA subject rules early',
      ],
      [
        '2. CSC Type B (University Direct Track)',
        'Master’s & PhD candidates applying directly to Chinese universities (1 slot)',
        'Full tuition + dorm + ¥3,000/¥3,500/mo graduate stipend',
        'Confirm exact 5-digit Agency Number on campuschina.org; Jan–Mar 2027 deadlines',
      ],
      [
        '3. MOE-Listed English MBBS Track',
        'Bangladeshi medical aspirants meeting strict SSC/HSC Biology GPA prerequisites',
        '¥22,000–¥45,000/yr tuition + campus dorm; 6-yr track (5 study + 1 internship)',
        'Verify both MOE China English-MBBS status and BMDC home-licensing eligibility + HSK 4 exit',
      ],
      [
        '4. Self-Funded & Provincial Waivers',
        'CS, Engineering, Civil & Business applicants hedging beyond limited Type A seats',
        '¥14,000–¥30,000/yr self-funded or partial provincial tuition waivers',
        'Apply directly on Jiangsu, Zhejiang, Sichuan & Shandong .edu.cn portals simultaneously',
      ],
    ],
    antiScamChecklist: [
      'Never pay agencies claiming "guaranteed CSC Type A/B seats" or offering fake pre-admission letters before official campuschina.org verification.',
      'For MBBS in China, verify BMDC recognition rules and SSC/HSC minimum GPA eligibility directly with BMDC in Dhaka before paying any university deposit.',
      'Confirm whether the undergraduate or medical track requires the 2026/27 CSCA exam prior to nomination.',
      'Pay tuition and hostel deposits ONLY to official Chinese university bank accounts (.edu.cn notice), never to local agent personal bKash or bank accounts.',
      'Cross-check your JW201/JW202 form and admission notice against your passport before visiting the Chinese Visa Application Service Center in Dhaka for your X1 visa.',
    ],
    officialSources: [
      {
        title: 'China Scholarship Council Official Portal (CSC)',
        publisher: 'China Scholarship Council',
        url: 'https://www.campuschina.org/',
      },
      {
        title: 'Embassy of the People’s Republic of China in Bangladesh',
        publisher: 'Chinese Embassy in Dhaka',
        url: 'http://bd.china-embassy.gov.cn/eng/',
      },
      {
        title: 'Bangladesh Medical & Dental Council (BMDC)',
        publisher: 'BMDC Official Portal',
        url: 'https://www.bmdc.org.bd/',
      },
      {
        title: 'National Immigration Administration — Student Visas & Residence Permits',
        publisher: 'National Immigration Administration of China',
        url: 'https://en.nia.gov.cn/',
      },
    ],
    faqs: [
      {
        question: 'When does CSC Type A usually close for Bangladeshi applicants?',
        answer:
          'Bilateral CSC Type A nominations through the Ministry of Education Bangladesh and the Chinese Embassy in Dhaka typically close in early January (around Jan 10 for the cycle); always check the current-year embassy notice directly.',
      },
      {
        question: 'Can Bangladeshi students apply to multiple Chinese universities for CSC Type B?',
        answer:
          'No. Under current CSC rules on campuschina.org, Type B allows only one active university application at a time, though you can apply concurrently to provincial or university-funded waivers.',
      },
      {
        question: 'How should Bangladeshi applicants verify MBBS programs in China?',
        answer:
          'Check three things: inclusion on China’s MOE English-taught MBBS roster, alignment with BMDC foreign medical institution & GPA criteria, and the mandatory HSK 4 exit threshold.',
      },
      {
        question: 'Are Bangladeshi CSC undergraduate applicants required to take the CSCA exam?',
        answer:
          'Starting with the 2026/27 recruitment reform, CSC scholarship undergraduate applicants are generally required to sit CSCA subject tests matching their intended major; confirm exact subjects in our Decision Tools.',
      },
      {
        question: 'Can Bangladeshi students apply to Chinese universities without hiring a consultancy?',
        answer:
          'Yes. Official CSC portals and university .edu.cn international admissions systems are open directly to students at $0 agency fee; never pay tuition to a personal account.',
      },
    ],
    alertTargetLabel: 'Bangladesh 2027 CSC & MBBS Updates',
  },
  nigeria: {
    slug: 'nigeria',
    countryName: 'Nigeria',
    metaTitle: 'Study in China from Nigeria (2027): FSB BEA Type A, CSC Type B & X1 Visa Guide',
    metaDescription:
      'English-language 2027 guide for Nigerian applicants: Federal Scholarship Board BEA (Type A), Type B .edu.cn deadlines, age caps, WAEC name-match rules, CSCA, and Abuja/Lagos visas.',
    eyebrow: 'West Africa Country Track · English Only',
    title: 'Nigeria to China: 2027 FSB BEA Scholarships, Type B & Direct Admission Guide',
    description:
      'Step-by-step verification for Nigerian applicants covering BEA Federal Scholarship Board nominations, direct university Type B applications, CSCA undergrad rules, and visa centers.',
    quickAnswer:
      'Nigerian students apply for China’s national CSC Type A Bilateral Education Agreement (BEA) through the Federal Scholarship Board (education.gov.ng) and the Chinese Embassy in Abuja, or apply directly to Chinese universities for CSC Type B, provincial scholarships, and self-funded Engineering/CS/MBBS seats. Check strict CSC age ceilings (typically <25 Undergraduate, <35 Master’s, <40 PhD), verify whether CSC undergrads must sit the CSCA exam, and ensure your international passport matches every WAEC/NECO/degree name letter-for-letter before submission. Official campuschina.org portals cost $0 in agent fees; once admitted with a verified JW201/JW202 form, submit X1 (>180 days) visas at the Abuja or Lagos center.',
    stats: ['FSB BEA Track', '<25 / <35 / <40', 'Name Match Check', '$0 CSC Portal'],
    statLabels: [
      'Nigeria bilateral Type A authority',
      'Typical UG / MS / PhD age limits',
      'Passport vs WAEC / degree audit',
      'Official campuschina.org fee',
    ],
    trackComparisonRows: [
      [
        '1. CSC Type A (Federal Scholarship Board BEA)',
        'High-merit Nigerian UG, Master’s & PhD candidates nominated via Federal Ministry of Education',
        'CSC full tuition + dorm + ¥2,500–¥3,500/mo stipend (check current BEA top-up policy)',
        'Follow official FSB education.gov.ng portal notices & Embassy Abuja rules; avoid middlemen',
      ],
      [
        '2. CSC Type B (Direct University Nomination)',
        'Master’s & PhD applicants with strong transcripts and optional professor acceptance',
        'Full tuition + dorm + ¥3,000/¥3,500/mo graduate stipend ($0 CSC submission)',
        'Strictly 1 active Type B slot; verify 5-digit Agency Number directly on .edu.cn',
      ],
      [
        '3. Self-Funded Engineering, CS & Business',
        'Direct Bachelor/Master self-payers & provincial scholarship candidates',
        '¥15,000–¥35,000/yr tuition + ¥1,800–¥3,200/mo dorm/living in tier-2 cities',
        'Can apply concurrently to multiple public universities Jan–Jun 2027 via .edu.cn',
      ],
      [
        '4. English-Taught MBBS Track',
        'Nigerian science graduates holding strong WAEC/NECO Credit in Bio/Chem/Phys',
        '¥24,000–¥45,000/yr tuition (6 years including hospital internship)',
        'Confirm MDCN home-country licensing requirements, MOE list status, and HSK 4 exit rule',
      ],
    ],
    antiScamChecklist: [
      'Never pay third-party brokers claiming guaranteed Federal Scholarship Board (BEA) slots or "insider" CSC awards — nominations only run via FSB and campuschina.org.',
      'Ensure exact spelling and order of your name across International Passport, WAEC/NECO certificates, transcripts, and police character clearance to prevent JW202 rejection.',
      'Pay application fees and tuition deposits exclusively through verified university .edu.cn payment instructions — never to unauthorized local personal naira accounts.',
      'Complete medical examination (Foreigner Physical Examination Form) and non-criminal clearance with accredited hospitals/agencies matching Nigerian consular instructions.',
      'Apply for X1/X2 student visas directly through the official Chinese Visa Application Service Center in Abuja or Lagos with original admission & JW201/JW202 forms.',
    ],
    officialSources: [
      {
        title: 'China Scholarship Council Official Portal (CSC)',
        publisher: 'China Scholarship Council',
        url: 'https://www.campuschina.org/',
      },
      {
        title: 'Federal Ministry of Education Nigeria — Federal Scholarship Board',
        publisher: 'Federal Ministry of Education (Nigeria)',
        url: 'https://education.gov.ng/',
      },
      {
        title: 'Embassy of the People’s Republic of China in Nigeria',
        publisher: 'Chinese Embassy in Abuja',
        url: 'http://ng.china-embassy.gov.cn/eng/',
      },
      {
        title: 'Chinese Visa Application Service Center (Abuja & Lagos Info)',
        publisher: 'CVASC / NIA',
        url: 'https://en.nia.gov.cn/',
      },
    ],
    faqs: [
      {
        question: 'How do Nigerian students apply for the CSC Type A bilateral scholarship?',
        answer:
          'Nigerian CSC Type A (BEA) candidates apply through the Federal Scholarship Board under the Federal Ministry of Education (education.gov.ng) alongside the required campuschina.org registration using the Nigerian Embassy Agency Number.',
      },
      {
        question: 'What are the age limits for CSC and Nigerian BEA applicants?',
        answer:
          'Chinese Government Scholarship rules generally require applicants to be under 25 for Bachelor’s, under 35 for Master’s, and under 40 for Doctoral tracks (plus good health under MOE rules).',
      },
      {
        question: 'Why do WAEC/NECO and passport name mismatches delay JW202 forms?',
        answer:
          'Chinese university admissions and provincial education bureaus issue JW201/JW202 visa forms strictly matching passport fields; any discrepancy with WAEC/NECO or degree names triggers verification delays or embassy refusal.',
      },
      {
        question: 'Is CSC Type B available directly to Nigerians without FSB nomination?',
        answer:
          'Yes. Qualified Master’s and PhD applicants can apply directly to participating Chinese universities under CSC Type B (maximum 1 active slot) on campuschina.org plus each university’s .edu.cn portal.',
      },
      {
        question: 'Where do Nigerian students submit Chinese X1 student visa applications?',
        answer:
          'Once you hold an original admission letter and JW201/JW202 form, X1 (>180 days) and X2 (≤180 days) student visas are processed through the official Chinese visa centers serving Abuja and Lagos.',
      },
    ],
    alertTargetLabel: 'Nigeria 2027 FSB BEA & CSC Type B Updates',
  },
  russia: {
    slug: 'russia',
    countryName: 'Russia',
    metaTitle: 'Study in China from Russia (2027): CSC Type A Limits, Type B & Direct Portals',
    metaDescription:
      'English 2027 guide for Russian applicants: Rossotrudnichestvo/Minobrnauki CSC Type A restrictions vs direct university Type B, 1-year Chinese language prep, UnionPay/banking, and X1 visas.',
    eyebrow: 'Eurasia Country Track · English & Russian',
    title: 'Russia to China: 2027 CSC Type A/B Reality, Direct Portals & Language Prep',
    description:
      'Understand Russian Ministry of Science/Rossotrudnichestvo CSC Type A eligibility rules versus direct university Type B applications, Chinese language prep years, and visa centers.',
    quickAnswer:
      'Russian applicants must verify CSC Type A rules carefully: recent bilateral calls via the Russian Ministry of Science and Higher Education (minobrnauki.gov.ru / mobility.ined.ru) had winter deadlines (e.g. Nov 24–Jan 9 in the prior cycle) and primarily restricted Type A nominations to currently enrolled Russian university students and staff. Independent applicants and graduating high-schoolers should target CSC Type B (1 active university slot, mainly graduate), Chinese Government/University language + degree tracks, or affordable self-funded 1-year Chinese prep (¥12k–¥22k/yr) followed by HSK-matched degrees. Prepare apostilled diplomas/transcripts, UnionPay/RMB settlement readiness, and apply via the Visa Centers in Moscow, St. Petersburg, or regional Russian consulates.',
    stats: ['Type B Key', '1+3 / 1+4 Prep', '2026/27 CSCA', '$0 Direct CSC'],
    statLabels: [
      'Route for non-enrolled applicants',
      'Chinese language foundation route',
      'Mandatory CSC undergrad exam',
      'Official campuschina.org fee',
    ],
    trackComparisonRows: [
      [
        '1. CSC Type A (Russian Ministry Bilateral Quota)',
        'Typically restricted to full-time enrolled Russian uni students, aspirants & staff',
        'Full tuition + dorm + ¥2,500–¥3,500/mo CSC stipend (+ national selection terms)',
        'Check mobility.ined.ru & Chinese Embassy in Moscow notices strictly (often Nov–Jan window)',
      ],
      [
        '2. CSC Type B (Direct University Nomination)',
        'Independent Russian Bachelor graduates targeting Master’s or PhD (no uni status needed)',
        'Full tuition + dorm + ¥3,000/¥3,500/mo stipend ($0 direct application)',
        'Strictly 1 active Type B slot on campuschina.org + matching university .edu.cn portal',
      ],
      [
        '3. 1-Year Chinese Language + Degree (1+4 / Self-Funded)',
        'Russian school graduates & BA holders building HSK 4/5 before degree entry',
        '¥12,000–¥24,000/yr language year; ¥16,000–¥35,000/yr degree tuition',
        'Verify whether subsequent CSC/university bachelor intake requires passing CSCA',
      ],
      [
        '4. Harbin / NE China & English-Taught Tracks',
        'Engineering, IT, International Trade & Economics applicants preferring English or bilingual',
        '¥18,000–¥35,000/yr tuition + ~¥1,800–¥3,200/mo campus living costs',
        'Confirm HSK 3 (MS/PhD) or HSK 4 (UG) graduation threshold before choosing English-medium',
      ],
    ],
    antiScamChecklist: [
      'Do not pay Russian agencies promising "bypass access" to CSC Type A bilateral quotas if you do not meet Ministry/Rossotrudnichestvo applicant eligibility.',
      'Check every document requirement early: Russian passports (valid ≥12 months), apostilled diplomas/transcripts with certified Chinese or English translations, and medical exams.',
      'Verify banking & card compatibility before departure: confirm UnionPay acceptance, university SWIFT/bank remittance alternatives, and RMB cash limits with the university ISO.',
      'Never transfer tuition or dorm deposits to private Russian or WeChat intermediary accounts — use verified university beneficiary details on .edu.cn only.',
      'Confirm consular jurisdiction and biometrics rules with the Chinese Visa Application Center (Moscow / St. Petersburg) or designated regional Russian consulates for X1 visas.',
    ],
    officialSources: [
      {
        title: 'China Scholarship Council Official Portal (CSC)',
        publisher: 'China Scholarship Council',
        url: 'https://www.campuschina.org/',
      },
      {
        title: 'Embassy of the People’s Republic of China in Russia',
        publisher: 'Chinese Embassy in Moscow',
        url: 'http://ru.china-embassy.gov.cn/rus/',
      },
      {
        title: 'Minobrnauki Academic Mobility & Bilateral Scholarship Portal',
        publisher: 'Ministry of Science and Higher Education of the Russian Federation',
        url: 'https://mobility.ined.ru/',
      },
      {
        title: 'National Immigration Administration — Student Visas & Residence Permits',
        publisher: 'National Immigration Administration of China',
        url: 'https://en.nia.gov.cn/',
      },
    ],
    faqs: [
      {
        question: 'Can any Russian high school graduate apply for CSC Type A through Russia?',
        answer:
          'Verify the exact annual Minobrnauki call carefully: recent bilateral calls prioritized full-time enrolled students, postgraduates, and academic staff at Russian universities, directing independent applicants toward direct university Type B or self-funded routes.',
      },
      {
        question: 'What is the alternative if I miss CSC Type A or am ineligible in Russia?',
        answer:
          'You can apply directly via CSC Type B (1 active university slot, focused on Master’s/PhD), provincial/university scholarships, or direct self-funded admission including 1-year Chinese language programs on .edu.cn.',
      },
      {
        question: 'Do Russian applicants need HSK for English-taught programs in China?',
        answer:
          'Admission to English-taught degrees usually accepts IELTS/TOEFL or English-medium proof, but China’s MOE rules require HSK 4 (Bachelor) or HSK 3 (Master’s/PhD) prior to graduation.',
      },
      {
        question: 'When should Russian students prepare bank transfers and cards for China?',
        answer:
          'Coordinate acceptable international wire/payment methods with the Chinese university’s International Students Office well before enrollment and check current Russian-issued UnionPay functionality and WeChat/Alipay passport binding.',
      },
      {
        question: 'Do I need a Moscow agent to submit a Chinese university or CSC application?',
        answer:
          'No. Official campuschina.org submissions carry $0 fee, and verified .edu.cn portals accept direct applications in English or Chinese from Russian applicants.',
      },
    ],
    alertTargetLabel: 'Russia 2027 CSC Type A/B & Direct Admission Updates',
  },
}

const RUSSIA_RU_PROFILE: SeaCountryProfile = {
  slug: 'russia',
  countryName: 'Россия',
  metaTitle: 'Учёба в Китае для россиян (2027): квота CSC Type A/B, прямая подача и виза X1',
  metaDescription:
    'Актуальный гид 2027 года для абитуриентов из России: ограничения CSC Type A через Минобрнауки, прямой путь CSC Type B, языковой год (HSK), банковские расчёты и виза X1.',
  eyebrow: 'Трек Евразия · Доступно на RU и EN',
  title: 'Из России в Китай 2027: квота CSC Type A и Type B, языковой год и прямое поступление',
  description:
    'Практический разбор поступления для граждан РФ: правила квоты Минобрнауки (Type A) против прямого трека Type B, подготовка HSK, экзамен CSCA для бакалавриата и подача через .edu.cn.',
  quickAnswer:
    'Абитуриентам из России важно учитывать жёсткие правила CSC Type A: двусторонние конкурсы через Минобрнауки РФ (mobility.ined.ru) открываются зимой (в прошлом цикле 24 ноября – 9 января) и в основном ориентированы на действующих студентов, аспирантов и сотрудников российских вузов. Независимым поступающим и выпускникам школ стоит делать ставку на прямой трек CSC Type B (1 активная заявка в вуз, преимущественно магистратура/аспирантура), провинциальные и вузовские гранты либо доступный языковой год в Китае (¥12k–¥24k/год) с выходом на HSK 4/5. Проверьте требования экзамена CSCA для бакалавриата по гранту CSC, заранее уточните в вузе доступные способы оплаты в юанях и оформляйте визу X1 (>180 дней) только по оригинальным формам JW201/JW202.',
  stats: ['Трек Type B', '1+3 / 1+4 Язык', 'Экзамен CSCA', '$0 Портал CSC'],
  statLabels: [
    'Основной маршрут вне вуза РФ',
    'Годовая языковая подготовка',
    'Новое требование бакалавриата CSC',
    'Комиссия официального CSC',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Двусторонняя квота РФ)',
      'Студенты очных отделений, аспиранты и сотрудники российских вузов по номинированию Минобрнауки',
      'Бесплатное обучение + общежитие + стипендия ¥2 500–¥3 500/мес ($0 сбор CSC)',
      'Следите за сроками mobility.ined.ru и посольства КНР в Москве (обычно ноябрь–январь)',
    ],
    [
      '2. CSC Type B (Прямой конкурс вуза)',
      'Выпускники бакалавриата и специалисты из РФ, поступающие напрямую в магистратуру/PhD в КНР',
      'Обучение + общежитие + стипендия ¥3 000–¥3 500/мес ($0 официальная подача)',
      'Строго 1 активная заявка Type B на campuschina.org; сверьте 5-значный Agency Number на .edu.cn',
    ],
    [
      '3. Языковой год + Бакалавриат (1+4 / Контракт)',
      'Выпускники 11 классов и абитуриенты без HSK 4/5',
      'Языковой год ¥12 000–¥24 000/год; бакалавриат/магистратура от ¥16 000–¥35 000/год',
      'Для бакалавриата со стипендией CSC в 2026/27 проверьте профильные предметы экзамена CSCA',
    ],
    [
      '4. Англоязычные программы и вузы Северо-Востока',
      'Инженерия, IT, экономика и менеджмент на английском без стартового китайского',
      'Обучение ¥18 000–¥35 000/год + общежитие и жизнь ~¥1 800–¥3 200/мес вне Пекина/Шанхая',
      'По нормам МО КНР к выпуску всё равно требуется HSK 4 (бакалавриат) или HSK 3 (магистратура)',
    ],
  ],
  antiScamChecklist: [
    'Не платите посредникам за «обходной доступ» к государственной квоте CSC Type A — отбор идёт исключительно через официальные каналы Минобрнауки РФ и campuschina.org.',
    'Заранее проверьте требования к апостилю диплома/аттестата, нотариальным переводам и сроку действия загранпаспорта (минимум 12 месяцев до подачи).',
    'До оплаты депозита уточните в международном офисе (.edu.cn) актуальные каналы банковского перевода в юанях/валюте, а также работу карт UnionPay и привязку Alipay/WeChat к загранпаспорту.',
    'Переводите оплату за обучение и регистрационные сборы строго по официальным реквизитам университета в домене .edu.cn — никогда на личные карты агентов.',
    'Убедитесь в совпадении написания ФИО в загранпаспорте и приглашении/форме JW201/JW202 перед подачей на визу X1 в визовые центры КНР (Москва, СПб) или профильные консульства.',
  ],
  officialSources: [
    {
      title: 'Официальный портал China Scholarship Council (CSC)',
      publisher: 'China Scholarship Council',
      url: 'https://www.campuschina.org/',
    },
    {
      title: 'Посольство Китайской Народной Республики в Российской Федерации',
      publisher: 'Посольство КНР в Москве',
      url: 'http://ru.china-embassy.gov.cn/rus/',
    },
    {
      title: 'Академическая мобильность — Минобрнауки РФ (квоты КНР)',
      publisher: 'Министерство науки и высшего образования РФ',
      url: 'https://mobility.ined.ru/',
    },
    {
      title: 'Национальная иммиграционная администрация КНР (визы X1/X2 и ВНЖ)',
      publisher: 'National Immigration Administration of China',
      url: 'https://en.nia.gov.cn/',
    },
  ],
  faqs: [
    {
      question: 'Может ли выпускник российской школы напрямую претендовать на квоту CSC Type A?',
      answer:
        'Необходимо проверять условия конкретного конкурсного объявления Минобрнауки РФ: в последних циклах квота Type A распространялась преимущественно на действующих студентов, аспирантов и сотрудников российских вузов, а выпускникам школ и независимым кандидатам подходят Type B, вузовские гранты или контракт.',
    },
    {
      question: 'В чём главное отличие CSC Type A от CSC Type B для кандидатов из России?',
      answer:
        'Type A оформляется через направляющее ведомство (Минобрнауки РФ / посольство), а Type B подаётся напрямую в конкретный китайский университет (допускается только 1 активная заявка Type B на портале campuschina.org, чаще для магистратуры и аспирантуры).',
    },
    {
      question: 'Нужен ли сертификат HSK при поступлении на англоязычную программу?',
      answer:
        'Для зачисления обычно достаточно IELTS/TOEFL или подтверждения обучения на английском, однако стандарты МО КНР обязывают сдать HSK 4 (для бакалавриата) или HSK 3 (для магистратуры/PhD) до получения диплома.',
    },
    {
      question: 'Как поступающим из РФ организовать оплату и банковские карты в Китае?',
      answer:
        'Перед оплатой регистрационного сбора и обучения уточните у международного отдела выбранного вуза работающие корреспондентские маршруты перевода, а также оформите карту UnionPay или привязку международной карты в Alipay/WeChat Pay.',
    },
    {
      question: 'Обязательно ли обращаться к агентству для подачи на грант CSC?',
      answer:
        'Нет. Официальная подача через campuschina.org и личные кабинеты университетов на домене .edu.cn бесплатна ($0 посредникам) и не даёт агентствам никаких скрытых квот.',
    },
  ],
  alertTargetLabel: 'Обновления квот CSC 2027 и прямого приёма для России',
}

export function getSeaCountryProfile(
  slug: CountryTrackSlug,
  locale: CountryTrackLocale = 'en',
): SeaCountryProfile {
  if (slug === 'russia' && locale === 'ru') {
    return RUSSIA_RU_PROFILE
  }
  return SEA_COUNTRY_PROFILES[slug]
}

const CENTRAL_ASIA_PREFERRED_UNIVERSITIES = [
  'xinjiang-university',
  'lanzhou-university',
  'peking-university',
  'beijing-language-and-culture-university',
  'harbin-institute-of-technology',
  'zhejiang-university',
  'wuhan-university',
  'sichuan-university',
] as const

const MALAYSIA_PREFERRED_UNIVERSITIES = [
  'xiamen-university',
  'sun-yat-sen-university',
  'zhejiang-university',
  'wuhan-university',
  'fudan-university',
  'nanjing-university',
  'sichuan-university',
  'beijing-language-and-culture-university',
] as const

const AFRICA_MENA_PREFERRED_UNIVERSITIES = [
  'zhejiang-university',
  'jiangsu-university',
  'wuhan-university',
  'tianjin-university',
  'huazhong-university-of-science-and-technology',
  'sichuan-university',
  'beijing-language-and-culture-university',
  'nanjing-university',
] as const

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
  slug: CountryTrackSlug,
  today: string,
  locale: CountryTrackLocale = 'en',
): Promise<SeaCountryTrackData> {
  const [data, feed, directory] = await Promise.all([getCatalogData(), getProgramFeedIndex(), getUnifiedCatalogData(today)])
  const messages = getMessages(locale)
  const releaseDate = getDataReleaseDate(data)
  const citiesById = new Map(data.cities.map((c) => [c.id, c]))
  const degrees = degreeLabels(locale)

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
      const name = await officialDisplayName(program, university, locale)
      const ref = cycle && isCurrentOfficialReferenceTuition(cycle, today)
      const tuition =
        cycle?.tuitionCny != null && (cycle.tuitionStatus === 'confirmed' || ref)
          ? formatTuition(
              cycle,
              locale,
              periodLabels[cycle.tuitionPeriod || 'other'],
              messages.common.unknown,
            )
          : messages.common.unknown

      return {
        id: program.id,
        slug: program.slug,
        name,
        degreeLabel: degrees[program.degreeLevel] ?? program.degreeLevel,
        universityName: localize(university.name, locale),
        cityName: city ? localize(city.name, locale) : null,
        tuition,
        closesOn: cycle?.closesOn ?? null,
        urgency: getDeadlineUrgency(cycle?.closesOn, today, locale),
        portalUrl:
          program.applyUrl || program.programUrl || university.admissionsUrl || university.officialUrl,
      }
    }),
  )

  const countryUniversityPreference: Record<CountryTrackSlug, readonly string[]> = {
    kazakhstan: CENTRAL_ASIA_PREFERRED_UNIVERSITIES,
    uzbekistan: CENTRAL_ASIA_PREFERRED_UNIVERSITIES,
    malaysia: MALAYSIA_PREFERRED_UNIVERSITIES,
    kenya: AFRICA_MENA_PREFERRED_UNIVERSITIES,
    ghana: AFRICA_MENA_PREFERRED_UNIVERSITIES,
    egypt: AFRICA_MENA_PREFERRED_UNIVERSITIES,
    ...GLOBAL_SOUTH_PREFERRED_UNIVERSITIES,
    ...EMEA_SOUTH_ASIA_PREFERRED_UNIVERSITIES,
    ...MENA_SEA_AF_PREFERRED_UNIVERSITIES,
    ...AFRICA_CA_2_PREFERRED_UNIVERSITIES,
    ...MENA_CA_3_PREFERRED_UNIVERSITIES,
    ...LATAM_APAC_PREFERRED_UNIVERSITIES,
    ...EAST_SOUTH_ASIA_PREFERRED_UNIVERSITIES,
    ...EUROPE_AMERICAS_PREFERRED_UNIVERSITIES,
    ...COMMONWEALTH_EU_PREFERRED_UNIVERSITIES,
    ...GLOBAL_GROWTH_PREFERRED_UNIVERSITIES,
    ...NORDIC_LATAM_PREFERRED_UNIVERSITIES,
    ...EURASIA_GULF_AF_PREFERRED_UNIVERSITIES,
    ...WAVE_Q_GLOBAL_PREFERRED_UNIVERSITIES,
    ...WAVE_Q3_GLOBAL_PREFERRED_UNIVERSITIES,
    ...WAVE_Q4_GLOBAL_PREFERRED_UNIVERSITIES,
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
    bangladesh: [
      'wenzhou-medical-university',
      'jiangsu-university',
      'zhengzhou-university',
      'southern-medical-university',
      'dalian-medical-university',
      'nanjing-medical-university',
      'zhejiang-university',
      'sichuan-university',
    ],
    nigeria: [
      'zhejiang-university',
      'jiangsu-university',
      'wuhan-university',
      'tianjin-university',
      'huazhong-university-of-science-and-technology',
      'sichuan-university',
      'nanjing-university',
      'dalian-university-of-technology',
    ],
    russia: [
      'peking-university',
      'tsinghua-university',
      'fudan-university',
      'harbin-institute-of-technology',
      'beijing-foreign-studies-university',
      'heilongjiang-university',
      'dalian-university-of-technology',
      'tongji-university',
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
        name: localize(u.name, locale),
        cityName: city ? localize(city.name, locale) : null,
        officialUrl: u.admissionsUrl || u.officialUrl,
        atlasHref: `/${locale}/universities/${u.slug}`,
        verifiedAt: formatDate(u.verifiedAt, locale, u.verifiedAt),
      }
    })

  const revision = unifiedCatalogRevision(directory, feed.revision, today)
  const projection = combineProgramRecords(directory, feed.programs, today, revision)
  const collectedEnglish = projection.items.filter(
    (item): item is CollectedProgramItem =>
      'collected' in item
      && item.languages.includes('English')
      && item.sourceDeclared?.applicationState !== 'closed'
      && /\b(business|computer|engineering|mbbs|medicine|economics|trade|chinese)\b/i.test(
        item.collected.name,
      ),
  )

  const collectedLeads: SeaCollectedLeadRow[] = await Promise.all(
    collectedEnglish.slice(0, 10).map(async (item) => ({
      id: item.collected.id,
      name: await collectedDisplayName(item.collected, locale),
      schoolName: item.university ? localize(item.university.name, locale) : item.collected.schoolName,
      provider: item.collected.provider,
      tuition: item.collected.fields.tuition || null,
      href: `/${locale}/programs/${encodeURIComponent(item.collected.id)}`,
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
