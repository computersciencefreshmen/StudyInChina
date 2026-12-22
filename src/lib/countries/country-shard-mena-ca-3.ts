/**
 * Country-track shard: Central Asia and MENA source countries
 * (Turkmenistan, Tajikistan, Iraq, Jordan).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts. Kept completely
 * dependency-free (no server-only import) so scripts and integrators can load it
 * directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * MENA_CA_3_COUNTRY_PROFILES and MENA_CA_3_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed or reference) and direct cycle-sensitive questions to official notices.
 */

export const MENA_CA_3_COUNTRY_SLUGS = [
  'turkmenistan',
  'tajikistan',
  'iraq',
  'jordan',
] as const
export type MenaCa3CountrySlug = (typeof MENA_CA_3_COUNTRY_SLUGS)[number]

export interface MenaCa3CountryFaq {
  question: string
  answer: string
}

export interface MenaCa3CountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface MenaCa3VerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface MenaCa3CountryProfile {
  slug: MenaCa3CountrySlug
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
  officialSources: MenaCa3CountryOfficialSource[]
  faqs: MenaCa3CountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly MenaCa3VerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: MenaCa3CountryOfficialSource[] = [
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

const WDOMS_SOURCE: MenaCa3CountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: MenaCa3CountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const TURKMENISTAN_PROFILE: MenaCa3CountryProfile = {
  slug: 'turkmenistan',
  countryName: 'Turkmenistan',
  metaTitle: 'Study in China from Turkmenistan (2027): CSC, Oil & Gas, Engineering & Visa Guide',
  metaDescription:
    'English-language 2027 guide for Turkmen applicants: bilateral CSC Type A via Ministry of Education (bilim.gov.tm) and Chinese Embassy Ashgabat, CSC Type B Petroleum/Chemical/Energy/Rail/CS tracks, CSCA & HSK checks, COVA X1 visa steps, and anti-scam checklist.',
  eyebrow: 'Central Asia Country Track · English Only',
  title: 'Turkmenistan to China: 2027 CSC, Oil & Gas, Engineering & Medical Pathways',
  description:
    'Compare bilateral CSC Type A nominations through the Ministry of Education of Turkmenistan and the Chinese Embassy in Ashgabat, direct CSC Type B university applications in Petroleum, Energy, Rail, and Computing, and COVA X1 visa rules.',
  quickAnswer:
    'Turkmen citizens primarily access Chinese universities through four channels: bilateral CSC Type A government scholarships coordinated by the Ministry of Education of Turkmenistan (bilim.gov.tm) and the Chinese Embassy in Ashgabat (tm.china-embassy.gov.cn) on campuschina.org, direct CSC Type B university nominations on campuschina.org, Silk Road / provincial or university scholarships, and self-funded English-taught degrees in Petroleum, Chemical Engineering, Power Systems, Rail Transit, Civil Engineering, Computer Science, and Clinical Medicine (MBBS) or Mandarin bridge programs. Two essential compliance checks apply before committing: undergraduate bilateral and participating CSC applicants must check China Scholastic Competency Assessment (CSCA) subject rules on csca.cn, and returning graduates must prepare authenticated diplomas and transcripts for recognition under Ministry of Education rules (bilim.gov.tm)—plus Ministry of Health and Medical Industry (saglykhm.gov.tm) and WDOMS (wdoms.org) verification for medical or pharmacy degrees. Catalog-verified tuition benchmarks include Southwest Jiaotong University Elementary Chinese Language Programme at ¥7,000/semester (confirmed), Southwest Petroleum University Petroleum and Natural Gas Engineering Master at ¥20,000/yr (reference), Yangtze University Oil and Gas Well Engineering Master at ¥22,000/yr (reference), China University of Petroleum (East China) Chemical Engineering Master at ¥24,000/yr (reference), China University of Petroleum (Beijing) Petroleum Engineering Bachelor at ¥25,000/yr (reference), Chongqing University Civil Engineering Bachelor at ¥25,000/yr (confirmed), Ningxia Medical University MBBS at ¥29,800/yr (reference), Xinjiang University Computer Science Master at ¥30,000/yr (reference), Beijing Jiaotong University Rail Transit Signal and Control Bachelor at ¥33,800/yr (reference), and Xi’an Jiaotong University Power Engineering and Engineering Thermophysics Master at ¥39,000/yr (confirmed).',
  stats: ['bilim.gov.tm + CSC', 'Oil, Gas & Rail', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Bilateral nomination framework',
    'High-demand STEM sectors',
    'Ashgabat Embassy visa routes',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Ashgabat Bilateral Track)',
      'Turkmen secondary, Bachelor, and Master’s applicants nominated via official Turkmen education and embassy channels',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (verify airfare/travel terms in active call)',
      'Monitor bilim.gov.tm and tm.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Type A Agency Number, and confirm CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Turkmen Bachelor and Master’s graduates targeting Petroleum, Chemical, Power, Rail, or Computer Science',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each university’s 5-digit Agency Number directly on .edu.cn and apply within the active Type B slot limit on campuschina.org',
    ],
    [
      '3. Self-Funded Oil & Gas, Energy, Rail & CS',
      'Applicants financing English-medium engineering, energy, transport, or computing degrees',
      'Catalog benchmarks: ¥20,000/yr ref (SWPU Petroleum MS), ¥22,000/yr ref (Yangtze Oil & Gas MS), ¥24,000/yr ref (UPC Chemical MS), ¥25,000/yr ref (CUP-B Petroleum BS), ¥25,000/yr confirmed (CQU Civil BS), ¥33,800/yr ref (BJTU Rail BS), ¥39,000/yr confirmed (XJTU Power MS)',
      'Confirm HSK exit criteria on .edu.cn and verify diploma recognition/nostrification requirements on bilim.gov.tm before departure',
    ],
    [
      '4. English MBBS & Mandarin Language Bridge',
      'Applicants entering Clinical Medicine (MBBS) or completing a Mandarin year prior to Chinese-taught majors',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Elementary Chinese Language), ¥29,800/yr ref (NXMU MBBS)',
      'Verify WDOMS listing (wdoms.org) and Ministry of Health and Medical Industry rules (saglykhm.gov.tm) before paying medical tuition deposits',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your passport number, Latin-script spelling, and birth date match verbatim.',
    'Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/) and review current consular notices, office hours, and document lists published by the Chinese Embassy in Ashgabat (tm.china-embassy.gov.cn).',
    'Prepare your valid Turkmen passport, printed COVA form and confirmation page, compliant photograph, original Admission Notice, JW201/JW202, and Foreigner Physical Examination Form with blood test results.',
    'Submit in person at the Consular Section of the Chinese Embassy in Ashgabat (45 Archabil Street) so required biometric fingerprints can be collected for long-term X1 (>180 days) study visas, paying only published consular fees.',
    'Within 30 days of entering China on an X1 visa, register your local residence and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Check bilateral CSC Type A calls, priority majors, CSCA testing rules, and active deadlines ONLY on bilim.gov.tm, tm.china-embassy.gov.cn, and campuschina.org—reject intermediaries selling guaranteed quota seats.',
    'Confirm foreign degree recognition and document legalization/apostille requirements with the Ministry of Education of Turkmenistan (bilim.gov.tm) prior to departure.',
    'For Clinical Medicine (MBBS) or Pharmacy, verify WDOMS listing (wdoms.org) and Ministry of Health and Medical Industry recognition rules (saglykhm.gov.tm) before paying deposits.',
    'Transfer application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal cards or unofficial transfer brokers.',
    'Verify undergraduate CSCA exam requirements and test dates directly on csca.cn.',
    'Maintain personal control over your campuschina.org login, .edu.cn application portal credentials, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Turkmenistan',
      publisher: 'Chinese Embassy in Ashgabat',
      url: 'https://tm.china-embassy.gov.cn/',
    },
    {
      title: 'Ministry of Education of Turkmenistan',
      publisher: 'Government of Turkmenistan',
      url: 'https://bilim.gov.tm/',
    },
    {
      title: 'Ministry of Health and Medical Industry of Turkmenistan',
      publisher: 'Government of Turkmenistan',
      url: 'https://www.saglykhm.gov.tm/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Turkmen citizens apply for the bilateral Chinese Government Scholarship (CSC Type A)?',
      answer:
        'Bilateral nominations for Turkmenistan are coordinated through the Ministry of Education of Turkmenistan (bilim.gov.tm) and the Chinese Embassy in Ashgabat (tm.china-embassy.gov.cn), paired with online registration on campuschina.org. Always consult the current cycle notice for age limits, HSK rules, and any CSCA testing requirements.',
    },
    {
      question: 'Do Turkmen undergraduate applicants need to take the CSCA assessment?',
      answer:
        'Bilateral CSC Type A and participating undergraduate admissions increasingly require the China Scholastic Competency Assessment (CSCA). Check active subject rules and test schedules directly on csca.cn and in the Ashgabat embassy scholarship notice.',
    },
    {
      question: 'Which Chinese universities offer catalog-verified Oil & Gas, Energy, and Rail programs in English?',
      answer:
        'Catalog-verified benchmarks include China University of Petroleum (Beijing) Petroleum Engineering Bachelor (¥25,000/yr reference), China University of Petroleum (East China) Chemical Engineering Master (¥24,000/yr reference), Southwest Petroleum University Petroleum and Natural Gas Engineering Master (¥20,000/yr reference), Yangtze University Oil and Gas Well Engineering Master (¥22,000/yr reference), Xi’an Jiaotong University Power Engineering Master (¥39,000/yr confirmed), and Beijing Jiaotong University Rail Transit Signal and Control Bachelor (¥33,800/yr reference).',
    },
    {
      question: 'What recognition checks apply if a Turkmen student studies Medicine or Engineering in China?',
      answer:
        'Returning graduates must follow diploma recognition and legalization rules set by the Ministry of Education of Turkmenistan (bilim.gov.tm). Medical and pharmacy applicants should additionally verify WDOMS listing (wdoms.org) and Ministry of Health and Medical Industry requirements (saglykhm.gov.tm) before enrolling.',
    },
    {
      question: 'Where do Turkmen students apply for an X1 or X2 Chinese student visa?',
      answer:
        'Complete the online COVA form at consular.mfa.gov.cn/VISA/, then submit your passport, printed confirmation, Admission Notice, JW201/JW202, and medical form at the Consular Section of the Chinese Embassy in Ashgabat (tm.china-embassy.gov.cn). X1 visas (>180 days) require biometric fingerprint collection.',
    },
  ],
  alertTargetLabel: 'Turkmenistan 2027 CSC, Oil & Gas, CSCA & Ashgabat Visa Updates',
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
      programSlug: 'xjtu-power-engineering-and-engineering-thermophysics-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Power Engineering and Engineering Thermophysics',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-mew-ne-bjtu-rail-transit-signal-bachelor-en-bachelor',
      universitySlug: 'beijing-jiaotong-university',
      programName: 'Rail Transit Signal and Control',
      universityName: 'Beijing Jiaotong University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥33,800/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'gap-wave5-west-xju-computer-science-master-english-master',
      universitySlug: 'xinjiang-university',
      programName: 'Computer Science and Technology (English-taught Master)',
      universityName: 'Xinjiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
    'china-university-of-petroleum-beijing',
    'china-university-of-petroleum-east-china',
    'southwest-petroleum-university',
    'yangtze-university',
    'xian-jiaotong-university',
    'beijing-jiaotong-university',
    'chongqing-university',
    'xinjiang-university',
    'ningxia-medical-university',
    'southwest-jiaotong-university',
    'lanzhou-university',
  ],
}

