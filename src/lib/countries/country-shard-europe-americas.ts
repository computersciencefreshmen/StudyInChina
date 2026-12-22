/**
 * Country-track shard: Europe and Americas source countries
 * (United States, United Kingdom, Germany, France).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts and
 * EastSouthAsiaCountryProfile in ./country-shard-east-south-asia.ts. Kept
 * completely dependency-free (no server-only import) so scripts and integrators
 * can load it directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * EUROPE_AMERICAS_COUNTRY_PROFILES and EUROPE_AMERICAS_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed) and direct cycle-sensitive questions to official notices.
 */

export const EUROPE_AMERICAS_COUNTRY_SLUGS = [
  'united-states',
  'united-kingdom',
  'germany',
  'france',
] as const
export type EuropeAmericasCountrySlug = (typeof EUROPE_AMERICAS_COUNTRY_SLUGS)[number]

export interface EuropeAmericasCountryFaq {
  question: string
  answer: string
}

export interface EuropeAmericasCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface EuropeAmericasVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface EuropeAmericasCountryProfile {
  slug: EuropeAmericasCountrySlug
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
  officialSources: EuropeAmericasCountryOfficialSource[]
  faqs: EuropeAmericasCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly EuropeAmericasVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: EuropeAmericasCountryOfficialSource[] = [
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
    title: 'China Online Visa Processing System (COVA)',
    publisher: 'Ministry of Foreign Affairs of China',
    url: 'https://consular.mfa.gov.cn/VISA/',
  },
]

