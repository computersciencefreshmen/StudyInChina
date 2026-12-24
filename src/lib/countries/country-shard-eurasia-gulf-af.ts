/**
 * Country-track shard: Eurasia, Gulf & East Africa source countries
 * (Azerbaijan, Belarus, Uganda, Oman).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts and
 * NordicLatamCountryProfile in ./country-shard-nordic-latam.ts. Kept
 * completely dependency-free (no server-only import) so scripts and integrators
 * can load it directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * EURASIA_GULF_AF_COUNTRY_PROFILES and EURASIA_GULF_AF_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed) and direct cycle-sensitive questions to official notices.
 */

export const EURASIA_GULF_AF_COUNTRY_SLUGS = [
  'azerbaijan',
  'belarus',
  'uganda',
  'oman',
] as const
export type EurasiaGulfAfCountrySlug =
  (typeof EURASIA_GULF_AF_COUNTRY_SLUGS)[number]

export interface EurasiaGulfAfCountryFaq {
  question: string
  answer: string
}

export interface EurasiaGulfAfCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface EurasiaGulfAfVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel:
    | 'bachelor'
    | 'master'
    | 'doctorate'
    | 'foundation'
    | 'language'
    | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface EurasiaGulfAfCountryProfile {
  slug: EurasiaGulfAfCountrySlug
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
  officialSources: EurasiaGulfAfCountryOfficialSource[]
  faqs: EurasiaGulfAfCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly EurasiaGulfAfVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: EurasiaGulfAfCountryOfficialSource[] = [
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

const WDOMS_SOURCE: EurasiaGulfAfCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: EurasiaGulfAfCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const CVASC_SOURCE: EurasiaGulfAfCountryOfficialSource = {
  title: 'Chinese Visa Application Service Centre (Official Portal)',
  publisher: 'Chinese Visa Application Service Centre',
  url: 'https://www.visaforchina.cn/',
}

const AZERBAIJAN_PROFILE: EurasiaGulfAfCountryProfile = {
  slug: 'azerbaijan',
  countryName: 'Azerbaijan',
  metaTitle:
    'Study in China from Azerbaijan (2027): X1 Visa-Free Rule, ASAN/MFA Apostille, TKTA & Medical Licensing',
  metaDescription:
    'English-language 2027 guide for Azerbaijani applicants: why the July 16, 2025 mutual 30/90-day visa-free agreement excludes X1 degree study, Hague Apostille via MFA/ASAN & Ministry of Justice, TKTA recognition, Ministry of Health rules, and verified catalog tuition.',
  eyebrow: 'South Caucasus / Eurasia Country Track · English Only',
  title:
    'Azerbaijan to China: 2027 X1 Visa, Apostille, Energy, Logistics, ICT & TKTA Guide',
  description:
    'Understand why the China-Azerbaijan mutual visa-free agreement excludes formal degree study, apostille Azerbaijani documents via MFA/ASAN or Ministry of Justice, verify TKTA diploma recognition and Ministry of Health licensing rules, and compare confirmed English-taught degrees.',
  quickAnswer:
    'Applicants from Azerbaijan enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Azerbaijan (az.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Chemical Engineering, Sustainable & Renewable Energy, Power Engineering, Logistics Engineering, Computer Science & Telecom, International Economics & Trade, International Commercial Law, Clinical Medicine (MBBS), and Mandarin immersion. Three Azerbaijan-specific compliance rules are essential before flying: first, the mutual China-Azerbaijan visa-free agreement for ordinary passport holders (effective July 16, 2025) allows stays of up to 30 days per visit and no more than 90 days within any 180-day period for short-term travel ONLY—formal study, work, settlement, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) and submitted under instructions from the Chinese Embassy in Baku (az.china-embassy.gov.cn/eng/lsfw/zj/) with an Admission Notice and JW201/JW202; second, both Azerbaijan and mainland China are contracting parties to the 1961 Hague Apostille Convention (effective for mainland China since November 7, 2023)—traditional consular legalization at the Chinese Embassy in Baku has ceased, so obtain an Apostille from the Ministry of Foreign Affairs (mfa.gov.az, commonly processed via ASAN Service centers at asan.gov.az) for educational and general public records, or from the Ministry of Justice (justice.gov.az) for court, notarial, and civil status records; third, returning graduates seeking recognition of Chinese degrees in Azerbaijan must apply through TKTA—the Education Quality Assurance Agency (tkta.edu.az)—while medical graduates seeking clinical licensure must confirm WDOMS listing (wdoms.org), complete TKTA academic recognition, and satisfy Ministry of Health requirements (sehiyye.gov.az). Catalog-verified tuition benchmarks include SWJTU Elementary Chinese Language at ¥7,000/semester (confirmed), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), ZJUT Chemical Engineering Master at ¥24,800/yr (confirmed), Tsinghua Logistics Engineering Master and ECUPL International Commercial Law Bachelor at ¥30,000/yr (confirmed), Tsinghua Sustainable & Renewable Energy Master and BJUT International Economics & Trade Bachelor at ¥33,000/yr (confirmed), Xiamen MBBS at ¥38,000/yr (confirmed), Xi’an Jiaotong Power Engineering Master at ¥39,000/yr (confirmed), BUPT Information & Communication Engineering PhD at ¥41,000/yr (confirmed), and Xiamen Chemical Engineering Master at ¥45,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'MFA/MOJ Apostille',
    'TKTA / MoH',
    '$0 Portal Fee',
  ],
  statLabels: [
    'Mutual 30/90d excludes degrees',
    'Hague member · via ASAN',
    'tkta.edu.az recognition',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Azerbaijan Embassy Track)',
      'Azerbaijani Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor az.china-embassy.gov.cn notices, apply on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Azerbaijani graduates targeting Chemical, Renewable Energy, Power, Logistics, Telecom, or Law',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Energy, Logistics, ICT & Law',
      'Applicants financing English-medium programs across Beijing, Hangzhou, Xiamen, Xi’an, Shanghai, and Chengdu',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Chinese), ¥24,600/yr confirmed (BUPT CS BS), ¥24,800/yr confirmed (ZJUT Chem Eng MS), ¥30,000/yr confirmed (Tsinghua Logistics MS & ECUPL Law BS), ¥33,000/yr confirmed (Tsinghua Energy MS & BJUT Int’l Econ BS), ¥39,000/yr confirmed (XJTU Power MS), ¥41,000/yr confirmed (BUPT Info/Comm PhD), ¥45,000/yr confirmed (XMU Chem Eng MS)',
      'Apostille Azerbaijani educational/public records via MFA (mfa.gov.az) / ASAN Service (asan.gov.az), and civil/notarial records via MOJ (justice.gov.az)',
    ],
    [
      '4. TKTA Recognition & Medical Licensing',
      'Azerbaijani graduates returning for public-sector roles, further study, or clinical practice',
      'Official TKTA and Ministry of Health procedural rules/fees vary—verify directly on tkta.edu.az and sehiyye.gov.az',
      'Confirm WDOMS listing (wdoms.org) before MBBS; medical practice requires TKTA degree recognition plus Ministry of Health clearance',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: the China-Azerbaijan mutual visa-free agreement (effective July 16, 2025) allows ordinary passport holders up to 30 days per visit and 90 days within any 180-day period for short-term visits only. Formal study, work, settlement, and journalism are explicitly excluded—degree programs (>180 days) require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Azerbaijani passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check current appointment and consular submission rules published on az.china-embassy.gov.cn/eng/lsfw/zj/.',
    'Submit your physical passport, printed COVA form, Admission Notice, and JW201/JW202 at the consular channel directed by the Chinese Embassy in Baku for required X1 processing and biometrics.',
    'For Azerbaijani public documents requested by Chinese universities, obtain a single-step Hague Apostille (in force between Azerbaijan and mainland China since November 7, 2023): use MFA (mfa.gov.az, often via ASAN Service centers at asan.gov.az) for educational and general administrative records, and the Ministry of Justice (justice.gov.az) for court, notarial, and civil status records—traditional embassy legalization is discontinued.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Azerbaijani passport holders can enter China under the July 16, 2025 mutual visa-free agreement to begin a university degree—long-term study is explicitly excluded and requires an X1 visa backed by JW201/JW202.',
    'Do NOT pay agents for legacy Chinese Embassy consular legalization in Baku—since November 7, 2023, covered Azerbaijani public documents use single-step Hague Apostilles via MFA/ASAN (mfa.gov.az / asan.gov.az) or the Ministry of Justice (justice.gov.az).',
    'Confirm TKTA recognition criteria (tkta.edu.az) before paying tuition if you plan to return for graduate study, civil service, or regulated employment in Azerbaijan—keep apostilled diplomas, transcripts, and syllabus descriptions.',
    'Never assume a Chinese MBBS guarantees immediate medical licensure in Azerbaijan—confirm WDOMS listing (wdoms.org), complete TKTA academic recognition, and verify Ministry of Health licensing rules (sehiyye.gov.az).',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Republic of Azerbaijan',
      publisher: 'Chinese Embassy in Baku',
      url: 'https://az.china-embassy.gov.cn/',
    },
    {
      title: 'Chinese Embassy in Azerbaijan — Consular Services & Visa Guidelines',
      publisher: 'Chinese Embassy in Baku',
      url: 'https://az.china-embassy.gov.cn/eng/lsfw/zj/',
    },
    {
      title: 'Ministry of Foreign Affairs of the Republic of Azerbaijan',
      publisher: 'MFA Azerbaijan',
      url: 'https://mfa.gov.az/',
    },
    {
      title: 'Ministry of Justice of the Republic of Azerbaijan',
      publisher: 'MOJ Azerbaijan',
      url: 'https://justice.gov.az/',
    },
    {
      title: 'ASAN Service — State Agency for Public Service and Social Innovations',
      publisher: 'Government of Azerbaijan',
      url: 'https://asan.gov.az/',
    },
    {
      title: 'TKTA — Education Quality Assurance Agency (Foreign Diploma Recognition)',
      publisher: 'Ministry of Science and Education of Azerbaijan',
      url: 'https://tkta.edu.az/',
    },
    {
      title: 'Ministry of Health of the Republic of Azerbaijan',
      publisher: 'Ministry of Health of Azerbaijan',
      url: 'https://sehiyye.gov.az/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question:
        'Can Azerbaijani citizens use the July 16, 2025 mutual visa-free agreement to start a degree in China?',
      answer:
        'No. The China-Azerbaijan mutual visa-free agreement allows ordinary passport holders up to 30 days per visit (maximum 90 days within any 180-day period) for short-term travel only. Formal study, work, settlement, and journalism are explicitly excluded. Degree programs (>180 days) require an X1 student visa obtained before travel through COVA and the Chinese Embassy in Baku (az.china-embassy.gov.cn/eng/lsfw/zj/).',
    },
    {
      question:
        'How are Azerbaijani diplomas and civil records authenticated for Chinese universities?',
      answer:
        'Both Azerbaijan and mainland China are parties to the 1961 Hague Apostille Convention (effective for mainland China since November 7, 2023), and the Chinese Embassy in Baku ceased traditional consular legalization for covered documents. Request an Apostille from the Ministry of Foreign Affairs (mfa.gov.az, typically submitted through ASAN Service centers at asan.gov.az) for educational and general public records, and from the Ministry of Justice (justice.gov.az) for court, notarial, and civil status records.',
    },
    {
      question: 'How are Chinese university degrees recognized back in Azerbaijan?',
      answer:
        'Foreign higher-education qualifications are evaluated and recognized by TKTA—the Education Quality Assurance Agency (tkta.edu.az) under the Ministry of Science and Education. Retain apostilled Chinese diplomas, complete transcripts, and official course descriptions to support recognition.',
    },
    {
      question:
        'What should Azerbaijani applicants verify before enrolling in a Chinese MBBS program?',
      answer:
        'Verify that the university is listed in WDOMS (wdoms.org), confirm how TKTA (tkta.edu.az) evaluates the degree, and review clinical licensing and registration procedures published by the Ministry of Health of Azerbaijan (sehiyye.gov.az).',
    },
    {
      question:
        'Which English-taught Energy, Chemical, Logistics, ICT, Trade, Law, and MBBS programs have confirmed catalog tuition?',
      answer:
        'Catalog-verified benchmarks include SWJTU Elementary Chinese Language (¥7,000/semester confirmed), BUPT Computer Science Bachelor (¥24,600/yr confirmed), ZJUT Chemical Engineering Master (¥24,800/yr confirmed), Tsinghua Logistics Engineering Master and ECUPL International Commercial Law Bachelor (¥30,000/yr confirmed), Tsinghua Sustainable & Renewable Energy Master and BJUT International Economics & Trade Bachelor (¥33,000/yr confirmed), Xiamen MBBS (¥38,000/yr confirmed), Xi’an Jiaotong Power Engineering Master (¥39,000/yr confirmed), BUPT Information & Communication Engineering PhD (¥41,000/yr confirmed), and Xiamen Chemical Engineering Master (¥45,000/yr confirmed).',
    },
  ],
  alertTargetLabel:
    'Azerbaijan 2027 X1 Visa, MFA/ASAN Apostille, TKTA, Ministry of Health & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'zjut-chemical-engineering-and-technology-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Chemical Engineering and Technology',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'xiamen-university-chemical-engineering-and-technology-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Chemical Engineering and Technology',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085600-02-master',
      universitySlug: 'tsinghua-university',
      programName: 'Sustainable and Renewable Energy Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'xjtu-power-engineering-and-engineering-thermophysics-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Power Engineering and Engineering Thermophysics',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'tsinghua-university-logistics-engineering-and-management-master',
      universitySlug: 'tsinghua-university',
      programName: 'Logistics Engineering and Management',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥30,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'bupt-computer-science-and-technology-bachelor-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Computer Science and Technology',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥24,600/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'bupt-information-and-communication-engineering-doctorate-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Information and Communication Engineering',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote:
        '¥41,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'beijing-university-of-technology-international-economics-and-trade-bache',
      universitySlug: 'beijing-university-of-technology',
      programName: 'International Economics and Trade',
      universityName: 'Beijing University of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥33,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'gap-wave8-ecupl-international-commercial-law-bachelor-bachelor',
      universitySlug: 'east-china-university-of-political-science-and-law',
      programName: "Law — International Commercial Law (Bachelor's Program)",
      universityName: 'East China University of Political Science and Law',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-clinical-medicine-mbbs-bachelor-english',
      universitySlug: 'xiamen-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Xiamen University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥38,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'southwest-jiaotong-university-chinese-language-elementary',
      universitySlug: 'southwest-jiaotong-university',
      programName: 'Elementary Chinese Language Programme',
      universityName: 'Southwest Jiaotong University',
      degreeLevel: 'language',
      teachingLanguage: 'English, Chinese',
      tuitionNote:
        '¥7,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'xiamen-university',
    'xian-jiaotong-university',
    'zhejiang-university-of-technology',
    'beijing-university-of-posts-and-telecommunications',
    'beijing-university-of-technology',
    'east-china-university-of-political-science-and-law',
    'southwest-jiaotong-university',
    'zhejiang-university',
    'northwestern-polytechnical-university',
    'shanghai-university-of-finance-and-economics',
  ],
}