const TAJIKISTAN_PROFILE: MenaCa3CountryProfile = {
  slug: 'tajikistan',
  countryName: 'Tajikistan',
  metaTitle: 'Study in China from Tajikistan (2027): CSC, Hydropower, STEM & Nostrification Guide',
  metaDescription:
    'English-language 2027 guide for Tajik applicants: bilateral CSC Type A via Ministry of Education and Science (maorif.tj) and Chinese Embassy Dushanbe, CSC Type B Hydraulic/Electrical/Civil/CS/MBBS tracks, CSCA & nostrification rules, and COVA X1 visa steps.',
  eyebrow: 'Central Asia Country Track · English Only',
  title: 'Tajikistan to China: 2027 CSC, Hydropower, Engineering & Nostrification Guide',
  description:
    'Navigate Tajik Ministry of Education and Science bilateral CSC Type A nominations, direct CSC Type B tracks in Hydraulic, Electrical, Mechanical, and Computing fields, Mandarin bridges, and diploma nostrification.',
  quickAnswer:
    'Tajik applicants enter Chinese universities primarily through four routes: bilateral CSC Type A government scholarships coordinated via the Ministry of Education and Science of the Republic of Tajikistan (maorif.tj) and the Chinese Embassy in Dushanbe (tj.china-embassy.gov.cn), direct CSC Type B university nominations on campuschina.org, Silk Road / Northwest and coastal provincial scholarships, and self-funded English-taught degrees or Mandarin preparation years. Two domestic compliance steps are essential: check China Scholastic Competency Assessment (CSCA) rules on csca.cn for undergraduate CSC and participating university tracks, and prepare apostilled/legalized academic records and certified translations for diploma nostrification via maorif.tj—plus Ministry of Health and Social Protection (moh.tj) and WDOMS (wdoms.org) verification if pursuing MBBS or Pharmacy. Catalog-verified tuition benchmarks include Southwest Jiaotong University Elementary Chinese Language Programme at ¥7,000/semester (confirmed), Ningxia Medical University Chinese Language Training at ¥10,000/yr (reference), CUMT Electrical Engineering Master at ¥16,200/yr (reference), HDU Computer Science Bachelor at ¥20,000/yr (confirmed), NCEPU New Energy Science Bachelor at ¥22,000/yr (reference), Jiangsu University Applied Economics Master at ¥22,000/yr (confirmed), Chongqing University Civil Engineering Bachelor at ¥25,000/yr (confirmed), Ningxia Medical University MBBS at ¥29,800/yr (reference), Tianjin University Hydraulic Engineering Master at ¥30,000/yr (reference), Xinjiang University Pharmacy Master at ¥30,000/yr (reference), NPU Mechanical Engineering Master at ¥33,000/yr (confirmed), and Xi’an Jiaotong University Electrical Engineering Master at ¥39,000/yr (confirmed).',
  stats: ['maorif.tj + CSC', 'Hydro, Power & CS', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Tajik bilateral ministry',
    'High-priority engineering fields',
    'Dushanbe Embassy visa routes',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Dushanbe Bilateral Track)',
      'Tajik high-school, Bachelor, and Master’s applicants nominated via maorif.tj and the Dushanbe Embassy',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check travel terms on active notice)',
      'Follow maorif.tj and tj.china-embassy.gov.cn announcements, apply on campuschina.org with the cycle Type A Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Tajik Bachelor and Master’s graduates applying directly to Chinese host universities in STEM, Energy, or Trade',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm each host university’s 5-digit Agency Number on .edu.cn and apply within the active Type B slot limit on campuschina.org',
    ],
    [
      '3. Self-Funded Hydro, Power, Civil, CS & Trade',
      'Applicants targeting Hydraulic, Electrical, Renewable Energy, Mechanical, Civil, CS, or Economics in English',
      'Catalog benchmarks: ¥16,200/yr ref (CUMT EE MS), ¥20,000/yr confirmed (HDU CS BS), ¥22,000/yr ref (NCEPU New Energy BS), ¥22,000/yr confirmed (JSU Applied Econ MS), ¥25,000/yr confirmed (CQU Civil BS), ¥30,000/yr ref (TJU Hydraulic MS), ¥39,000/yr confirmed (XJTU EE MS)',
      'Verify HSK graduation requirements on .edu.cn and document legalization rules for maorif.tj nostrification before departure',
    ],
    [
      '4. English MBBS, Pharmacy & Mandarin Bridge',
      'Tajik medical/pharmacy applicants or students starting with a Mandarin language year',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Chinese Language), ¥10,000/yr ref (NXMU Chinese Training), ¥29,800/yr ref (NXMU MBBS), ¥30,000/yr ref (XJU Pharmacy MS)',
      'Verify WDOMS listing (wdoms.org) and Ministry of Health and Social Protection recognition rules (moh.tj) before paying deposits',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and check that your Tajik passport number, Latin-script spelling, and birth date match character-for-character.',
    'Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/) and review current submission hours, appointment procedures, and checklists on the Chinese Embassy in Dushanbe site (tj.china-embassy.gov.cn).',
    'Assemble your valid Tajik passport, printed COVA form and confirmation page, compliant photograph, original Admission Notice, JW201/JW202, Foreigner Physical Examination Form, and any required academic or police clearance records.',
    'Submit to the Consular Office of the Chinese Embassy in Dushanbe (143 Rudaki Avenue), complete required biometrics, and pay only published consular fees for an X1 (>180 days) or X2 (<=180 days) visa.',
    'Within 30 days of arriving in China on an X1 visa, register your local address and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Verify bilateral CSC Type A calls, MOFCOM announcements, CSCA rules, and active deadlines ONLY on maorif.tj, tj.china-embassy.gov.cn, and campuschina.org—reject agents selling guaranteed scholarship placement.',
    'Confirm diploma nostrification and document authentication rules with the Ministry of Education and Science of Tajikistan (maorif.tj) before departing.',
    'If studying Clinical Medicine (MBBS) or Pharmacy, verify WDOMS listing (wdoms.org) and check Ministry of Health and Social Protection licensing requirements (moh.tj) before paying deposits.',
    'Wire application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or cross-border brokers.',
    'Check undergraduate CSCA exam subjects and schedules directly on csca.cn.',
    'Keep personal control over your campuschina.org login, .edu.cn portal credentials, registered email, and original JW201/JW202 documents.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Tajikistan',
      publisher: 'Chinese Embassy in Dushanbe',
      url: 'https://tj.china-embassy.gov.cn/',
    },
    {
      title: 'Ministry of Education and Science of the Republic of Tajikistan',
      publisher: 'Government of Tajikistan',
      url: 'https://maorif.tj/',
    },
    {
      title: 'Ministry of Health and Social Protection of the Population of Tajikistan',
      publisher: 'Government of Tajikistan',
      url: 'https://moh.tj/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Tajik students apply for the bilateral Chinese Government Scholarship (CSC Type A)?',
      answer:
        'Bilateral nominations for Tajikistan are announced by the Ministry of Education and Science (maorif.tj) and the Chinese Embassy in Dushanbe (tj.china-embassy.gov.cn), alongside online registration on campuschina.org. Always check each annual notice for eligible degree levels, age limits, and required translations.',
    },
    {
      question: 'Do Tajik undergraduate applicants need to sit the CSCA exam?',
      answer:
        'Under bilateral CSC Type A and participating undergraduate admissions, bachelor applicants are commonly required to take the China Scholastic Competency Assessment (CSCA). Verify active exam subjects, dates, and exemptions directly on csca.cn and the official Ministry/Embassy call.',
    },
    {
      question: 'How are Chinese degrees and medical diplomas recognized in Tajikistan?',
      answer:
        'Academic diploma nostrification is handled through the Ministry of Education and Science of Tajikistan (maorif.tj), which requires properly authenticated/apostilled diplomas and certified translations. Graduates in Medicine or Pharmacy must also verify WDOMS listing (wdoms.org) and follow Ministry of Health and Social Protection (moh.tj) attestation rules.',
    },
    {
      question: 'Which English-taught Hydropower, Energy, Engineering, and Economics programs have verified catalog tuition?',
      answer:
        'Catalog-verified benchmarks include CUMT Electrical Engineering Master (¥16,200/yr reference), HDU Computer Science Bachelor (¥20,000/yr confirmed), NCEPU New Energy Science Bachelor (¥22,000/yr reference), Jiangsu University Applied Economics Master (¥22,000/yr confirmed), Chongqing University Civil Engineering Bachelor (¥25,000/yr confirmed), Tianjin University Hydraulic Engineering Master (¥30,000/yr reference), NPU Mechanical Engineering Master (¥33,000/yr confirmed), and Xi’an Jiaotong University Electrical Engineering Master (¥39,000/yr confirmed).',
    },
    {
      question: 'Where do Tajik citizens submit Chinese X1 or X2 student visa applications?',
      answer:
        'After completing the online COVA application at consular.mfa.gov.cn/VISA/, submit your passport, printed COVA confirmation, original Admission Notice, and JW201/JW202 form to the Consular Office of the Chinese Embassy in Dushanbe (tj.china-embassy.gov.cn). Programs over 180 days require an X1 visa.',
    },
  ],
  alertTargetLabel: 'Tajikistan 2027 CSC, Hydro/Power STEM, CSCA & Nostrification Updates',
  verifiedPrograms: [
    {
      programSlug: 'tju-master-98bf029bfa32',
      universitySlug: 'tianjin-university',
      programName: 'Hydraulic Engineering',
      universityName: 'Tianjin University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (reference in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'gap-mve-ecs-cumt-electrical-engineering-master-master',
      universitySlug: 'china-university-of-mining-and-technology',
      programName: 'Electrical Engineering',
      universityName: 'China University of Mining and Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥16,200/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'gap-prog-hdu-computer-science-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Computer Science and Technology',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'jiangsu-university-applied-economics-master',
      universitySlug: 'jiangsu-university',
      programName: 'Applied Economics',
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
      programSlug: 'gap-prog-mew-nnw-nxmu-chinese-language-training-language',
      universitySlug: 'ningxia-medical-university',
      programName: 'Chinese Language Training',
      universityName: 'Ningxia Medical University',
      degreeLevel: 'language',
      teachingLanguage: 'English',
      tuitionNote: '¥10,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tianjin-university',
    'north-china-electric-power-university',
    'china-university-of-mining-and-technology',
    'xian-jiaotong-university',
    'northwestern-polytechnical-university',
    'chongqing-university',
    'hangzhou-dianzi-university',
    'xinjiang-university',
    'jiangsu-university',
    'ningxia-medical-university',
    'hohai-university',
  ],
}

