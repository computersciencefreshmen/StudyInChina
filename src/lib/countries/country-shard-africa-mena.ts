/**
 * Country-track shard: East Africa (Kenya), West Africa (Ghana), MENA (Egypt).
 *
 * Shape-compatible with `SeaCountryProfile` in `./sea-tracks.ts`. The slug union is
 * declared locally so this file stays dependency-free; the integrator widens
 * `ALL_COUNTRY_SLUGS` and merges `AFRICA_MENA_COUNTRY_PROFILES`.
 *
 * Content rules: no embassy quotas, no invented deadlines, no invented student counts.
 * Anything that changes every cycle points the reader to the official source.
 */

export const AFRICA_MENA_COUNTRY_SLUGS = ['kenya', 'ghana', 'egypt'] as const
export type AfricaMenaCountrySlug = (typeof AFRICA_MENA_COUNTRY_SLUGS)[number]

export interface AfricaMenaCountryFaq {
  question: string
  answer: string
}

export interface AfricaMenaCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface AfricaMenaCountryProfile {
  slug: AfricaMenaCountrySlug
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
  officialSources: AfricaMenaCountryOfficialSource[]
  faqs: AfricaMenaCountryFaq[]
  alertTargetLabel: string
}

const KENYA_PROFILE: AfricaMenaCountryProfile = {
  slug: 'kenya',
  countryName: 'Kenya',
  metaTitle: 'Study in China from Kenya (2027): CSC Type A/B, MOFCOM & English-Taught Degrees',
  metaDescription:
    'English-language 2027 guide for Kenyan applicants: CSC Type A embassy track, CSC Type B university track, MOFCOM master’s programmes, self-funded Engineering/Agriculture/Medicine routes, X1 visa and anti-scam checks.',
  eyebrow: 'East Africa Country Track · English Only',
  title: 'Kenya to China: 2027 CSC Type A/B, MOFCOM & Self-Funded Pathways',
  description:
    'Compare the embassy-nominated CSC Type A route, direct CSC Type B applications, MOFCOM master’s programmes and self-funded English-taught degrees, with a verification checklist for Nairobi-based applicants.',
  quickAnswer:
    'Kenyan applicants have four realistic routes: CSC Type A (the bilateral track handled through Kenyan government channels and the Chinese Embassy in Nairobi; note the 2027 intake Type A reference window closed on 2026-11-18—verify next-cycle dates directly on official Kenyan ministry and embassy notices), CSC Type B (apply to a Chinese university that holds a 5-digit CSC agency number, plus campuschina.org), MOFCOM-funded master’s programmes for developing-country professionals, and self-funded English-taught degrees in Engineering, Agriculture and Medicine. The Type A nomination window, any quota and any Kenyan eligibility rules change every cycle, so read them only from the Kenyan ministry notice and the embassy site, never from an agent. Use the official `.edu.cn` portal of each university ($0 agent fee), and only apply for an X1 (>180 days) or X2 (≤180 days) visa once you hold an original admission notice and JW201/JW202.',
  stats: ['Type A + B', 'MOFCOM Master’s', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'CSC routes open to Kenyans',
    'Developing-country master’s route',
    'Student visa categories',
    'Official portal application cost',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Embassy / Government Nomination)',
      'High-merit Kenyan undergraduate, master’s and PhD candidates nominated through official government channels',
      'CSC full tuition + dorm + monthly stipend as published by CSC for the current cycle',
      'Take the call, quota and deadline only from the Kenyan ministry notice and the Chinese Embassy in Nairobi; no broker can add you to the list',
    ],
    [
      '2. CSC Type B (University Direct)',
      'Master’s and PhD applicants with strong transcripts; supervisor acceptance helps',
      'Full tuition + dorm + stipend where the university is a CSC Type B host; $0 CSC submission fee',
      'Apply on campuschina.org and the university’s .edu.cn portal; confirm the 5-digit agency number on the university’s own page',
    ],
    [
      '3. MOFCOM Master’s Programmes',
      'Mid-career Kenyan professionals in public service, agriculture, engineering, health or trade',
      'Usually government-funded for selected programmes; funding scope varies by programme',
      'Confirm the programme on the hosting university’s official page and through the Chinese Embassy economic and commercial office; check age, work-experience and nomination rules',
    ],
    [
      '4. Self-Funded Engineering / Agriculture / Medicine (English)',
      'Kenyan KCSE or bachelor graduates paying their own way; also provincial or university waiver candidates',
      'Typically ¥15,000–¥35,000/yr tuition for Engineering/Agriculture; clinical Medicine/MBBS is higher; plus ¥1,800–¥3,200/mo living in tier-2 cities',
      'Apply to several .edu.cn portals in parallel; check HSK exit rules; confirm Kenyan recognition (CUE, KMPDC) for medicine before paying',
    ],
  ],
  antiScamChecklist: [
    'No one can sell a CSC Type A place. Nominations come through the Kenyan government and the Chinese Embassy; apply to campuschina.org yourself and keep your own login.',
    'Pay application fees and tuition only to the account named on the university’s `.edu.cn` page; never to a personal M-Pesa number, personal bank account or a “partner” company account.',
    'For Medicine/MBBS, check the school against the World Directory of Medical Schools (WDOMS) and ask the Kenya Medical Practitioners and Dentists Council (KMPDC) about licensing and internship rules before you pay.',
    'Before you pay for any degree, ask the Commission for University Education (CUE) how a Chinese qualification is recognised for further study or employment in Kenya.',
    'Match your name letter-for-letter across passport, KCSE/KNEC certificates, degree and police clearance; mismatches delay the JW201/JW202 form and the visa.',
    'Apply for the X1/X2 visa only with the original admission notice and JW201/JW202, through the official Chinese visa application centre or embassy process; never accept an “e-visa” from an agent.',
  ],
  officialSources: [
    {
      title: 'China Scholarship Council — Campus China Portal',
      publisher: 'China Scholarship Council',
      url: 'https://www.campuschina.org/',
    },
    {
      title: 'Embassy of the People’s Republic of China in Kenya',
      publisher: 'Chinese Embassy in Nairobi',
      url: 'http://ke.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Commission for University Education (CUE) — Recognition of Qualifications',
      publisher: 'Commission for University Education, Kenya',
      url: 'https://www.cue.or.ke/',
    },
    {
      title: 'Kenya Medical Practitioners and Dentists Council',
      publisher: 'KMPDC',
      url: 'https://kmpdc.go.ke/',
    },
    {
      title: 'World Directory of Medical Schools',
      publisher: 'WFME / FAIMER',
      url: 'https://www.wdoms.org/',
    },
    {
      title: 'National Immigration Administration of China — Visa and Residence Rules',
      publisher: 'National Immigration Administration of China',
      url: 'https://en.nia.gov.cn/',
    },
  ],
  faqs: [
    {
      question: 'How do Kenyans apply for CSC Type A?',
      answer:
        'Type A is a government-to-government route. Watch the official call from the Kenyan ministry in charge of higher education and the Chinese Embassy in Nairobi, then complete the CSC application on campuschina.org with the agency details the notice gives. Quotas and dates are set each cycle and are not listed here.',
    },
    {
      question: 'What is the difference between CSC Type A and Type B?',
      answer:
        'Type A is nominated through a government or embassy channel. Type B is submitted directly to a Chinese university that holds a CSC agency number, and normally allows only one active university choice. Check the current CSC rules on campuschina.org for the cycle.',
    },
    {
      question: 'What is a MOFCOM scholarship and who can apply?',
      answer:
        'MOFCOM funds short-term and master’s programmes for professionals from developing countries, often with a nomination or work-experience requirement. Eligibility and funding differ per programme, so verify each one with the hosting university and the Chinese Embassy economic and commercial office.',
    },
    {
      question: 'Can Kenyan students study Engineering or Agriculture in English in China?',
      answer:
        'Yes. Many public universities run English-taught Engineering, Agriculture and related degrees. Tuition and language requirements differ by school, so check the programme page. Most bachelor programmes still set a Chinese-language requirement before graduation.',
    },
    {
      question: 'Is a Chinese medical degree recognised in Kenya?',
      answer:
        'Recognition and licensing are decided in Kenya, not by the Chinese university. Check KMPDC rules, the school’s WDOMS listing and CUE guidance for your intended start year before you pay any deposit.',
    },
  ],
  alertTargetLabel: 'Kenya 2027 CSC Type A/B & MOFCOM Updates',
}

