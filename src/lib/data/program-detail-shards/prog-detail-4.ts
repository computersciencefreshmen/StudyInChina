import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 4 (80 non-STEM programs): Business / MBA / Finance / Economics (22),
 * Medicine / Public Health / Pharmacy / Dentistry (20), Law / International Relations (14),
 * Humanities / Journalism / Literature (12), and Design / Arts (12).
 * Every statement is grounded in content/data/programs.json, universities.json and
 * admission-cycles.json; unconfirmed durations, fees, deadlines and course lists are
 * explicitly flagged rather than fabricated.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })

const NO_COURSE_LIST = t(
  'The verified catalog sources do not list individual courses; confirm the module syllabus and supervisor options on the official programme page.',
  '已核实的目录资料未逐门列出课程清单；具体课程模块与导师方向请以学校官方专业页面为准。',
)

const XMU_SIMING = t('Siming Campus', '思明校区')
const XMU_ZHANGZHOU = t('Zhangzhou Campus', '漳州校区')

const XMU_EN_LANG = t(
  'English-taught. Requires TOEFL iBT 80+ (XMU code C310) or IELTS Academic 6.0+; a prior-degree English-medium certificate or XMU-recognized equivalent is accepted, and applicants from countries with English as an official language are exempt.',
  '英文授课。须提供TOEFL iBT 80分及以上（机构代码C310）或IELTS Academic 6.0及以上；可提交前置学历英文授课证明或厦大认可的同等证明，英语为官方语言国家的申请者免交。',
)
const XMU_ZH_LANG = t(
  'Chinese-taught. Requires HSK Level 5 with 210 points or above; a university certificate confirming Chinese as the prior-degree teaching medium may replace HSK.',
  '中文授课。须达到HSK 5级210分及以上；前置学历为中文授课者可提供毕业院校出具的授课语言证明代替HSK。',
)
const XMU_UG_EN_LANG = t(
  'English-taught. Requires TOEFL iBT 80+ (XMU code C310) or IELTS Academic 6.0+ (exemptions follow XMU rules for English-medium prior study or official-English countries). CSCA requirements follow XMU’s 2027 undergraduate guide.',
  '英文授课。须提供TOEFL iBT 80分及以上（机构代码C310）或IELTS Academic 6.0及以上（前置英文授课或英语官方语言国家豁免按厦大规定办理）；CSCA考试要求以厦大2027本科指南为准。',
)

const XMU_ELIG_COMMON = [
  t('Non-Chinese citizen in good physical and mental health holding a valid foreign ordinary passport.', '身心健康、持外国有效普通护照的非中国籍公民。'),
  t('Applicants of Chinese origin must complete the application-system nationality pre-screening and present original papers at enrollment.', '外籍华人等须按系统要求提交国籍预审材料并在入学时携带原件复核。'),
]
const XMU_GRAD_MATS = [
  t('Ordinary passport bio page (valid beyond 31 October 2027), birth certificate, and parents’ valid identity documents.', '普通护照首页（有效期至2027年10月31日后）、出生证明及父母有效身份证件。'),
  t('Degree certificates and complete transcripts (expected-graduation proof accepted for current students; non-Mainland degrees require notarization), plus language proof.', '学历学位证书及完整成绩单（应届生可先交预毕业证明；境外学位须公证）及语言水平证明。'),
  t('Two recommendation letters from associate professors or above, CV, a 1,000+ character/word study-research plan, and optional stamped supervisor pre-acceptance letter.', '两封副教授及以上专家推荐信、个人简历、不少于1000字的学习研究计划，以及可选的导师签字学院盖章接收意向函。'),
  t('Foreigner physical-examination record with X-ray/ECG/lab scans (valid 6 months), financial-guarantee form, and police clearance within 6 months.', '6个月内有效的外国人体格检查表及X光/心电图/化验扫描件、经济担保材料及6个月内无犯罪记录证明。'),
]

const NJU_UG_LANG = t(
  'Chinese-taught. Entry requires HSK Level 5 (180+ total, each subscore at least 60; Malaysian UEC may replace HSK). CSCA subjects: Liberal Arts Chinese and Mathematics tested in Chinese.',
  '中文授课。入学须达HSK 5级180分以上且单项不低于60分（马来西亚独中UEC可替代）。CSCA必考科目：文科中文、数学，测试语种须选中文。',
)
const NJU_UG_ELIG = [
  t('Non-Chinese citizen in good health, aged 18–30 in 2027, holding a senior high-school diploma or above.', '身心健康、非中国籍公民，2027年须年满18周岁且不超过30周岁，具有高中毕业及以上学历。'),
  t('Must comply with MOE Document No. 12 [2020] nationality and overseas-residence rules for applicants of Chinese origin.', '须符合教育部教外函〔2020〕12号文件关于华裔及转国籍申请者的相关规定。'),
]
const NJU_UG_MATS = [
  t('Ordinary passport valid beyond 1 March 2028 (plus prior China visa/residence pages if applicable).', '有效期不早于2028年3月1日的普通护照首页（如有来华签证或居留许可须一并上传）。'),
  t('Full-time 3-year senior high-school diploma (or expected-graduation proof) and complete 3-year transcripts with notarized EN/ZH translations where needed.', '三年全日制高中毕业证书或预毕业证明、高中三年完整成绩单（非中英文须附翻译公证件）。'),
  t('HSK Level 5 certificate (or UEC), CSCA score report, 1–2 recommendation letters from high-school teachers, and an undergraduate study plan.', 'HSK 5级证书（或UEC）、CSCA成绩单、1–2封高中教师推荐信及本科学习计划。'),
]

function xmuGrad(p: {
  level: 'master' | 'doctorate'
  lang: 'en' | 'zh'
  name: LocalizedText
  faculty: LocalizedText
  months: number
  scope: LocalizedText
  campus?: LocalizedText
  artsWork?: boolean
}): ProgramDetails {
  const isDoc = p.level === 'doctorate'
  const age = isDoc ? '50' : '45'
  const prior = isDoc
    ? t('Hold a master’s degree or be a graduating master’s student.', '应届硕士毕业生或具有硕士以上学历。')
    : t('Hold a bachelor’s degree or be a graduating undergraduate student.', '应届本科毕业生或具有大学本科以上学历。')
  const classNote = !isDoc && p.lang === 'en'
    ? [t('English-taught master’s cohorts generally open with at least 5 enrolled students.', '英文授课国际硕士项目原则上开班人数须达5人及以上。')]
    : []
  const mats = p.artsWork
    ? [...XMU_GRAD_MATS, t('Arts applicants must upload personal creative works (audio/video, paintings, etc.) under Other Supporting Materials.', '艺术类申请者须在“其他辅助材料”中上传个人作品（音像、绘画等）。')]
    : XMU_GRAD_MATS
  return {
    faculty: p.faculty,
    overview: t(
      `${p.name.en} is a ${p.months}-month ${p.lang === 'en' ? 'English-taught' : 'Chinese-taught'} ${isDoc ? 'doctoral' : 'master’s'} programme at Xiamen University’s ${p.faculty.en}. ${p.scope.en}`,
      `${p.name.zh}是厦门大学${p.faculty.zh}开设的${p.months}个月制${p.lang === 'en' ? '英文' : '中文'}授课${isDoc ? '博士' : '硕士'}项目。${p.scope.zh}`,
    ),
    qualification: isDoc ? t('Doctoral degree', '博士学位') : t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: p.lang === 'en' ? XMU_EN_LANG : XMU_ZH_LANG,
    curriculumHighlights: [p.scope, NO_COURSE_LIST],
    eligibility: [
      ...XMU_ELIG_COMMON,
      t(`Generally aged ${age} or below by 1 September 2027. ${prior.en}`, `截至2027年9月1日前年龄一般不超过${age}周岁。${prior.zh}`),
      ...classNote,
    ],
    applicationMaterials: mats,
    campus: p.campus ?? XMU_SIMING,
  }
}