const WDOMS_SOURCE: EuropeAmericasCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: EuropeAmericasCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const UNITED_STATES_PROFILE: EuropeAmericasCountryProfile = {
  slug: 'united-states',
  countryName: 'United States',
  metaTitle: 'Study in China from the US (2027): X1 COVA Pre-Review, CSC, Apostille & ECFMG Guide',
  metaDescription: 'English-language 2027 guide for U.S. applicants: mandatory X1 student visa via COVA online pre-review and us.china-embassy.gov.cn, Hague Apostille rules (travel.state.gov), CSC Type B and Sino-American JV tracks, WDOMS/ECFMG medical verification, and confirmed catalog tuition.',
  eyebrow: 'Americas Country Track · English Only',
  title: 'United States to China: 2027 X1 COVA, CSC, AI, China Studies & Apostille Guide',
  description: 'Navigate mandatory X1 student visa filing via the COVA online pre-review workflow, U.S. federal and state Hague Apostille rules, direct CSC Type B university scholarships, U.S.-China joint-venture and C9 English-taught degrees, and ECFMG/WDOMS checks for medical applicants.',
  quickAnswer: 'U.S. applicants enter Chinese universities primarily through four pathways: CSC Type B direct university nominations on campuschina.org; university, provincial, and joint-venture merit scholarships; English-taught degrees at Sino-American joint-venture institutions such as Wenzhou-Kean University alongside flagship Chinese universities; and self-funded English-medium programs in Artificial Intelligence, Data Science, Large Models, International Relations, International Law, China Studies, iMBA, Public Health, and Mandarin language study. Three U.S.-specific compliance steps matter before booking travel: first, U.S. ordinary passport holders do NOT receive a 30-day unilateral visa-free waiver for China (and 240-hour visa-free transit never covers formal study)—long-term degree study (>180 days) requires an X1 student visa (<=180-day study requires X2) processed via the COVA online pre-review system (consular.mfa.gov.cn/VISA/) before submitting your physical passport to the Chinese Embassy or Consulate-General serving your U.S. state (us.china-embassy.gov.cn); second, since China joined the Hague Apostille Convention (effective November 7, 2023), the Chinese Embassy and Consulates in the U.S. no longer provide consular authentication for U.S. public documents—federal records such as FBI background checks are apostilled by the U.S. Department of State Office of Authentications (travel.state.gov, Form DS-4194), while state-issued or notarized academic and vital records go to the relevant Secretary of State; third, review the current U.S. Department of State Travel Advisory for China (travel.state.gov), and if considering medicine/MBBS in China, confirm both WDOMS listing (wdoms.org) AND an active ECFMG Sponsor Note (ecfmg.org) covering your graduation year. Catalog-verified tuition benchmarks include Tsinghua Chinese Language Program at ¥12,600/semester (confirmed), ECNU Global China Program at ¥20,000/semester (confirmed), SISU International Relations Master at ¥26,000/yr (confirmed), Tsinghua SIGS AI and Large Model Masters at ¥33,000/yr (confirmed), Nanjing Medical University Public Health Master at ¥34,000/yr (confirmed), Tsinghua Data Science PhD at ¥40,000/yr (confirmed), Xiamen International Law Master at ¥45,000/yr (confirmed), Zhejiang University China Studies (MCS) Master at ¥66,000/yr (confirmed), Wenzhou-Kean Computer Science BS at ¥68,000/yr (confirmed), and Zhejiang University iMBA at ¥218,000/program (confirmed).',
  stats: [
    'X1 + COVA Pre-Review',
    'State / DOS Apostille',
    'ECFMG Sponsor Note',
    '$0 Portal Fee',
  ],
  statLabels: [
    'No 30-day visa-free waiver',
    'Since Nov 7, 2023 (Hague)',
    'Mandatory for USMLE path',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type B (Direct University Track)',
      'U.S. Bachelor, Master’s, and PhD applicants nominated directly by participating Chinese universities',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded ($0 submission fee on campuschina.org)',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn, apply during active Type B windows, and check CSCA rules on csca.cn',
    ],
    [
      '2. Sino-American JV & Global China Pathways',
      'U.S. undergraduates and semester/year-abroad students seeking English-medium degrees or Mandarin immersion',
      'Catalog benchmarks: ¥12,600/semester confirmed (Tsinghua Chinese Language), ¥20,000/semester confirmed (ECNU Global China Program), ¥68,000/yr confirmed (Wenzhou-Kean CS BS)',
      'Confirm whether credits/degrees transfer under U.S. regional accreditation or home-university study-abroad agreements',
    ],
    [
      '3. Self-Funded AI, Data, Policy & Law',
      'Graduates financing English-taught STEM, Large Models, IR, International Law, China Studies, or iMBA',
      'Catalog benchmarks: ¥26,000/yr confirmed (SISU IR MS), ¥33,000/yr confirmed (Tsinghua SIGS AI & Large Model MS), ¥34,000/yr confirmed (NMU Public Health MS), ¥40,000/yr confirmed (Tsinghua DS PhD), ¥45,000/yr confirmed (Xiamen Int’l Law MS), ¥66,000/yr confirmed (ZJU MCS), ¥218,000/program confirmed (ZJU iMBA)',
      'Complete U.S. state or federal Apostille only for documents requested by your enrolling .edu.cn university or local PSB',
    ],
    [
      '4. Pre-Medical / MBBS Verification Track',
      'U.S. applicants evaluating English-taught medical programs in China with USMLE goals',
      'Tuition varies by university; check confirmed catalog MBBS listings and verify clinical hospital affiliations',
      'WDOMS listing alone is NOT enough—verify an active ECFMG Sponsor Note (ecfmg.org) and WFME-recognized accreditation for your graduation year',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa requirement first: U.S. ordinary passport holders do NOT qualify for a 30-day unilateral visa-free waiver (and 240-hour transit without visa excludes formal study). Apply for an X1 student visa (>180 days) or X2 visa (<=180 days) before departure.',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your U.S. passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/, upload digital scans of your passport bio page, photo, Admission Notice, and JW201/JW202, and WAIT for the online status to update to Passport to be Submitted before visiting or mailing anything.',
    'After online pre-review approval, submit your physical passport, printed COVA barcode confirmation page, Admission Notice, and JW201/JW202 to the Chinese Embassy in Washington, D.C. or the Consulate-General with jurisdiction over your U.S. state (per us.china-embassy.gov.cn).',
    'If your university or local PSB requests authenticated U.S. documents, obtain a Hague Apostille—never embassy legalization—from the U.S. Department of State (federal documents like FBI checks, Form DS-4194) or the relevant Secretary of State (state-issued or notarized records).',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Never travel to the Chinese Embassy or Consulate before COVA online pre-review approves your file for physical passport submission—check official jurisdiction rules directly on us.china-embassy.gov.cn.',
    'Do NOT pay brokers for Chinese Embassy legalization stamps on U.S. public documents—China joined the Hague Apostille Convention on November 7, 2023, so U.S. federal and state Apostilles replace legacy consular authentication.',
    'Verify the latest U.S. Department of State Travel Advisory for China directly on travel.state.gov before signing leases, paying deposits, or purchasing airfare.',
    'For medical degrees targeting USMLE, verify both WDOMS (wdoms.org) AND an active ECFMG Sponsor Note (ecfmg.org) covering your graduation year—ignore brochures claiming blanket WHO approval guarantees USMLE eligibility.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or third-party recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the United States',
      publisher: 'Chinese Embassy in Washington, D.C.',
      url: 'https://us.china-embassy.gov.cn/',
    },
    {
      title: 'U.S. Department of State — Authenticate Your Document (Apostille & DS-4194)',
      publisher: 'Bureau of Consular Affairs, U.S. Department of State',
      url: 'https://travel.state.gov/content/travel/en/records-and-authentications/authenticate-your-document.html',
    },
    {
      title: 'U.S. Department of State — Travel Advisories (China)',
      publisher: 'Bureau of Consular Affairs, U.S. Department of State',
      url: 'https://travel.state.gov/',
    },
    {
      title: 'ECFMG — Medical School Requirements & Sponsor Notes',
      publisher: 'ECFMG / Intealth',
      url: 'https://www.ecfmg.org/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Do U.S. citizens need a student visa before flying to China for a degree or semester?',
      answer: 'Yes. U.S. ordinary passport holders do not have a 30-day unilateral visa-free waiver for China, and 240-hour visa-free transit does not permit formal study. Programs over 180 days require an X1 visa (converted to a Residence Permit within 30 days of arrival), while programs of 180 days or less require an X2 visa.',
    },
    {
      question: 'How does the COVA online pre-review process work in the United States?',
      answer: 'Applicants complete all sections of the COVA form at consular.mfa.gov.cn/VISA/ and upload digital supporting documents (including passport bio page, photo, Admission Notice, and JW201/JW202) for preliminary online review. Wait until your online status updates to Passport to be Submitted before delivering your physical passport to your jurisdiction’s Chinese Embassy or Consulate-General (us.china-embassy.gov.cn).',
    },
    {
      question: 'How are U.S. academic or federal documents apostilled for use in China?',
      answer: 'Since November 7, 2023, the Chinese Embassy and Consulates in the U.S. no longer issue traditional consular authentication for U.S. public documents. Federal documents (such as FBI background checks) are apostilled by the U.S. Department of State Office of Authentications using Form DS-4194 (travel.state.gov). State-issued or notarized records (diplomas, transcripts, vital records) are apostilled by the issuing state’s Secretary of State.',
    },
    {
      question: 'Is WDOMS listing alone enough for a U.S. citizen studying MBBS in China to sit the USMLE?',
      answer: 'No. To apply for ECFMG Certification and sit the USMLE, the Chinese medical school’s listing on wdoms.org must carry an active ECFMG Sponsor Note covering your graduation years, and you must meet ECFMG’s WFME-recognized accreditation requirements (ecfmg.org). Verify both before paying any deposit.',
    },
    {
      question: 'Which English-taught AI, China Studies, Law, JV, and Language programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include Tsinghua Chinese Language Program (¥12,600/semester confirmed), ECNU Global China Program (¥20,000/semester confirmed), SISU International Relations Master (¥26,000/yr confirmed), Tsinghua SIGS AI and Large Model Science Masters (¥33,000/yr confirmed), Nanjing Medical University Public Health Master (¥34,000/yr confirmed), Tsinghua Data Science PhD (¥40,000/yr confirmed), Xiamen International Law Master (¥45,000/yr confirmed), Zhejiang University China Studies (MCS) Master (¥66,000/yr confirmed), Wenzhou-Kean Computer Science BS (¥68,000/yr confirmed), and Zhejiang University iMBA (¥218,000/program confirmed).',
    },
  ],
  alertTargetLabel: 'United States 2027 X1 COVA, Apostille, CSC, Travel Advisory & ECFMG Updates',
  verifiedPrograms: [
    {
      programSlug: 'wenzhou-kean-university-computer-science-bs',
      universitySlug: 'wenzhou-kean-university',
      programName: 'Bachelor of Science in Computer Science',
      universityName: 'Wenzhou-Kean University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥68,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-university-doctoral-program-in-data-science-and-information-technology-doctorate',
      universitySlug: 'tsinghua-university',
      programName: 'Doctoral Program in Data Science and Information Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-03-master',
      universitySlug: 'tsinghua-university',
      programName: 'Artificial Intelligence',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-11-master',
      universitySlug: 'tsinghua-university',
      programName: 'Large Model Science and Engineering',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-china-studies-mcs-master',
      universitySlug: 'zhejiang-university',
      programName: 'China Studies (MCS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥66,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-business-administration-master',
      universitySlug: 'zhejiang-university',
      programName: 'Business Administration (iMBA)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥218,000/program (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'shanghai-international-studies-university-international-relations-master',
      universitySlug: 'shanghai-international-studies-university',
      programName: 'International Relations',
      universityName: 'Shanghai International Studies University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥26,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-international-law-master-english',
      universitySlug: 'xiamen-university',
      programName: 'International Law',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'east-china-normal-university-global-china-program',
      universitySlug: 'east-china-normal-university',
      programName: 'Global China Program',
      universityName: 'East China Normal University',
      degreeLevel: 'other',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-university-chinese-language-program-language',
      universitySlug: 'tsinghua-university',
      programName: 'Chinese Language Program',
      universityName: 'Tsinghua University',
      degreeLevel: 'language',
      teachingLanguage: 'English',
      tuitionNote: '¥12,600/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'nanjing-medical-university-public-health-and-preventive-medicine-master',
      universitySlug: 'nanjing-medical-university',
      programName: 'Public Health and Preventive Medicine',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'wenzhou-kean-university',
    'tsinghua-university',
    'zhejiang-university',
    'shanghai-international-studies-university',
    'xiamen-university',
    'east-china-normal-university',
    'nanjing-medical-university',
    'beijing-university-of-posts-and-telecommunications',
    'shanghai-university-of-finance-and-economics',
    'xian-jiaotong-university',
    'harbin-institute-of-technology',
  ],
}