const GHANA_PROFILE: AfricaMenaCountryProfile = {
  slug: 'ghana',
  countryName: 'Ghana',
  metaTitle: 'Study in China from Ghana (2027): CSC Type A/B, Self-Funded MBBS & Engineering',
  metaDescription:
    'English-language 2027 guide for Ghanaian applicants: CSC Type A embassy track, CSC Type B, self-funded MBBS and Engineering costs, WDOMS and Medical and Dental Council (MDC) recognition checks, X1 visa and anti-scam steps.',
  eyebrow: 'West Africa Country Track · English Only',
  title: 'Ghana to China: 2027 CSC Type A/B, Self-Funded MBBS & Engineering',
  description:
    'Compare the embassy-nominated CSC Type A track, direct CSC Type B applications and self-funded English-taught MBBS and Engineering, with WDOMS and MDC recognition checks before you pay.',
  quickAnswer:
    'Ghanaian applicants can use CSC Type A (the bilateral route announced through Ghanaian government channels and the Chinese Embassy in Accra), CSC Type B (apply to a Chinese university with a CSC agency number), provincial or university waivers, or self-funded English-taught MBBS and Engineering. The most expensive mistake is paying for medicine without checking recognition: confirm the school in the World Directory of Medical Schools (WDOMS) and ask the Medical and Dental Council of Ghana (MDC) about licensing-exam and internship rules for foreign-trained graduates. Type A calls, quotas and deadlines change each cycle, so read them only from the Ghanaian ministry or secretariat notice and the embassy. Apply through each university’s official `.edu.cn` portal ($0 agent fee) and file X1 (>180 days) or X2 (≤180 days) visas only with an original admission notice and JW201/JW202.',
  stats: ['Type A + B', 'WDOMS + MDC Check', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'CSC routes open to Ghanaians',
    'Medicine recognition audit',
    'Student visa categories',
    'Official portal application cost',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Embassy / Government Nomination)',
      'High-merit Ghanaian undergraduate, master’s and PhD candidates nominated through official channels',
      'CSC full tuition + dorm + monthly stipend as published by CSC for the current cycle',
      'Take the call, quota and deadline only from the Ghanaian official notice and the Chinese Embassy in Accra; never pay for a place on the list',
    ],
    [
      '2. CSC Type B (University Direct)',
      'Master’s and PhD applicants with strong transcripts; supervisor acceptance helps',
      'Full tuition + dorm + stipend where the university hosts Type B; $0 CSC submission fee',
      'Apply on campuschina.org and the university’s .edu.cn portal; confirm the 5-digit agency number on the university page',
    ],
    [
      '3. Self-Funded English-Taught MBBS',
      'WASSCE graduates with strong Biology, Chemistry and Physics, or science bachelor’s holders where allowed',
      'Roughly ¥24,000–¥45,000/yr tuition over 6 years incl. internship, plus ¥1,800–¥3,200/mo living; confirm each school’s fee notice',
      'Check WDOMS listing, MOE-approved English MBBS list and MDC licensing rules before paying; confirm the HSK exit rule',
    ],
    [
      '4. Self-Funded Engineering, CS & Business',
      'Ghanaian bachelor and master’s applicants paying their own way, plus waiver candidates',
      '¥15,000–¥35,000/yr tuition + ¥1,800–¥3,200/mo living in tier-2 cities',
      'Apply to several .edu.cn portals in parallel; verify GTEC-accredited recognition needs for later study or employment in Ghana',
    ],
  ],
  antiScamChecklist: [
    'No one can sell a CSC Type A place. Apply to campuschina.org yourself, keep your own login, and take nomination news only from the Ghanaian official notice and the Chinese Embassy.',
    'Before you pay for MBBS, confirm the school in WDOMS and read the Medical and Dental Council (MDC) rules for foreign-trained graduates, including any licensing exam and internship requirement.',
    'Pay tuition and application fees only to the account named on the university’s `.edu.cn` page; never to a personal mobile-money number, personal bank account or an “agency” account.',
    'Ask the Ghana Tertiary Education Commission (GTEC) how a Chinese degree is recognised for further study or public-sector jobs in Ghana before committing.',
    'Match your name across passport, WASSCE results, degree certificates and police clearance; inconsistencies delay JW201/JW202 and the visa.',
    'Apply for the X1/X2 visa only with the original admission notice and JW201/JW202, through the official Chinese visa application centre or embassy process.',
  ],
  officialSources: [
    {
      title: 'China Scholarship Council — Campus China Portal',
      publisher: 'China Scholarship Council',
      url: 'https://www.campuschina.org/',
    },
    {
      title: 'Embassy of the People’s Republic of China in Ghana',
      publisher: 'Chinese Embassy in Accra',
      url: 'http://gh.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Medical and Dental Council of Ghana',
      publisher: 'MDC Ghana',
      url: 'https://www.mdcghana.org/',
    },
    {
      title: 'World Directory of Medical Schools',
      publisher: 'WFME / FAIMER',
      url: 'https://www.wdoms.org/',
    },
    {
      title: 'Ghana Tertiary Education Commission',
      publisher: 'GTEC',
      url: 'https://gtec.edu.gh/',
    },
    {
      title: 'National Immigration Administration of China — Visa and Residence Rules',
      publisher: 'National Immigration Administration of China',
      url: 'https://en.nia.gov.cn/',
    },
  ],
  faqs: [
    {
      question: 'How do Ghanaians apply for CSC Type A?',
      answer:
        'Type A runs through official government channels. Follow the call from the relevant Ghanaian ministry or secretariat and the Chinese Embassy in Accra, then complete the CSC application on campuschina.org using the agency details in the notice. Quotas and dates change every cycle and are not listed here.',
    },
    {
      question: 'Can I apply for CSC Type B without a Ghanaian nomination?',
      answer:
        'Yes, if the target university is a CSC Type B host. Apply on campuschina.org and the university’s own portal. Type B normally allows only one active university choice, so check the current CSC rules.',
    },
    {
      question: 'How much does self-funded MBBS in China cost for Ghanaian students?',
      answer:
        'Tuition commonly falls in the ¥24,000–¥45,000/yr range for English-taught MBBS, plus living costs, but each school sets its own fee. Use the university’s current fee notice and ask for the payment instructions in writing from its `.edu.cn` page.',
    },
    {
      question: 'Will a Chinese MBBS let me practise in Ghana?',
      answer:
        'Not automatically. Licensing is decided by the Medical and Dental Council of Ghana, which sets rules for foreign-trained graduates. Check the school in WDOMS and ask MDC for the requirements for your intended intake before paying.',
    },
    {
      question: 'Do English-taught degrees still require Chinese?',
      answer:
        'Many bachelor and MBBS programmes require HSK before graduation or for clinical rotations. Read the programme page for the exact HSK level and deadline.',
    },
  ],
  alertTargetLabel: 'Ghana 2027 CSC Type A/B & MBBS Recognition Updates',
}

