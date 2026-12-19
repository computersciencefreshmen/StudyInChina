/**
 * Country-track shard: Central Asia + Malaysia.
 *
 * Shape mirrors `SeaCountryProfile` in `./sea-tracks.ts` (English-only copy).
 * The slug is narrowed to this shard's countries; the integrator widens
 * `ALL_COUNTRY_SLUGS` / the profile map in `sea-tracks.ts` when wiring it in.
 *
 * Editorial rule: no embassy quotas, deadlines, or country-level student
 * counts are stated here. Anything that changes per cycle points the reader to
 * the official notice. CSC stipend levels are the nationally published
 * ¥2,500 / ¥3,000 / ¥3,500 per month (undergraduate / master / doctoral).
 */

export const CENTRAL_ASIA_SEA_SHARD_SLUGS = ['kazakhstan', 'malaysia', 'uzbekistan'] as const
export type CentralAsiaSeaShardSlug = (typeof CENTRAL_ASIA_SEA_SHARD_SLUGS)[number]

export interface CentralAsiaSeaFaq {
  question: string
  answer: string
}

export interface CentralAsiaSeaOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface CentralAsiaSeaCountryProfile {
  slug: CentralAsiaSeaShardSlug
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
  officialSources: CentralAsiaSeaOfficialSource[]
  faqs: CentralAsiaSeaFaq[]
  alertTargetLabel: string
}

const SHARED_OFFICIAL_SOURCES: CentralAsiaSeaOfficialSource[] = [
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
    title: 'CHSI — Credential Verification',
    publisher: 'Ministry of Education of China',
    url: 'https://www.chsi.com.cn/en/',
  },
]

const KAZAKHSTAN_PROFILE: CentralAsiaSeaCountryProfile = {
  slug: 'kazakhstan',
  countryName: 'Kazakhstan',
  metaTitle: 'Study in China from Kazakhstan (2027): CSC Type A/B, Silk Road Tracks & X1 Visa',
  metaDescription:
    'English guide for Kazakh applicants to China in 2027: CSC Type A (government nomination) vs Type B (direct to university), self-funded Chinese- and English-taught degrees, X1/X2 visa steps, and anti-scam checks.',
  eyebrow: 'Central Asia Country Track · English Only',
  title: 'Kazakhstan to China: 2027 CSC Type A/B & Self-Funded Pathways',
  description:
    'Compare CSC Type A nomination, CSC Type B direct applications, and self-funded Chinese- or English-taught degrees, with a verified-source visa and anti-scam checklist for Kazakh applicants.',
  quickAnswer:
    'Kazakh applicants have three realistic routes: CSC Type A (a government-to-government nomination channel, handled through the national or embassy contact named in the current call), CSC Type B (you apply directly to a Chinese university that holds a CSC agency number), and self-funded study at a public university. Chinese-taught degrees usually mean one language-prep year first, while English-taught options are narrower and concentrated in Engineering, Business, Computer Science and Medicine. We do not publish a country quota or deadline here, because these change every cycle: read the current notice on campuschina.org and the Chinese Embassy in Kazakhstan, and apply only through `.edu.cn` portals. Degree study over 180 days needs an X1 visa; a tourist or visa-free entry does not cover study.',
  stats: ['CSC Type A / B', 'Chinese + English', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Scholarship channels to compare',
    'Teaching-language tracks',
    'Student visa categories',
    'Direct .edu.cn portal markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Government Nomination)',
      'Kazakh students, graduates and staff selected through the national channel named in the current call',
      'Full tuition + dorm + monthly stipend (¥2,500 / ¥3,000 / ¥3,500 for undergraduate / master / doctoral); no portal fee',
      'Slots, eligibility and timeline are set each cycle; confirm only via campuschina.org and the Chinese Embassy in Kazakhstan, never via an intermediary',
    ],
    [
      '2. CSC Type B (Direct to University)',
      'Master and PhD applicants, and strong bachelor applicants, with a university offer path',
      'Same CSC package if awarded; the university must hold a CSC agency number',
      'Apply on the university portal and campuschina.org; check how many Type B applications the system allows per applicant',
    ],
    [
      '3. Self-Funded Chinese-Taught Degree (+ Language Year)',
      'Applicants aiming at Silk Road trade, logistics, engineering, international relations or education majors',
      'Language-year and degree tuition set by each university; budget living costs by city, not by country average',
      'Plan HSK before degree entry; confirm whether the target major needs CSCA or an entrance assessment',
    ],
    [
      '4. Self-Funded English-Taught Degree',
      'Applicants with English proficiency targeting Engineering, CS, Business or English-taught medicine',
      'Tuition varies widely by school and major; read the published fee schedule on the .edu.cn page',
      'Confirm English-proficiency proof, the HSK exit rule and, for clinical medicine, home-country recognition before paying',
    ],
  ],
  antiScamChecklist: [
    'Pay tuition and deposits only to the university account shown on its `.edu.cn` domain; never to an individual, a messenger-app account or an agent.',
    'Treat any claim of a "guaranteed Kazakhstan quota", "embassy seat for a fee" or a fixed Type A deadline from a non-official source as a red flag; read the call on campuschina.org itself.',
    'Match the admission notice and JW201/JW202 form to the university portal before applying for an X1 (>180 days) visa; register the Residence Permit within 30 days of arrival.',
    'Do not rely on visa-free or tourist entry for study; confirm the exact visa type with the Chinese Embassy or visa centre before booking flights.',
    'Prepare notarised, translated transcripts, a police clearance and the Foreigner Physical Examination Form early; check requirements on the university checklist, not a third-party summary.',
    'For medicine, verify recognition rules with the Kazakh health and education authorities before you enrol.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Kazakhstan',
      publisher: 'Chinese Embassy in Kazakhstan',
      url: 'http://kz.china-embassy.gov.cn/eng/',
    },
  ],
  faqs: [
    {
      question: 'What is the difference between CSC Type A and Type B for Kazakhstan?',
      answer:
        'Type A is a government-to-government channel run through the contact named in the current call; Type B is an application you submit directly to a Chinese university with a CSC agency number. Eligibility and timelines are set per cycle, so read the current notice before planning.',
    },
    {
      question: 'Is there a fixed number of CSC slots for Kazakhstan?',
      answer:
        'This page does not state one. Slot numbers and deadlines are announced per cycle by the official channels; treat any number quoted by an agent as unverified.',
    },
    {
      question: 'Do I need Chinese for a degree in China?',
      answer:
        'For Chinese-taught degrees, yes: most students take a language year and reach the HSK level the target program asks for. English-taught degrees exist but are fewer, and the Ministry of Education still sets a Chinese-proficiency (HSK) exit requirement for many of them.',
    },
    {
      question: 'Can I enter China visa-free and then switch to a student status?',
      answer:
        'No. Visa-free or tourist entry does not authorise study. For stays over 180 days apply for an X1 visa with the admission notice and JW201/JW202, then convert to a Residence Permit within 30 days of arrival.',
    },
    {
      question: 'Do I need an agent?',
      answer:
        'No. University applications on `.edu.cn` portals and CSC applications on campuschina.org do not require an agent, and the official CSC application carries no fee.',
    },
  ],
  alertTargetLabel: 'Kazakhstan 2027 CSC Type A/B & Self-Funded Updates',
}

