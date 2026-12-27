/**
 * Country-track shard: East and South Asia source countries
 * (Pakistan, South Korea, Japan, Singapore).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts and
 * LatamApacCountryProfile in ./country-shard-latam-apac.ts. Kept completely
 * dependency-free (no server-only import) so scripts and integrators can load it
 * directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * EAST_SOUTH_ASIA_COUNTRY_PROFILES and EAST_SOUTH_ASIA_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed or reference) and direct cycle-sensitive questions to official notices.
 */

export const EAST_SOUTH_ASIA_COUNTRY_SLUGS = [
  'pakistan',
  'south-korea',
  'japan',
  'singapore',
] as const
export type EastSouthAsiaCountrySlug = (typeof EAST_SOUTH_ASIA_COUNTRY_SLUGS)[number]

export interface EastSouthAsiaCountryFaq {
  question: string
  answer: string
}

export interface EastSouthAsiaCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface EastSouthAsiaVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface EastSouthAsiaCountryProfile {
  slug: EastSouthAsiaCountrySlug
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
  officialSources: EastSouthAsiaCountryOfficialSource[]
  faqs: EastSouthAsiaCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly EastSouthAsiaVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: EastSouthAsiaCountryOfficialSource[] = [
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

const WDOMS_SOURCE: EastSouthAsiaCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: EastSouthAsiaCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const PAKISTAN_PROFILE: EastSouthAsiaCountryProfile = {
  slug: 'pakistan',
  countryName: 'Pakistan',
  metaTitle: 'Study in China from Pakistan (2027): CSC, HEC, PM&DC NRE, MBBS & X1 Visa Guide',
  metaDescription: 'English-language 2027 guide for Pakistani applicants: bilateral CSC Type A jointly screened by HEC (hec.gov.pk) and pk.china-embassy.gov.cn, PM&DC (pmdc.pk) recognition & NRE medical licensing rules, MOFA Apostille (apostille.mofa.gov.pk), Gerry’s CVASC X1 visa filing, and verified catalog tuition.',
  eyebrow: 'South Asia Country Track · English Only',
  title: 'Pakistan to China: 2027 CSC, HEC, PM&DC NRE, Engineering & MBBS Guide',
  description: 'Navigate bilateral CSC Type A nominations through HEC Pakistan and the Chinese Embassy in Islamabad, direct CSC Type B university tracks, PM&DC (pmdc.pk) foreign medical graduate NRE requirements, MOFA Apostille attestation, and Gerry’s CVASC X1 visa steps.',
  quickAnswer: 'Pakistani applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A nominations screened jointly by the Higher Education Commission of Pakistan (hec.gov.pk) and the Chinese Embassy in Pakistan (pk.china-embassy.gov.cn) alongside campuschina.org (2027 bilateral reference cutoff: 2027-01-05, Agency Number 5861; individual direct applications to the embassy are not accepted under the HEC bilateral call); direct CSC Type B university nominations on campuschina.org; provincial/university scholarships; and self-funded English-taught degrees in Clinical Medicine (MBBS), Pharmacy, Civil Engineering, Electrical Engineering, Computer Science, Software Engineering, and Chinese Language bridge programs. Three Pakistan-specific compliance steps are critical before paying deposits: first, medical applicants must verify university recognition directly on the Pakistan Medical and Dental Council portal (pmdc.pk) and WDOMS (wdoms.org), meet PM&DC pre-enrollment criteria (including HSSC/FSc Pre-Medical marks, MDCAT qualification, and student registration on pmdc.pk), and prepare for the mandatory National Registration Examination (NRE) Steps 1 and 2 to obtain a full practice license in Pakistan; second, because Pakistan and China both participate in the Hague Apostille Convention (effective in Pakistan March 9, 2023), attest educational records through HEC (hec.gov.pk) / IBCC first and then obtain a Pakistani Apostille via MOFA (apostille.mofa.gov.pk); third, check undergraduate CSCA testing rules on csca.cn. Catalog-verified tuition benchmarks include Southwest Jiaotong University Elementary Chinese Language Programme at ¥7,000/semester (confirmed), Hangzhou Dianzi University Software Engineering Bachelor at ¥20,000/yr (confirmed), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), ZJUT Pharmacy Master at ¥24,800/yr (confirmed), Chongqing University Civil Engineering Bachelor at ¥25,000/yr (confirmed), Nanjing Medical University MBBS at ¥30,000/yr (confirmed), Southeast University MBBS at ¥32,800/yr (confirmed), HIT Civil Engineering Master at ¥34,000/yr (confirmed), Xiamen University MBBS at ¥38,000/yr (confirmed), Xi’an Jiaotong University Electrical Engineering Master at ¥39,000/yr (confirmed), and Guangzhou Medical University MBBS at ¥40,000/yr (confirmed).',
  stats: [
    'HEC + Embassy Type A',
    'PM&DC (pmdc.pk) / NRE',
    'MOFA Apostille + CVASC',
    '$0 Portal Fee',
  ],
  statLabels: [
    'Joint bilateral screening',
    'Mandatory MBBS exam path',
    'Gerry’s ISB / LHE / KHI',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (HEC Bilateral Track)',
      'Pakistani Bachelor, Master’s, and PhD applicants nominated under the HEC–China bilateral call',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Apply through both hec.gov.pk and campuschina.org using the cycle Agency Number; direct embassy individual applications are not accepted',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Pakistani Master’s and PhD candidates targeting Engineering, Power, Computing, Pharmacy, or Sciences',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and confirm active Type B intake slots',
    ],
    [
      '3. Self-Funded Civil, Power, CS & Pharmacy',
      'Applicants financing English-medium engineering, software, telecom, pharmacy, or Mandarin bridge programs',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Chinese), ¥20,000/yr confirmed (HDU Software BS), ¥24,600/yr confirmed (BUPT CS BS), ¥24,800/yr confirmed (ZJUT Pharmacy MS), ¥25,000/yr confirmed (CQU Civil BS), ¥34,000/yr confirmed (HIT Civil MS), ¥39,000/yr confirmed (XJTU EE MS)',
      'Attest degrees via HEC/IBCC and obtain MOFA Apostille (apostille.mofa.gov.pk) before campus registration',
    ],
    [
      '4. English-Taught MBBS (Clinical Medicine)',
      'Pre-medical applicants meeting PM&DC baseline FSc/MDCAT criteria and planning to sit the NRE',
      'Catalog benchmarks: ¥30,000/yr confirmed (NJMU MBBS), ¥32,800/yr confirmed (SEU MBBS), ¥38,000/yr confirmed (Xiamen MBBS), ¥40,000/yr confirmed (GMU MBBS)',
      'Verify university listing on pmdc.pk and wdoms.org plus PM&DC student registration rules before paying any seat deposit',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your Pakistani passport number, full name, and date of birth match verbatim.',
    'Attest academic documents through HEC (hec.gov.pk) or IBCC (secondary certificates) and obtain a Hague Apostille via MOFA Pakistan (apostille.mofa.gov.pk). If your Police Character Certificate lacks a digital QR code, obtain MOFA apostille/attestation for it as well.',
    'Complete the online visa application form through visaforchina.cn / COVA (consular.mfa.gov.cn/VISA/) and prepare your passport (>6 months valid), CNIC copy, Admission Notice, JW201/JW202, Police Character Certificate, and scholarship or financial proof (bank statement equivalent to at least US$2,500 per academic year for the full study duration, per CVASC checklists).',
    'Submit documents in person at your regional Gerry’s-operated Chinese Visa Application Service Center (Islamabad, Lahore, or Karachi via visaforchina.cn) for mandatory X1 (>180 days) biometric fingerprint collection.',
    'Within 30 days of arriving in China on an X1 visa, complete local residence registration and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Verify every Chinese medical university’s recognition status directly on the official Pakistan Medical and Dental Council website (pmdc.pk) and WDOMS (wdoms.org)—ignore agent lists claiming guaranteed PM&DC approval or NRE exemptions.',
    'Complete PM&DC pre-enrollment checks (including FSc/MDCAT thresholds and online student registration on pmdc.pk) before wiring any MBBS admission fee or seat deposit.',
    'Monitor bilateral CSC Type A scholarship calls ONLY on hec.gov.pk, pk.china-embassy.gov.cn, and campuschina.org—reject brokers selling guaranteed HEC nominations.',
    'Attest and apostille degrees, transcripts, and Police Character Certificates directly through HEC/IBCC and MOFA (apostille.mofa.gov.pk) rather than unverified document agents.',
    'Wire tuition and dorm fees ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or unofficial intermediaries.',
    'Keep direct personal ownership of your campuschina.org login, university .edu.cn portal account, registered email, and original JW201/JW202 forms, and confirm undergraduate CSCA rules on csca.cn.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Pakistan',
      publisher: 'Chinese Embassy in Islamabad',
      url: 'https://pk.china-embassy.gov.cn/',
    },
    {
      title: 'Higher Education Commission (HEC) Pakistan — Scholarships & Attestation',
      publisher: 'HEC Pakistan',
      url: 'https://www.hec.gov.pk/',
    },
    {
      title: 'Pakistan Medical & Dental Council (PM&DC) — Recognition & NRE',
      publisher: 'PM&DC',
      url: 'https://pmdc.pk/',
    },
    {
      title: 'Ministry of Foreign Affairs Pakistan — Apostille Portal',
      publisher: 'MOFA Pakistan',
      url: 'https://apostille.mofa.gov.pk/',
    },
    {
      title: 'Chinese Visa Application Service Center (Pakistan — Islamabad / Lahore / Karachi)',
      publisher: 'CVASC / Gerry’s Pakistan',
      url: 'https://www.visaforchina.cn/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Pakistani students apply for the bilateral CSC Type A scholarship?',
      answer: 'Pakistani applicants apply jointly through the Higher Education Commission of Pakistan (hec.gov.pk) and the CSC portal (campuschina.org) under the official bilateral call announced with the Chinese Embassy in Islamabad (pk.china-embassy.gov.cn). Direct individual applications to the embassy are not accepted under the HEC bilateral track. Confirm current Agency Numbers and CSCA requirements (csca.cn) on the active notice.',
    },
    {
      question: 'What must Pakistani MBBS graduates from China complete before practicing in Pakistan?',
      answer: 'Graduates must hold a degree from a Chinese medical university recognized by the Pakistan Medical and Dental Council (pmdc.pk) and listed on WDOMS (wdoms.org), meet PM&DC pre-enrollment criteria (including HSSC/FSc Pre-Medical marks, MDCAT qualification, and PM&DC student registration), and pass both steps of the mandatory National Registration Examination (NRE) to receive a full license to practice.',
    },
    {
      question: 'Do Pakistani educational documents require embassy legalization or an Apostille for China?',
      answer: 'Both Pakistan and China are parties to the Hague Apostille Convention (effective in Pakistan from March 9, 2023). Educational certificates are typically attested by HEC (hec.gov.pk) or IBCC first, then submitted to the Ministry of Foreign Affairs (apostille.mofa.gov.pk) for an official Apostille instead of legacy double-consular legalization.',
    },
    {
      question: 'Where do Pakistani applicants submit X1 student visa files and biometrics?',
      answer: 'Ordinary passport holders submit X1 visa applications in person through the Gerry’s-operated Chinese Visa Application Service Centers in Islamabad, Lahore, or Karachi (visaforchina.cn). Bring your printed online application, valid passport, CNIC copy, Admission Notice, JW201/JW202, Police Character Certificate (MOFA-attested/apostilled if without a QR code), and financial proof (at least US$2,500 per academic year equivalent unless fully funded by a scholarship).',
    },
    {
      question: 'Which English-taught MBBS, Engineering, Computing, and Pharmacy programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SWJTU Elementary Chinese Language (¥7,000/semester confirmed), HDU Software Engineering Bachelor (¥20,000/yr confirmed), BUPT Computer Science Bachelor (¥24,600/yr confirmed), ZJUT Pharmacy Master (¥24,800/yr confirmed), Chongqing University Civil Engineering Bachelor (¥25,000/yr confirmed), Nanjing Medical University MBBS (¥30,000/yr confirmed), Southeast University MBBS (¥32,800/yr confirmed), HIT Civil Engineering Master (¥34,000/yr confirmed), Xiamen University MBBS (¥38,000/yr confirmed), Xi’an Jiaotong University Electrical Engineering Master (¥39,000/yr confirmed), and Guangzhou Medical University MBBS (¥40,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Pakistan 2027 HEC/CSC, PM&DC (pmdc.pk) NRE, MOFA Apostille & CVASC Updates',
  verifiedPrograms: [
    {
      programSlug: 'xiamen-university-clinical-medicine-mbbs-bachelor-english',
      universitySlug: 'xiamen-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Xiamen University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥38,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'nanjing-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'nanjing-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b',
      universitySlug: 'southeast-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Southeast University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'guangzhou-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'guangzhou-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Guangzhou Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'chongqing-university-civil-engineering-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Civil Engineering',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'harbin-institute-of-technology-civil-engineering-master',
      universitySlug: 'harbin-institute-of-technology',
      programName: 'Civil Engineering',
      universityName: 'Harbin Institute of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'bupt-computer-science-and-technology-bachelor-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Computer Science and Technology',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥24,600/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'hangzhou-dianzi-university-software-engineering-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Software Engineering',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-pharmacy-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Pharmacy',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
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
    'xiamen-university',
    'nanjing-medical-university',
    'southeast-university',
    'guangzhou-medical-university',
    'chongqing-university',
    'harbin-institute-of-technology',
    'xian-jiaotong-university',
    'beijing-university-of-posts-and-telecommunications',
    'hangzhou-dianzi-university',
    'zhejiang-university-of-technology',
    'southwest-jiaotong-university',
  ],
}

const SOUTH_KOREA_PROFILE: EastSouthAsiaCountryProfile = {
  slug: 'south-korea',
  countryName: 'South Korea',
  metaTitle: 'Study in China from South Korea (2027): CSC, NIIED, X1 Visa-Free Rule & Semiconductors Guide',
  metaDescription: 'English-language 2027 guide for South Korean applicants: bilateral CSC Type A via kr.china-embassy.gov.cn and NIIED (niied.go.kr), why China’s 30-day visa-free entry does NOT cover X1 degree study, MOHW/Kuksiwon foreign medical school rules, apostille.go.kr authentication, and verified tuition.',
  eyebrow: 'East Asia Country Track · English Only',
  title: 'South Korea to China: 2027 CSC, Semiconductors, AI, Finance & X1 Visa Guide',
  description: 'Navigate bilateral CSC Type A and NIIED exchange pathways, understand why 30-day visa-free entry excludes degree study, verify MOHW and Kuksiwon rules before enrolling in medical programs, and compare catalog-verified programs in Integrated Circuits, AI, Computing, Finance, and China Studies.',
  quickAnswer: 'South Korean applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A nominations publicized via the Chinese Embassy in South Korea (kr.china-embassy.gov.cn) and Korea’s NIIED (niied.go.kr) / Ministry of Education exchange frameworks on campuschina.org; direct CSC Type B university nominations on campuschina.org; provincial/university scholarships; and self-funded English-taught degrees in Integrated Circuits, Artificial Intelligence, Computer Science, Mechanical Engineering, Finance, International Economics & Trade, China Studies, and Mandarin bridge programs. Three South Korea-specific rules are crucial before departing: first, do NOT enter China using a short-term 30-day visa-free entry to pursue formal degree or long-term study (>180 days)—universities cannot legally register degree students without an X1 student visa issued in advance from the CVAC in South Korea (visaforchina.cn) backed by an Admission Notice and JW201/JW202; second, if considering MBBS in China, remember that WDOMS listing alone does NOT guarantee Korean licensing eligibility—the specific Chinese school and program must be recognized by South Korea’s Ministry of Health and Welfare (mohw.go.kr), and graduates must pass the Kuksiwon Preliminary Examination (kuksiwon.or.kr) before sitting for the KMLE; third, authenticate Korean academic records via MOFA’s Apostille portal (apostille.go.kr) and check undergraduate CSCA testing rules on csca.cn. Catalog-verified tuition benchmarks include SWJTU Elementary Chinese Language at ¥7,000/semester (confirmed), HDU AI Bachelor at ¥20,000/yr (confirmed), SUFE International Economics and Trade Bachelor at ¥15,000/semester (confirmed), ECNU Global China Program at ¥20,000/semester (confirmed), BUPT CS Bachelor at ¥24,600/yr (confirmed), BIT Mechanical Engineering Bachelor at ¥30,000/yr (confirmed), Tsinghua SIGS Integrated Circuits and AI Masters at ¥33,000/yr (confirmed), Donghua CS Master at ¥40,000/yr (confirmed), Xiamen Finance Master at ¥45,000/yr (confirmed), and Zhejiang University China Studies (MCS) Master at ¥66,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'IC, AI, Trade & China',
    'MOHW + Kuksiwon Check',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes study',
    'Top Korean demand tracks',
    'Mandatory medical verification',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A & NIIED Bilateral Exchanges',
      'South Korean undergraduate, Master’s, PhD, and exchange applicants under government calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (verify airfare rules in current call)',
      'Monitor kr.china-embassy.gov.cn and niied.go.kr notices, submit on campuschina.org with the cycle Agency Number, and confirm CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Korean Bachelor/Master’s graduates targeting Semiconductors, AI, Computing, Finance, or China Studies',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B slot windows',
    ],
    [
      '3. Self-Funded Tech, Semiconductors & Business',
      'Applicants financing English-medium degrees in IC Systems, AI, Mechanical, CS, Finance, or Trade',
      'Catalog benchmarks: ¥20,000/yr confirmed (HDU AI BS), ¥15,000/semester confirmed (SUFE Trade BS), ¥24,600/yr confirmed (BUPT CS BS), ¥30,000/yr confirmed (BIT Mech BS), ¥33,000/yr confirmed (Tsinghua SIGS IC & AI MS), ¥40,000/yr confirmed (DHU CS MS), ¥45,000/yr confirmed (Xiamen Finance MS)',
      'Prepare Hague-apostilled Korean academic records via apostille.go.kr and confirm HSK exit or dual-degree terms on .edu.cn',
    ],
    [
      '4. China Studies, Global China & Mandarin Bridge',
      'Students building China-market fluency, regional policy expertise, or HSK proficiency before degree study',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Chinese), ¥20,000/semester confirmed (ECNU Global China Program), ¥66,000/yr confirmed (ZJU China Studies MCS)',
      'Apply for X1 (>180 days) or X2 (<=180 days) rather than visa-free entry; convert X1 to a Residence Permit within 30 days of arrival',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm the visa rule first: do NOT enter mainland China under a short-term 30-day visa-free policy for long-term degree study (>180 days). International students must hold an X1 visa (or X2 for <=180-day non-degree study) prior to registration.',
    'Receive your original Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Korean passport number, English name spelling, and birth date match verbatim.',
    'Complete the COVA online visa form (consular.mfa.gov.cn/VISA/), print the form and confirmation page, and verify regional jurisdiction through the Chinese Embassy in Seoul (kr.china-embassy.gov.cn) and the Chinese Visa Application Service Center portal (visaforchina.cn).',
    'Submit your valid passport (>6 months validity), white-background photo, Admission Notice, JW201/JW202, and any required physical examination form in person at the designated CVAC in South Korea.',
    'Within 30 days of arriving in China on an X1 visa, complete local residence registration and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming South Korean students can enter China visa-free for 30 days and switch seamlessly into a degree program—always obtain an X1 (or X2) visa backed by JW201/JW202 before travel.',
    'If considering medicine/MBBS in China, confirm directly with South Korea’s Ministry of Health and Welfare (mohw.go.kr) and Kuksiwon (kuksiwon.or.kr) whether the exact university and program are recognized—WDOMS listing alone is insufficient.',
    'Verify bilateral CSC Type A and NIIED exchange calls ONLY on kr.china-embassy.gov.cn, niied.go.kr, and campuschina.org.',
    'Issue Apostilles for Korean public records directly via MOFA’s official portal (apostille.go.kr) rather than paying unverified document intermediaries.',
    'Transfer application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal bank accounts or messenger-app brokers.',
    'Retain exclusive personal ownership of your campuschina.org credentials, university .edu.cn admissions portal login, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Republic of Korea',
      publisher: 'Chinese Embassy in Seoul',
      url: 'https://kr.china-embassy.gov.cn/',
    },
    {
      title: 'Chinese Visa Application Service Center (South Korea Portal)',
      publisher: 'CVAC South Korea',
      url: 'https://www.visaforchina.cn/',
    },
    {
      title: 'National Institute for International Education (NIIED)',
      publisher: 'Ministry of Education, Republic of Korea',
      url: 'https://www.niied.go.kr/',
    },
    {
      title: 'Ministry of Health and Welfare (MOHW) — Overseas Medical School Recognition',
      publisher: 'Republic of Korea',
      url: 'https://www.mohw.go.kr/',
    },
    {
      title: 'Kuksiwon — Korea Health Personnel Licensing Examination Institute',
      publisher: 'Kuksiwon',
      url: 'https://www.kuksiwon.or.kr/',
    },
    {
      title: 'MOFA Korea — Official Apostille Portal',
      publisher: 'Ministry of Foreign Affairs of Korea',
      url: 'https://www.apostille.go.kr/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can South Korean citizens begin a degree in China using 30-day visa-free entry?',
      answer: 'No. Short-term visa-free entry covers tourism, business, family visits, exchanges, and transit only. Chinese universities require long-term degree students (>180 days) to enter on an X1 student visa backed by an official Admission Notice and JW201/JW202, and then obtain a Residence Permit for Study within 30 days of arrival.',
    },
    {
      question: 'How do South Korean applicants apply for the Chinese Government Scholarship (CSC)?',
      answer: 'Monitor bilateral CSC Type A and government exchange announcements on kr.china-embassy.gov.cn and niied.go.kr (reciprocal to GKS for Chinese students), or apply directly to participating Chinese universities via CSC Type B on campuschina.org. Check the active cycle notice for exact Agency Numbers and CSCA requirements (csca.cn).',
    },
    {
      question: 'Does a Chinese MBBS degree automatically qualify a South Korean graduate for the KMLE?',
      answer: 'No. Even if a Chinese medical university is listed in WDOMS, South Korea’s Ministry of Health and Welfare (mohw.go.kr) must officially recognize the specific medical school and program. Graduates of recognized foreign medical schools must then pass the Kuksiwon Preliminary Examination (kuksiwon.or.kr, written and practical) before taking the Korean Medical Licensing Examination (KMLE).',
    },
    {
      question: 'How should South Korean academic documents be authenticated for China?',
      answer: 'Use the Hague Apostille service on South Korea’s Ministry of Foreign Affairs portal (apostille.go.kr) for Korean-issued public documents destined for China. When bringing Chinese-issued degrees and transcripts back to Korea, obtain the required Apostille or authentication inside China plus any certified translation requested by Korean institutions.',
    },
    {
      question: 'Which English-taught Semiconductor, AI, Finance, and China Studies programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SWJTU Elementary Chinese Language (¥7,000/semester confirmed), HDU AI Bachelor (¥20,000/yr confirmed), SUFE International Economics and Trade Bachelor (¥15,000/semester confirmed), ECNU Global China Program (¥20,000/semester confirmed), BUPT CS Bachelor (¥24,600/yr confirmed), BIT Mechanical Engineering Bachelor (¥30,000/yr confirmed), Tsinghua SIGS Integrated Circuits and AI Masters (¥33,000/yr confirmed), Donghua CS Master (¥40,000/yr confirmed), Xiamen Finance Master (¥45,000/yr confirmed), and Zhejiang University China Studies (MCS) Master (¥66,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'South Korea 2027 CSC, NIIED, X1 Visa, MOHW/Kuksiwon & CSCA Updates',
  verifiedPrograms: [
    {
      programSlug: 'tsinghua-sigs-085400-02-master',
      universitySlug: 'tsinghua-university',
      programName: 'Integrated Circuits and Systems',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'bupt-computer-science-and-technology-bachelor-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Computer Science and Technology',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥24,600/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-artificial-intelligence-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Artificial Intelligence',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'shanghai-university-of-finance-and-economics-international-economics-and',
      universitySlug: 'shanghai-university-of-finance-and-economics',
      programName: 'International Economics and Trade',
      universityName: 'Shanghai University of Finance and Economics',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥15,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-finance-degree-of-management-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Finance (Degree of Management)',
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
      programSlug: 'east-china-normal-university-global-china-program',
      universitySlug: 'east-china-normal-university',
      programName: 'Global China Program',
      universityName: 'East China Normal University',
      degreeLevel: 'other',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
    'tsinghua-university',
    'beijing-university-of-posts-and-telecommunications',
    'hangzhou-dianzi-university',
    'beijing-institute-of-technology',
    'shanghai-university-of-finance-and-economics',
    'xiamen-university',
    'zhejiang-university',
    'east-china-normal-university',
    'donghua-university',
    'southwest-jiaotong-university',
    'xian-jiaotong-university',
  ],
}

const JAPAN_PROFILE: EastSouthAsiaCountryProfile = {
  slug: 'japan',
  countryName: 'Japan',
  metaTitle: 'Study in China from Japan (2027): CSC, JASSO, X1 Visa-Free Rule & MHLW Guide',
  metaDescription: 'English-language 2027 guide for Japanese applicants: China Government Scholarship (CSC) calls via jp.china-embassy.gov.cn and JASSO (jasso.go.jp), why 30-day unilateral visa-free entry excludes X1 study, MHLW (mhlw.go.jp) foreign medical licensing screening, MOFA Apostille, and verified tuition.',
  eyebrow: 'East Asia Country Track · English Only',
  title: 'Japan to China: 2027 CSC, Intelligent Manufacturing, Energy & X1 Visa Guide',
  description: 'Compare bilateral China Government Scholarship pathways tracked via the Chinese Embassy in Japan and JASSO, understand why 30-day visa-free entry does NOT cover degree study, review MHLW case-by-case medical screening rules, and explore catalog-verified engineering, materials, chemical, and China Studies programs.',
  quickAnswer: 'Japanese applicants enter Chinese universities primarily through four pathways: bilateral Chinese Government Scholarship (CSC Type A) opportunities publicized via the Chinese Embassy in Japan (jp.china-embassy.gov.cn) and cataloged in Japanese study-abroad resources such as JASSO (jasso.go.jp, alongside bilateral frameworks with MEXT at mext.go.jp) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university/provincial scholarships; and self-funded English-taught programs in Intelligent Manufacturing, Mechanical Engineering, Materials Science, Sustainable & Renewable Energy, Chemical & Environmental Engineering, China Studies, and Chinese Language preparation. Three Japan-specific compliance rules are essential before departing: first, Japan’s 30-day unilateral visa-free entry to China covers business, tourism, family/friend visits, exchanges, and transit ONLY—long-term degree study (>180 days) still requires an X1 student visa applied in advance through the Chinese Visa Application Service Center (visaforchina.cn) using an Admission Notice and JW201/JW202; second, if considering MBBS in China, Japan’s Ministry of Health, Labour and Welfare (mhlw.go.jp) reviews foreign medical graduates strictly case by case—WDOMS listing does NOT grant automatic eligibility for Japan’s National Medical Licensing Examination, and many foreign graduates must clear the demanding Japanese-language Preliminary Examination plus medical Japanese fluency standards; third, both Japan and China participate in the Hague Apostille Convention, so obtain Japanese Apostilles via MOFA Japan (mofa.go.jp) instead of legacy consular legalization. Catalog-verified tuition benchmarks include Tsinghua University Chinese Language Program at ¥12,600/semester (confirmed), HDU Mechanical Design Bachelor at ¥20,000/yr (confirmed), ZJUT Chemical Engineering Master at ¥24,800/yr (confirmed), Tsinghua SIGS Intelligent Manufacturing and Renewable Energy Masters at ¥33,000/yr (confirmed), NPU Materials Science Master at ¥33,000/yr (confirmed), HIT Mechanical Engineering Master at ¥34,000/yr (confirmed), Xi’an Jiaotong University Environmental Science Master at ¥39,000/yr (confirmed), Donghua Environmental Engineering Master at ¥40,000/yr (confirmed), Xiamen Chemical Engineering Master at ¥45,000/yr (confirmed), and Zhejiang University China Studies (MCS) Master at ¥66,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'Mfg, Energy & Chem',
    'MHLW Case-by-Case',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes study',
    'High-demand STEM tracks',
    'Strict medical exam screening',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A & Bilateral Notices (Tokyo)',
      'Japanese undergraduate, Master’s, PhD, and research applicants under official bilateral scholarship calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (verify airfare terms in current call)',
      'Track jp.china-embassy.gov.cn and jasso.go.jp foreign government scholarship listings, apply on campuschina.org, and check CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Japanese graduates targeting Intelligent Manufacturing, Materials, Clean Energy, Robotics, or Environmental Engineering',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B slot windows',
    ],
    [
      '3. Self-Funded Manufacturing, Materials & Energy',
      'Applicants financing English-medium degrees in Mechanical, Materials, Clean Energy, Chemical, or Environmental STEM',
      'Catalog benchmarks: ¥20,000/yr confirmed (HDU Mech BS), ¥24,800/yr confirmed (ZJUT ChemE MS), ¥33,000/yr confirmed (Tsinghua SIGS Mfg & Energy MS, NPU Materials MS), ¥34,000/yr confirmed (HIT Mech MS), ¥39,000/yr confirmed (XJTU Env MS), ¥40,000/yr confirmed (DHU Env MS), ¥45,000/yr confirmed (Xiamen ChemE MS)',
      'Authenticate Japanese public documents with a MOFA Japan Apostille (mofa.go.jp) and verify graduation requirements on .edu.cn',
    ],
    [
      '4. China Studies & Mandarin Preparation',
      'Humanities, policy, and corporate-track students building Mandarin and contemporary China expertise',
      'Catalog benchmarks: ¥12,600/semester confirmed (Tsinghua Chinese Language), ¥66,000/yr confirmed (ZJU China Studies MCS)',
      'Obtain X1 (>180 days) or X2 (<=180 days) visa prior to departure—do not enter on 30-day visa-free entry for formal enrollment',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm the visa scope first: Japan’s 30-day unilateral visa-free entry into mainland China covers tourism, business, family visits, exchanges, and transit ONLY. Formal degree study (>180 days) requires an X1 visa; <=180-day language or exchange study requires an X2 visa.',
    'Receive your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your Japanese passport number, Romanized name, and date of birth match verbatim.',
    'Complete the online COVA visa application (consular.mfa.gov.cn/VISA/), print the confirmation page, and verify consular jurisdiction and submission instructions via jp.china-embassy.gov.cn and the Chinese Visa Application Service Center portal (visaforchina.cn).',
    'Submit your valid passport, compliant photo, printed COVA form, Admission Notice, JW201/JW202, and any required supporting documents in person at the designated CVAC in Japan for biometric processing.',
    'Within 30 days of entering China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any intermediary claiming Japanese citizens can enroll in a Chinese degree under the 30-day unilateral visa-free policy—always obtain an X1 (or X2) visa backed by JW201/JW202 before flying.',
    'For MBBS/medical degrees, ignore marketing claims that WHO/WDOMS listing guarantees Japanese licensing—Japan’s MHLW (mhlw.go.jp) assesses every foreign medical graduate individually and often requires the Preliminary Medical Licensing Examination in Japanese.',
    'Verify bilateral scholarship calls ONLY on jp.china-embassy.gov.cn, jasso.go.jp, mext.go.jp, and campuschina.org.',
    'Obtain Hague Apostilles for Japanese public records directly through Japan’s Ministry of Foreign Affairs (mofa.go.jp) rather than paying unauthorized fixers.',
    'Wire application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal bank accounts.',
    'Keep exclusive personal control of your campuschina.org credentials, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Japan',
      publisher: 'Chinese Embassy in Tokyo',
      url: 'https://jp.china-embassy.gov.cn/',
    },
    {
      title: 'Chinese Visa Application Service Center (Japan Portal)',
      publisher: 'CVAC Japan',
      url: 'https://www.visaforchina.cn/',
    },
    {
      title: 'JASSO — Overseas Study & Foreign Government Scholarships',
      publisher: 'Japan Student Services Organization',
      url: 'https://www.jasso.go.jp/',
    },
    {
      title: 'MEXT — Ministry of Education, Culture, Sports, Science and Technology',
      publisher: 'Government of Japan',
      url: 'https://www.mext.go.jp/',
    },
    {
      title: 'MHLW — Ministry of Health, Labour and Welfare (Medical Licensing Review)',
      publisher: 'Government of Japan',
      url: 'https://www.mhlw.go.jp/',
    },
    {
      title: 'MOFA Japan — Hague Apostille & Document Authentication',
      publisher: 'Ministry of Foreign Affairs of Japan',
      url: 'https://www.mofa.go.jp/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Japanese citizens study a degree in China using 30-day visa-free entry?',
      answer: 'No. China’s 30-day unilateral visa-free policy for Japanese ordinary passport holders covers business, tourism, family visits, exchanges, and transit only. Long-term degree programs (>180 days) require an X1 visa backed by an official Admission Notice and JW201/JW202, converted to a Residence Permit for Study within 30 days of arrival.',
    },
    {
      question: 'Where can Japanese students find official bilateral China Government Scholarship information?',
      answer: 'Monitor notices from the Chinese Embassy in Japan (jp.china-embassy.gov.cn) alongside JASSO’s foreign government scholarship listings (jasso.go.jp) and MEXT resources (mext.go.jp), then submit scholarship applications on campuschina.org. Check undergraduate CSCA rules on csca.cn.',
    },
    {
      question: 'Can graduates with a Chinese MBBS sit Japan’s National Medical Licensing Examination?',
      answer: 'Eligibility is NOT automatic. Japan’s Ministry of Health, Labour and Welfare (mhlw.go.jp) evaluates each foreign medical graduate individually against program duration, lecture and clinical training hours, licensing status, and Japanese proficiency. Many foreign graduates must first pass the Japanese-language Preliminary Medical Licensing Examination.',
    },
    {
      question: 'Do Japanese academic records require consular legalization or an Apostille for China?',
      answer: 'Because both Japan and China participate in the Hague Apostille Convention, Japanese public documents used in China require an Apostille issued by Japan’s Ministry of Foreign Affairs (mofa.go.jp) rather than traditional double-consular legalization.',
    },
    {
      question: 'Which English-taught engineering, clean energy, materials, and China Studies programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include Tsinghua Chinese Language Program (¥12,600/semester confirmed), HDU Mechanical Design Bachelor (¥20,000/yr confirmed), ZJUT Chemical Engineering Master (¥24,800/yr confirmed), Tsinghua SIGS Intelligent Manufacturing and Renewable Energy Masters (¥33,000/yr confirmed), NPU Materials Science Master (¥33,000/yr confirmed), HIT Mechanical Engineering Master (¥34,000/yr confirmed), Xi’an Jiaotong University Environmental Science Master (¥39,000/yr confirmed), Donghua Environmental Engineering Master (¥40,000/yr confirmed), Xiamen Chemical Engineering Master (¥45,000/yr confirmed), and Zhejiang University China Studies (MCS) Master (¥66,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Japan 2027 CSC, JASSO/MEXT, X1 Visa, MHLW & MOFA Apostille Updates',
  verifiedPrograms: [
    {
      programSlug: 'tsinghua-sigs-085400-08-master',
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
      programSlug: 'harbin-institute-of-technology-mechanical-engineering-master',
      universitySlug: 'harbin-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Harbin Institute of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xjtu-environmental-science-and-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Environmental Science and Engineering',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-chemical-engineering-and-technology-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Chemical Engineering and Technology',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-chemical-engineering-and-technology-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Chemical Engineering and Technology',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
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
      programSlug: 'gap-prog-hdu-mechanical-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Mechanical Design, Manufacturing and Automation',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'dhu-environmental-engineering-master-english',
      universitySlug: 'donghua-university',
      programName: 'Environmental Engineering',
      universityName: 'Donghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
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
      programSlug: 'tsinghua-university-chinese-language-program-language',
      universitySlug: 'tsinghua-university',
      programName: 'Chinese Language Program',
      universityName: 'Tsinghua University',
      degreeLevel: 'language',
      teachingLanguage: 'English',
      tuitionNote: '¥12,600/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'harbin-institute-of-technology',
    'xian-jiaotong-university',
    'xiamen-university',
    'zhejiang-university-of-technology',
    'northwestern-polytechnical-university',
    'hangzhou-dianzi-university',
    'donghua-university',
    'zhejiang-university',
    'beijing-university-of-posts-and-telecommunications',
    'shanghai-university-of-finance-and-economics',
  ],
}

const SINGAPORE_PROFILE: EastSouthAsiaCountryProfile = {
  slug: 'singapore',
  countryName: 'Singapore',
  metaTitle: 'Study in China from Singapore (2027): CSC, SMC Second Schedule, SAL Apostille & X1 Visa Guide',
  metaDescription: 'English-language 2027 guide for Singaporean applicants: CSC routes via sg.china-embassy.gov.cn, why the 30-day mutual visa-free agreement excludes X1 study, strict Singapore Medical Council (smc.gov.sg) Second Schedule rules for China medical degrees, SAL Apostille (legalisation.sal.sg), and verified tuition.',
  eyebrow: 'ASEAN Country Track · English Only',
  title: 'Singapore to China: 2027 CSC, Data/AI, Finance, Logistics & SMC Guide',
  description: 'Navigate CSC and direct university admissions from Singapore, distinguish the 30-day mutual visa-free agreement from mandatory X1 student visas, check SMC Second Schedule restrictions before considering any medical degree in China, and use SAL Apostille services properly.',
  quickAnswer: 'Singaporean applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A and ASEAN-linked opportunities publicized via the Chinese Embassy in Singapore (sg.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university/provincial scholarships; and self-funded English-taught degrees in Data Science, Smart Logistics, Maritime Transport, Finance, International Business, Architecture/Urban Habitats, Biomedical Engineering, and China programs. Three Singapore-specific compliance rules are essential before enrolling: first, the Singapore–China 30-day mutual visa-free arrangement (effective February 9, 2024; ica.gov.sg) covers tourism, family visits, business, and personal affairs ONLY—long-term degree study (>30 days / >180 days) explicitly requires an X1 student visa obtained in advance through the Singapore CVASC (visaforchina.cn) with Admission Notice and JW201/JW202; second, Singapore Medical Council (smc.gov.sg) registration is strictly restricted to primary medical qualifications listed in the Second Schedule of the Medical Registration Act 1997—standard undergraduate MBBS degrees from Chinese universities are NOT recognized for basic medical registration in Singapore (recognition is restricted to specific listed direct 7-year Master of Medicine or direct 8-year Doctor of Medicine pathways, including listed Tsinghua University MD tracks); third, public documents issued in Singapore for use in China are apostilled by the Singapore Academy of Law (legalisation.sal.sg), with private documents notarised by a Singapore Notary Public first. Catalog-verified tuition benchmarks include SHMTU Transport Management (Shipping) Bachelor at ¥20,000/yr (reference), ECNU Global China Program at ¥20,000/semester (confirmed), SUFE Finance Bachelor at ¥15,000/semester (confirmed), BUPT International Business Master at ¥32,800/yr (confirmed), Tsinghua SIGS Data Science, Smart Logistics & Future Human Habitats Architecture Masters at ¥33,000/yr (confirmed), GDUFS International Business Bachelor at ¥33,800/yr (confirmed), Donghua Biomedical Engineering Master at ¥40,000/yr (confirmed), Xiamen Finance Master at ¥45,000/yr (confirmed), and Zhejiang University Data Science (iMDS) Master at ¥50,000/yr (confirmed).',
  stats: [
    'X1 Required (>30d)',
    'SMC 2nd Schedule',
    'SAL Apostille (SG)',
    '$0 Portal Fee',
  ],
  statLabels: [
    'Mutual visa-free excludes study',
    'MBBS NOT recognized by SMC',
    'legalisation.sal.sg portal',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A & ASEAN-Linked Calls (SG)',
      'Singaporean undergraduate, Master’s, PhD, and scholar applicants applying through official bilateral notices',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (verify airfare terms in current call)',
      'Monitor sg.china-embassy.gov.cn and moe.gov.sg notices, apply on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Singaporean graduates targeting Data Science, Smart Logistics, Finance, Architecture, or Biomedical Engineering',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B slot windows',
    ],
    [
      '3. Self-Funded Data, Logistics, Finance & Design',
      'Applicants financing English-medium degrees in Tech, Maritime, Finance, Trade, or Sustainable Habitats',
      'Catalog benchmarks: ¥20,000/yr ref (SHMTU Shipping BS), ¥15,000/semester confirmed (SUFE Finance BS), ¥32,800/yr confirmed (BUPT IB MS), ¥33,000/yr confirmed (Tsinghua SIGS Data, Logistics & Arch MS), ¥33,800/yr confirmed (GDUFS IB BS), ¥45,000/yr confirmed (Xiamen Finance MS), ¥50,000/yr confirmed (ZJU Data Science MS)',
      'Apostille required Singapore public documents through SAL (legalisation.sal.sg) prior to enrollment verification',
    ],
    [
      '4. Biomedical Eng, China Immersion & Medical Check',
      'Students targeting health-tech research, Global China immersion, or checking medical licensing rules',
      'Catalog benchmarks: ¥20,000/semester confirmed (ECNU Global China Program), ¥40,000/yr confirmed (DHU Biomedical Eng MS)',
      'Before enrolling in ANY Chinese medical degree, verify exact program eligibility on smc.gov.sg Second Schedule (standard MBBS is NOT recognized)',
    ],
  ],
  visaAndJw202Steps: [
    'Verify visa eligibility first: Singapore and China’s 30-day mutual visa-free arrangement (effective February 9, 2024; ica.gov.sg) covers tourism, family visits, business, and personal affairs ONLY. Long-term study (>30 days / >180 days) explicitly requires an X1 visa (or X2 for short-term <=180-day study).',
    'Receive your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and check that your Singapore passport number, full name, and birth date match verbatim.',
    'Complete the online visa application and upload supporting documents on the Singapore CVASC / COVA portal (visaforchina.cn and consular.mfa.gov.cn/VISA/) as instructed by sg.china-embassy.gov.cn.',
    'After online review, submit your valid Singapore passport, printed confirmation page, Admission Notice, and JW201/JW202 at the Chinese Visa Application Service Centre in Singapore for X1 processing.',
    'Within 30 days of arriving in China on an X1 visa, complete local residence registration and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any agent claiming Singaporeans can study a degree in China under the 30-day mutual visa-free agreement—long-term study requires an X1 visa (or X2 for <=180-day study) backed by JW201/JW202.',
    'Do NOT enroll in a standard undergraduate MBBS program in China expecting automatic registration in Singapore—the Singapore Medical Council (smc.gov.sg) only recognizes specific listed programs under the Second Schedule of the Medical Registration Act 1997 (such as designated direct 7-year Master of Medicine or 8-year MD pathways).',
    'Verify apostille and legalisation rules directly on the Singapore Academy of Law portal (legalisation.sal.sg)—public documents can be submitted to SAL directly, while private documents must be notarised by a Singapore Notary Public first.',
    'Track bilateral CSC and ASEAN-linked scholarship notices ONLY on sg.china-embassy.gov.cn, moe.gov.sg, and campuschina.org.',
    'Transfer application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal PayNow/bank accounts or brokers.',
    'Retain exclusive personal ownership of your campuschina.org account, .edu.cn portal login, registered email, and original JW201/JW202 documents.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Singapore',
      publisher: 'Chinese Embassy in Singapore',
      url: 'https://sg.china-embassy.gov.cn/',
    },
    {
      title: 'Chinese Visa Application Service Centre (Singapore Portal)',
      publisher: 'CVASC Singapore',
      url: 'https://www.visaforchina.cn/',
    },
    {
      title: 'Singapore Medical Council (SMC) — Second Schedule Overseas Medical Schools',
      publisher: 'Ministry of Health / SMC Singapore',
      url: 'https://www.smc.gov.sg/',
    },
    {
      title: 'Singapore Academy of Law (SAL) — Legalisation & Apostille Portal',
      publisher: 'Singapore Academy of Law',
      url: 'https://legalisation.sal.sg/',
    },
    {
      title: 'Ministry of Education (MOE) Singapore',
      publisher: 'Government of Singapore',
      url: 'https://www.moe.gov.sg/',
    },
    {
      title: 'Immigration & Checkpoints Authority (ICA) — Mutual Visa-Free Notice',
      publisher: 'Government of Singapore',
      url: 'https://www.ica.gov.sg/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Does Singapore’s 30-day mutual visa-free agreement with China cover X1 student visas?',
      answer: 'No. Under the bilateral 30-day mutual visa-free arrangement effective February 9, 2024 (ica.gov.sg / sg.china-embassy.gov.cn), ordinary passport holders may enter visa-free for tourism, family visits, business, and personal affairs only. Long-term study (X1 visa) still requires advance application via CVASC Singapore (visaforchina.cn) with an Admission Notice and JW201/JW202.',
    },
    {
      question: 'Does the Singapore Medical Council (SMC) recognize MBBS degrees from China?',
      answer: 'Standard undergraduate MBBS degrees from Chinese universities are NOT recognized for basic medical registration in Singapore. The SMC (smc.gov.sg) restricts recognition to primary medical qualifications listed in the Second Schedule of the Medical Registration Act 1997—for China, only specific advanced direct-entry pathways (such as direct 7-year Master of Medicine or direct 8-year Doctor of Medicine programs, including listed Tsinghua University MD tracks) qualify.',
    },
    {
      question: 'How do Singaporean students apostille academic or personal documents for China?',
      answer: 'The Singapore Academy of Law (legalisation.sal.sg) is the designated Competent Authority for issuing Hague Apostilles in Singapore. Public government documents can be submitted directly to SAL, while private documents must first be notarised by a Singapore Notary Public.',
    },
    {
      question: 'Where do Singaporean applicants apply for Chinese Government Scholarships (CSC)?',
      answer: 'Monitor bilateral CSC Type A and ASEAN-linked announcements on sg.china-embassy.gov.cn and moe.gov.sg, or apply directly to participating Chinese universities via CSC Type B on campuschina.org. Check undergraduate CSCA rules directly on csca.cn.',
    },
    {
      question: 'Which English-taught Data Science, Logistics, Finance, and Architecture programs have verified catalog tuition?',
      answer: 'Catalog-verified benchmarks include SHMTU Transport Management (Shipping) Bachelor (¥20,000/yr reference), ECNU Global China Program (¥20,000/semester confirmed), SUFE Finance Bachelor (¥15,000/semester confirmed), BUPT International Business Master (¥32,800/yr confirmed), Tsinghua SIGS Data Science, Smart Logistics, and Future Human Habitats Architecture Masters (¥33,000/yr confirmed), GDUFS International Business Bachelor (¥33,800/yr confirmed), Donghua Biomedical Engineering Master (¥40,000/yr confirmed), Xiamen Finance Master (¥45,000/yr confirmed), and Zhejiang University Data Science (iMDS) Master (¥50,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Singapore 2027 CSC, SMC Second Schedule, SAL Apostille & CVASC Updates',
  verifiedPrograms: [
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
      programSlug: 'tsinghua-sigs-085400-13-master',
      universitySlug: 'tsinghua-university',
      programName: 'Data Science and Information Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-15-master',
      universitySlug: 'tsinghua-university',
      programName: 'Smart Logistics and Industrial Intelligence',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'xiamen-university-finance-degree-of-management-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Finance (Degree of Management)',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'guangdong-university-of-foreign-studies-international-business-bachelor',
      universitySlug: 'guangdong-university-of-foreign-studies',
      programName: 'International Business',
      universityName: 'Guangdong University of Foreign Studies',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥33,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-local-shmtu-b-transport-management-shipping-bilingual-bachelor',
      universitySlug: 'shanghai-maritime-university',
      programName: 'Transport Management (Shipping)',
      universityName: 'Shanghai Maritime University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'dhu-biomedical-engineering-master-english',
      universitySlug: 'donghua-university',
      programName: 'Biomedical Engineering',
      universityName: 'Donghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'bupt-international-business-master-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'International Business',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
  ],
  preferredUniversitySlugs: [
    'zhejiang-university',
    'tsinghua-university',
    'xiamen-university',
    'shanghai-university-of-finance-and-economics',
    'guangdong-university-of-foreign-studies',
    'shanghai-maritime-university',
    'donghua-university',
    'beijing-university-of-posts-and-telecommunications',
    'east-china-normal-university',
    'nanjing-medical-university',
    'xian-jiaotong-university',
  ],
}

export const EAST_SOUTH_ASIA_COUNTRY_PROFILES: Record<
  EastSouthAsiaCountrySlug,
  EastSouthAsiaCountryProfile
> = {
  pakistan: PAKISTAN_PROFILE,
  'south-korea': SOUTH_KOREA_PROFILE,
  japan: JAPAN_PROFILE,
  singapore: SINGAPORE_PROFILE,
}

export const EAST_SOUTH_ASIA_COUNTRY_TRACKS: readonly EastSouthAsiaCountryProfile[] =
  EAST_SOUTH_ASIA_COUNTRY_SLUGS.map((slug) => EAST_SOUTH_ASIA_COUNTRY_PROFILES[slug])

export const EAST_SOUTH_ASIA_PREFERRED_UNIVERSITIES: Record<
  EastSouthAsiaCountrySlug,
  readonly string[]
> = {
  pakistan: PAKISTAN_PROFILE.preferredUniversitySlugs,
  'south-korea': SOUTH_KOREA_PROFILE.preferredUniversitySlugs,
  japan: JAPAN_PROFILE.preferredUniversitySlugs,
  singapore: SINGAPORE_PROFILE.preferredUniversitySlugs,
}

export function getEastSouthAsiaCountryProfile(
  slug: string,
): EastSouthAsiaCountryProfile | null {
  return (EAST_SOUTH_ASIA_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? EAST_SOUTH_ASIA_COUNTRY_PROFILES[slug as EastSouthAsiaCountrySlug]
    : null
}