const IRAQ_PROFILE: MenaCa3CountryProfile = {
  slug: 'iraq',
  countryName: 'Iraq',
  metaTitle: 'Study in China from Iraq (2027): MoHESR CSC, Petroleum, MBBS & Visa Guide',
  metaDescription:
    'English-language 2027 guide for Iraqi applicants: bilateral CSC Type A via MoHESR (scrd-gate.gov.iq) / MHE-KRG and Chinese missions in Baghdad & Erbil, CSC Type B Petroleum/Civil/CS/MBBS tracks, degree equivalence, COVA X1 visa steps, and anti-scam checklist.',
  eyebrow: 'MENA Country Track · English Only',
  title: 'Iraq to China: 2027 MoHESR CSC, Petroleum, Engineering & Equivalence Guide',
  description:
    'Compare MoHESR/SCRD and MHE-KRG scholarship tracks, direct CSC Type B Master’s and PhD admissions in Petroleum, Civil, Renewable Energy, and CS, degree equivalency rules, and Baghdad/Erbil X1 visa filing.',
  quickAnswer:
    'Iraqi applicants pursue Chinese degrees mainly through four channels: bilateral CSC Type A or Iraqi government-endorsed tracks coordinated by Iraq’s Ministry of Higher Education and Scientific Research (MoHESR, mohesr.gov.iq) via the Directorate of Scholarships and Cultural Relations portal (scrd-gate.gov.iq)—or MHE-KRG (mhe-krg.org) in the Kurdistan Region—alongside the Chinese Embassy in Baghdad (iq.china-embassy.gov.cn) and Consulate-General in Erbil (erbil.china-consulate.gov.cn); direct CSC Type B university nominations on campuschina.org; provincial/university scholarships; and self-funded English-taught degrees in Petroleum, Civil Engineering, Renewable Energy, Computer Science, Dentistry, and Medicine. Two mandatory Iraqi regulatory checks apply before paying deposits: confirm in advance that your Chinese university and program format qualify for foreign degree equivalency through MoHESR/SCRD (scrd-gate.gov.iq / mohesr.gov.iq) or MHE-KRG (including residency and study-file rules), and for Medicine, Dentistry, or Pharmacy, verify WDOMS listing (wdoms.org) plus Iraqi Ministry of Health (moh.gov.iq) and medical syndicate licensing requirements. Catalog-verified tuition benchmarks include SWPU Petroleum and Natural Gas Engineering Master at ¥20,000/yr (reference), Shandong Jianzhu University Civil Engineering Bachelor at ¥20,000/yr (confirmed), Yangtze University Oil and Gas Well Engineering Master at ¥22,000/yr (reference), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), CUP-Beijing Petroleum Engineering Bachelor at ¥25,000/yr (reference), Nantong University Dentistry and Surgery Bachelor at ¥26,000/yr (reference), Nanjing Medical University MBBS at ¥30,000/yr (confirmed), Tsinghua SIGS Sustainable and Renewable Energy Technology Master at ¥33,000/yr (confirmed), HIT Civil Engineering Master at ¥34,000/yr (confirmed), and Shenzhen University Civil Engineering Doctorate at ¥40,000/yr (confirmed).',
  stats: ['MoHESR + SCRD', 'Petroleum & Civil', 'Baghdad / Erbil', '$0 Portal Fee'],
  statLabels: [
    'Equivalency & scholarship body',
    'Core engineering & health tracks',
    'Chinese visa missions in Iraq',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (MoHESR / MHE-KRG Bilateral)',
      'Iraqi citizens nominated through MoHESR SCRD (scrd-gate.gov.iq), MHE-KRG (mhe-krg.org), and Chinese missions',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check Iraqi agency top-up or airfare rules)',
      'Apply on both scrd-gate.gov.iq (or mhe-krg.org) and campuschina.org per the active call from iq.china-embassy.gov.cn or erbil.china-consulate.gov.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Iraqi Bachelor and Master’s graduates applying directly to Chinese universities for Master’s or PhD research',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm the host university’s 5-digit Agency Number on .edu.cn and verify whether MoHESR/MHE-KRG requires opening an outbound student file prior to travel',
    ],
    [
      '3. Self-Funded Petroleum, Civil, Energy & CS',
      'Iraqi high-school, engineering, and IT graduates funding English-medium study in China',
      'Catalog benchmarks: ¥20,000/yr ref (SWPU Petroleum MS), ¥20,000/yr confirmed (SDJZU Civil BS), ¥22,000/yr ref (Yangtze Oil & Gas MS), ¥24,600/yr confirmed (BUPT CS BS), ¥25,000/yr ref (CUP-B Petroleum BS), ¥33,000/yr confirmed (Tsinghua SIGS Energy MS), ¥34,000/yr confirmed (HIT Civil MS)',
      'Verify MoHESR/MHE-KRG institutional recognition, physical residency duration rules, and CSCA testing on csca.cn before paying tuition',
    ],
    [
      '4. English MBBS, Dentistry & Pharmacy',
      'Iraqi science applicants evaluating Chinese clinical medicine, dental, or pharmacy degrees',
      'Catalog benchmarks: ¥26,000/yr ref (Nantong Dentistry BS), ¥30,000/yr confirmed (NJMU MBBS)',
      'Confirm WDOMS listing (wdoms.org), MoHESR degree equivalency eligibility, and Ministry of Health (moh.gov.iq) licensing rules prior to enrollment',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your Iraqi passport spelling, number, and birth date match verbatim.',
    'Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/), selecting the mission serving your residence: Baghdad (iq.china-embassy.gov.cn) for Federal Iraq or Erbil (erbil.china-consulate.gov.cn) for the Kurdistan Region.',
    'Prepare your valid Iraqi passport (6+ months validity), printed and signed COVA form and confirmation page, compliant photograph, original Admission Notice, JW201/JW202, Foreigner Physical Examination Record (required for X1 >180 days), and scholarship certificate or financial support proof.',
    'Submit your file to the Consular Section in Baghdad or Consulate-General in Erbil as instructed, complete biometrics if requested, and pay only official consular fees for an X1 (>180 days) or X2 (<=180 days) visa.',
    'Within 30 days of entering China on an X1 visa, register your address and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Verify bilateral CSC Type A calls, Iraqi outbound scholarship seats, and official deadlines ONLY on mohesr.gov.iq, scrd-gate.gov.iq, mhe-krg.org, iq.china-embassy.gov.cn, erbil.china-consulate.gov.cn, and campuschina.org.',
    'Confirm BEFORE enrolling that your target Chinese university and degree program meet MoHESR/SCRD (scrd-gate.gov.iq) or MHE-KRG (mhe-krg.org) recognition and outbound student-file rules so your diploma receives equivalence later.',
    'For Medicine, Dentistry, or Pharmacy, confirm WDOMS listing (wdoms.org) and check Iraqi Ministry of Health (moh.gov.iq) and syndicate registration conditions before paying deposits.',
    'Transfer tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to local middlemen or personal remittance accounts.',
    'Verify undergraduate CSCA exam rules directly on csca.cn and confirm any document legalization requirements via MoFA Iraq and the Chinese Embassy/Consulate.',
    'Keep personal control over your scrd-gate.gov.iq account, campuschina.org login, .edu.cn portal password, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Iraq',
      publisher: 'Chinese Embassy in Baghdad',
      url: 'https://iq.china-embassy.gov.cn/',
    },
    {
      title: 'Consulate-General of the People’s Republic of China in Erbil',
      publisher: 'Chinese Consulate-General in Erbil',
      url: 'https://erbil.china-consulate.gov.cn/',
    },
    {
      title: 'Ministry of Higher Education and Scientific Research of Iraq (MoHESR)',
      publisher: 'Government of Iraq',
      url: 'https://mohesr.gov.iq/',
    },
    {
      title: 'Directorate of Scholarships and Cultural Relations Portal (SCRD)',
      publisher: 'MoHESR Iraq',
      url: 'https://scrd-gate.gov.iq/',
    },
    {
      title: 'Ministry of Higher Education and Scientific Research — KRG',
      publisher: 'Kurdistan Regional Government',
      url: 'https://www.mhe-krg.org/',
    },
    {
      title: 'Ministry of Health of Iraq',
      publisher: 'Government of Iraq',
      url: 'https://moh.gov.iq/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Iraqi students apply for bilateral or government-coordinated scholarships to China?',
      answer:
        'Coordination runs through Iraq’s Ministry of Higher Education and Scientific Research (mohesr.gov.iq) and its SCRD portal (scrd-gate.gov.iq)—or MHE-KRG (mhe-krg.org) in the Kurdistan Region—alongside the Chinese Embassy in Baghdad (iq.china-embassy.gov.cn), the Consulate-General in Erbil (erbil.china-consulate.gov.cn), and campuschina.org. Check each active call for degree-level eligibility and document authentication steps.',
    },
    {
      question: 'What must Iraqi self-funded students check with MoHESR before enrolling in China?',
      answer:
        'Before paying any university deposit, verify on mohesr.gov.iq and scrd-gate.gov.iq (or mhe-krg.org) that the Chinese university is recognized for degree equivalency (muadala) and whether you must open an outbound student file before departure and meet minimum in-country residency rules.',
    },
    {
      question: 'Where do Iraqi applicants apply for a Chinese X1 or X2 student visa?',
      answer:
        'All applicants first complete the COVA online form at consular.mfa.gov.cn/VISA/. Depending on residence jurisdiction, physical documents (Admission Notice, JW201/JW202, passport, medical exam, and financial/scholarship proof) are submitted through the Chinese Embassy in Baghdad (iq.china-embassy.gov.cn) or the Chinese Consulate-General in Erbil (erbil.china-consulate.gov.cn).',
    },
    {
      question: 'Which Petroleum, Civil Engineering, Computing, and Medical programs have verified catalog tuition?',
      answer:
        'Catalog-verified benchmarks include SWPU Petroleum and Natural Gas Engineering Master (¥20,000/yr reference), Shandong Jianzhu University Civil Engineering Bachelor (¥20,000/yr confirmed), Yangtze University Oil and Gas Well Engineering Master (¥22,000/yr reference), BUPT Computer Science Bachelor (¥24,600/yr confirmed), CUP-Beijing Petroleum Engineering Bachelor (¥25,000/yr reference), Nantong University Dentistry Bachelor (¥26,000/yr reference), Nanjing Medical University MBBS (¥30,000/yr confirmed), Tsinghua SIGS Sustainable & Renewable Energy Master (¥33,000/yr confirmed), HIT Civil Engineering Master (¥34,000/yr confirmed), and Shenzhen University Civil Engineering PhD (¥40,000/yr confirmed).',
    },
    {
      question: 'What additional verification is required for Iraqi MBBS or Dentistry applicants?',
      answer:
        'Confirm that the Chinese medical or dental school is listed in WDOMS (wdoms.org), qualifies for MoHESR degree equivalency (scrd-gate.gov.iq), and meets Iraqi Ministry of Health (moh.gov.iq) and medical/dental syndicate licensing standards prior to enrollment.',
    },
  ],
  alertTargetLabel: 'Iraq 2027 MoHESR/SCRD, Petroleum, Medical & Visa Updates',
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
      programSlug: 'gap-local-strong-sdjzu-b-civil-engineering-en-bachelor',
      universitySlug: 'shandong-jianzhu-university',
      programName: 'Civil Engineering',
      universityName: 'Shandong Jianzhu University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'shenzhen-university-civil-engineering-doctorate',
      universitySlug: 'shenzhen-university',
      programName: 'Civil Engineering',
      universityName: 'Shenzhen University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'bupt-computer-science-and-technology-bachelor-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Computer Science and Technology',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥24,600/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'nanjing-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'nanjing-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and MoHESR/WDOMS)',
    },
    {
      programSlug: 'gap-mve-ecs-ntu-stomatology-bachelor-bachelor',
      universitySlug: 'nantong-university',
      programName: 'Dentistry and Surgery',
      universityName: 'Nantong University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥26,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn and MoHESR)',
    },
  ],
  preferredUniversitySlugs: [
    'china-university-of-petroleum-beijing',
    'southwest-petroleum-university',
    'yangtze-university',
    'shandong-jianzhu-university',
    'harbin-institute-of-technology',
    'shenzhen-university',
    'tsinghua-university',
    'beijing-university-of-posts-and-telecommunications',
    'nanjing-medical-university',
    'nantong-university',
    'china-university-of-geosciences-wuhan',
  ],
}