const UNITED_KINGDOM_PROFILE: EuropeAmericasCountryProfile = {
  slug: 'united-kingdom',
  countryName: 'United Kingdom',
  metaTitle: 'Study in China from the UK (2027): X1 Visa-Free Rule, FCDO Apostille, UK ENIC & CSC Guide',
  metaDescription: 'English-language 2027 guide for UK applicants: why China’s 30-day visa-free policy excludes X1 degree study, FCDO Apostille (gov.uk/get-document-legalised), UK ENIC (enic.org.uk) degree comparability, GMC (gmc-uk.org) overseas medical checks, and verified catalog tuition.',
  eyebrow: 'Europe Country Track · English Only',
  title: 'United Kingdom to China: 2027 X1 Visa, FCDO Apostille, UK ENIC & CSC Guide',
  description: 'Understand why UK 30-day visa-free entry explicitly excludes formal degree study, legalise UK documents via the FCDO Apostille service, evaluate returning Chinese degrees through UK ENIC, verify GMC rules before considering MBBS, and compare confirmed English-taught programs.',
  quickAnswer: 'UK applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A calls publicized via the Chinese Embassy in the UK (gb.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Finance, Data Science, Economics, International Commercial Law, Architecture, Computer Science, International Relations, and China Studies. Three UK-specific compliance rules are essential before departing: first, China’s 30-day unilateral visa-free policy for UK ordinary passport holders covers business, tourism, family/friend visits, exchanges, and transit ONLY—study, work, and journalism are explicitly excluded, so long-term degree study (>180 days) requires an X1 student visa obtained in advance via the Chinese Visa Application Service Centre in the UK (visaforchina.cn) using an Admission Notice and JW201/JW202; second, the Chinese Embassy and Consulates in the UK no longer process consular legalization for UK public documents—obtain a UK Hague Apostille (paper or e-Apostille) from the FCDO Legalisation Office (gov.uk/get-document-legalised), with private or academic certificate copies typically certified by a UK solicitor or notary public first; third, for degree comparability back in the UK, use UK ENIC (enic.org.uk, operated by Ecctis) for Statements of Comparability—and if considering a Chinese MBBS degree, verify GMC acceptance rules (gmc-uk.org), WDOMS listing, EPIC primary-source verification, and PLAB/UKMLA requirements before enrolling. Catalog-verified tuition benchmarks include SUFE Finance Bachelor at ¥15,000/semester (confirmed), ECNU Global China Program at ¥20,000/semester (confirmed), BUPT CS Bachelor at ¥24,600/yr (confirmed), SISU International Relations Master at ¥26,000/yr (confirmed), ECUPL International Commercial Law Bachelor at ¥30,000/yr (confirmed), Tsinghua SIGS Architecture and Data Science Masters at ¥33,000/yr (confirmed), Xiamen Applied Economics Master at ¥45,000/yr (confirmed), Zhejiang University Data Science (iMDS) Master at ¥50,000/yr (confirmed), Zhejiang University China Studies (MCS) Master at ¥66,000/yr (confirmed), and Zhejiang University Finance (iMF) Master at ¥180,000/program (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'FCDO Apostille (UK)',
    'UK ENIC Comparability',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes study',
    'gov.uk/get-document-legalised',
    'enic.org.uk degree evaluation',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (UK Embassy Track)',
      'UK Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor gb.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Agency Number, and confirm CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'UK graduates targeting Data Science, Finance, Architecture, AI, Law, or China Studies',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B windows',
    ],
    [
      '3. Self-Funded Finance, Data, Law & Policy',
      'Applicants financing English-medium degrees across Shanghai, Hangzhou, Beijing, and Xiamen',
      'Catalog benchmarks: ¥15,000/semester confirmed (SUFE Finance BS), ¥24,600/yr confirmed (BUPT CS BS), ¥26,000/yr confirmed (SISU IR MS), ¥30,000/yr confirmed (ECUPL Law BS), ¥33,000/yr confirmed (Tsinghua SIGS Arch & DS MS), ¥45,000/yr confirmed (Xiamen Applied Econ MS), ¥50,000/yr confirmed (ZJU iMDS), ¥66,000/yr confirmed (ZJU MCS), ¥180,000/program confirmed (ZJU iMF)',
      'Legalise UK degrees/transcripts if requested using an FCDO Apostille; use UK ENIC (enic.org.uk) after graduation for UK employers',
    ],
    [
      '4. Global China Immersion & Medical Check',
      'UK students testing Mandarin/China studies or verifying medical licensing pathways',
      'Catalog benchmark: ¥20,000/semester confirmed (ECNU Global China Program)',
      'For MBBS in China, check gmc-uk.org (including non-accepted qualification lists), WDOMS, EPIC verification, and PLAB/UKMLA before paying deposits',
    ],
  ],
  visaAndJw202Steps: [
    'Verify the visa rule first: China’s 30-day unilateral visa-free entry for UK ordinary passport holders applies to business, tourism, family/friend visits, exchanges, and transit ONLY. Study, work, and journalism are explicitly excluded—degree study (>180 days) requires an X1 visa.',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your British passport number, full name, and date of birth match verbatim.',
    'Complete the online COVA visa application (consular.mfa.gov.cn/VISA/) and follow submission instructions on gb.china-embassy.gov.cn and the Chinese Visa Application Service Centre UK portal (visaforchina.cn).',
    'Attend your designated UK CVASC (London, Manchester, or Edinburgh, per jurisdiction) for mandatory X1 biometric fingerprint collection and on-site photo, bringing your passport, COVA printout, Admission Notice, and JW201/JW202.',
    'For UK academic or civil documents requested by Chinese universities or authorities, obtain an FCDO Apostille (gov.uk/get-document-legalised)—private/academic certificates typically require UK solicitor or notary certification first.',
    'Within 30 days of arriving in China on an X1 visa, complete local residence registration and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any agent claiming UK citizens can begin a degree in China under the 30-day visa-free policy—study is explicitly excluded, and long-term students must hold an X1 visa backed by JW201/JW202 before travel.',
    'Do NOT pay intermediaries for Chinese Embassy legalization in London—the Chinese Embassy and Consulates in the UK ceased consular legalization for UK public documents; use the official FCDO Apostille service (gov.uk/get-document-legalised).',
    'Remember that UK ENIC (enic.org.uk) evaluates foreign degrees for use IN the UK—it is not a Chinese admissions portal or CHSI substitute.',
    'Before enrolling in a Chinese MBBS degree expecting NHS/GMC registration, check the General Medical Council (gmc-uk.org) pages on acceptable/non-accepted overseas primary medical qualifications, EPIC primary-source verification, and PLAB/UKMLA rules.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal bank accounts or messenger-app brokers.',
    'Retain exclusive personal ownership of your campuschina.org credentials, university .edu.cn portal login, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the United Kingdom',
      publisher: 'Chinese Embassy in London',
      url: 'https://gb.china-embassy.gov.cn/',
    },
    {
      title: 'Chinese Visa Application Service Centre (UK Portal)',
      publisher: 'CVASC United Kingdom',
      url: 'https://www.visaforchina.cn/',
    },
    {
      title: 'GOV.UK — Get Your Document Legalised (FCDO Apostille)',
      publisher: 'Foreign, Commonwealth & Development Office',
      url: 'https://www.gov.uk/get-document-legalised',
    },
    {
      title: 'UK ENIC — International Qualification Recognition (Ecctis)',
      publisher: 'UK ENIC',
      url: 'https://www.enic.org.uk/',
    },
    {
      title: 'General Medical Council (GMC) — Overseas Medical Qualifications',
      publisher: 'General Medical Council UK',
      url: 'https://www.gmc-uk.org/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can British citizens enter China visa-free for 30 days to start a university degree?',
      answer: 'No. China’s 30-day unilateral visa-free policy for UK ordinary passport holders covers business, tourism, family/friend visits, exchanges, and transit only. Formal study, work, and journalism are explicitly excluded (gb.china-embassy.gov.cn). Long-term degree programs (>180 days) require an X1 visa applied in advance via CVASC UK (visaforchina.cn) with an Admission Notice and JW201/JW202.',
    },
    {
      question: 'How do UK students apostille degree certificates or background checks for China?',
      answer: 'The Chinese Embassy and Consulates in the UK no longer process consular legalization for UK public documents. Submit documents to the UK FCDO Legalisation Office for a paper Apostille or e-Apostille at gov.uk/get-document-legalised. Non-government or academic certificate copies generally need certification by a registered UK solicitor or notary public before FCDO submission.',
    },
    {
      question: 'How are Chinese university degrees recognized back in the United Kingdom?',
      answer: 'UK ENIC (enic.org.uk, operated by Ecctis) is the official UK national agency that issues Statements of Comparability showing how completed Chinese degrees map to UK qualification frameworks for employers, universities, and professional bodies. For use inside China, credential verification is handled by CHSI (chsi.com.cn/en/).',
    },
    {
      question: 'What must UK medical applicants verify before studying MBBS in China?',
      answer: 'Check both WDOMS (wdoms.org) and the General Medical Council (gmc-uk.org), which assesses overseas primary medical qualifications individually and publishes lists of non-accepted qualifications. Graduates seeking UK registration must also complete EPIC primary-source verification through ECFMG, meet English standards, and pass PLAB/UKMLA requirements.',
    },
    {
      question: 'Which English-taught Finance, Data Science, Law, and Architecture programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SUFE Finance Bachelor (¥15,000/semester confirmed), ECNU Global China Program (¥20,000/semester confirmed), BUPT CS Bachelor (¥24,600/yr confirmed), SISU International Relations Master (¥26,000/yr confirmed), ECUPL International Commercial Law Bachelor (¥30,000/yr confirmed), Tsinghua SIGS Architecture and Data Science Masters (¥33,000/yr confirmed), Xiamen Applied Economics Master (¥45,000/yr confirmed), Zhejiang University Data Science (iMDS) Master (¥50,000/yr confirmed), Zhejiang University China Studies (MCS) Master (¥66,000/yr confirmed), and Zhejiang University Finance (iMF) Master (¥180,000/program confirmed).',
    },
  ],
  alertTargetLabel: 'United Kingdom 2027 X1 Visa, FCDO Apostille, UK ENIC, GMC & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'zhejiang-university-china-studies-mcs-master',
      universitySlug: 'zhejiang-university',
      programName: 'China Studies (MCS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥66,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-finance-imf-master',
      universitySlug: 'zhejiang-university',
      programName: 'Finance (iMF)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥180,000/program (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-data-science-imds-master',
      universitySlug: 'zhejiang-university',
      programName: 'Data Science (iMDS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥50,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'shanghai-university-of-finance-and-economics-finance-bachelor',
      universitySlug: 'shanghai-university-of-finance-and-economics',
      programName: 'Finance',
      universityName: 'Shanghai University of Finance and Economics',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥15,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-applied-economics-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Applied Economics',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave8-ecupl-international-commercial-law-bachelor-bachelor',
      universitySlug: 'east-china-university-of-political-science-and-law',
      programName: 'Law — International Commercial Law (Bachelor\'s Program)',
      universityName: 'East China University of Political Science and Law',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085100-01-master',
      universitySlug: 'tsinghua-university',
      programName: 'Master of Architecture in Future Human Habitats Design',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-13-master',
      universitySlug: 'tsinghua-university',
      programName: 'Data Science and Information Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'bupt-computer-science-and-technology-bachelor-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Computer Science and Technology',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥24,600/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'east-china-normal-university-global-china-program',
      universitySlug: 'east-china-normal-university',
      programName: 'Global China Program',
      universityName: 'East China Normal University',
      degreeLevel: 'other',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'shanghai-international-studies-university-international-relations-master',
      universitySlug: 'shanghai-international-studies-university',
      programName: 'International Relations',
      universityName: 'Shanghai International Studies University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥26,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'zhejiang-university',
    'shanghai-university-of-finance-and-economics',
    'xiamen-university',
    'east-china-university-of-political-science-and-law',
    'tsinghua-university',
    'beijing-university-of-posts-and-telecommunications',
    'east-china-normal-university',
    'shanghai-international-studies-university',
    'wenzhou-kean-university',
    'harbin-institute-of-technology',
    'nanjing-medical-university',
  ],
}