const MALAYSIA_PROFILE: CentralAsiaSeaCountryProfile = {
  slug: 'malaysia',
  countryName: 'Malaysia',
  metaTitle: 'Study in China from Malaysia (2027): Self-Funded, CSC, HSK & XMU Malaysia Context',
  metaDescription:
    'English guide for Malaysian applicants to China in 2027: self-funded Chinese- and English-taught degrees, CSC options, HSK and UEC/English pathways, how Xiamen University Malaysia differs from studying in China, and visa checks.',
  eyebrow: 'Southeast Asia Country Track · English Only',
  title: 'Malaysia to China: 2027 Self-Funded, CSC & HSK/English Pathways',
  description:
    'Understand what is different for Malaysian applicants: Chinese-medium school backgrounds, UEC and HSK evidence, English-taught options, CSC Type A vs B, and the difference between a China campus and a Malaysia-based branch campus.',
  quickAnswer:
    'Most Malaysian applicants study in China self-funded, either in Chinese-taught degrees (common for graduates of Chinese-medium schools) or in English-taught Business, CS, Engineering and Medicine programs. CSC support exists as Type A (through the government nomination channel in the current call) and Type B (direct to a university with a CSC agency number), but it is competitive and cycle-specific; we state no quota or deadline here, so check campuschina.org and the Chinese Embassy in Malaysia. Many universities accept UEC or SPM/STPM or A-level results alongside HSK or IELTS/TOEFL, but each school sets its own rule, so confirm on its `.edu.cn` page. Note that Xiamen University Malaysia (XMUM) is a campus in Malaysia, so studying there is not studying in China, and any transfer or exchange to Xiamen must be confirmed in writing by the university.',
  stats: ['Self-Funded / CSC', 'UEC · SPM · HSK', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Main funding routes',
    'Common evidence types',
    'Student visa categories',
    'Direct .edu.cn portal markup',
  ],
  trackComparisonRows: [
    [
      '1. Self-Funded Chinese-Taught Degree',
      'UEC or Chinese-medium school graduates, and students with HSK 4–5 targeting Chinese-taught majors',
      'Tuition per the university fee schedule; living costs depend on the city, so compare cities instead of using a national average',
      'Confirm whether UEC is accepted for your degree level and whether a language year or CSCA applies',
    ],
    [
      '2. Self-Funded English-Taught Degree',
      'SPM/STPM, A-level, or foundation graduates with IELTS/TOEFL targeting Business, CS, Engineering or Medicine',
      'Typically higher than Chinese-taught tuition; read each school’s published fee page',
      'Check the English-proficiency rule and the HSK graduation requirement; verify medical recognition with Malaysian authorities for clinical medicine',
    ],
    [
      '3. CSC Type A / Type B',
      'Strong Master/PhD applicants, plus selected bachelor applicants',
      'Full tuition + dorm + monthly stipend (¥2,500 / ¥3,000 / ¥3,500 by level) if awarded; no portal fee',
      'Type A runs through the official nomination contact named in the current call; Type B goes to the university; verify both on campuschina.org',
    ],
    [
      '4. XMU Malaysia / Sino-Foreign Context',
      'Applicants who want a Chinese-linked degree while staying in Malaysia, or who are comparing it with a China campus',
      'Fees are set by the institution; compare them with a China-based programme on like-for-like terms',
      'Ask in writing whether study occurs in Malaysia or China, which degree is awarded and whether any China-based term is included',
    ],
  ],
  antiScamChecklist: [
    'Pay only to the university account on its `.edu.cn` domain (or the Malaysian institution’s official domain for branch campuses); never to personal e-wallets or agent accounts.',
    'Beware of "guaranteed CSC" or "embassy slot" offers; Malaysia-specific nominations are announced through official channels, not sold.',
    'Confirm in writing whether a programme is delivered in China or in Malaysia and which institution awards the degree, especially for Sino-foreign and branch-campus offers.',
    'Check that the admission notice and JW201/JW202 match the X1 (>180 days) application; register the Residence Permit within 30 days of arrival.',
    'Have SPM/STPM/UEC/A-level transcripts translated and notarised as the university specifies, and book the physical exam and police clearance early.',
    'For medicine, check Malaysian recognition requirements for the specific university before enrolling.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Malaysia',
      publisher: 'Chinese Embassy in Malaysia',
      url: 'http://my.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Xiamen University Malaysia — Official Website',
      publisher: 'Xiamen University Malaysia',
      url: 'https://www.xmu.edu.my/',
    },
  ],
  faqs: [
    {
      question: 'Is Xiamen University Malaysia the same as studying in China?',
      answer:
        'No. XMUM is a campus in Malaysia. Studying there does not give you a Chinese student visa or in-China study unless the programme itself includes a China-based term; confirm this with the university in writing.',
    },
    {
      question: 'Is the UEC accepted by Chinese universities?',
      answer:
        'Many universities consider it, but it is decided per university, degree level and major. Confirm on the target school’s international admissions page and keep the reply.',
    },
    {
      question: 'Do I need HSK for an English-taught degree?',
      answer:
        'English-taught programs usually ask for IELTS/TOEFL or equivalent for admission, but the Ministry of Education still sets a Chinese-proficiency (HSK) graduation standard for many of them. Check your program’s rule.',
    },
    {
      question: 'Is there a CSC quota or deadline for Malaysia I can rely on?',
      answer:
        'This page does not state any. Quotas and deadlines are announced each cycle through official channels, so read the current notice on campuschina.org and the Chinese Embassy in Malaysia.',
    },
    {
      question: 'Do I need an agent to apply?',
      answer:
        'No. Apply directly on `.edu.cn` portals and campuschina.org; official applications carry no agent fee.',
    },
  ],
  alertTargetLabel: 'Malaysia 2027 Self-Funded, CSC & HSK/English Updates',
}