const BELARUS_PROFILE: EurasiaGulfAfCountryProfile = {
  slug: 'belarus',
  countryName: 'Belarus',
  metaTitle:
    'Study in China from Belarus (2027): X1 Visa-Free Rule, MoE Apostille, NIHE (ENIC) & Minzdrav',
  metaDescription:
    'English-language 2027 guide for Belarusian applicants: why the August 2018 mutual 30/90-day visa-free agreement excludes X1 degree study, Hague Apostille via Ministry of Education & MFA, NIHE/ENIC Belarus recognition, Ministry of Health rules, and verified catalog tuition.',
  eyebrow: 'Eastern Europe / Eurasia Country Track · English Only',
  title:
    'Belarus to China: 2027 X1 Visa, Apostille, Mechanical, Aerospace, Software & NIHE Guide',
  description:
    'Understand why Belarus’s mutual 30-day visa-free agreement with China excludes degree study, apostille diplomas through the Ministry of Education, navigate NIHE (ENIC Belarus) recognition and Ministry of Health licensing, and compare confirmed English-taught degrees.',
  quickAnswer:
    'Applicants from Belarus enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Belarus (by.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Mechanical Engineering, Aircraft Structures, Materials Processing, Software Engineering, Artificial Intelligence, Electronic & Communication Engineering, Pharmacy, International Business, Clinical Medicine (MBBS), and Robotics + Chinese language tracks. Three Belarus-specific compliance rules are essential before flying: first, the mutual China-Belarus visa-free agreement for ordinary passport holders (effective August 10, 2018) allows stays of up to 30 days per single entry and no more than 90 days per calendar year for short-term travel ONLY—formal study, work, and long-term residence are explicitly excluded, so degree programs (>180 days) require an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) and submitted under instructions from the Chinese Embassy in Minsk (by.china-embassy.gov.cn) with an Admission Notice and JW201/JW202; second, both Belarus and mainland China are contracting parties to the 1961 Hague Apostille Convention (effective for mainland China since November 7, 2023)—traditional consular legalization is abolished for covered public documents, so apostille Belarusian educational diplomas, transcripts, and school certificates at the Ministry of Education (edu.gov.by) rather than the MFA, while non-educational public records go through the designated Belarusian competent authorities (MFA at mfa.gov.by or Ministry of Justice); third, foreign degrees returning to Belarus undergo academic recognition (nostrification) through the Foreign Credentials Assessment Center (Belarus ENIC) at the National Institute for Higher Education (NIHE, nihe.by) after Apostille and certified Russian/Belarusian translation, while medical licensing falls under the Ministry of Health of the Republic of Belarus (minzdrav.gov.by) alongside WDOMS verification (wdoms.org). Catalog-verified tuition benchmarks include ZUST Chinese Language plus Robotics at ¥17,000/program (confirmed), HDU Mechanical Design, Software Engineering, and Artificial Intelligence Bachelors at ¥20,000/yr (confirmed), ZJUT Pharmacy Master at ¥24,800/yr (confirmed), Nanjing Medical University MBBS at ¥30,000/yr (confirmed), BUPT International Business Master at ¥32,800/yr (confirmed), NPU Aircraft Structures, NPU Materials Processing, and Tsinghua Electronic & Communication Engineering Masters at ¥33,000/yr (confirmed), and HIT Mechanical Engineering Master at ¥34,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'MoE Apostille',
    'NIHE / Minzdrav',
    '$0 Portal Fee',
  ],
  statLabels: [
    '2018 30/90d excludes degrees',
    'edu.gov.by for diplomas',
    'ENIC Belarus recognition',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Belarus Embassy Track)',
      'Belarusian Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor by.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Belarusian graduates targeting Mechanical, Aerospace, Materials, Software, AI, Electronics, or Pharmacy',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Engineering, IT, Robotics & Bio',
      'Applicants financing English-medium programs across Harbin, Hangzhou, Xi’an, Beijing, Shenzhen, and Nanjing',
      'Catalog benchmarks: ¥17,000/program confirmed (ZUST Chinese+Robotics), ¥20,000/yr confirmed (HDU Mech, Software & AI BS), ¥24,800/yr confirmed (ZJUT Pharmacy MS), ¥32,800/yr confirmed (BUPT Int’l Biz MS), ¥33,000/yr confirmed (NPU Aircraft & Materials MS, Tsinghua ECE MS), ¥34,000/yr confirmed (HIT Mech MS)',
      'Apostille Belarusian educational diplomas directly at the Ministry of Education (edu.gov.by); non-educational records via MFA (mfa.gov.by) or MOJ',
    ],
    [
      '4. NIHE (ENIC Belarus) & Minzdrav Check',
      'Belarusian graduates returning for regulated roles, further study, or medical practice',
      'Official NIHE and Ministry of Health procedural rules/fees vary—verify directly on nihe.by and minzdrav.gov.by',
      'Confirm WDOMS listing (wdoms.org) before MBBS; academic equivalence via NIHE precedes Ministry of Health medical attestation/licensing',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: the China-Belarus mutual visa-free agreement (effective August 10, 2018) allows ordinary passport holders up to 30 days per entry and 90 days per calendar year for short-term travel only. Formal study, work, and residency are explicitly excluded—degree programs (>180 days) require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Belarusian passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check current appointment, pre-review, and submission procedures on by.china-embassy.gov.cn.',
    'Submit your physical passport, printed COVA form, Admission Notice, and JW201/JW202 through the consular channel designated by the Chinese Embassy in Minsk for mandatory X1 processing and biometrics.',
    'For Belarusian educational diplomas, transcripts, and certificates requested by Chinese universities, obtain a single-step Hague Apostille (effective for mainland China since November 7, 2023) from the Ministry of Education (edu.gov.by)—do NOT submit educational diplomas to the MFA (mfa.gov.by), which handles separate administrative categories.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Belarusian ordinary passport holders can enter China under the August 2018 mutual visa-free agreement to begin a university degree—long-term study requires an X1 visa backed by JW201/JW202.',
    'Do NOT pay agents for legacy Chinese Embassy consular legalization in Minsk—since November 7, 2023, covered Belarusian public documents use single-step Hague Apostilles (Ministry of Education at edu.gov.by for diplomas).',
    'Verify academic recognition (nostrification) procedures with NIHE / Belarus ENIC (nihe.by) before enrolling—apostilled Chinese diplomas and certified Russian/Belarusian translations are required upon return.',
    'Do not assume a Chinese MBBS guarantees immediate clinical licensing in Belarus—confirm WDOMS listing (wdoms.org), complete NIHE equivalence, and verify Ministry of Health (minzdrav.gov.by) attestation requirements.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Republic of Belarus',
      publisher: 'Chinese Embassy in Minsk',
      url: 'https://by.china-embassy.gov.cn/',
    },
    {
      title: 'Ministry of Education of the Republic of Belarus (Educational Apostilles)',
      publisher: 'Ministry of Education of Belarus',
      url: 'https://edu.gov.by/',
    },
    {
      title: 'Ministry of Foreign Affairs of the Republic of Belarus',
      publisher: 'MFA Belarus',
      url: 'https://mfa.gov.by/',
    },
    {
      title: 'NIHE — National Institute for Higher Education (Belarus ENIC)',
      publisher: 'National Institute for Higher Education (Belarus)',
      url: 'https://nihe.by/',
    },
    {
      title: 'Ministry of Health of the Republic of Belarus',
      publisher: 'Ministry of Health of Belarus',
      url: 'https://minzdrav.gov.by/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question:
        'Can Belarusian citizens use the 2018 mutual visa-free agreement to start a degree in China?',
      answer:
        'No. The China-Belarus mutual visa-free agreement (effective August 10, 2018) permits stays up to 30 days per entry and 90 days per calendar year for short-term travel only. Formal study, work, and residency require the appropriate visa in advance—degree programs (>180 days) require an X1 visa via COVA and the Chinese Embassy in Minsk (by.china-embassy.gov.cn).',
    },
    {
      question:
        'Where are Belarusian educational diplomas apostilled for use in China?',
      answer:
        'Both Belarus and mainland China are parties to the 1961 Hague Apostille Convention (effective for mainland China since November 7, 2023). Educational diplomas, transcripts, and school certificates issued in Belarus are apostilled by the Ministry of Education (edu.gov.by)—not the MFA (mfa.gov.by), which handles separate public document categories. Confirm any certified translation requirement with your host university.',
    },
    {
      question: 'How are Chinese university degrees recognized back in Belarus?',
      answer:
        'Foreign degrees undergo academic recognition (nostrification) through the Foreign Credentials Assessment Center (Belarus ENIC) at the National Institute for Higher Education (NIHE, nihe.by). Prepare apostilled Chinese diplomas, official transcripts, and certified Russian or Belarusian translations.',
    },
    {
      question:
        'Can Chinese MBBS graduates practice medicine automatically in Belarus?',
      answer:
        'No. Confirm WDOMS listing (wdoms.org) before enrolling, complete NIHE academic recognition (nihe.by), and follow professional attestation and licensing clearance administered by the Ministry of Health of the Republic of Belarus (minzdrav.gov.by).',
    },
    {
      question:
        'Which English-taught Mechanical, Aerospace, Materials, Software, AI, Electronics, and Pharmacy programs have confirmed catalog tuition?',
      answer:
        'Catalog-verified benchmarks include ZUST Chinese Language plus Robotics (¥17,000/program confirmed), HDU Mechanical Design, Software Engineering, and Artificial Intelligence Bachelors (all ¥20,000/yr confirmed), ZJUT Pharmacy Master (¥24,800/yr confirmed), Nanjing Medical University MBBS (¥30,000/yr confirmed), BUPT International Business Master (¥32,800/yr confirmed), NPU Aircraft Structures, NPU Materials Processing, and Tsinghua Electronic & Communication Engineering Masters (all ¥33,000/yr confirmed), and HIT Mechanical Engineering Master (¥34,000/yr confirmed).',
    },
  ],
  alertTargetLabel:
    'Belarus 2027 X1 Visa, MoE Apostille, NIHE (ENIC), Minzdrav & CSC Updates',
  verifiedPrograms: [
    {
      programSlug:
        'harbin-institute-of-technology-mechanical-engineering-master',
      universitySlug: 'harbin-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Harbin Institute of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-mechanical-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Mechanical Design, Manufacturing and Automation',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-5077e283acc5',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Aircraft Structures and Airworthiness Technology',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-c2404289c271',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Materials Processing Engineering',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'hangzhou-dianzi-university-software-engineering-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Software Engineering',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-artificial-intelligence-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Artificial Intelligence',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-01-master',
      universitySlug: 'tsinghua-university',
      programName: 'Electronic and Communication Engineering',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'Chinese, English',
      tuitionNote:
        '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-pharmacy-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Pharmacy',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'bupt-international-business-master-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'International Business',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'nanjing-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'nanjing-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-mve-jzh-zust-chinese-robotics-language',
      universitySlug: 'zhejiang-university-of-science-and-technology',
      programName: 'Chinese Language plus Robotics Program',
      universityName: 'Zhejiang University of Science and Technology',
      degreeLevel: 'language',
      teachingLanguage: 'Chinese, English',
      tuitionNote:
        '¥17,000/program (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'harbin-institute-of-technology',
    'hangzhou-dianzi-university',
    'northwestern-polytechnical-university',
    'tsinghua-university',
    'zhejiang-university-of-technology',
    'beijing-university-of-posts-and-telecommunications',
    'nanjing-medical-university',
    'zhejiang-university-of-science-and-technology',
    'xian-jiaotong-university',
    'zhejiang-university',
    'xiamen-university',
  ],
}

