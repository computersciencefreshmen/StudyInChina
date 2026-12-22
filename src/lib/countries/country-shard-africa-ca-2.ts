/**
 * Country-track shard: Southern Africa, Central Asia, North Africa, and
 * West/Central Africa source countries (South Africa, Kyrgyzstan, Algeria, Cameroon).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts. Kept completely
 * dependency-free (no server-only import) so scripts and integrators can load it
 * directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * AFRICA_CA_2_COUNTRY_PROFILES and AFRICA_CA_2_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed or reference) and direct cycle-sensitive questions to official notices.
 */

export const AFRICA_CA_2_COUNTRY_SLUGS = [
  'south-africa',
  'kyrgyzstan',
  'algeria',
  'cameroon',
] as const
export type AfricaCa2CountrySlug = (typeof AFRICA_CA_2_COUNTRY_SLUGS)[number]

export interface AfricaCa2CountryFaq {
  question: string
  answer: string
}

export interface AfricaCa2CountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface AfricaCa2VerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface AfricaCa2CountryProfile {
  slug: AfricaCa2CountrySlug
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
  officialSources: AfricaCa2CountryOfficialSource[]
  faqs: AfricaCa2CountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly AfricaCa2VerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: AfricaCa2CountryOfficialSource[] = [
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

const WDOMS_SOURCE: AfricaCa2CountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: AfricaCa2CountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const SOUTH_AFRICA_PROFILE: AfricaCa2CountryProfile = {
  slug: 'south-africa',
  countryName: 'South Africa',
  metaTitle: 'Study in China from South Africa (2027): DHET CSC, Mining/STEM, HPCSA & CVASC Guide',
  metaDescription:
    'English-language 2027 guide for South African applicants: bilateral CSC Type A via DHET and Chinese Embassy Pretoria, CSC Type B STEM/Mining/AI tracks, HPCSA & SAQA recognition rules, CVASC Johannesburg/Cape Town/Durban visa steps, and anti-scam checklist.',
  eyebrow: 'Southern Africa Country Track · English Only',
  title: 'South Africa to China: 2027 DHET CSC, Engineering, AI & Recognition Guide',
  description:
    'Compare DHET-nominated CSC Type A scholarships, direct CSC Type B university admissions in Mining, Electrical, Renewable Energy, and Computer Science, and verify SAQA and HPCSA rules before enrolling.',
  quickAnswer:
    'South African applicants primarily access China through four channels: bilateral CSC Type A scholarships coordinated via South Africa’s Department of Higher Education and Training (DHET, internationalscholarships.dhet.gov.za) and the Chinese Embassy in Pretoria (za.china-embassy.gov.cn/eng/), direct CSC Type B university nominations on campuschina.org (strongest for Master’s and PhD in STEM), self-funded English-taught degrees in Engineering, AI, Finance, and Data Science, and short-term Mandarin tracks. Note two critical domestic compliance checks: DHET bilateral priority cycles commonly restrict or exclude undergraduate clinical medicine (MBBS), and any self-funded medical graduate planning to practice in South Africa must satisfy HPCSA (hpcsa.co.za) foreign-qualified rules—WDOMS listing, ECFMG/EPIC primary-source verification, HPCSA Board Examinations, internship rules, and Community Service—while general degrees fall under SAQA (saqa.org.za) foreign qualification evaluation. Catalog-verified tuition benchmarks include CUMT Electrical Engineering Master at ¥16,200/yr (reference), WHUT Mining Engineering Bachelor at ¥24,000/yr (reference), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), BIT Mechanical Engineering Bachelor at ¥30,000/yr (confirmed), NJMU MBBS at ¥30,000/yr (confirmed), Tsinghua SIGS Sustainable & Renewable Energy Master at ¥33,000/yr (confirmed), HIT Civil Engineering Master at ¥34,000/yr (confirmed), and ZJU Data Science Master at ¥50,000/yr (confirmed).',
  stats: ['DHET + CSC Type B', 'SAQA / HPCSA', 'CVASC JNB / CPT', '$0 Portal Fee'],
  statLabels: [
    'Primary scholarship pathways',
    'Domestic recognition checks',
    'Official visa centers (X1/X2)',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (DHET Bilateral Track)',
      'South African Matric, Honours, and Master’s graduates applying in DHET priority fields',
      'Full tuition + dorm + CSC monthly stipend when awarded; check current airfare/top-up terms on DHET notice',
      'Apply on both internationalscholarships.dhet.gov.za and campuschina.org using the active Type A Agency Number; undergraduate MBBS is often excluded from DHET calls',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'South African Bachelor/Honours and Master’s graduates targeting STEM, Mining, Energy, or AI research',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm each host university’s 5-digit Agency Number on .edu.cn and apply within the active Type B slot limit on campuschina.org',
    ],
    [
      '3. Self-Funded English Engineering, AI & Finance',
      'NSC Matric or university graduates targeting Mining, Civil, Mechanical, CS, Data Science, or Finance',
      'Catalog benchmarks: ¥16,200/yr ref (CUMT EE MS), ¥24,000/yr ref (WHUT Mining BS), ¥24,600/yr confirmed (BUPT CS BS), ¥33,000/yr confirmed (Tsinghua SIGS Energy MS), ¥15,000/semester confirmed (SUFE Finance BS)',
      'Check SAQA NQF alignment on saqa.org.za for regulated professions and confirm HSK exit rules directly on .edu.cn',
    ],
    [
      '4. English-Taught Clinical Medicine (Self-Funded)',
      'South African science applicants considering an MBBS degree in China',
      'Catalog benchmarks: ¥30,000/yr confirmed (NJMU MBBS), ¥42,800/yr confirmed (ZJU MBBS)',
      'Verify WDOMS listing, ECFMG/EPIC primary-source verification, HPCSA Board Exam, internship, and Community Service rules at hpcsa.co.za before paying deposits',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your South African passport name, nationality, and birth date match character-for-character.',
    'Complete the online China Visa Application form and review current submission rules for the Chinese Visa Application Service Center (CVASC) serving your province—Johannesburg (bio.visaforchina.cn/JNB3_EN/), Cape Town (bio.visaforchina.cn/CPT3_EN/), or the Durban satellite office—alongside Chinese Embassy notices at za.china-embassy.gov.cn/eng/.',
    'Ordinary passport holders in South Africa submit applications through the official CVASC rather than directly at the embassy counter. Bring your valid South African passport, printed application confirmation, compliant photograph, original Admission Notice, JW201/JW202, and Foreigner Physical Examination Form if required.',
    'Complete biometric fingerprint collection and pay only published official CVASC/consular fees to receive an X1 visa (>180 days) or X2 visa (<=180 days). Reject any third-party fixer promising expedited approval.',
    'Within 30 days of entering China on an X1 visa, register your local address and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Verify bilateral CSC Type A calls, priority field exclusions, and active deadlines ONLY on internationalscholarships.dhet.gov.za, za.china-embassy.gov.cn/eng/, and campuschina.org—no private agent controls DHET nominations.',
    'For Medicine (MBBS) or health degrees, verify WDOMS listing (wdoms.org) and confirm ECFMG/EPIC verification, HPCSA Board Examinations, internship, and Community Service pathways directly at hpcsa.co.za before paying any deposit.',
    'Check foreign degree evaluation and NQF equivalency requirements with SAQA (saqa.org.za) and relevant South African statutory councils (such as ECSA for engineering) before enrolling.',
    'Wire application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to local middlemen or personal accounts.',
    'Confirm undergraduate CSCA assessment requirements directly on csca.cn and submit ordinary-passport visa files strictly via official CVASC centers (bio.visaforchina.cn).',
    'Keep personal control over your DHET portal login, campuschina.org account, .edu.cn portal credentials, registered email, and original JW201/JW202 documents.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in South Africa',
      publisher: 'Chinese Embassy in Pretoria',
      url: 'https://za.china-embassy.gov.cn/eng/',
    },
    {
      title: 'DHET International Scholarships Portal',
      publisher: 'Department of Higher Education and Training, South Africa',
      url: 'https://www.internationalscholarships.dhet.gov.za/',
    },
    {
      title: 'Chinese Visa Application Service Center (CVASC) — Johannesburg',
      publisher: 'CVASC / VisaforChina',
      url: 'https://bio.visaforchina.cn/JNB3_EN/',
    },
    {
      title: 'Chinese Visa Application Service Center (CVASC) — Cape Town',
      publisher: 'CVASC / VisaforChina',
      url: 'https://bio.visaforchina.cn/CPT3_EN/',
    },
    {
      title: 'Health Professions Council of South Africa (HPCSA)',
      publisher: 'HPCSA',
      url: 'https://www.hpcsa.co.za/',
    },
    {
      title: 'South African Qualifications Authority (SAQA)',
      publisher: 'SAQA',
      url: 'https://www.saqa.org.za/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do South African students apply for the DHET Chinese Government Scholarship (CSC Type A)?',
      answer:
        'Bilateral nominations for South African citizens are administered by the Department of Higher Education and Training (internationalscholarships.dhet.gov.za) with the Chinese Embassy in Pretoria (za.china-embassy.gov.cn/eng/). Applicants normally submit on both the DHET international scholarships portal and campuschina.org using the cycle’s Type A Agency Number. Check each annual notice carefully, as undergraduate Medicine (MBBS) is frequently excluded from DHET priority fields.',
    },
    {
      question: 'What must South African MBBS applicants verify with the HPCSA before studying in China?',
      answer:
        'Before enrolling in any Chinese medical school, check hpcsa.co.za and wdoms.org. South African foreign-qualified medical graduates generally face ECFMG/EPIC primary-source credential verification, mandatory HPCSA Board Examinations, and supervised internship plus Community Service requirements before independent registration.',
    },
    {
      question: 'Where do South African students submit Chinese X1/X2 student visa applications?',
      answer:
        'After receiving your Admission Notice and Form JW201/JW202, ordinary passport holders apply through the official Chinese Visa Application Service Centers (CVASC) in Johannesburg (bio.visaforchina.cn/JNB3_EN/), Cape Town (bio.visaforchina.cn/CPT3_EN/), or the Durban satellite office—not directly at the Pretoria embassy counter.',
    },
    {
      question: 'Which English-taught engineering, mining, and computing programs have verified catalog tuition?',
      answer:
        'Catalog-verified benchmarks include China University of Mining and Technology Electrical Engineering Master (¥16,200/yr reference), Wuhan University of Technology Mining Engineering Bachelor (¥24,000/yr reference), BUPT Computer Science Bachelor (¥24,600/yr confirmed) and Computer Technology Master (¥32,800/yr confirmed), BIT Mechanical Engineering Bachelor (¥30,000/yr confirmed), Tsinghua SIGS Sustainable & Renewable Energy Master (¥33,000/yr confirmed), and HIT Civil Engineering Master (¥34,000/yr confirmed).',
    },
    {
      question: 'Does DHET or campuschina.org charge an application fee for CSC scholarships?',
      answer:
        'No. Both DHET scholarship submissions and campuschina.org CSC applications carry $0 government or portal markup. If applying self-funded on a university .edu.cn portal, pay any published university application fee directly to the university’s official institutional bank account.',
    },
  ],
  alertTargetLabel: 'South Africa 2027 DHET CSC, STEM, HPCSA & CVASC Updates',
  verifiedPrograms: [
    {
      programSlug: 'gap-wave8-whut-mining-engineering-bachelor-bachelor',
      universitySlug: 'wuhan-university-of-technology',
      programName: "Mining Engineering (Bachelor's Program)",
      universityName: 'Wuhan University of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥24,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-mve-ecs-cumt-electrical-engineering-master-master',
      universitySlug: 'china-university-of-mining-and-technology',
      programName: 'Electrical Engineering',
      universityName: 'China University of Mining and Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥16,200/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085600-02-master',
      universitySlug: 'tsinghua-university',
      programName: 'Sustainable and Renewable Energy Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; Tsinghua SIGS; verify current cycle on .edu.cn)',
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
      programSlug: 'bit-mechanical-engineering-bachelor-english-beijing',
      universitySlug: 'beijing-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Beijing Institute of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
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
      programSlug: 'bupt-computer-technology-master-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Computer Technology',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'zhejiang-university-data-science-imds-master',
      universitySlug: 'zhejiang-university',
      programName: 'Data Science (iMDS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥50,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'nanjing-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'nanjing-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and HPCSA/WDOMS)',
    },
  ],
  preferredUniversitySlugs: [
    'wuhan-university-of-technology',
    'china-university-of-mining-and-technology',
    'tsinghua-university',
    'harbin-institute-of-technology',
    'beijing-institute-of-technology',
    'beijing-university-of-posts-and-telecommunications',
    'shanghai-university-of-finance-and-economics',
    'zhejiang-university',
    'nanjing-medical-university',
    'university-of-science-and-technology-beijing',
    'central-south-university',
  ],
}

const KYRGYZSTAN_PROFILE: AfricaCa2CountryProfile = {
  slug: 'kyrgyzstan',
  countryName: 'Kyrgyzstan',
  metaTitle: 'Study in China from Kyrgyzstan (2027): Silk Road CSC, STEM & Nostrification Guide',
  metaDescription:
    'English-language 2027 guide for Kyrgyz applicants: bilateral CSC Type A via student.edu.gov.kg and Chinese Embassy Bishkek, direct CSC Type B STEM/Trade/Medicine routes, CSCA & Mandarin prep, diploma nostrification, and X1 visa steps.',
  eyebrow: 'Central Asia Country Track · English Only',
  title: 'Kyrgyzstan to China: 2027 Silk Road CSC, Engineering & Trade Pathways',
  description:
    'Navigate Kyrgyz Ministry of Education bilateral CSC Type A nominations, direct CSC Type B applications across Northwest and coastal hubs, Mandarin language bridges, and degree nostrification rules.',
  quickAnswer:
    'Kyrgyz citizens access Chinese universities primarily through four routes: bilateral CSC Type A government scholarships administered through the Kyrgyz Ministry of Education and Science portal (student.edu.gov.kg / edu.gov.kg) alongside the Chinese Embassy in Bishkek (kg.china-embassy.gov.cn/eng/), direct CSC Type B university nominations on campuschina.org, Belt and Road / Silk Road provincial or university scholarships in Xinjiang, Shaanxi, Sichuan, and coastal hubs, and self-funded English-taught degrees or Mandarin preparation years. Note two key checks: undergraduate bilateral and participating CSC applicants should confirm China Scholastic Competency Assessment (CSCA) rules on csca.cn, and graduates returning to Kyrgyzstan must plan for academic diploma nostrification through the Ministry of Education and Science (edu.gov.kg, with notarized translations and apostille/legalization) plus Ministry of Health (med.kg) attestation for medical practice. Catalog-verified tuition benchmarks include Southwest Jiaotong University Elementary Chinese Language at ¥7,000/semester (confirmed), Hangzhou Dianzi University Digital Economy at ¥18,000/yr (confirmed), Jiangsu University Business Administration Master at ¥22,000/yr (confirmed), Chongqing University Civil Engineering at ¥25,000/yr (confirmed), Ningxia Medical University MBBS at ¥29,800/yr (reference), Xinjiang University Computer Science Master and Pharmacy Master at ¥30,000/yr (reference), Northwestern Polytechnical University Mechanical Engineering Master at ¥33,000/yr (confirmed), and Xi’an Jiaotong University Electrical and Mechanical Engineering Masters at ¥39,000/yr (confirmed).',
  stats: ['student.edu.gov.kg', 'CSC Type A & B', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Kyrgyz bilateral portal',
    'Primary scholarship pathways',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Bilateral / Bishkek Track)',
      'Kyrgyz high-school, Bachelor, and Master’s applicants nominated via the Kyrgyz Ministry and Bishkek Embassy',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (airfare/visa usually self-paid)',
      'Submit on both student.edu.gov.kg (per edu.gov.kg notice) and campuschina.org; verify CSCA exam rules on csca.cn for undergrads',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Kyrgyz Bachelor and Master’s graduates applying directly to host universities in STEM, rail, energy, or CS',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Use each university’s 5-digit Agency Number on .edu.cn and apply within the active Type B slot limit on campuschina.org',
    ],
    [
      '3. Self-Funded Silk Road STEM, Trade & Medicine',
      'Applicants targeting Xinjiang, Shaanxi, Sichuan, Jiangsu, or coastal hubs for English-taught degrees',
      'Catalog benchmarks: ¥18,000/yr confirmed (HDU Digital Economy BS), ¥22,000/yr confirmed (JSU MBA), ¥25,000/yr confirmed (CQU Civil BS), ¥29,800/yr ref (NXMU MBBS), ¥30,000/yr ref (XJU CS/Pharmacy MS), ¥39,000/yr confirmed (XJTU EE/Mech MS)',
      'Verify HSK graduation rules, WDOMS listing (for MBBS), and apostille/nostrification requirements on edu.gov.kg and med.kg',
    ],
    [
      '4. Mandarin Bridge & Language Year',
      'Kyrgyz applicants building HSK 4–5 before entering Chinese-taught engineering, trade, or logistics degrees',
      'Catalog benchmark: ¥7,000/semester confirmed (SWJTU Elementary Chinese Language)',
      'Confirm conditional degree progression terms and whether X2 (<=180 days) or X1 (>180 days) visa applies',
    ],
  ],
  visaAndJw202Steps: [
    'Obtain your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and check that your passport number, Latin-script spelling, and birth date match exactly.',
    'Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/) and review current appointment, document, and biometric rules published by the Chinese Embassy in Bishkek (kg.china-embassy.gov.cn/eng/).',
    'Prepare your valid Kyrgyz passport, printed COVA form and confirmation page, original Admission Notice, JW201/JW202, Foreigner Physical Examination Form with blood test results, and required academic/non-criminal records.',
    'Submit directly to the Consular Section of the Chinese Embassy in Bishkek during official hours and pay only published consular fees to receive an X1 (>180 days) or X2 (<=180 days) student visa.',
    'Within 30 days of entering China on an X1 visa, complete accommodation registration and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Check bilateral CSC Type A calls, CSCA testing rules, and active deadlines ONLY on edu.gov.kg, student.edu.gov.kg, kg.china-embassy.gov.cn/eng/, and campuschina.org—reject intermediaries selling "guaranteed quota slots."',
    'If studying Clinical Medicine (MBBS) or Pharmacy, verify WDOMS listing (wdoms.org) and confirm academic nostrification (edu.gov.kg) plus medical attestation/registration rules (med.kg) before paying tuition.',
    'Ensure diplomas and transcripts are properly notarized and apostilled/legalized per current China-Kyrgyzstan requirements before departure so future nostrification proceeds smoothly.',
    'Transfer tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn website—never to personal bank cards or cross-border cash brokers.',
    'Verify CSCA undergraduate test schedules and subject requirements directly on csca.cn.',
    'Keep personal ownership of your student.edu.gov.kg login, campuschina.org account, .edu.cn portal password, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Kyrgyz Republic',
      publisher: 'Chinese Embassy in Bishkek',
      url: 'https://kg.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Ministry of Education and Science of the Kyrgyz Republic',
      publisher: 'Government of the Kyrgyz Republic',
      url: 'https://edu.gov.kg/',
    },
    {
      title: 'Kyrgyz State International Scholarship Portal (student.edu.gov.kg)',
      publisher: 'Ministry of Education and Science of the Kyrgyz Republic',
      url: 'https://student.edu.gov.kg/',
    },
    {
      title: 'Ministry of Health of the Kyrgyz Republic',
      publisher: 'Government of the Kyrgyz Republic',
      url: 'https://www.med.kg/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Kyrgyz students apply for the bilateral Chinese Government Scholarship (CSC Type A)?',
      answer:
        'Bilateral nominations are coordinated through the Kyrgyz Ministry of Education and Science (edu.gov.kg and student.edu.gov.kg) and the Chinese Embassy in Bishkek (kg.china-embassy.gov.cn/eng/), alongside registration on campuschina.org. Check each annual call for age limits, CSCA requirements for undergraduates, and HSK prerequisites.',
    },
    {
      question: 'Do Kyrgyz undergraduate applicants need to take the CSCA exam?',
      answer:
        'Under bilateral CSC Type A rules and participating undergraduate admissions, bachelor applicants are commonly required to take the China Scholastic Competency Assessment (CSCA). Always confirm current test subjects and dates directly on csca.cn and the official Ministry notice.',
    },
    {
      question: 'How are Chinese university and medical degrees recognized back in Kyrgyzstan?',
      answer:
        'Academic nostrification and equivalence of foreign diplomas are handled by the Ministry of Education and Science of the Kyrgyz Republic (edu.gov.kg), requiring authenticated/apostilled documents and certified translations. For medical graduates seeking clinical work or attestation in Kyrgyzstan, also check Ministry of Health regulations (med.kg) and verify WDOMS listing prior to enrollment.',
    },
    {
      question: 'Which Northwest and Silk Road corridor universities offer verified English-taught programs?',
      answer:
        'Catalog-verified benchmarks include Xinjiang University Computer Science Master and Pharmacy Master (¥30,000/yr reference), Xi’an Jiaotong University Electrical and Mechanical Engineering Masters (¥39,000/yr confirmed), Northwestern Polytechnical University Mechanical Engineering Master (¥33,000/yr confirmed), Ningxia Medical University MBBS (¥29,800/yr reference), Chongqing University Civil Engineering Bachelor (¥25,000/yr confirmed), and Southwest Jiaotong University Elementary Chinese Language (¥7,000/semester confirmed).',
    },
    {
      question: 'Where do Kyrgyz citizens apply for a Chinese X1 or X2 student visa?',
      answer:
        'Complete the online COVA form at consular.mfa.gov.cn/VISA/, then submit your passport, printed confirmation, original Admission Notice, and JW201/JW202 form to the Consular Section of the Chinese Embassy in Bishkek (kg.china-embassy.gov.cn/eng/). Study exceeding 180 days requires an X1 visa.',
    },
  ],
  alertTargetLabel: 'Kyrgyzstan 2027 Silk Road CSC, CSCA & Nostrification Updates',
  verifiedPrograms: [
    {
      programSlug: 'gap-wave5-west-xju-computer-science-master-english-master',
      universitySlug: 'xinjiang-university',
      programName: 'Computer Science and Technology (English-taught Master)',
      universityName: 'Xinjiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave5-west-xju-pharmacy-master-english-master',
      universitySlug: 'xinjiang-university',
      programName: 'Pharmacy (English-taught Master)',
      universityName: 'Xinjiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'xjtu-mechanical-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Mechanical Engineering',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-9c580102f771',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Mechanical Engineering',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'gap-prog-hdu-digital-economy-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Digital Economy (Digital Trade)',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥18,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'jiangsu-university-business-administration-master',
      universitySlug: 'jiangsu-university',
      programName: 'Business Administration',
      universityName: 'Jiangsu University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥22,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-mew-nnw-nxmu-mbbs-english-bachelor-bachelor',
      universitySlug: 'ningxia-medical-university',
      programName: 'Clinical Medicine (MBBS, English-taught)',
      universityName: 'Ningxia Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥29,800/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
    'xinjiang-university',
    'xian-jiaotong-university',
    'northwestern-polytechnical-university',
    'chongqing-university',
    'southwest-jiaotong-university',
    'ningxia-medical-university',
    'hangzhou-dianzi-university',
    'jiangsu-university',
    'lanzhou-university',
    'changan-university',
    'shihezi-university',
  ],
}