const JORDAN_PROFILE: MenaCa3CountryProfile = {
  slug: 'jordan',
  countryName: 'Jordan',
  metaTitle: 'Study in China from Jordan (2027): MOHE CSC, MBBS/JMC, Tech & Visa Guide',
  metaDescription:
    'English-language 2027 guide for Jordanian applicants: bilateral CSC Type A via MOHE Jordan (mohe.gov.jo) and Chinese Embassy Amman, CSC Type B STEM/AI/Finance/MBBS tracks, MOHE degree equivalency & Jordan Medical Council (jmc.gov.jo) rules, COVA X1 visa steps, and anti-scam checklist.',
  eyebrow: 'MENA Country Track · English Only',
  title: 'Jordan to China: 2027 MOHE CSC, Medicine, Engineering & AI Guide',
  description:
    'Compare MOHE Jordan bilateral CSC Type A calls, direct CSC Type B postgraduate admissions in Data Science, AI, Telecom, and Engineering, MOHE recognition and Jordan Medical Council licensing rules, and Amman Embassy X1 visa steps.',
  quickAnswer:
    'Jordanian applicants access Chinese universities primarily through four pathways: bilateral CSC Type A scholarships coordinated via Jordan’s Ministry of Higher Education and Scientific Research (MOHE, mohe.gov.jo) and the Chinese Embassy in Amman (jo.china-embassy.gov.cn), direct CSC Type B university nominations on campuschina.org (alongside specialized postgraduate tracks such as Youth of Excellence), provincial or university scholarships, and self-funded English-taught degrees in Medicine (MBBS), Pharmacy, Computer Science/AI, Data Science, Mechanical Engineering, and Finance. Two mandatory Jordanian checks apply before enrolling: verify on mohe.gov.jo that your host university and degree structure meet Jordan’s foreign-university recognition and equivalency standards (including minimum physical residency), and for Medicine or Dentistry, confirm WDOMS listing (wdoms.org) as well as Jordan Medical Council (jmc.gov.jo) and Jordan Medical Association (jma.org.jo) examination, internship, and licensing rules. Catalog-verified tuition benchmarks include Tianjin University Pharmacy Bachelor at ¥20,000/yr (reference), HDU Artificial Intelligence Bachelor at ¥20,000/yr (confirmed), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), SUFE Finance Bachelor at ¥15,000/semester (confirmed), BIT Mechanical Engineering Bachelor at ¥30,000/yr (confirmed), Southeast University MBBS at ¥32,800/yr (confirmed), Tsinghua SIGS Data Science and Information Technology Master at ¥33,000/yr (confirmed), Xiamen University Clinical Medicine (MBBS) at ¥38,000/yr (confirmed), Guangzhou Medical University MBBS at ¥40,000/yr (confirmed), and Zhejiang University Data Science (iMDS) Master at ¥50,000/yr (confirmed).',
  stats: ['MOHE + JMC', 'MBBS, AI & Fin', 'Amman Embassy', '$0 Portal Fee'],
  statLabels: [
    'Equivalency & medical councils',
    'High-demand degree sectors',
    'Direct COVA + Embassy filing',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (MOHE Jordan / Amman Track)',
      'Jordanian Tawjihi, Bachelor, and Master’s graduates applying via MOHE Jordan and the Chinese Embassy in Amman',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check active cycle airfare/stipend terms)',
      'Verify active calls on mohe.gov.jo and jo.china-embassy.gov.cn, apply on campuschina.org, and check CSCA rules on csca.cn for undergraduates',
    ],
    [
      '2. CSC Type B & Specialized Postgraduate Tracks',
      'Jordanian graduates applying directly to host universities or specialized tracks (AI, Data Science, Engineering)',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm each host university’s 5-digit Agency Number on .edu.cn and apply within the active Type B slot limit in campuschina.org',
    ],
    [
      '3. Self-Funded AI, Data Science, Engineering & Finance',
      'Tawjihi or university graduates choosing English-taught tech, mechanical, or finance programs',
      'Catalog benchmarks: ¥20,000/yr confirmed (HDU AI BS), ¥24,600/yr confirmed (BUPT CS BS), ¥15,000/semester confirmed (SUFE Finance BS), ¥30,000/yr confirmed (BIT Mech BS), ¥33,000/yr confirmed (Tsinghua SIGS Data Sci MS), ¥50,000/yr confirmed (ZJU iMDS MS)',
      'Verify MOHE Jordan recognition of the Chinese institution on mohe.gov.jo and confirm HSK exit rules directly on .edu.cn',
    ],
    [
      '4. English-Taught MBBS & Pharmacy',
      'Jordanian science-stream Tawjihi applicants evaluating Chinese medical or pharmacy degrees',
      'Catalog benchmarks: ¥20,000/yr ref (TJU Pharmacy BS), ¥32,800/yr confirmed (SEU MBBS), ¥38,000/yr confirmed (XMU MBBS), ¥40,000/yr confirmed (GMU MBBS)',
      'Confirm MOHE university recognition, WDOMS listing (wdoms.org), and Jordan Medical Council (jmc.gov.jo) / JMA (jma.org.jo) licensing criteria before paying deposits',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your Jordanian passport name, nationality, and birth date match character-for-character.',
    'Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/) and wait for preliminary online review approval before traveling to the embassy.',
    'Unlike countries using a third-party CVASC, routine visa applications in Jordan are submitted directly to the Consular Section of the Chinese Embassy in Amman (9 Jakarta Street, Rabyah; jo.china-embassy.gov.cn). Bring your valid passport (6+ months validity), printed and signed COVA confirmation and form, compliant photograph, original Admission Notice, JW201/JW202, and supporting medical/financial records.',
    'Complete on-site biometric fingerprint collection (unless exempt under active consular rules) and pay only published official consular fees to receive an X1 (>180 days) or X2 (<=180 days) visa.',
    'Within 30 days of entering China on an X1 visa, register your local accommodation and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Verify bilateral CSC Type A and Youth of Excellence scholarship calls ONLY on mohe.gov.jo, jo.china-embassy.gov.cn, and campuschina.org—reject agents claiming guaranteed seats.',
    'Check BEFORE enrolling that your target Chinese university is approved on mohe.gov.jo for Jordanian foreign degree equivalency (muadala) and meets residency-duration rules.',
    'If studying Clinical Medicine (MBBS), verify WDOMS listing (wdoms.org) and confirm Jordan Medical Council (jmc.gov.jo) and Jordan Medical Association (jma.org.jo) exam, internship, and licensing requirements prior to paying deposits.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to middlemen or personal accounts.',
    'Submit student visa files directly through COVA and the Chinese Embassy in Amman (jo.china-embassy.gov.cn)—ignore any broker charging for fake CVASC appointments in Jordan.',
    'Keep personal ownership of your campuschina.org login, .edu.cn portal password, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Jordan',
      publisher: 'Chinese Embassy in Amman',
      url: 'https://jo.china-embassy.gov.cn/',
    },
    {
      title: 'Ministry of Higher Education and Scientific Research of Jordan (MOHE)',
      publisher: 'Government of Jordan',
      url: 'https://www.mohe.gov.jo/',
    },
    {
      title: 'Jordan Medical Council (JMC)',
      publisher: 'Jordan Medical Council',
      url: 'https://jmc.gov.jo/',
    },
    {
      title: 'Jordan Medical Association (JMA)',
      publisher: 'Jordan Medical Association',
      url: 'https://www.jma.org.jo/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Jordanian students apply for the Chinese Government Scholarship via MOHE and the Amman Embassy?',
      answer:
        'Bilateral and diplomatic calls for Jordanian citizens are posted by the Ministry of Higher Education and Scientific Research (mohe.gov.jo) and the Chinese Embassy in Amman (jo.china-embassy.gov.cn), paired with online submission on campuschina.org. Always check each annual notice for degree eligibility, Tawjihi/GPA thresholds, and deadlines.',
    },
    {
      question: 'What must Jordanian MBBS students verify with MOHE and the Jordan Medical Council before enrolling in China?',
      answer:
        'First verify on mohe.gov.jo that the Chinese university is recognized by Jordan for foreign degree equivalency. Next confirm WDOMS listing (wdoms.org) and check Jordan Medical Council (jmc.gov.jo) and Jordan Medical Association (jma.org.jo) requirements covering internship, board/licensing exams, and English-medium clinical training.',
    },
    {
      question: 'Does Jordan use a CVASC visa center or the Chinese Embassy in Amman directly?',
      answer:
        'Routine visa files in Jordan are handled directly by the Consular Section of the Chinese Embassy in Amman (9 Jakarta Street, Rabyah; jo.china-embassy.gov.cn). Applicants first complete COVA online (consular.mfa.gov.cn/VISA/), wait for preliminary review approval, and then submit physical documents and biometrics at the embassy.',
    },
    {
      question: 'Which English-taught MBBS, Data Science, AI, Engineering, and Finance programs have verified catalog tuition?',
      answer:
        'Catalog-verified benchmarks include Tianjin University Pharmacy Bachelor (¥20,000/yr reference), HDU Artificial Intelligence Bachelor (¥20,000/yr confirmed), BUPT Computer Science Bachelor (¥24,600/yr confirmed), SUFE Finance Bachelor (¥15,000/semester confirmed), BIT Mechanical Engineering Bachelor (¥30,000/yr confirmed), Southeast University MBBS (¥32,800/yr confirmed), Tsinghua SIGS Data Science Master (¥33,000/yr confirmed), Xiamen University MBBS (¥38,000/yr confirmed), Guangzhou Medical University MBBS (¥40,000/yr confirmed), and Zhejiang University Data Science iMDS Master (¥50,000/yr confirmed).',
    },
    {
      question: 'Do Jordanian undergraduate applicants need to check CSCA exam rules?',
      answer:
        'Yes. Bilateral CSC Type A and participating Chinese undergraduate admissions increasingly require the China Scholastic Competency Assessment (CSCA). Confirm active subjects, schedules, and university requirements directly on csca.cn and the host .edu.cn admissions page.',
    },
  ],
  alertTargetLabel: 'Jordan 2027 MOHE CSC, MBBS/JMC, Tech & Amman Visa Updates',
  verifiedPrograms: [
    {
      programSlug: 'southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b',
      universitySlug: 'southeast-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Southeast University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and MOHE/JMC)',
    },
    {
      programSlug: 'xiamen-university-clinical-medicine-mbbs-bachelor-english',
      universitySlug: 'xiamen-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Xiamen University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥38,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn and MOHE/JMC)',
    },
    {
      programSlug: 'guangzhou-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'guangzhou-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Guangzhou Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and MOHE/JMC)',
    },
    {
      programSlug: 'gap-breadth-tju-b-pharmacy-en-bachelor',
      universitySlug: 'tianjin-university',
      programName: 'Pharmacy',
      universityName: 'Tianjin University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-13-master',
      universitySlug: 'tsinghua-university',
      programName: 'Data Science and Information Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; Tsinghua SIGS; verify current cycle on .edu.cn)',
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
      programSlug: 'shanghai-university-of-finance-and-economics-finance-bachelor',
      universitySlug: 'shanghai-university-of-finance-and-economics',
      programName: 'Finance',
      universityName: 'Shanghai University of Finance and Economics',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥15,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'southeast-university',
    'xiamen-university',
    'guangzhou-medical-university',
    'tianjin-university',
    'tsinghua-university',
    'zhejiang-university',
    'beijing-university-of-posts-and-telecommunications',
    'hangzhou-dianzi-university',
    'beijing-institute-of-technology',
    'shanghai-university-of-finance-and-economics',
    'sichuan-university',
  ],
}