const UGANDA_PROFILE: EurasiaGulfAfCountryProfile = {
  slug: 'uganda',
  countryName: 'Uganda',
  metaTitle:
    'Study in China from Uganda (2027): X1 Visa (CVASC Kampala), MOFA Legalization (Non-Hague), NCHE & UMDPC',
  metaDescription:
    'English-language 2027 guide for Ugandan applicants: X1 student visa rules at CVASC Kampala (no visa-free entry), mandatory multi-step consular legalization (Uganda is NOT a Hague Apostille member), NCHE REQIMS degree equation, UMDPC/MLEB medical licensing, and verified catalog tuition.',
  eyebrow: 'East Africa Country Track · English Only',
  title:
    'Uganda to China: 2027 X1 Visa, MOFA Legalization, Civil, Public Health, Food Sci & NCHE Guide',
  description:
    'Navigate X1 student visa submission at CVASC Kampala, complete traditional multi-step notarization + MOFA authentication + embassy legalization (Uganda is not a Hague Apostille member), verify NCHE equation and UMDPC/MLEB medical rules, and compare confirmed English-taught degrees.',
  quickAnswer:
    'Applicants from Uganda enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Uganda (ug.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Civil Engineering, Electrical Engineering & Automation, Public Health, Food Science, Pharmacy, Computer Science, Business Administration, Clinical Medicine (MBBS), and Mandarin immersion. Three Uganda-specific compliance rules are critical before flying: first, Ugandan ordinary passport holders are NOT eligible for routine visa-free entry to mainland China—every degree program (>180 days) requires an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) and submitted at the Chinese Visa Application Service Centre in Kampala (Ground Floor, Plot 9, Yusuf Lule Road, Kampala; visaforchina.cn) with an Admission Notice and JW201/JW202; second, Uganda is NOT a contracting party to the 1961 Hague Apostille Convention—a single-step Apostille does NOT apply to Ugandan documents, so you must complete traditional multi-step consular legalization: (1) local notarization (and UNEB/institution verification where applicable, uneb.ac.ug), (2) authentication by the Ministry of Foreign Affairs of Uganda (MOFA, mofa.go.ug), and (3) final consular legalization submitted through CVASC Kampala on behalf of the Chinese Embassy in Uganda; third, returning graduates seeking academic recognition of Chinese degrees in Uganda must apply digitally for a Certificate of Equivalence through the National Council for Higher Education (NCHE, unche.or.ug) via REQIMS, and medical graduates practicing in Uganda must verify WDOMS listing (wdoms.org), complete NCHE equivalence, and satisfy Uganda Medical and Dental Practitioners Council (UMDPC, umdpc.go.ug) requirements including primary-source verification (EPIC/ECFMG where applicable) and Medical Licensure Examination Board (MLEB) pre-entry exams for non-East African Community graduates. Catalog-verified tuition benchmarks include HUTB Chinese Language at ¥11,000/yr (confirmed), Shandong Jianzhu Civil Engineering, HDU Computer Science, and Jiangsu Business Administration at ¥20,000–¥22,000/yr (confirmed), ZJUT Food Science and Pharmacy Masters at ¥24,800/yr (confirmed), Chongqing University Civil Engineering and Electrical Engineering Bachelors at ¥25,000/yr (confirmed), Southeast University MBBS at ¥32,800/yr (confirmed), Nanjing Medical University Public Health Master at ¥34,000/yr (confirmed), and Guangxi Medical University MBBS at ¥35,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'NO Apostille (3-Step)',
    'NCHE / UMDPC',
    '$0 Portal Fee',
  ],
  statLabels: [
    'CVASC Kampala · No visa-free',
    'Non-Hague · MOFA + Embassy',
    'REQIMS & MLEB exams',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Uganda Embassy Track)',
      'Ugandan Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor ug.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Ugandan graduates targeting Civil, Electrical, Public Health, Food Science, Pharmacy, CS, or Business',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Infrastructure, Health & IT',
      'Applicants financing English-medium programs across Jinan, Chongqing, Nanjing, Hangzhou, Zhenjiang, Nanning, and Changsha',
      'Catalog benchmarks: ¥11,000/yr confirmed (HUTB Chinese), ¥20,000/yr confirmed (SDJZU Civil BS & HDU CS BS), ¥22,000/yr confirmed (JSU MBA), ¥24,800/yr confirmed (ZJUT Food Sci & Pharmacy MS), ¥25,000/yr confirmed (CQU Civil & EE BS), ¥32,800/yr confirmed (SEU MBBS), ¥34,000/yr confirmed (NMU Public Health MS), ¥35,000/yr confirmed (GXMU MBBS)',
      'Uganda is NOT a Hague Apostille member—complete local notarization, MOFA authentication (mofa.go.ug), and Chinese Embassy consular legalization via CVASC Kampala',
    ],
    [
      '4. NCHE Equivalence & UMDPC Licensing',
      'Ugandan graduates returning for employment, further study, or medical practice',
      'Official NCHE (REQIMS), UMDPC, and EPIC procedural fees vary—verify directly on unche.or.ug and umdpc.go.ug',
      'Confirm WDOMS listing (wdoms.org) before MBBS; non-EAC medical graduates must clear NCHE, primary-source verification, and UMDPC/MLEB exams',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa requirement: Ugandan ordinary passport holders are NOT eligible for routine visa-free entry to mainland China. Formal degree programs (>180 days) require an X1 student visa (<=180 days requires X2) issued prior to departure.',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Ugandan passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check current appointment, submission, and payment guidelines at visaforchina.cn (Kampala center) and ug.china-embassy.gov.cn.',
    'Submit your physical passport, printed COVA form, Admission Notice, and JW201/JW202 at the Chinese Visa Application Service Centre in Kampala (Ground Floor, Plot 9, Yusuf Lule Road, Kampala) for required biometric fingerprint collection.',
    'Complete traditional 3-step consular legalization for Ugandan documents (Uganda is NOT a Hague Apostille Convention member): (1) have academic/civil documents verified (e.g., UNEB at uneb.ac.ug where applicable) and notarized by a local notary public, (2) authenticate at the Ministry of Foreign Affairs of Uganda (mofa.go.ug), and (3) submit the MOFA-authenticated document to CVASC Kampala for final consular legalization by the Chinese Embassy.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker selling "Apostille stamps" for Ugandan documents destined for China—Uganda is NOT a Hague Apostille Convention member, and covered documents require traditional notarization + MOFA Uganda authentication + Chinese Embassy consular legalization.',
    'Never trust claims of visa-free entry to China on a Ugandan ordinary passport—always obtain a valid X1 (or X2) visa through COVA and CVASC Kampala (Plot 9, Yusuf Lule Road) before booking non-refundable flights.',
    'Verify secondary certificates via UNEB (uneb.ac.ug) and keep original certified copies—Chinese universities and NCHE (unche.or.ug) check academic authenticity closely.',
    'Do not believe promises of automatic medical licensure after a Chinese MBBS—graduates from outside the East African Community must confirm WDOMS listing (wdoms.org), obtain NCHE equivalence, complete primary-source verification (such as EPIC/ECFMG where required), and pass UMDPC/MLEB pre-entry exams (umdpc.go.ug).',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Republic of Uganda',
      publisher: 'Chinese Embassy in Kampala',
      url: 'https://ug.china-embassy.gov.cn/',
    },
    CVASC_SOURCE,
    {
      title: 'Ministry of Foreign Affairs of the Republic of Uganda (Document Authentication)',
      publisher: 'MOFA Uganda',
      url: 'https://www.mofa.go.ug/',
    },
    {
      title: 'NCHE — National Council for Higher Education (REQIMS Foreign Qualification Equation)',
      publisher: 'National Council for Higher Education (Uganda)',
      url: 'https://unche.or.ug/',
    },
    {
      title: 'UNEB — Uganda National Examinations Board',
      publisher: 'Uganda National Examinations Board',
      url: 'https://www.uneb.ac.ug/',
    },
    {
      title: 'UMDPC — Uganda Medical and Dental Practitioners Council',
      publisher: 'Uganda Medical and Dental Practitioners Council',
      url: 'https://www.umdpc.go.ug/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question:
        'Can Ugandan citizens travel to China visa-free or use an Apostille for Ugandan documents?',
      answer:
        'No to both. Ugandan ordinary passport holders require an advance visa for mainland China (X1 for degree programs >180 days, submitted via CVASC Kampala on Plot 9, Yusuf Lule Road). Additionally, Uganda is NOT a member of the 1961 Hague Apostille Convention, so Ugandan public documents require traditional 3-step consular legalization: local notarization, Ministry of Foreign Affairs authentication (mofa.go.ug), and final consular legalization via CVASC Kampala.',
    },
    {
      question:
        'How are Chinese university degrees recognized when returning to Uganda?',
      answer:
        'Apply digitally through the REQIMS portal at the National Council for Higher Education (NCHE, unche.or.ug) for a Certificate of Equivalence. Prepare original and certified diplomas, full transcripts, passport/national ID, certified English translations where applicable, and payment evidence via URA PRN as instructed on the portal.',
    },
    {
      question:
        'What must Ugandan students check before enrolling in a Chinese MBBS program?',
      answer:
        'Verify that the university is listed in WDOMS (wdoms.org) and understand Uganda Medical and Dental Practitioners Council (UMDPC, umdpc.go.ug) requirements for graduates trained outside the East African Community, including NCHE equivalence, primary-source verification (often EPIC/ECFMG), and passing the Medical Licensure Examination Board (MLEB) pre-entry exam before provisional registration and internship.',
    },
    {
      question:
        'Which documents should Ugandan applicants submit at CVASC Kampala for an X1 visa?',
      answer:
        'Prepare your valid Ugandan passport, printed COVA form (consular.mfa.gov.cn/VISA/), original Admission Notice, Form JW201 (CSC) or JW202 (self-funded), and any supporting documents listed on the Kampala CVASC checklist at visaforchina.cn. Biometric fingerprint collection is handled in person.',
    },
    {
      question:
        'Which English-taught Civil, Electrical, Public Health, Food Science, Pharmacy, CS, Business, and MBBS programs have confirmed catalog tuition?',
      answer:
        'Catalog-verified benchmarks include HUTB Chinese Language (¥11,000/yr confirmed), Shandong Jianzhu Civil Engineering Bachelor and HDU Computer Science Bachelor (¥20,000/yr confirmed), Jiangsu University Business Administration Master (¥22,000/yr confirmed), ZJUT Food Science and Pharmacy Masters (¥24,800/yr confirmed), Chongqing University Civil Engineering and Electrical Engineering Bachelors (¥25,000/yr confirmed), Southeast University MBBS (¥32,800/yr confirmed), Nanjing Medical University Public Health Master (¥34,000/yr confirmed), and Guangxi Medical University MBBS (¥35,000/yr confirmed).',
    },
  ],
  alertTargetLabel:
    'Uganda 2027 X1 Visa (CVASC Kampala), MOFA Legalization, NCHE, UMDPC & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'gap-local-strong-sdjzu-b-civil-engineering-en-bachelor',
      universitySlug: 'shandong-jianzhu-university',
      programName: 'Civil Engineering',
      universityName: 'Shandong Jianzhu University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'chongqing-university-civil-engineering-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Civil Engineering',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'nanjing-medical-university-public-health-and-preventive-medicine-master',
      universitySlug: 'nanjing-medical-university',
      programName: 'Public Health and Preventive Medicine',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-food-science-and-engineering-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Food Science and Engineering',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-pharmacy-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Pharmacy',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'chongqing-university-electrical-engineering-and-automation-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Electrical Engineering and Automation',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-computer-science-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Computer Science and Technology',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'jiangsu-university-business-administration-master',
      universitySlug: 'jiangsu-university',
      programName: 'Business Administration',
      universityName: 'Jiangsu University',
      degreeLevel: 'master',
      teachingLanguage: 'Chinese, English',
      tuitionNote:
        '¥22,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-gxmu-clinical-medicine-mbbs-2026-bachelor',
      universitySlug: 'guangxi-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Guangxi Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥35,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b',
      universitySlug: 'southeast-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Southeast University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave8-2-hutb-chinese-language-language',
      universitySlug: 'hunan-university-of-technology-and-business',
      programName: 'Chinese Language Program',
      universityName: 'Hunan University of Technology and Business',
      degreeLevel: 'language',
      teachingLanguage: 'Chinese, English',
      tuitionNote:
        '¥11,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'shandong-jianzhu-university',
    'chongqing-university',
    'nanjing-medical-university',
    'zhejiang-university-of-technology',
    'hangzhou-dianzi-university',
    'jiangsu-university',
    'guangxi-medical-university',
    'southeast-university',
    'hunan-university-of-technology-and-business',
    'zhejiang-university',
    'xiamen-university',
  ],
}