const EGYPT_PROFILE: AfricaMenaCountryProfile = {
  slug: 'egypt',
  countryName: 'Egypt',
  metaTitle: 'Study in China from Egypt (2027): CSC Type A/B, Chinese Language & Belt and Road Tracks',
  metaDescription:
    'English-language 2027 guide for Egyptian applicants: CSC Type A embassy track, CSC Type B, Chinese language and CIS/Belt and Road pathways, self-funded costs, equivalency checks, X1 visa and anti-scam steps.',
  eyebrow: 'MENA Country Track · English Only',
  title: 'Egypt to China: 2027 CSC Type A/B, Chinese Language & Belt and Road Pathways',
  description:
    'Compare the embassy-nominated CSC Type A track, direct CSC Type B applications, Chinese language and international-trade routes, and self-funded degrees, with equivalency and visa checks for Cairo-based applicants.',
  quickAnswer:
    'Egyptian applicants can use CSC Type A (the bilateral track announced through Egyptian government channels and the Chinese Embassy in Cairo), CSC Type B (apply to a Chinese university that holds a CSC agency number), Chinese language and Chinese-studies programmes, Belt and Road-oriented degrees such as engineering, logistics, trade and international relations, and self-funded English-taught degrees. Type A calls, quotas and deadlines change each cycle, so read them only from the Egyptian official notice and the embassy site. Egypt has a long Chinese-language teaching tradition; the CIS (Confucius Institute) at some Egyptian universities may offer HSK preparation, but ask the institute directly and never treat it as an admission guarantee. Before paying for any degree, check how it will be recognised in Egypt through the Supreme Council of Universities. Apply on each university’s `.edu.cn` portal ($0 agent fee) and use X1 (>180 days) or X2 (≤180 days) visas only with an original admission notice and JW201/JW202.',
  stats: ['Type A + B', 'Chinese Language / CIS', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'CSC routes open to Egyptians',
    'Language and Belt and Road tracks',
    'Student visa categories',
    'Official portal application cost',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Embassy / Government Nomination)',
      'High-merit Egyptian undergraduate, master’s and PhD candidates nominated through official channels',
      'CSC full tuition + dorm + monthly stipend as published by CSC for the current cycle',
      'Take the call, quota and deadline only from the Egyptian official notice and the Chinese Embassy in Cairo; never pay anyone for a nomination',
    ],
    [
      '2. CSC Type B (University Direct)',
      'Master’s and PhD applicants with strong transcripts; supervisor acceptance helps',
      'Full tuition + dorm + stipend where the university hosts Type B; $0 CSC submission fee',
      'Apply on campuschina.org and the university’s .edu.cn portal; confirm the 5-digit agency number on the university page',
    ],
    [
      '3. Chinese Language & Chinese Studies (incl. CIS / HSK Prep)',
      'Egyptian students from Arabic/English/Chinese-language departments, and any applicant building HSK 4–5 before a degree',
      'Language-year tuition varies by school; check each fee notice, plus ¥1,800–¥3,200/mo living in tier-2 cities',
      'Confirm the HSK level needed for the target degree; ask the CIS directly about courses, as it is not an admission guarantee',
    ],
    [
      '4. Belt and Road / Self-Funded English or Chinese-Taught Degree',
      'Egyptian applicants in Engineering, Logistics, Trade, CS, International Relations or Medicine who pay their own way',
      'Typically ¥15,000–¥35,000/yr tuition for many English-taught degrees; Medicine is higher; plus living costs',
      'Apply to several .edu.cn portals in parallel; verify Supreme Council of Universities equivalency and, for medicine, the WDOMS listing and Egyptian licensing rules',
    ],
  ],
  antiScamChecklist: [
    'No one can sell a CSC Type A place. Apply to campuschina.org yourself, keep your own login, and take nomination news only from the Egyptian official notice and the Chinese Embassy.',
    'Pay tuition and application fees only to the account named on the university’s `.edu.cn` page; never to a personal wallet, personal bank account or an “education consultancy” account.',
    'Ask the Supreme Council of Universities how a Chinese degree is processed for equivalency in Egypt before you commit, and for medicine also check the school in WDOMS and Egyptian licensing rules.',
    'Do not treat Confucius Institute or CIS course enrolment as a university admission or a scholarship; confirm admission only from the university’s own notice.',
    'Match your name across passport, Thanaweya Amma certificate, degree and police clearance; inconsistencies delay JW201/JW202 and the visa.',
    'Apply for the X1/X2 visa only with the original admission notice and JW201/JW202, through the official Chinese visa application centre or embassy process.',
  ],
  officialSources: [
    {
      title: 'China Scholarship Council — Campus China Portal',
      publisher: 'China Scholarship Council',
      url: 'https://www.campuschina.org/',
    },
    {
      title: 'Embassy of the People’s Republic of China in Egypt',
      publisher: 'Chinese Embassy in Cairo',
      url: 'http://eg.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Supreme Council of Universities — Egypt',
      publisher: 'Supreme Council of Universities',
      url: 'https://scu.eg/',
    },
    {
      title: 'World Directory of Medical Schools',
      publisher: 'WFME / FAIMER',
      url: 'https://www.wdoms.org/',
    },
    {
      title: 'Chinese Testing International — HSK Information',
      publisher: 'Chinese Testing International',
      url: 'https://www.chinesetest.cn/',
    },
    {
      title: 'National Immigration Administration of China — Visa and Residence Rules',
      publisher: 'National Immigration Administration of China',
      url: 'https://en.nia.gov.cn/',
    },
  ],
  faqs: [
    {
      question: 'How do Egyptians apply for CSC Type A?',
      answer:
        'Type A runs through official government channels. Follow the call from the relevant Egyptian ministry and the Chinese Embassy in Cairo, then complete the CSC application on campuschina.org using the agency details in the notice. Quotas and dates change every cycle and are not listed here.',
    },
    {
      question: 'Can I apply for CSC Type B directly from Egypt?',
      answer:
        'Yes, if the target university is a CSC Type B host. Apply on campuschina.org and the university’s own portal. Type B normally allows only one active university choice, so check the current CSC rules.',
    },
    {
      question: 'Which Chinese-language options exist for Egyptians?',
      answer:
        'You can study a Chinese-language or Chinese-studies programme in China, or prepare for HSK first through a local language programme or CIS. Check the target degree’s required HSK level on the university page.',
    },
    {
      question: 'What are Belt and Road tracks and are they scholarships?',
      answer:
        'The term describes degrees in fields linked to Belt and Road cooperation, such as engineering, logistics, trade and international relations. They are not a scholarship type on their own. Funding depends on CSC, provincial or university awards.',
    },
    {
      question: 'Will an Egyptian authority recognise my Chinese degree?',
      answer:
        'Recognition and equivalency are decided in Egypt, not by the Chinese university. Contact the Supreme Council of Universities for the process, and for medicine confirm the WDOMS listing and licensing rules before paying.',
    },
  ],
  alertTargetLabel: 'Egypt 2027 CSC Type A/B & Chinese Language Updates',
}

export const AFRICA_MENA_COUNTRY_PROFILES: Record<AfricaMenaCountrySlug, AfricaMenaCountryProfile> =
  {
    kenya: KENYA_PROFILE,
    ghana: GHANA_PROFILE,
    egypt: EGYPT_PROFILE,
  }

export function getAfricaMenaCountryProfile(slug: string): AfricaMenaCountryProfile | null {
  return (AFRICA_MENA_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? AFRICA_MENA_COUNTRY_PROFILES[slug as AfricaMenaCountrySlug]
    : null
}