export const MENA_CA_3_COUNTRY_PROFILES: Record<
  MenaCa3CountrySlug,
  MenaCa3CountryProfile
> = {
  turkmenistan: TURKMENISTAN_PROFILE,
  tajikistan: TAJIKISTAN_PROFILE,
  iraq: IRAQ_PROFILE,
  jordan: JORDAN_PROFILE,
}

export const MENA_CA_3_COUNTRY_TRACKS: readonly MenaCa3CountryProfile[] =
  MENA_CA_3_COUNTRY_SLUGS.map((slug) => MENA_CA_3_COUNTRY_PROFILES[slug])

export const MENA_CA_3_PREFERRED_UNIVERSITIES: Record<
  MenaCa3CountrySlug,
  readonly string[]
> = {
  turkmenistan: TURKMENISTAN_PROFILE.preferredUniversitySlugs,
  tajikistan: TAJIKISTAN_PROFILE.preferredUniversitySlugs,
  iraq: IRAQ_PROFILE.preferredUniversitySlugs,
  jordan: JORDAN_PROFILE.preferredUniversitySlugs,
}

export function getMenaCa3CountryProfile(
  slug: string,
): MenaCa3CountryProfile | null {
  return (MENA_CA_3_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? MENA_CA_3_COUNTRY_PROFILES[slug as MenaCa3CountrySlug]
    : null
}