const ALGERIA_PROFILE: AfricaCa2CountryProfile = {
  slug: 'algeria',
  countryName: 'Algeria',
  metaTitle: 'Study in China from Algeria (2027): MESRS CSC, Petroleum/STEM, Equivalence & CVASC Guide',
  metaDescription:
    'English-language 2027 guide for Algerian applicants: bilateral CSC Type A via MESRS and Chinese Embassy Algiers, CSC Type B Petroleum/Chemical/AI/Civil tracks, Progres foreign degree equivalence, CVASC Algiers X1 visa steps, and anti-scam checklist.',
  eyebrow: 'North Africa Country Track · English Only',
  title: 'Algeria to China: 2027 MESRS CSC, Petroleum, Engineering & AI Pathways',
  description:
    'Compare MESRS-coordinated CSC Type A nominations, direct CSC Type B Master’s and PhD tracks in Petroleum, Chemical, Energy, Civil, and AI, Progres degree equivalence, and CVASC Algiers visa processing.',
  quickAnswer:
    'Algerian applicants primarily pursue China through four pathways: bilateral CSC Type A scholarships (typically targeting Algerian Master’s and doctoral candidates via Algeria’s Ministry of Higher Education and Scientific Research, MESRS at mesrs.dz, university Vice-Rectorates of External Relations, and campuschina.org in coordination with the Chinese Embassy in Algiers at dz.china-embassy.gov.cn/fra/), direct CSC Type B university nominations on campuschina.org, provincial or university scholarships, and self-funded English-taught degrees in Petroleum, Chemical Engineering, Energy Storage, Civil Engineering, AI, and Telecom. Two mandatory domestic rules apply: foreign diplomas require official recognition via the MESRS digital equivalence portal (progres.mesrs.dz/webequivalence/) before public employment or postgraduate progression, and medical graduates seeking practice in Algeria must obtain MESRS equivalence and register with the Ordre National des Médecins (and verify WDOMS listing beforehand). Ordinary passport holders submit visa files through the Chinese Visa Application Service Center (CVASC) in Algiers (bio.visaforchina.cn/ALG3_EN/) after completing COVA. Catalog-verified tuition benchmarks include SWPU Petroleum and Natural Gas Engineering Master at ¥20,000/yr (reference), HDU AI Bachelor at ¥20,000/yr (confirmed), Yangtze University Oil & Gas Well Engineering Master at ¥22,000/yr (reference), CUP-East China Chemical Engineering Master at ¥24,000/yr (reference), ZJUT Chemical Engineering Master at ¥24,800/yr (confirmed), CUP-Beijing Petroleum Engineering Bachelor at ¥25,000/yr (reference), Tianjin University Energy Storage Master at ¥30,000/yr (reference), NJMU MBBS at ¥30,000/yr (confirmed), HIT Civil Engineering Master at ¥34,000/yr (confirmed), and BUPT Information & Communication Engineering PhD at ¥41,000/yr (confirmed).',
  stats: ['MESRS + CSC', 'Petroleum / AI', 'CVASC Algiers', '$0 Portal Fee'],
  statLabels: [
    'Bilateral nomination framework',
    'High-demand STEM & energy fields',
    'Official visa center (X1/X2)',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (MESRS Bilateral Track)',
      'Algerian Licence, Master’s, and PhD candidates nominated via MESRS and university Vice-Rectorates',
      'Full tuition + dorm + CSC monthly stipend when awarded (international airfare typically excluded)',
      'Follow the annual MESRS circular (mesrs.dz), secure provisional university pre-admission if required, and submit on campuschina.org with the official Type A Agency Number',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Algerian engineering and science graduates applying directly for Master’s or PhD research',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Use each host university’s 5-digit Agency Number on .edu.cn and apply within the active Type B slot limit in campuschina.org',
    ],
    [
      '3. Self-Funded Petroleum, Chemical, Energy & AI',
      'Algerian Baccalauréat or STEM graduates choosing English-medium oil, gas, energy, or computing degrees',
      'Catalog benchmarks: ¥20,000/yr ref (SWPU Petroleum MS), ¥20,000/yr confirmed (HDU AI BS), ¥24,000/yr ref (UPC Chemical MS), ¥24,800/yr confirmed (ZJUT Chemical MS), ¥25,000/yr ref (CUP-B Petroleum BS), ¥34,000/yr confirmed (HIT Civil MS)',
      'Confirm Progres equivalence eligibility on progres.mesrs.dz/webequivalence/ and check CSCA rules on csca.cn for undergrads',
    ],
    [
      '4. English-Taught Clinical Medicine & Health',
      'Algerian science applicants evaluating Chinese MBBS or Pharmacy programs',
      'Catalog benchmarks: ¥30,000/yr confirmed (NJMU MBBS), ¥32,800/yr confirmed (SEU MBBS)',
      'Verify WDOMS listing, MESRS digital equivalence criteria, and Ordre National des Médecins registration prerequisites before enrolling',
    ],
  ],
  visaAndJw202Steps: [
    'Obtain your official Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your passport details and Latin-script spelling match verbatim.',
    'Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/) and review appointment, photo, and checklist instructions for the Chinese Visa Application Service Center (CVASC) in Algiers at bio.visaforchina.cn/ALG3_EN/.',
    'Ordinary passport holders in Algeria submit applications through the CVASC in Ben Aknoun, Algiers (not directly at the embassy counter). Bring your valid passport, printed COVA form and confirmation, Admission Notice, JW201/JW202, and Foreigner Physical Examination Form if required.',
    'Complete biometric enrollment if applicable for long-term X1 visas (>180 days) and pay only published CVASC/consular fees.',
    'Within 30 days of entering China on an X1 visa, register your address and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Verify bilateral CSC Type A calls, pre-admission requirements, and deadlines ONLY through MESRS (mesrs.dz), your Algerian university Vice-Rectorate of External Relations, dz.china-embassy.gov.cn/fra/, and campuschina.org—reject brokers selling "guaranteed Type A slots."',
    'Confirm foreign degree recognition procedures via the MESRS Progres equivalence platform (progres.mesrs.dz/webequivalence/) before committing to specialized degrees; medical graduates additionally require equivalence before Ordre des Médecins registration.',
    'Submit ordinary-passport student visa files ONLY through COVA and the official CVASC Algiers (bio.visaforchina.cn/ALG3_EN/)—ignore unofficial agencies promising embassy shortcuts.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn portal—never to informal currency brokers or personal accounts.',
    'Check translation/legalization rules directly on the host university’s .edu.cn admissions page before paying inflated third-party French/Arabic-to-English document markups.',
    'Retain full personal ownership of your campuschina.org login, .edu.cn portal account, Progres equivalence profile, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Algeria',
      publisher: 'Chinese Embassy in Algiers',
      url: 'https://dz.china-embassy.gov.cn/fra/',
    },
    {
      title: 'Ministry of Higher Education and Scientific Research (MESRS)',
      publisher: 'Government of Algeria',
      url: 'https://www.mesrs.dz/',
    },
    {
      title: 'MESRS Progres — Digital Foreign Degree Equivalence Portal',
      publisher: 'Ministry of Higher Education and Scientific Research, Algeria',
      url: 'https://progres.mesrs.dz/webequivalence/',
    },
    {
      title: 'Chinese Visa Application Service Center (CVASC) — Algiers',
      publisher: 'CVASC / VisaforChina',
      url: 'https://bio.visaforchina.cn/ALG3_EN/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How does the MESRS bilateral CSC Type A scholarship process work in Algeria?',
      answer:
        'Each cycle, MESRS (mesrs.dz) and Algerian university Vice-Rectorates of External Relations publish an official circular specifying eligible levels (commonly Master’s and PhD), required provisional pre-admission letters from Chinese universities, the Type A Agency Number, and campuschina.org submission steps in coordination with the Chinese Embassy in Algiers (dz.china-embassy.gov.cn/fra/).',
    },
    {
      question: 'How do Algerian graduates get a Chinese university degree recognized in Algeria?',
      answer:
        'Foreign higher education diplomas must undergo formal equivalence through the MESRS digital portal at progres.mesrs.dz/webequivalence/. An official equivalence attestation is required for public-sector employment, postgraduate progression, and—for medical graduates—registration with the Ordre National des Médecins.',
    },
    {
      question: 'Where do ordinary passport holders in Algeria submit Chinese X1/X2 visa applications?',
      answer:
        'After completing the online COVA form at consular.mfa.gov.cn/VISA/, ordinary passport holders submit their passport, printed COVA confirmation, original Admission Notice, and JW201/JW202 form through the Chinese Visa Application Service Center (CVASC) in Algiers (bio.visaforchina.cn/ALG3_EN/).',
    },
    {
      question: 'Which Chinese Petroleum, Energy, Civil, and AI programs have verified catalog tuition?',
      answer:
        'Catalog-verified benchmarks include SWPU Petroleum and Natural Gas Engineering Master (¥20,000/yr reference), Yangtze University Oil and Gas Well Engineering Master (¥22,000/yr reference), CUP-East China Chemical Engineering Master (¥24,000/yr reference), ZJUT Chemical Engineering Master (¥24,800/yr confirmed), CUP-Beijing Petroleum Engineering Bachelor (¥25,000/yr reference), Tianjin University Energy Storage Master (¥30,000/yr reference), HDU Artificial Intelligence Bachelor (¥20,000/yr confirmed), HIT Civil Engineering Master (¥34,000/yr confirmed), and BUPT Information & Communication Engineering PhD (¥41,000/yr confirmed).',
    },
    {
      question: 'Are Chinese universities available in English without needing French-to-Chinese fluency first?',
      answer:
        'Yes. Hundreds of Chinese public universities deliver full Bachelor, Master’s, and PhD degrees in English across Petroleum, Chemical, Civil, Electrical, AI, and Computer Science. Check whether your host program requires certified English-proficiency proof and whether Bachelor tracks mandate HSK 4 before graduation.',
    },
  ],
  alertTargetLabel: 'Algeria 2027 MESRS CSC, Petroleum/STEM, Equivalence & CVASC Updates',
  verifiedPrograms: [
    {
      programSlug: 'gap-wave5-depth-cupb-petroleum-engineering-bachelor-english-bachelor',
      universitySlug: 'china-university-of-petroleum-beijing',
      programName: 'Petroleum Engineering (English-taught Bachelor)',
      universityName: 'China University of Petroleum (Beijing)',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥25,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-mew-ne-upc-chemical-engineering-master-en-master',
      universitySlug: 'china-university-of-petroleum-east-china',
      programName: 'Chemical Engineering and Technology',
      universityName: 'China University of Petroleum (East China)',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave4-swpu-m-petroleum-and-natural-gas-engineering-master',
      universitySlug: 'southwest-petroleum-university',
      programName: 'Petroleum and Natural Gas Engineering',
      universityName: 'Southwest Petroleum University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-local-strong-yangtzeu-m-oil-gas-well-engineering-en-master',
      universitySlug: 'yangtze-university',
      programName: 'Oil and Gas Well Engineering',
      universityName: 'Yangtze University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥22,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tju-master-5de5ed21eb7d',
      universitySlug: 'tianjin-university',
      programName: 'Energy Storage Science and Engineering',
      universityName: 'Tianjin University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (reference in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'harbin-institute-of-technology-civil-engineering-master',
      universitySlug: 'harbin-institute-of-technology',
      programName: 'Civil Engineering',
      universityName: 'Harbin Institute of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'bupt-information-and-communication-engineering-doctorate-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Information and Communication Engineering',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥41,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'nanjing-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'nanjing-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and MESRS equivalence)',
    },
  ],
  preferredUniversitySlugs: [
    'china-university-of-petroleum-beijing',
    'china-university-of-petroleum-east-china',
    'southwest-petroleum-university',
    'yangtze-university',
    'tianjin-university',
    'zhejiang-university-of-technology',
    'harbin-institute-of-technology',
    'beijing-university-of-posts-and-telecommunications',
    'hangzhou-dianzi-university',
    'nanjing-medical-university',
    'tongji-university',
  ],
}

