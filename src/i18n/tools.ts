import type { LaunchLocale } from './config'
import type {
  AgencyCountryOrRegion,
  AgencyDegreeLevel,
  AgencyTrackChoice,
  CscaMajorCluster,
  EligibilityCitizenship,
  EligibilityFundingTrack,
  EligibilityHighestDegree,
  EligibilityLanguageProficiency,
  EligibilityRuleFlag,
  EligibilityTargetDegree,
  EligibilityVerdict,
  HskDegreeLevel,
  HskMajorCluster,
  HskTeachingLanguage,
} from '@/lib/tools/decision-helpers'

export interface ToolsCopy {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  description: string
  breadcrumbs: {
    home: string
    tools: string
  }
  quickNavLabel: string
  navItems: Array<{ id: string; label: string }>
  shared: {
    officialPortalLink: string
    atlasProfileLink: string
    cscGuideLink: string
    matchToolLink: string
    certaintyLink: string
    referenceCaveatBadge: string
  }
  eligibility: {
    badge: string
    title: string
    subtitle: string
    citizenshipLabel: string
    citizenshipOptions: Record<EligibilityCitizenship, string>
    highestDegreeLabel: string
    highestDegreeOptions: Record<EligibilityHighestDegree, string>
    targetDegreeLabel: string
    targetDegreeOptions: Record<EligibilityTargetDegree, string>
    languageLabel: string
    languageOptions: Record<EligibilityLanguageProficiency, string>
    fundingLabel: string
    fundingOptions: Record<EligibilityFundingTrack, string>
    verdicts: Record<EligibilityVerdict, { label: string; summary: string }>
    routesHeading: string
    routeLabels: Record<string, string>
    flagsHeading: string
    noFlagsLabel: string
    flagLabels: Record<EligibilityRuleFlag, string>
    matchCta: string
  }
  agency: {
    badge: string
    title: string
    subtitle: string
    trackChoiceLabel: string
    trackChoiceOptions: Record<AgencyTrackChoice, string>
    degreeLevelLabel: string
    degreeLevelOptions: Record<AgencyDegreeLevel, string>
    countryLabel: string
    countryOptions: Record<AgencyCountryOrRegion, string>
    universitySearchLabel: string
    universitySearchPlaceholder: string
    recommendedTrackHeading: string
    trackTitles: Record<'type_a' | 'type_b' | 'parallel_warning', string>
    capRuleHeading: string
    capRuleLabels: {
      typeA: string
      typeB: string
    }
    agencySourceHeading: string
    agencySourceLabels: {
      typeA: string
      typeB: string
    }
    countryHintHeading: string
    countryHints: Record<string, string>
    caveatNotice: string
    tableHeading: string
    tableColumns: [string, string, string, string]
    noUniversitiesMatch: string
    codeNotListed: string
  }
  csca: {
    badge: string
    title: string
    subtitle: string
    majorClusterLabel: string
    majorClusterOptions: Record<CscaMajorCluster, string>
    teachingLanguageLabel: string
    teachingLanguageOptions: Record<'English' | 'Chinese', string>
    fundingTrackLabel: string
    fundingTrackOptions: Record<'csc_undergrad' | 'self_funded_undergrad', string>
    requirementHeading: string
    requirementRequired: string
    requirementCheckUni: string
    mandatoryHeading: string
    electiveHeading: string
    languageRuleHeading: string
    englishRuleText: string
    chineseRuleText: string
    reminderHeading: string
    cscReminderText: string
    selfFundedReminderText: string
    subjectLabels: Record<string, string>
  }
  hsk: {
    badge: string
    title: string
    subtitle: string
    degreeLevelLabel: string
    degreeLevelOptions: Record<HskDegreeLevel, string>
    teachingLanguageLabel: string
    teachingLanguageOptions: Record<HskTeachingLanguage, string>
    majorClusterLabel: string
    majorClusterOptions: Record<HskMajorCluster, string>
    admissionHeading: string
    graduationHeading: string
    exemptLabel: string
    levelPrefix: string
    minScorePrefix: string
    notes: Record<string, string>
    warnings: Record<string, string>
  }
  faqsTitle: string
  faqs: Array<{ question: string; answer: string }>
}

