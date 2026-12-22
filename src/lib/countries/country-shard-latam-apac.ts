/**
 * Country-track shard: LATAM and Asia-Pacific source countries
 * (Philippines, Turkey, Brazil, Peru).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts. Kept completely
 * dependency-free (no server-only import) so scripts and integrators can load it
 * directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * LATAM_APAC_COUNTRY_PROFILES and LATAM_APAC_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed or reference) and direct cycle-sensitive questions to official notices.
 */

export const LATAM_APAC_COUNTRY_SLUGS = [
  'philippines',
  'turkey',
  'brazil',
  'peru',
] as const
export type LatamApacCountrySlug = (typeof LATAM_APAC_COUNTRY_SLUGS)[number]

export interface LatamApacCountryFaq {
  question: string
  answer: string
}

export interface LatamApacCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface LatamApacVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface LatamApacCountryProfile {
  slug: LatamApacCountrySlug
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
  officialSources: LatamApacCountryOfficialSource[]
  faqs: LatamApacCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly LatamApacVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: LatamApacCountryOfficialSource[] = [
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

const WDOMS_SOURCE: LatamApacCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: LatamApacCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const PHILIPPINES_PROFILE: LatamApacCountryProfile = {
  slug: "philippines",
  countryName: "Philippines",
  metaTitle: "Study in China from the Philippines (2027): CSC, CHED/PRC, MBBS & Visa Guide",
  metaDescription: "English-language 2027 guide for Filipino applicants: bilateral CSC Type A and China-AUN/ASEAN tracks via ph.china-embassy.gov.cn, CHED CAV and DFA Apostille rules, PRC medical/engineering licensure checks, COVA + Manila CVAC X1 visa steps, and verified catalog benchmarks.",
  eyebrow: "ASEAN Country Track · English Only",
  title: "Philippines to China: 2027 CSC, CHED/PRC, Maritime, STEM & MBBS Guide",
  description: "Navigate bilateral CSC Type A and ASEAN-China scholarship routes, CHED CAV and DFA Apostille authentication, PRC Physician Licensure Examination rules for MBBS graduates, and Manila CVAC X1 student visa filing.",
  quickAnswer: "Filipino applicants enter Chinese universities primarily through four channels: bilateral CSC Type A nominations announced via the Chinese Embassy in the Philippines (ph.china-embassy.gov.cn) on campuschina.org, ASEAN-oriented fellowships such as China-AUN and ASEAN-China Young Leaders (ACYLS), direct CSC Type B university nominations on campuschina.org, and self-funded English-taught degrees in Clinical Medicine (MBBS), Nursing, Pharmacy, Marine Navigation, Civil Engineering, Computer Science, AI, and International Economics & Trade. Three Philippine compliance steps are essential before enrolling: check China Scholastic Competency Assessment (CSCA) rules on csca.cn for undergraduate CSC tracks; obtain CHED Certification, Authentication, and Verification (CAV, ched.gov.ph) plus DFA Apostille (apostille.gov.ph) for prior school records; and—if pursuing MBBS, Nursing, or regulated professions—verify WDOMS listing (wdoms.org), CHED Certificate of Equivalency (including 1-year internship alignment), and Professional Regulation Commission (prc.gov.ph) exam eligibility before paying deposits. Catalog-verified tuition benchmarks include Southwest Jiaotong University Elementary Chinese Language Programme at ¥7,000/semester (confirmed), Guilin Medical University Nursing Bachelor at ¥13,000/yr (reference), Hangzhou Dianzi University AI Bachelor at ¥20,000/yr (confirmed), Shanghai Maritime University Marine Navigation Bachelor at ¥20,000/yr (reference), JUST Naval Architecture Master at ¥20,000/yr (reference), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), Chongqing University Civil Engineering Bachelor at ¥25,000/yr (confirmed), Shenzhen Technology University Pharmacy Bachelor at ¥28,000/yr (reference), Nanjing Medical University MBBS at ¥30,000/yr (confirmed), SUFE International Economics and Trade Bachelor at ¥15,000/semester (confirmed), and Guangzhou Medical University MBBS at ¥40,000/yr (confirmed).",
  stats: [
    "CHED + DFA Apostille",
    "MBBS, Maritime & AI",
    "Manila CVAC (X1)",
    "$0 Portal Fee"
  ],
  statLabels: [
    "Credential & equivalency path",
    "Core Filipino study tracks",
    "Online COVA + Makati filing",
    "Direct .edu.cn / CSC markup"
  ],
  trackComparisonRows: [
    [
      "1. CSC Type A & ASEAN Tracks (Manila)",
      "Filipino secondary, Bachelor, Master’s, and PhD applicants under bilateral or ASEAN-China calls",
      "Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (verify airfare terms in current call)",
      "Monitor ph.china-embassy.gov.cn and ched.gov.ph notices, apply on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn"
    ],
    [
      "2. CSC Type B (Direct University Track)",
      "Filipino Master’s and PhD candidates targeting Engineering, Maritime, Computing, or Economics",
      "Same CSC package when nominated; $0 submission fee on campuschina.org",
      "Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B slot limits"
    ],
    [
      "3. Self-Funded STEM, Maritime, AI & Trade",
      "Applicants financing English-medium degrees in Civil, Computing, Maritime, Naval, or Finance",
      "Catalog benchmarks: ¥20,000/yr confirmed (HDU AI BS), ¥20,000/yr ref (SHMTU Marine BS & JUST Naval MS), ¥24,600/yr confirmed (BUPT CS BS), ¥25,000/yr confirmed (CQU Civil BS), ¥15,000/semester confirmed (SUFE Econ & Trade BS)",
      "Authenticate diplomas via CHED CAV (ched.gov.ph) and DFA Apostille (apostille.gov.ph) before submitting originals to .edu.cn portals"
    ],
    [
      "4. English MBBS, Nursing, Pharmacy & Mandarin",
      "Medical and allied-health applicants or Mandarin bridge students preparing for Chinese-taught tracks",
      "Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Elementary Chinese), ¥13,000/yr ref (GLMU Nursing BS), ¥28,000/yr ref (SZTU Pharmacy BS), ¥30,000/yr confirmed (NJMU MBBS), ¥40,000/yr confirmed (GMU MBBS)",
      "Confirm WDOMS listing (wdoms.org), CHED MD/internship equivalency, and PRC PLE rules (prc.gov.ph) prior to paying tuition deposits"
    ]
  ],
  visaAndJw202Steps: [
    "Receive your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your passport number, full name, and birth date match verbatim.",
    "Authenticate Philippine academic credentials early through CHED CAV (ched.gov.ph) and the Department of Foreign Affairs Apostille system (apostille.gov.ph) for university registration or post-graduation recognition.",
    "Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/) and follow the Manila Chinese Visa Application Service Center (visaforchina.cn) preliminary online review instructions.",
    "Once preliminary online review is approved, submit your passport, printed COVA confirmation, Admission Notice, JW201/JW202, and Foreigner Physical Examination Form in person at the Manila CVAC in Makati City for X1 (>180 days) biometric processing.",
    "Within 30 days of arriving in China on an X1 visa, register local accommodation and apply for a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau."
  ],
  antiScamChecklist: [
    "Check bilateral CSC Type A and ASEAN scholarship announcements ONLY on ph.china-embassy.gov.cn, ched.gov.ph, and campuschina.org—reject agents selling guaranteed scholarship slots.",
    "For MBBS, Nursing, or Pharmacy, verify WDOMS listing (wdoms.org), CHED Certificate of Equivalency requirements (ched.gov.ph), and PRC licensure rules (prc.gov.ph) before paying any seat deposit.",
    "Authenticate Philippine diplomas and transcripts directly through CHED and DFA Apostille (apostille.gov.ph) rather than paying unverified document fixers.",
    "Wire application fees, tuition, and housing deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal bank accounts or e-wallets.",
    "Confirm undergraduate CSCA testing requirements and official exam schedules directly on csca.cn.",
    "Keep exclusive personal ownership of your campuschina.org login, university .edu.cn portal account, registered email, and original JW201/JW202 forms."
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
          "title": "Embassy of the People’s Republic of China in the Philippines",
          "publisher": "Chinese Embassy in Manila",
          "url": "https://ph.china-embassy.gov.cn/"
    },
    {
          "title": "Chinese Visa Application Service Center (Manila Portal)",
          "publisher": "CVAC Manila",
          "url": "https://www.visaforchina.cn/"
    },
    {
          "title": "Commission on Higher Education (CHED) — CAV & Equivalency",
          "publisher": "Republic of the Philippines",
          "url": "https://www.ched.gov.ph/"
    },
    {
          "title": "Professional Regulation Commission (PRC) — Licensure & PLE",
          "publisher": "Republic of the Philippines",
          "url": "https://www.prc.gov.ph/"
    },
    {
          "title": "Department of Foreign Affairs — Philippine Apostille",
          "publisher": "DFA Philippines",
          "url": "https://www.apostille.gov.ph/"
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      "question": "How do Filipino applicants apply for the Chinese Government Scholarship (CSC)?",
      "answer": "Filipino citizens apply for bilateral CSC Type A and ASEAN-linked calls announced through the Chinese Embassy in Manila (ph.china-embassy.gov.cn) on campuschina.org, or apply directly to participating Chinese universities via CSC Type B on campuschina.org. Check the active cycle notice for exact Agency Numbers and CSCA testing rules."
    },
    {
      "question": "Can a Filipino MBBS graduate from China take the PRC Physician Licensure Examination (PLE)?",
      "answer": "Filipino citizens holding a foreign medical degree must satisfy CHED degree equivalency (matching the Philippine MD curriculum and 1-year post-graduate internship standards) plus PRC Board of Medicine documentary and Apostille rules (prc.gov.ph). Verify WDOMS listing (wdoms.org) and CHED/PRC requirements before enrolling."
    },
    {
      "question": "Do Philippine academic documents need DFA Apostille for China?",
      "answer": "Both the Philippines and China are parties to the Hague Apostille Convention. Higher-education transcripts and diplomas typically undergo CHED Certification, Authentication, and Verification (CAV, ched.gov.ph) followed by a DFA Apostille (apostille.gov.ph), unless a university specifies otherwise."
    },
    {
      "question": "Where do students in the Philippines submit X1 or X2 student visa applications?",
      "answer": "Complete the online COVA form at consular.mfa.gov.cn/VISA/ and follow the online preliminary review and appointment steps for the Manila center on visaforchina.cn, then submit your original passport, Admission Notice, and JW201/JW202 in person at the Manila CVAC in Makati City."
    },
    {
      "question": "Which English-taught STEM, Maritime, and Business programs have verified catalog tuition?",
      "answer": "Catalog-verified benchmarks include Hangzhou Dianzi University AI Bachelor (¥20,000/yr confirmed), Shanghai Maritime University Marine Navigation Bachelor (¥20,000/yr reference), JUST Naval Architecture Master (¥20,000/yr reference), BUPT Computer Science Bachelor (¥24,600/yr confirmed), Chongqing University Civil Engineering Bachelor (¥25,000/yr confirmed), and SUFE International Economics and Trade Bachelor (¥15,000/semester confirmed)."
    }
  ],
  alertTargetLabel: "Philippines 2027 CSC, CHED/PRC, CSCA & Manila CVAC Updates",
  verifiedPrograms: [
    {
      "programSlug": "guangzhou-medical-university-clinical-medicine-mbbs-bachelor",
      "universitySlug": "guangzhou-medical-university",
      "programName": "Clinical Medicine (MBBS)",
      "universityName": "Guangzhou Medical University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥40,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "nanjing-medical-university-clinical-medicine-mbbs-bachelor",
      "universitySlug": "nanjing-medical-university",
      "programName": "Clinical Medicine (MBBS)",
      "universityName": "Nanjing Medical University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-mew-scws-glmu-nursing-bachelor-bachelor",
      "universitySlug": "guilin-medical-university",
      "programName": "Nursing",
      "universityName": "Guilin Medical University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥13,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-wave3-sztu-pharmacy-english-bachelor-bachelor",
      "universitySlug": "shenzhen-technology-university",
      "programName": "Pharmacy (English-taught Bachelor)",
      "universityName": "Shenzhen Technology University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥28,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-local-shmtu-b-marine-navigation-bilingual-bachelor",
      "universitySlug": "shanghai-maritime-university",
      "programName": "Marine Navigation",
      "universityName": "Shanghai Maritime University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥20,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-mve-jzh-just-naval-architecture-master-master",
      "universitySlug": "jiangsu-university-of-science-and-technology",
      "programName": "Naval Architecture and Ocean Engineering",
      "universityName": "Jiangsu University of Science and Technology",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥20,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "chongqing-university-civil-engineering-bachelor",
      "universitySlug": "chongqing-university",
      "programName": "Civil Engineering",
      "universityName": "Chongqing University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "bupt-computer-science-and-technology-bachelor-english",
      "universitySlug": "beijing-university-of-posts-and-telecommunications",
      "programName": "Computer Science and Technology",
      "universityName": "Beijing University of Posts and Telecommunications",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥24,600/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-prog-hdu-artificial-intelligence-bachelor-2026-bachelor",
      "universitySlug": "hangzhou-dianzi-university",
      "programName": "Artificial Intelligence",
      "universityName": "Hangzhou Dianzi University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "shanghai-university-of-finance-and-economics-international-economics-and",
      "universitySlug": "shanghai-university-of-finance-and-economics",
      "programName": "International Economics and Trade",
      "universityName": "Shanghai University of Finance and Economics",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥15,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "southwest-jiaotong-university-chinese-language-elementary",
      "universitySlug": "southwest-jiaotong-university",
      "programName": "Elementary Chinese Language Programme",
      "universityName": "Southwest Jiaotong University",
      "degreeLevel": "language",
      "teachingLanguage": "English",
      "tuitionNote": "¥7,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    }
  ],
  preferredUniversitySlugs: [
    "guangzhou-medical-university",
    "nanjing-medical-university",
    "guilin-medical-university",
    "shenzhen-technology-university",
    "shanghai-maritime-university",
    "jiangsu-university-of-science-and-technology",
    "chongqing-university",
    "beijing-university-of-posts-and-telecommunications",
    "hangzhou-dianzi-university",
    "shanghai-university-of-finance-and-economics",
    "xiamen-university"
  ],
}

const TURKEY_PROFILE: LatamApacCountryProfile = {
  slug: "turkey",
  countryName: "Turkey",
  metaTitle: "Study in China from Turkey (2027): CSC, YÖK Denklik, Engineering & Visa Guide",
  metaDescription: "English-language 2027 guide for Turkish applicants: bilateral CSC Type A via tr.china-embassy.gov.cn, CSC Type B Mechanical/Electrical/AI/Logistics/Architecture tracks, YÖK denklik (denklik.yok.gov.tr) & medical STS Tıp rules, COVA + Istanbul CVAC X1 visa steps, and verified catalog tuition.",
  eyebrow: "Eurasia Country Track · English Only",
  title: "Turkey to China: 2027 CSC, YÖK Denklik, Engineering, AI & Visa Guide",
  description: "Compare bilateral CSC Type A nominations through Ankara, direct CSC Type B programs in Mechanical, Electrical, Civil, AI, Logistics, and Architecture, YÖK degree equivalence (denklik) rules, and Istanbul/Ankara X1 visa filing.",
  quickAnswer: "Turkish applicants access Chinese universities mainly through four pathways: bilateral CSC Type A nominations coordinated via the Chinese Embassy in Ankara (tr.china-embassy.gov.cn) on campuschina.org, direct CSC Type B university nominations on campuschina.org, Turkish state-sponsored graduate tracks such as MEB YLSY (meb.gov.tr) when host universities are approved, and self-funded English-taught degrees in Mechanical, Electrical, Civil, Architecture, Logistics, AI, Finance, and Clinical Medicine (MBBS) or Mandarin bridge years. Two Turkish regulatory checks are critical before enrolling: confirm in advance on YÖK’s Recognition and Equivalence portal (denklik.yok.gov.tr and turkiye.gov.tr/yok-denklik-basvurusu) that your target Chinese university is recognized (tanıma) and check whether your field requires equivalence (denklik) exams—especially MBBS graduates, who face YÖK STS Tıp and Ministry of Health licensing rules alongside WDOMS verification (wdoms.org)—and verify undergraduate CSCA testing rules on csca.cn. Catalog-verified tuition benchmarks include Southwest Jiaotong University Elementary Chinese Language Programme at ¥7,000/semester (confirmed), HDU Mechanical Design Bachelor at ¥20,000/yr (confirmed), Chongqing University Electrical Engineering Bachelor at ¥25,000/yr (confirmed), Tianjin University Civil Engineering Master at ¥30,000/yr (reference), Southeast University MBBS at ¥32,800/yr (confirmed), Tsinghua SIGS Master of Architecture in Future Human Habitats Design at ¥33,000/yr (confirmed), Tsinghua SIGS AI Master at ¥33,000/yr (confirmed), HIT Mechanical Engineering Master at ¥34,000/yr (confirmed), Beijing Jiaotong University Logistics Engineering Master at ¥35,000/yr (reference), Xi’an Jiaotong University Electrical Engineering Master at ¥39,000/yr (confirmed), and SUFE Finance Bachelor at ¥15,000/semester (confirmed).",
  stats: [
    "YÖK Tanıma / Denklik",
    "STEM, AI & Logistics",
    "Ankara / Istanbul CVAC",
    "$0 Portal Fee"
  ],
  statLabels: [
    "Mandatory recognition portal",
    "High-demand Turkish majors",
    "Embassy & Istanbul visa desk",
    "Direct .edu.cn / CSC markup"
  ],
  trackComparisonRows: [
    [
      "1. CSC Type A (Ankara Bilateral Track)",
      "Turkish high-school, Bachelor, Master’s, and PhD applicants nominated via official bilateral calls",
      "Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current cycle travel terms)",
      "Follow tr.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn"
    ],
    [
      "2. CSC Type B & MEB YLSY Graduate Routes",
      "Turkish Bachelor/Master’s graduates targeting top engineering, energy, AI, logistics, or architecture faculties",
      "CSC full package when nominated ($0 portal fee on campuschina.org), or MEB YLSY rules (meb.gov.tr) for state-sponsored scholars",
      "Verify each host university’s 5-digit Agency Number on .edu.cn and confirm YÖK university recognition (denklik.yok.gov.tr) before applying"
    ],
    [
      "3. Self-Funded Mechanical, Power, AI & Logistics",
      "Applicants financing English-medium engineering, computing, architecture, or finance degrees",
      "Catalog benchmarks: ¥20,000/yr confirmed (HDU Mech BS), ¥25,000/yr confirmed (CQU EE BS), ¥30,000/yr ref (TJU Civil MS), ¥33,000/yr confirmed (Tsinghua SIGS Arch & AI MS), ¥34,000/yr confirmed (HIT Mech MS), ¥35,000/yr ref (BJTU Logistics MS), ¥39,000/yr confirmed (XJTU EE MS)",
      "Check HSK exit criteria on .edu.cn and maintain full syllabus/transcript records for post-graduation YÖK denklik review"
    ],
    [
      "4. English MBBS & Mandarin Language Bridge",
      "Medical applicants or students preparing for Chinese-taught engineering and trade degrees",
      "Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Elementary Chinese), ¥32,800/yr confirmed (SEU MBBS)",
      "Confirm WDOMS listing (wdoms.org) and YÖK STS Tıp / Ministry of Health clinical rules via denklik.yok.gov.tr before paying deposits"
    ]
  ],
  visaAndJw202Steps: [
    "Receive your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your Turkish passport number, spelling, and birth date match exactly.",
    "Check consular jurisdiction between the Chinese Embassy in Ankara (tr.china-embassy.gov.cn) and the Chinese Visa Application Service Center in Istanbul (Maslak, Sariyer via visaforchina.cn).",
    "Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/), print the form and confirmation page, and assemble your passport, compliant photo, Admission Notice, JW201/JW202, and financial or scholarship proof.",
    "Appear in person at the designated Embassy/Consulate desk or Istanbul CVAC to submit originals and provide biometric fingerprints for long-term X1 (>180 days) student visas.",
    "Within 30 days of entering China on an X1 visa, register your local residence and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau."
  ],
  antiScamChecklist: [
    "Verify university recognition (okul tanıma) and diploma equivalence rules directly on denklik.yok.gov.tr and turkiye.gov.tr/yok-denklik-basvurusu before paying tuition deposits.",
    "For MBBS or health degrees, verify WDOMS listing (wdoms.org) and YÖK STS Tıp / TUS / Ministry of Health licensing prerequisites—never trust agent claims of automatic Turkish medical licensing.",
    "Check bilateral CSC Type A calls and CSCA rules ONLY on tr.china-embassy.gov.cn, campuschina.org, and csca.cn.",
    "Pay application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal intermediaries.",
    "Prepare Hague Apostille authentications through authorized Turkish governorships/notaries and Chinese MFA/CHSI (chsi.com.cn/en/) verification rather than paying unauthorized middlemen.",
    "Retain personal control of your campuschina.org credentials, university .edu.cn portal login, registered email, and original JW201/JW202 forms."
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
          "title": "Embassy of the People’s Republic of China in Turkey",
          "publisher": "Chinese Embassy in Ankara",
          "url": "https://tr.china-embassy.gov.cn/"
    },
    {
          "title": "Chinese Visa Application Service Center (Istanbul Portal)",
          "publisher": "CVAC Istanbul",
          "url": "https://www.visaforchina.cn/"
    },
    {
          "title": "Council of Higher Education (YÖK) — Recognition and Equivalence",
          "publisher": "Yükseköğretim Kurulu (Turkey)",
          "url": "https://denklik.yok.gov.tr/"
    },
    {
          "title": "e-Devlet — YÖK Diploma Equivalence Application Portal",
          "publisher": "Republic of Turkey e-Government",
          "url": "https://www.turkiye.gov.tr/yok-denklik-basvurusu"
    },
    {
          "title": "Ministry of National Education of Turkey (MEB / YLSY)",
          "publisher": "Millî Eğitim Bakanlığı",
          "url": "https://www.meb.gov.tr/"
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      "question": "How do Turkish citizens verify if a Chinese university degree will receive YÖK denklik?",
      "answer": "Check university recognition (tanıma) and equivalence rules directly via YÖK’s official portal (denklik.yok.gov.tr) and e-Devlet (turkiye.gov.tr/yok-denklik-basvurusu) before enrolling. Keep apostilled diplomas, transcripts, passport entry-exit records, and full course syllabi for final evaluation."
    },
    {
      "question": "What extra steps apply to Turkish students studying MBBS in China?",
      "answer": "Turkish medical graduates from abroad must obtain YÖK diploma equivalence—which typically requires passing the ÖSYM STS Tıp exam (or approved international equivalents) and completing any required clinical adaptation—before sitting for TUS or registering with the Ministry of Health and Turkish Medical Association (TTB)."
    },
    {
      "question": "Does Turkey have bilateral CSC Type A and state-sponsored study routes?",
      "answer": "Yes. Turkish citizens can monitor bilateral CSC Type A notices via the Chinese Embassy in Ankara (tr.china-embassy.gov.cn) alongside campuschina.org, apply directly to Chinese universities under CSC Type B, or check MEB YLSY graduate scholarship rules on meb.gov.tr."
    },
    {
      "question": "Where do Turkish applicants submit X1 student visa files?",
      "answer": "Complete the COVA application online at consular.mfa.gov.cn/VISA/, then check consular jurisdiction between the Chinese Embassy in Ankara (tr.china-embassy.gov.cn) and the Chinese Visa Application Service Center in Istanbul (visaforchina.cn) for in-person biometric submission."
    },
    {
      "question": "Which English-taught engineering and technology programs in China have verified catalog tuition?",
      "answer": "Catalog-verified benchmarks include HDU Mechanical Design Bachelor (¥20,000/yr confirmed), Chongqing University Electrical Engineering Bachelor (¥25,000/yr confirmed), Tianjin University Civil Engineering Master (¥30,000/yr reference), Tsinghua SIGS AI Master (¥33,000/yr confirmed), HIT Mechanical Engineering Master (¥34,000/yr confirmed), BJTU Logistics Engineering Master (¥35,000/yr reference), and Xi’an Jiaotong University Electrical Engineering Master (¥39,000/yr confirmed)."
    }
  ],
  alertTargetLabel: "Turkey 2027 CSC, YÖK Denklik, CSCA & Istanbul/Ankara Visa Updates",
  verifiedPrograms: [
    {
      "programSlug": "gap-prog-hdu-mechanical-bachelor-2026-bachelor",
      "universitySlug": "hangzhou-dianzi-university",
      "programName": "Mechanical Design, Manufacturing and Automation",
      "universityName": "Hangzhou Dianzi University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "harbin-institute-of-technology-mechanical-engineering-master",
      "universitySlug": "harbin-institute-of-technology",
      "programName": "Mechanical Engineering",
      "universityName": "Harbin Institute of Technology",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "chongqing-university-electrical-engineering-and-automation-bachelor",
      "universitySlug": "chongqing-university",
      "programName": "Electrical Engineering and Automation",
      "universityName": "Chongqing University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "xjtu-electrical-engineering-master-english",
      "universitySlug": "xian-jiaotong-university",
      "programName": "Electrical Engineering",
      "universityName": "Xi'an Jiaotong University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "tju-master-2e0fa4ec98c7",
      "universitySlug": "tianjin-university",
      "programName": "Civil Engineering",
      "universityName": "Tianjin University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥30,000/academic-year (reference in catalog, 2027-2028; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "tsinghua-sigs-085100-01-master",
      "universitySlug": "tsinghua-university",
      "programName": "Master of Architecture in Future Human Habitats Design",
      "universityName": "Tsinghua University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-prog-mew-ne-bjtu-logistics-engineering-master-en-master",
      "universitySlug": "beijing-jiaotong-university",
      "programName": "Logistics Engineering",
      "universityName": "Beijing Jiaotong University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥35,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "tsinghua-sigs-085400-03-master",
      "universitySlug": "tsinghua-university",
      "programName": "Artificial Intelligence",
      "universityName": "Tsinghua University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "shanghai-university-of-finance-and-economics-finance-bachelor",
      "universitySlug": "shanghai-university-of-finance-and-economics",
      "programName": "Finance",
      "universityName": "Shanghai University of Finance and Economics",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥15,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b",
      "universitySlug": "southeast-university",
      "programName": "Bachelor of Medicine and Bachelor of Surgery (MBBS)",
      "universityName": "Southeast University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "southwest-jiaotong-university-chinese-language-elementary",
      "universitySlug": "southwest-jiaotong-university",
      "programName": "Elementary Chinese Language Programme",
      "universityName": "Southwest Jiaotong University",
      "degreeLevel": "language",
      "teachingLanguage": "English",
      "tuitionNote": "¥7,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    }
  ],
  preferredUniversitySlugs: [
    "hangzhou-dianzi-university",
    "harbin-institute-of-technology",
    "chongqing-university",
    "xian-jiaotong-university",
    "tianjin-university",
    "tsinghua-university",
    "beijing-jiaotong-university",
    "shanghai-university-of-finance-and-economics",
    "southeast-university",
    "southwest-jiaotong-university",
    "beijing-university-of-posts-and-telecommunications"
  ],
}

const BRAZIL_PROFILE: LatamApacCountryProfile = {
  slug: "brazil",
  countryName: "Brazil",
  metaTitle: "Study in China from Brazil (2027): CSC, Revalida, Carolina Bori & X1 Visa Guide",
  metaDescription: "English-language 2027 guide for Brazilian applicants: bilateral CSC Type A via br.china-embassy.gov.cn, CSC Type B Agribusiness/Energy/Data/Business tracks, Plataforma Carolina Bori & INEP Revalida rules, why 30-day visa-free entry does NOT cover X1 study, and CNJ Apostila de Haia steps.",
  eyebrow: "LATAM / BRICS Country Track · English Only",
  title: "Brazil to China: 2027 CSC, Agribusiness, Energy, Revalida & X1 Visa Guide",
  description: "Understand bilateral CSC Type A nominations through Brasília, direct CSC Type B tracks in Agribusiness, Food Science, Renewable Energy, Petroleum, and Data Science, MEC Carolina Bori and INEP Revalida rules, and mandatory X1 visa filing.",
  quickAnswer: "Brazilian applicants pursue degrees in China mainly through four pathways: bilateral CSC Type A nominations via the Chinese Embassy in Brasília (br.china-embassy.gov.cn) on campuschina.org, direct CSC Type B university nominations on campuschina.org (complemented by BRICS/institutional research links with CAPES or CNPq), provincial/university scholarships, and self-funded English-taught programs in Plant Protection, Food Science, Petroleum, Renewable Energy, Data Science, Software Engineering, International Business, Mechanical Engineering, and MBBS or Mandarin bridge tracks. Three Brazil-specific compliance rules are crucial: first, China’s 30-day unilateral visa-free entry for Brazilian ordinary passports covers tourism, business, exchange visits, and transit ONLY—formal degree or >180-day study still requires an X1 visa with Admission Notice and JW201/JW202; second, undergraduate diploma revalidação and graduate reconhecimento in Brazil run through MEC’s Plataforma Carolina Bori (carolinabori.mec.gov.br), while medical graduates must pass INEP’s Revalida (revalida.inep.gov.br) for CFM registration (portalmedico.org.br); third, both Brazil and China use the Hague Apostille (apostila.cnj.jus.br) plus sworn Portuguese translation upon return. Catalog-verified tuition benchmarks include Southwest Jiaotong University Elementary Chinese Language Programme at ¥7,000/semester (confirmed), Hangzhou Dianzi University Software Engineering Bachelor at ¥20,000/yr (confirmed), Jiangsu University Applied Economics Master at ¥22,000/yr (confirmed), ZJUT Food Science Master at ¥24,800/yr (confirmed), CUP-Beijing Petroleum Engineering Bachelor at ¥25,000/yr (reference), South China Agricultural University Plant Protection Master at ¥26,000/yr (reference), Tsinghua SIGS Sustainable and Renewable Energy Master at ¥33,000/yr (confirmed), NPU Mechanical Engineering Master at ¥33,000/yr (confirmed), Wenzhou Medical University MBBS at ¥33,000/yr (reference), GDUFS International Business Bachelor at ¥33,800/yr (confirmed), and Zhejiang University Data Science (iMDS) Master at ¥50,000/yr (confirmed).",
  stats: [
    "X1 Required (>180d)",
    "Agro, Energy & Data",
    "Carolina Bori / Revalida",
    "$0 Portal Fee"
  ],
  statLabels: [
    "30-day visa-free excludes study",
    "BRICS priority STEM & trade",
    "MEC degree recognition portals",
    "Direct .edu.cn / CSC markup"
  ],
  trackComparisonRows: [
    [
      "1. CSC Type A (Brasília Bilateral Track)",
      "Brazilian secondary, Bachelor, Master’s, PhD, and scholar applicants nominated via Embassy calls",
      "Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current cycle call for travel terms)",
      "Follow br.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Agency Number, and confirm CSCA rules on csca.cn"
    ],
    [
      "2. CSC Type B & Graduate Research Tracks",
      "Brazilian Bachelor and Master’s graduates targeting Agribusiness, Renewable Energy, Petroleum, or Data Science",
      "Same CSC package when nominated; $0 submission fee on campuschina.org",
      "Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B slot limits"
    ],
    [
      "3. Self-Funded Agro, Energy, Tech & Business",
      "Applicants financing English-taught degrees in Food, Energy, Software, Data, Mechanical, or International Business",
      "Catalog benchmarks: ¥20,000/yr confirmed (HDU Software BS), ¥22,000/yr confirmed (JSU Applied Econ MS), ¥24,800/yr confirmed (ZJUT Food MS), ¥25,000/yr ref (CUP-B Petroleum BS), ¥26,000/yr ref (SCAU Plant Protection MS), ¥33,000/yr confirmed (Tsinghua SIGS Energy MS & NPU Mech MS), ¥50,000/yr confirmed (ZJU Data Science MS)",
      "Apostille Brazilian records via CNJ-authorized cartórios (apostila.cnj.jus.br) and verify Carolina Bori revalidação rules before graduation"
    ],
    [
      "4. English MBBS & Mandarin Language Bridge",
      "Medical applicants planning for Revalida or students taking a Mandarin preparation year",
      "Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Elementary Chinese), ¥33,000/yr ref (WMU MBBS)",
      "Verify WDOMS listing (wdoms.org) and INEP Revalida / CFM requirements (revalida.inep.gov.br, portalmedico.org.br) before paying medical deposits"
    ]
  ],
  visaAndJw202Steps: [
    "Confirm the correct visa rule: Brazil’s 30-day unilateral visa-free policy covers tourism, business, family visits, exchange visits, and transit ONLY—degree study (>180 days) requires an X1 visa, and <=180-day non-degree study requires an X2 visa.",
    "Receive your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and check that your passport number, full name, and birth date match verbatim.",
    "Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/) and verify consular jurisdiction across Brasília (br.china-embassy.gov.cn), São Paulo, Rio de Janeiro, or Recife via visaforchina.cn.",
    "Submit your valid Brazilian passport, printed COVA form, Admission Notice, JW201/JW202, and required medical/supporting documents in person at the designated Consulate or CVAC for X1 biometric collection.",
    "Within 30 days of entering China on an X1 visa, complete local residence registration and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau."
  ],
  antiScamChecklist: [
    "Reject any agent claiming Brazilian students can enroll in a Chinese degree using 30-day visa-free entry—formal study requires an X1 (or X2) visa backed by JW201/JW202.",
    "Verify medical revalidation requirements directly on revalida.inep.gov.br and portalmedico.org.br, plus WDOMS listing (wdoms.org), before paying MBBS tuition deposits.",
    "Check undergraduate revalidação and graduate reconhecimento rules on MEC’s Plataforma Carolina Bori (carolinabori.mec.gov.br) and prepare CNJ Hague Apostille + sworn Portuguese translation.",
    "Follow bilateral CSC Type A calls and CSCA rules ONLY on br.china-embassy.gov.cn, campuschina.org, and csca.cn.",
    "Transfer application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal PIX accounts or brokers.",
    "Keep full personal access to your campuschina.org account, .edu.cn admissions portal, registered email, and original JW201/JW202 documents."
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
          "title": "Embassy of the People’s Republic of China in Brazil",
          "publisher": "Chinese Embassy in Brasília",
          "url": "https://br.china-embassy.gov.cn/"
    },
    {
          "title": "Chinese Visa Application Service Center (Brazil Portal)",
          "publisher": "VisaForChina Brazil",
          "url": "https://www.visaforchina.cn/"
    },
    {
          "title": "MEC Plataforma Carolina Bori — Diploma Revalidation & Recognition",
          "publisher": "Ministry of Education of Brazil (MEC)",
          "url": "https://carolinabori.mec.gov.br/"
    },
    {
          "title": "INEP Revalida — National Medical Diploma Revalidation Exam",
          "publisher": "INEP / Ministry of Education of Brazil",
          "url": "https://revalida.inep.gov.br/"
    },
    {
          "title": "Conselho Federal de Medicina (CFM)",
          "publisher": "Federal Council of Medicine of Brazil",
          "url": "https://portalmedico.org.br/"
    },
    {
          "title": "CNJ Apostila de Haia — Hague Apostille Registry",
          "publisher": "National Council of Justice of Brazil",
          "url": "https://apostila.cnj.jus.br/"
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      "question": "Can Brazilian students enter China visa-free for university study under the 30-day exemption?",
      "answer": "No. China’s 30-day unilateral visa-free policy for Brazilian ordinary passport holders applies only to tourism, business, family visits, exchange visits, and transit. Students entering for formal degrees (>180 days) must obtain an X1 visa with an Admission Notice and JW201/JW202 before departure."
    },
    {
      "question": "How are Chinese university degrees revalidated in Brazil?",
      "answer": "Undergraduate diploma revalidation (revalidação) and graduate degree recognition (reconhecimento) are processed through participating Brazilian public universities on MEC’s Plataforma Carolina Bori (carolinabori.mec.gov.br), requiring Hague-apostilled Chinese documents and sworn Portuguese translations."
    },
    {
      "question": "What must Brazilian medical applicants know before choosing MBBS in China?",
      "answer": "To practice medicine in Brazil with a foreign medical degree, graduates must pass INEP’s Revalida exam (revalida.inep.gov.br) and register with a regional CRM under CFM rules (portalmedico.org.br). Always confirm WDOMS listing (wdoms.org) and full clinical rotation records prior to enrollment."
    },
    {
      "question": "How does the Hague Apostille work between Brazil and China?",
      "answer": "Both Brazil and China are members of the Hague Apostille Convention. Brazilian documents for Chinese admission are apostilled at CNJ-authorized cartórios (apostila.cnj.jus.br), while Chinese graduation diplomas returning to Brazil must be apostilled in China and verified via CHSI (chsi.com.cn/en/)."
    },
    {
      "question": "Which English-taught STEM, Agribusiness, Energy, and Data programs have verified catalog tuition?",
      "answer": "Catalog-verified benchmarks include HDU Software Engineering Bachelor (¥20,000/yr confirmed), Jiangsu University Applied Economics Master (¥22,000/yr confirmed), ZJUT Food Science Master (¥24,800/yr confirmed), CUP-Beijing Petroleum Engineering Bachelor (¥25,000/yr reference), South China Agricultural University Plant Protection Master (¥26,000/yr reference), Tsinghua SIGS Sustainable and Renewable Energy Master (¥33,000/yr confirmed), NPU Mechanical Engineering Master (¥33,000/yr confirmed), and Zhejiang University Data Science (iMDS) Master (¥50,000/yr confirmed)."
    }
  ],
  alertTargetLabel: "Brazil 2027 CSC, Carolina Bori, Revalida & X1 Visa Updates",
  verifiedPrograms: [
    {
      "programSlug": "gap-mew-csw-scau-plant-protection-professional-master-master",
      "universitySlug": "south-china-agricultural-university",
      "programName": "Plant Protection (Professional Master's)",
      "universityName": "South China Agricultural University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥26,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "zjut-food-science-and-engineering-master-english",
      "universitySlug": "zhejiang-university-of-technology",
      "programName": "Food Science and Engineering",
      "universityName": "Zhejiang University of Technology",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-wave5-depth-cupb-petroleum-engineering-bachelor-english-bachelor",
      "universitySlug": "china-university-of-petroleum-beijing",
      "programName": "Petroleum Engineering (English-taught Bachelor)",
      "universityName": "China University of Petroleum (Beijing)",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥25,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "tsinghua-sigs-085600-02-master",
      "universitySlug": "tsinghua-university",
      "programName": "Sustainable and Renewable Energy Technology",
      "universityName": "Tsinghua University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "zhejiang-university-data-science-imds-master",
      "universitySlug": "zhejiang-university",
      "programName": "Data Science (iMDS)",
      "universityName": "Zhejiang University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥50,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "hangzhou-dianzi-university-software-engineering-bachelor",
      "universitySlug": "hangzhou-dianzi-university",
      "programName": "Software Engineering",
      "universityName": "Hangzhou Dianzi University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "guangdong-university-of-foreign-studies-international-business-bachelor",
      "universitySlug": "guangdong-university-of-foreign-studies",
      "programName": "International Business",
      "universityName": "Guangdong University of Foreign Studies",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥33,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "jiangsu-university-applied-economics-master",
      "universitySlug": "jiangsu-university",
      "programName": "Applied Economics",
      "universityName": "Jiangsu University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥22,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "npu-master-9c580102f771",
      "universitySlug": "northwestern-polytechnical-university",
      "programName": "Mechanical Engineering",
      "universityName": "Northwestern Polytechnical University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "wenzhou-medical-university-mbbs-bachelor",
      "universitySlug": "wenzhou-medical-university",
      "programName": "Bachelor of Medicine and Bachelor of Surgery (MBBS)",
      "universityName": "Wenzhou Medical University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥33,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "southwest-jiaotong-university-chinese-language-elementary",
      "universitySlug": "southwest-jiaotong-university",
      "programName": "Elementary Chinese Language Programme",
      "universityName": "Southwest Jiaotong University",
      "degreeLevel": "language",
      "teachingLanguage": "English",
      "tuitionNote": "¥7,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    }
  ],
  preferredUniversitySlugs: [
    "south-china-agricultural-university",
    "zhejiang-university-of-technology",
    "china-university-of-petroleum-beijing",
    "tsinghua-university",
    "zhejiang-university",
    "hangzhou-dianzi-university",
    "guangdong-university-of-foreign-studies",
    "jiangsu-university",
    "northwestern-polytechnical-university",
    "wenzhou-medical-university",
    "beijing-foreign-studies-university"
  ],
}

const PERU_PROFILE: LatamApacCountryProfile = {
  slug: "peru",
  countryName: "Peru",
  metaTitle: "Study in China from Peru (2027): CSC, PRONABEC, SUNEDU, Mining & Visa Guide",
  metaDescription: "English-language 2027 guide for Peruvian applicants: bilateral CSC Type A and PRONABEC reciprocity links via pe.china-embassy.gov.cn, CSC Type B Mining/Logistics/Marine/Energy/CS tracks, SUNEDU recognition & CMP medical licensing, why 30-day visa-free entry does NOT cover X1 study, and Lima Embassy filing.",
  eyebrow: "LATAM / APEC Country Track · English Only",
  title: "Peru to China: 2027 CSC, PRONABEC, SUNEDU, Mining, Port Logistics & Visa Guide",
  description: "Navigate bilateral CSC Type A and PRONABEC channels, direct CSC Type B tracks in Mining, Safety, Naval, Logistics, New Energy, and Computing, SUNEDU foreign degree recognition, Colegio Médico del Perú rules, and Lima Embassy X1 visa procedures.",
  quickAnswer: "Peruvian citizens access Chinese higher education primarily through four channels: bilateral CSC Type A scholarships publicized by the Chinese Embassy in Peru (pe.china-embassy.gov.cn) alongside Peruvian state coordination such as PRONABEC (gob.pe/pronabec) on campuschina.org, direct CSC Type B university nominations on campuschina.org, provincial/university fellowships, and self-funded English-taught programs in Mining Engineering, Safety Science, Naval Architecture, Logistics Management, Civil Engineering, New Energy, Food Nutrition, International Trade, Computer Technology, and MBBS or Mandarin bridge courses. Three Peru-specific compliance rules apply: first, Peru’s unilateral 30-day visa-free policy covers tourism, business, exchange visits, and transit ONLY—formal degree or >180-day study still requires an X1 visa with Admission Notice and JW201/JW202 at the Lima Embassy; second, returning Peruvian graduates must register and recognize foreign degrees through SUNEDU (gob.pe/12433-obtener-reconocimiento-de-grados-y-titulos-universitarios-del-extranjero) with Hague-apostilled Chinese diplomas and CHSI verification; third, medical graduates must additionally satisfy Colegio Médico del Perú (cmp.org.pe) and WDOMS (wdoms.org) standards, while undergraduate CSC applicants should check CSCA rules on csca.cn. Catalog-verified tuition benchmarks include Hunan University of Technology and Business Chinese Language Program at ¥11,000/yr (confirmed), CUMT Safety Science Master at ¥16,200/yr (reference), JUST Naval Architecture Master at ¥20,000/yr (reference), NCEPU New Energy Science Bachelor at ¥22,000/yr (reference), WHUT Mining Engineering Bachelor at ¥24,000/yr (reference), Chongqing University Civil Engineering Bachelor at ¥25,000/yr (confirmed), Jinan University Food Nutrition Bachelor at ¥30,000/yr (reference), Tsinghua University Logistics Engineering Master at ¥30,000/yr (confirmed), Nanjing Medical University MBBS at ¥30,000/yr (confirmed), BUPT Computer Technology Master at ¥32,800/yr (confirmed), and BJUT International Economics and Trade Bachelor at ¥33,000/yr (confirmed).",
  stats: [
    "SUNEDU + PRONABEC",
    "Mining, Port & Energy",
    "X1 Required (>180d)",
    "$0 Portal Fee"
  ],
  statLabels: [
    "Peruvian recognition & grants",
    "APEC / Chancay trade majors",
    "30-day exemption excludes study",
    "Direct .edu.cn / CSC markup"
  ],
  trackComparisonRows: [
    [
      "1. CSC Type A & PRONABEC Reciprocity (Lima)",
      "Peruvian secondary, Bachelor, Master’s, and PhD applicants under bilateral Peru-China calls",
      "Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current cycle notice for airfare rules)",
      "Track pe.china-embassy.gov.cn and gob.pe/pronabec calls, apply on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn"
    ],
    [
      "2. CSC Type B (Direct University Track)",
      "Peruvian graduates targeting Mining, Safety, Port/Naval Engineering, Logistics, New Energy, or Computing",
      "Same CSC package when nominated; $0 submission fee on campuschina.org",
      "Confirm each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B slot limits"
    ],
    [
      "3. Self-Funded Mining, Logistics, Energy & Trade",
      "Applicants financing English-medium engineering, maritime/logistics, agribusiness, or trade degrees",
      "Catalog benchmarks: ¥16,200/yr ref (CUMT Safety MS), ¥20,000/yr ref (JUST Naval MS), ¥22,000/yr ref (NCEPU Energy BS), ¥24,000/yr ref (WHUT Mining BS), ¥25,000/yr confirmed (CQU Civil BS), ¥30,000/yr confirmed (Tsinghua Logistics MS), ¥32,800/yr confirmed (BUPT CS MS), ¥33,000/yr confirmed (BJUT Trade BS)",
      "Ensure your target Chinese university qualifies for SUNEDU foreign degree recognition (gob.pe/12433...) before paying deposits"
    ],
    [
      "4. English MBBS & Mandarin Language Bridge",
      "Medical applicants preparing for CMP collegiation or students starting with a Mandarin foundation year",
      "Catalog benchmarks: ¥11,000/yr confirmed (HUTB Chinese Language), ¥30,000/yr confirmed (NJMU MBBS)",
      "Verify WDOMS listing (wdoms.org), SUNEDU recognition, and Colegio Médico del Perú rules (cmp.org.pe) prior to enrollment"
    ]
  ],
  visaAndJw202Steps: [
    "Verify visa scope first: Peru’s unilateral 30-day visa-free entry policy covers tourism, business, exchange visits, and transit ONLY—formal degree study (>180 days) requires an X1 visa, and <=180-day study requires an X2 visa.",
    "Receive your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your Peruvian passport number, apellidos/nombres, and birth date match verbatim.",
    "Submit the online visa application and upload supporting scans via the official portal (consular.mfa.gov.cn/VISA/) as instructed by the Chinese Embassy in Lima (pe.china-embassy.gov.cn).",
    "Once preliminary online review advances to passport submission status, print the barcoded confirmation page and appear in person at the Consular Section of the Chinese Embassy in Lima (San Isidro) with your passport, Admission Notice, and JW201/JW202.",
    "Within 30 days of arriving in China on an X1 visa, register local residence and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau."
  ],
  antiScamChecklist: [
    "Reject intermediaries claiming Peruvian students can study a degree in China under the 30-day visa-free policy—formal enrollment requires an X1 (or X2) visa with JW201/JW202.",
    "Confirm in advance that your Chinese university and program format meet SUNEDU foreign degree recognition rules (gob.pe/12433-obtener-reconocimiento-de-grados-y-titulos-universitarios-del-extranjero).",
    "For MBBS or health degrees, verify WDOMS listing (wdoms.org) and Colegio Médico del Perú licensing/ENAM prerequisites (cmp.org.pe) before paying deposits.",
    "Monitor bilateral CSC and Peru-China scholarship announcements ONLY on pe.china-embassy.gov.cn, gob.pe/pronabec, campuschina.org, and csca.cn.",
    "Transfer fees and tuition ONLY to the institutional bank account listed on the university’s official .edu.cn domain—never to personal bank accounts or unauthorized brokers.",
    "Keep direct personal control over your campuschina.org credentials, .edu.cn admissions login, registered email, and original JW201/JW202 forms."
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
          "title": "Embassy of the People’s Republic of China in Peru",
          "publisher": "Chinese Embassy in Lima",
          "url": "https://pe.china-embassy.gov.cn/"
    },
    {
          "title": "PRONABEC — National Program of Scholarships and Educational Credit",
          "publisher": "Ministry of Education of Peru",
          "url": "https://www.gob.pe/pronabec"
    },
    {
          "title": "SUNEDU — Recognition of Foreign University Degrees and Titles",
          "publisher": "SUNEDU / GOB.PE",
          "url": "https://www.gob.pe/12433-obtener-reconocimiento-de-grados-y-titulos-universitarios-del-extranjero"
    },
    {
          "title": "Colegio Médico del Perú (CMP)",
          "publisher": "Medical College of Peru",
          "url": "https://cmp.org.pe/"
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      "question": "Can Peruvian citizens study a degree in China using the 30-day visa-free entry policy?",
      "answer": "No. The 30-day unilateral visa exemption for Peruvian ordinary passports applies strictly to tourism, business, family visits, exchange visits, and transit. Academic degrees (>180 days) require an X1 visa with an official Admission Notice and JW201/JW202 filed via the Lima Embassy."
    },
    {
      "question": "How does SUNEDU recognize university degrees earned in China?",
      "answer": "Peruvian graduates apply for foreign degree recognition through SUNEDU’s official procedure on GOB.PE (gob.pe/12433-obtener-reconocimiento-de-grados-y-titulos-universitarios-del-extranjero). Because both Peru and China participate in the Hague Apostille Convention, prepare Hague-apostilled Chinese diplomas, CHSI verification (chsi.com.cn/en/), and certified Spanish translations."
    },
    {
      "question": "What additional checks apply to Peruvian MBBS students studying in China?",
      "answer": "Medical graduates returning to Peru must complete SUNEDU degree recognition and comply with Colegio Médico del Perú (cmp.org.pe) collegiation and national medical exam/SERUMS rules. Always verify WDOMS listing (wdoms.org) before enrolling."
    },
    {
      "question": "How do Peruvian students apply for bilateral China-Peru scholarships?",
      "answer": "Monitor official bilateral calls published by PRONABEC (gob.pe/pronabec) and the Chinese Embassy in Peru (pe.china-embassy.gov.cn), pair them with registration on campuschina.org, and check undergraduate CSCA testing requirements on csca.cn."
    },
    {
      "question": "Which English-taught Mining, Port Logistics, Energy, and Computing programs have verified catalog tuition?",
      "answer": "Catalog-verified benchmarks include CUMT Safety Science Master (¥16,200/yr reference), JUST Naval Architecture Master (¥20,000/yr reference), NCEPU New Energy Science Bachelor (¥22,000/yr reference), WHUT Mining Engineering Bachelor (¥24,000/yr reference), Chongqing University Civil Engineering Bachelor (¥25,000/yr confirmed), Tsinghua University Logistics Engineering Master (¥30,000/yr confirmed), BUPT Computer Technology Master (¥32,800/yr confirmed), and BJUT International Economics and Trade Bachelor (¥33,000/yr confirmed)."
    }
  ],
  alertTargetLabel: "Peru 2027 CSC, PRONABEC, SUNEDU & Lima Visa Updates",
  verifiedPrograms: [
    {
      "programSlug": "gap-wave8-whut-mining-engineering-bachelor-bachelor",
      "universitySlug": "wuhan-university-of-technology",
      "programName": "Mining Engineering (Bachelor's Program)",
      "universityName": "Wuhan University of Technology",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥24,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-mve-ecs-cumt-safety-science-master-master",
      "universitySlug": "china-university-of-mining-and-technology",
      "programName": "Safety Science and Engineering",
      "universityName": "China University of Mining and Technology",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥16,200/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-mve-jzh-just-naval-architecture-master-master",
      "universitySlug": "jiangsu-university-of-science-and-technology",
      "programName": "Naval Architecture and Ocean Engineering",
      "universityName": "Jiangsu University of Science and Technology",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥20,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "tsinghua-university-logistics-engineering-and-management-master",
      "universitySlug": "tsinghua-university",
      "programName": "Logistics Engineering and Management",
      "universityName": "Tsinghua University",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥30,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "chongqing-university-civil-engineering-bachelor",
      "universitySlug": "chongqing-university",
      "programName": "Civil Engineering",
      "universityName": "Chongqing University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-prog-mew-nss-ncepu-new-energy-science-engineering-bachelor-bachelor",
      "universitySlug": "north-china-electric-power-university",
      "programName": "New Energy Science and Engineering",
      "universityName": "North China Electric Power University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥22,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "jinan-university-food-nutrition-and-health-bachelor",
      "universitySlug": "jinan-university",
      "programName": "Food Nutrition and Health",
      "universityName": "Jinan University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥30,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "beijing-university-of-technology-international-economics-and-trade-bache",
      "universitySlug": "beijing-university-of-technology",
      "programName": "International Economics and Trade",
      "universityName": "Beijing University of Technology",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥33,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "bupt-computer-technology-master-english",
      "universitySlug": "beijing-university-of-posts-and-telecommunications",
      "programName": "Computer Technology",
      "universityName": "Beijing University of Posts and Telecommunications",
      "degreeLevel": "master",
      "teachingLanguage": "English",
      "tuitionNote": "¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "nanjing-medical-university-clinical-medicine-mbbs-bachelor",
      "universitySlug": "nanjing-medical-university",
      "programName": "Clinical Medicine (MBBS)",
      "universityName": "Nanjing Medical University",
      "degreeLevel": "bachelor",
      "teachingLanguage": "English",
      "tuitionNote": "¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    },
    {
      "programSlug": "gap-wave8-2-hutb-chinese-language-language",
      "universitySlug": "hunan-university-of-technology-and-business",
      "programName": "Chinese Language Program",
      "universityName": "Hunan University of Technology and Business",
      "degreeLevel": "language",
      "teachingLanguage": "English",
      "tuitionNote": "¥11,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)"
    }
  ],
  preferredUniversitySlugs: [
    "wuhan-university-of-technology",
    "china-university-of-mining-and-technology",
    "jiangsu-university-of-science-and-technology",
    "tsinghua-university",
    "chongqing-university",
    "north-china-electric-power-university",
    "jinan-university",
    "beijing-university-of-technology",
    "beijing-university-of-posts-and-telecommunications",
    "nanjing-medical-university",
    "hunan-university-of-technology-and-business"
  ],
}

export const LATAM_APAC_COUNTRY_PROFILES: Record<
  LatamApacCountrySlug,
  LatamApacCountryProfile
> = {
  philippines: PHILIPPINES_PROFILE,
  turkey: TURKEY_PROFILE,
  brazil: BRAZIL_PROFILE,
  peru: PERU_PROFILE,
}

export const LATAM_APAC_COUNTRY_TRACKS: readonly LatamApacCountryProfile[] =
  LATAM_APAC_COUNTRY_SLUGS.map((slug) => LATAM_APAC_COUNTRY_PROFILES[slug])

export const LATAM_APAC_PREFERRED_UNIVERSITIES: Record<
  LatamApacCountrySlug,
  readonly string[]
> = {
  philippines: PHILIPPINES_PROFILE.preferredUniversitySlugs,
  turkey: TURKEY_PROFILE.preferredUniversitySlugs,
  brazil: BRAZIL_PROFILE.preferredUniversitySlugs,
  peru: PERU_PROFILE.preferredUniversitySlugs,
}

export function getLatamApacCountryProfile(
  slug: string,
): LatamApacCountryProfile | null {
  return (LATAM_APAC_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? LATAM_APAC_COUNTRY_PROFILES[slug as LatamApacCountrySlug]
    : null
}