const CAMEROON_PROFILE: AfricaCa2CountryProfile = {
  slug: 'cameroon',
  countryName: 'Cameroon',
  metaTitle: 'Study in China from Cameroon (2027): MINESUP CSC, Engineering, Agri & ONMC Guide',
  metaDescription:
    'English-language 2027 guide for Cameroonian applicants: bilateral CSC Type A via MINESUP and Chinese Embassy Yaounde, direct CSC Type B STEM/Aerospace/Agriculture/Trade routes, ONMC medical recognition, COVA/X1 visa steps, and anti-scam checklist.',
  eyebrow: 'West & Central Africa Country Track · English Only',
  title: 'Cameroon to China: 2027 MINESUP CSC, Engineering, Agri & Medicine Guide',
  description:
    'Compare MINESUP-screened CSC Type A nominations, direct CSC Type B university applications in Mining, Civil, Renewable Energy, Aerospace, Computer Science, and Agriculture, and verify ONMC rules for Medicine.',
  quickAnswer:
    'Cameroonian applicants (both Anglophone GCE and Francophone Baccalauréat tracks) access China through four main channels: bilateral CSC Type A scholarships announced annually by Cameroon’s Ministry of Higher Education (MINESUP, minesup.gov.cm, Department of Student Assistance and Welfare) in coordination with the Chinese Embassy in Yaoundé (cm.china-embassy.gov.cn/fra/) and campuschina.org, direct CSC Type B university nominations on campuschina.org, MOFCOM Master’s programs for mid-career professionals, and self-funded English-taught degrees in Engineering, Computing, Agriculture/Forestry, International Business, and Medicine. Before paying deposits, check degree equivalence guidelines on minesup.gov.cm and—if targeting Clinical Medicine (MBBS)—verify WDOMS listing (wdoms.org) and Ordre National des Médecins du Cameroun (ONMC, onmc.cm) registration rules. Catalog-verified tuition benchmarks include Shandong Jianzhu University Civil Engineering Bachelor at ¥20,000/yr (confirmed), HDU Computer Science Bachelor at ¥20,000/yr (confirmed), ZAFU Forestry Bachelor at ¥20,000/yr (reference), NCEPU New Energy Science Bachelor at ¥22,000/yr (reference), WHUT Mining Engineering Bachelor at ¥24,000/yr (reference), Chongqing University Electrical Engineering Bachelor at ¥25,000/yr (confirmed), SCAU Plant Protection Master at ¥26,000/yr (reference), Southeast University MBBS at ¥32,800/yr (confirmed), NPU Aeronautical & Astronautical Master at ¥33,000/yr (confirmed), GDUFS International Business Bachelor at ¥33,800/yr (confirmed), and Guangxi Medical University MBBS at ¥35,000/yr (confirmed).',
  stats: ['MINESUP + CSC', 'GCE / Bac Track', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Bilateral nomination channel',
    'Bilingual academic entry routes',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (MINESUP / Yaoundé Embassy)',
      'Cameroonian GCE A-Level, Baccalauréat, Licence/Bachelor, and Master’s graduates via MINESUP press release',
      'Full tuition + dorm + CSC monthly stipend when awarded (check current cycle airfare/visa rules in MINESUP communique)',
      'Submit online on campuschina.org (Type A Agency Number) AND file your physical dossier at MINESUP per minesup.gov.cm notice; check CSCA on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Cameroonian Bachelor and Master’s graduates applying directly to host universities in STEM, Energy, Aerospace, or CS',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Use each host university’s 5-digit Agency Number on .edu.cn and apply within the active Type B slot limit on campuschina.org',
    ],
    [
      '3. Self-Funded English STEM, Agri & Trade',
      'Applicants targeting Mining, Civil, Renewable Energy, Aerospace, CS, Agriculture, Forestry, or International Business',
      'Catalog benchmarks: ¥20,000/yr confirmed (SDJZU Civil / HDU CS BS), ¥22,000/yr ref (NCEPU New Energy BS), ¥24,000/yr ref (WHUT Mining BS), ¥25,000/yr confirmed (CQU EE BS), ¥26,000/yr ref (SCAU Plant Protection MS), ¥33,000/yr confirmed (NPU Aero MS)',
      'Verify bilingual transcript translation rules on .edu.cn and MINESUP equivalence criteria on minesup.gov.cm',
    ],
    [
      '4. English-Taught Clinical Medicine (MBBS)',
      'Cameroonian science graduates evaluating Chinese medical schools',
      'Catalog benchmarks: ¥32,800/yr confirmed (SEU MBBS), ¥35,000/yr confirmed (GXMU MBBS)',
      'Verify WDOMS listing with sponsor note on wdoms.org and confirm MINESUP equivalence plus ONMC registration rules on onmc.cm',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your passport name, nationality, and birth date match exactly.',
    'Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/) and review current submission hours, appointment rules, and document checklists on the Chinese Embassy in Yaoundé site (cm.china-embassy.gov.cn/fra/).',
    'Prepare your valid Cameroonian passport (with at least 6 months remaining validity), printed COVA form and confirmation, original Admission Notice, JW201/JW202, Foreigner Physical Examination Form with blood test results, and any required certified diplomas or police clearance.',
    'Submit directly through the Consular Section of the Chinese Embassy in Yaoundé and pay only published consular fees to obtain an X1 (>180 days) or X2 (<=180 days) student visa.',
    'Within 30 days of entering China on an X1 visa, register your local accommodation and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Verify bilateral CSC Type A press releases, priority majors (Mining, Aeronautics, Robotics, Renewable Energy, CS, Medicine, Agriculture), age caps, and deadlines ONLY on minesup.gov.cm, cm.china-embassy.gov.cn/fra/, and campuschina.org—reject anyone selling "MINESUP shortlist placement."',
    'If applying for Clinical Medicine (MBBS), confirm WDOMS listing (wdoms.org), MINESUP equivalence rules (minesup.gov.cm), and Ordre National des Médecins du Cameroun (onmc.cm) registration requirements before paying any fees.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to local WhatsApp brokers, mobile money agents, or personal accounts.',
    'Verify undergraduate CSCA testing requirements directly on csca.cn and confirm whether GCE/Baccalauréat documents need notarized English/Chinese translation on the host university’s .edu.cn page.',
    'Confirm full English-medium delivery, hospital internship language (for MBBS), and HSK graduation levels in writing from the university’s international admissions office.',
    'Keep personal ownership of your campuschina.org account, .edu.cn application portal password, registered email, and original JW201/JW202 documents.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Cameroon',
      publisher: 'Chinese Embassy in Yaoundé',
      url: 'https://cm.china-embassy.gov.cn/fra/',
    },
    {
      title: 'Ministry of Higher Education of Cameroon (MINESUP)',
      publisher: 'Government of Cameroon',
      url: 'https://minesup.gov.cm/',
    },
    {
      title: 'Ordre National des Médecins du Cameroun (ONMC)',
      publisher: 'Cameroon Medical Council',
      url: 'https://onmc.cm/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Cameroonian students apply for the bilateral CSC Type A scholarship through MINESUP?',
      answer:
        'Each cycle, MINESUP (minesup.gov.cm) issues an official communique listing available Chinese Government Scholarship quotas and priority fields. Applicants must register online on campuschina.org (Type A) AND submit a physical application file to MINESUP’s Department of Student Assistance and Welfare before local selection and embassy forwarding (cm.china-embassy.gov.cn/fra/).',
    },
    {
      question: 'Can both Anglophone (GCE A-Level) and Francophone (Baccalauréat) students apply to China?',
      answer:
        'Yes. Chinese universities accept both GCE Advanced Level and Baccalauréat credentials for undergraduate entry, as well as Cameroonian Bachelor/Licence and Master’s degrees for postgraduate tracks. Check whether your host .edu.cn portal requires certified English translations for French-language transcripts.',
    },
    {
      question: 'What must Cameroonian medical applicants check before studying MBBS in China?',
      answer:
        'Confirm that the Chinese university appears in WDOMS (wdoms.org) with an active sponsor note confirming licensing eligibility, review degree equivalency standards via MINESUP (minesup.gov.cm), and check professional registration rules with the Ordre National des Médecins du Cameroun (onmc.cm) before enrolling.',
    },
    {
      question: 'Which English-taught engineering, aerospace, agriculture, and trade programs have verified catalog tuition?',
      answer:
        'Catalog-verified benchmarks include Shandong Jianzhu University Civil Engineering Bachelor (¥20,000/yr confirmed), HDU Computer Science Bachelor (¥20,000/yr confirmed), ZAFU Forestry Bachelor (¥20,000/yr reference), NCEPU New Energy Science Bachelor (¥22,000/yr reference), WHUT Mining Engineering Bachelor (¥24,000/yr reference), Chongqing University Electrical Engineering Bachelor (¥25,000/yr confirmed), SCAU Plant Protection Master (¥26,000/yr reference), NPU Aeronautical & Astronautical Master (¥33,000/yr confirmed), and GDUFS International Business Bachelor (¥33,800/yr confirmed).',
    },
    {
      question: 'Where do Cameroonian students apply for an X1 or X2 Chinese student visa?',
      answer:
        'Complete the online COVA application at consular.mfa.gov.cn/VISA/, then submit your valid passport, printed COVA confirmation, original Admission Notice, and JW201/JW202 form to the Consular Section of the Chinese Embassy in Yaoundé (cm.china-embassy.gov.cn/fra/). Programs over 180 days require an X1 visa.',
    },
  ],
  alertTargetLabel: 'Cameroon 2027 MINESUP CSC, STEM, Agri & ONMC Updates',
  verifiedPrograms: [
    {
      programSlug: 'gap-wave8-whut-mining-engineering-bachelor-bachelor',
      universitySlug: 'wuhan-university-of-technology',
      programName: "Mining Engineering (Bachelor's Program)",
      universityName: 'Wuhan University of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥24,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-mew-nss-ncepu-new-energy-science-engineering-bachelor-bachelor',
      universitySlug: 'north-china-electric-power-university',
      programName: 'New Energy Science and Engineering',
      universityName: 'North China Electric Power University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥22,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'chongqing-university-electrical-engineering-and-automation-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Electrical Engineering and Automation',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-local-strong-sdjzu-b-civil-engineering-en-bachelor',
      universitySlug: 'shandong-jianzhu-university',
      programName: 'Civil Engineering',
      universityName: 'Shandong Jianzhu University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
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
      programSlug: 'gap-prog-hdu-computer-science-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Computer Science and Technology',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-mew-csw-scau-plant-protection-professional-master-master',
      universitySlug: 'south-china-agricultural-university',
      programName: "Plant Protection (Professional Master's)",
      universityName: 'South China Agricultural University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥26,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave7-zafu-forestry-bachelor-bachelor',
      universitySlug: 'zhejiang-af-university',
      programName: 'Forestry',
      universityName: 'Zhejiang A&F University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b',
      universitySlug: 'southeast-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Southeast University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and ONMC/WDOMS)',
    },
    {
      programSlug: 'gap-prog-gxmu-clinical-medicine-mbbs-2026-bachelor',
      universitySlug: 'guangxi-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Guangxi Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥35,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and ONMC/WDOMS)',
    },
  ],
  preferredUniversitySlugs: [
    'wuhan-university-of-technology',
    'north-china-electric-power-university',
    'chongqing-university',
    'shandong-jianzhu-university',
    'northwestern-polytechnical-university',
    'hangzhou-dianzi-university',
    'south-china-agricultural-university',
    'zhejiang-af-university',
    'guangdong-university-of-foreign-studies',
    'southeast-university',
    'guangxi-medical-university',
  ],
}