const OMAN_PROFILE: EurasiaGulfAfCountryProfile = {
  slug: 'oman',
  countryName: 'Oman',
  metaTitle:
    'Study in China from Oman (2027): X1 Visa-Free Rule, FM Apostille, MOHERI Equivalency & OMSB Prometric',
  metaDescription:
    'English-language 2027 guide for Omani applicants: why China’s 30-day unilateral visa-free policy (extended through Dec 31, 2028) excludes X1 degree study, Hague Apostille via Oman Foreign Ministry (fm.gov.om), MOHERI equivalency, OMSB/Prometric medical licensing, and verified catalog tuition.',
  eyebrow: 'GCC / Gulf Country Track · English Only',
  title:
    'Oman to China: 2027 X1 Visa, Apostille, Marine, Energy, Logistics, Architecture & MOHERI Guide',
  description:
    'Understand why Oman’s 30-day unilateral visa-free entry to China excludes formal degree study, apostille Omani documents via the Foreign Ministry (fm.gov.om), verify MOHERI equivalency and OMSB Prometric rules, and compare confirmed English-taught degrees.',
  quickAnswer:
    'Applicants from Oman enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Oman (om.china-embassy.gov.cn/eng/) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Marine Geology & Ocean Engineering, Chemical Engineering, Environmental & New Energy Technology, Smart Logistics, Green Infrastructure, Architecture, Data Science, Finance, Global Business, and Clinical Medicine (MBBS). Three Oman-specific compliance rules are essential before flying: first, China’s unilateral 30-day visa-free policy for Omani ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY—formal study, work, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) and submitted under instructions from the Chinese Embassy in Muscat (om.china-embassy.gov.cn/eng/) with an Admission Notice and JW201/JW202; second, both Oman and mainland China are contracting parties to the 1961 Hague Apostille Convention (Oman since 2012; effective for mainland China since November 7, 2023)—traditional multi-step embassy legalization is replaced by a single-step Hague Apostille issued by the Foreign Ministry of Oman (fm.gov.om); third, Omani graduates returning with a foreign university degree must apply for a Certificate of Equivalency from the Ministry of Higher Education, Research and Innovation (MOHERI, moheri.gov.om), while medical graduates seeking healthcare licensure in Oman must verify WDOMS listing (wdoms.org), complete DataFlow primary-source verification, and pass the specialty Oman Prometric Exam overseen by the Oman Medical Specialty Board (OMSB, omsb.gov.om) and the Ministry of Health (moh.gov.om). Catalog-verified tuition benchmarks include SUFE Finance Bachelor at ¥15,000/semester (confirmed), NPU Naval Architecture & Ocean Engineering Master at ¥33,000/yr (confirmed), Tsinghua Smart Logistics Master at ¥36,000/yr (confirmed), Tsinghua Environmental Science & New Energy PhD at ¥40,000/yr (confirmed), Zhejiang University MBBS at ¥42,800/yr (confirmed), Zhejiang University Data Science iMDS Master at ¥50,000/yr (confirmed), Xiamen Marine Geology PhD and Chemical Engineering PhD at ¥55,000/yr (confirmed), Tsinghua Green Environmental Infrastructure Master at ¥62,000/yr (confirmed), and Wenzhou-Kean Architecture BFA and Global Business BS at ¥68,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'FM Oman Apostille',
    'MOHERI / OMSB',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'Hague member · fm.gov.om',
    'Equivalency & Prometric',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Oman Embassy Track)',
      'Omani Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor om.china-embassy.gov.cn/eng/ notices, submit on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Omani graduates targeting Marine, Chemical, New Energy, Smart Logistics, Data Science, or Green Infrastructure',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Marine, Energy, Logistics & Business',
      'Applicants financing English-medium programs across Beijing, Shenzhen, Hangzhou, Shanghai, Xiamen, Xi’an, and Wenzhou',
      'Catalog benchmarks: ¥15,000/semester confirmed (SUFE Finance BS), ¥33,000/yr confirmed (NPU Naval Arch MS), ¥36,000/yr confirmed (Tsinghua Smart Logistics MS), ¥40,000/yr confirmed (Tsinghua New Energy PhD), ¥50,000/yr confirmed (ZJU iMDS MS), ¥55,000/yr confirmed (XMU Marine Geology & Chem Eng PhD), ¥62,000/yr confirmed (Tsinghua Green Infra MS), ¥68,000/yr confirmed (WKU Arch BFA & Global Biz BS)',
      'Apostille Omani public records directly through the Foreign Ministry of Oman (fm.gov.om)—traditional consular legalization is abolished',
    ],
    [
      '4. MOHERI Equivalency & OMSB Prometric',
      'Omani graduates returning for public/private employment or clinical medical licensure',
      'Official MOHERI, OMSB, DataFlow, and Prometric fees vary—verify directly on moheri.gov.om, omsb.gov.om, and moh.gov.om',
      'Confirm WDOMS listing (wdoms.org) and MOHERI university recognition before enrolling; medical practice requires OMSB Prometric & Ministry of Health licensing',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: China’s unilateral 30-day visa-free policy for Omani ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY. Formal study, work, and journalism are explicitly excluded—degree programs (>180 days) require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Omani passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check current appointment and consular submission rules published on om.china-embassy.gov.cn/eng/.',
    'Submit your physical passport, printed COVA form, Admission Notice, and JW201/JW202 through the consular channel designated by the Chinese Embassy in Muscat for required X1 processing and biometrics.',
    'For Omani diplomas and civil documents requested by Chinese universities, obtain a single-step Hague Apostille from the Foreign Ministry of Oman (fm.gov.om)—both Oman (member since 2012) and mainland China (effective November 7, 2023) participate in the Hague Apostille Convention.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Omani ordinary passport holders can enter China under the 30-day visa-free waiver to start a university degree—formal study is explicitly excluded and requires an X1 visa backed by JW201/JW202.',
    'Do NOT pay agents for legacy Chinese Embassy consular legalization in Muscat—since November 7, 2023, covered Omani public documents use single-step Hague Apostilles via the Foreign Ministry of Oman (fm.gov.om).',
    'Verify BEFORE paying tuition that your target Chinese university and program meet MOHERI equivalency criteria (moheri.gov.om) if you plan to work in Oman or apply for government sponsorship/employment.',
    'Do not assume a Chinese MBBS qualifies automatically for medical practice in Oman—confirm WDOMS listing (wdoms.org), MOHERI recognition, DataFlow primary-source verification, and Oman Prometric Exam requirements via OMSB (omsb.gov.om) and the Ministry of Health (moh.gov.om).',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Sultanate of Oman',
      publisher: 'Chinese Embassy in Muscat',
      url: 'https://om.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Foreign Ministry of Oman — Attestation & Hague Apostille',
      publisher: 'Foreign Ministry of the Sultanate of Oman',
      url: 'https://www.fm.gov.om/',
    },
    {
      title:
        'MOHERI — Ministry of Higher Education, Research and Innovation (Equivalency)',
      publisher: 'Government of Oman',
      url: 'https://www.moheri.gov.om/',
    },
    {
      title: 'OMSB — Oman Medical Specialty Board (Licensing & Prometric)',
      publisher: 'Oman Medical Specialty Board',
      url: 'https://www.omsb.gov.om/',
    },
    {
      title: 'Ministry of Health of the Sultanate of Oman',
      publisher: 'Ministry of Health of Oman',
      url: 'https://www.moh.gov.om/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question:
        'Can Omani citizens use China’s 30-day visa-free policy to start a university degree?',
      answer:
        'No. China extended its unilateral 30-day visa-free policy for Omani ordinary passport holders through December 31, 2028, covering business, tourism, family/friend visits, exchange visits, and transit only. Formal study, work, and journalism are explicitly excluded (om.china-embassy.gov.cn/eng/). Long-term programs (>180 days) require an X1 student visa obtained in advance via COVA and the Chinese Embassy in Muscat.',
    },
    {
      question:
        'How are Omani diplomas and civil records authenticated for use in China?',
      answer:
        'Both Oman (party since 2012) and mainland China (effective November 7, 2023) are members of the 1961 Hague Apostille Convention. Public documents issued in Oman require a single-step Hague Apostille from the Foreign Ministry of Oman (fm.gov.om) rather than traditional multi-step embassy legalization. Confirm translation requirements with your host Chinese university.',
    },
    {
      question: 'How are Chinese university degrees recognized back in Oman?',
      answer:
        'Graduates must obtain a Certificate of Equivalency from the Ministry of Higher Education, Research and Innovation (MOHERI, moheri.gov.om). Confirm university and program eligibility with MOHERI before enrolling, and keep apostilled diplomas, transcripts, and official course syllabi.',
    },
    {
      question:
        'What must Omani students verify before enrolling in a Chinese MBBS program?',
      answer:
        'Confirm WDOMS listing (wdoms.org) and MOHERI recognition prior to enrollment. Healthcare practice in Oman requires primary-source verification (DataFlow), passing the specialty Oman Prometric Exam administered through the Oman Medical Specialty Board (OMSB, omsb.gov.om), and licensing via the Ministry of Health (moh.gov.om).',
    },
    {
      question:
        'Which English-taught Marine, Chemical, Energy, Logistics, Architecture, Data Science, Finance, and MBBS programs have confirmed catalog tuition?',
      answer:
        'Catalog-verified benchmarks include SUFE Finance Bachelor (¥15,000/semester confirmed), NPU Naval Architecture & Ocean Engineering Master (¥33,000/yr confirmed), Tsinghua Smart Logistics Master (¥36,000/yr confirmed), Tsinghua Environmental Science & New Energy PhD (¥40,000/yr confirmed), Zhejiang University MBBS (¥42,800/yr confirmed), Zhejiang University Data Science iMDS Master (¥50,000/yr confirmed), Xiamen Marine Geology PhD and Chemical Engineering PhD (¥55,000/yr confirmed), Tsinghua Green Environmental Infrastructure Master (¥62,000/yr confirmed), and Wenzhou-Kean Architecture BFA and Global Business BS (¥68,000/yr confirmed).',
    },
  ],
  alertTargetLabel:
    'Oman 2027 X1 Visa, FM Apostille, MOHERI Equivalency, OMSB Prometric & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'xiamen-university-doctorate-english-070704-e74ff989',
      universitySlug: 'xiamen-university',
      programName: 'Marine Geology',
      universityName: 'Xiamen University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote:
        '¥55,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-4c5a3382f738',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Naval Architecture and Ocean Engineering',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-doctorate-english-081700-3e7c9707',
      universitySlug: 'xiamen-university',
      programName: 'Chemical Engineering and Technology',
      universityName: 'Xiamen University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote:
        '¥55,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'tsinghua-university-doctoral-program-in-environmental-science-and-new-energy-technology-doctorate',
      universitySlug: 'tsinghua-university',
      programName:
        'Doctoral Program in Environmental Science and New Energy Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote:
        '¥40,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-125604-02-master',
      universitySlug: 'tsinghua-university',
      programName: 'Smart Logistics',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥36,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'tsinghua-university-masters-program-in-green-environmental-infrastructure-master',
      universitySlug: 'tsinghua-university',
      programName: "Master's Program in Green Environmental Infrastructure",
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥62,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'wenzhou-kean-university-architecture-bfa',
      universitySlug: 'wenzhou-kean-university',
      programName: 'Bachelor of Fine Arts in Architecture',
      universityName: 'Wenzhou-Kean University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥68,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-data-science-imds-master',
      universitySlug: 'zhejiang-university',
      programName: 'Data Science (iMDS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote:
        '¥50,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug:
        'shanghai-university-of-finance-and-economics-finance-bachelor',
      universitySlug: 'shanghai-university-of-finance-and-economics',
      programName: 'Finance',
      universityName: 'Shanghai University of Finance and Economics',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥15,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'wenzhou-kean-university-global-business-bs',
      universitySlug: 'wenzhou-kean-university',
      programName: 'Bachelor of Science in Global Business',
      universityName: 'Wenzhou-Kean University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥68,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'zhejiang-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote:
        '¥42,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'xiamen-university',
    'zhejiang-university',
    'northwestern-polytechnical-university',
    'wenzhou-kean-university',
    'shanghai-university-of-finance-and-economics',
    'xian-jiaotong-university',
    'beijing-university-of-posts-and-telecommunications',
    'zhejiang-university-of-technology',
    'harbin-institute-of-technology',
    'shenzhen-university',
  ],
}