function njuUg(name: LocalizedText, faculty: LocalizedText, scope: LocalizedText): ProgramDetails {
  return {
    faculty,
    overview: t(
      `${name.en} is a four-year (48-month) Chinese-taught bachelor’s programme offered by Nanjing University’s ${faculty.en}. ${scope.en}`,
      `${name.zh}是南京大学${faculty.zh}开设的四年制（48个月）中文授课本科项目。${scope.zh}`,
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: NJU_UG_LANG,
    curriculumHighlights: [scope, NO_COURSE_LIST],
    eligibility: NJU_UG_ELIG,
    applicationMaterials: NJU_UG_MATS,
  }
}

export const PROGRAM_DETAIL_SHARD_4: Record<string, ProgramDetails> = {
  'xiamen-university-doctorate-english-1202z1-78a74cd2': xmuGrad({
    level: 'doctorate', lang: 'en',
    name: t('Finance (Degree of Management)', '财务学'),
    faculty: t('Institute for Financial and Accounting Studies', '财务管理与会计研究院'),
    months: 48,
    scope: t('Focuses on corporate finance, capital markets and financial management research (48 months standard, up to 96 months).', '聚焦公司财务、资本市场与财务管理研究（标准学制48个月，最长96个月）。'),
  }),
  'xiamen-university-doctorate-english-120201-78a74cd2': xmuGrad({
    level: 'doctorate', lang: 'en',
    name: t('Accounting', '会计学'),
    faculty: t('Institute for Financial and Accounting Studies', '财务管理与会计研究院'),
    months: 48,
    scope: t('Covers financial accounting, auditing and management accounting research (48 months standard, up to 96 months).', '涵盖财务会计、审计与管理会计方向博士研究（标准学制48个月，最长96个月）。'),
  }),
  'tjfsu-international-business-master-english': {
    faculty: t('School of International Business', '国际商学院'),
    overview: t(
      'International Business is a 24-month English-taught master’s programme hosted by Tianjin Foreign Studies University’s School of International Business.',
      '国际商务是天津外国语大学国际商学院开设的24个月制英文授课硕士项目。',
    ),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires IELTS 6.0+, TOEFL 80+, or an equivalent English proficiency certificate (confirm accepted subtype and validity with TJFSU).',
      '英文授课。须提交雅思6.0及以上、托福80及以上或同等英语水平证明（具体考试类型与有效期须向天外确认）。',
    ),
    curriculumHighlights: [
      t('Two-year international business training under the School of International Business.', '由国际商学院培养的两年制国际商务研究生课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen complying with MOE Document No. 12 [2020], in good health and holding a bachelor’s degree (equivalent qualifications require university review; confirm age-35 boundary with TJFSU).', '符合教育部教外函〔2020〕12号文件的非中国籍公民，身心健康，具学士学位（同等学历须校方认定；35周岁边界表述请向校方确认）。'),
    ],
    applicationMaterials: [
      t('Ordinary passport scan valid beyond 31 October 2028, bachelor’s certificate (or expected-graduation proof), full transcripts, and English proficiency proof.', '有效期晚于2028年10月31日的普通护照扫描件、本科学历学位或预毕业证明、完整成绩单及英语水平证明。'),
      t('TJFSU-template study/research plan, two signed academic recommendations, Foreigner Physical Examination Form (6-month validity), police clearance, and bank deposit proof (> CNY 40,000).', '天外模板学习研究计划、两封学术推荐信、6个月内外国人体格检查表、无犯罪记录证明及4万元以上银行存款证明。'),
    ],
  },
  'zhejiang-university-business-administration-master': {
    faculty: t('Zhejiang University School of Management (check official guide)', '浙江大学管理学院（以官方简章为准）'),
    overview: t(
      'Business Administration (iMBA) is a 24-month English-taught master’s programme at Zhejiang University.',
      '工商管理（iMBA）是浙江大学开设的24个月制英文授课硕士项目。',
    ),
    qualification: t('Master of Business Administration (iMBA)', '工商管理硕士（iMBA）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires IELTS 6.5, TOEFL 90, Duolingo 120, CAE/CPE 180, or qualifying English-medium degree proof (native-English-country applicants exempt per official guide).',
      '英文授课。须提供IELTS 6.5、TOEFL 90、Duolingo 120、CAE/CPE 180或合规全英文授课学位证明（官方认可英语母语国家申请者可豁免）。',
    ),
    curriculumHighlights: [
      t('Two-year English-taught international MBA curriculum at Zhejiang University.', '浙江大学两年制全英文国际工商管理硕士培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a bachelor’s degree or equivalent; confirm work-experience and GMAT/GRE expectations on ZJU’s official graduate guide.', '持有效外国护照的非中国籍公民，具学士学位或同等学历；工作年限与GMAT/GRE要求请以浙大官方研究生简章为准。'),
    ],
    applicationMaterials: [
      t('Valid passport copy, bachelor’s degree certificate and complete transcripts.', '有效护照复印件、本科学位证书及完整成绩单。'),
      t('English proficiency score or exemption proof, recommendation letters, personal statement/CV and supporting documents listed on ZJU’s portal.', '英语水平证明或豁免证明、推荐信、个人陈述/简历及浙大网申系统要求的其他材料。'),
    ],
  },
  'zhejiang-university-finance-imf-master': {
    faculty: t('Zhejiang University Academy of Internet Finance / School of Economics (check official guide)', '浙江大学相关经济与金融学院（以官方简章为准）'),
    overview: t(
      'Finance (iMF) is a 24-month English-taught Master of Finance programme at Zhejiang University.',
      '金融（iMF）是浙江大学开设的24个月制英文授课金融硕士项目。',
    ),
    qualification: t('Master of Finance (iMF)', '金融硕士（iMF）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires IELTS 6.5, TOEFL 90, Duolingo 120, CAE/CPE 180, or qualifying English-medium degree proof (native-English-country applicants exempt per official guide).',
      '英文授课。须提供IELTS 6.5、TOEFL 90、Duolingo 120、CAE/CPE 180或合规全英文授课学位证明（官方认可英语母语国家申请者可豁免）。',
    ),
    curriculumHighlights: [
      t('Two-year English-taught graduate finance training at Zhejiang University.', '浙江大学两年制全英文金融硕士研究生培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a bachelor’s degree or equivalent.', '持有效外国护照的非中国籍公民，具学士学位或同等学历。'),
    ],
    applicationMaterials: [
      t('Valid passport copy, bachelor’s degree certificate, official transcripts and English proficiency proof.', '有效护照复印件、本科学位证书、官方成绩单及英语水平证明。'),
      t('Recommendation letters, personal statement, CV and additional items required in ZJU’s graduate admission brochure.', '推荐信、个人陈述、简历及浙大研究生招生简章要求的其他材料。'),
    ],
  },
  'tsinghua-university-tsinghua-global-mba-program-master': {
    faculty: t('School of Economics and Management, Tsinghua University', '清华大学经济管理学院'),
    overview: t(
      'Tsinghua Global MBA Program is an English-taught master’s programme listed in Tsinghua University’s graduate catalog (standard duration is not stated in the catalog record; confirm on the official programme page).',
      '清华全球工商管理硕士项目是清华大学研究生目录收录的英文授课硕士项目（目录记录未列明标准学制，请以官方项目页为准）。',
    ),
    qualification: t('Master of Business Administration (Global MBA)', '工商管理硕士（Global MBA）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog record lists no fixed minimum test cutoff; consult Tsinghua SEM’s official MBA admissions guide for GMAT/GRE and English-proficiency requirements.',
      '英文授课。目录记录未列明具体分数线；GMAT/GRE及英语能力要求请查阅清华经管学院官方MBA招生简章。',
    ),
    curriculumHighlights: [
      t('English-medium MBA programme at Tsinghua University; check the official programme page for modules and joint/exchange options.', '清华大学英文授课MBA项目；具体课程模块与合作交流安排请以官方项目页为准。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a recognized bachelor’s degree; verify post-graduation work-experience rules on Tsinghua’s official MBA page.', '持有效外国护照的非中国籍公民，具中国认可的学士学位；工作年限要求请以清华MBA官方页面为准。'),
    ],
    applicationMaterials: [
      t('Passport bio page, bachelor’s degree certificate and verification report, complete undergraduate transcripts and two recommendation letters.', '护照信息页、学士学位证书及认证报告、完整本科成绩单及两封推荐信。'),
      t('Personal statement/essays, CV, GMAT/GRE and language test scores as specified by Tsinghua University’s graduate portal.', '按清华大学研究生招生系统要求提交个人陈述/文书、简历、GMAT/GRE及语言成绩证明。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'sufe-finance-master-chinese': {
    faculty: t('Shanghai University of Finance and Economics (confirm host school on official guide)', '上海财经大学（具体培养学院以官方简章为准）'),
    overview: t(
      'Master of Finance is a 24-month (four-semester) Chinese-taught master’s programme at Shanghai University of Finance and Economics.',
      '金融硕士是上海财经大学开设的24个月（四学期）全日制中文授课硕士项目。',
    ),
    qualification: t('Master of Finance', '金融硕士'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Chinese-taught. Requires HSK Level 5 with 180 points (valid 2 years from test date); a university-issued certificate confirming a Chinese-taught bachelor’s programme may substitute.',
      '中文授课。须提供两年有效期内的HSK 5级180分及以上成绩；毕业院校出具的本科中文授课证明可替代HSK证书。',
    ),
    curriculumHighlights: [
      t('Two-year, four-semester Chinese-taught graduate finance training with September 2027 intake.', '两年四学期中文授课金融硕士培养项目，2027年9月入学。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen aged 18–45 inclusive, in good health, complying with PRC Nationality Law and holding a bachelor’s degree (or graduating before 2027 enrollment; equivalency requires SUFE review).', '年满18至45周岁（均含）、身心健康、符合《中国国籍法》的非中国籍公民，已获或将于2027年入学前取得学士学位（同等资格须上财确认）。'),
      t('Applicants passing initial document screening must attend an online interview.', '初审合格者须参加学校安排的网络面试。'),
    ],
    applicationMaterials: [
      t('2-inch color ID photo, passport bio page (valid beyond 31 January 2028), bachelor’s diploma/expected-graduation proof and complete stamped transcripts.', '两寸彩色证件照、有效期晚于2028年1月31日的护照首页、本科毕业证明或预计毕业证明及完整盖章成绩单。'),
      t('HSK Level 5 proof (or Chinese-MOI certificate), signed 800–1,000 word/character study plan in Chinese, two professor/associate-professor references, police clearance within 6 months and financial guarantee (sponsor >= 18).', 'HSK 5级或中文授课证明、800–1000字签名中文学习研究计划、两封教授/副教授推荐信、6个月内无犯罪记录证明及年满18岁担保人经济担保证明。'),
    ],
    campus: t('Shanghai', '上海'),
  },
  'sufe-international-business-master-chinese': {
    faculty: t('Shanghai University of Finance and Economics (confirm host school on official guide)', '上海财经大学（具体培养学院以官方简章为准）'),
    overview: t(
      'Master of International Business is a 24-month (four-semester) Chinese-taught master’s programme at Shanghai University of Finance and Economics.',
      '国际商务硕士是上海财经大学开设的24个月（四学期）全日制中文授课硕士项目。',
    ),
    qualification: t('Master of International Business', '国际商务硕士'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Chinese-taught. Requires HSK Level 5 with 180 points (valid 2 years from test date); a university-issued certificate confirming a Chinese-taught bachelor’s programme may substitute.',
      '中文授课。须提供两年有效期内的HSK 5级180分及以上成绩；毕业院校出具的本科中文授课证明可替代HSK证书。',
    ),
    curriculumHighlights: [
      t('Two-year, four-semester Chinese-taught graduate international business training with September 2027 intake.', '两年四学期中文授课国际商务硕士培养项目，2027年9月入学。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen aged 18–45 inclusive, in good health, complying with PRC Nationality Law and holding a bachelor’s degree (or graduating before 2027 enrollment; equivalency requires SUFE review).', '年满18至45周岁（均含）、身心健康、符合《中国国籍法》的非中国籍公民，已获或将于2027年入学前取得学士学位（同等资格须上财确认）。'),
      t('Applicants passing initial document screening must attend an online interview.', '初审合格者须参加学校安排的网络面试。'),
    ],
    applicationMaterials: [
      t('2-inch color ID photo, passport bio page (valid beyond 31 January 2028), bachelor’s diploma/expected-graduation proof and complete stamped transcripts.', '两寸彩色证件照、有效期晚于2028年1月31日的护照首页、本科毕业证明或预计毕业证明及完整盖章成绩单。'),
      t('HSK Level 5 proof (or Chinese-MOI certificate), signed 800–1,000 word/character study plan in Chinese, two professor/associate-professor references, police clearance within 6 months and financial guarantee (sponsor >= 18).', 'HSK 5级或中文授课证明、800–1000字签名中文学习研究计划、两封教授/副教授推荐信、6个月内无犯罪记录证明及年满18岁担保人经济担保证明。'),
    ],
    campus: t('Shanghai', '上海'),
  },
  'sufe-digital-economics-master-chinese': {
    faculty: t('Shanghai University of Finance and Economics (confirm host school on official guide)', '上海财经大学（具体培养学院以官方简章为准）'),
    overview: t(
      'Master of Digital Economics is a 24-month (four-semester) Chinese-taught master’s programme at Shanghai University of Finance and Economics.',
      '数字经济硕士是上海财经大学开设的24个月（四学期）全日制中文授课硕士项目。',
    ),
    qualification: t('Master of Digital Economics', '数字经济硕士'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Chinese-taught. Requires HSK Level 5 with 180 points (valid 2 years from test date); a university-issued certificate confirming a Chinese-taught bachelor’s programme may substitute.',
      '中文授课。须提供两年有效期内的HSK 5级180分及以上成绩；毕业院校出具的本科中文授课证明可替代HSK证书。',
    ),
    curriculumHighlights: [
      t('Two-year, four-semester Chinese-taught graduate digital economics programme with September 2027 intake.', '两年四学期中文授课数字经济硕士培养项目，2027年9月入学。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen aged 18–45 inclusive, in good health, complying with PRC Nationality Law and holding a bachelor’s degree (or graduating before 2027 enrollment; equivalency requires SUFE review).', '年满18至45周岁（均含）、身心健康、符合《中国国籍法》的非中国籍公民，已获或将于2027年入学前取得学士学位（同等资格须上财确认）。'),
      t('Applicants passing initial document screening must attend an online interview.', '初审合格者须参加学校安排的网络面试。'),
    ],
    applicationMaterials: [
      t('2-inch color ID photo, passport bio page (valid beyond 31 January 2028), bachelor’s diploma/expected-graduation proof and complete stamped transcripts.', '两寸彩色证件照、有效期晚于2028年1月31日的护照首页、本科毕业证明或预计毕业证明及完整盖章成绩单。'),
      t('HSK Level 5 proof (or Chinese-MOI certificate), signed 800–1,000 word/character study plan in Chinese, two professor/associate-professor references, police clearance within 6 months and financial guarantee (sponsor >= 18).', 'HSK 5级或中文授课证明、800–1000字签名中文学习研究计划、两封教授/副教授推荐信、6个月内无犯罪记录证明及年满18岁担保人经济担保证明。'),
    ],
    campus: t('Shanghai', '上海'),
  },
  'shanghai-university-of-finance-and-economics-international-economics-and': {
    faculty: t('Shanghai University of Finance and Economics (confirm host school on official guide)', '上海财经大学（具体培养学院以官方简章为准）'),
    overview: t(
      'International Economics and Trade is a four-year (48-month) English-taught bachelor’s programme at Shanghai University of Finance and Economics.',
      '国际经济与贸易（全英文）是上海财经大学开设的四年制（48个月）英文授课本科项目。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The reviewed catalog lists no specific IELTS/TOEFL threshold; confirm accepted English-proficiency proof and CSCA requirements on SUFE’s undergraduate guide.',
      '英文授课。已核目录未列明具体雅思/托福分数线；英语水平证明及CSCA要求请以上海财经大学本科招生简章为准。',
    ),
    curriculumHighlights: [
      t('Four-year full-English undergraduate training in international economics and trade.', '四年制全英文国际经济与贸易本科培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a senior high-school diploma or equivalent.', '持有效外国护照的非中国籍公民，具高中毕业学历或同等学力。'),
    ],
    applicationMaterials: [
      t('Valid passport copy, high-school diploma/expected-graduation proof and complete high-school transcripts.', '有效护照复印件、高中毕业证明或预毕业证明及完整高中成绩单。'),
      t('Language proficiency proof, study plan, recommendation letters and medical/clearance records per SUFE’s international undergraduate portal.', '按上财国际本科网申系统要求提交语言证明、学习计划、推荐信及体检/无犯罪证明。'),
    ],
    campus: t('Shanghai', '上海'),
  },
  'beijing-foreign-studies-university-finance-bachelor': {
    faculty: t('International Business School, Beijing Foreign Studies University (check official page)', '北京外国语大学国际商学院（以官方页面为准）'),
    overview: t(
      'Finance is a four-year (48-month) English-taught bachelor’s programme at Beijing Foreign Studies University.',
      'Finance（金融学）是北京外国语大学开设的四年制（48个月）英文授课本科项目。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires major-specific English proof and CSCA Mathematics per the reviewed BFSU undergraduate route.',
      '英文授课。按已核北外本科招生路线要求提交专业指定英语水平证明及CSCA数学成绩。',
    ),
    curriculumHighlights: [
      t('Four-year English-medium undergraduate finance curriculum.', '四年制英文授课金融学本科课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign ordinary passport and senior high-school completion.', '持外国有效普通护照的非中国籍公民，已完成高中学业。'),
    ],
    applicationMaterials: [
      t('Foreign ordinary passport copy, senior high-school graduation certificate and complete transcripts.', '外国普通护照复印件、高中毕业证书及完整成绩单。'),
      t('Major-specific English proficiency proof, CSCA Mathematics score and standard BFSU international undergraduate documents.', '专业指定英语证明、CSCA数学成绩及北外国际本科生招生规定材料。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'beijing-foreign-studies-university-international-business-bachelor': {
    faculty: t('International Business School, Beijing Foreign Studies University (check official page)', '北京外国语大学国际商学院（以官方页面为准）'),
    overview: t(
      'International Business is a four-year (48-month) English-taught bachelor’s programme at Beijing Foreign Studies University.',
      'International Business（国际商务）是北京外国语大学开设的四年制（48个月）英文授课本科项目。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires major-specific English proof and CSCA Mathematics per the reviewed BFSU undergraduate route.',
      '英文授课。按已核北外本科招生路线要求提交专业指定英语水平证明及CSCA数学成绩。',
    ),
    curriculumHighlights: [
      t('Four-year English-medium undergraduate international business curriculum.', '四年制英文授课国际商务本科课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign ordinary passport and senior high-school completion.', '持外国有效普通护照的非中国籍公民，已完成高中学业。'),
    ],
    applicationMaterials: [
      t('Foreign ordinary passport copy, senior high-school graduation certificate and complete transcripts.', '外国普通护照复印件、高中毕业证书及完整成绩单。'),
      t('Major-specific English proficiency proof, CSCA Mathematics score and standard BFSU international undergraduate documents.', '专业指定英语证明、CSCA数学成绩及北外国际本科生招生规定材料。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'university-of-international-business-and-economics-economics-bachelor': {
    faculty: t('University of International Business and Economics (confirm host school on official page)', '对外经济贸易大学（具体学院以官方页面为准）'),
    overview: t(
      'Economics is an English-taught bachelor’s programme at the University of International Business and Economics (standard duration is not listed in the catalog record; confirm on UIBE’s official undergraduate page).',
      'Economics（经济学）是对外经济贸易大学开设的英文授课本科项目（目录记录未列明标准学制，请以贸大官方本科页面为准）。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog record lists no fixed minimum test score; consult UIBE’s School of International Education for accepted English tests and CSCA requirements.',
      '英文授课。目录记录未列明最低考试分数；可接受英语考试及CSCA要求请向贸大国际学院确认。',
    ),
    curriculumHighlights: [
      t('English-medium undergraduate economics programme at UIBE.', '对外经济贸易大学英文授课经济学本科项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a high-school diploma or equivalent.', '持有效外国护照的非中国籍公民，具高中毕业证书或同等学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school graduation certificate, complete transcripts and English-proficiency evidence.', '护照复印件、高中毕业证书、完整成绩单及英语水平证明。'),
      t('Personal statement, recommendations and supporting items required by UIBE’s online admissions system.', '按对外经贸大学网申系统要求提交个人陈述、推荐信及其他材料。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'university-of-international-business-and-economics-finance-bachelor': {
    faculty: t('University of International Business and Economics (confirm host school on official page)', '对外经济贸易大学（具体学院以官方页面为准）'),
    overview: t(
      'Finance is an English-taught bachelor’s programme at the University of International Business and Economics (standard duration is not listed in the catalog record; confirm on UIBE’s official undergraduate page).',
      'Finance（金融学）是对外经济贸易大学开设的英文授课本科项目（目录记录未列明标准学制，请以贸大官方本科页面为准）。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog record lists no fixed minimum test score; consult UIBE’s School of International Education for accepted English tests and CSCA requirements.',
      '英文授课。目录记录未列明最低考试分数；可接受英语考试及CSCA要求请向贸大国际学院确认。',
    ),
    curriculumHighlights: [
      t('English-medium undergraduate finance programme at UIBE.', '对外经济贸易大学英文授课金融学本科项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a high-school diploma or equivalent.', '持有效外国护照的非中国籍公民，具高中毕业证书或同等学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school graduation certificate, complete transcripts and English-proficiency evidence.', '护照复印件、高中毕业证书、完整成绩单及英语水平证明。'),
      t('Personal statement, recommendations and supporting items required by UIBE’s online admissions system.', '按对外经贸大学网申系统要求提交个人陈述、推荐信及其他材料。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'jinan-university-international-economics-and-trade-bachelor': {
    faculty: t('Jinan University (confirm host college on official undergraduate guide)', '暨南大学（具体培养学院以本科招生简章为准）'),
    overview: t(
      'International Economics and Trade is a four-year (48-month) English-taught bachelor’s programme at Jinan University.',
      '国际经济与贸易是暨南大学开设的四年制（48个月）英文授课本科项目。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Listed thresholds: IELTS 5.5 overall (each component >= 5.0), TOEFL iBT 80, or SAT total score 1030 (per 2026 guide; confirm current-cycle requirements with Jinan University).',
      '英文授课。已列要求：雅思总分5.5且单项不低于5.0、托福iBT 80，或SAT总分1030（依据2026年简章，最新要求请向暨南大学确认）。',
    ),
    curriculumHighlights: [
      t('Four-year English-taught international economics and trade curriculum at Jinan University.', '暨南大学四年制英文授课国际经济与贸易本科课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a high-school graduation qualification.', '持有效外国护照的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport bio page, high-school diploma and transcripts, English-proficiency or SAT score report, and standard JNU undergraduate application documents.', '护照信息页、高中毕业证及成绩单、英语或SAT成绩证明及暨南大学国际本科招生规定材料。'),
    ],
    campus: t('Guangzhou', '广州'),
  },
  'nanjing-university-economics-bachelor': njuUg(
    t('Economics', '经济学'),
    t('Business School', '商学院'),
    t('Covers economic theory, quantitative analysis and Chinese/global economic policy.', '涵盖经济学理论、定量分析及中国与全球经济政策。'),
  ),
  'nanjing-university-finance-and-banking-bachelor': njuUg(
    t('Finance and Banking', '金融学'),
    t('Business School', '商学院'),
    t('Studies financial markets, banking, corporate finance and risk management.', '研习金融市场、银行学、公司金融与风险管理。'),
  ),
  'nanjing-university-accounting-bachelor': njuUg(
    t('Accounting', '会计学'),
    t('Business School', '商学院'),
    t('Focuses on financial reporting, managerial accounting, auditing and corporate governance.', '聚焦财务报告、管理会计、审计与公司治理。'),
  ),
  'nanjing-university-international-economics-and-trade-bachelor': njuUg(
    t('International Economics and Trade', '国际经济与贸易'),
    t('Business School', '商学院'),
    t('Focuses on international trade theory, cross-border commerce and global economic governance.', '聚焦国际贸易理论、跨境商贸与全球经济治理。'),
  ),
  'huaqiao-applied-economics-master-chinese': {
    faculty: t('School of Economics and Finance', '经济与金融学院'),
    overview: t(
      'Applied Economics is a 36-month (up to 60 months) Chinese-taught academic master’s programme at Huaqiao University’s School of Economics and Finance.',
      '应用经济学是华侨大学经济与金融学院开设的36个月制（最长60个月）中文授课学术型硕士项目。',
    ),
    qualification: t('Master (Academic degree)', '硕士（学术学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Chinese-taught in principle. Requires HSK Level 5 (180+); Chinese-MOI bachelor’s/master’s degree holders from Chinese universities or Malaysian Chinese independent high school graduates may submit corresponding certificates. Scholarship/pilot routes may differ.',
      '原则上汉语授课。须HSK 5级180分及以上；中国高校中文授课学位持有者或马来西亚华文独中毕业生可提交相应证明；奖学金或试点项目语言要求另定。',
    ),
    curriculumHighlights: [
      t('Three-year academic master’s training in applied economics at Quanzhou Campus.', '在泉州校区开展的三年制应用经济学学术硕士培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport (not simultaneously holding Chinese nationality), friendly towards China and in good health.', '持有效外国护照且不同时持有中国国籍的外国留学生，对华友好、身心健康。'),
      t('Graduating/recognized bachelor’s degree holder or approved equivalent qualification (2+ years post-diploma or undergraduate completion).', '应届或已获中国政府承认的学士学位，或符合规定年限的同等学力者。'),
    ],
    applicationMaterials: [
      t('Passport bio page (valid beyond 1 September 2027), degree/diploma certificates with notarization/authentication and stamped transcripts.', '有效期晚于2027年9月1日的护照首页、学历学位及公证/认证材料、盖章成绩单。'),
      t('HSK Level 5 proof, signed 800+ character/word study plan, two associate-professor+ recommendations, English medical form (6 months), police clearance and recent JPG photo.', 'HSK 5级证明、800字以上签名学习计划、两封副教授及以上推荐信、6个月内英文体检表、无犯罪记录及近期JPG证件照。'),
    ],
    campus: t('Quanzhou Campus', '泉州校区'),
  },
  'ecnu-international-trade-master-chinese': {
    faculty: t('School of Economics and Management', '经济与管理学院'),
    overview: t(
      'International Trade is a 36-month Chinese-taught Master of Economics programme at East China Normal University’s School of Economics and Management.',
      '国际贸易学是华东师范大学经济与管理学院开设的36个月制中文授课经济学硕士项目。',
    ),
    qualification: t('Master of Economics', '经济学硕士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Chinese-taught. Requires valid (2-year) HSK Level 5 >= 210 OR HSK Level 6 >= 180; a conditional exemption via an official Chinese-university letter confirming Chinese-medium prior degree study requires ECNU review.',
      '中文授课。须提供两年有效期内HSK 5级210分及以上或HSK 6级180分及以上成绩；中国高校中文授课前置学历证明申请豁免须经华东师大审核确认。',
    ),
    curriculumHighlights: [
      t('Three-year graduate training in international trade at ECNU’s Putuo Campus.', '在华东师范大学普陀校区开展的三年制国际贸易学研究生培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen with a valid passport, good conduct, no criminal record, holding a bachelor’s degree equivalent or above (prospective graduates must obtain originals before 1 September 2027).', '持有效护照的非中国籍公民，品行端正、无犯罪记录，具相当中国学士学位或以上学历（应届生须于2027年9月1日前取得原件）。'),
    ],
    applicationMaterials: [
      t('Passport (at least 1 year validity) + China visa pages, bachelor’s certificate/expected-graduation proof and complete official transcripts.', '有效期不少于一年的护照及在华签证页、本科学历学位或预计毕业证明及完整官方成绩单。'),
      t('Chinese proficiency proof, two signed recommendations dated after 1 September 2026 (associate professor+ or senior industry experts), 1,000+ character Chinese personal statement and plain-background photo.', '汉语水平证明、两封2026年9月1日后签发的副教授及以上或资深专家推荐信、1000字以上中文个人陈述及免冠证件照。'),
    ],
    campus: t('Putuo Campus', '普陀校区'),
  },
  'gap-sparse-depth-0808-zuel-imba-master-master': {
    faculty: t('Zhongnan University of Economics and Law (confirm host school on official guide)', '中南财经政法大学（具体学院以官方简章为准）'),
    overview: t(
      'International MBA (English-taught) is a 24-month English-taught master’s programme at Zhongnan University of Economics and Law.',
      '国际工商管理硕士（英文授课）是中南财经政法大学开设的24个月制英文授课硕士项目。',
    ),
    qualification: t('Master of Business Administration (iMBA)', '国际工商管理硕士（iMBA）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog lists no minimum test score; consult ZUEL’s International Education School for English test thresholds and exemptions.',
      '英文授课。目录未列明最低考试分数；英语测试门槛及豁免条件请向中南财经政法大学国际教育学院确认。',
    ),
    curriculumHighlights: [
      t('Two-year English-medium MBA curriculum focused on international business and management.', '聚焦国际商务与管理的两年制全英文MBA课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a recognized bachelor’s degree or equivalent.', '持有效外国护照的非中国籍公民，具认可的学士学位或同等学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s diploma and transcripts, English-proficiency evidence, two recommendation letters, study plan/CV and medical/police records per ZUEL’s international graduate guide.', '护照复印件、本科毕业证及成绩单、英语水平证明、两封推荐信、学习计划/简历及按中南大国际研究生简章要求的体检与无犯罪证明。'),
    ],
    campus: t('Wuhan', '武汉'),
  },
  'zhejiang-university-clinical-medicine-mbbs-bachelor': {
    faculty: t('Zhejiang University School of Medicine', '浙江大学医学院'),
    overview: t(
      'Clinical Medicine (MBBS) is a six-year (72-month) English-taught undergraduate medical programme at Zhejiang University.',
      '临床医学（MBBS）是浙江大学开设的六年制（72个月）英文授课医学本科项目。',
    ),
    qualification: t('Bachelor of Medicine and Bachelor of Surgery (MBBS)', '医学学士（MBBS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires IELTS Academic 6.0 (each subscore >= 5.0), TOEFL iBT 75 (each subscore >= 15), CAE 170, or Duolingo 100 (or qualifying IB/A-level exemption). High-school Math, Physics, Chemistry and Biology must each be >= 70%.',
      '英文授课。须提供雅思学术类6.0（单项不低于5.0）、托福iBT 75（单项不低于15）、CAE 170或多邻国100（或合规IB/A-level豁免）。高中数学、物理、化学、生物成绩均须不低于70%。',
    ),
    curriculumHighlights: [
      t('Six-year English-taught clinical medicine curriculum including pre-medical science, clinical coursework and medical internship.', '六年制全英文临床医学培养体系，涵盖基础医学、临床课程与医学实习。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport, high-school graduation certificate and >= 70% in Math, Physics, Chemistry and Biology; confirm CSCA requirements on ZJU’s latest undergraduate guide.', '持有效外国护照的非中国籍公民，具高中毕业学历且数理化生均达70%以上；CSCA要求请以浙大最新本科简章为准。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school diploma/expected-graduation certificate and complete transcripts.', '护照复印件、高中毕业证明或预毕业证明及完整成绩单。'),
      t('English test score or exemption proof, personal statement, recommendation letters and medical/clearance forms required by ZJU.', '英语成绩或豁免证明、个人陈述、推荐信及浙江大学规定的体检与无犯罪记录材料。'),
    ],
    campus: t('Hangzhou', '杭州'),
  },
  'southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b': {
    faculty: t('School of Medicine, Southeast University', '东南大学医学院'),
    overview: t(
      'Bachelor of Medicine and Bachelor of Surgery (MBBS) is an English-taught undergraduate medical programme at Southeast University (standard duration is not listed in the catalog record; confirm clinical-internship length on SEU’s official page).',
      '临床医学（MBBS）是东南大学开设的英文授课医学本科项目（目录记录未列明标准学制，具体学制与临床实习安排请以东南大学官方页面为准）。',
    ),
    qualification: t('Bachelor of Medicine and Bachelor of Surgery (MBBS)', '医学学士（MBBS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The reviewed catalog lists no fixed minimum test score; confirm English-proficiency and CSCA requirements with SEU’s College of International Students.',
      '英文授课。已核目录未列明最低考试分数；英语水平与CSCA要求请向东南大学海外教育学院确认。',
    ),
    curriculumHighlights: [
      t('English-medium undergraduate MBBS programme at Southeast University in Nanjing.', '东南大学在南京开设的全英文临床医学本科（MBBS）项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a senior high-school diploma with science prerequisites as specified by SEU.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历并满足东南大学理科成绩要求。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school graduation certificate and complete transcripts.', '护照复印件、高中毕业证书及完整成绩单。'),
      t('English proficiency proof, Foreigner Physical Examination Form, police clearance and financial guarantee as specified by SEU.', '按东南大学要求提交英语证明、外国人体格检查表、无犯罪记录证明及经济担保材料。'),
    ],
    campus: t('Nanjing', '南京'),
  },
  'nanjing-medical-university-clinical-medicine-mbbs-bachelor': {
    faculty: t('School of International Education, Nanjing Medical University', '南京医科大学国际教育学院'),
    overview: t(
      'Clinical Medicine (MBBS) is an English-taught undergraduate medical programme at Nanjing Medical University (60 months recorded in the catalog; confirm whether a separate clinical-internship year extends the total length).',
      '临床医学（MBBS）是南京医科大学开设的英文授课医学本科项目（目录记录为60个月；是否含额外临床实习学年请向校方确认）。',
    ),
    qualification: t('Bachelor of Medicine and Bachelor of Surgery (MBBS)', '医学学士（MBBS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog lists no fixed IELTS/TOEFL threshold; verify English, HSK-for-clinical-internship and CSCA rules with NJMU.',
      '英文授课。目录未列明具体雅思/托福分数线；英语要求、临床实习汉语要求及CSCA科目请向南京医科大学确认。',
    ),
    curriculumHighlights: [
      t('English-medium medical training covering pre-clinical and clinical disciplines at Nanjing Medical University.', '南京医科大学全英文临床医学培养项目，涵盖基础与临床医学课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a high-school diploma with biology/chemistry/physics/math background.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历及相应理科背景。'),
    ],
    applicationMaterials: [
      t('Passport bio page, high-school diploma and transcripts, English-proficiency evidence, medical form, police clearance and financial proof per NJMU’s official brochure.', '按南医大官方简章提交护照首页、高中毕业证及成绩单、英语证明、体检表、无犯罪记录及经济担保证明。'),
    ],
    campus: t('Nanjing', '南京'),
  },
  'nanjing-medical-university-public-health-and-preventive-medicine-master': {
    faculty: t('School of Public Health, Nanjing Medical University', '南京医科大学公共卫生学院'),
    overview: t(
      'Public Health and Preventive Medicine is an English-taught master’s programme at Nanjing Medical University (72 months recorded in the catalog; confirm exact standard/maximum duration on NJMU’s official notice).',
      '公共卫生与预防医学是南京医科大学开设的英文授课硕士项目（目录记录为72个月；具体标准与最长修业年限请以南医大官方通知为准）。',
    ),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog lists no fixed IELTS/TOEFL minimum; confirm accepted English proof with NJMU.',
      '英文授课。目录未列明固定雅思/托福最低分；可接受英语证明请向南京医科大学确认。',
    ),
    curriculumHighlights: [
      t('English-medium graduate public health and preventive medicine training at Nanjing Medical University.', '南京医科大学全英文公共卫生与预防医学研究生培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a bachelor’s degree in medicine or a related health discipline.', '持有效外国护照、身心健康的非中国籍公民，具医学或相关健康学科本科学士学位。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s diploma and complete transcripts, two academic recommendations, study/research plan, English proof, medical form and police clearance.', '护照复印件、本科学位证与完整成绩单、两封学术推荐信、学习研究计划、英语证明、体检表及无犯罪记录证明。'),
    ],
    campus: t('Nanjing', '南京'),
  },
  'guangzhou-medical-university-clinical-medicine-mbbs-bachelor': {
    faculty: t('Guangzhou Medical University (School of International Education)', '广州医科大学国际教育学院'),
    overview: t(
      'Clinical Medicine (MBBS) is a six-year (72-month) English-taught undergraduate medical programme at Guangzhou Medical University.',
      '临床医学（MBBS）是广州医科大学开设的六年制（72个月）英文授课临床医学本科项目。',
    ),
    qualification: t('Bachelor of Medicine and Bachelor of Surgery (MBBS)', '医学学士（MBBS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog record lists no fixed test score cutoff; verify English-proficiency and CSCA requirements with GMU.',
      '英文授课。目录记录未列明具体考试分数线；英语水平与CSCA要求请向广州医科大学确认。',
    ),
    curriculumHighlights: [
      t('Six-year English-taught MBBS curriculum including medical sciences and clinical training in Guangzhou.', '在广州开展的六年制全英文临床医学本科课程与临床训练。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and senior high-school graduation with science subjects.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历及理科成绩。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school diploma and transcripts, language proof, Foreigner Physical Examination Form, police clearance and financial statement.', '护照复印件、高中毕业证及成绩单、语言证明、外国人体格检查表、无犯罪记录证明及经济证明。'),
    ],
    campus: t('Guangzhou', '广州'),
  },
  'wenzhou-medical-university-mbbs-bachelor': {
    faculty: t('School of International Studies, Wenzhou Medical University', '温州医科大学国际教育学院'),
    overview: t(
      'Bachelor of Medicine and Bachelor of Surgery (MBBS) is a six-year (72-month) English-taught undergraduate medical programme at Wenzhou Medical University.',
      '临床医学（MBBS）是温州医科大学开设的六年制（72个月）英文授课临床医学本科项目。',
    ),
    qualification: t('Bachelor of Medicine and Bachelor of Surgery (MBBS)', '医学学士（MBBS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Confirm accepted English-proficiency evidence, HSK expectations for clinical rotations and CSCA rules on WMU’s international undergraduate brochure.',
      '英文授课。英语水平证明、临床实习汉语要求及CSCA科目请以温州医科大学国际本科招生简章为准。',
    ),
    curriculumHighlights: [
      t('Six-year English-taught MBBS curriculum combining pre-clinical study and hospital internship.', '六年制全英文MBBS课程，涵盖基础医学学习与临床医院实习。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a high-school diploma with science subjects.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历及理科背景。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school graduation certificate and transcripts, English proof, medical examination form, police clearance and financial guarantee.', '护照复印件、高中毕业证及成绩单、英语证明、体检表、无犯罪记录证明及经济担保证明。'),
    ],
    campus: t('Wenzhou', '温州'),
  },
  'wenzhou-medical-university-bds-bachelor': {
    faculty: t('School of Stomatology / School of International Studies, Wenzhou Medical University', '温州医科大学口腔医学院 / 国际教育学院'),
    overview: t(
      'Bachelor of Dental Surgery (BDS) is a five-year (60-month) English-taught undergraduate dentistry programme at Wenzhou Medical University.',
      '口腔医学（BDS）是温州医科大学开设的五年制（60个月）英文授课口腔医学本科项目。',
    ),
    qualification: t('Bachelor of Dental Surgery (BDS)', '口腔医学学士（BDS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Confirm accepted English-proficiency evidence, HSK clinical requirements and CSCA rules on WMU’s official brochure.',
      '英文授课。英语水平证明、临床汉语要求及CSCA科目请以温州医科大学官方简章为准。',
    ),
    curriculumHighlights: [
      t('Five-year English-taught undergraduate dental surgery training.', '五年制全英文口腔医学本科培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a senior high-school diploma with required science grades.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历并满足理科成绩要求。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school graduation certificate and transcripts, English proof, medical form, police clearance and financial guarantee.', '护照复印件、高中毕业证及成绩单、英语证明、体检表、无犯罪记录及经济担保证明。'),
    ],
    campus: t('Wenzhou', '温州'),
  },
  'wenzhou-medical-university-pharmaceutical-sciences-bachelor': {
    faculty: t('School of Pharmaceutical Sciences, Wenzhou Medical University', '温州医科大学药学院'),
    overview: t(
      'Pharmaceutical Sciences is a four-year (48-month) English-taught bachelor’s programme at Wenzhou Medical University.',
      '药学是温州医科大学开设的四年制（48个月）英文授课药学本科项目。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Confirm accepted English-proficiency evidence and CSCA requirements on WMU’s international undergraduate brochure.',
      '英文授课。英语水平证明及CSCA科目要求请以温州医科大学国际本科招生简章为准。',
    ),
    curriculumHighlights: [
      t('Four-year English-taught undergraduate pharmaceutical sciences programme.', '四年制全英文药学本科培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a senior high-school diploma.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school diploma and transcripts, English proof, medical examination record and police clearance.', '护照复印件、高中毕业证及成绩单、英语证明、体检表及无犯罪记录证明。'),
    ],
    campus: t('Wenzhou', '温州'),
  },
  'jinan-university-clinical-medicine-bachelor': {
    faculty: t('School of Medicine, Jinan University', '暨南大学医学院'),
    overview: t(
      'Clinical Medicine is a six-year (72-month) English-taught undergraduate medical programme at Jinan University.',
      '临床医学是暨南大学开设的六年制（72个月）英文授课医学本科项目。',
    ),
    qualification: t('Bachelor’s degree (MBBS)', '医学学士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Listed thresholds: IELTS 5.5 overall (each component >= 5.0), TOEFL iBT 80, or SAT total score 1030 (per 2026 guide; verify current-cycle conditions with Jinan University).',
      '英文授课。已列要求：雅思总分5.5且单项不低于5.0、托福iBT 80，或SAT总分1030（依据2026年简章，最新要求请向暨南大学确认）。',
    ),
    curriculumHighlights: [
      t('Six-year English-medium clinical medicine curriculum in Guangzhou.', '在广州开展的六年制英文授课临床医学本科培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and senior high-school graduation.', '持有效外国护照的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport bio page, high-school diploma and transcripts, English/SAT score report and JNU undergraduate application documents.', '护照首页、高中毕业证及成绩单、英语或SAT成绩证明及暨南大学国际本科申请材料。'),
    ],
    campus: t('Guangzhou', '广州'),
  },
  'jinan-university-pharmacy-bachelor': {
    faculty: t('College of Pharmacy, Jinan University', '暨南大学药学院'),
    overview: t(
      'Pharmacy is a four-year (48-month) English-taught bachelor’s programme at Jinan University.',
      '药学是暨南大学开设的四年制（48个月）英文授课药学本科项目。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Listed thresholds: IELTS 5.5 overall (each component >= 5.0), TOEFL iBT 80, or SAT total score 1030 (per 2026 guide; confirm current-cycle rules with Jinan University).',
      '英文授课。已列要求：雅思总分5.5且单项不低于5.0、托福iBT 80，或SAT总分1030（依据2026年简章，最新要求请向暨南大学确认）。',
    ),
    curriculumHighlights: [
      t('Four-year English-medium undergraduate pharmacy training in Guangzhou.', '在广州开展的四年制英文授课药学本科项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and senior high-school graduation.', '持有效外国护照的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport bio page, high-school diploma and transcripts, English/SAT score report and JNU undergraduate application documents.', '护照首页、高中毕业证及成绩单、英语或SAT成绩证明及暨南大学国际本科申请材料。'),
    ],
    campus: t('Guangzhou', '广州'),
  },
  'jinan-university-food-nutrition-and-health-bachelor': {
    faculty: t('Jinan University (confirm host school on official undergraduate guide)', '暨南大学（具体学院以本科招生简章为准）'),
    overview: t(
      'Food Nutrition and Health is a four-year (48-month) English-taught bachelor’s programme at Jinan University.',
      '食品营养与健康是暨南大学开设的四年制（48个月）英文授课本科项目。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Listed thresholds: IELTS 5.5 overall (each component >= 5.0), TOEFL iBT 80, or SAT total score 1030 (per 2026 guide; confirm current-cycle rules with Jinan University).',
      '英文授课。已列要求：雅思总分5.5且单项不低于5.0、托福iBT 80，或SAT总分1030（依据2026年简章，最新要求请向暨南大学确认）。',
    ),
    curriculumHighlights: [
      t('Four-year English-medium undergraduate curriculum in nutrition and health sciences.', '四年制全英文食品营养与健康本科课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and senior high-school graduation.', '持有效外国护照的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport bio page, high-school diploma and transcripts, English/SAT score report and JNU undergraduate application documents.', '护照首页、高中毕业证及成绩单、英语或SAT成绩证明及暨南大学国际本科申请材料。'),
    ],
    campus: t('Guangzhou', '广州'),
  },
  'shenzhen-university-basic-medicine-doctorate': {
    faculty: t('Shenzhen University Health Science Center', '深圳大学医学部'),
    overview: t(
      'Basic Medicine is a four-year (48-month) English-taught doctoral programme at Shenzhen University.',
      '基础医学是深圳大学开设的四年制（48个月）英文授课博士项目。',
    ),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Applicants whose native language or prior degree language is not English must submit official English-proficiency proof.',
      '英文授课。母语或前置学位授课语言非英语的申请者须提交官方认可的英语水平证明。',
    ),
    curriculumHighlights: [
      t('Four-year doctoral biomedical research programme in Shenzhen.', '在深圳开展的四年制英文授课基础医学博士研究项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a master’s degree or equivalent.', '持有效外国护照、身心健康的非中国籍公民，具硕士学位或同等学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s and master’s degree certificates and transcripts, English-proficiency proof, two professor/associate-professor references, research proposal and medical/police records.', '护照复印件、本硕学历学位及成绩单、英语证明、两封副教授及以上推荐信、研究计划及体检/无犯罪记录材料。'),
    ],
    campus: t('Shenzhen', '深圳'),
  },
  'gap-prog-gxmu-clinical-medicine-mbbs-2026-bachelor': {
    faculty: t('School of International Education, Guangxi Medical University', '广西医科大学国际教育学院'),
    overview: t(
      'Clinical Medicine (MBBS) is a six-year (72-month) English-taught undergraduate medical programme authorized at Guangxi Medical University.',
      '临床医学（英语授课）是广西医科大学获批开展的六年制（72个月）英文授课临床医学本科项目。',
    ),
    qualification: t('Bachelor’s degree (MBBS)', '医学学士（MBBS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Confirm accepted English-proficiency tests, HSK clinical requirements and CSCA rules with Guangxi Medical University.',
      '英文授课。英语考试要求、临床实习汉语水平及CSCA规定请向广西医科大学确认。',
    ),
    curriculumHighlights: [
      t('Six-year English-taught clinical medicine curriculum in Nanning.', '在南宁开展的六年制英文授课临床医学本科课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a senior high-school diploma.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport bio page, high-school graduation certificate and transcripts, language proof, medical examination record and police clearance.', '护照首页、高中毕业证及成绩单、语言证明、体格检查表及无犯罪记录证明。'),
    ],
    campus: t('Nanning', '南宁'),
  },
  'gap-wave3-hmu-b-clinical-medicine-mbbs-bachelor': {
    faculty: t('College of International Education, Harbin Medical University', '哈尔滨医科大学国际教育学院'),
    overview: t(
      'Clinical Medicine (MBBS) is an English-taught undergraduate medical programme at Harbin Medical University (standard duration is unconfirmed in the reviewed catalog because the brochure attachment requires captcha download).',
      '临床医学（MBBS）是哈尔滨医科大学开设的英文授课医学本科项目（因原简章附件受验证码限制，目录记录暂未核实标准学制，请以校方最新通知为准）。',
    ),
    qualification: t('Bachelor’s degree (MBBS)', '医学学士（MBBS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Confirm accepted English tests, HSK graduation/internship rules and CSCA requirements directly with Harbin Medical University.',
      '英文授课。英语水平证明、临床汉语要求及CSCA科目请直接向哈尔滨医科大学确认。',
    ),
    curriculumHighlights: [
      t('English-medium undergraduate clinical medicine programme at Harbin Medical University.', '哈尔滨医科大学英文授课临床医学本科项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a senior high-school diploma.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school diploma and transcripts, English-proficiency evidence, Foreigner Physical Examination Form and police clearance.', '护照复印件、高中毕业证及成绩单、英语证明、外国人体格检查表及无犯罪记录证明。'),
    ],
    campus: t('Harbin', '哈尔滨'),
  },
  'gap-local-strong-ntu-b-mbbs-en-bachelor': {
    faculty: t('School of Medicine / School of International Education, Nantong University', '南通大学医学院 / 国际教育学院'),
    overview: t(
      'Clinical Medicine (MBBS) is a six-year (72-month) English-taught undergraduate medical programme at Nantong University.',
      '临床医学（MBBS）是南通大学开设的六年制（72个月）英文授课临床医学本科项目。',
    ),
    qualification: t('Bachelor’s degree (MBBS)', '医学学士（MBBS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Confirm accepted English-proficiency scores, HSK clinical requirements and CSCA rules with Nantong University.',
      '英文授课。英语水平证明、临床汉语要求及CSCA科目请向南通大学确认。',
    ),
    curriculumHighlights: [
      t('Six-year English-taught MBBS curriculum in Nantong.', '在南通开展的六年制英文授课临床医学本科项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a high-school diploma.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school graduation certificate and transcripts, English proof, medical record and police clearance.', '护照复印件、高中毕业证及成绩单、英语证明、体检记录及无犯罪记录证明。'),
    ],
    campus: t('Nantong', '南通'),
  },
  'gap-mew-scws-hmu-public-health-professional-master-master': {
    faculty: t('School of Public Health, Hainan Medical University', '海南医科大学公共卫生学院'),
    overview: t(
      'Public Health (Professional Master) is a 36-month (up to 60 months) bilingual Chinese/English master’s programme at Hainan Medical University.',
      '公共卫生专业硕士是海南医科大学开设的36个月制（最长60个月）中英文授课专业学位硕士项目。',
    ),
    qualification: t('Master of Public Health (MPH)', '公共卫生专业硕士'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Offered in Chinese or English depending on track/supervisor; confirm HSK or IELTS/TOEFL requirements on Hainan Medical University’s postgraduate notice.',
      '提供中文或英文授课；具体方向对应的HSK或雅思/托福要求请以海南医科大学研究生招生简章为准。',
    ),
    curriculumHighlights: [
      t('Three-year professional master’s training in public health and tropical/preventive medicine.', '三年制公共卫生专业硕士培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a bachelor’s degree in medicine, public health or a related field.', '持有效外国护照、身心健康的非中国籍公民，具医学、公共卫生或相关学科本科学士学位。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s diploma and transcripts, language proof, two recommendation letters, study plan, medical form and police clearance.', '护照复印件、本科学位证及成绩单、语言证明、两封推荐信、学习计划、体检表及无犯罪记录证明。'),
    ],
    campus: t('Haikou', '海口'),
  },
  'wuhan-university-master-of-public-health-global-health-track-master': {
    faculty: t('School of Public Health, Wuhan University', '武汉大学公共卫生学院'),
    overview: t(
      'Master of Public Health (Global Health Track) is an English-taught graduate programme at Wuhan University (standard duration is not listed in the catalog record; confirm on WHU’s official admissions page).',
      '公共卫生硕士（全球健康方向）是武汉大学开设的英文授课硕士项目（目录记录未列明标准学制，请以武汉大学官方招生页面为准）。',
    ),
    qualification: t('Master of Public Health (MPH)', '公共卫生硕士（MPH）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog lists no fixed minimum test cutoff; consult WHU’s international graduate guide for accepted IELTS/TOEFL thresholds and exemptions.',
      '英文授课。目录未列明具体考试分数线；可接受的雅思/托福成绩与豁免规则请查阅武汉大学国际研究生招生简章。',
    ),
    curriculumHighlights: [
      t('English-medium Master of Public Health focused on global health.', '聚焦全球健康方向的英文授课公共卫生硕士项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a bachelor’s degree or equivalent.', '持有效外国护照的非中国籍公民，具学士学位或同等学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s certificate and transcripts, English proof, two academic recommendations, study/research plan, medical form and police clearance.', '护照复印件、本科学位证与成绩单、英语证明、两封学术推荐信、学习研究计划、体检表及无犯罪记录证明。'),
    ],
    campus: t('Wuhan', '武汉'),
  },
  'tsinghua-university-international-master-of-public-health-master': {
    faculty: t('Vanke School of Public Health, Tsinghua University', '清华大学万科公共卫生与健康学院'),
    overview: t(
      'International Master of Public Health is an English-taught graduate programme at Tsinghua University (standard duration is not listed in the catalog record; confirm on Tsinghua’s official programme page).',
      '公共卫生国际硕士项目是清华大学开设的英文授课硕士项目（目录记录未列明标准学制，请以清华官方项目页面为准）。',
    ),
    qualification: t('Master of Public Health (MPH)', '公共卫生硕士（MPH）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog lists no fixed minimum score; verify accepted English proficiency proof with Tsinghua University’s Graduate Admissions Office.',
      '英文授课。目录未列明固定分数线；英语水平证明要求请向清华大学研究生招生办公室确认。',
    ),
    curriculumHighlights: [
      t('English-medium international public health leadership curriculum at Tsinghua University.', '清华大学英文授课国际公共卫生研究生培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a degree equivalent to a Chinese bachelor’s degree.', '持有效外国护照的非中国籍公民，具与中国学士学位相当的学历。'),
    ],
    applicationMaterials: [
      t('Passport page, degree certificate with CSCSE/CHSI verification, transcripts, personal statement, two recommendations and language proof.', '护照信息页、学位证书及认证报告、成绩单、个人陈述、两封推荐信及语言成绩证明。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'sues-pharmacy-master-chinese': {
    faculty: t('College of International Education / School of Chemistry and Chemical Engineering, SUES (check official guide)', '上海工程技术大学（具体培养学院以官方简章为准）'),
    overview: t(
      'Pharmacy is a 36-month Chinese-taught master’s programme at Shanghai University of Engineering Science.',
      '药学是上海工程技术大学开设的36个月制中文授课硕士项目。',
    ),
    qualification: t('Master’s degree (confirm exact award title on admission notice)', '硕士学位（具体学位名称以录取通知为准）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Chinese-taught. Requires HSK Level 4 with score 180 or above; international graduates of Chinese-taught undergraduate programmes in China are exempt from HSK.',
      '中文授课。须达到HSK 4级180分及以上；在中国高校完成中文授课本科项目的国际毕业生免交HSK证书。',
    ),
    curriculumHighlights: [
      t('Three-year Chinese-taught graduate pharmacy training (enrollment generally in September).', '三年制中文授课药学硕士培养项目（通常9月入学）。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen aged 22–35 in good health holding a bachelor’s degree or equivalent (confirm equivalency cases with SUES).', '年满22至35周岁、身心健康的非中国籍公民，具学士学位或同等学历（同等学历边界须向校方确认）。'),
    ],
    applicationMaterials: [
      t('Bachelor’s degree certificate and graduation diploma (or equivalent), complete undergraduate transcripts and passport copy.', '本科学历与学位证书（或同等学历证明）、完整本科成绩单及护照复印件。'),
      t('HSK Level 4 (180+) or Chinese-taught bachelor’s exemption proof, plus medical/clearance documents per SUES’s 2027 guide.', 'HSK 4级（180分+）或境内高校中文授课本科证明，以及2027年简章规定的体检与相关材料。'),
    ],
    campus: t('Shanghai', '上海'),
  },
  'gap-wave5-west-xju-pharmacy-master-english-master': {
    faculty: t('Xinjiang University (confirm host college on official guide)', '新疆大学（具体培养学院以官方简章为准）'),
    overview: t(
      'Pharmacy (English-taught Master) is a 24-month (up to 36 months) English-taught master’s programme at Xinjiang University.',
      '药学（英文授课硕士）是新疆大学开设的24个月制（最长36个月）英文授课硕士项目。',
    ),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Confirm accepted IELTS/TOEFL thresholds and exemptions on Xinjiang University’s international admissions page.',
      '英文授课。雅思/托福要求与豁免条件请以新疆大学国际招生页面为准。',
    ),
    curriculumHighlights: [
      t('Two-year English-medium graduate pharmacy training at Xinjiang University.', '新疆大学两年制英文授课药学硕士培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a bachelor’s degree in pharmacy or a related discipline.', '持有效外国护照、身心健康的非中国籍公民，具药学或相关专业学士学位。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s certificate and transcripts, English proof, two recommendation letters, study plan, medical form and police clearance.', '护照复印件、本科学位证与成绩单、英语证明、两封推荐信、学习计划、体检表及无犯罪记录证明。'),
    ],
    campus: t('Urumqi', '乌鲁木齐'),
  },
  'xiamen-university-fiscal-and-tax-law-master-english': xmuGrad({
    level: 'master', lang: 'en',
    name: t('Fiscal and Tax Law', '财税法学'),
    faculty: t('School of Law', '法学院'),
    months: 24,
    scope: t('Focuses on Chinese and international fiscal, tax and financial regulation law.', '聚焦中国与国际财政税收及金融监管法律制度。'),
  }),
  'xiamen-university-international-law-master-english': xmuGrad({
    level: 'master', lang: 'en',
    name: t('International Law', '国际法学'),
    faculty: t('School of Law', '法学院'),
    months: 24,
    scope: t('Studies public international law, private international law and international economic law.', '研习国际公法、国际私法与国际经济法。'),
  }),
  'xiamen-university-doctorate-english-030109-4d40fd13': xmuGrad({
    level: 'doctorate', lang: 'en',
    name: t('International Law', '国际法学'),
    faculty: t('School of Law', '法学院'),
    months: 48,
    scope: t('Doctoral research in international economic law, dispute resolution and maritime/treaty law (48 months standard, up to 96 months).', '国际经济法、国际争端解决及海洋条约法方向的博士研究（标准学制48个月，最长96个月）。'),
  }),
  'xiamen-university-doctorate-english-0301z1-d25f127b': xmuGrad({
    level: 'doctorate', lang: 'en',
    name: t('Intellectual Property Law', '知识产权法学'),
    faculty: t('Intellectual Property Research Institute', '知识产权研究院'),
    months: 48,
    scope: t('Doctoral research in patent, copyright, trademark and global IP governance (48 months standard, up to 96 months).', '专利、版权、商标与全球知识产权治理方向的博士研究（标准学制48个月，最长96个月）。'),
  }),
  'xiamen-university-international-relations-master-english': xmuGrad({
    level: 'master', lang: 'en',
    name: t('International Relations', '国际关系'),
    faculty: t('Research School for Southeast Asian Studies', '南洋研究院'),
    months: 24,
    scope: t('Studies international relations theory, Southeast Asian studies and regional diplomacy.', '研习国际关系理论、东南亚研究与区域外交。'),
  }),
  'nanjing-university-law-bachelor': njuUg(
    t('Law', '法学'),
    t('Law School', '法学院'),
    t('Covers Chinese civil, commercial, constitutional, criminal and international law foundations.', '涵盖民商法、宪法、刑法与国际法等法学核心基础课程。'),
  ),
  'nanjing-university-international-politics-bachelor': njuUg(
    t('International Politics', '国际政治'),
    t('School of International Relations', '国际关系学院'),
    t('Studies international relations theory, diplomacy, foreign policy and global governance.', '研习国际关系理论、外交学、对外政策与全球治理。'),
  ),
  'tjfsu-diplomacy-master-chinese': {
    faculty: t('School of International Relations', '国际关系学院'),
    overview: t(
      'Diplomacy is a 36-month Chinese-taught master’s programme hosted by Tianjin Foreign Studies University’s School of International Relations.',
      '外交学是天津外国语大学国际关系学院开设的36个月制中文授课硕士项目。',
    ),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Chinese-taught. Requires HSK Level 5 with score 180 or above (valid within two years).',
      '中文授课。须提供两年有效期内的HSK 5级180分及以上成绩报告。',
    ),
    curriculumHighlights: [
      t('Three-year Chinese-taught graduate programme in diplomacy and international affairs.', '三年制中文授课外交学与国际事务研究生培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen complying with MOE Document No. 12 [2020], in good health and holding a bachelor’s degree (equivalent qualifications require university review; confirm age-35 boundary with TJFSU).', '符合教育部教外函〔2020〕12号文件的非中国籍公民，身心健康，具学士学位（同等学历须校方认定；35周岁边界表述请向校方确认）。'),
    ],
    applicationMaterials: [
      t('Ordinary passport scan valid beyond 31 October 2028, bachelor’s certificate (or expected-graduation proof), full transcripts and HSK Level 5 report.', '有效期晚于2028年10月31日的普通护照扫描件、本科学历学位或预毕业证明、完整成绩单及HSK 5级证明。'),
      t('TJFSU-template study/research plan, two signed academic recommendations, Foreigner Physical Examination Form (6-month validity), police clearance and bank deposit proof (> CNY 40,000).', '天外模板学习研究计划、两封学术推荐信、6个月内外国人体格检查表、无犯罪记录证明及4万元以上银行存款证明。'),
    ],
    campus: t('Tianjin', '天津'),
  },
  'tsinghua-university-ll-m-in-chinese-law-master': {
    faculty: t('School of Law, Tsinghua University', '清华大学法学院'),
    overview: t(
      'LL.M. in Chinese Law is a one-year (12-month) English-taught graduate law programme at Tsinghua University School of Law.',
      '中国法法学硕士项目（LL.M.）是清华大学法学院开设的一年制（12个月）英文授课法学硕士项目。',
    ),
    qualification: t('Master of Laws (LL.M.)', '法学硕士（LL.M.）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires IELTS 6.0 or TOEFL 90 (confirm prior-English-degree exemptions on Tsinghua Law School’s LL.M. page).',
      '英文授课。须提供IELTS 6.0或TOEFL 90及以上成绩（全英文前置学位豁免政策请以清华法学院LL.M.页面为准）。',
    ),
    curriculumHighlights: [
      t('One-year intensive English-taught LL.M. focused on Chinese legal institutions, business law and dispute resolution.', '一年制全英文LL.M.课程，聚焦中国法律制度、商法与争议解决。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a bachelor’s degree in law (or equivalent legal qualification per Tsinghua Law School’s brochure).', '持有效外国护照的非中国籍公民，具法学学士学位或清华法学院简章认可的同等学历。'),
    ],
    applicationMaterials: [
      t('Passport bio page, bachelor’s degree certificate and verification report, complete transcripts, personal statement, two recommendations and IELTS/TOEFL score.', '护照信息页、学士学位证书及认证报告、完整成绩单、个人陈述、两封推荐信及雅思/托福成绩。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'tsinghua-university-master-of-public-administration-in-international-development-master': {
    faculty: t('School of Public Policy and Management, Tsinghua University', '清华大学公共管理学院'),
    overview: t(
      'Master of Public Administration in International Development (MID) is an English-taught graduate programme at Tsinghua University (standard duration is not listed in the catalog record; confirm 24-month track details on SPPM’s official page).',
      '国际发展公共管理硕士项目（MID）是清华大学公共管理学院开设的英文授课硕士项目（目录记录未列明标准学制，具体修业年限请以清华公管学院官方页面为准）。',
    ),
    qualification: t('Master of Public Administration (MPA)', '公共管理硕士（MPA）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog lists no fixed minimum cutoff; confirm accepted English proficiency evidence on Tsinghua SPPM’s official graduate guide.',
      '英文授课。目录未列明具体分数线；可接受的英语水平证明请以清华大学公共管理学院官方招生简章为准。',
    ),
    curriculumHighlights: [
      t('English-medium MPA training in international development and global public policy.', '聚焦国际发展与全球公共政策的英文授课MPA项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a degree equivalent to a Chinese bachelor’s degree (plus any work-experience requirements stated by SPPM).', '持有效外国护照的非中国籍公民，具与中国学士学位相当的学历并满足公管学院规定的工作经历要求。'),
    ],
    applicationMaterials: [
      t('Passport bio page, degree certificate with verification report, complete transcripts, personal statement, two recommendation letters and English proof.', '护照信息页、学位证书及认证报告、完整成绩单、个人陈述、两封推荐信及英语证明。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'gap-pku-depth-llm-chinese-law-master': {
    faculty: t('Peking University Law School', '北京大学法学院'),
    overview: t(
      'Master of Laws (LL.M.) in Chinese Law is a one-year (12-month, up to 24 months) English-taught graduate law programme at Peking University.',
      '中国法法学硕士（LL.M.）是北京大学法学院开设的一年制（12个月，最长24个月）英文授课法学硕士项目。',
    ),
    qualification: t('Master of Laws (LL.M.)', '法学硕士（LL.M.）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Confirm minimum IELTS/TOEFL thresholds and prior-English-medium exemptions on PKU Law School’s official LL.M. page.',
      '英文授课。具体雅思/托福分数要求及全英文学位豁免政策请以北京大学法学院LL.M.官方页面为准。',
    ),
    curriculumHighlights: [
      t('One-year English-medium LL.M. programme covering Chinese constitutional, civil, commercial and international law.', '一年制全英文LL.M.项目，涵盖中国宪法、民商法与国际法课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a bachelor’s degree (law background or relevant experience per PKU Law School requirements).', '持有效外国护照的非中国籍公民，具学士学位并满足北大法学院专业背景要求。'),
    ],
    applicationMaterials: [
      t('Passport copy, degree certificate and official transcripts, personal statement, two recommendation letters, English proficiency proof and medical/clearance items.', '护照复印件、学位证书与官方成绩单、个人陈述、两封推荐信、英语证明及体检/相关材料。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'shanghai-international-studies-university-international-relations-master': {
    faculty: t('School of International Relations and Public Affairs, SISU', '上海外国语大学国际关系与公共事务学院'),
    overview: t(
      'International Relations is a 24-month English-taught master’s programme at Shanghai International Studies University.',
      '国际关系是上海外国语大学开设的24个月制英文授课硕士项目。',
    ),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires IELTS 6.0 or an officially accepted equivalent.',
      '英文授课。须提供雅思6.0或学校正式认可的同等英语水平证明。',
    ),
    curriculumHighlights: [
      t('Two-year English-taught master’s curriculum in international relations and global affairs.', '两年制英文授课国际关系与全球事务硕士课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a recognized bachelor’s degree.', '持有效外国护照、身心健康的非中国籍公民，具认可的学士学位。'),
    ],
    applicationMaterials: [
      t('Passport bio page, bachelor’s diploma and transcripts, IELTS 6.0/equivalent, two recommendation letters, study plan, medical form and police clearance.', '护照首页、本科学历学位及成绩单、雅思6.0或同等证明、两封推荐信、学习计划、体检表及无犯罪记录证明。'),
    ],
    campus: t('Shanghai', '上海'),
  },
  'gap-wave8-ecupl-international-commercial-law-bachelor-bachelor': {
    faculty: t('East China University of Political Science and Law (International School / Law School)', '华东政法大学（国际学院 / 相关法学院）'),
    overview: t(
      'Law — International Commercial Law (Bachelor’s Program) is a four-year (48-month) English-taught undergraduate law programme at East China University of Political Science and Law.',
      '法学（国际商法）本科项目是华东政法大学开设的四年制（48个月）英文授课法学本科项目。',
    ),
    qualification: t('Bachelor of Laws (LL.B.)', '法学学士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Confirm accepted English-proficiency scores and CSCA requirements on ECUPL’s official international undergraduate guide.',
      '英文授课。英语水平证明及CSCA要求请以华东政法大学官方国际本科简章为准。',
    ),
    curriculumHighlights: [
      t('Four-year English-taught undergraduate law programme specializing in international commercial law.', '四年制全英文法学本科项目，聚焦国际商法方向。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a senior high-school diploma.', '持有效外国护照、身心健康的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, high-school graduation certificate and transcripts, English proof, study plan, medical form and police clearance.', '护照复印件、高中毕业证及成绩单、英语证明、学习计划、体检表及无犯罪记录证明。'),
    ],
    campus: t('Shanghai', '上海'),
  },
  'gap-sparse-depth-0808-zuel-international-law-english-master-master': {
    faculty: t('Law School / International Education School, ZUEL', '中南财经政法大学法学院 / 国际教育学院'),
    overview: t(
      'International Law (English-taught) is a 24-month English-taught master’s programme at Zhongnan University of Economics and Law.',
      '国际法（英文授课）是中南财经政法大学开设的24个月制英文授课法学硕士项目。',
    ),
    qualification: t('Master of Laws (LL.M.)', '法学硕士'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog lists no minimum test score; consult ZUEL’s International Education School for accepted English tests and exemptions.',
      '英文授课。目录未列明最低考试分数；英语测试标准及豁免条件请向中南大国际教育学院确认。',
    ),
    curriculumHighlights: [
      t('Two-year English-medium graduate international law curriculum.', '两年制全英文国际法研究生培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a bachelor’s degree in law or a related field.', '持有效外国护照的非中国籍公民，具法学或相关专业学士学位。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s certificate and transcripts, English proof, two recommendation letters, study plan and medical/police records.', '护照复印件、本科学位证及成绩单、英语证明、两封推荐信、学习计划及体检/无犯罪记录证明。'),
    ],
    campus: t('Wuhan', '武汉'),
  },
  'xiamen-university-doctorate-english-050211-c5a0bbdc': xmuGrad({
    level: 'doctorate', lang: 'en',
    name: t('Foreign Linguistics and Applied Linguistics', '外国语言学及应用语言学'),
    faculty: t('College of Foreign Languages and Cultures', '外文学院'),
    months: 48,
    scope: t('Doctoral research in theoretical linguistics, applied linguistics and discourse studies (48 months standard, up to 96 months).', '理论语言学、应用语言学与话语研究方向的博士培养（标准学制48个月，最长96个月）。'),
  }),
  'xiamen-university-doctorate-english-050201-59970a92': xmuGrad({
    level: 'doctorate', lang: 'en',
    name: t('English Language and Literature', '英语语言文学'),
    faculty: t('College of Foreign Languages and Cultures', '外文学院'),
    months: 48,
    scope: t('Doctoral research in English literature, translation and cross-cultural studies (48 months standard, up to 96 months).', '英语文学、翻译与跨文化研究方向的博士培养（标准学制48个月，最长96个月）。'),
  }),
  'tjfsu-english-language-and-literature-master-english': {
    faculty: t('School of English Studies', '英语学院'),
    overview: t(
      'English Language and Literature is a 36-month English-taught master’s programme at Tianjin Foreign Studies University’s School of English Studies.',
      '英语语言文学是天津外国语大学英语学院开设的36个月制英文授课硕士项目。',
    ),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires IELTS 6.0+, TOEFL 80+, or an equivalent English proficiency certificate (confirm accepted subtype and validity with TJFSU).',
      '英文授课。须提交雅思6.0及以上、托福80及以上或同等英语水平证明（具体考试类型与有效期须向天外确认）。',
    ),
    curriculumHighlights: [
      t('Three-year English-taught graduate study in English language, literature and translation.', '三年制全英文英语语言文学与翻译研究生培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen complying with MOE Document No. 12 [2020], in good health and holding a bachelor’s degree (equivalent qualifications require university review; confirm age-35 boundary with TJFSU).', '符合教育部教外函〔2020〕12号文件的非中国籍公民，身心健康，具学士学位（同等学历须校方认定；35周岁边界表述请向校方确认）。'),
    ],
    applicationMaterials: [
      t('Ordinary passport scan valid beyond 31 October 2028, bachelor’s certificate (or expected-graduation proof), full transcripts and English proficiency proof.', '有效期晚于2028年10月31日的普通护照扫描件、本科学历学位或预毕业证明、完整成绩单及英语水平证明。'),
      t('TJFSU-template study/research plan, two signed academic recommendations, Foreigner Physical Examination Form (6-month validity), police clearance and bank deposit proof (> CNY 40,000).', '天外模板学习研究计划、两封学术推荐信、6个月内外国人体格检查表、无犯罪记录证明及4万元以上银行存款证明。'),
    ],
    campus: t('Tianjin', '天津'),
  },
  'tjfsu-subject-teaching-english-master-english': {
    faculty: t('School of English Studies', '英语学院'),
    overview: t(
      'Subject Teaching (English) is a 36-month English-taught master’s programme at Tianjin Foreign Studies University’s School of English Studies.',
      '学科教学（英语）是天津外国语大学英语学院开设的36个月制英文授课硕士项目。',
    ),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires IELTS 6.0+, TOEFL 80+, or an equivalent English proficiency certificate (confirm accepted subtype and validity with TJFSU).',
      '英文授课。须提交雅思6.0及以上、托福80及以上或同等英语水平证明（具体考试类型与有效期须向天外确认）。',
    ),
    curriculumHighlights: [
      t('Three-year English-medium master’s training in English pedagogy and curriculum instruction.', '三年制全英文英语学科教学研究生培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen complying with MOE Document No. 12 [2020], in good health and holding a bachelor’s degree (equivalent qualifications require university review; confirm age-35 boundary with TJFSU).', '符合教育部教外函〔2020〕12号文件的非中国籍公民，身心健康，具学士学位（同等学历须校方认定；35周岁边界表述请向校方确认）。'),
    ],
    applicationMaterials: [
      t('Ordinary passport scan valid beyond 31 October 2028, bachelor’s certificate (or expected-graduation proof), full transcripts and English proficiency proof.', '有效期晚于2028年10月31日的普通护照扫描件、本科学历学位或预毕业证明、完整成绩单及英语水平证明。'),
      t('TJFSU-template study/research plan, two signed academic recommendations, Foreigner Physical Examination Form (6-month validity), police clearance and bank deposit proof (> CNY 40,000).', '天外模板学习研究计划、两封学术推荐信、6个月内外国人体格检查表、无犯罪记录证明及4万元以上银行存款证明。'),
    ],
    campus: t('Tianjin', '天津'),
  },
  'zhejiang-university-china-studies-mcs-master': {
    faculty: t('Zhejiang University (School of Humanities / International Campus — confirm on official guide)', '浙江大学（具体学院以官方简章为准）'),
    overview: t(
      'China Studies (MCS) is a 24-month English-taught master’s programme at Zhejiang University.',
      '中国学硕士（MCS）是浙江大学开设的24个月制英文授课硕士项目。',
    ),
    qualification: t('Master of China Studies (MCS)', '中国学硕士（MCS）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Requires IELTS 6.5, TOEFL 90, Duolingo 120, CAE/CPE 180, or qualifying English-medium degree proof (native-English-country applicants exempt per official guide).',
      '英文授课。须提供IELTS 6.5、TOEFL 90、Duolingo 120、CAE/CPE 180或合规全英文授课学位证明（官方认可英语母语国家申请者可豁免）。',
    ),
    curriculumHighlights: [
      t('Two-year interdisciplinary English-taught master’s in contemporary Chinese society, culture and governance.', '两年制全英文跨学科中国学硕士项目，聚焦当代中国社会、文化与治理。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a bachelor’s degree or equivalent.', '持有效外国护照的非中国籍公民，具学士学位或同等学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s degree certificate and transcripts, English score or exemption proof, personal statement and recommendation letters.', '护照复印件、本科学位证书与成绩单、英语成绩或豁免证明、个人陈述及推荐信。'),
    ],
    campus: t('Hangzhou', '杭州'),
  },
  'tsinghua-university-masters-program-in-global-business-journalism-master': {
    faculty: t('School of Journalism and Communication, Tsinghua University', '清华大学新闻与传播学院'),
    overview: t(
      'Master’s Program in Global Business Journalism is an English-taught graduate programme at Tsinghua University (standard duration is not listed in the catalog record; confirm on Tsinghua’s official programme page).',
      '全球财经新闻硕士项目是清华大学新闻与传播学院开设的英文授课硕士项目（目录记录未列明标准学制，请以清华官方项目页面为准）。',
    ),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalog lists no fixed minimum test score; confirm accepted English proficiency evidence on Tsinghua University’s graduate admissions page.',
      '英文授课。目录未列明具体考试分数；英语水平证明要求请以清华大学研究生招生页面为准。',
    ),
    curriculumHighlights: [
      t('English-medium master’s programme combining business journalism, global media and economic reporting.', '全英文财经新闻硕士培养项目，融合财经新闻实务、全球传播与经济报道。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and a degree equivalent to a Chinese bachelor’s degree.', '持有效外国护照的非中国籍公民，具与中国学士学位相当的学历。'),
    ],
    applicationMaterials: [
      t('Passport page, degree certificate with CSCSE/CHSI verification, transcripts, personal statement, two recommendations and English proof.', '护照信息页、学位证书及认证报告、成绩单、个人陈述、两封推荐信及英语证明。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'jinan-university-international-journalism-and-communication-bachelor': {
    faculty: t('School of Journalism and Communication, Jinan University', '暨南大学新闻与传播学院'),
    overview: t(
      'International Journalism and Communication is a four-year (48-month) English-taught bachelor’s programme at Jinan University.',
      '国际新闻与传播是暨南大学开设的四年制（48个月）英文授课本科项目。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Listed thresholds: IELTS 5.5 overall (each component >= 5.0), TOEFL iBT 80, or SAT total score 1030 (per 2026 guide; confirm current-cycle rules with Jinan University).',
      '英文授课。已列要求：雅思总分5.5且单项不低于5.0、托福iBT 80，或SAT总分1030（依据2026年简章，最新要求请向暨南大学确认）。',
    ),
    curriculumHighlights: [
      t('Four-year English-medium undergraduate journalism and international communication curriculum.', '四年制全英文国际新闻与传播本科课程。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport and senior high-school graduation.', '持有效外国护照的非中国籍公民，具高中毕业学历。'),
    ],
    applicationMaterials: [
      t('Passport bio page, high-school diploma and transcripts, English/SAT score report and JNU undergraduate application documents.', '护照首页、高中毕业证及成绩单、英语或SAT成绩证明及暨南大学国际本科申请材料。'),
    ],
    campus: t('Guangzhou', '广州'),
  },
  'shenzhen-university-journalism-and-communication-doctorate': {
    faculty: t('School of Media and Communication, Shenzhen University', '深圳大学传播学院'),
    overview: t(
      'Journalism and Communication is a four-year (48-month) English-taught doctoral programme at Shenzhen University.',
      '新闻传播学是深圳大学开设的四年制（48个月）英文授课博士项目。',
    ),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Applicants whose native or prior degree language is not English must submit official English-proficiency proof.',
      '英文授课。母语或前置学位授课语言非英语的申请者须提交官方认可的英语水平证明。',
    ),
    curriculumHighlights: [
      t('Four-year doctoral research in journalism, digital media and communication studies.', '四年制全英文新闻传播与数字媒体研究博士项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a master’s degree or equivalent.', '持有效外国护照、身心健康的非中国籍公民，具硕士学位或同等学历。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s and master’s diplomas and transcripts, English proof, two associate-professor+ recommendations, research proposal and medical/police records.', '护照复印件、本硕学历学位及成绩单、英语证明、两封副教授及以上推荐信、研究计划及体检/无犯罪记录材料。'),
    ],
    campus: t('Shenzhen', '深圳'),
  },
  'nanjing-university-journalism-bachelor': njuUg(
    t('Journalism', '新闻学'),
    t('School of Journalism and Communication', '新闻传播学院'),
    t('Covers news reporting, media ethics, digital journalism and communication theory.', '涵盖新闻采写、传媒伦理、数字新闻与传播学理论。'),
  ),
  'nanjing-university-history-bachelor': njuUg(
    t('History', '历史学'),
    t('School of History', '历史学院'),
    t('Studies Chinese history, world history, historiography and archival research methods.', '研习中国史、世界史、史学理论与文献史料研究方法。'),
  ),
  'nanjing-university-philosophy-bachelor': njuUg(
    t('Philosophy', '哲学'),
    t('School of Philosophy', '哲学学院'),
    t('Covers Chinese philosophy, Western philosophy, logic, ethics and aesthetics.', '涵盖中国哲学、西方哲学、逻辑学、伦理学与美学。'),
  ),
  'xiamen-university-master-chinese-050300-69f1cd62': xmuGrad({
    level: 'master', lang: 'zh',
    name: t('Journalism and Communication (Academic Degree)', '新闻传播学'),
    faculty: t('School of Journalism and Communication', '新闻传播学院'),
    months: 36,
    scope: t('Academic master’s research in journalism, mass communication and media studies (36 months standard, up to 60 months).', '新闻学、大众传播与媒介研究方向的学术型硕士培养（标准学制36个月，最长60个月）。'),
  }),
  'xiamen-university-digital-media-art-bachelor': {
    faculty: t('Institute of Creativity and Innovation', '创意与创新学院'),
    overview: t(
      'Digital Media Art is a four-year (48-month) English-taught 4+0 dual-degree bachelor’s programme completed at Xiamen University’s Zhangzhou Campus; eligible graduates receive bachelor’s degrees from both Xiamen University and the University for the Creative Arts (UK).',
      '数字媒体艺术是厦门大学创意与创新学院在漳州校区开设的四年制（48个月）英文授课4+0双学位本科项目；符合条件者可获厦门大学与英国创意艺术大学学士学位证书。',
    ),
    qualification: t('Bachelor’s degree (4+0 dual degree with UCA)', '本科（学士学位，4+0双学位）'),
    studyMode: 'full-time',
    languagePolicy: XMU_UG_EN_LANG,
    curriculumHighlights: [
      t('4+0 Sino-foreign joint undergraduate curriculum in digital media art taught in English at Zhangzhou Campus.', '在漳州校区以英文授课的4+0中外合作办学数字媒体艺术本科项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      ...XMU_ELIG_COMMON,
      t('Aged 18–30 by 1 September 2027 (guardian guarantee required if under 18); high-school graduate or final-year student with strong academic standing.', '截至2027年9月1日年龄18–30周岁（未满18周岁须监护担保），高中毕业或应届高中毕业且成绩良好。'),
    ],
    applicationMaterials: [
      t('Ordinary passport bio page (valid beyond 31 October 2027), birth certificate, parents’ IDs, high-school diploma/expected-graduation proof and complete transcripts.', '普通护照首页（有效期至2027年10月31日后）、出生证明、父母证件、高中毕业或预毕业证明及完整成绩单。'),
      t('English test proof (TOEFL 80+ / IELTS 6.0+), CSCA score report (Mathematics in English + Liberal Arts Chinese), one recommendation letter, 800+ word English personal statement, personal creative portfolio, medical form, financial guarantee and police clearance.', '英语成绩（托福80+/雅思6.0+）、CSCA成绩单（英文数学+文科中文）、一封推荐信、800字以上英文个人陈述、个人艺术作品集、体检表、经济担保及无犯罪记录证明。'),
    ],
    campus: XMU_ZHANGZHOU,
  },
  'xiamen-university-visual-communication-design-bachelor': {
    faculty: t('Institute of Creativity and Innovation', '创意与创新学院'),
    overview: t(
      'Visual Communication Design is a four-year (48-month) English-taught 4+0 dual-degree bachelor’s programme completed at Xiamen University’s Zhangzhou Campus; eligible graduates receive bachelor’s degrees from both Xiamen University and the University for the Creative Arts (UK).',
      '视觉传达设计是厦门大学创意与创新学院在漳州校区开设的四年制（48个月）英文授课4+0双学位本科项目；符合条件者可获厦门大学与英国创意艺术大学学士学位证书。',
    ),
    qualification: t('Bachelor’s degree (4+0 dual degree with UCA)', '本科（学士学位，4+0双学位）'),
    studyMode: 'full-time',
    languagePolicy: XMU_UG_EN_LANG,
    curriculumHighlights: [
      t('4+0 Sino-foreign joint undergraduate curriculum in visual communication design taught in English at Zhangzhou Campus.', '在漳州校区以英文授课的4+0中外合作办学视觉传达设计本科项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      ...XMU_ELIG_COMMON,
      t('Aged 18–30 by 1 September 2027 (guardian guarantee required if under 18); high-school graduate or final-year student with strong academic standing.', '截至2027年9月1日年龄18–30周岁（未满18周岁须监护担保），高中毕业或应届高中毕业且成绩良好。'),
    ],
    applicationMaterials: [
      t('Ordinary passport bio page (valid beyond 31 October 2027), birth certificate, parents’ IDs, high-school diploma/expected-graduation proof and complete transcripts.', '普通护照首页（有效期至2027年10月31日后）、出生证明、父母证件、高中毕业或预毕业证明及完整成绩单。'),
      t('English test proof (TOEFL 80+ / IELTS 6.0+), CSCA score report (Mathematics in English + Liberal Arts Chinese), one recommendation letter, 800+ word English personal statement, personal creative portfolio, medical form, financial guarantee and police clearance.', '英语成绩（托福80+/雅思6.0+）、CSCA成绩单（英文数学+文科中文）、一封推荐信、800字以上英文个人陈述、个人艺术作品集、体检表、经济担保及无犯罪记录证明。'),
    ],
    campus: XMU_ZHANGZHOU,
  },
  'xiamen-university-master-chinese-135700-4d1b67c8': xmuGrad({
    level: 'master', lang: 'zh',
    name: t('Design', '设计'),
    faculty: t('College of Arts', '艺术学院'),
    months: 36, artsWork: true,
    scope: t('Graduate design practice and research at Xiamen University’s College of Arts (36 months standard, up to 60 months).', '厦门大学艺术学院设计硕士培养（标准学制36个月，最长60个月）。'),
  }),
  'xiamen-university-master-chinese-130100-49b8da10': xmuGrad({
    level: 'master', lang: 'zh',
    name: t('Art Studies', '艺术学'),
    faculty: t('College of Arts', '艺术学院'),
    months: 36, artsWork: true,
    scope: t('Academic master’s research in art theory, art history and visual culture (36 months standard, up to 60 months).', '艺术理论、艺术史与视觉文化方向的学术型硕士培养（标准学制36个月，最长60个月）。'),
  }),
  'xiamen-university-master-chinese-135200-d51c7846': xmuGrad({
    level: 'master', lang: 'zh',
    name: t('Music', '音乐'),
    faculty: t('College of Arts', '艺术学院'),
    months: 36, artsWork: true,
    scope: t('Graduate music performance, composition and musicology training (36 months standard, up to 60 months).', '音乐表演、作曲与音乐学方向的硕士培养（标准学制36个月，最长60个月）。'),
  }),
  'xiamen-university-doctorate-chinese-135400-736bac9b': xmuGrad({
    level: 'doctorate', lang: 'zh',
    name: t('Drama Film and Television', '戏剧与影视'),
    faculty: t('School of Film', '电影学院'),
    months: 48, artsWork: true,
    scope: t('Doctoral research in film, drama and screen media at Xiamen University’s School of Film (48 months standard, up to 96 months).', '厦门大学电影学院戏剧与影视方向博士培养（标准学制48个月，最长96个月）。'),
  }),
  'vm-cafa-design-professional-master': {
    faculty: t('School of Design, Central Academy of Fine Arts', '中央美术学院设计学院'),
    overview: t(
      'Design (Professional Master) is a 36-month Chinese-taught professional master’s programme at the Central Academy of Fine Arts.',
      '设计（专业学位硕士）是中央美术学院开设的36个月制中文授课专业学位硕士项目。',
    ),
    qualification: t('Design (Professional Master)', '设计（专业学位硕士）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Chinese-taught. Requires an HSK Level 5 certificate (confirm exact score threshold and exemption conditions on CAFA’s official admission brochure).',
      '中文授课。须提供HSK 5级证书（具体分数线及豁免条件请以中央美院官方招生简章为准）。',
    ),
    curriculumHighlights: [
      t('Reviewed research tracks include Visual Communication Design Research, Digital Media Art Research, and Image Narrative Research.', '已核查培养方向包括视觉传达设计研究、数字媒体艺术研究及影像叙事研究。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen in good health holding a valid foreign passport and a bachelor’s degree or equivalent.', '持有效外国护照、身心健康的非中国籍公民，具学士学位或同等学历。'),
    ],
    applicationMaterials: [
      t('Passport bio page, bachelor’s certificate and transcripts, HSK Level 5 certificate, personal creative portfolio, study plan and recommendation letters per CAFA’s guide.', '按中央美院招生简章提交护照首页、本科学历学位及成绩单、HSK 5级证书、个人设计作品集、学习计划及推荐信。'),
    ],
    campus: t('Beijing', '北京'),
  },
  'vm-sjtu-design-international-master': {
    faculty: t('School of Design, Shanghai Jiao Tong University', '上海交通大学设计学院'),
    overview: t(
      'Master of Design (International) is a 30-month bilingual master’s programme at Shanghai Jiao Tong University’s School of Design.',
      '设计硕士（国际项目）是上海交通大学设计学院开设的30个月制中英文双语硕士项目。',
    ),
    qualification: t('Master of Design (International)', '设计硕士（国际项目）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'Bilingual programme. English or Chinese proficiency proof is required per the chosen track (see SJTU School of Design’s official guide).',
      '双语培养项目。须按所选授课语言方向提交相应的英语或汉语水平证明（以交大设计学院官方简章为准）。',
    ),
    curriculumHighlights: [
      t('30-month international design studio and research master’s programme in Shanghai.', '在上海开展的30个月制国际设计工作室与研究型硕士项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid foreign passport, in good health, with a bachelor’s degree or above.', '持有效外国护照、身心健康的非中国籍公民，具本科及以上学历学位。'),
    ],
    applicationMaterials: [
      t('Passport copy, bachelor’s degree certificate and transcripts, language proficiency proof, design portfolio, personal statement and recommendation letters.', '护照复印件、本科学位证书与成绩单、语言水平证明、设计作品集、个人陈述及推荐信。'),
    ],
    campus: t('Shanghai', '上海'),
  },
  'vm-cityuhk-mfa-creative-media-master': {
    faculty: t('School of Creative Media, City University of Hong Kong', '香港城市大学创意媒体学院'),
    overview: t(
      'Master of Fine Arts in Creative Media is a 24-month graduate studio programme at City University of Hong Kong’s School of Creative Media.',
      '创意媒体艺术硕士（MFA）是香港城市大学创意媒体学院开设的24个月制研究生项目。',
    ),
    qualification: t('Master of Fine Arts in Creative Media', '创意媒体艺术硕士'),
    studyMode: 'full-time',
    languagePolicy: t(
      'The catalog record does not specify the teaching-language field; confirm English-proficiency requirements (e.g., IELTS/TOEFL) on CityUHK School of Creative Media’s admissions page.',
      '目录记录未单列授课语言字段；英语能力要求（如雅思/托福）及授课语言请以香港城市大学创意媒体学院官方招生页面为准。',
    ),
    curriculumHighlights: [
      t('Two-year practice-led MFA in creative media, digital arts and interdisciplinary studio practice.', '两年制以创作为导向的创意媒体艺术硕士培养项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Hold a recognized bachelor’s degree or equivalent and satisfy CityUHK’s School of Graduate Studies admission requirements.', '具认可的学士学位或同等学历，并符合香港城市大学研究生院入学要求。'),
    ],
    applicationMaterials: [
      t('Identity/passport document, bachelor’s degree certificate and transcripts, creative media portfolio, personal statement, references and English test proof per CityUHK’s portal.', '按城大网申要求提交护照/身份证件、本科学位及成绩单、创意媒体作品集、个人陈述、推荐信及英语成绩。'),
    ],
    campus: t('Hong Kong', '香港'),
  },
  'vm-cityuhk-ma-creative-media-master': {
    faculty: t('School of Creative Media, City University of Hong Kong', '香港城市大学创意媒体学院'),
    overview: t(
      'Master of Arts in Creative Media is a 12-month graduate programme at City University of Hong Kong’s School of Creative Media.',
      '创意媒体文学硕士（MA）是香港城市大学创意媒体学院开设的12个月制研究生项目。',
    ),
    qualification: t('Master of Arts in Creative Media', '创意媒体文学硕士'),
    studyMode: 'full-time',
    languagePolicy: t(
      'The catalog record does not specify the teaching-language field; confirm English-proficiency requirements on CityUHK School of Creative Media’s admissions page.',
      '目录记录未单列授课语言字段；英语能力要求及授课语言请以香港城市大学创意媒体学院官方招生页面为准。',
    ),
    curriculumHighlights: [
      t('One-year Master of Arts programme spanning media theory, cultural studies and creative practice.', '一年制创意媒体文学硕士项目，涵盖媒介理论、文化研究与创意实践。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Hold a recognized bachelor’s degree or equivalent and satisfy CityUHK’s School of Graduate Studies admission requirements.', '具认可的学士学位或同等学历，并符合香港城市大学研究生院入学要求。'),
    ],
    applicationMaterials: [
      t('Identity/passport document, bachelor’s degree certificate and transcripts, personal statement, writing sample or portfolio (if requested), references and English test proof.', '护照/身份证件、本科学位及成绩单、个人陈述、写作样本或作品集（如要求）、推荐信及英语成绩。'),
    ],
    campus: t('Hong Kong', '香港'),
  },
  'vm-um-mdes-visual-communication-master': {
    faculty: t('Faculty of Arts and Humanities, University of Macau', '澳门大学人文学院'),
    overview: t(
      'Master of Design in Visual Communication Design is a graduate design programme at the University of Macau (standard duration is not stated in the catalog record; confirm on UM’s Graduate School page).',
      '视觉传达设计硕士是澳门大学开设的设计研究生项目（目录记录未列明标准学制，具体学制请以澳门大学研究生院页面为准）。',
    ),
    qualification: t('Master of Design in Visual Communication Design', '视觉传达设计硕士'),
    studyMode: 'full-time',
    languagePolicy: t(
      'The catalog record does not list the teaching-language field; consult UM’s Graduate School admissions page for the medium of instruction and English/Chinese proficiency requirements.',
      '目录记录未单列授课语言字段；具体授课语言及英语/汉语能力要求请查阅澳门大学研究生院招生页面。',
    ),
    curriculumHighlights: [
      t('Graduate design study focused on visual communication design; confirm track availability on UM’s official page.', '聚焦视觉传达设计方向的研究生项目；可选方向请以澳大官方页面为准。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Hold a recognized bachelor’s degree or equivalent and satisfy the University of Macau Graduate School admission requirements.', '具认可的学士学位或同等学历，并符合澳门大学研究生院入学规定。'),
    ],
    applicationMaterials: [
      t('Passport/ID document, bachelor’s diploma and official transcripts, design portfolio, personal statement, recommendation letters and language proof per UM’s portal.', '按澳大网申系统要求提交护照/身份证件、本科学位及官方成绩单、设计作品集、个人陈述、推荐信及语言证明。'),
    ],
    campus: t('Macau', '澳门'),
  },
  'vm-polyu-innovative-multimedia-master': {
    faculty: t('The Hong Kong Polytechnic University (confirm host school/department on official page)', '香港理工大学（具体学院/学系以官方项目页为准）'),
    overview: t(
      'Master of Science in Innovative Multimedia Entertainment is a 12-month (up to 18 months) taught master’s programme at The Hong Kong Polytechnic University.',
      '创新多媒体娱乐理学硕士是香港理工大学开设的12个月制（最长18个月）授课型硕士项目。',
    ),
    qualification: t('Master of Science in Innovative Multimedia Entertainment', '创新多媒体娱乐理学硕士'),
    studyMode: 'full-time',
    languagePolicy: t(
      'The catalog record does not list the teaching-language field; consult PolyU’s Study@PolyU programme page for medium of instruction and IELTS/TOEFL requirements.',
      '目录记录未单列授课语言字段；授课语言及雅思/托福要求请查阅香港理工大学官方招生项目页面。',
    ),
    curriculumHighlights: [
      t('One-year full-time (12 months, up to 18 months) multimedia entertainment master’s programme.', '一年制全日制（12个月，最长18个月）创新多媒体娱乐硕士项目。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Hold a recognized bachelor’s degree or equivalent and satisfy PolyU’s taught postgraduate entrance requirements.', '具认可的学士学位或同等学历，并符合香港理工大学授课型研究生入学要求。'),
    ],
    applicationMaterials: [
      t('Passport/ID document, bachelor’s degree certificate and transcripts, English proficiency proof, portfolio/CV and supporting documents listed on PolyU’s admission portal.', '护照/身份证件、本科学位证及成绩单、英语水平证明、作品集/简历及理大网申系统列明的其他材料。'),
    ],
    campus: t('Hong Kong', '香港'),
  },
}