export const AFRICA_CA_2_COUNTRY_PROFILES: Record<
  AfricaCa2CountrySlug,
  AfricaCa2CountryProfile
> = {
  'south-africa': SOUTH_AFRICA_PROFILE,
  kyrgyzstan: KYRGYZSTAN_PROFILE,
  algeria: ALGERIA_PROFILE,
  cameroon: CAMEROON_PROFILE,
}

export const AFRICA_CA_2_COUNTRY_TRACKS: readonly AfricaCa2CountryProfile[] =
  AFRICA_CA_2_COUNTRY_SLUGS.map((slug) => AFRICA_CA_2_COUNTRY_PROFILES[slug])

export const AFRICA_CA_2_PREFERRED_UNIVERSITIES: Record<
  AfricaCa2CountrySlug,
  readonly string[]
> = {
  'south-africa': SOUTH_AFRICA_PROFILE.preferredUniversitySlugs,
  kyrgyzstan: KYRGYZSTAN_PROFILE.preferredUniversitySlugs,
  algeria: ALGERIA_PROFILE.preferredUniversitySlugs,
  cameroon: CAMEROON_PROFILE.preferredUniversitySlugs,
}

export function getAfricaCa2CountryProfile(
  slug: string,
): AfricaCa2CountryProfile | null {
  return (AFRICA_CA_2_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? AFRICA_CA_2_COUNTRY_PROFILES[slug as AfricaCa2CountrySlug]
    : null
}