const GERMANY_PROFILE: EuropeAmericasCountryProfile = {
  slug: 'germany',
  countryName: 'Germany',
  metaTitle: 'Study in China from Germany (2027): anabin H+, DAAD, X1 Visa-Free Rule & Engineering Guide',
  metaDescription: 'English-language 2027 guide for German applicants: why China’s 30-day visa-free policy (extended to Dec 31, 2028) excludes X1 degree study, anabin (anabin.kmk.org) H+ university verification, DAAD (daad.de) scholarships, Hague Apostille rules, and confirmed STEM tuition.',
  eyebrow: 'Europe Country Track · English Only',
  title: 'Germany to China: 2027 anabin, DAAD, X1 Visa, Manufacturing & Energy Guide',
  description: 'Verify Chinese universities in anabin (H+), compare DAAD and CSC scholarship routes, understand why Germany’s 30-day visa-free policy excludes formal degree study, navigate Hague Apostille authentication, and explore English-taught Mechanical, Electrical, Power, Materials, and AI degrees.',
  quickAnswer: 'German applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Germany (de.china-embassy.gov.cn) alongside mobility guidance and funding programs cataloged by DAAD (daad.de); direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught STEM degrees in Mechanical Engineering, Intelligent Manufacturing, Electrical & Power Engineering, Sustainable Energy, Materials Science, Computer Science, and Chinese-plus-Robotics bridge programs. Three Germany-specific rules are vital before enrolling: first, although China extended its unilateral 30-day visa-free policy for German ordinary passport holders through December 31, 2028 (per de.china-embassy.gov.cn) covering business, tourism, family/friend visits, exchanges, transit, and short-term study tours such as official summer/winter camps, formal degree study and long-term academic programs (>180 days) are explicitly excluded and require an X1 student visa obtained in advance via CVASC Germany (visaforchina.cn) with an Admission Notice and JW201/JW202; second, before choosing a Chinese university, check its institutional classification (H+, H+/-, or H-) and degree comparability in Germany’s official anabin database (anabin.kmk.org, maintained by ZAB/KMK); third, because the Hague Apostille Convention took effect between Germany and mainland China on November 7, 2023 (auswaertiges-amt.de / de.china-embassy.gov.cn), German public documents use a Hague Apostille from the competent German federal or Länder authority instead of legacy consular legalization. For medicine/MBBS, China is treated as a third country with no automatic EU recognition—German state authorities (Approbationsbehörden) perform individual equivalency checks and typically require the Kenntnisprüfung plus C1 medical German Fachsprachprüfung (anerkennung-in-deutschland.de / bundesaerztekammer.de). Catalog-verified tuition benchmarks include ZUST Chinese Language plus Robotics at ¥17,000/program (confirmed), BIT Mechanical Engineering Bachelor at ¥30,000/yr (confirmed), Tsinghua SIGS Intelligent Manufacturing and Renewable Energy Masters at ¥33,000/yr (confirmed), NPU Materials Science Master at ¥33,000/yr (confirmed), HIT Mechanical Engineering Master at ¥34,000/yr (confirmed), Xi’an Jiaotong Mechanical, Electrical, and Power Engineering Masters at ¥39,000/yr (confirmed), Donghua CS Master at ¥40,000/yr (confirmed), and Tsinghua Environmental Science & New Energy PhD at ¥40,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'anabin H+ Check',
    'DAAD + CSC Paths',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'anabin.kmk.org verification',
    'daad.de / campuschina.org',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A & DAAD Mobility Guidance',
      'German undergraduate, Master’s, PhD, and research applicants under official bilateral/exchange calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (or DAAD grant terms where applicable)',
      'Monitor de.china-embassy.gov.cn, daad.de, and campuschina.org; check cycle Agency Numbers and CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'German STEM graduates targeting Manufacturing, Power, Energy, Materials, Robotics, or CS',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm both the host university’s H+ status on anabin.kmk.org and its 5-digit Agency Number on .edu.cn',
    ],
    [
      '3. Self-Funded Mechanical, Power & Clean Energy',
      'Applicants financing English-medium engineering degrees across Beijing, Harbin, Xi’an, Shenzhen, and Shanghai',
      'Catalog benchmarks: ¥30,000/yr confirmed (BIT Mech BS), ¥33,000/yr confirmed (Tsinghua SIGS Mfg & Energy MS, NPU Materials MS), ¥34,000/yr confirmed (HIT Mech MS), ¥39,000/yr confirmed (XJTU Mech/EE/Power MS), ¥40,000/yr confirmed (DHU CS MS, Tsinghua New Energy PhD)',
      'Obtain Hague Apostilles from the competent German federal or state authority before campus verification if requested',
    ],
    [
      '4. Robotics Bridge & Medical Recognition Check',
      'Students building Mandarin + robotics readiness, or evaluating Chinese medical qualifications',
      'Catalog benchmark: ¥17,000/program confirmed (ZUST Chinese Language plus Robotics)',
      'For MBBS/medicine, expect individual Länder equivalency review, Kenntnisprüfung, and C1 Fachsprachprüfung (no automatic Approbation)',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa eligibility first: Germany’s 30-day unilateral visa-free policy (extended through December 31, 2028) covers business, tourism, family/friend visits, exchanges, transit, and short-term study tours such as official summer/winter camps—formal degree study and long-term academic programs (>180 days) are excluded and require an X1 visa.',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your German passport number, full name, and birth date match verbatim.',
    'Complete the online COVA visa form (consular.mfa.gov.cn/VISA/) and check consular jurisdiction and appointment requirements via de.china-embassy.gov.cn and CVASC Germany (visaforchina.cn).',
    'Submit your valid passport, photo, printed COVA confirmation, Admission Notice, and JW201/JW202 in person at the designated CVASC in Germany (Berlin, Hamburg, Munich, Frankfurt, or Düsseldorf, per jurisdiction) for X1 biometric processing.',
    'For German public documents required in China, obtain a Hague Apostille from the competent German federal or state (Länder) authority instead of legacy embassy legalization (in force since November 7, 2023).',
    'Within 30 days of arriving in China on an X1 visa, complete local residence registration and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming German citizens can enroll in a full degree program in China under the 30-day visa-free waiver—long-term degree study (>180 days) requires an X1 visa backed by JW201/JW202 prior to arrival.',
    'Verify every Chinese university’s H+ status and degree comparability directly in the official anabin database (anabin.kmk.org) before paying tuition or deposits.',
    'Do NOT pay agencies for Chinese Embassy legalization in Berlin—since November 7, 2023, Hague Apostilles issued by competent German authorities replace traditional consular legalization.',
    'If considering medicine/MBBS in China, note there is NO automatic Approbation in Germany—verify third-country equivalency rules on anerkennung-in-deutschland.de and bundesaerztekammer.de before enrolling.',
    'Wire application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts.',
    'Retain exclusive personal ownership of your campuschina.org credentials, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Germany',
      publisher: 'Chinese Embassy in Berlin',
      url: 'https://de.china-embassy.gov.cn/',
    },
    {
      title: 'Chinese Visa Application Service Center (Germany Portal)',
      publisher: 'CVASC Germany',
      url: 'https://www.visaforchina.cn/',
    },
    {
      title: 'anabin — Information Portal for Foreign Educational Qualifications',
      publisher: 'ZAB / KMK Germany',
      url: 'https://anabin.kmk.org/',
    },
    {
      title: 'DAAD — German Academic Exchange Service (Scholarships & China Mobility)',
      publisher: 'DAAD',
      url: 'https://www.daad.de/',
    },
    {
      title: 'Federal Foreign Office (Auswärtiges Amt) — Apostille & Legalisation Info',
      publisher: 'Auswärtiges Amt Germany',
      url: 'https://www.auswaertiges-amt.de/',
    },
    {
      title: 'Anerkennung in Deutschland — Official Recognition Portal',
      publisher: 'Federal Government of Germany',
      url: 'https://www.anerkennung-in-deutschland.de/',
    },
    {
      title: 'German Medical Association (Bundesärztekammer) — Approbation Rules',
      publisher: 'Bundesärztekammer',
      url: 'https://www.bundesaerztekammer.de/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can German citizens start a university degree in China using the 30-day visa-free entry?',
      answer: 'No. While China extended unilateral 30-day visa-free entry for German ordinary passport holders through December 31, 2028 (covering business, tourism, family/friend visits, exchanges, transit, and short-term study tours like official summer/winter camps), formal degree and long-term study (>180 days) are explicitly excluded. Degree students must obtain an X1 visa in advance via CVASC Germany (visaforchina.cn) using JW201/JW202.',
    },
    {
      question: 'How can German students check whether a Chinese university degree is recognized in Germany?',
      answer: 'Look up the Chinese institution in the official anabin database (anabin.kmk.org, maintained by ZAB/KMK). An H+ rating confirms the university is recognized as a higher education institution in China; you should also verify the specific degree equivalence classification (entspricht / gleichwertig) before enrolling.',
    },
    {
      question: 'Do German public documents require Chinese Embassy legalization or a Hague Apostille?',
      answer: 'Since November 7, 2023, the Hague Apostille Convention has been in force between Germany and mainland China (auswaertiges-amt.de / de.china-embassy.gov.cn). German public documents destined for China require a Hague Apostille issued by the competent German federal or state (Länder) authority rather than traditional consular legalization.',
    },
    {
      question: 'Is a Chinese MBBS degree automatically recognized for medical Approbation in Germany?',
      answer: 'No. China is treated as a third country outside the EU/EEA. Regional German state authorities (Approbationsbehörden) evaluate your curriculum, clinical rotations, and internship individually, and typically require both the Kenntnisprüfung (knowledge exam) and the C1 medical German Fachsprachprüfung (anerkennung-in-deutschland.de / bundesaerztekammer.de).',
    },
    {
      question: 'Which English-taught Mechanical, Energy, Materials, and Robotics programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include ZUST Chinese Language plus Robotics (¥17,000/program confirmed), BIT Mechanical Engineering Bachelor (¥30,000/yr confirmed), Tsinghua SIGS Intelligent Manufacturing and Renewable Energy Masters (¥33,000/yr confirmed), NPU Materials Science Master (¥33,000/yr confirmed), HIT Mechanical Engineering Master (¥34,000/yr confirmed), Xi’an Jiaotong Mechanical, Electrical, and Power Engineering Masters (¥39,000/yr confirmed), Donghua CS Master (¥40,000/yr confirmed), and Tsinghua Environmental Science & New Energy PhD (¥40,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Germany 2027 anabin, DAAD/CSC, X1 Visa, Apostille & Engineering Updates',
  verifiedPrograms: [
    {
      programSlug: 'harbin-institute-of-technology-mechanical-engineering-master',
      universitySlug: 'harbin-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Harbin Institute of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'bit-mechanical-engineering-bachelor-english-beijing',
      universitySlug: 'beijing-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Beijing Institute of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xjtu-mechanical-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Mechanical Engineering',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xjtu-electrical-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Electrical Engineering',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xjtu-power-engineering-and-engineering-thermophysics-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Power Engineering and Engineering Thermophysics',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085500-01-master',
      universitySlug: 'tsinghua-university',
      programName: 'Intelligent Manufacturing',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085600-02-master',
      universitySlug: 'tsinghua-university',
      programName: 'Sustainable and Renewable Energy Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-university-doctoral-program-in-environmental-science-and-new-energy-technology-doctorate',
      universitySlug: 'tsinghua-university',
      programName: 'Doctoral Program in Environmental Science and New Energy Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-e621aef02494',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Materials Science',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'dhu-computer-science-and-technology-master-english',
      universitySlug: 'donghua-university',
      programName: 'Computer Science and Technology',
      universityName: 'Donghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-mve-jzh-zust-chinese-robotics-language',
      universitySlug: 'zhejiang-university-of-science-and-technology',
      programName: 'Chinese Language plus Robotics Program',
      universityName: 'Zhejiang University of Science and Technology',
      degreeLevel: 'language',
      teachingLanguage: 'English',
      tuitionNote: '¥17,000/program (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'harbin-institute-of-technology',
    'beijing-institute-of-technology',
    'xian-jiaotong-university',
    'tsinghua-university',
    'northwestern-polytechnical-university',
    'donghua-university',
    'zhejiang-university-of-science-and-technology',
    'zhejiang-university',
    'chongqing-university',
    'beijing-university-of-posts-and-telecommunications',
    'hangzhou-dianzi-university',
  ],
}

const FRANCE_PROFILE: EuropeAmericasCountryProfile = {
  slug: 'france',
  countryName: 'France',
  metaTitle: 'Study in China from France (2027): ENIC-NARIC, Campus France, X1 Visa & Notary Apostille',
  metaDescription: 'English-language 2027 guide for French applicants: why China’s 30-day visa-free policy (extended to Dec 31, 2028) excludes X1 degree study, ENIC-NARIC France (france-education-international.fr), Campus France, May 2025 notary Apostille (apostille.notaires.fr), and verified tuition.',
  eyebrow: 'Europe Country Track · English Only',
  title: 'France to China: 2027 X1 Visa, Notary Apostille, ENIC-NARIC & Aerospace Guide',
  description: 'Navigate bilateral CSC notices via the Chinese Embassy in France, distinguish France’s 30-day visa-free policy from mandatory X1 student visas, use the post-May 2025 French notary Apostille portal, understand ENIC-NARIC France comparability, and compare English-taught Aerospace, Design, Green Infrastructure, Economics, and Law programs.',
  quickAnswer: 'French applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A calls publicized via the Chinese Embassy in France (fr.china-embassy.gov.cn) alongside Franco-Chinese mobility frameworks referenced on Campus France (campusfrance.org); direct CSC Type B university nominations on campuschina.org; provincial and university scholarships; and self-funded English-taught degrees in Aerospace & Flight Vehicle Design, Architecture & Green Urban Infrastructure, Interactive Media & Design, International Law, Applied Economics, International Business, China Studies, and Mandarin bridge programs. Three France-specific rules are crucial before departing: first, although China extended its unilateral 30-day visa-free policy for French ordinary passport holders through December 31, 2028 (per fr.china-embassy.gov.cn) covering business, tourism, family visits, exchanges, and transit, long-term degree study (>180 days) is explicitly excluded and requires an X1 student visa obtained in advance via CVASC France (visaforchina.cn) backed by an Admission Notice and JW201/JW202; second, effective May 1, 2025, Apostille issuance in France transferred from courts of appeal (parquets généraux) to French notaries (Conseils régionaux / Chambres interdépartementales des notaires via apostille.notaires.fr and notaires.fr), replacing legacy double consular legalization for French public documents sent to mainland China; third, use France Éducation international — ENIC-NARIC France (france-education-international.fr) when requesting an official attestation de comparabilité for foreign degrees returning to France (whereas Campus France handles academic mobility guidance and French higher-education admissions). Catalog-verified tuition benchmarks include SWJTU Elementary Chinese Language at ¥7,000/semester (confirmed), NPU Aeronautical Science and Flight Vehicle Design Masters at ¥33,000/yr (confirmed), Tsinghua SIGS Architecture in Future Human Habitats Master at ¥33,000/yr (confirmed), GDUFS International Business Bachelor at ¥33,800/yr (confirmed), Xiamen International Law and Applied Economics Masters at ¥45,000/yr (confirmed), Tsinghua Green Environmental Infrastructure Master at ¥62,000/yr (confirmed), Zhejiang University China Studies (MCS) Master at ¥66,000/yr (confirmed), Tsinghua SIGS Interactive Media Design Master at ¥75,000/yr (confirmed), and Xiamen Design Master at ¥120,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'Notary Apostille (2025)',
    'ENIC-NARIC France',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes study',
    'apostille.notaires.fr portal',
    'france-education-international.fr',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A & Franco-Chinese Mobility',
      'French Bachelor, Master’s, PhD, and exchange applicants under official bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (verify airfare terms in current call)',
      'Monitor fr.china-embassy.gov.cn, campusfrance.org, and campuschina.org; check active Agency Numbers and CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'French graduates targeting Aerospace, Architecture, Green Infrastructure, Design, Economics, or Law',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B slot windows',
    ],
    [
      '3. Self-Funded Aerospace, Design & Green Tech',
      'Applicants financing English-medium engineering, aerospace, urban design, and media programs',
      'Catalog benchmarks: ¥33,000/yr confirmed (NPU Aerospace & Flight Vehicle MS, Tsinghua SIGS Arch MS), ¥62,000/yr confirmed (Tsinghua Green Infrastructure MS), ¥75,000/yr confirmed (Tsinghua SIGS Media Design MS), ¥120,000/yr confirmed (Xiamen Design MS)',
      'Request French public-document Apostilles via apostille.notaires.fr (not courts of appeal) if required for enrollment',
    ],
    [
      '4. Law, Economics, China Studies & Mandarin',
      'Humanities, business, and policy students building China-market fluency and legal/economic expertise',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Chinese), ¥33,800/yr confirmed (GDUFS Int’l Business BS), ¥45,000/yr confirmed (Xiamen Int’l Law & Applied Econ MS), ¥66,000/yr confirmed (ZJU MCS)',
      'Use ENIC-NARIC France (france-education-international.fr) for post-graduation diploma comparability statements in France',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa eligibility first: France’s 30-day unilateral visa-free policy (extended through December 31, 2028, per fr.china-embassy.gov.cn) covers business, tourism, family visits, exchanges, and transit only. Long-term study (>180 days) is excluded and requires an X1 visa.',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your French passport number, full name, and birth date match verbatim.',
    'Complete the online COVA visa form (consular.mfa.gov.cn/VISA/) and verify regional jurisdiction and appointment instructions via fr.china-embassy.gov.cn and CVASC France (visaforchina.cn).',
    'Submit your valid passport, photo, printed COVA confirmation, Admission Notice, and JW201/JW202 at the designated CVASC in France (Paris, Lyon, Marseille, or Strasbourg, per jurisdiction) for X1 biometric processing.',
    'For French public documents requested by Chinese universities or local authorities, apply for a Hague Apostille (or e-Apostille) through the French notarial portal (apostille.notaires.fr)—since May 1, 2025, notaries rather than appellate courts issue French Apostilles.',
    'Within 30 days of arriving in China on an X1 visa, complete local residence registration and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any agent claiming French citizens can begin a degree in China under the 30-day visa-free waiver—long-term degree study (>180 days) requires an X1 visa backed by JW201/JW202 prior to arrival.',
    'Do NOT rely on outdated guides pointing to appellate courts (parquets généraux) for Apostilles—since May 1, 2025, Apostille issuance in France belongs to French notaries via apostille.notaires.fr and notaires.fr.',
    'Distinguish official roles: ENIC-NARIC France (france-education-international.fr) issues attestations de comparabilité for foreign degrees used in France, while Campus France (campusfrance.org) coordinates mobility guidance—neither charges secret Chinese university seat-deposit fees.',
    'Verify bilateral CSC Type A notices ONLY on fr.china-embassy.gov.cn and campuschina.org, and check undergraduate CSCA rules directly on csca.cn.',
    'Wire application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal bank accounts or brokers.',
    'Retain exclusive personal ownership of your campuschina.org credentials, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in France',
      publisher: 'Chinese Embassy in Paris',
      url: 'https://fr.china-embassy.gov.cn/',
    },
    {
      title: 'Chinese Visa Application Service Center (France Portal)',
      publisher: 'CVASC France',
      url: 'https://www.visaforchina.cn/',
    },
    {
      title: 'France Éducation international — ENIC-NARIC France',
      publisher: 'France Éducation international',
      url: 'https://www.france-education-international.fr/',
    },
    {
      title: 'Campus France — International Higher Education Mobility',
      publisher: 'Campus France',
      url: 'https://www.campusfrance.org/',
    },
    {
      title: 'Notaires de France — Official Apostille Portal (Since May 1, 2025)',
      publisher: 'Conseil supérieur du notariat',
      url: 'https://apostille.notaires.fr/',
    },
    {
      title: 'Notaires de France — Apostille & Légalisation Reform Guide',
      publisher: 'Notaires de France',
      url: 'https://www.notaires.fr/fr/actualites/apostille-et-legalisation',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can French citizens start a degree program in China under the 30-day visa-free policy?',
      answer: 'No. China’s unilateral 30-day visa-free policy for French ordinary passport holders (extended through December 31, 2028, per fr.china-embassy.gov.cn) covers business, tourism, family visits, exchanges, and transit only. Long-term study (>180 days) is explicitly excluded and requires an X1 visa obtained in advance via CVASC France (visaforchina.cn) using an Admission Notice and JW201/JW202.',
    },
    {
      question: 'Who issues Hague Apostilles for French documents sent to China since May 2025?',
      answer: 'Effective May 1, 2025, Apostille issuance in France transferred from the parquets généraux des cours d’appel to French notaries (designated regional and interdepartmental chambers of notaries). Submit requests through the official portal at apostille.notaires.fr (see also notaires.fr/fr/actualites/apostille-et-legalisation). Traditional double consular legalization is no longer required for mainland China.',
    },
    {
      question: 'What is the difference between ENIC-NARIC France and Campus France for Chinese diplomas?',
      answer: 'France Éducation international hosts ENIC-NARIC France (france-education-international.fr), which issues official attestations de comparabilité comparing completed foreign degrees (such as Chinese diplomas) to French qualification levels for employers or administrative bodies. Campus France (campusfrance.org) coordinates international student mobility and official higher-education admissions information.',
    },
    {
      question: 'Where should French applicants verify bilateral China Government Scholarship (CSC) calls?',
      answer: 'Check official announcements on fr.china-embassy.gov.cn, review mobility resources on campusfrance.org, and submit scholarship applications directly on campuschina.org ($0 portal fee). Confirm active Agency Numbers and undergraduate CSCA rules (csca.cn) for the current cycle.',
    },
    {
      question: 'Which English-taught Aerospace, Design, Green Infrastructure, Law, and Business programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SWJTU Elementary Chinese Language (¥7,000/semester confirmed), NPU Aeronautical Science and Flight Vehicle Design Masters (¥33,000/yr confirmed), Tsinghua SIGS Architecture in Future Human Habitats Master (¥33,000/yr confirmed), GDUFS International Business Bachelor (¥33,800/yr confirmed), Xiamen International Law and Applied Economics Masters (¥45,000/yr confirmed), Tsinghua Green Environmental Infrastructure Master (¥62,000/yr confirmed), Zhejiang University China Studies (MCS) Master (¥66,000/yr confirmed), Tsinghua SIGS Interactive Media Design Master (¥75,000/yr confirmed), and Xiamen Design Master (¥120,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'France 2027 X1 Visa, Notary Apostille, ENIC-NARIC, Campus France & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'npu-master-9f0295adce92',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Aeronautical and Astronautical Science and Technology',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-a0d0156720a6',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Flight Vehicle Design',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-design-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Design',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥120,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-05-master',
      universitySlug: 'tsinghua-university',
      programName: 'Interactive Media Design and Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥75,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-university-masters-program-in-green-environmental-infrastructure-master',
      universitySlug: 'tsinghua-university',
      programName: "Master's Program in Green Environmental Infrastructure",
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥62,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085100-01-master',
      universitySlug: 'tsinghua-university',
      programName: 'Master of Architecture in Future Human Habitats Design',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-international-law-master-english',
      universitySlug: 'xiamen-university',
      programName: 'International Law',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-applied-economics-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Applied Economics',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-china-studies-mcs-master',
      universitySlug: 'zhejiang-university',
      programName: 'China Studies (MCS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥66,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'guangdong-university-of-foreign-studies-international-business-bachelor',
      universitySlug: 'guangdong-university-of-foreign-studies',
      programName: 'International Business',
      universityName: 'Guangdong University of Foreign Studies',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥33,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'southwest-jiaotong-university-chinese-language-elementary',
      universitySlug: 'southwest-jiaotong-university',
      programName: 'Elementary Chinese Language Programme',
      universityName: 'Southwest Jiaotong University',
      degreeLevel: 'language',
      teachingLanguage: 'English',
      tuitionNote: '¥7,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'northwestern-polytechnical-university',
    'xiamen-university',
    'tsinghua-university',
    'zhejiang-university',
    'guangdong-university-of-foreign-studies',
    'southwest-jiaotong-university',
    'east-china-normal-university',
    'shanghai-international-studies-university',
    'donghua-university',
    'xian-jiaotong-university',
    'harbin-institute-of-technology',
  ],
}