export const EURASIA_GULF_AF_COUNTRY_PROFILES: Record<
  EurasiaGulfAfCountrySlug,
  EurasiaGulfAfCountryProfile
> = {
  azerbaijan: AZERBAIJAN_PROFILE,
  belarus: BELARUS_PROFILE,
  uganda: UGANDA_PROFILE,
  oman: OMAN_PROFILE,
}

export const EURASIA_GULF_AF_COUNTRY_TRACKS: readonly EurasiaGulfAfCountryProfile[] =
  EURASIA_GULF_AF_COUNTRY_SLUGS.map(
    (slug) => EURASIA_GULF_AF_COUNTRY_PROFILES[slug],
  )

export const EURASIA_GULF_AF_PREFERRED_UNIVERSITIES: Record<
  EurasiaGulfAfCountrySlug,
  readonly string[]
> = {
  azerbaijan: AZERBAIJAN_PROFILE.preferredUniversitySlugs,
  belarus: BELARUS_PROFILE.preferredUniversitySlugs,
  uganda: UGANDA_PROFILE.preferredUniversitySlugs,
  oman: OMAN_PROFILE.preferredUniversitySlugs,
}

export function getEurasiaGulfAfCountryProfile(
  slug: string,
): EurasiaGulfAfCountryProfile | null {
  return (EURASIA_GULF_AF_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? EURASIA_GULF_AF_COUNTRY_PROFILES[slug as EurasiaGulfAfCountrySlug]
    : null
}