const toolsCopyByLocale: Record<LaunchLocale, ToolsCopy> = {
  en: {
    metaTitle: 'Study in China Decision Tools: Eligibility, CSC Type A/B, CSCA & HSK Lookup',
    metaDescription:
      'Interactive applicant decision helpers for studying in China: 5-question eligibility check, CSC Type A vs. Type B & Agency Number lookup, CSCA undergrad subject mapping, and HSK admission vs. graduation dual thresholds.',
    eyebrow: 'Interactive Applicant Tools',
    title: 'China Admissions Decision Suite',
    description:
      'Verify eligibility rules, compare CSC Type A vs. Type B submission limits, map 2026/27 CSCA undergraduate exam subjects, and check HSK admission vs. graduation thresholds before applying.',
    breadcrumbs: {
      home: 'Home',
      tools: 'Decision Tools',
    },
    quickNavLabel: 'Decision tools navigation',
    navItems: [
      { id: 'eligibility-checker', label: '1. Eligibility Check' },
      { id: 'agency-type-ab', label: '2. Type A/B & Agency Code' },
      { id: 'csca-mapping', label: '3. CSCA Subjects' },
      { id: 'hsk-thresholds', label: '4. HSK Dual Threshold' },
      { id: 'professor-outreach-kit', label: '5. Professor Outreach Kit' },
      { id: 'csca-prep-guide', label: '6. CSCA 2026/27 Prep Guide' },
    ],
    shared: {
      officialPortalLink: 'Admissions Portal',
      atlasProfileLink: 'Atlas Profile',
      cscGuideLink: 'CSC 2027 Deadlines & Rules',
      matchToolLink: 'Open AI Program Match',
      certaintyLink: 'See Pricing & Plans',
      referenceCaveatBadge: 'Verify on .edu.cn',
    },
    eligibility: {
      badge: 'Tool 01 · 5-Question Check',
      title: 'Applicant Eligibility Self-Checker',
      subtitle:
        'Check MOE nationality Document No. 12 rules, degree progression, CSCA exam requirements, and realistic funding routes in seconds.',
      citizenshipLabel: '1. Citizenship & passport background',
      citizenshipOptions: {
        foreign_passport: 'Non-Chinese citizen holding a valid foreign passport',
        former_chinese_or_dual: 'Former Chinese citizen or parent(s) Chinese citizens settled abroad',
      },
      highestDegreeLabel: '2. Highest completed (or graduating) credential',
      highestDegreeOptions: {
        high_school: 'High school diploma / equivalent',
        bachelor: 'Bachelor’s degree',
        master: 'Master’s degree',
      },
      targetDegreeLabel: '3. Target study level in China',
      targetDegreeOptions: {
        bachelor: 'Bachelor’s / MBBS degree',
        master: 'Master’s degree',
        doctorate: 'Doctorate (PhD)',
        chinese_language: 'Non-degree Chinese language / foundation year',
      },
      languageLabel: '4. Current language proficiency',
      languageOptions: {
        english_certified: 'IELTS / TOEFL / official English-medium proof ready',
        english_pending: 'English-taught preferred (score still pending)',
        hsk_4: 'HSK Level 4 (180+)',
        hsk_5_plus: 'HSK Level 5 or 6 (180–210+)',
        hsk_below_4: 'Below HSK 4 / beginner Chinese',
      },
      fundingLabel: '5. Target funding preference',
      fundingOptions: {
        csc_full: 'Full CSC Scholarship (tuition + dorm + stipend)',
        provincial_or_uni: 'Provincial / University tuition waiver or partial scholarship',
        self_funded_budget: 'Self-funded on a budget (≤ ¥25,000/year tuition)',
        self_funded_flexible: 'Self-funded (flexible budget / top-ranked cities)',
      },
      verdicts: {
        eligible_strong: {
          label: 'Strong Direct Eligibility',
          summary: 'Your profile satisfies core baseline eligibility for direct university or scholarship applications.',
        },
        eligible_conditional: {
          label: 'Eligible With Specific Action Items',
          summary: 'You meet core degree progression, but must clear the flagged exam, language, or pre-admission steps below.',
        },
        action_required_citizenship: {
          label: 'Verify MOE Document No. 12 Nationality Rule',
          summary:
            'Former Chinese citizens and applicants with Chinese citizen parent(s) must prove 4+ years holding a foreign passport and 2+ years actual residence abroad before April 30 of the admission year.',
        },
        action_required_prereq: {
          label: 'Degree Progression Mismatch',
          summary:
            'Your selected target degree requires a higher completed credential than currently selected. Adjust your target level or prepare a bridging credential.',
        },
      },
      routesHeading: 'Recommended application routes',
      routeLabels: {
        csc_type_a_bilateral: 'CSC Type A (Embassy / Country Dispatch)',
        csc_type_b_university: 'CSC Type B (Direct University Program — 1 slot)',
        csca_undergrad_prep: 'CSCA Undergraduate Exam Track',
        provincial_freshman_waiver: 'Provincial / Municipal Freshman Tuition Waiver',
        university_fellowship: 'University President / Departmental Fellowship',
        provincial_government_scholarship: 'Provincial Government Scholarship',
        university_tuition_waiver: 'University Freshman / Merit Tuition Waiver',
        self_funded_english_track: 'Self-Funded English-Taught Track',
        self_funded_chinese_track: 'Self-Funded Chinese-Taught Track',
        tier2_city_value_universities: 'Value Tier-2 Cities (Xi’an, Wuhan, Nanjing, Chengdu)',
        direct_university_portal: 'Direct .edu.cn University Admissions Portal ($0 agent markup)',
        chinese_language_prep: '1-Year Chinese Language / Pre-University Program',
        clec_teacher_scholarship: 'International Chinese Language Teachers Scholarship (CLEC)',
        self_funded_language_year: 'Self-Funded Chinese Immersion Year',
      },
      flagsHeading: 'Key rule checks & alerts',
      noFlagsLabel: 'No blocking eligibility flags detected for this combination.',
      flagLabels: {
        csca_mandatory_csc_undergrad:
          'CSCA exam mandatory for 2026/27+ CSC undergraduate applicants — verify required subjects on your target university .edu.cn portal.',
        citizenship_4yr_foreign_rule:
          'MOE Document No. 12 (2020) applies: prepare 4+ years of passport history and entry/exit stamps showing ≥ 2 years residence abroad in the past 4 years.',
        degree_progression_mismatch:
          'Master’s programs require a Bachelor’s degree; PhD programs require a Master’s degree prior to enrollment.',
        hsk_upgrade_needed:
          'Current Chinese level is below most direct degree thresholds — consider an English-taught program or a 1-year Chinese foundation track.',
        supervisor_letter_recommended:
          'For CSC Master’s/PhD Type B applications, securing a professor acceptance letter significantly strengthens university nomination.',
      },
      matchCta: 'View Matching Programs Now',
    },
    agency: {
      badge: 'Tool 02 · CSC Submission Rules',
      title: 'CSC Type A vs. Type B & Agency Number Helper',
      subtitle:
        'Avoid invalidating your sole Type B application. Understand submission caps and look up reference 5-digit university codes.',
      trackChoiceLabel: 'Intended CSC submission track',
      trackChoiceOptions: {
        unsure: 'Not sure yet — recommend Type A or Type B',
        type_a: 'CSC Type A (Embassy / Home-country dispatch)',
        type_b: 'CSC Type B (Direct University Program)',
      },
      degreeLevelLabel: 'Degree level',
      degreeLevelOptions: {
        bachelor: 'Bachelor’s',
        master: 'Master’s',
        doctorate: 'Doctorate (PhD)',
      },
      countryLabel: 'Nationality / dispatch region',
      countryOptions: {
        pakistan: 'Pakistan (HEC / Embassy)',
        thailand: 'Thailand',
        vietnam: 'Vietnam',
        indonesia: 'Indonesia',
        bangladesh: 'Bangladesh',
        africa_central_asia: 'Africa / Central Asia',
        other: 'Other country / region',
      },
      universitySearchLabel: 'Search verified catalog university (name, slug, or 5-digit code)',
      universitySearchPlaceholder: 'e.g. Tsinghua, Zhejiang, 10003, Xi’an...',
      recommendedTrackHeading: 'Recommended strategy',
      trackTitles: {
        type_a: 'CSC Type A — Bilateral / Embassy Dispatch',
        type_b: 'CSC Type B — Direct University Program',
        parallel_warning: 'Verify Undergrad Type B Eligibility First',
      },
      capRuleHeading: 'Application cap rule',
      capRuleLabels: {
        typeA: '2–3 school preferences via your home country embassy or dispatch authority.',
        typeB: 'Strictly 1 active university application in CSC Type B per cycle.',
      },
      agencySourceHeading: 'Where to obtain the official 5-digit Agency Number',
      agencySourceLabels: {
        typeA: 'Your home country’s Chinese Embassy / national dispatch portal (e.g. HEC Pakistan).',
        typeB: 'Target university’s .edu.cn international admissions notice (never an unverified agent list).',
      },
      countryHintHeading: 'Regional dispatch note',
      countryHints: {
        dispatch_hint_pakistan:
          'Pakistan HEC Type A seats (~61–75 annually) close early (Dec–Jan). Strong Master’s/PhD candidates often hedge with 1 strategic Type B university + provincial waivers.',
        dispatch_hint_thailand:
          'Thai applicants frequently combine CSC Type A/B nominations with university tuition waivers or self-funded English/Chinese business & engineering tracks.',
        dispatch_hint_vietnam:
          'Check Vietnam MOET / Chinese Embassy Type A bilateral notices early; Master’s/PhD candidates can target 1 direct Type B slot with a supervisor letter.',
        dispatch_hint_indonesia:
          'Indonesian applicants can pair embassy Type A schedules with direct Type B postgraduate applications or university/provincial scholarships.',
        dispatch_hint_bangladesh:
          'Bangladesh Embassy Type A quotas are highly competitive; Master’s/PhD applicants should target 1 well-matched Type B university with early professor outreach.',
        dispatch_hint_africa_central_asia:
          'Verify whether your Ministry of Education routes nominations through Type A before locking your sole Type B university slot on campuschina.org.',
        dispatch_hint_general:
          'Confirm Type A dispatch deadlines with your local Chinese Embassy and compare against direct university Type B deadlines (typically Jan–Mar).',
      },
      caveatNotice:
        'Reference code — confirm exact 2027 CSC Type B Agency Number in the university’s .edu.cn notice before submitting your sole Type B slot.',
      tableHeading: 'Catalog universities & reference MOE 5-digit codes',
      tableColumns: ['University', 'Reference Code', 'Official Portal', 'Atlas Profile'],
      noUniversitiesMatch: 'No matching catalog universities found. Try another keyword or code.',
      codeNotListed: 'Check .edu.cn notice',
    },
    csca: {
      badge: 'Tool 03 · 2026/27 Undergrad Exam',
      title: 'CSCA Subject Mapping Lookup',
      subtitle:
        'Grounded in official 2026/27 university CSCA notices (including Beihang, SJTU, and GDUFS). Map mandatory papers and exam language rules.',
      majorClusterLabel: 'Intended undergraduate major cluster',
      majorClusterOptions: {
        stem_engineering_cs: 'Engineering, Computer Science & AI',
        medicine_life_sciences: 'Clinical Medicine (MBBS) & Life Sciences',
        economics_business: 'Economics, Finance & Management',
        humanities_arts_law: 'Humanities, Arts, Design & Law',
      },
      teachingLanguageLabel: 'Program teaching language',
      teachingLanguageOptions: {
        English: 'English-taught program',
        Chinese: 'Chinese-taught program',
      },
      fundingTrackLabel: 'Undergraduate funding track',
      fundingTrackOptions: {
        csc_undergrad: 'CSC Scholarship undergraduate applicant',
        self_funded_undergrad: 'Self-funded / university scholarship applicant',
      },
      requirementHeading: 'CSCA requirement status',
      requirementRequired: 'Mandatory for CSC Undergraduate Admission (2026/27+)',
      requirementCheckUni: 'Check Target University Notice (Increasingly Required at Top C9/985/211 Schools)',
      mandatoryHeading: 'Mandatory CSCA subjects',
      electiveHeading: 'Track-specific / elective subjects',
      languageRuleHeading: 'Exam paper language rule',
      englishRuleText:
        'English-taught programs require Mathematics and science subjects tested in English; verify whether your school also expects proof of English proficiency.',
      chineseRuleText:
        'Chinese-taught programs require Chinese-language exam papers plus Professional Chinese (Science & Engineering or Arts & Humanities paper).',
      reminderHeading: 'Official notice verification reminder',
      cscReminderText:
        'Per 2026/27 official notices (e.g. Beihang, SJTU, GDUFS), CSC undergraduate candidates must hold valid CSCA scores before formal admission.',
      selfFundedReminderText:
        'Several leading universities (such as SJTU and Beihang) require CSCA scores even for self-funded undergraduates by June 2027. Always confirm on the university’s .edu.cn brochure.',
      subjectLabels: {
        Mathematics: 'Mathematics',
        'Professional Chinese (Science & Engineering)': 'Professional Chinese (Science & Engineering · 理科中文)',
        'Professional Chinese (Arts & Humanities)': 'Professional Chinese (Arts & Humanities · 文科中文)',
        Physics: 'Physics',
        'Chemistry (required for Materials, Chemical & Energy tracks)': 'Chemistry (required for Materials, Chemical & Energy majors)',
        'Chemistry': 'Chemistry',
        'Physics or Biology (confirm target MBBS / Life Sciences syllabus)': 'Physics or Biology (confirm target MBBS / Life Sciences syllabus)',
        'Mathematics-only core at most universities (verify quantitative economics rules)': 'Mathematics-only core at most schools (verify quantitative economics rules)',
        'Chinese Reading & Writing (Arts/Humanities CSCA paper)': 'Chinese Reading & Writing (Arts/Humanities CSCA paper)',
        'No Physics or Chemistry; check university interview or portfolio rules': 'No Physics or Chemistry; check interview or portfolio rules',
      },
    },
    hsk: {
      badge: 'Tool 04 · MOE Quality Standards',
      title: 'HSK Admission vs. Graduation Dual-Threshold Lookup',
      subtitle:
        'Many English-taught students are surprised that HSK 4 is required before graduation even when HSK 0 is needed at admission. Compare both gates.',
      degreeLevelLabel: 'Degree level',
      degreeLevelOptions: {
        bachelor: 'Bachelor’s / MBBS',
        master: 'Master’s',
        doctorate: 'Doctorate (PhD)',
      },
      teachingLanguageLabel: 'Teaching language',
      teachingLanguageOptions: {
        English: 'English-taught',
        Chinese: 'Chinese-taught',
        Bilingual: 'Bilingual (Chinese + English)',
      },
      majorClusterLabel: 'Major cluster',
      majorClusterOptions: {
        stem_engineering_cs: 'STEM, Engineering & Computer Science',
        medicine_mbbs: 'Medicine / MBBS',
        humanities_arts_law_business: 'Humanities, Law, Business & Arts',
        chinese_language_tcsol: 'Chinese Language & TCSOL',
      },
      admissionHeading: 'At admission (application gate)',
      graduationHeading: 'Before graduation (degree award gate)',
      exemptLabel: 'HSK not required at entry (English proof required)',
      levelPrefix: 'HSK Level',
      minScorePrefix: 'Min. score',
      notes: {
        english_admission_hsk_exempt:
          'Submit IELTS (typically 6.0–6.5), TOEFL (80+), or approved English-medium proof instead of HSK.',
        english_bachelor_graduation_hsk4:
          'Per China MOE Quality Standards, English-taught undergraduates must pass HSK Level 4 before receiving their diploma.',
        english_mbbs_graduation_hsk4:
          'English-taught MBBS students must reach HSK Level 4 before clinical hospital internships and graduation.',
        english_postgrad_graduation_hsk3:
          'Per China MOE Quality Standards, English-taught Master’s and PhD graduates must pass at least HSK Level 3.',
        bilingual_admission_hsk4_plus_english:
          'Bilingual programs generally expect HSK 4 (180+) alongside IELTS/TOEFL readiness.',
        bilingual_graduation_hsk:
          'Expect HSK 4 (Bachelor’s) or HSK 5 (Master’s/PhD) exit verification depending on dissertation language.',
        chinese_humanities_bachelor_hsk5_180:
          'Chinese-taught Humanities, Law, and Business Bachelor’s tracks typically require HSK 5 ≥ 180 (some top schools ask 210+).',
        chinese_humanities_postgrad_hsk5_210:
          'Chinese-taught Humanities/TCSOL Master’s and PhD tracks commonly require HSK 5 ≥ 210 or HSK 6 ≥ 180.',
        chinese_stem_bachelor_hsk4_180:
          'Standard MOE baseline is HSK 4 ≥ 180 for Chinese-taught STEM/MBBS Bachelor’s (top 985 schools like SJTU may require HSK 5 ≥ 200).',
        chinese_stem_postgrad_hsk5_180:
          'Chinese-taught STEM/Medical Master’s and PhD programs typically require HSK 5 ≥ 180 at admission.',
        chinese_degree_graduation_hsk5:
          'Expect HSK 5 graduation proficiency plus thesis defense in Chinese.',
        chinese_advanced_graduation_hsk6:
          'Expect HSK 5–6 graduation proficiency plus full Chinese academic thesis defense.',
      },
      warnings: {
        warning_english_bachelor_hsk4_graduation_surprise:
          'Common surprise: zero HSK at admission does NOT mean zero Chinese for graduation. Plan 2–3 semesters of structured Chinese study to clear HSK 4 before senior year.',
        warning_english_postgrad_hsk3_graduation_mandate:
          'Mandatory graduation rule: even fully English-taught Master’s/PhD students must complete compulsory Chinese language courses and reach HSK 3 before graduation.',
        warning_bilingual_dual_language_proof:
          'Verify whether your bilingual track requires both HSK and English score certificates at the application deadline.',
        warning_chinese_top_uni_higher_hsk:
          'Top C9/985 universities (e.g. Peking, Tsinghua, Fudan, SJTU, Xiamen) frequently raise admission minimums to HSK 5 (200–210) or HSK 6.',
      },
    },
    faqsTitle: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'Can I apply for both CSC Type A and CSC Type B in the same year?',
        answer:
          'Within CSC Type B you may submit only 1 active university application at a time, and CSC rules prohibit holding duplicate nominations across Type A and Type B in the same cycle. Use the Type A/B helper above before locking your Agency Number on campuschina.org.',
      },
      {
        question: 'Where do I verify a university’s exact 5-digit CSC Type B Agency Number?',
        answer:
          'Always confirm the 5-digit Agency Number directly on the university’s official .edu.cn international admissions notice or on campuschina.org. Reference codes shown in decision helpers are starting points only.',
      },
      {
        question: 'Who must take the CSCA exam in 2026/27?',
        answer:
          'All CSC undergraduate scholarship applicants from 2026/27 onward must sit the CSCA subjects specified by their major (typically Mathematics plus Science/Arts subjects in the program’s teaching language), and several leading universities also require CSCA for self-funded undergraduates.',
      },
      {
        question: 'Do English-taught MBBS or Bachelor’s students really need HSK 4 to graduate?',
        answer:
          'Yes. Under the Ministry of Education’s Quality Standards for International Students in Higher Education, graduates of English-taught undergraduate programs (including MBBS) must achieve at least HSK Level 4 before degree conferral, and English-taught Master’s/PhD graduates must achieve HSK Level 3.',
      },
    ],
  },

  zh: {
    metaTitle: '留学中国决策工具箱：资格自测、CSC Type A/B、CSCA 科目与 HSK 双门槛查询',
    metaDescription:
      '四大交互式申请决策工具：5 问资格自测、CSC Type A/B 限报与机构代码查询、2026/27 本科 CSCA 必考科目映射、HSK 入学与毕业双门槛对照。',
    eyebrow: '交互式申请决策工具',
    title: '中国高校申请决策工具箱',
    description:
      '提交网申前一键核对 MOE 国籍资格、CSC Type A 与 Type B 限报规则、2026/27 本科 CSCA 必考科目以及 HSK 入学与毕业双门槛。',
    breadcrumbs: {
      home: '首页',
      tools: '决策工具',
    },
    quickNavLabel: '决策工具快速导航',
    navItems: [
      { id: 'eligibility-checker', label: '1. 资格自测' },
      { id: 'agency-type-ab', label: '2. Type A/B 与机构代码' },
      { id: 'csca-mapping', label: '3. CSCA 必考科目' },
      { id: 'hsk-thresholds', label: '4. HSK 双门槛' },
      { id: 'professor-outreach-kit', label: '5. 导师套磁信模板库' },
      { id: 'csca-prep-guide', label: '6. CSCA 2026/27 备考指南' },
    ],
    shared: {
      officialPortalLink: '招生官网',
      atlasProfileLink: '院校档案',
      cscGuideLink: 'CSC 2027 截止与规则',
      matchToolLink: '前往 AI 选校匹配',
      certaintyLink: '查看套餐与定价',
      referenceCaveatBadge: '以 .edu.cn 简章为准',
    },
    eligibility: {
      badge: '工具 01 · 5 问资格自测',
      title: '申请资格 5 问自测器',
      subtitle: '快速排查教育部教外函〔2020〕12 号国籍条款、学历衔接、本科 CSCA 要求与可行资助通道。',
      citizenshipLabel: '1. 国籍与护照背景',
      citizenshipOptions: {
        foreign_passport: '非中国籍公民，持有效外国普通护照',
        former_chinese_or_dual: '原中国公民或父母双方/一方为中国公民并定居海外者',
      },
      highestDegreeLabel: '2. 当前最高已获（或应届将获）学历',
      highestDegreeOptions: {
        high_school: '高中毕业或同等学历',
        bachelor: '大学本科 / 学士学位',
        master: '硕士研究生 / 硕士学位',
      },
      targetDegreeLabel: '3. 目标赴华攻读层次',
      targetDegreeOptions: {
        bachelor: '本科 / 临床医学 MBBS',
        master: '硕士学位',
        doctorate: '博士学位（PhD）',
        chinese_language: '非学历汉语进修 / 预科一年',
      },
      languageLabel: '4. 当前语言成绩与基础',
      languageOptions: {
        english_certified: '已具备雅思 / 托福或英文授课证明',
        english_pending: '意向英文授课（语言成绩暂未考出）',
        hsk_4: 'HSK 4 级（180 分及以上）',
        hsk_5_plus: 'HSK 5 级或 6 级（180–210+）',
        hsk_below_4: '低于 HSK 4 级或零基础中文',
      },
      fundingLabel: '5. 预算与奖学金偏好',
      fundingOptions: {
        csc_full: 'CSC 中国政府全额奖学金（免学费+住宿+月津贴）',
        provincial_or_uni: '省政府 / 校级学费减免或部分奖学金',
        self_funded_budget: '高性价比自费（学费 ≤ ¥25,000/年）',
        self_funded_flexible: '自费申请（预算充足 / 目标一线强校）',
      },
      verdicts: {
        eligible_strong: {
          label: '基础资格匹配良好',
          summary: '你的学历与语言基础符合直申目标高校或奖学金项目的核心门槛。',
        },
        eligible_conditional: {
          label: '符合基础条件，需补齐关键节点',
          summary: '学历衔接无碍，但请在截止日前完成下方标注的语言、CSCA 考试或前置确认事项。',
        },
        action_required_citizenship: {
          label: '须重点核验教外函〔2020〕12 号国籍条款',
          summary:
            '涉原中国籍或父母中国籍申请者，须满足持有效外国护照 4 年（含）以上，且最近 4 年（截至入学年 4 月 30 日）在外国实际居住 2 年以上。',
        },
        action_required_prereq: {
          label: '学历前置条件不匹配',
          summary: '申请硕士须具备学士学位，申请博士须具备硕士学位。请调整目标学位层次或先完成前置学历。',
        },
      },
      routesHeading: '推荐申请路径',
      routeLabels: {
        csc_type_a_bilateral: 'CSC Type A（驻外使馆/本国派出机构通道）',
        csc_type_b_university: 'CSC Type B（高校自主招生通道·限报 1 所）',
        csca_undergrad_prep: 'CSCA 本科统一测试备考通道',
        provincial_freshman_waiver: '省/市政府新生学费减免奖学金',
        university_fellowship: '高校校长奖学金 / 院系专项资助',
        provincial_government_scholarship: '省级政府外国留学生奖学金',
        university_tuition_waiver: '大学新生奖学金 / 学费减免',
        self_funded_english_track: '全英文授课自费直申通道',
        self_funded_chinese_track: '中文授课自费直申通道',
        tier2_city_value_universities: '高性价比二线名校（西安/武汉/南京/成都）',
        direct_university_portal: '高校 .edu.cn 官网零中介直申通道',
        chinese_language_prep: '1 年制汉语进修 / 本科预科项目',
        clec_teacher_scholarship: '国际中文教师奖学金（语合中心 CLEC）',
        self_funded_language_year: '自费汉语强化进修学年',
      },
      flagsHeading: '关键规则提示',
      noFlagsLabel: '当前组合未触发阻碍性规则警告。',
      flagLabels: {
        csca_mandatory_csc_undergrad:
          '2026/27 起申请 CSC 本科项目须具备有效 CSCA 成绩，请提前在目标高校 .edu.cn 简章核对必考科目。',
        citizenship_4yr_foreign_rule:
          '适用教育部 12 号文：请备齐连续 4 年以上护照记录及近 4 年境外居住满 2 年的出入境签章凭证。',
        degree_progression_mismatch:
          '目标学位高于当前前置学历允许范围：硕博申请须逐级持有本科/硕士毕业及学位证书。',
        hsk_upgrade_needed:
          '当前汉语水平低于多数中文授课学位直录线，建议优先评估英文授课项目或先读 1 年预科/汉语进修。',
        supervisor_letter_recommended:
          '申请 CSC 硕博 Type B 时，提前联系导师并获取预接收函能显著提升校内遴选通过率。',
      },
      matchCta: '带入条件立即匹配项目',
    },
    agency: {
      badge: '工具 02 · CSC 申报策略',
      title: 'CSC Type A / Type B 与机构代码查询器',
      subtitle: '避免误占唯一的 Type B 志愿名额。厘清限报数量差异，并检索目录内高校的 5 位参考机构代码。',
      trackChoiceLabel: '计划申报的 CSC 类别',
      trackChoiceOptions: {
        unsure: '暂不确定 — 由系统推荐 Type A 或 Type B',
        type_a: 'CSC Type A（国别双边/驻外使馆推荐）',
        type_b: 'CSC Type B（中国高校自主招生项目）',
      },
      degreeLevelLabel: '目标攻读学位',
      degreeLevelOptions: {
        bachelor: '本科（Bachelor）',
        master: '硕士（Master）',
        doctorate: '博士（PhD）',
      },
      countryLabel: '国籍 / 派出地区',
      countryOptions: {
        pakistan: '巴基斯坦（HEC / 使馆）',
        thailand: '泰国',
        vietnam: '越南',
        indonesia: '印度尼西亚',
        bangladesh: '孟加拉国',
        africa_central_asia: '非洲 / 中亚国家',
        other: '其他国家与地区',
      },
      universitySearchLabel: '检索目录高校（中英文校名、slug 或 5 位代码）',
      universitySearchPlaceholder: '例如：清华大学、Zhejiang、10003、北航...',
      recommendedTrackHeading: '建议申报策略',
      trackTitles: {
        type_a: 'CSC Type A — 使馆/国别双边项目',
        type_b: 'CSC Type B — 高校自主招生项目',
        parallel_warning: '请先核实本科是否开放 Type B 自主招生',
      },
      capRuleHeading: '官方限报规则',
      capRuleLabels: {
        typeA: '通常可通过本国派出机构或驻外使馆填报 2–3 所意向院校。',
        typeB: '同一申请周期内，CSC Type B 仅允许 1 个在审高校志愿。',
      },
      agencySourceHeading: '5 位机构代码（Agency Number）官方来源',
      agencySourceLabels: {
        typeA: '本国教育部/派出机构或中国驻当地使馆发布的专属代码（如巴基斯坦 HEC）。',
        typeB: '目标接收高校国际教育学院 .edu.cn 2027 简章公布的 5 位学校代码。',
      },
      countryHintHeading: '地区派出提醒',
      countryHints: {
        dispatch_hint_pakistan:
          '巴基斯坦 HEC Type A 配额仅约 61–75 人且通常 12–1 月早早截止；硕博申请者建议同步重点准备 1 所高匹配 Type B 高校或省级奖学金。',
        dispatch_hint_thailand:
          '泰国申请者除关注使馆推荐外，常结合高校学费减免或高性价比自费商科/工科/医学直申通道。',
        dispatch_hint_vietnam:
          '请留意越南教育培训部与中国驻越使馆 Type A 开放节点；硕博生可围绕 1 所目标高校的导师套磁冲刺 Type B。',
        dispatch_hint_indonesia:
          '印尼申请者可对比驻印尼使馆 Type A 与高校自主 Type B 硕博名额，并搭配省校奖学金保底。',
        dispatch_hint_bangladesh:
          '孟加拉国 Type A 名额竞争激烈，建议硕博申请者尽早联系导师争取 Type B 自主招生预录取。',
        dispatch_hint_africa_central_asia:
          '在 campuschina.org 锁定唯一的 Type B 志愿前，请先向本国教育部或使馆确认 Type A 选拔时间表。',
        dispatch_hint_general:
          '请核对驻外使馆 Type A 截止时间与目标高校 Type B（多集中在 1–3 月）截止日期，切勿重复占位。',
      },
      caveatNotice:
        '以下 5 位代码仅供参考——提交唯一的 CSC Type B 志愿前，请务必在目标高校 .edu.cn 2027 最新招生简章中二次核对！',
      tableHeading: '目录高校及 5 位参考机构代码',
      tableColumns: ['高校名称', '参考代码', '官方招生入口', 'Atlas 院校页'],
      noUniversitiesMatch: '未检索到匹配高校，请尝试更换中英文关键词或代码。',
      codeNotListed: '请查学校 .edu.cn 简章',
    },
    csca: {
      badge: '工具 03 · 2026/27 本科新规',
      title: 'CSCA 本科考核科目映射查询',
      subtitle: '基于北航、上海交大、广外等高校 2026/27 官方 CSCA 简章数据，核对必考科目、选考科目及试卷语种要求。',
      majorClusterLabel: '目标本科专业大类',
      majorClusterOptions: {
        stem_engineering_cs: '工学、计算机科学与人工智能',
        medicine_life_sciences: '临床医学（MBBS）与生命科学',
        economics_business: '经济、金融与工商管理',
        humanities_arts_law: '人文社科、艺术设计与法学',
      },
      teachingLanguageLabel: '项目授课语言',
      teachingLanguageOptions: {
        English: '英文授课项目',
        Chinese: '中文授课项目',
      },
      fundingTrackLabel: '本科资助类型',
      fundingTrackOptions: {
        csc_undergrad: 'CSC 奖学金本科申请者',
        self_funded_undergrad: '自费 / 校级奖学金本科申请者',
      },
      requirementHeading: 'CSCA 考核要求状态',
      requirementRequired: 'CSC 本科项目必考要求（2026/27 起正式施行）',
      requirementCheckUni: '须核对目标高校简章（部分 C9/985/211 高校自费本科亦已纳入必交范围）',
      mandatoryHeading: '核心必考科目',
      electiveHeading: '专业方向加试 / 选考科目',
      languageRuleHeading: '试卷语种规定',
      englishRuleText: '英文授课项目须选择英文语种试卷参加数学及理工测试；同时按要求提交英语水平证明。',
      chineseRuleText: '中文授课项目须选择中文语种试卷，并按专业大类加考专业中文（理科中文或文科中文）。',
      reminderHeading: '官方简章核验提示',
      cscReminderText: '依据北航、上海交大、广外等校 2026/27 简章，CSC 本科申请者须在正式录取前提交有效 CSCA 成绩单。',
      selfFundedReminderText: '上海交大、北航等重点高校对自费本科亦明确要求 CSCA 成绩（部分预录取须于 2027 年 6 月前补交），报考前请务必查阅官网。',
      subjectLabels: {
        Mathematics: '数学（Mathematics）',
        'Professional Chinese (Science & Engineering)': '专业中文（理科中文）',
        'Professional Chinese (Arts & Humanities)': '专业中文（文科中文）',
        Physics: '物理（Physics）',
        'Chemistry (required for Materials, Chemical & Energy tracks)': '化学（材料、化工、能源等专业通常必考）',
        Chemistry: '化学（Chemistry）',
        'Physics or Biology (confirm target MBBS / Life Sciences syllabus)': '物理或生物（请核对目标医学院具体考试大纲）',
        'Mathematics-only core at most universities (verify quantitative economics rules)': '多数经管类以数学为核心（部分量化经济方向须加核选考说明）',
        'Chinese Reading & Writing (Arts/Humanities CSCA paper)': '文科中文阅读与写作能力测试',
        'No Physics or Chemistry; check university interview or portfolio rules': '免考物理化学；请重点核对高校面试或作品集要求',
      },
    },
    hsk: {
      badge: '工具 04 · 教育部质量规范',
      title: 'HSK 入学门槛 vs. 毕业门槛双维查询',
      subtitle: '很多英文授课本科生误以为无需学汉语——依据中国教育部规范，入学免 HSK 并不等于毕业免 HSK。',
      degreeLevelLabel: '学历层次',
      degreeLevelOptions: {
        bachelor: '本科 / MBBS',
        master: '硕士',
        doctorate: '博士（PhD）',
      },
      teachingLanguageLabel: '项目授课语言',
      teachingLanguageOptions: {
        English: '全英文授课',
        Chinese: '中文授课',
        Bilingual: '中英双语授课',
      },
      majorClusterLabel: '专业类别',
      majorClusterOptions: {
        stem_engineering_cs: '理工科与计算机',
        medicine_mbbs: '医学 / MBBS',
        humanities_arts_law_business: '人文、法学、商科与艺术',
        chinese_language_tcsol: '汉语言与国际中文教育',
      },
      admissionHeading: '入学申请门槛（网申阶段）',
      graduationHeading: '毕业授位门槛（离校阶段）',
      exemptLabel: '入学免交 HSK（须提供合格英文成绩）',
      levelPrefix: 'HSK',
      minScorePrefix: '最低参考分',
      notes: {
        english_admission_hsk_exempt: '入学阶段提交雅思（多为 6.0–6.5）、托福（80+）或英文授课证明即可，通常免交 HSK。',
        english_bachelor_graduation_hsk4: '依据《来华留学生高等教育质量规范》，英文授课本科生毕业前汉语能力须至少达到 HSK 4 级。',
        english_mbbs_graduation_hsk4: '英文授课临床医学 MBBS 学生进入医院临床实习及毕业前，通常必须通过 HSK 4 级。',
        english_postgrad_graduation_hsk3: '依据《来华留学生高等教育质量规范》，英文授课硕博研究生毕业前须至少达到 HSK 3 级并修满汉语学分。',
        bilingual_admission_hsk4_plus_english: '双语项目通常要求兼具 HSK 4 级（180+）与相应的英语能力证明。',
        bilingual_graduation_hsk: '毕业阶段按论文撰写语种与培养方案，一般要求达到 HSK 4 级（本科）或 HSK 5 级（硕博）。',
        chinese_humanities_bachelor_hsk5_180: '中文授课人文、法学与商科本科常见要求 HSK 5 级 ≥ 180 分（部分名校要求 210 分及以上）。',
        chinese_humanities_postgrad_hsk5_210: '中文授课人文社科及国际中文教育硕博常要求 HSK 5 级 ≥ 210 分或 HSK 6 级 ≥ 180 分。',
        chinese_stem_bachelor_hsk4_180: '中文授课理工科与医学本科基准线一般为 HSK 4 级 ≥ 180 分（如上海交大等部分 985 高校要求 HSK 5 级 ≥ 200 分）。',
        chinese_stem_postgrad_hsk5_180: '中文授课理工科与医学硕博入学一般要求 HSK 5 级 ≥ 180 分。',
        chinese_degree_graduation_hsk5: '毕业须达到 HSK 5 级以上专业语言能力并用中文完成毕业论文答辩。',
        chinese_advanced_graduation_hsk6: '毕业通常要求达到 HSK 5–6 级水平并独立完成中文学术学位论文答辩。',
      },
      warnings: {
        warning_english_bachelor_hsk4_graduation_surprise:
          '高频踩坑提醒：英文授课“零 HSK 入学”不代表“免考 HSK 毕业”！建议大一大二有计划地修读中文课程，在进入高年级或临床实习前拿下 HSK 4 级。',
        warning_english_postgrad_hsk3_graduation_mandate:
          '毕业硬性规范：全英文授课硕士及博士同样须完成必修汉语课程，并在毕业前通过 HSK 3 级。',
        warning_bilingual_dual_language_proof:
          '双语项目请逐项核对网申截止前是否须同时上传 HSK 与雅思/托福双证书。',
        warning_chinese_top_uni_higher_hsk:
          '北大、清华、复旦、上交、厦大等头部高校常上调中文授课录取线至 HSK 5 级（200–210 分）或 HSK 6 级。',
      },
    },
    faqsTitle: '常见问题解答',
    faqs: [
      {
        question: '同一申请年度可以同时提交 CSC Type A 和 Type B 吗？',
        answer:
          'CSC Type B 同一时间仅允许 1 个在审高校志愿，且官方规定不得在同一周期通过多个通道重复获批。在 campuschina.org 锁定 5 位机构代码前，请先使用本页的 Type A/B 向导确认最佳主申路径。',
      },
      {
        question: '5 位 CSC Type B 机构代码（Agency Number）去哪里核实最准确？',
        answer:
          '务必以目标大学国际处 `.edu.cn` 官网当年招生简章或 `campuschina.org` 官方系统查询结果为准。本工具显示的 5 位代码仅供快速检索参考。',
      },
      {
        question: '2026/27 申请本科一定要考 CSCA 吗？',
        answer:
          '自 2026/27 周期起，所有申请 CSC 中国政府奖学金本科项目的学生均须提交 CSCA 成绩；同时上海交大、北航等头部高校对部分自费本科生也已提出 CSCA 成绩要求。',
      },
      {
        question: '全英文授课 MBBS 或理工科本科真的需要 HSK 4 级才能毕业吗？',
        answer:
          '是的。根据中国教育部《来华留学生高等教育质量规范（试行）》，英文授课本科生（含临床医学 MBBS）毕业时汉语能力须达到 HSK 4 级，英文授课硕博研究生毕业时须达到 HSK 3 级。',
      },
    ],
  },

  ru: {
    metaTitle: 'Инструменты выбора: проверка права, CSC Type A/B, CSCA и пороги HSK',
    metaDescription:
      'Четыре интерактивных помощника для поступающих в Китай: тест соответствия (5 вопросов), выбор CSC Type A/B и поиск кодов вузов, предметы CSCA и требования HSK на поступление и выпуск.',
    eyebrow: 'Интерактивные инструменты абитуриента',
    title: 'Навигатор решений по поступлению в Китай',
    description:
      'Проверьте соответствие правилам гражданства МО КНР, сравните лимиты CSC Type A и Type B, определите предметы экзамена CSCA 2026/27 и проверьте требования HSK для зачисления и диплома.',
    breadcrumbs: {
      home: 'Главная',
      tools: 'Инструменты',
    },
    quickNavLabel: 'Быстрый переход к инструментам',
    navItems: [
      { id: 'eligibility-checker', label: '1. Проверка права' },
      { id: 'agency-type-ab', label: '2. Type A/B и код вуза' },
      { id: 'csca-mapping', label: '3. Предметы CSCA' },
      { id: 'hsk-thresholds', label: '4. Пороги HSK' },
      { id: 'professor-outreach-kit', label: '5. Письма профессорам' },
      { id: 'csca-prep-guide', label: '6. Подготовка к CSCA 2026/27' },
    ],
    shared: {
      officialPortalLink: 'Портал приёма',
      atlasProfileLink: 'Профиль в Atlas',
      cscGuideLink: 'Дедлайны и правила CSC 2027',
      matchToolLink: 'Подобрать программы в AI-матче',
      certaintyLink: 'Тарифы и пакеты',
      referenceCaveatBadge: 'Проверить на .edu.cn',
    },
    eligibility: {
      badge: 'Инструмент 01 · 5 вопросов',
      title: 'Самопроверка права на поступление',
      subtitle:
        'Проверьте правило 4 лет гражданства (Документ МО № 12), преемственность степеней, требование CSCA и подходящие грантовые треки.',
      citizenshipLabel: '1. Гражданство и паспортная история',
      citizenshipOptions: {
        foreign_passport: 'Иностранный гражданин с действующим зарубежным паспортом',
        former_chinese_or_dual: 'Бывший гражданин КНР или родители — граждане КНР за рубежом',
      },
      highestDegreeLabel: '2. Текущий (или завершаемый) уровень образования',
      highestDegreeOptions: {
        high_school: 'Аттестат о среднем образовании',
        bachelor: 'Диплом бакалавра',
        master: 'Диплом магистра',
      },
      targetDegreeLabel: '3. Целевая ступень обучения в Китае',
      targetDegreeOptions: {
        bachelor: 'Бакалавриат / MBBS',
        master: 'Магистратура',
        doctorate: 'Аспирантура (PhD)',
        chinese_language: 'Языковой год / подготовительное отделение',
      },
      languageLabel: '4. Текущий уровень языка',
      languageOptions: {
        english_certified: 'Есть IELTS / TOEFL или справка об обучении на английском',
        english_pending: 'Планирую англоязычную программу (сертификат в процессе)',
        hsk_4: 'HSK 4 (от 180 баллов)',
        hsk_5_plus: 'HSK 5 или HSK 6 (180–210+)',
        hsk_below_4: 'Ниже HSK 4 / начальный китайский',
      },
      fundingLabel: '5. Предпочтение по финансированию',
      fundingOptions: {
        csc_full: 'Полный грант CSC (обучение + общежитие + стипендия)',
        provincial_or_uni: 'Провинциальная / вузовская скидка или частичный грант',
        self_funded_budget: 'Контракт с ограниченным бюджетом (≤ ¥25 000/год)',
        self_funded_flexible: 'Контрактное обучение (гибкий бюджет / мегаполисы)',
      },
      verdicts: {
        eligible_strong: {
          label: 'Высокое соответствие требованиям',
          summary: 'Ваш профиль отвечает базовым условиям для прямой подачи в вуз или на стипендию.',
        },
        eligible_conditional: {
          label: 'Подходит при выполнении условий',
          summary: 'Академическая ступень совпадает, но необходимо закрыть отмеченные ниже пункты по экзаменам или языку.',
        },
        action_required_citizenship: {
          label: 'Требуется проверка правила МО № 12',
          summary:
            'Бывшим гражданам КНР и абитуриентам с родителями-гражданами КНР требуется подтвердить иностранный паспорт (4+ лет) и фактическое проживание за рубежом ≥ 2 лет до 30 апреля года поступления.',
        },
        action_required_prereq: {
          label: 'Несоответствие ступени образования',
          summary:
            'Для магистратуры необходим диплом бакалавра, для PhD — диплом магистра. Измените целевую ступень или завершите предыдущую.',
        },
      },
      routesHeading: 'Рекомендуемые маршруты подачи',
      routeLabels: {
        csc_type_a_bilateral: 'CSC Type A (через посольство / минобр)',
        csc_type_b_university: 'CSC Type B (прямая заявка в 1 вуз)',
        csca_undergrad_prep: 'Подготовка к экзамену CSCA для бакалавриата',
        provincial_freshman_waiver: 'Провинциальная / городская скидка для первокурсников',
        university_fellowship: 'Ректорский или факультетский грант вуза',
        provincial_government_scholarship: 'Стипендия правительства провинции',
        university_tuition_waiver: 'Стипендия вуза на освобождение от оплаты',
        self_funded_english_track: 'Платное обучение на английском языке',
        self_funded_chinese_track: 'Платное обучение на китайском языке',
        tier2_city_value_universities: 'Оптимальные по расходам города (Сиань, Ухань, Нанкин, Чэнду)',
        direct_university_portal: 'Прямой портал вуза .edu.cn без комиссий агентов',
        chinese_language_prep: 'Годовая программа китайского языка / предвуз',
        clec_teacher_scholarship: 'Стипендия преподавателей китайского языка (CLEC)',
        self_funded_language_year: 'Платный год языковой подготовки',
      },
      flagsHeading: 'Ключевые проверки и предупреждения',
      noFlagsLabel: 'Блокирующих ограничений для данной комбинации не обнаружено.',
      flagLabels: {
        csca_mandatory_csc_undergrad:
          'С 2026/27 экзамен CSCA обязателен для бакалавриата CSC — уточните перечень предметов на сайте вуза .edu.cn.',
        citizenship_4yr_foreign_rule:
          'Действует правило Документа МО № 12 (2020): подготовьте историю паспорта за 4+ года и штампы выезда/въезда (≥ 2 лет за рубежом).',
        degree_progression_mismatch:
          'Целевая степень требует более высокого завершённого диплома перед зачислением.',
        hsk_upgrade_needed:
          'Текущий уровень китайского ниже стандартного порога для программ на китайском: рассмотрите англоязычный трек или языковой год.',
        supervisor_letter_recommended:
          'Для магистратуры и PhD по CSC Type B письмо о согласии научного руководителя существенно повышает шансы на номинацию.',
      },
      matchCta: 'Подобрать подходящие программы',
    },
    agency: {
      badge: 'Инструмент 02 · Правила CSC',
      title: 'Помощник по CSC Type A / Type B и кодам вузов',
      subtitle:
        'Не потеряйте единственный слот Type B. Сравните правила лимитов и найдите справочный 5-значный код вуза.',
      trackChoiceLabel: 'Планируемый трек CSC',
      trackChoiceOptions: {
        unsure: 'Ещё не решил(а) — порекомендовать Type A или Type B',
        type_a: 'CSC Type A (посольство / квота страны)',
        type_b: 'CSC Type B (прямая программа вуза)',
      },
      degreeLevelLabel: 'Ступень обучения',
      degreeLevelOptions: {
        bachelor: 'Бакалавриат',
        master: 'Магистратура',
        doctorate: 'Аспирантура (PhD)',
      },
      countryLabel: 'Страна / регион подачи',
      countryOptions: {
        pakistan: 'Пакистан (HEC / посольство)',
        thailand: 'Таиланд',
        vietnam: 'Вьетнам',
        indonesia: 'Индонезия',
        bangladesh: 'Бангладеш',
        africa_central_asia: 'Африка / Центральная Азия',
        other: 'Другая страна / регион',
      },
      universitySearchLabel: 'Поиск вуза из каталога (название или 5-значный код)',
      universitySearchPlaceholder: 'Напр.: Tsinghua, Zhejiang, 10003, Ухань...',
      recommendedTrackHeading: 'Рекомендуемая стратегия',
      trackTitles: {
        type_a: 'CSC Type A — квота посольства / ведомства',
        type_b: 'CSC Type B — прямая заявка через вуз',
        parallel_warning: 'Сначала проверьте доступность Type B для бакалавриата',
      },
      capRuleHeading: 'Лимит заявок',
      capRuleLabels: {
        typeA: 'Обычно 2–3 приоритета вузов через посольство или национальное агентство.',
        typeB: 'Строго 1 активная заявка в университет по треку CSC Type B.',
      },
      agencySourceHeading: 'Где брать официальный 5-значный Agency Number',
      agencySourceLabels: {
        typeA: 'Национальный портал распределения или посольство КНР (напр., HEC Pakistan).',
        typeB: 'Официальное уведомление о приёме на домене .edu.cn целевого вуза.',
      },
      countryHintHeading: 'Региональная заметка',
      countryHints: {
        dispatch_hint_pakistan:
          'Квота HEC Type A (~61–75 мест) закрывается рано (дек.–янв.). Магистрантам и PhD стоит дополнительно готовить 1 сильный вуз по Type B.',
        dispatch_hint_thailand:
          'Кандидаты из Таиланда часто сочетают заявки на гранты со скидками вузов или доступным контрактом в инженерии и бизнесе.',
        dispatch_hint_vietnam:
          'Отслеживайте публикации MOET и посольства КНР по Type A; для магистратуры и PhD эффективен прямой трек Type B с письмом от профессора.',
        dispatch_hint_indonesia:
          'Абитуриенты из Индонезии могут сочетать сроки посольства Type A с прямой подачей Type B в магистратуру/PhD и региональными грантами.',
        dispatch_hint_bangladesh:
          'Конкурс по квоте посольства высок; для магистратуры и PhD рекомендуется ранний контакт с научным руководителем под Type B.',
        dispatch_hint_africa_central_asia:
          'Перед блокировкой единственного слота Type B уточните сроки номинирования Type A в вашем министерстве образования.',
        dispatch_hint_general:
          'Сверьте сроки посольства (Type A) со сроками вузов (обычно январь–март для Type B), чтобы избежать конфликта заявок.',
      },
      caveatNotice:
        'Справочный код — перед отправкой единственной заявки Type B обязательно перепроверьте 5-значный код на странице .edu.cn вуза на 2027 год.',
      tableHeading: 'Вузы каталога и справочные 5-значные коды',
      tableColumns: ['Университет', 'Справочный код', 'Официальный сайт', 'Профиль Atlas'],
      noUniversitiesMatch: 'Подходящие университеты не найдены. Измените запрос.',
      codeNotListed: 'См. уведомление .edu.cn',
    },
    csca: {
      badge: 'Инструмент 03 · Экзамен 2026/27',
      title: 'Карта предметов экзамена CSCA',
      subtitle:
        'На основе официальных правил 2026/27 (BUAA, SJTU, GDUFS). Уточните обязательные и профильные предметы и язык тестирования.',
      majorClusterLabel: 'Направление бакалавриата',
      majorClusterOptions: {
        stem_engineering_cs: 'Инженерия, информатика и ИИ',
        medicine_life_sciences: 'Медицина (MBBS) и науки о жизни',
        economics_business: 'Экономика, финансы и менеджмент',
        humanities_arts_law: 'Гуманитарные науки, дизайн и право',
      },
      teachingLanguageLabel: 'Язык обучения по программе',
      teachingLanguageOptions: {
        English: 'Обучение на английском',
        Chinese: 'Обучение на китайском',
      },
      fundingTrackLabel: 'Тип финансирования бакалавриата',
      fundingTrackOptions: {
        csc_undergrad: 'Претендент на грант CSC',
        self_funded_undergrad: 'Контракт / вузовская стипендия',
      },
      requirementHeading: 'Статус требования CSCA',
      requirementRequired: 'Обязательно для бакалавриата по гранту CSC (с 2026/27)',
      requirementCheckUni: 'Проверьте правила вуза (ряд ведущих университетов C9/985 требуют CSCA и на контракте)',
      mandatoryHeading: 'Обязательные предметы CSCA',
      electiveHeading: 'Профильные / дополнительные предметы',
      languageRuleHeading: 'Правило языка экзамена',
      englishRuleText:
        'Программы на английском языке требуют сдачи математики и профильных предметов CSCA на английском языке.',
      chineseRuleText:
        'Программы на китайском требуют сдачи вариантов на китайском и экзамена «Профессиональный китайский» (научно-технический или гуманитарный профиль).',
      reminderHeading: 'Напоминание о проверке',
      cscReminderText:
        'По правилам приёма 2026/27 (в т. ч. BUAA, SJTU, GDUFS) кандидаты на бакалавриат CSC должны предоставить действующий сертификат CSCA до окончательного зачисления.',
      selfFundedReminderText:
        'Ведущие вузы (например, SJTU и BUAA) требуют результаты CSCA и для контрактного бакалавриата (часто до июня 2027 года). Проверяйте официальную брошюру .edu.cn.',
      subjectLabels: {
        Mathematics: 'Математика',
        'Professional Chinese (Science & Engineering)': 'Профессиональный китайский (технический профиль)',
        'Professional Chinese (Arts & Humanities)': 'Профессиональный китайский (гуманитарный профиль)',
        Physics: 'Физика',
        'Chemistry (required for Materials, Chemical & Energy tracks)': 'Химия (для материаловедения, химии и энергетики)',
        Chemistry: 'Химия',
        'Physics or Biology (confirm target MBBS / Life Sciences syllabus)': 'Физика или биология (уточнить по программе MBBS)',
        'Mathematics-only core at most universities (verify quantitative economics rules)': 'В большинстве вузов ядро — математика (проверьте количественные профили)',
        'Chinese Reading & Writing (Arts/Humanities CSCA paper)': 'Чтение и письмо на китайском (гуманитарный вариант CSCA)',
        'No Physics or Chemistry; check university interview or portfolio rules': 'Без физики и химии; проверьте требования к интервью или портфолио',
      },
    },
    hsk: {
      badge: 'Инструмент 04 · Стандарты МО КНР',
      title: 'Двойной порог HSK: поступление и выпуск',
      subtitle:
        'Даже если для поступления на англоязычную программу HSK не нужен, перед выпуском необходимо сдать HSK 3 или HSK 4.',
      degreeLevelLabel: 'Уровень программы',
      degreeLevelOptions: {
        bachelor: 'Бакалавриат / MBBS',
        master: 'Магистратура',
        doctorate: 'Аспирантура (PhD)',
      },
      teachingLanguageLabel: 'Язык преподавания',
      teachingLanguageOptions: {
        English: 'Английский',
        Chinese: 'Китайский',
        Bilingual: 'Двуязычный (кит. + англ.)',
      },
      majorClusterLabel: 'Профиль специальности',
      majorClusterOptions: {
        stem_engineering_cs: 'STEM, инженерия и ИТ',
        medicine_mbbs: 'Медицина / MBBS',
        humanities_arts_law_business: 'Гуманитарные науки, право, бизнес',
        chinese_language_tcsol: 'Китайский язык и TCSOL',
      },
      admissionHeading: 'При поступлении (подача заявки)',
      graduationHeading: 'Перед выпуском (получение диплома)',
      exemptLabel: 'HSK при поступлении не требуется (нужен сертификат английского)',
      levelPrefix: 'Уровень HSK',
      minScorePrefix: 'Мин. балл',
      notes: {
        english_admission_hsk_exempt: 'Достаточно IELTS (обычно 6.0–6.5), TOEFL (80+) или справки об обучении на английском.',
        english_bachelor_graduation_hsk4: 'По стандартам качества МО КНР выпускники англоязычного бакалавриата должны сдать HSK 4 до получения диплома.',
        english_mbbs_graduation_hsk4: 'Студенты англоязычного MBBS обязаны сдать HSK 4 перед клинической практикой и выпуском.',
        english_postgrad_graduation_hsk3: 'По стандартам МО КНР выпускники англоязычной магистратуры и PhD обязаны достичь уровня HSK 3.',
        bilingual_admission_hsk4_plus_english: 'Двуязычные треки обычно требуют HSK 4 (180+) вместе с подтверждением английского.',
        bilingual_graduation_hsk: 'Требуется HSK 4 (бакалавриат) или HSK 5 (магистратура/PhD) в зависимости от языка диссертации.',
        chinese_humanities_bachelor_hsk5_180: 'Гуманитарные, юридические и бизнес-программы на китайском обычно требуют HSK 5 ≥ 180 (в топ-вузах 210+).',
        chinese_humanities_postgrad_hsk5_210: 'Магистратура и PhD гуманитарного профиля на китайском обычно требуют HSK 5 ≥ 210 или HSK 6 ≥ 180.',
        chinese_stem_bachelor_hsk4_180: 'Базовый порог для технических программ на китайском — HSK 4 ≥ 180 (топ-вузы уровня SJTU могут требовать HSK 5 ≥ 200).',
        chinese_stem_postgrad_hsk5_180: 'Магистратура и PhD по STEM/медицине на китайском обычно требуют HSK 5 ≥ 180 при зачислении.',
        chinese_degree_graduation_hsk5: 'Для выпуска требуются уровень HSK 5+ и защита диплома на китайском языке.',
        chinese_advanced_graduation_hsk6: 'Ожидается уровень HSK 5–6 и защита научной работы на китайском языке.',
      },
      warnings: {
        warning_english_bachelor_hsk4_graduation_surprise:
          'Важный нюанс: отсутствие HSK при поступлении не отменяет экзамен на выпуске. Запланируйте изучение китайского, чтобы сдать HSK 4 до старших курсов.',
        warning_english_postgrad_hsk3_graduation_mandate:
          'Обязательное правило выпуска: даже на полностью англоязычной магистратуре/PhD необходимо пройти курс китайского и сдать HSK 3.',
        warning_bilingual_dual_language_proof:
          'Уточните заранее, нужно ли загружать одновременно сертификаты HSK и IELTS/TOEFL до дедлайна.',
        warning_chinese_top_uni_higher_hsk:
          'Ведущие университеты C9/985 (Пекинский, Цинхуа, Фудань, SJTU) часто повышают порог приёма до HSK 5 (200–210) или HSK 6.',
      },
    },
    faqsTitle: 'Частые вопросы',
    faqs: [
      {
        question: 'Можно ли подать одновременно на CSC Type A и CSC Type B?',
        answer:
          'Внутри трека Type B разрешена только 1 активная заявка в университет, а правила CSC запрещают дублирующее номинирование по Type A и Type B в одном цикле.',
      },
      {
        question: 'Где проверить точный 5-значный код вуза (Agency Number)?',
        answer:
          'Всегда сверяйте 5-значный код в официальном объявлении университета на домене .edu.cn или в личном кабинете campuschina.org.',
      },
      {
        question: 'Кому обязателен экзамен CSCA в 2026/27 году?',
        answer:
          'Всем абитуриентам бакалавриата по гранту CSC начиная с цикла 2026/27, а также контрактным поступающим в ряд ведущих вузов (например, SJTU и BUAA).',
      },
      {
        question: 'Правда ли, что для выпуска с англоязычного MBBS нужен HSK 4?',
        answer:
          'Да. По единым стандартам качества МО КНР выпускники англоязычного бакалавриата (включая MBBS) обязаны сдать HSK 4, а магистранты и аспиранты — HSK 3.',
      },
    ],
  },

  de: {
    metaTitle: 'Entscheidungshilfen China-Studium: Zulassung, CSC Typ A/B, CSCA & HSK',
    metaDescription:
      'Vier interaktive Tools für Bewerber in China: 5-Fragen-Eignungscheck, CSC Typ A vs. B & Agency-Code-Suche, CSCA-Fächerzuordnung und HSK-Zulassungs- vs. Abschlussgrenzen.',
    eyebrow: 'Interaktive Bewerbungstools',
    title: 'Entscheidungshilfen für das China-Studium',
    description:
      'Prüfen Sie Staatsangehörigkeitsregeln, CSC Typ A/B-Limits, 2026/27 CSCA-Prüfungsfächer und HSK-Schwellenwerte für Zulassung und Abschluss vor Ihrer Bewerbung.',
    breadcrumbs: {
      home: 'Startseite',
      tools: 'Entscheidungstools',
    },
    quickNavLabel: 'Navigation zu den Tools',
    navItems: [
      { id: 'eligibility-checker', label: '1. Eignungscheck' },
      { id: 'agency-type-ab', label: '2. Typ A/B & Code' },
      { id: 'csca-mapping', label: '3. CSCA-Fächer' },
      { id: 'hsk-thresholds', label: '4. HSK-Doppelschwelle' },
      { id: 'professor-outreach-kit', label: '5. Professoren-Anschreiben' },
      { id: 'csca-prep-guide', label: '6. CSCA 2026/27 Guide' },
    ],
    shared: {
      officialPortalLink: 'Bewerbungsportal',
      atlasProfileLink: 'Atlas-Profil',
      cscGuideLink: 'CSC 2027 Fristen & Regeln',
      matchToolLink: 'Zum KI-Programm-Match',
      certaintyLink: 'Preise & Pakete ansehen',
      referenceCaveatBadge: 'Auf .edu.cn prüfen',
    },
    eligibility: {
      badge: 'Tool 01 · 5-Fragen-Check',
      title: 'Eignungs-Selbstcheck für China',
      subtitle:
        'Prüfen Sie MOE-Dokument Nr. 12 zur Staatsangehörigkeit, Abschlussfolge, CSCA-Pflicht und realistische Förderwege.',
      citizenshipLabel: '1. Staatsangehörigkeit & Passhistorie',
      citizenshipOptions: {
        foreign_passport: 'Nicht-chinesischer Staatsbürger mit gültigem ausländischem Pass',
        former_chinese_or_dual: 'Ehemaliger chinesischer Staatsbürger oder chinesische Elternteile im Ausland',
      },
      highestDegreeLabel: '2. Höchster abgeschlossener (oder erwarteter) Abschluss',
      highestDegreeOptions: {
        high_school: 'Abitur / Hochschulreife',
        bachelor: 'Bachelorabschluss',
        master: 'Masterabschluss',
      },
      targetDegreeLabel: '3. Angestrebter Abschluss in China',
      targetDegreeOptions: {
        bachelor: 'Bachelor / MBBS',
        master: 'Master',
        doctorate: 'Promotion (PhD)',
        chinese_language: 'Chinesisch-Sprachjahr / Propädeutikum',
      },
      languageLabel: '4. Aktuelles Sprachniveau',
      languageOptions: {
        english_certified: 'IELTS / TOEFL oder englischer Unterrichtsnachweis vorhanden',
        english_pending: 'Englischsprachiges Studium gewünscht (Test noch ausstehend)',
        hsk_4: 'HSK Stufe 4 (180+)',
        hsk_5_plus: 'HSK Stufe 5 oder 6 (180–210+)',
        hsk_below_4: 'Unter HSK 4 / Anfänger Chinesisch',
      },
      fundingLabel: '5. Gewünschte Finanzierung',
      fundingOptions: {
        csc_full: 'CSC-Vollstipendium (Studiengebühren + Wohnheim + Stipendium)',
        provincial_or_uni: 'Provinz- / Hochschulstipendium oder Teilerlass',
        self_funded_budget: 'Selbstzahler mit Budgetfokus (≤ ¥25.000/Jahr)',
        self_funded_flexible: 'Selbstzahler (flexibles Budget / Metropolen)',
      },
      verdicts: {
        eligible_strong: {
          label: 'Direkte Grundvoraussetzungen erfüllt',
          summary: 'Ihr Profil erfüllt die zentralen Kriterien für eine direkte Universitäts- oder Stipendienbewerbung.',
        },
        eligible_conditional: {
          label: 'Bedingt geeignet — Nachweise prüfen',
          summary: 'Die Abschlussfolge passt, jedoch sollten die unten markierten Sprach- oder CSCA-Punkte geklärt werden.',
        },
        action_required_citizenship: {
          label: 'MOE-Dokument Nr. 12 prüfen',
          summary:
            'Ehemalige chinesische Staatsangehörige bzw. Antragsteller mit chinesischen Eltern müssen ≥ 4 Jahre ausländischen Pass und ≥ 2 Jahre Auslandsaufenthalt bis 30. April nachweisen.',
        },
        action_required_prereq: {
          label: 'Abschlussfolge nicht erfüllt',
          summary:
            'Ein Master setzt einen Bachelor voraus, eine Promotion einen Masterabschluss vor Studienbeginn.',
        },
      },
      routesHeading: 'Empfohlene Bewerbungswege',
      routeLabels: {
        csc_type_a_bilateral: 'CSC Typ A (Botschaft / Entsendeorganisation)',
        csc_type_b_university: 'CSC Typ B (Direktbewerbung an 1 Universität)',
        csca_undergrad_prep: 'CSCA-Vorbereitung für Bachelor-Stipendien',
        provincial_freshman_waiver: 'Provinz- / Stadtstipendium für Erstsemester',
        university_fellowship: 'Hochschul- oder Fakultätsstipendium',
        provincial_government_scholarship: 'Stipendium der Provinzregierung',
        university_tuition_waiver: 'Studiengebührenerlass der Universität',
        self_funded_english_track: 'Selbstzahler Englischsprachiges Programm',
        self_funded_chinese_track: 'Selbstzahler Chinesischsprachiges Programm',
        tier2_city_value_universities: 'Preiswerte Studienstädte (Xi’an, Wuhan, Nanjing, Chengdu)',
        direct_university_portal: 'Direktes .edu.cn-Portal ohne Agenturaufschlag',
        chinese_language_prep: '1-jähriges Chinesisch-Vorbereitungsprogramm',
        clec_teacher_scholarship: 'CLEC-Stipendium für Chinesischlehrkräfte',
        self_funded_language_year: 'Selbstzahler Sprachjahr Chinesisch',
      },
      flagsHeading: 'Wichtige Regelhinweise',
      noFlagsLabel: 'Keine blockierenden Hinweise für diese Auswahl.',
      flagLabels: {
        csca_mandatory_csc_undergrad:
          'Ab 2026/27 ist der CSCA-Test für CSC-Bachelorbewerbungen verpflichtend — Fächer direkt auf .edu.cn prüfen.',
        citizenship_4yr_foreign_rule:
          'MOE-Regel Nr. 12 (2020) greift: 4+ Jahre Passhistorie und Ein-/Ausreisestempel über ≥ 2 Jahre Auslandswohnsitz bereithalten.',
        degree_progression_mismatch:
          'Der gewählte Zielabschluss erfordert einen höheren vorherigen Hochschulabschluss.',
        hsk_upgrade_needed:
          'Aktuelles Chinesischniveau liegt unter direkten Studiengangs-Grenzen — englisches Programm oder Sprachjahr erwägen.',
        supervisor_letter_recommended:
          'Für CSC Master/PhD Typ B stärkt ein Betreuungszusage-Schreiben die Hochschulnominierung erheblich.',
      },
      matchCta: 'Passende Programme jetzt anzeigen',
    },
    agency: {
      badge: 'Tool 02 · CSC-Einreichungsregeln',
      title: 'CSC Typ A vs. Typ B & Agency-Code-Helfer',
      subtitle:
        'Schützen Sie Ihren einzigen Typ-B-Platz. Vergleichen Sie Bewerbungslimits und schlagen Sie 5-stellige Referenzcodes nach.',
      trackChoiceLabel: 'Geplanter CSC-Bewerbungsweg',
      trackChoiceOptions: {
        unsure: 'Noch unsicher — Typ A oder Typ B empfehlen',
        type_a: 'CSC Typ A (Botschaft / Heimatland)',
        type_b: 'CSC Typ B (Direkt über Hochschule)',
      },
      degreeLevelLabel: 'Abschlussstufe',
      degreeLevelOptions: {
        bachelor: 'Bachelor',
        master: 'Master',
        doctorate: 'Promotion (PhD)',
      },
      countryLabel: 'Herkunftsland / Region',
      countryOptions: {
        pakistan: 'Pakistan (HEC / Botschaft)',
        thailand: 'Thailand',
        vietnam: 'Vietnam',
        indonesia: 'Indonesien',
        bangladesh: 'Bangladesch',
        africa_central_asia: 'Afrika / Zentralasien',
        other: 'Anderes Land / Region',
      },
      universitySearchLabel: 'Katalog-Universität suchen (Name oder 5-stelliger Code)',
      universitySearchPlaceholder: 'z. B. Tsinghua, Zhejiang, 10003...',
      recommendedTrackHeading: 'Empfohlene Strategie',
      trackTitles: {
        type_a: 'CSC Typ A — Bilaterales Botschaftsverfahren',
        type_b: 'CSC Typ B — Direktprogramm der Universität',
        parallel_warning: 'Typ-B-Berechtigung für Bachelor zuerst prüfen',
      },
      capRuleHeading: 'Bewerbungslimit',
      capRuleLabels: {
        typeA: 'Typischerweise 2–3 Hochschulwünsche über die entsendende Stelle / Botschaft.',
        typeB: 'Strikt 1 aktive Universitätsbewerbung pro Zyklus im CSC Typ B.',
      },
      agencySourceHeading: 'Quelle für die offizielle 5-stellige Agency Number',
      agencySourceLabels: {
        typeA: 'Chinesische Botschaft oder nationale Entsendeplattform im Heimatland.',
        typeB: 'Offizielle .edu.cn-Zulassungsmitteilung der Zieluniversität.',
      },
      countryHintHeading: 'Regionaler Hinweis',
      countryHints: {
        dispatch_hint_pakistan:
          'Das HEC-Kontingent (~61–75 Plätze) schließt früh (Dez.–Jan.). Master-/PhD-Bewerber kombinieren oft mit 1 gezielten Typ-B-Bewerbung.',
        dispatch_hint_thailand:
          'Bewerber aus Thailand kombinieren häufig Typ-A/B-Nominierungen mit Hochschul-Teilfreistellungen oder englischen/chinesischen Selbstzahlerprogrammen.',
        dispatch_hint_vietnam:
          'Fristen von MOET und Botschaft früh prüfen; im Master/PhD bietet Typ B mit Betreuungszusage starke Chancen.',
        dispatch_hint_indonesia:
          'Indonesische Bewerber verbinden Botschaftsfristen oft mit direkten Typ-B-Postgraduiertenbewerbungen oder Provinzstipendien.',
        dispatch_hint_bangladesh:
          'Hohe Konkurrenz über Typ A; für Master/PhD empfiehlt sich frühzeitiger Professorenkontakt für Typ B.',
        dispatch_hint_africa_central_asia:
          'Klären Sie Typ-A-Nominierungsfristen beim Bildungsministerium, bevor Sie Ihren einzigen Typ-B-Slot festlegen.',
        dispatch_hint_general:
          'Vergleichen Sie Botschaftsfristen (Typ A) mit den Universitätsfristen (meist Jan.–März für Typ B).',
      },
      caveatNotice:
        'Referenzcode — bestätigen Sie die genaue 5-stellige 2027 Agency Number zwingend in der .edu.cn-Bekanntmachung der Universität.',
      tableHeading: 'Katalog-Universitäten & 5-stellige Referenzcodes',
      tableColumns: ['Universität', 'Referenzcode', 'Offizielles Portal', 'Atlas-Profil'],
      noUniversitiesMatch: 'Keine passenden Universitäten gefunden.',
      codeNotListed: 'Auf .edu.cn prüfen',
    },
    csca: {
      badge: 'Tool 03 · Bachelor-Prüfung 2026/27',
      title: 'CSCA-Fächerzuordnung',
      subtitle:
        'Basierend auf offiziellen 2026/27 CSCA-Hinweisen (u. a. Beihang, SJTU, GDUFS). Prüfen Sie Pflichtfächer und Prüfungssprache.',
      majorClusterLabel: 'Angestrebte Fachrichtung',
      majorClusterOptions: {
        stem_engineering_cs: 'Ingenieurwesen, Informatik & KI',
        medicine_life_sciences: 'Medizin (MBBS) & Lebenswissenschaften',
        economics_business: 'Wirtschaft, Finanzen & Management',
        humanities_arts_law: 'Geisteswissenschaften, Design & Recht',
      },
      teachingLanguageLabel: 'Unterrichtssprache',
      teachingLanguageOptions: {
        English: 'Englischsprachiges Programm',
        Chinese: 'Chinesischsprachiges Programm',
      },
      fundingTrackLabel: 'Finanzierungsweg',
      fundingTrackOptions: {
        csc_undergrad: 'CSC-Stipendium (Bachelor)',
        self_funded_undergrad: 'Selbstzahler / Hochschulstipendium',
      },
      requirementHeading: 'CSCA-Status',
      requirementRequired: 'Verpflichtend für CSC-Bachelorbewerbungen (ab 2026/27)',
      requirementCheckUni: 'Hochschulhinweis prüfen (bei führenden C9/985-Unis teils auch für Selbstzahler Pflicht)',
      mandatoryHeading: 'Pflichtfächer',
      electiveHeading: 'Fachspezifische / Wahlpflichtfächer',
      languageRuleHeading: 'Prüfungssprache',
      englishRuleText:
        'Englischsprachige Studiengänge verlangen Mathematik und Naturwissenschaften auf Englisch.',
      chineseRuleText:
        'Chinesischsprachige Studiengänge verlangen chinesische Prüfungsbögen sowie Fachchinesisch (MINT oder Geisteswissenschaften).',
      reminderHeading: 'Offizieller Verifizierungshinweis',
      cscReminderText:
        'Gemäß den 2026/27-Richtlinien (z. B. Beihang, SJTU, GDUFS) müssen CSC-Bachelorbewerber gültige CSCA-Ergebnisse vorlegen.',
      selfFundedReminderText:
        'Einige Spitzenuniversitäten (z. B. SJTU, Beihang) verlangen CSCA-Nachweise bis Juni 2027 auch von Selbstzahlern.',
      subjectLabels: {
        Mathematics: 'Mathematik',
        'Professional Chinese (Science & Engineering)': 'Fachchinesisch (Natur- & Ingenieurwissenschaften)',
        'Professional Chinese (Arts & Humanities)': 'Fachchinesisch (Geisteswissenschaften)',
        Physics: 'Physik',
        'Chemistry (required for Materials, Chemical & Energy tracks)': 'Chemie (für Werkstoff-, Chemie- & Energietechnik)',
        Chemistry: 'Chemie',
        'Physics or Biology (confirm target MBBS / Life Sciences syllabus)': 'Physik oder Biologie (je nach MBBS-Lehrplan)',
        'Mathematics-only core at most universities (verify quantitative economics rules)': 'Meist Mathematik-Kern (quantitative Wirtschaft prüfen)',
        'Chinese Reading & Writing (Arts/Humanities CSCA paper)': 'Chinesisch Lesen & Schreiben (Geisteswissenschaften)',
        'No Physics or Chemistry; check university interview or portfolio rules': 'Keine Physik/Chemie; Interview oder Portfolio prüfen',
      },
    },
    hsk: {
      badge: 'Tool 04 · MOE-Qualitätsstandards',
      title: 'HSK Zulassungs- vs. Abschluss-Schwellenwerte',
      subtitle:
        'Auch bei englischsprachigen Studiengängen ohne HSK-Eingangshürde verlangt das MOE vor dem Abschluss HSK 3 oder HSK 4.',
      degreeLevelLabel: 'Studienstufe',
      degreeLevelOptions: {
        bachelor: 'Bachelor / MBBS',
        master: 'Master',
        doctorate: 'Promotion (PhD)',
      },
      teachingLanguageLabel: 'Unterrichtssprache',
      teachingLanguageOptions: {
        English: 'Englischsprachig',
        Chinese: 'Chinesischsprachig',
        Bilingual: 'Zweisprachig',
      },
      majorClusterLabel: 'Fachbereich',
      majorClusterOptions: {
        stem_engineering_cs: 'MINT, Ingenieurwesen & Informatik',
        medicine_mbbs: 'Medizin / MBBS',
        humanities_arts_law_business: 'Geisteswissenschaften, Recht & Wirtschaft',
        chinese_language_tcsol: 'Chinesische Sprache & TCSOL',
      },
      admissionHeading: 'Bei Zulassung (Bewerbung)',
      graduationHeading: 'Vor Abschluss (Diplomvergabe)',
      exemptLabel: 'Kein HSK bei Zulassung (Englischnachweis nötig)',
      levelPrefix: 'HSK-Stufe',
      minScorePrefix: 'Mindestpunktzahl',
      notes: {
        english_admission_hsk_exempt: 'IELTS (meist 6,0–6,5), TOEFL (80+) oder Nachweis englischer Vorbildung genügt.',
        english_bachelor_graduation_hsk4: 'Laut MOE-Qualitätsstandards müssen englischsprachige Bachelorabsolventen HSK 4 erreichen.',
        english_mbbs_graduation_hsk4: 'MBBS-Studierende benötigen HSK 4 vor dem klinischen Praktikum und dem Abschluss.',
        english_postgrad_graduation_hsk3: 'Englischsprachige Master- und PhD-Absolventen benötigen mindestens HSK 3.',
        bilingual_admission_hsk4_plus_english: 'Zweisprachige Programme verlangen meist HSK 4 (180+) sowie Englischnachweise.',
        bilingual_graduation_hsk: 'Für den Abschluss werden je nach Arbeitssprache HSK 4 (Bachelor) bzw. HSK 5 (Master/PhD) verlangt.',
        chinese_humanities_bachelor_hsk5_180: 'Chinesischsprachige Geistes-, Rechts- und Wirtschafts-Bachelor fordern meist HSK 5 ≥ 180 (Spitzenunis 210+).',
        chinese_humanities_postgrad_hsk5_210: 'Chinesischsprachige Master/PhD verlangen meist HSK 5 ≥ 210 oder HSK 6 ≥ 180.',
        chinese_stem_bachelor_hsk4_180: 'Standard für chinesischsprachige MINT-Bachelor ist HSK 4 ≥ 180 (SJTU u. a. verlangen HSK 5 ≥ 200).',
        chinese_stem_postgrad_hsk5_180: 'Chinesischsprachige MINT-/Medizin-Master und PhDs fordern typischerweise HSK 5 ≥ 180.',
        chinese_degree_graduation_hsk5: 'Für den Abschluss sind HSK 5+ und eine chinesische Abschlussarbeit erforderlich.',
        chinese_advanced_graduation_hsk6: 'Für den Abschluss werden HSK 5–6 und eine chinesische Dissertation erwartet.',
      },
      warnings: {
        warning_english_bachelor_hsk4_graduation_surprise:
          'Häufige Überraschung: HSK-Befreiung bei der Zulassung gilt nicht für den Abschluss. Planen Sie Chinesischkurse für HSK 4 frühzeitig ein.',
        warning_english_postgrad_hsk3_graduation_mandate:
          'Pflichtregel: Auch englischsprachige Master-/PhD-Studierende müssen Pflichtkurse in Chinesisch belegen und HSK 3 bestehen.',
        warning_bilingual_dual_language_proof:
          'Prüfen Sie vor Fristablauf, ob sowohl HSK- als auch Englischzertifikate hochgeladen werden müssen.',
        warning_chinese_top_uni_higher_hsk:
          'Top-Universitäten (Peking, Tsinghua, Fudan, SJTU) erhöhen die Zulassungsgrenze häufig auf HSK 5 (200–210) oder HSK 6.',
      },
    },
    faqsTitle: 'Häufige Fragen',
    faqs: [
      {
        question: 'Darf ich mich gleichzeitig für CSC Typ A und Typ B bewerben?',
        answer:
          'Im Typ B ist nur 1 aktive Universitätsbewerbung zulässig, und Doppel-Nominierungen über Typ A und Typ B im selben Jahr sind ausgeschlossen.',
      },
      {
        question: 'Wo finde ich die exakte 5-stellige Agency Number einer Universität?',
        answer:
          'Prüfen Sie die 5-stellige Kennnummer immer direkt auf der .edu.cn-Zulassungsseite der Hochschule oder auf campuschina.org.',
      },
      {
        question: 'Wer muss 2026/27 den CSCA-Test ablegen?',
        answer:
          'Alle CSC-Bachelorbewerber ab 2026/27 sowie Selbstzahler an ausgewählten Spitzenuniversitäten wie SJTU oder Beihang.',
      },
      {
        question: 'Benötigen englischsprachige MBBS- oder Bachelorstudierende wirklich HSK 4 zum Abschluss?',
        answer:
          'Ja. Gemäß MOE-Qualitätsstandards ist HSK 4 für englischsprachige Bachelor- und MBBS-Abschlüsse sowie HSK 3 für Master/PhD vorgeschrieben.',
      },
    ],
  },

  fr: {
    metaTitle: 'Outils d’aide à la décision : Éligibilité, CSC Type A/B, CSCA & seuils HSK',
    metaDescription:
      'Quatre outils interactifs pour étudier en Chine : test d’éligibilité (5 questions), guide CSC Type A/B & codes d’agence, matières CSCA et double seuil HSK admission/diplôme.',
    eyebrow: 'Outils interactifs de candidature',
    title: 'Suite d’aide à la décision — Étudier en Chine',
    description:
      'Vérifiez les règles de nationalité, les plafonds CSC Type A/B, les matières CSCA 2026/27 et les niveaux HSK requis à l’admission comme à la diplomation.',
    breadcrumbs: {
      home: 'Accueil',
      tools: 'Outils de décision',
    },
    quickNavLabel: 'Accès rapide aux outils',
    navItems: [
      { id: 'eligibility-checker', label: '1. Éligibilité' },
      { id: 'agency-type-ab', label: '2. Type A/B & Code' },
      { id: 'csca-mapping', label: '3. Matières CSCA' },
      { id: 'hsk-thresholds', label: '4. Double seuil HSK' },
      { id: 'professor-outreach-kit', label: '5. Kit emails professeurs' },
      { id: 'csca-prep-guide', label: '6. Guide CSCA 2026/27' },
    ],
    shared: {
      officialPortalLink: 'Portail d’admission',
      atlasProfileLink: 'Fiche Atlas',
      cscGuideLink: 'Calendrier & règles CSC 2027',
      matchToolLink: 'Lancer le Matching IA',
      certaintyLink: 'Voir les tarifs et packs',
      referenceCaveatBadge: 'Vérifier sur .edu.cn',
    },
    eligibility: {
      badge: 'Outil 01 · Test en 5 questions',
      title: 'Auto-évaluation d’éligibilité',
      subtitle:
        'Vérifiez la règle des 4 ans (Document MOE n° 12), la progression académique, l’examen CSCA et les voies de financement.',
      citizenshipLabel: '1. Nationalité et passeport',
      citizenshipOptions: {
        foreign_passport: 'Citoyen non chinois titulaire d’un passeport étranger valide',
        former_chinese_or_dual: 'Ancien ressortissant chinois ou parent(s) chinois établi(s) à l’étranger',
      },
      highestDegreeLabel: '2. Diplôme le plus élevé obtenu (ou en cours)',
      highestDegreeOptions: {
        high_school: 'Baccalauréat / diplôme de fin d’études secondaires',
        bachelor: 'Licence / Bachelor',
        master: 'Master',
      },
      targetDegreeLabel: '3. Niveau d’études visé en Chine',
      targetDegreeOptions: {
        bachelor: 'Licence / MBBS',
        master: 'Master',
        doctorate: 'Doctorat (PhD)',
        chinese_language: 'Année de langue chinoise / propédeutique',
      },
      languageLabel: '4. Niveau linguistique actuel',
      languageOptions: {
        english_certified: 'IELTS / TOEFL ou attestation d’enseignement en anglais prête',
        english_pending: 'Parcours en anglais souhaité (score en attente)',
        hsk_4: 'HSK niveau 4 (180+)',
        hsk_5_plus: 'HSK niveau 5 ou 6 (180–210+)',
        hsk_below_4: 'Inférieur au HSK 4 / débutant',
      },
      fundingLabel: '5. Préférence de financement',
      fundingOptions: {
        csc_full: 'Bourse complète CSC (frais + logement + allocation)',
        provincial_or_uni: 'Exonération provinciale / universitaire ou bourse partielle',
        self_funded_budget: 'Autofinancement maîtrisé (≤ ¥25 000/an)',
        self_funded_flexible: 'Autofinancement (budget flexible / grandes métropoles)',
      },
      verdicts: {
        eligible_strong: {
          label: 'Éligibilité directe solide',
          summary: 'Votre profil répond aux critères de base pour candidater directement auprès des universités ou bourses.',
        },
        eligible_conditional: {
          label: 'Éligible sous conditions',
          summary: 'Votre parcours académique correspond, mais validez les points linguistiques ou CSCA signalés ci-dessous.',
        },
        action_required_citizenship: {
          label: 'Vérifier la règle MOE n° 12',
          summary:
            'Les anciens ressortissants chinois ou candidats ayant un parent chinois doivent prouver 4+ ans de passeport étranger et ≥ 2 ans de résidence à l’étranger avant le 30 avril.',
        },
        action_required_prereq: {
          label: 'Incohérence de niveau académique',
          summary:
            'Un Master exige une Licence ; un Doctorat exige un Master obtenu avant l’inscription.',
        },
      },
      routesHeading: 'Voies de candidature recommandées',
      routeLabels: {
        csc_type_a_bilateral: 'CSC Type A (Ambassade / organisme national)',
        csc_type_b_university: 'CSC Type B (Programme universitaire direct — 1 choix)',
        csca_undergrad_prep: 'Préparation à l’examen CSCA (Licence)',
        provincial_freshman_waiver: 'Exonération provinciale pour nouveaux entrants',
        university_fellowship: 'Bourse présidentielle / de faculté',
        provincial_government_scholarship: 'Bourse du gouvernement provincial',
        university_tuition_waiver: 'Exonération de frais universitaires',
        self_funded_english_track: 'Parcours autofinancé en anglais',
        self_funded_chinese_track: 'Parcours autofinancé en chinois',
        tier2_city_value_universities: 'Villes universitaires abordables (Xi’an, Wuhan, Nankin, Chengdu)',
        direct_university_portal: 'Portail direct .edu.cn sans frais d’intermédiaire',
        chinese_language_prep: 'Année préparatoire de chinois',
        clec_teacher_scholarship: 'Bourse CLEC (enseignants de chinois)',
        self_funded_language_year: 'Année d’immersion linguistique autofinancée',
      },
      flagsHeading: 'Points de vigilance',
      noFlagsLabel: 'Aucun blocage détecté pour cette combinaison.',
      flagLabels: {
        csca_mandatory_csc_undergrad:
          'Examen CSCA obligatoire pour la bourse CSC Licence à partir de 2026/27 — vérifiez les matières sur .edu.cn.',
        citizenship_4yr_foreign_rule:
          'Circulaire MOE n° 12 (2020) : préparez 4+ ans de passeport et les tampons prouvant ≥ 2 ans de résidence hors de Chine.',
        degree_progression_mismatch:
          'Le diplôme visé nécessite un grade universitaire supérieur préalablement validé.',
        hsk_upgrade_needed:
          'Niveau de chinois insuffisant pour une entrée directe en chinois : privilégiez l’anglais ou une année de langue.',
        supervisor_letter_recommended:
          'En Master/PhD CSC Type B, une lettre d’acceptation d’un directeur de recherche renforce fortement la sélection.',
      },
      matchCta: 'Voir les programmes compatibles',
    },
    agency: {
      badge: 'Outil 02 · Règles CSC',
      title: 'Assistant CSC Type A / Type B & Agency Number',
      subtitle:
        'Protégez votre unique candidature Type B. Comparez les plafonds et recherchez les codes de référence à 5 chiffres.',
      trackChoiceLabel: 'Voie CSC envisagée',
      trackChoiceOptions: {
        unsure: 'Indécis — recommander Type A ou Type B',
        type_a: 'CSC Type A (Ambassade / organisme national)',
        type_b: 'CSC Type B (Programme direct d’université)',
      },
      degreeLevelLabel: 'Niveau d’études',
      degreeLevelOptions: {
        bachelor: 'Licence',
        master: 'Master',
        doctorate: 'Doctorat (PhD)',
      },
      countryLabel: 'Pays / région d’origine',
      countryOptions: {
        pakistan: 'Pakistan (HEC / Ambassade)',
        thailand: 'Thaïlande',
        vietnam: 'Vietnam',
        indonesia: 'Indonésie',
        bangladesh: 'Bangladesh',
        africa_central_asia: 'Afrique / Asie centrale',
        other: 'Autre pays / région',
      },
      universitySearchLabel: 'Rechercher une université du catalogue (nom ou code à 5 chiffres)',
      universitySearchPlaceholder: 'ex. Tsinghua, Zhejiang, 10003...',
      recommendedTrackHeading: 'Stratégie recommandée',
      trackTitles: {
        type_a: 'CSC Type A — Voie bilatérale / Ambassade',
        type_b: 'CSC Type B — Candidature directe universitaire',
        parallel_warning: 'Vérifier l’éligibilité Licence en Type B',
      },
      capRuleHeading: 'Plafond de candidatures',
      capRuleLabels: {
        typeA: 'Généralement 2 à 3 vœux d’universités via votre ambassade ou autorité nationale.',
        typeB: 'Strictement 1 candidature active en CSC Type B par cycle.',
      },
      agencySourceHeading: 'Où trouver le code officiel à 5 chiffres (Agency Number)',
      agencySourceLabels: {
        typeA: 'Ambassade de Chine ou portail national d’envoi dans votre pays.',
        typeB: 'Notice officielle .edu.cn des admissions internationales de l’université cible.',
      },
      countryHintHeading: 'Note régionale',
      countryHints: {
        dispatch_hint_pakistan:
          'Le quota HEC (~61–75 places) ferme tôt (déc.–janv.). En Master/PhD, complétez souvent avec 1 dossier ciblé en Type B.',
        dispatch_hint_thailand:
          'Les candidats thaïlandais associent souvent bourses locales, exonérations universitaires ou parcours autofinancés.',
        dispatch_hint_vietnam:
          'Surveillez les avis MOET/Ambassade pour Type A ; en Master/PhD, la voie Type B avec lettre de professeur est efficace.',
        dispatch_hint_indonesia:
          'Combinez le calendrier Type A de l’ambassade avec des candidatures Type B ou bourses provinciales.',
        dispatch_hint_bangladesh:
          'La sélection Type A est très compétitive ; privilégiez un contact précoce avec un professeur pour Type B.',
        dispatch_hint_africa_central_asia:
          'Vérifiez les dates Type A auprès de votre ministère avant de verrouiller votre unique vœu Type B.',
        dispatch_hint_general:
          'Comparez les délais d’ambassade (Type A) aux échéances universitaires (janvier–mars pour Type B).',
      },
      caveatNotice:
        'Code indicatif — confirmez impérativement le code 2027 exact sur la page .edu.cn de l’université avant de soumettre votre unique vœu Type B.',
      tableHeading: 'Universités du catalogue & codes de référence à 5 chiffres',
      tableColumns: ['Université', 'Code indicatif', 'Portail officiel', 'Fiche Atlas'],
      noUniversitiesMatch: 'Aucune université correspondante trouvée.',
      codeNotListed: 'Voir avis .edu.cn',
    },
    csca: {
      badge: 'Outil 03 · Examen Licence 2026/27',
      title: 'Correspondance des matières CSCA',
      subtitle:
        'Basé sur les directives officielles 2026/27 (BUAA, SJTU, GDUFS). Identifiez les épreuves obligatoires et la langue d’examen.',
      majorClusterLabel: 'Domaine de Licence visé',
      majorClusterOptions: {
        stem_engineering_cs: 'Ingénierie, informatique et IA',
        medicine_life_sciences: 'Médecine (MBBS) et sciences de la vie',
        economics_business: 'Économie, finance et gestion',
        humanities_arts_law: 'Lettres, arts, design et droit',
      },
      teachingLanguageLabel: 'Langue d’enseignement',
      teachingLanguageOptions: {
        English: 'Programme en anglais',
        Chinese: 'Programme en chinois',
      },
      fundingTrackLabel: 'Type de financement',
      fundingTrackOptions: {
        csc_undergrad: 'Candidat bourse CSC Licence',
        self_funded_undergrad: 'Autofinancement / bourse universitaire',
      },
      requirementHeading: 'Statut de l’examen CSCA',
      requirementRequired: 'Obligatoire pour les bourses CSC Licence (à partir de 2026/27)',
      requirementCheckUni: 'Vérifier la notice de l’université (souvent exigé aussi en autofinancement dans le C9/985)',
      mandatoryHeading: 'Matières obligatoires',
      electiveHeading: 'Matières spécifiques / optionnelles',
      languageRuleHeading: 'Langue des épreuves',
      englishRuleText:
        'Les programmes en anglais exigent des épreuves de mathématiques et sciences en anglais.',
      chineseRuleText:
        'Les programmes en chinois exigent les épreuves en langue chinoise ainsi que le chinois spécialisé (Sciences ou Lettres).',
      reminderHeading: 'Rappel de vérification',
      cscReminderText:
        'Selon les avis officiels 2026/27 (Beihang, SJTU, GDUFS), des résultats CSCA valides sont exigés pour l’admission CSC en Licence.',
      selfFundedReminderText:
        'Plusieurs grandes universités (SJTU, Beihang) exigent également le CSCA avant juin 2027 pour les candidats autofinancés.',
      subjectLabels: {
        Mathematics: 'Mathématiques',
        'Professional Chinese (Science & Engineering)': 'Chinois spécialisé (Sciences & Ingénierie)',
        'Professional Chinese (Arts & Humanities)': 'Chinois spécialisé (Lettres & Sciences humaines)',
        Physics: 'Physique',
        'Chemistry (required for Materials, Chemical & Energy tracks)': 'Chimie (requise pour matériaux, chimie et énergie)',
        Chemistry: 'Chimie',
        'Physics or Biology (confirm target MBBS / Life Sciences syllabus)': 'Physique ou biologie (selon le programme MBBS)',
        'Mathematics-only core at most universities (verify quantitative economics rules)': 'Tronc mathématiques dans la majorité des cas',
        'Chinese Reading & Writing (Arts/Humanities CSCA paper)': 'Compréhension et rédaction en chinois (Lettres CSCA)',
        'No Physics or Chemistry; check university interview or portfolio rules': 'Pas de physique/chimie ; vérifier entretien ou portfolio',
      },
    },
    hsk: {
      badge: 'Outil 04 · Normes MOE Chine',
      title: 'Double seuil HSK : Admission vs. Diplomation',
      subtitle:
        'Même sans HSK requis à l’admission en anglais, le ministère exige HSK 3 ou HSK 4 avant la délivrance du diplôme.',
      degreeLevelLabel: 'Niveau d’études',
      degreeLevelOptions: {
        bachelor: 'Licence / MBBS',
        master: 'Master',
        doctorate: 'Doctorat (PhD)',
      },
      teachingLanguageLabel: 'Langue d’enseignement',
      teachingLanguageOptions: {
        English: 'En anglais',
        Chinese: 'En chinois',
        Bilingual: 'Bilingue',
      },
      majorClusterLabel: 'Filière',
      majorClusterOptions: {
        stem_engineering_cs: 'Sciences, ingénierie & informatique',
        medicine_mbbs: 'Médecine / MBBS',
        humanities_arts_law_business: 'Lettres, droit & commerce',
        chinese_language_tcsol: 'Langue chinoise & TCSOL',
      },
      admissionHeading: 'À l’admission (dépôt du dossier)',
      graduationHeading: 'Avant le diplôme (fin de cursus)',
      exemptLabel: 'HSK non exigé à l’entrée (preuve d’anglais requise)',
      levelPrefix: 'HSK niveau',
      minScorePrefix: 'Score min.',
      notes: {
        english_admission_hsk_exempt: 'IELTS (6,0–6,5), TOEFL (80+) ou attestation de cursus en anglais acceptés.',
        english_bachelor_graduation_hsk4: 'Selon les normes MOE, les diplômés de Licence en anglais doivent valider le HSK 4.',
        english_mbbs_graduation_hsk4: 'Les étudiants MBBS en anglais doivent atteindre le HSK 4 avant les stages cliniques et le diplôme.',
        english_postgrad_graduation_hsk3: 'Les diplômés de Master et PhD en anglais doivent obtenir au moins le HSK 3.',
        bilingual_admission_hsk4_plus_english: 'Les filières bilingues demandent généralement HSK 4 (180+) et un justificatif d’anglais.',
        bilingual_graduation_hsk: 'Exigence de sortie HSK 4 (Licence) ou HSK 5 (Master/PhD) selon la langue du mémoire.',
        chinese_humanities_bachelor_hsk5_180: 'Lettres, droit et commerce en chinois exigent souvent HSK 5 ≥ 180 (210+ dans les meilleures universités).',
        chinese_humanities_postgrad_hsk5_210: 'Master/PhD en lettres ou TCSOL exigent couramment HSK 5 ≥ 210 ou HSK 6 ≥ 180.',
        chinese_stem_bachelor_hsk4_180: 'Seuil MOE standard HSK 4 ≥ 180 en sciences/ingénierie (SJTU peut exiger HSK 5 ≥ 200).',
        chinese_stem_postgrad_hsk5_180: 'Master/PhD scientifiques en chinois demandent généralement HSK 5 ≥ 180.',
        chinese_degree_graduation_hsk5: 'Niveau HSK 5+ et soutenance en chinois exigés pour le diplôme.',
        chinese_advanced_graduation_hsk6: 'Niveau HSK 5–6 et thèse rédigée/soutenue en chinois.',
      },
      warnings: {
        warning_english_bachelor_hsk4_graduation_surprise:
          'Piège fréquent : zéro HSK à l’entrée ne dispense pas du HSK 4 à la sortie. Anticipez des cours de chinois dès la 1re année.',
        warning_english_postgrad_hsk3_graduation_mandate:
          'Règle obligatoire : même en Master/PhD tout en anglais, des cours de chinois et le HSK 3 sont exigés pour obtenir le diplôme.',
        warning_bilingual_dual_language_proof:
          'Vérifiez si les deux certificats (HSK + anglais) doivent être fournis avant la date limite.',
        warning_chinese_top_uni_higher_hsk:
          'Les universités du groupe C9/985 (Tsinghua, Pékin, Fudan, SJTU) relèvent souvent le seuil d’entrée à HSK 5 (200–210) ou HSK 6.',
      },
    },
    faqsTitle: 'Questions fréquentes',
    faqs: [
      {
        question: 'Puis-je postuler à la fois au CSC Type A et au CSC Type B ?',
        answer:
          'Le Type B limite à 1 seule candidature universitaire active, et il est interdit de cumuler une nomination Type A et Type B sur le même cycle.',
      },
      {
        question: 'Où vérifier le code officiel à 5 chiffres d’une université ?',
        answer:
          'Confirmez toujours l’Agency Number sur la page officielle .edu.cn de l’université ou sur campuschina.org.',
      },
      {
        question: 'Qui doit passer l’examen CSCA en 2026/27 ?',
        answer:
          'Tous les candidats CSC en Licence dès 2026/27, ainsi que les candidats autofinancés de certaines grandes universités comme SJTU ou Beihang.',
      },
      {
        question: 'Le HSK 4 est-il vraiment obligatoire pour valider un MBBS en anglais ?',
        answer:
          'Oui. Les normes officielles du ministère chinois de l’Éducation imposent le HSK 4 avant la diplomation en Licence/MBBS en anglais, et le HSK 3 en Master/PhD.',
      },
    ],
  },

  es: {
    metaTitle: 'Herramientas de decisión para China: Elegibilidad, CSC Tipo A/B, CSCA y HSK',
    metaDescription:
      'Cuatro asistentes interactivos para estudiar en China: comprobador de elegibilidad (5 preguntas), guía CSC Tipo A/B y códigos de agencia, materias CSCA y doble umbral HSK.',
    eyebrow: 'Herramientas interactivas de admisión',
    title: 'Suite de decisión para estudiar en China',
    description:
      'Verifica las normas de nacionalidad, los límites entre CSC Tipo A y Tipo B, las materias del examen CSCA 2026/27 y los requisitos de HSK al ingreso y al graduarte.',
    breadcrumbs: {
      home: 'Inicio',
      tools: 'Herramientas',
    },
    quickNavLabel: 'Navegación rápida de herramientas',
    navItems: [
      { id: 'eligibility-checker', label: '1. Elegibilidad' },
      { id: 'agency-type-ab', label: '2. Tipo A/B y código' },
      { id: 'csca-mapping', label: '3. Materias CSCA' },
      { id: 'hsk-thresholds', label: '4. Umbrales HSK' },
      { id: 'professor-outreach-kit', label: '5. Kit de correos a profesores' },
      { id: 'csca-prep-guide', label: '6. Guía CSCA 2026/27' },
    ],
    shared: {
      officialPortalLink: 'Portal de admisión',
      atlasProfileLink: 'Perfil en Atlas',
      cscGuideLink: 'Plazos y reglas CSC 2027',
      matchToolLink: 'Ir al Matching con IA',
      certaintyLink: 'Ver planes y precios',
      referenceCaveatBadge: 'Confirmar en .edu.cn',
    },
    eligibility: {
      badge: 'Herramienta 01 · Test de 5 preguntas',
      title: 'Autocomprobador de elegibilidad',
      subtitle:
        'Comprueba la norma de 4 años (Documento MOE n.º 12), progresión académica, requisito CSCA y vías de financiación.',
      citizenshipLabel: '1. Ciudadanía e historial de pasaporte',
      citizenshipOptions: {
        foreign_passport: 'Ciudadano no chino con pasaporte extranjero válido',
        former_chinese_or_dual: 'Exciudadano chino o padre/madre ciudadanos chinos residentes en el extranjero',
      },
      highestDegreeLabel: '2. Máxima titulación completada (o por graduar)',
      highestDegreeOptions: {
        high_school: 'Bachillerato / educación secundaria',
        bachelor: 'Grado / Licenciatura',
        master: 'Máster / Maestría',
      },
      targetDegreeLabel: '3. Nivel de estudios objetivo en China',
      targetDegreeOptions: {
        bachelor: 'Grado / MBBS',
        master: 'Máster',
        doctorate: 'Doctorado (PhD)',
        chinese_language: 'Año de idioma chino / curso preparatorio',
      },
      languageLabel: '4. Nivel de idioma actual',
      languageOptions: {
        english_certified: 'IELTS / TOEFL o certificado de estudios en inglés listo',
        english_pending: 'Preferencia por inglés (nota aún pendiente)',
        hsk_4: 'HSK nivel 4 (180+)',
        hsk_5_plus: 'HSK nivel 5 o 6 (180–210+)',
        hsk_below_4: 'Menor a HSK 4 / chino inicial',
      },
      fundingLabel: '5. Preferencia de financiación',
      fundingOptions: {
        csc_full: 'Beca completa CSC (matrícula + residencia + estipendio)',
        provincial_or_uni: 'Exención provincial / universitaria o beca parcial',
        self_funded_budget: 'Autofinanciado con presupuesto ajustado (≤ ¥25.000/año)',
        self_funded_flexible: 'Autofinanciado (presupuesto flexible / grandes ciudades)',
      },
      verdicts: {
        eligible_strong: {
          label: 'Elegibilidad directa sólida',
          summary: 'Tu perfil cumple los requisitos base para solicitar admisión universitaria o beca directa.',
        },
        eligible_conditional: {
          label: 'Elegible con acciones pendientes',
          summary: 'La progresión académica es válida, pero debes completar las verificaciones de idioma o CSCA indicadas.',
        },
        action_required_citizenship: {
          label: 'Verificar norma MOE n.º 12',
          summary:
            'Quienes tuvieron nacionalidad china o padres chinos deben acreditar 4+ años con pasaporte extranjero y ≥ 2 años de residencia fuera de China antes del 30 de abril.',
        },
        action_required_prereq: {
          label: 'Desajuste en nivel académico',
          summary:
            'El Máster exige título de Grado y el Doctorado exige título de Máster antes de matricularse.',
        },
      },
      routesHeading: 'Rutas de solicitud recomendadas',
      routeLabels: {
        csc_type_a_bilateral: 'CSC Tipo A (Embajada / organismo nacional)',
        csc_type_b_university: 'CSC Tipo B (Programa directo de universidad — 1 cupo)',
        csca_undergrad_prep: 'Preparación examen CSCA de Grado',
        provincial_freshman_waiver: 'Exención provincial / municipal de nuevo ingreso',
        university_fellowship: 'Beca rectoral o departamental',
        provincial_government_scholarship: 'Beca de gobierno provincial',
        university_tuition_waiver: 'Exención de matrícula universitaria',
        self_funded_english_track: 'Vía autofinanciada en inglés',
        self_funded_chinese_track: 'Vía autofinanciada en chino',
        tier2_city_value_universities: 'Ciudades rentables (Xi’an, Wuhan, Nanjing, Chengdu)',
        direct_university_portal: 'Portal directo .edu.cn sin sobrecostes de agencia',
        chinese_language_prep: 'Año preparatorio de idioma chino',
        clec_teacher_scholarship: 'Beca CLEC para profesores de chino',
        self_funded_language_year: 'Año de inmersión en chino autofinanciado',
      },
      flagsHeading: 'Alertas y reglas clave',
      noFlagsLabel: 'No se detectan bloqueos para esta combinación.',
      flagLabels: {
        csca_mandatory_csc_undergrad:
          'Examen CSCA obligatorio para becas CSC de Grado desde 2026/27 — confirma materias en el portal .edu.cn.',
        citizenship_4yr_foreign_rule:
          'Aplica el Documento MOE n.º 12 (2020): prepara historial de pasaporte ≥ 4 años y sellos de ≥ 2 años en el extranjero.',
        degree_progression_mismatch:
          'El título objetivo requiere un grado académico previo superior.',
        hsk_upgrade_needed:
          'Tu nivel actual de chino está por debajo del umbral directo — valora programas en inglés o un año previo de idioma.',
        supervisor_letter_recommended:
          'En Máster/PhD CSC Tipo B, conseguir carta de aceptación de un profesor aumenta mucho tus opciones.',
      },
      matchCta: 'Ver programas compatibles',
    },
    agency: {
      badge: 'Herramienta 02 · Reglas CSC',
      title: 'Asistente CSC Tipo A / Tipo B y códigos de agencia',
      subtitle:
        'Evita invalidar tu única plaza Tipo B. Compara límites de solicitud y consulta códigos de referencia de 5 dígitos.',
      trackChoiceLabel: 'Vía CSC prevista',
      trackChoiceOptions: {
        unsure: 'Aún no lo sé — recomendar Tipo A o Tipo B',
        type_a: 'CSC Tipo A (Embajada / organismo de envío)',
        type_b: 'CSC Tipo B (Programa directo universitario)',
      },
      degreeLevelLabel: 'Nivel académico',
      degreeLevelOptions: {
        bachelor: 'Grado',
        master: 'Máster',
        doctorate: 'Doctorado (PhD)',
      },
      countryLabel: 'País / región de origen',
      countryOptions: {
        pakistan: 'Pakistán (HEC / Embajada)',
        thailand: 'Tailandia',
        vietnam: 'Vietnam',
        indonesia: 'Indonesia',
        bangladesh: 'Bangladés',
        africa_central_asia: 'África / Asia Central',
        other: 'Otro país / región',
      },
      universitySearchLabel: 'Buscar universidad del catálogo (nombre o código de 5 dígitos)',
      universitySearchPlaceholder: 'Ej.: Tsinghua, Zhejiang, 10003...',
      recommendedTrackHeading: 'Estrategia recomendada',
      trackTitles: {
        type_a: 'CSC Tipo A — Vía bilateral / Embajada',
        type_b: 'CSC Tipo B — Solicitud directa universitaria',
        parallel_warning: 'Verificar primero elegibilidad de Grado en Tipo B',
      },
      capRuleHeading: 'Límite de solicitudes',
      capRuleLabels: {
        typeA: 'Normalmente 2–3 preferencias universitarias mediante embajada u organismo nacional.',
        typeB: 'Estrictamente 1 solicitud universitaria activa en CSC Tipo B por convocatoria.',
      },
      agencySourceHeading: 'Dónde obtener el Agency Number oficial de 5 dígitos',
      agencySourceLabels: {
        typeA: 'Embajada de China o portal nacional de becas de tu país.',
        typeB: 'Convocatoria internacional oficial .edu.cn de la universidad elegida.',
      },
      countryHintHeading: 'Nota regional',
      countryHints: {
        dispatch_hint_pakistan:
          'El cupo HEC (~61–75 plazas) cierra temprano (dic.–ene.). En Máster/PhD conviene preparar 1 solicitud estratégica en Tipo B.',
        dispatch_hint_thailand:
          'Los solicitantes tailandeses suelen combinar nominaciones con exenciones universitarias o vías autofinanciadas.',
        dispatch_hint_vietnam:
          'Revisa los avisos de MOET y embajada para Tipo A; en Máster/PhD, Tipo B con carta de profesor es muy efectivo.',
        dispatch_hint_indonesia:
          'Combina el calendario Tipo A de la embajada con solicitudes directas Tipo B o becas provinciales.',
        dispatch_hint_bangladesh:
          'Alta competencia en Tipo A; en Máster/PhD contacta pronto con supervisores para Tipo B.',
        dispatch_hint_africa_central_asia:
          'Consulta las fechas Tipo A en tu Ministerio antes de bloquear tu única plaza Tipo B.',
        dispatch_hint_general:
          'Compara los plazos de tu embajada (Tipo A) con los cierres universitarios (ene.–mar. para Tipo B).',
      },
      caveatNotice:
        'Código de referencia — confirma el Agency Number 2027 exacto en el aviso .edu.cn de la universidad antes de enviar tu única solicitud Tipo B.',
      tableHeading: 'Universidades del catálogo y códigos de referencia de 5 dígitos',
      tableColumns: ['Universidad', 'Código referencia', 'Portal oficial', 'Perfil Atlas'],
      noUniversitiesMatch: 'No se encontraron universidades coincidentes.',
      codeNotListed: 'Ver aviso .edu.cn',
    },
    csca: {
      badge: 'Herramienta 03 · Examen de Grado 2026/27',
      title: 'Mapa de asignaturas CSCA',
      subtitle:
        'Basado en convocatorias oficiales 2026/27 (BUAA, SJTU, GDUFS). Consulta materias obligatorias e idioma del examen.',
      majorClusterLabel: 'Rama de Grado prevista',
      majorClusterOptions: {
        stem_engineering_cs: 'Ingeniería, Informática e IA',
        medicine_life_sciences: 'Medicina (MBBS) y Ciencias de la Vida',
        economics_business: 'Economía, Finanzas y Gestión',
        humanities_arts_law: 'Humanidades, Diseño y Derecho',
      },
      teachingLanguageLabel: 'Idioma de enseñanza',
      teachingLanguageOptions: {
        English: 'Programa en inglés',
        Chinese: 'Programa en chino',
      },
      fundingTrackLabel: 'Tipo de financiación',
      fundingTrackOptions: {
        csc_undergrad: 'Solicitante de beca CSC de Grado',
        self_funded_undergrad: 'Autofinanciado / beca universitaria',
      },
      requirementHeading: 'Estado del requisito CSCA',
      requirementRequired: 'Obligatorio para becas CSC de Grado (desde 2026/27)',
      requirementCheckUni: 'Consultar aviso universitario (exigido también en autofinanciados de universidades C9/985)',
      mandatoryHeading: 'Asignaturas obligatorias',
      electiveHeading: 'Asignaturas específicas / optativas',
      languageRuleHeading: 'Idioma del examen',
      englishRuleText:
        'Los programas en inglés exigen realizar Matemáticas y ciencias en inglés.',
      chineseRuleText:
        'Los programas en chino exigen pruebas en idioma chino y Chino Profesional (Ciencias o Humanidades).',
      reminderHeading: 'Recordatorio de verificación',
      cscReminderText:
        'Según los avisos 2026/27 (Beihang, SJTU, GDUFS), los candidatos CSC de Grado deben presentar resultados CSCA válidos.',
      selfFundedReminderText:
        'Universidades líderes como SJTU y Beihang exigen también CSCA antes de junio de 2027 para estudiantes autofinanciados.',
      subjectLabels: {
        Mathematics: 'Matemáticas',
        'Professional Chinese (Science & Engineering)': 'Chino Profesional (Ciencias e Ingeniería)',
        'Professional Chinese (Arts & Humanities)': 'Chino Profesional (Artes y Humanidades)',
        Physics: 'Física',
        'Chemistry (required for Materials, Chemical & Energy tracks)': 'Química (requerida en Materiales, Química y Energía)',
        Chemistry: 'Química',
        'Physics or Biology (confirm target MBBS / Life Sciences syllabus)': 'Física o Biología (confirmar plan MBBS)',
        'Mathematics-only core at most universities (verify quantitative economics rules)': 'Núcleo solo de Matemáticas en la mayoría de facultades',
        'Chinese Reading & Writing (Arts/Humanities CSCA paper)': 'Lectura y redacción en chino (Humanidades CSCA)',
        'No Physics or Chemistry; check university interview or portfolio rules': 'Sin Física ni Química; revisar entrevista o portafolio',
      },
    },
    hsk: {
      badge: 'Herramienta 04 · Estándares MOE China',
      title: 'Doble umbral HSK: Admisión vs. Graduación',
      subtitle:
        'Aunque no necesites HSK para entrar a un programa en inglés, el Ministerio exige HSK 3 o HSK 4 para poder graduarte.',
      degreeLevelLabel: 'Nivel de estudios',
      degreeLevelOptions: {
        bachelor: 'Grado / MBBS',
        master: 'Máster',
        doctorate: 'Doctorado (PhD)',
      },
      teachingLanguageLabel: 'Idioma de instrucción',
      teachingLanguageOptions: {
        English: 'En inglés',
        Chinese: 'En chino',
        Bilingual: 'Bilingüe',
      },
      majorClusterLabel: 'Área de estudio',
      majorClusterOptions: {
        stem_engineering_cs: 'STEM, Ingeniería e Informática',
        medicine_mbbs: 'Medicina / MBBS',
        humanities_arts_law_business: 'Humanidades, Derecho y Negocios',
        chinese_language_tcsol: 'Idioma chino y TCSOL',
      },
      admissionHeading: 'En la admisión (solicitud)',
      graduationHeading: 'Antes de graduarte (título)',
      exemptLabel: 'Sin HSK al ingreso (requiere certificado de inglés)',
      levelPrefix: 'HSK nivel',
      minScorePrefix: 'Nota mín.',
      notes: {
        english_admission_hsk_exempt: 'Presenta IELTS (6.0–6.5), TOEFL (80+) o certificado de estudios previos en inglés.',
        english_bachelor_graduation_hsk4: 'Según los estándares MOE, los graduados de Grado en inglés deben aprobar HSK 4.',
        english_mbbs_graduation_hsk4: 'Los estudiantes de MBBS en inglés deben obtener HSK 4 antes de prácticas clínicas y graduación.',
        english_postgrad_graduation_hsk3: 'Los egresados de Máster y Doctorado en inglés deben alcanzar al menos HSK 3.',
        bilingual_admission_hsk4_plus_english: 'Los programas bilingües suelen pedir HSK 4 (180+) junto a acreditación de inglés.',
        bilingual_graduation_hsk: 'Se exige HSK 4 (Grado) o HSK 5 (Máster/PhD) según el idioma de la tesis.',
        chinese_humanities_bachelor_hsk5_180: 'Humanidades, Derecho y Negocios en chino suelen pedir HSK 5 ≥ 180 (210+ en universidades top).',
        chinese_humanities_postgrad_hsk5_210: 'Máster/PhD en humanidades o TCSOL suelen requerir HSK 5 ≥ 210 o HSK 6 ≥ 180.',
        chinese_stem_bachelor_hsk4_180: 'Base estándar HSK 4 ≥ 180 en ciencias/ingeniería (SJTU puede exigir HSK 5 ≥ 200).',
        chinese_stem_postgrad_hsk5_180: 'Posgrados científicos en chino exigen habitualmente HSK 5 ≥ 180.',
        chinese_degree_graduation_hsk5: 'Requiere HSK 5+ y defensa de tesis en chino para graduarse.',
        chinese_advanced_graduation_hsk6: 'Se exige nivel HSK 5–6 y defensa doctoral en chino.',
      },
      warnings: {
        warning_english_bachelor_hsk4_graduation_surprise:
          'Sorpresa habitual: entrar sin HSK no exime de graduarse con HSK 4. Planifica clases de chino desde el primer año.',
        warning_english_postgrad_hsk3_graduation_mandate:
          'Norma obligatoria: incluso en Máster/PhD en inglés deberás cursar chino obligatorio y aprobar HSK 3.',
        warning_bilingual_dual_language_proof:
          'Verifica si debes adjuntar certificados tanto de HSK como de inglés antes del cierre.',
        warning_chinese_top_uni_higher_hsk:
          'Universidades C9/985 (Tsinghua, Pekín, Fudan, SJTU) suelen elevar el ingreso a HSK 5 (200–210) o HSK 6.',
      },
    },
    faqsTitle: 'Preguntas frecuentes',
    faqs: [
      {
        question: '¿Puedo solicitar CSC Tipo A y Tipo B el mismo año?',
        answer:
          'En Tipo B solo se permite 1 solicitud universitaria activa y la normativa CSC prohíbe acumular nominaciones simultáneas entre Tipo A y Tipo B.',
      },
      {
        question: '¿Dónde compruebo el Agency Number oficial de 5 dígitos?',
        answer:
          'Confirma siempre el código exacto en la convocatoria oficial .edu.cn de la universidad o en campuschina.org.',
      },
      {
        question: '¿Quién debe presentar el examen CSCA en 2026/27?',
        answer:
          'Todos los solicitantes de beca CSC de Grado desde 2026/27, además de solicitantes autofinanciados en universidades como SJTU o Beihang.',
      },
      {
        question: '¿Es obligatorio el HSK 4 para graduarse en MBBS o Grado en inglés?',
        answer:
          'Sí. Las normas de calidad del Ministerio de Educación de China exigen HSK 4 para graduarse en Grado/MBBS en inglés y HSK 3 para Máster/PhD.',
      },
    ],
  },
}

export function getToolsCopy(locale: LaunchLocale): ToolsCopy {
  return toolsCopyByLocale[locale] ?? toolsCopyByLocale.en
}