const UZBEKISTAN_PROFILE: CentralAsiaSeaCountryProfile = {
  slug: 'uzbekistan',
  countryName: 'Uzbekistan',
  metaTitle: 'Study in China from Uzbekistan (2027): CSC Type A, Belt & Road Engineering, CS & Medicine',
  metaDescription:
    'English guide for Uzbek applicants to China in 2027: CSC Type A nomination vs Type B direct applications, Belt & Road Engineering/CS/Medicine tracks, self-funded costs, X1/X2 visas, and anti-scam checks.',
  eyebrow: 'Central Asia Country Track · English Only',
  title: 'Uzbekistan to China: 2027 CSC Type A & Belt & Road Study Pathways',
  description:
    'Compare CSC Type A nomination, CSC Type B, and self-funded Engineering, Computer Science and Medicine degrees, with an honest checklist for documents, visas and fee scams.',
  quickAnswer:
    'Uzbek applicants can use CSC Type A (a government nomination channel run through the contact named in the current call), CSC Type B (apply directly to a Chinese university with a CSC agency number) or self-funded study. Engineering, Computer Science, transport, energy and Medicine are the tracks most linked to Belt & Road cooperation, and many universities offer Chinese- or English-taught options, though English-taught seats are fewer. We do not publish a country quota or deadline here because they change every cycle: read the current notice on campuschina.org and the Chinese Embassy in Uzbekistan, and apply only through `.edu.cn` portals. Study over 180 days requires an X1 visa; for medicine, check recognition by Uzbek authorities before paying a deposit.',
  stats: ['CSC Type A / B', 'Eng · CS · Medicine', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Scholarship channels to compare',
    'Belt & Road-linked tracks',
    'Student visa categories',
    'Direct .edu.cn portal markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Government Nomination)',
      'Uzbek students, graduates and staff selected through the national channel named in the current call',
      'Full tuition + dorm + monthly stipend (¥2,500 / ¥3,000 / ¥3,500 by level); no portal fee',
      'Eligibility, slots and timeline are set per cycle; confirm only via campuschina.org and the Chinese Embassy in Uzbekistan',
    ],
    [
      '2. CSC Type B (Direct to University)',
      'Master/PhD applicants and strong bachelor applicants with a university offer path',
      'Same CSC package if awarded; the university must hold a CSC agency number',
      'Submit on the university portal and campuschina.org; check the per-applicant limit for Type B applications',
    ],
    [
      '3. Self-Funded Engineering / CS',
      'Applicants targeting civil, energy, transport, electrical, mechanical or software programs',
      'Tuition set by each university; compare published fee pages and city living costs',
      'Confirm Chinese vs English medium, HSK exit rule and whether CSCA or an entrance assessment applies',
    ],
    [
      '4. Self-Funded Medicine (MBBS / Clinical)',
      'Applicants with strong science results who accept the recognition and HSK requirements',
      'Usually higher tuition than other majors; read the official fee schedule',
      'Verify home-country recognition and licensing rules with Uzbek authorities and the Ministry of Education’s published medical program lists before paying',
    ],
  ],
  antiScamChecklist: [
    'Pay tuition and deposits only to the university account shown on its `.edu.cn` domain; never to individuals or messenger-app accounts.',
    'Treat "guaranteed Type A seat", "embassy quota for a fee" and fixed dates from unofficial sources as red flags; read the call on campuschina.org.',
    'Match the admission notice and JW201/JW202 before applying for an X1 (>180 days) visa; register the Residence Permit within 30 days of arrival.',
    'For medicine, confirm the program is on the official MOE list for international students and check recognition in Uzbekistan before enrolling.',
    'Prepare apostilled/notarised and translated transcripts, a police clearance and the Foreigner Physical Examination Form early.',
    'Never send passport scans or bank details to an unverified chat contact; use the university’s official portal.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Uzbekistan',
      publisher: 'Chinese Embassy in Uzbekistan',
      url: 'http://uz.china-embassy.gov.cn/eng/',
    },
  ],
  faqs: [
    {
      question: 'How does CSC Type A work for Uzbek applicants?',
      answer:
        'Type A is a government-to-government channel handled through the contact named in the current call. Eligibility, slot numbers and dates change each cycle, so rely only on the notice on campuschina.org and the embassy.',
    },
    {
      question: 'Can I apply for CSC Type B instead?',
      answer:
        'Yes, if the university holds a CSC agency number. You apply directly to the university and on campuschina.org; check how many Type B applications the system allows.',
    },
    {
      question: 'Which fields are most linked to Belt & Road cooperation?',
      answer:
        'Engineering (civil, energy, transport, electrical), Computer Science and Medicine are commonly offered to international students, but programs and language of instruction differ by university.',
    },
    {
      question: 'Do I need to know Chinese?',
      answer:
        'For Chinese-taught degrees you normally take a language year. English-taught programs exist, but many still require HSK before graduation, so verify the rule per program.',
    },
    {
      question: 'Do I need an agent?',
      answer:
        'No. Direct applications on `.edu.cn` portals and campuschina.org need no agent, and the official CSC application has no fee.',
    },
  ],
  alertTargetLabel: 'Uzbekistan 2027 CSC Type A/B & Belt & Road Updates',
}

export const CENTRAL_ASIA_SEA_SHARD_PROFILES: Record<
  CentralAsiaSeaShardSlug,
  CentralAsiaSeaCountryProfile
> = {
  kazakhstan: KAZAKHSTAN_PROFILE,
  malaysia: MALAYSIA_PROFILE,
  uzbekistan: UZBEKISTAN_PROFILE,
}

export function getCentralAsiaSeaShardProfile(
  slug: CentralAsiaSeaShardSlug,
): CentralAsiaSeaCountryProfile {
  return CENTRAL_ASIA_SEA_SHARD_PROFILES[slug]
}