export const EUROPE_AMERICAS_COUNTRY_PROFILES: Record<
  EuropeAmericasCountrySlug,
  EuropeAmericasCountryProfile
> = {
  'united-states': UNITED_STATES_PROFILE,
  'united-kingdom': UNITED_KINGDOM_PROFILE,
  germany: GERMANY_PROFILE,
  france: FRANCE_PROFILE,
}

export const EUROPE_AMERICAS_COUNTRY_TRACKS: readonly EuropeAmericasCountryProfile[] =
  EUROPE_AMERICAS_COUNTRY_SLUGS.map((slug) => EUROPE_AMERICAS_COUNTRY_PROFILES[slug])

export const EUROPE_AMERICAS_PREFERRED_UNIVERSITIES: Record<
  EuropeAmericasCountrySlug,
  readonly string[]
> = {
  'united-states': UNITED_STATES_PROFILE.preferredUniversitySlugs,
  'united-kingdom': UNITED_KINGDOM_PROFILE.preferredUniversitySlugs,
  germany: GERMANY_PROFILE.preferredUniversitySlugs,
  france: FRANCE_PROFILE.preferredUniversitySlugs,
}

export function getEuropeAmericasCountryProfile(
  slug: string,
): EuropeAmericasCountryProfile | null {
  return (EUROPE_AMERICAS_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? EUROPE_AMERICAS_COUNTRY_PROFILES[slug as EuropeAmericasCountrySlug]
    : null
}
