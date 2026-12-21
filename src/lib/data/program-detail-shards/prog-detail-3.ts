import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 3 (80 STEM, CS/AI/Data Science, Engineering, Architecture & Materials programs).
 * Covers Shenzhen University, Tsinghua University, Peking University, BUPT, HIT, Chongqing University,
 * Zhejiang University, HKUST (Guangzhou), Hangzhou Dianzi University, Jinan University, Wenzhou-Kean,
 * NUAA, Hunan University, Yangzhou University, Henan University, NCUT, JUST, KUST, SDJZU, ZUST, CTBU,
 * Southwest University, Tianjin University, Shanghai Maritime University, and Xiamen University STEM PhDs.
 * Every statement is grounded strictly in content/data records; no unverified fees, deadlines, or course lists are invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })

const NO_COURSE_LIST = t(
  'The verified admission catalogue does not publish a course-by-course syllabus; confirm modules, supervisors and lab directions on the official programme page before applying.',
  '已核实的招生目录未公布逐门课程清单；申请前请在学校官方项目页面确认培养方案、导师及课题方向。',
)

type SzuPhdInput = {
  name: LocalizedText
  faculty: LocalizedText
  campus: LocalizedText
  kind: 'academic' | 'professional'
  scope: LocalizedText
}

const SZU_PHD_LANG = t(
  'The current programme catalogue explicitly states that starred programmes are Chinese-taught and the rest English-taught. This selected programme is unstarred. Valid English proficiency evidence is required, with a native-language exemption only after university recognition.',
  '当前专业目录明确标星专业为中文授课，其余英文授课；本专业未标星。须提交有效英语能力证明，母语证明豁免须经校方认定。',
)

const SZU_PHD_ELIG: LocalizedText[] = [
  t(
    'Non-Chinese citizen holding a valid foreign passport; good physical and mental health and conduct; comply with Chinese laws and SZU rules.',
    '持有效外国护照的非中国籍公民，身心健康、品行端正，遵守中国法律法规和学校规章。',
  ),
  t(
    'Hold a master’s degree or above (final-year students may submit expected-graduation proof but must obtain the degree before enrollment); Chinese guide states age is generally under 40.',
    '须具有硕士以上学位（应届生可交预毕业证明但须入学前取得学位）；中文简章注明年龄一般在40周岁以下。',
  ),
  t(
    'Provide a valid English proficiency certificate for this unstarred English-taught track; native speakers of English may be exempt only after SZU recognition. No named test or numeric cutoff is published in this guide.',
    '本目录未标星专业为英文授课，须提供有效英语能力证明；英语母语者须经校方认定方可豁免，本简章未公布具体考试类别或分数门槛。',
  ),
  t(
    'Obtain the intended supervisor’s recommendation before submitting the online application; SZU assesses academic and language ability and may arrange an interview.',
    '网申前须联系意向导师并取得推荐信；学校综合考核专业及语言能力，必要时安排远程或现场面试。',
  ),
]

const SZU_PHD_MATS: LocalizedText[] = [
  t(
    'Master’s graduation and degree certificates (or original expected-graduation proof for final-year students) and full postgraduate course transcripts; originals and translations checked at registration.',
    '硕士毕业证书、学位证书（应届生交预毕业证明原件）及硕士阶段全部课程成绩单；报到时查验原件及翻译件。',
  ),
  t(
    'Two signed recommendation letters from professors or associate professors in Chinese or English with recommender names and contact details.',
    '两封教授或副教授签署的中文或英文推荐信，须列明推荐人姓名及联系方式。',
  ),
  t(
    'A separate recommendation letter from the potential supervisor using the admission-guide template (contact a supervisor from the current list before applying).',
    '意向导师推荐信（使用简章所附模板；申请前须联系当前导师名单中的意向导师）。',
  ),
  t(
    'Personal statement in Chinese or English covering intended major, supervisor, study/work history and research achievements (~1,500 characters/words; confirm exact length for chosen language).',
    '中文或英文个人陈述，涵盖拟报专业与导师、学习工作经历及学术成果（中文约1500字、英文around 1500 words，具体篇幅按申请语种确认）。',
  ),
  t(
    'Passport information page (valid beyond 30 June 2027; do not alter passport info before registration) and passport photo.',
    '护照个人信息页（有效期晚于2027年6月30日，入学报到前不可更改护照信息）及护照照片。',
  ),
  t(
    'Valid English proficiency certificate (or SZU-recognised exemption), CV from primary school to present, Foreigner Physical Examination Form, and non-criminal record certificate with Chinese translation.',
    '有效英语能力证明（或校方认定豁免证明）、从小学至今个人履历、《外国人体格检查记录》及无犯罪记录证明（原件扫描件及中文翻译件）。',
  ),
  t(
    'Bank statement showing at least CNY 30,000 (or equivalent) under the applicant or legal guardian, Guangdong scholarship form if applying, CNY 400 application-fee voucher, and notarized translations for non-CN/EN materials.',
    '申请人或法定监护人名下不少于30000元人民币（或等值）存款证明、奖学金申请表（如申请）、400元报名费支付凭证，非中英文材料须附翻译公证件。',
  ),
]

function szuPhd(i: SzuPhdInput): ProgramDetails {
  const kindEn = i.kind === 'academic' ? 'Academic doctoral programme' : 'Professional doctoral programme'
  const kindZh = i.kind === 'academic' ? '学术学位博士项目' : '专业学位博士项目'
  return {
    faculty: i.faculty,
    overview: t(
      `${kindEn} in ${i.name.en} at Shenzhen University, hosted by the ${i.faculty.en} on the ${i.campus.en} for the March 2027 intake. Full-time, with a published normal duration of four years (48 months); the general guide caps study at five years. ${i.scope.en}`,
      `深圳大学${i.faculty.zh}在${i.campus.zh}开设的${i.name.zh}${kindZh}（2027年3月入学），全日制，目录正常学制4年（48个月），总简章规定最长不超过5年。${i.scope.zh}`,
    ),
    qualification: t(kindEn, kindZh),
    studyMode: 'full-time',
    languagePolicy: SZU_PHD_LANG,
    curriculumHighlights: [
      i.scope,
      t('Four-year full-time doctoral research under a supervisor from the current SZU faculty list.', '四年制全日制博士科研培养，须在当前招生目录导师指导下开展研究。'),
      NO_COURSE_LIST,
    ],
    eligibility: SZU_PHD_ELIG,
    applicationMaterials: SZU_PHD_MATS,
    campus: i.campus,
  }
}

type XmuPhdInput = {
  name: LocalizedText
  faculty: LocalizedText
  campus: LocalizedText
  scope: LocalizedText
}

const XMU_PHD_LANG = t(
  'English-medium: TOEFL iBT 80 or above (XMU institution code C310) or IELTS Academic 6.0 or above. A prior-degree English-medium certificate may be submitted; applicants from countries with English as an official language are exempt from English evidence. XMU-recognized equivalent English evidence is accepted.',
  '英文授课：TOEFL iBT 80分及以上（厦门大学机构代码C310）或IELTS Academic 6.0及以上；可提供前置学历英文授课证明，英语为官方语言国家的申请者免交英语证明，接受厦门大学认定的其他同等证明。',
)

const XMU_PHD_ELIG: LocalizedText[] = [
  t(
    'Non-Chinese citizen holding a valid foreign regular passport, generally no older than 50 by 1 September 2027, in good physical and mental health.',
    '身心健康、持外国有效普通护照的非中国籍公民；截至2027年9月1日前，年龄一般不超过50周岁。',
  ),
  t(
    'Graduating master’s student or holder of a master’s degree or above.',
    '应届硕士毕业生或具有硕士以上学历。',
  ),
  t(
    'Applicants of Chinese origin must submit nationality pre-screening materials in the application system and bring paper copies at enrollment; failing pre-screening or nationality determination cancels eligibility.',
    '外籍华人等须按申请系统要求上传国籍预审材料并在入学时携带纸件；未通过预审或入学后国籍认定者失去申请、入学或学籍资格。',
  ),
  t(
    'Scholarship applicants must additionally satisfy the scholarship’s age and other criteria; schools may arrange remote written tests or interviews assessing subject background, language and research ability.',
    '奖学金申请者另须符合相应奖学金的年龄及其他条件；院系可能安排远程笔试或面试，综合审核专业基础、语言与研究能力。',
  ),
]

const XMU_PHD_MATS: LocalizedText[] = [
  t(
    'Regular passport first-page scan (valid beyond 31 October 2027), birth certificate, and parents’ valid identity documents.',
    '普通护照首页扫描件（有效期至2027年10月31日后）、出生证明及父母有效身份证件。',
  ),
  t(
    'Bachelor’s and master’s degree certificates and complete transcripts for both stages (graduating students may first upload expected-graduation proof and current transcripts; degrees obtained outside Chinese Mainland must be notarized and originals presented at registration).',
    '本科和硕士阶段学历学位证书及完整成绩单（应届生可先交预毕业证明及在校成绩单；国（境）外学历须经公证，报到时查验原件及公证文件）。',
  ),
  t(
    'Language proficiency evidence (TOEFL iBT 80+, IELTS 6.0+, English-medium degree statement, or official-English-language-country exemption).',
    '语言水平证明（TOEFL 80+、IELTS 6.0+、前置英文授课证明或英语国家豁免材料）。',
  ),
  t(
    'Two signed/stamped recommendation letters from associate professors or above (Chinese or English, with name, unit, position and contact details), CV, and an English study/research plan of at least 1,000 words.',
    '两封副教授及以上专家推荐信（中/英文，签名或盖章，附姓名、单位、职务与联系方式）、个人简历及不少于1000字的英文学习研究计划。',
  ),
  t(
    'Optional supervisor pre-acceptance letter (signed by supervisor and stamped by school) gives admission priority; optional publications, awards and conference records may be uploaded.',
    '导师签字、学院盖章的接收意向函为可选材料（取得者优先录取）；论文发表、竞赛获奖及科研会议记录等可酌情补充。',
  ),
  t(
    'Foreigner Physical Examination Form with chest X-ray, ECG and lab-report scans (photo stamped over lower edge, valid 6 months), financial-guarantee form and supporting proof, valid police clearance (normally within 6 months), and notarized CN/EN translations for other languages.',
    '《境外人员体格检查记录表》及胸片、心电图与化验报告扫描件（照片加盖医院公章，6个月内有效）、经济担保书及担保材料、有效无犯罪记录证明（通常6个月内），非中英文材料须附翻译公证件。',
  ),
]

function xmuPhd(i: XmuPhdInput): ProgramDetails {
  return {
    faculty: i.faculty,
    overview: t(
      `${i.name.en} is an English-taught doctoral programme (48–96 months) at Xiamen University, offered by the ${i.faculty.en} on the ${i.campus.en} for autumn 2027 admission. ${i.scope.en}`,
      `${i.name.zh}是厦门大学${i.faculty.zh}在${i.campus.zh}开设的英文授课博士项目（学制48–96个月，2027年秋季入学）。${i.scope.zh}`,
    ),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: XMU_PHD_LANG,
    curriculumHighlights: [
      i.scope,
      t('Research-led doctoral training under supervisor guidance on a 4–8 year (48–96 month) study schedule.', '在导师指导下开展研究型博士培养，学制4至8年（48–96个月）。'),
      NO_COURSE_LIST,
    ],
    eligibility: XMU_PHD_ELIG,
    applicationMaterials: XMU_PHD_MATS,
    campus: i.campus,
  }
}

type StemInput = {
  school: LocalizedText
  faculty?: LocalizedText
  name: LocalizedText
  level: 'bachelor' | 'master' | 'doctorate'
  duration?: LocalizedText
  bilingual?: boolean
  lang: LocalizedText
  scope: LocalizedText
  highlightsExtra?: LocalizedText[]
  eligExtra?: LocalizedText[]
  matExtra?: LocalizedText[]
  campus?: LocalizedText
}

function stem(i: StemInput): ProgramDetails {
  const isBach = i.level === 'bachelor'
  const isDoc = i.level === 'doctorate'
  const degEn = isBach ? 'Bachelor’s degree' : isDoc ? 'Doctoral degree' : 'Master’s degree'
  const degZh = isBach ? '本科学位（学士）' : isDoc ? '博士学位' : '硕士学位'
  const trackEn = i.bilingual ? 'Chinese/English' : 'English-taught'
  const trackZh = i.bilingual ? '中英文授课' : '英文授课'
  const durEn = i.duration?.en ?? 'duration not published in the catalogue record (confirm on the official programme page)'
  const durZh = i.duration?.zh ?? '学制在目录记录中暂未公布（请以学校官方项目页面为准）'
  const faculty = i.faculty ?? t(
    `${i.school.en} (host school or college as listed on the official programme page)`,
    `${i.school.zh}（承办院系以学校官方项目页面为准）`,
  )
  const priorEn = isBach
    ? 'Hold a high-school diploma (or expected-graduation certificate for final-year students) with strong academic standing.'
    : isDoc
      ? 'Hold a master’s degree (or expected-graduation certificate for final-year students) in a relevant field.'
      : 'Hold a bachelor’s degree (or expected-graduation certificate for final-year students) in a relevant field.'
  const priorZh = isBach
    ? '具有高中毕业学历（应届高中毕业生可先提供预毕业证明），学业成绩良好。'
    : isDoc
      ? '具有相关学科硕士学位（应届硕士毕业生可先提供预毕业证明）。'
      : '具有相关学科本科学位（应届本科毕业生可先提供预毕业证明）。'
  const mats: LocalizedText[] = [
    t('Valid ordinary foreign passport information page and completed online application.', '有效普通外国护照个人信息页及完整在线申请表。'),
    isBach
      ? t('High-school graduation certificate (or pre-graduation proof) and complete high-school transcripts.', '高中毕业证书（或预毕业证明）及完整高中成绩单。')
      : isDoc
        ? t('Bachelor’s and master’s degree certificates (or pre-graduation proof) and complete academic transcripts.', '本科与硕士阶段学历学位证书（或预毕业证明）及完整成绩单。')
        : t('Bachelor’s degree certificate (or pre-graduation proof) and complete undergraduate transcripts.', '本科学历学位证书（或预毕业证明）及完整本科成绩单。'),
    t('Language proficiency certificate or official exemption proof matching the programme’s track requirements.', '符合项目授课语种要求的语言能力证明或官方认可的豁免材料。'),
    isBach
      ? t('Personal statement or study plan as requested by the university’s online portal.', '按学校网申系统要求提交个人陈述或学习计划。')
      : t('Study/research plan, CV, and two recommendation letters from associate professors or above.', '学习/研究计划、个人简历及两封副教授及以上职称专家推荐信。'),
    t('Foreigner Physical Examination Form, valid non-criminal record certificate, financial support proof if requested, and notarized CN/EN translations for non-CN/EN documents.', '《外国人体格检查记录》、有效无犯罪记录证明、经济担保证明（如要求），非中英文材料须附经公证的中文或英文译本。'),
  ]
  if (i.matExtra) mats.push(...i.matExtra)
  return {
    faculty,
    overview: t(
      `${i.name.en} is a ${trackEn} ${i.level === 'doctorate' ? 'doctoral' : i.level === 'master' ? 'master’s' : 'undergraduate'} STEM programme at ${i.school.en} (${durEn}). ${i.scope.en}`,
      `${i.name.zh}是${i.school.zh}开设的${trackZh}${isBach ? '本科' : isDoc ? '博士' : '硕士'}理工科项目（${durZh}）。${i.scope.zh}`,
    ),
    qualification: t(degEn, degZh),
    studyMode: 'full-time',
    languagePolicy: i.lang,
    curriculumHighlights: [
      i.scope,
      ...(i.highlightsExtra ?? []),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen holding a valid ordinary foreign passport, in good physical and mental health, complying with PRC laws and university regulations.', '持有效普通外国护照的非中国籍公民，身心健康，遵守中国法律法规与校纪校规。'),
      t(priorEn, priorZh),
      ...(i.eligExtra ?? []),
      t('Confirm exact GPA cutoffs, age limits, supervisor-letter rules, and any entrance/CSCA requirements on the official admissions notice.', '具体绩点门槛、年龄上限、导师接收函要求及入学测试/CSCA要求请以学校当期官方招生简章为准。'),
    ],
    applicationMaterials: mats,
    ...(i.campus ? { campus: i.campus } : {}),
  }
}

const SZU_YUEHAI = t('Yuehai Campus, Shenzhen University', '深圳大学粤海校区')
const SZU_LIHU = t('Lihu Campus, Shenzhen University', '深圳大学丽湖校区')
const SZU_SCHOOL = t('Shenzhen University', '深圳大学')

export const PROGRAM_DETAIL_SHARD_3: Record<string, ProgramDetails> = {
  // === Shenzhen University (16) ===
  'shenzhen-university-architecture-doctorate': szuPhd({
    name: t('Architecture', '建筑学'),
    faculty: t('School of Architecture and Urban Planning', '建筑与城市规划学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Focuses on architectural design theory, urban spatial research and sustainable built environments.', '聚焦建筑设计理论、城市空间研究与可持续人居环境。'),
  }),
  'shenzhen-university-artificial-intelligence-doctorate': szuPhd({
    name: t('Artificial Intelligence', '人工智能'),
    faculty: t('School of Artificial Intelligence', '人工智能学院'),
    campus: SZU_YUEHAI, kind: 'professional',
    scope: t('Applied doctoral training in machine learning, intelligent perception, foundation models and industrial AI systems.', '聚焦机器学习、智能感知、基础模型与产业人工智能系统的工程博士培养。'),
  }),
  'shenzhen-university-biology-doctorate': szuPhd({
    name: t('Biology', '生物学'),
    faculty: t('College of Life Sciences & Oceanography', '生命与海洋科学学院'),
    campus: SZU_LIHU, kind: 'academic',
    scope: t('Covers molecular biology, cellular mechanisms, marine life sciences and biotechnology research.', '涵盖分子生物学、细胞机制、海洋生命科学与生物技术研究。'),
  }),
  'shenzhen-university-chemistry-doctorate': szuPhd({
    name: t('Chemistry', '化学'),
    faculty: t('College of Chemistry and Environmental Engineering', '化学与环境工程学院'),
    campus: SZU_LIHU, kind: 'academic',
    scope: t('Covers synthesis, catalysis, functional materials and chemical analysis research.', '涵盖化学合成、催化、功能材料与化学分析研究。'),
  }),
  'shenzhen-university-civil-engineering-doctorate': szuPhd({
    name: t('Civil Engineering', '土木工程'),
    faculty: t('College of Civil and Transportation Engineering', '土木与交通工程学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Focuses on structural resilience, geotechnical engineering, coastal infrastructure and construction materials.', '聚焦结构韧性、岩土工程、滨海基础设施与建筑材料研究。'),
  }),
  'shenzhen-university-computer-science-and-technology-doctorate': szuPhd({
    name: t('Computer Science and Technology', '计算机科学与技术'),
    faculty: t('College of Computer Science and Software Engineering; School of Artificial Intelligence', '计算机与软件学院；人工智能学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Covers algorithms, distributed systems, computer vision, big data and intelligent computing.', '涵盖算法理论、分布式系统、计算机视觉、大数据与智能计算。'),
  }),
  'shenzhen-university-electronic-science-and-technology-doctorate': szuPhd({
    name: t('Electronic Science and Technology', '电子科学与技术'),
    faculty: t('School of Integrated Circuits', '集成电路学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Focuses on semiconductor devices, microelectronics, RF circuits and electronic materials.', '聚焦半导体器件、微电子技术、射频电路与电子材料研究。'),
  }),
  'shenzhen-university-information-and-communications-engineering-doctorate': szuPhd({
    name: t('Information and Communications Engineering', '信息与通信工程'),
    faculty: t('College of Electronics and Information Engineering', '电子与信息工程学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Covers wireless communications, signal processing, sensing and networked information systems.', '涵盖无线通信、信号处理、智能感知与网络信息系统。'),
  }),
  'shenzhen-university-integrated-circuit-engineering-doctorate': szuPhd({
    name: t('Integrated Circuit Engineering', '集成电路工程'),
    faculty: t('College of Electronics and Information Engineering; School of Integrated Circuits', '电子与信息工程学院；集成电路学院'),
    campus: SZU_YUEHAI, kind: 'professional',
    scope: t('Professional doctoral research in IC architecture, chip design, EDA and semiconductor manufacturing.', '聚焦集成电路架构、芯片设计、EDA工具与半导体制造的工程博士研究。'),
  }),
  'shenzhen-university-intelligent-system-and-manufacturing-doctorate': szuPhd({
    name: t('Intelligent System and Manufacturing', '智能系统与智能制造'),
    faculty: t('College of Mechatronics and Control Engineering', '机电与控制工程学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Integrates robotics, precision mechatronics, intelligent control and smart manufacturing systems.', '融合机器人技术、精密机电、智能控制与智能制造系统研究。'),
  }),
  'shenzhen-university-mathematics-doctorate': szuPhd({
    name: t('Mathematics', '数学'),
    faculty: t('School of Mathematical Science', '数学科学学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Covers pure and applied mathematics, differential equations, optimization and scientific computing.', '涵盖基础数学、应用数学、微分方程、最优化与科学计算。'),
  }),
  'shenzhen-university-optical-engineering-doctorate': szuPhd({
    name: t('Optical Engineering', '光学工程'),
    faculty: t('Institute of Microscale Optoelectronics; College of Physics and Optoelectronic Engineering', '微纳光电子学研究院；物理与光电工程学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Focuses on micro-nano photonics, laser systems, optical imaging and optoelectronic sensing.', '聚焦微纳光子学、激光系统、光学成像与光电传感研究。'),
  }),
  'shenzhen-university-optoelectronic-information-engineering-doctorate': szuPhd({
    name: t('Optoelectronic Information Engineering', '光电信息工程'),
    faculty: t('College of Physics and Optoelectronic Engineering', '物理与光电工程学院'),
    campus: SZU_YUEHAI, kind: 'professional',
    scope: t('Applied doctoral training in photonic devices, optical communications and optoelectronic instrumentation.', '聚焦光子器件、光通信与光电仪器工程应用的专业博士培养。'),
  }),
  'shenzhen-university-optomechatronics-engineering-and-application-doctorate': szuPhd({
    name: t('Optomechatronics Engineering and Application', '光机电工程与应用'),
    faculty: t('College of Mechatronics and Control Engineering', '机电与控制工程学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Combines optical measurement, precision mechanical actuation and automated inspection engineering.', '结合光学测量、精密机械驱动与自动化检测工程研究。'),
  }),
  'shenzhen-university-physics-doctorate': szuPhd({
    name: t('Physics', '物理学'),
    faculty: t('College of Physics and Optoelectronic Engineering', '物理与光电工程学院'),
    campus: SZU_YUEHAI, kind: 'academic',
    scope: t('Covers condensed matter physics, photonics, quantum materials and theoretical physics.', '涵盖凝聚态物理、光子学、量子材料与理论物理研究。'),
  }),
  'shenzhen-university-civil-engineering-master': stem({
    school: SZU_SCHOOL,
    name: t('Civil Engineering', '土木工程'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. Official English-proficiency proof is required for applicants whose native language or prior degree medium of instruction is not English; no single numeric cutoff is published in this guide.',
      '英文授课。母语非英语或前置学历非全英文授课的申请者须提供官方认可的英语能力证明；本目录未公布统一分数线。',
    ),
    scope: t('Covers structural engineering, geotechnical engineering, infrastructure maintenance and construction technology.', '涵盖结构工程、岩土工程、基础设施运维与建造技术。'),
    highlightsExtra: [t('Three-year (36-month) English-medium master’s programme combining coursework and thesis research.', '三年制（36个月）英文授课硕士项目，结合课程学习与学位论文研究。')],
  }),

  // === Tsinghua University (11) ===
  'tsinghua-university-masters-program-in-advanced-computing-master': stem({
    school: t('Tsinghua University', '清华大学'),
    faculty: t('Department of Computer Science and Technology, Tsinghua University', '清华大学计算机科学与技术系'),
    name: t('Master’s Program in Advanced Computing', '高级计算硕士项目'),
    level: 'master',
    duration: t('24 months full-time', '全日制24个月'),
    lang: t(
      'English-taught. Minimum English proficiency listed in the catalogue: IELTS 6.5 or TOEFL 85 (confirm any exemption conditions on the official Advanced Computing application page).',
      '英文授课。目录列明最低英语要求：IELTS 6.5或TOEFL 85（豁免条件请以清华大学高级计算项目官方申请页面为准）。',
    ),
    scope: t('Focuses on advanced computer systems, algorithms, artificial intelligence and high-performance computing.', '聚焦先进计算机系统、算法理论、人工智能与高性能计算研究。'),
    highlightsExtra: [t('Two-year (24-month) English-medium master’s programme hosted by Tsinghua’s computer science department.', '清华大学计算机系开设的二年制（24个月）英文授课硕士项目。')],
  }),
  'tsinghua-university-masters-program-in-architecture-master': stem({
    school: t('Tsinghua University', '清华大学'),
    name: t('Master’s Program in Architecture', '建筑学硕士项目'),
    level: 'master',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency score cutoffs and portfolio requirements in Tsinghua’s official graduate admission catalogue.',
      '英文授课。具体英语考试分数门槛及作品集要求请核对清华大学官方研究生招生目录。',
    ),
    scope: t('Explores architectural design, urban heritage, sustainable building technology and spatial theory.', '探讨建筑设计、城乡遗产、可持续建筑技术与空间理论。'),
    matExtra: [t('Confirm whether a design portfolio is required by the School of Architecture for the target intake.', '请核对目标学年建筑学院是否要求提交设计作品集。')],
  }),
  'tsinghua-university-masters-program-in-environmental-science-engineering-and-management-master': stem({
    school: t('Tsinghua University', '清华大学'),
    name: t('Master’s Program in Environmental Science, Engineering and Management', '环境科学、工程与管理硕士项目'),
    level: 'master',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency requirements in Tsinghua’s official graduate admission catalogue.',
      '英文授课。具体英语能力要求请核对清华大学官方研究生招生目录。',
    ),
    scope: t('Covers water and air pollution control, environmental systems modeling and sustainable engineering.', '涵盖水与大气污染控制、环境系统建模及可持续工程技术。'),
  }),
  'tsinghua-university-masters-program-in-global-manufacturing-and-analytics-master': stem({
    school: t('Tsinghua University', '清华大学'),
    name: t('Master’s Program in Global Manufacturing and Analytics', '全球制造与分析硕士项目'),
    level: 'master',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency requirements in Tsinghua’s official graduate admission catalogue.',
      '英文授课。具体英语能力要求请核对清华大学官方研究生招生目录。',
    ),
    scope: t('Integrates advanced manufacturing systems, industrial data analytics, quality engineering and operations optimization.', '融合先进制造系统、工业数据分析、质量工程与运营优化。'),
  }),
  'tsinghua-university-masters-program-in-green-environmental-infrastructure-master': stem({
    school: t('Tsinghua University', '清华大学'),
    faculty: t('Tsinghua Shenzhen International Graduate School (Tsinghua SIGS)', '清华大学深圳国际研究生院'),
    campus: t('Shenzhen Campus', '深圳校区'),
    name: t('Master’s Program in Green Environmental Infrastructure', '绿色环境基础设施硕士项目'),
    level: 'master',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency requirements and SIGS admission notes in the official catalogue (programme code 085700).',
      '英文授课。具体英语能力及深圳国际研究生院招生说明请核对官方专业目录（专业代码085700）。',
    ),
    scope: t('Focuses on low-carbon water and environmental infrastructure, ecological restoration and urban sustainability (code 085700).', '聚焦低碳水与环境基础设施、生态修复与城市可持续发展工程（专业代码085700）。'),
  }),
  'tsinghua-university-masters-program-in-international-construction-and-project-management-master': stem({
    school: t('Tsinghua University', '清华大学'),
    name: t('Master’s Program in International Construction and Project Management', '国际建设与项目管理硕士项目'),
    level: 'master',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency requirements in Tsinghua’s official graduate admission catalogue.',
      '英文授课。具体英语能力要求请核对清华大学官方研究生招生目录。',
    ),
    scope: t('Covers large-scale civil infrastructure engineering, construction technology, risk control and lifecycle project delivery.', '涵盖大型土木基础设施工程、建造技术、风险管控与全生命周期项目交付。'),
  }),
  'tsinghua-university-masters-program-in-vehicle-and-mobility-master': stem({
    school: t('Tsinghua University', '清华大学'),
    name: t('Master’s Program in Vehicle and Mobility', '车辆与出行硕士项目'),
    level: 'master',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency requirements in Tsinghua’s official graduate admission catalogue.',
      '英文授课。具体英语能力要求请核对清华大学官方研究生招生目录。',
    ),
    scope: t('Addresses electrified powertrains, autonomous driving, vehicle dynamics and intelligent transportation mobility.', '聚焦电动化动力系统、自动驾驶、车辆动力学与智能出行工程。'),
  }),
  'tsinghua-university-international-master-in-nuclear-engineering-and-management-master': stem({
    school: t('Tsinghua University', '清华大学'),
    name: t('International Master in Nuclear Engineering and Management', '核工程与管理国际硕士项目'),
    level: 'master',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency requirements in Tsinghua’s official graduate admission catalogue.',
      '英文授课。具体英语能力要求请核对清华大学官方研究生招生目录。',
    ),
    scope: t('Covers reactor physics, nuclear safety engineering, radiation protection and nuclear energy systems.', '涵盖反应堆物理、核安全工程、辐射防护与核能系统工程。'),
  }),
  'tsinghua-university-doctoral-program-in-computer-science-and-technology-doctorate': stem({
    school: t('Tsinghua University', '清华大学'),
    name: t('Doctoral Program in Computer Science and Technology', '计算机科学与技术博士项目'),
    level: 'doctorate',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency requirements in Tsinghua’s official graduate admission catalogue.',
      '英文授课。具体英语能力要求请核对清华大学官方研究生招生目录。',
    ),
    scope: t('Doctoral research across computer systems, theory, artificial intelligence, networking and software engineering.', '开展计算机系统结构、理论、人工智能、网络与软件工程等方向博士研究。'),
  }),
  'tsinghua-university-doctoral-program-in-data-science-and-information-technology-doctorate': stem({
    school: t('Tsinghua University', '清华大学'),
    faculty: t('Tsinghua Shenzhen International Graduate School (Tsinghua SIGS)', '清华大学深圳国际研究生院'),
    campus: t('Shenzhen Campus', '深圳校区'),
    name: t('Doctoral Program in Data Science and Information Technology', '数据科学与信息技术博士项目'),
    level: 'doctorate',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency requirements and SIGS admission notes in the official catalogue (programme code 0812J3).',
      '英文授课。具体英语能力及深圳国际研究生院招生说明请核对官方专业目录（专业代码0812J3）。',
    ),
    scope: t('Interdisciplinary doctoral research in big data systems, statistical learning, signal processing and information technology (code 0812J3).', '围绕大数据系统、统计学习、信号处理与信息技术开展跨学科博士研究（专业代码0812J3）。'),
  }),
  'tsinghua-university-doctoral-program-in-environmental-science-and-new-energy-technology-doctorate': stem({
    school: t('Tsinghua University', '清华大学'),
    faculty: t('Tsinghua Shenzhen International Graduate School (Tsinghua SIGS)', '清华大学深圳国际研究生院'),
    campus: t('Shenzhen Campus', '深圳校区'),
    name: t('Doctoral Program in Environmental Science and New Energy Technology', '环境科学与新能源技术博士项目'),
    level: 'doctorate',
    lang: t(
      'English-taught. Confirm programme-specific English proficiency requirements and SIGS admission notes in the official catalogue (programme code 0830J2).',
      '英文授课。具体英语能力及深圳国际研究生院招生说明请核对官方专业目录（专业代码0830J2）。',
    ),
    scope: t('Doctoral research in environmental engineering, renewable energy conversion, energy storage and low-carbon technologies (code 0830J2).', '聚焦环境工程、可再生能源转换、储能与低碳技术的博士研究（专业代码0830J2）。'),
  }),

  // === Peking University (2) ===
  'gap-pku-depth-cs-master-english-master': stem({
    school: t('Peking University', '北京大学'),
    name: t('Computer Science and Technology (English-taught Master’s)', '计算机科学与技术（英文授课硕士）'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. The catalogue record does not publish a fixed numeric score; verify accepted English test thresholds on Peking University’s official CS international graduate application guide.',
      '英文授课。目录记录未单列固定分数线；可接受的英语考试分数要求请以北京大学计算机科学国际研究生官方申请指南为准。',
    ),
    scope: t('Three-year (36-month) English-medium master’s track covering computer architecture, software systems, AI and theoretical CS.', '三年制（36个月）英文授课硕士项目，涵盖计算机体系结构、软件系统、人工智能与计算理论。'),
  }),
  'gap-pku-depth-cs-doctorate-english-doctorate': stem({
    school: t('Peking University', '北京大学'),
    name: t('Computer Science and Technology (English-taught PhD)', '计算机科学与技术（英文授课博士）'),
    level: 'doctorate',
    duration: t('48–60 months full-time', '全日制48–60个月'),
    lang: t(
      'English-taught. The catalogue record does not publish a fixed numeric score; verify accepted English test thresholds on Peking University’s official CS international graduate application guide.',
      '英文授课。目录记录未单列固定分数线；可接受的英语考试分数要求请以北京大学计算机科学国际研究生官方申请指南为准。',
    ),
    scope: t('Four-to-five-year (48–60 month) English-medium doctoral track for original research in computer science and intelligent systems.', '四至五年制（48–60个月）英文授课博士项目，培养计算机科学与智能系统方向的原创科研能力。'),
  }),

  // === Beijing University of Posts and Telecommunications (4) ===
  'bupt-computer-science-and-technology-bachelor-english': stem({
    school: t('Beijing University of Posts and Telecommunications', '北京邮电大学'),
    name: t('Computer Science and Technology', '计算机科学与技术'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Minimum English proficiency in the official guide: TOEFL 80 or IELTS 6.0.',
      '英文授课。官方简章最低英语要求：TOEFL 80或IELTS 6.0。',
    ),
    scope: t('Four-year undergraduate curriculum covering programming, algorithms, operating systems, computer networks and software design.', '四年制本科培养方案，涵盖程序设计、算法、操作系统、计算机网络与软件设计。'),
    eligExtra: [t('Official 2026 guide specifies age 30 or below and a CSCA certificate for undergraduate applicants.', '官方2026简章要求本科申请者年龄不超过30周岁并提交CSCA成绩证书。')],
  }),
  'bupt-computer-technology-master-english': stem({
    school: t('Beijing University of Posts and Telecommunications', '北京邮电大学'),
    name: t('Computer Technology', '计算机技术'),
    level: 'master',
    duration: t('24 months full-time', '全日制24个月'),
    lang: t(
      'English-taught. Minimum English proficiency in the official guide: TOEFL 80 or IELTS 6.0.',
      '英文授课。官方简章最低英语要求：TOEFL 80或IELTS 6.0。',
    ),
    scope: t('Two-year (24-month) master’s track focused on applied computing, software engineering, networking and intelligent systems.', '二年制（24个月）硕士项目，聚焦应用计算、软件工程、网络通信与智能系统。'),
    eligExtra: [t('Official 2026 guide specifies age 35 or below for master’s applicants.', '官方2026简章要求硕士申请者年龄不超过35周岁。')],
  }),
  'bupt-computer-science-and-technology-doctorate-english': stem({
    school: t('Beijing University of Posts and Telecommunications', '北京邮电大学'),
    name: t('Computer Science and Technology', '计算机科学与技术'),
    level: 'doctorate',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Minimum English proficiency in the official guide: TOEFL 80 or IELTS 6.0.',
      '英文授课。官方简章最低英语要求：TOEFL 80或IELTS 6.0。',
    ),
    scope: t('Four-year doctoral research track in computer architecture, AI, cybersecurity, distributed computing and networks.', '四年制博士研究项目，涵盖计算机体系结构、人工智能、网络安全与分布式计算。'),
    eligExtra: [t('Official 2026 guide specifies age 40 or below for doctoral applicants.', '官方2026简章要求博士申请者年龄不超过40周岁。')],
  }),
  'bupt-information-and-communication-engineering-doctorate-english': stem({
    school: t('Beijing University of Posts and Telecommunications', '北京邮电大学'),
    name: t('Information and Communication Engineering', '信息与通信工程'),
    level: 'doctorate',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Minimum English proficiency in the official guide: TOEFL 80 or IELTS 6.0.',
      '英文授课。官方简章最低英语要求：TOEFL 80或IELTS 6.0。',
    ),
    scope: t('Four-year doctoral research in next-generation wireless communications, signal processing, optical networks and IoT.', '四年制博士研究项目，聚焦新一代无线通信、信号处理、光网络与物联网。'),
    eligExtra: [t('Official 2026 guide specifies age 40 or below for doctoral applicants.', '官方2026简章要求博士申请者年龄不超过40周岁。')],
  }),

  // === Harbin Institute of Technology (2) ===
  'harbin-institute-of-technology-civil-engineering-master': stem({
    school: t('Harbin Institute of Technology', '哈尔滨工业大学'),
    name: t('Civil Engineering', '土木工程'),
    level: 'master',
    duration: t('24–36 months (2–3 years) full-time', '全日制24–36个月（2–3年）'),
    lang: t(
      'English-taught. TOEFL 80+ or IELTS 6.0+ (no band below 5.5) or equivalent; applicants with a prior degree taught in English are exempt, and no Chinese certificate is required at entry.',
      '英文授课。TOEFL 80以上或IELTS 6.0以上（单项不低于5.5）或同等水平；前置学历英文授课者可免交英语证书，英文项目入学不要求汉语证书。',
    ),
    scope: t('Covers structural engineering, earthquake and disaster mitigation, geotechnical systems and cold-region infrastructure.', '涵盖结构工程、防灾减灾工程、岩土系统及寒区基础设施工程。'),
    eligExtra: [t('Normally under age 35 (HIT Scholarship applicants must be under 30).', '年龄一般不超过35周岁（申请哈工大校奖学金者须30周岁以下）。')],
  }),
  'harbin-institute-of-technology-mechanical-engineering-master': stem({
    school: t('Harbin Institute of Technology', '哈尔滨工业大学'),
    name: t('Mechanical Engineering', '机械工程'),
    level: 'master',
    duration: t('24–36 months (2–3 years) full-time', '全日制24–36个月（2–3年）'),
    lang: t(
      'English-taught. TOEFL 80+ or IELTS 6.0+ (no band below 5.5) or equivalent; applicants with a prior degree taught in English are exempt, and no Chinese certificate is required at entry.',
      '英文授课。TOEFL 80以上或IELTS 6.0以上（单项不低于5.5）或同等水平；前置学历英文授课者可免交英语证书，英文项目入学不要求汉语证书。',
    ),
    scope: t('Covers robotics, precision manufacturing, mechatronics, aerospace mechanisms and intelligent equipment.', '涵盖机器人技术、精密制造、机电一体化、航空航天机构与智能装备。'),
    eligExtra: [t('Normally under age 35 (HIT Scholarship applicants must be under 30).', '年龄一般不超过35周岁（申请哈工大校奖学金者须30周岁以下）。')],
  }),

  // === Chongqing University (3) ===
  'chongqing-university-civil-engineering-bachelor': stem({
    school: t('Chongqing University', '重庆大学'),
    name: t('Civil Engineering', '土木工程'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. IELTS 6.0, TOEFL 80 (iBT), or proof of English-medium prior education / at least one year of study in an English-speaking country.',
      '英文授课。IELTS 6.0、TOEFL 80（iBT），或提交英语授课学历证明/在英语国家学习一年及以上证明。',
    ),
    scope: t('Four-year undergraduate engineering programme covering structural mechanics, concrete/steel structures and geotechnical construction.', '四年制工科本科项目，涵盖结构力学、混凝土与钢结构及岩土施工技术。'),
  }),
  'chongqing-university-electrical-engineering-and-automation-bachelor': stem({
    school: t('Chongqing University', '重庆大学'),
    name: t('Electrical Engineering and Automation', '电气工程及其自动化'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. IELTS 6.0, TOEFL 80 (iBT), or proof of English-medium prior education / at least one year of study in an English-speaking country.',
      '英文授课。IELTS 6.0、TOEFL 80（iBT），或提交英语授课学历证明/在英语国家学习一年及以上证明。',
    ),
    scope: t('Four-year undergraduate programme covering power systems, high-voltage engineering, electric drives and industrial automation.', '四年制工科本科项目，涵盖电力系统、高电压技术、电力拖动与工业自动化。'),
  }),
  'chongqing-university-materials-engineering-bachelor': stem({
    school: t('Chongqing University', '重庆大学'),
    name: t('Materials Engineering', '材料工程'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. IELTS 6.0, TOEFL 80 (iBT), or proof of English-medium prior education / at least one year of study in an English-speaking country.',
      '英文授课。IELTS 6.0、TOEFL 80（iBT），或提交英语授课学历证明/在英语国家学习一年及以上证明。',
    ),
    scope: t('Four-year undergraduate programme covering materials physics and chemistry, metallurgy, composites and characterization.', '四年制工科本科项目，涵盖材料物理与化学、金属材料、复合材料及表征分析。'),
  }),

  // === Zhejiang University (1) & HKUST (Guangzhou) (1) ===
  'zhejiang-university-data-science-imds-master': stem({
    school: t('Zhejiang University', '浙江大学'),
    name: t('Data Science (iMDS)', '数据科学（iMDS）'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. IELTS 6.5, TOEFL 90, Duolingo 120, CAE/CPE 180, or qualifying English-medium degree proof (native-English-country applicants exempt).',
      '英文授课。IELTS 6.5、TOEFL 90、多邻国120、CAE/CPE 180或符合条件的英文授课学位证明（英语母语国家申请者可豁免）。',
    ),
    scope: t('Three-year (36-month) interdisciplinary master’s in statistical modeling, machine learning, data engineering and applied analytics.', '三年制（36个月）跨学科数据科学硕士项目，涵盖统计建模、机器学习、数据工程与应用分析。'),
  }),
  'hkust-gz-phd-data-science-and-analytics': stem({
    school: t('The Hong Kong University of Science and Technology (Guangzhou)', '香港科技大学（广州）'),
    name: t('Doctor of Philosophy in Data Science and Analytics', '数据科学与分析哲学博士'),
    level: 'doctorate',
    duration: t('36–48 months full-time', '全日制36–48个月'),
    lang: t(
      'English-taught. Confirm exact English proficiency score thresholds (IELTS/TOEFL) on HKUST (Guangzhou)’s Fok Ying Tung Graduate School admissions page.',
      '英文授课。具体英语考试分数门槛（如雅思/托福）请以香港科技大学（广州）霍英东研究生院官方招生页面为准。',
    ),
    scope: t('Three-to-four-year doctoral research track covering statistical machine learning, big data analytics, graph mining and AI foundations.', '三至四年制博士研究项目，涵盖统计机器学习、大数据分析、图挖掘与人工智能基础理论。'),
    eligExtra: [t('Requires a bachelor’s degree with outstanding academic performance at a recognised institution, or at least 1 year full-time / 2 years part-time satisfactory postgraduate work.', '须具有认可院校学士学位且学业成绩优异，或具备至少一年全日制/两年非全日制研究生阶段良好学习经历。')],
  }),

  // === Hangzhou Dianzi University (5) ===
  'gap-prog-hdu-artificial-intelligence-bachelor-2026-bachelor': stem({
    school: t('Hangzhou Dianzi University', '杭州电子科技大学'),
    name: t('Artificial Intelligence', '人工智能'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. A valid IELTS, TOEFL, Duolingo or EF SET result is required; the official guide does not publish one universal minimum score.',
      '英文授课。须提交有效的IELTS、TOEFL、Duolingo或EF SET成绩；官方简章未公布单一固定最低分数线。',
    ),
    scope: t('Four-year undergraduate programme covering machine learning, neural networks, computer vision and intelligent systems.', '四年制本科项目，涵盖机器学习、神经网络、计算机视觉与智能系统。'),
  }),
  'gap-prog-hdu-computer-science-bachelor-2026-bachelor': stem({
    school: t('Hangzhou Dianzi University', '杭州电子科技大学'),
    name: t('Computer Science and Technology', '计算机科学与技术'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. A valid IELTS, TOEFL, Duolingo or EF SET result is required; the official guide does not publish one universal minimum score.',
      '英文授课。须提交有效的IELTS、TOEFL、Duolingo或EF SET成绩；官方简章未公布单一固定最低分数线。',
    ),
    scope: t('Four-year undergraduate programme covering computer architecture, algorithms, databases and software development.', '四年制本科项目，涵盖计算机体系结构、算法、数据库与软件开发。'),
  }),
  'gap-prog-hdu-mechanical-bachelor-2026-bachelor': stem({
    school: t('Hangzhou Dianzi University', '杭州电子科技大学'),
    name: t('Mechanical Design, Manufacturing and Automation', '机械设计制造及其自动化'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. A valid IELTS, TOEFL, Duolingo or EF SET result is required; the official guide does not publish one universal minimum score.',
      '英文授课。须提交有效的IELTS、TOEFL、Duolingo或EF SET成绩；官方简章未公布单一固定最低分数线。',
    ),
    scope: t('Four-year undergraduate programme covering CAD/CAM, mechanical design, precision manufacturing and industrial automation.', '四年制本科项目，涵盖CAD/CAM、机械设计、精密制造与工业自动化。'),
  }),
  'hangzhou-dianzi-university-software-engineering-bachelor': stem({
    school: t('Hangzhou Dianzi University', '杭州电子科技大学'),
    name: t('Software Engineering', '软件工程'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. A valid IELTS, TOEFL, Duolingo or EF SET result is required; the official guide does not publish one universal minimum score.',
      '英文授课。须提交有效的IELTS、TOEFL、Duolingo或EF SET成绩；官方简章未公布单一固定最低分数线。',
    ),
    scope: t('Four-year undergraduate programme covering software architecture, testing, cloud computing and enterprise engineering.', '四年制本科项目，涵盖软件架构、软件测试、云计算与工程实践。'),
  }),
  'hangzhou-dianzi-university-mechanical-engineering-master': stem({
    school: t('Hangzhou Dianzi University', '杭州电子科技大学'),
    name: t('Mechanical Engineering', '机械工程'),
    level: 'master',
    lang: t(
      'English-taught. A valid IELTS, TOEFL, Duolingo or EF SET result is required; the official guide does not publish one universal minimum score.',
      '英文授课。须提交有效的IELTS、TOEFL、Duolingo或EF SET成绩；官方简章未公布单一固定最低分数线。',
    ),
    scope: t('Graduate engineering training in mechanical systems, intelligent manufacturing, robotics and electromechanical control.', '机械工程硕士培养，涵盖机械系统、智能制造、机器人与机电控制。'),
  }),

  // === Jinan University (1) ===
  'jinan-university-computer-science-and-technology-bachelor': stem({
    school: t('Jinan University', '暨南大学'),
    name: t('Computer Science and Technology', '计算机科学与技术'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Official guide accepts IELTS 5.5 (minimum 5.0 per component), TOEFL 80 (iBT), or SAT total score 1030.',
      '英文授课。官方简章接受IELTS 5.5（单项不低于5.0）、TOEFL 80（iBT）或SAT总分1030。',
    ),
    scope: t('Four-year undergraduate programme covering computer organization, data structures, networks, databases and software development.', '四年制本科项目，涵盖计算机组成、数据结构、计算机网络、数据库与软件开发。'),
  }),

  // === Wenzhou-Kean University (2) ===
  'wenzhou-kean-university-computer-science-bs': stem({
    school: t('Wenzhou-Kean University', '温州肯恩大学'),
    name: t('Bachelor of Science in Computer Science', '计算机科学理学学士'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. TOEFL iBT 79 (paper-based 550; tests after 2026-01-21 require 4.0 on the new scale), IELTS 6.0, or Duolingo English Test 105.',
      '英文授课。TOEFL iBT 79（纸考550；2026年1月21日后考试须新制4.0分）、IELTS 6.0或多邻国105。',
    ),
    scope: t('Four-year English-medium CS degree covering programming, algorithms, software engineering, systems and cybersecurity.', '四年制英文授课计算机科学理学士项目，涵盖程序设计、算法、软件工程、系统与网络安全。'),
    eligExtra: [t('First-year students enter in the fall intake; the spring intake is open to transfer students only.', '大学一年级新生仅限秋季入学；春季入学仅面向转学生开放。')],
  }),
  'wenzhou-kean-university-biology-cell-molecular-bs': stem({
    school: t('Wenzhou-Kean University', '温州肯恩大学'),
    name: t('Bachelor of Science in Biology (Cell and Molecular Biology Option)', '生物学理学学士（细胞与分子生物学方向）'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. TOEFL iBT 79 (paper-based 550; tests after 2026-01-21 require 4.0 on the new scale), IELTS 6.0, or Duolingo English Test 105.',
      '英文授课。TOEFL iBT 79（纸考550；2026年1月21日后考试须新制4.0分）、IELTS 6.0或多邻国105。',
    ),
    scope: t('Four-year English-medium biological sciences degree focusing on cell biology, genetics, biochemistry and molecular techniques.', '四年制英文授课生物学理学士项目，聚焦细胞生物学、遗传学、生物化学与分子实验技术。'),
    eligExtra: [t('First-year students enter in the fall intake; the spring intake is open to transfer students only.', '大学一年级新生仅限秋季入学；春季入学仅面向转学生开放。')],
  }),

  // === Nanjing University of Aeronautics and Astronautics (3) ===
  'gap-mve-ecs-nuaa-mechanical-engineering-master-master': stem({
    school: t('Nanjing University of Aeronautics and Astronautics', '南京航空航天大学'),
    name: t('Mechanical Engineering', '机械工程'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. The catalogue record does not publish a fixed numeric score; verify English test requirements on NUAA’s official CIE admissions page.',
      '英文授课。目录记录未单列固定分数线；英语能力证明标准请以南京航空航天大学国际教育学院官方招生页面为准。',
    ),
    scope: t('Three-year master’s programme covering precision manufacturing, aerospace mechanisms, mechanical design and mechatronics.', '三年制硕士项目，涵盖精密制造、航空航天机构、机械设计与机电一体化。'),
  }),
  'gap-mve-ecs-nuaa-software-engineering-master-master': stem({
    school: t('Nanjing University of Aeronautics and Astronautics', '南京航空航天大学'),
    name: t('Software Engineering', '软件工程'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. The catalogue record does not publish a fixed numeric score; verify English test requirements on NUAA’s official CIE admissions page.',
      '英文授课。目录记录未单列固定分数线；英语能力证明标准请以南京航空航天大学国际教育学院官方招生页面为准。',
    ),
    scope: t('Three-year master’s programme focusing on software architecture, dependable computing, embedded software and intelligent systems.', '三年制硕士项目，聚焦软件架构、可信计算、嵌入式软件与智能系统。'),
  }),
  'gap-mve-ecs-nuaa-transportation-engineering-master-master': stem({
    school: t('Nanjing University of Aeronautics and Astronautics', '南京航空航天大学'),
    name: t('Transportation Engineering', '交通运输工程'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. The catalogue record does not publish a fixed numeric score; verify English test requirements on NUAA’s official CIE admissions page.',
      '英文授课。目录记录未单列固定分数线；英语能力证明标准请以南京航空航天大学国际教育学院官方招生页面为准。',
    ),
    scope: t('Three-year master’s programme covering air and surface transport planning, traffic control, logistics systems and operations.', '三年制硕士项目，涵盖航空与地面交通规划、交通控制、物流系统与运营优化。'),
  }),

  // === Hunan University (3) ===
  'gap-wave8-hnu-computer-science-technology-master-master': stem({
    school: t('Hunan University', '湖南大学'),
    name: t('Computer Science and Technology (Master’s Program)', '计算机科学与技术硕士项目'),
    level: 'master',
    bilingual: true,
    lang: t(
      'Offered in Chinese or English. Official postgraduate route notes cite HSK 4 (Chinese track) or IELTS 6.0 / TOEFL 80 (English track) depending on teaching language.',
      '可选择中文或英文授课。官方高水平研究生项目说明按授课语言列明HSK 4级或IELTS 6.0 / TOEFL 80要求。',
    ),
    scope: t('Master’s research in computer architecture, algorithms, distributed computing, cybersecurity and machine learning.', '开展计算机体系结构、算法、分布式计算、网络安全与机器学习方向的硕士研究。'),
    eligExtra: [t('Official notice specifies age under 35 for master’s applicants.', '官方通知规定硕士申请者年龄一般不超过35周岁。')],
  }),
  'gap-wave8-hnu-mechanical-engineering-doctorate-doctorate': stem({
    school: t('Hunan University', '湖南大学'),
    name: t('Mechanical Engineering (Doctoral Program)', '机械工程博士项目'),
    level: 'doctorate',
    bilingual: true,
    lang: t(
      'Offered in Chinese or English. Official postgraduate route notes cite HSK 4 (Chinese track) or IELTS 6.0 / TOEFL 80 (English track) depending on teaching language.',
      '可选择中文或英文授课。官方高水平研究生项目说明按授课语言列明HSK 4级或IELTS 6.0 / TOEFL 80要求。',
    ),
    scope: t('Doctoral research in vehicle engineering, advanced manufacturing, robotics, structural dynamics and intelligent equipment.', '开展车辆工程、先进制造、机器人、结构动力学与智能装备方向的博士研究。'),
    eligExtra: [t('Official notice specifies age under 40 for doctoral applicants.', '官方通知规定博士申请者年龄一般不超过40周岁。')],
  }),
  'gap-wave8-hnu-chemistry-doctorate-doctorate': stem({
    school: t('Hunan University', '湖南大学'),
    name: t('Chemistry (Doctoral Program)', '化学博士项目'),
    level: 'doctorate',
    bilingual: true,
    lang: t(
      'Offered in Chinese or English. Official postgraduate route notes cite HSK 4 (Chinese track) or IELTS 6.0 / TOEFL 80 (English track) depending on teaching language.',
      '可选择中文或英文授课。官方高水平研究生项目说明按授课语言列明HSK 4级或IELTS 6.0 / TOEFL 80要求。',
    ),
    scope: t('Doctoral research across analytical chemistry, organic synthesis, chemical biology, catalysis and functional nanomaterials.', '开展分析化学、有机合成、化学生物学、催化与功能纳米材料方向的博士研究。'),
    eligExtra: [t('Official notice specifies age under 40 for doctoral applicants.', '官方通知规定博士申请者年龄一般不超过40周岁。')],
  }),

  // === Yangzhou University (4) ===
  'gap-local-strong-yzu-b-software-engineering-en-bachelor': stem({
    school: t('Yangzhou University', '扬州大学'),
    name: t('Software Engineering', '软件工程'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Confirm accepted English test scores or English-medium prior-schooling proofs in Yangzhou University’s official undergraduate guide.',
      '英文授课。具体英语考试分数或前置英文授课证明要求请以扬州大学国际本科官方指南为准。',
    ),
    scope: t('Four-year English-medium bachelor’s programme in software design, programming fundamentals, databases and software project management.', '四年制英文授课软件工程本科项目，涵盖软件设计、编程基础、数据库与软件项目管理。'),
  }),
  'gap-local-strong-yzu-m-software-engineering-en-master': stem({
    school: t('Yangzhou University', '扬州大学'),
    name: t('Software Engineering', '软件工程'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. Confirm accepted English test scores or exemption rules in Yangzhou University’s official postgraduate guide.',
      '英文授课。具体英语考试成绩或豁免规则请以扬州大学国际研究生官方指南为准。',
    ),
    scope: t('Three-year English-medium master’s programme covering software architecture, intelligent algorithms, verification and systems engineering.', '三年制英文授课软件工程硕士项目，涵盖软件架构、智能算法、软件验证与系统工程。'),
  }),
  'gap-mve-jzh-yzu-biotechnology-bachelor-bachelor': stem({
    school: t('Yangzhou University', '扬州大学'),
    name: t('Biotechnology', '生物技术'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Confirm accepted English test scores or English-medium prior-schooling proofs in Yangzhou University’s official undergraduate guide.',
      '英文授课。具体英语考试分数或前置英文授课证明要求请以扬州大学国际本科官方指南为准。',
    ),
    scope: t('Four-year English-medium bachelor’s programme covering microbiology, genetics, cell engineering, fermentation and bio-analysis.', '四年制英文授课生物技术本科项目，涵盖微生物学、遗传学、细胞工程、发酵工程与生物分析。'),
  }),
  'gap-mve-jzh-yzu-mechanical-design-bachelor-bachelor': stem({
    school: t('Yangzhou University', '扬州大学'),
    name: t('Mechanical Design, Manufacturing and Automation', '机械设计制造及其自动化'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Confirm accepted English test scores or English-medium prior-schooling proofs in Yangzhou University’s official undergraduate guide.',
      '英文授课。具体英语考试分数或前置英文授课证明要求请以扬州大学国际本科官方指南为准。',
    ),
    scope: t('Four-year English-medium bachelor’s programme in mechanical engineering principles, CNC manufacturing, control and mechatronic automation.', '四年制英文授课本科项目，涵盖机械工程原理、数控加工、控制技术与机电自动化。'),
  }),

  // === Henan, NCUT, JUST, KUST, SDJZU, ZUST, CTBU, SWU, TJU, SHMTU (12) ===
  'gap-mew-csw-henu-software-engineering-master-master': stem({
    school: t('Henan University', '河南大学'),
    name: t('Software Engineering', '软件工程'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. The catalogue record does not publish a fixed numeric score; confirm English proficiency criteria in Henan University’s current postgraduate guide.',
      '英文授课。目录记录未单列固定分数线；英语能力证明标准请以河南大学当期国际研究生招生简章为准。',
    ),
    scope: t('Three-year English-medium master’s programme covering software engineering methods, data processing and intelligent software systems.', '三年制英文授课硕士项目，涵盖软件工程方法、数据处理与智能软件系统。'),
  }),
  'gap-mew-csw-henu-mathematics-doctorate-doctorate': stem({
    school: t('Henan University', '河南大学'),
    name: t('Mathematics', '数学'),
    level: 'doctorate',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. The catalogue record does not publish a fixed numeric score; confirm English proficiency criteria in Henan University’s current postgraduate guide.',
      '英文授课。目录记录未单列固定分数线；英语能力证明标准请以河南大学当期国际研究生招生简章为准。',
    ),
    scope: t('Four-year English-medium doctoral programme spanning pure analysis, algebra, differential equations and applied mathematical modeling.', '四年制英文授课博士项目，涵盖基础分析、代数、微分方程及应用数学建模。'),
  }),
  'gap-breadth-ncut-b-electronic-information-engineering-en-bachelor': stem({
    school: t('North China University of Technology', '北方工业大学'),
    name: t('Electronic Information Engineering', '电子信息工程'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Verify accepted English proficiency certificates and exemptions on NCUT’s official international undergraduate admissions page.',
      '英文授课。具体英语能力证明及豁免要求请以北方工业大学国际本科招生官网为准。',
    ),
    scope: t('Four-year English-medium undergraduate programme covering electronic circuits, digital signal processing, embedded systems and communications.', '四年制英文授课本科项目，涵盖电子电路、数字信号处理、嵌入式系统与通信技术。'),
  }),
  'gap-breadth-ncut-b-mechatronics-engineering-en-bachelor': stem({
    school: t('North China University of Technology', '北方工业大学'),
    name: t('Mechatronics Engineering', '机械电子工程'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Verify accepted English proficiency certificates and exemptions on NCUT’s official international undergraduate admissions page.',
      '英文授课。具体英语能力证明及豁免要求请以北方工业大学国际本科招生官网为准。',
    ),
    scope: t('Four-year English-medium undergraduate programme integrating mechanical design, electronics, sensing, robotics and automatic control.', '四年制英文授课本科项目，融合机械设计、电子技术、传感检测、机器人与自动控制。'),
  }),
  'gap-local-strong-just-b-computer-science-en-bachelor': stem({
    school: t('Jiangsu University of Science and Technology', '江苏科技大学'),
    name: t('Computer Science and Technology', '计算机科学与技术'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Verify accepted English proficiency evidence and exemptions in JUST’s official international admission guide.',
      '英文授课。具体英语水平证明及豁免条件请以江苏科技大学国际招生官方简章为准。',
    ),
    scope: t('Four-year English-medium undergraduate track covering programming, computer systems, networks, databases and software engineering.', '四年制英文授课本科项目，涵盖程序设计、计算机系统、网络、数据库与软件工程。'),
  }),
  'gap-local-strong-kust-b-civil-engineering-en-bachelor': stem({
    school: t('Kunming University of Science and Technology', '昆明理工大学'),
    name: t('Civil Engineering', '土木工程'),
    level: 'bachelor',
    lang: t(
      'English-taught. Verify accepted English proficiency proof and exact programme length on KUST’s international college admissions page.',
      '英文授课。具体英语能力要求及学制细节请以昆明理工大学国际学院官方招生页面为准。',
    ),
    scope: t('English-medium undergraduate civil engineering curriculum covering structural analysis, surveying, geotechnics and construction engineering.', '英文授课土木工程本科培养，涵盖结构分析、工程测量、岩土工程与建造技术。'),
  }),
  'gap-local-strong-sdjzu-b-civil-engineering-en-bachelor': stem({
    school: t('Shandong Jianzhu University', '山东建筑大学'),
    name: t('Civil Engineering', '土木工程'),
    level: 'bachelor',
    lang: t(
      'English-taught. Verify accepted English proficiency proof and exact programme length on Shandong Jianzhu University’s international admissions page.',
      '英文授课。具体英语能力要求及学制细节请以山东建筑大学国际招生官方页面为准。',
    ),
    scope: t('English-medium undergraduate civil engineering track focusing on building structures, construction engineering and infrastructure.', '英文授课土木工程本科项目，聚焦建筑结构、施工技术与土木基础设施工程。'),
  }),
  'gap-mve-jzh-zust-intelligent-manufacturing-master-master': stem({
    school: t('Zhejiang University of Science and Technology', '浙江科技大学'),
    name: t('Intelligent Manufacturing and Control Engineering', '智能制造与控制工程'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. Confirm accepted English test scores or exemptions in ZUST’s current international postgraduate admission guide.',
      '英文授课。具体英语考试成绩或豁免条件请以浙江科技大学国际研究生招生简章为准。',
    ),
    scope: t('Three-year English-medium master’s programme covering industrial automation, smart manufacturing systems, robotics and control theory.', '三年制英文授课硕士项目，涵盖工业自动化、智能制造系统、机器人与控制理论。'),
  }),
  'gap-wave3-ctbu-d-big-data-statistics-intelligent-computing-doctorate': stem({
    school: t('Chongqing Technology and Business University', '重庆工商大学'),
    name: t('Big Data Statistics and Intelligent Computing', '大数据统计与智能计算'),
    level: 'doctorate',
    duration: t('36 months full-time', '全日制36个月'),
    lang: t(
      'English-taught. Confirm accepted English proficiency proof in CTBU’s official international doctoral admission notice.',
      '英文授课。具体英语水平证明要求请以重庆工商大学国际博士招生官方通知为准。',
    ),
    scope: t('Three-year English-medium doctoral track integrating statistical inference, big data modeling, machine learning and intelligent computing.', '三年制英文授课博士项目，融合统计推断、大数据建模、机器学习与智能计算。'),
  }),
  'southwest-university-environmental-science-master': stem({
    school: t('Southwest University', '西南大学'),
    name: t('Environmental Science', '环境科学'),
    level: 'master',
    duration: t('36 months full-time', '全日制36个月'),
    bilingual: true,
    lang: t(
      'Offered in Chinese or English. Confirm HSK (Chinese track) or IELTS/TOEFL (English track) thresholds on Southwest University’s official postgraduate engineering admissions page.',
      '提供中文或英文授课。具体HSK（中文授课）或雅思/托福（英文授课）分数标准请以西南大学官方研究生招生页面为准。',
    ),
    scope: t('Three-year master’s programme covering environmental chemistry, ecological assessment, pollution remediation and watershed protection.', '三年制硕士项目，涵盖环境化学、生态评估、污染修复与流域环境保护。'),
  }),
  'gap-breadth-tju-b-chemical-engineering-en-bachelor': stem({
    school: t('Tianjin University', '天津大学'),
    name: t('Chemical Engineering and Technology', '化学工程与工艺'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Verify English proficiency test minimums and exemptions on Tianjin University’s official international undergraduate admissions page.',
      '英文授课。具体英语水平测试门槛及豁免规定请以天津大学国际本科招生官网为准。',
    ),
    scope: t('Four-year English-medium undergraduate engineering programme covering chemical thermodynamics, reaction engineering, separation processes and process design.', '四年制英文授课工科本科项目，涵盖化工热力学、反应工程、分离过程与工艺设计。'),
  }),
  'gap-local-shmtu-b-materials-science-engineering-en-bachelor': stem({
    school: t('Shanghai Maritime University', '上海海事大学'),
    name: t('Materials Science and Engineering', '材料科学与工程'),
    level: 'bachelor',
    duration: t('48 months full-time', '全日制48个月'),
    lang: t(
      'English-taught. Verify English proficiency requirements on Shanghai Maritime University’s official international undergraduate programmes page.',
      '英文授课。具体英语能力要求请以上海海事大学国际本科项目官方页面为准。',
    ),
    scope: t('Four-year English-medium undergraduate programme covering materials structure, corrosion and marine materials, polymers and functional composites.', '四年制英文授课本科项目，涵盖材料结构与性能、耐蚀与海洋材料、高分子及功能复合材料。'),
  }),

  // === Xiamen University STEM PhDs (10) ===
  'xiamen-university-doctorate-english-080900-b18304a1': xmuPhd({
    name: t('Electronics Science and Technology', '电子科学与技术'),
    faculty: t('School of Electronic Science and Engineering', '电子科学与技术学院'),
    campus: t('Xiang’an Campus', '翔安校区'),
    scope: t('Doctoral research in microelectronics, solid-state devices, optoelectronics, electromagnetic fields and circuit systems.', '聚焦微电子、固体器件、光电子学、电磁场与电路系统的博士研究。'),
  }),
  'xiamen-university-doctorate-english-081700-3e7c9707': xmuPhd({
    name: t('Chemical Engineering and Technology', '化学工程与技术'),
    faculty: t('College of Chemistry and Chemical Engineering', '化学化工学院'),
    campus: t('Siming Campus', '思明校区'),
    scope: t('Doctoral research in chemical reaction engineering, catalysis, separation science, industrial electrochemistry and process engineering.', '聚焦化学反应工程、催化科学、分离工程、工业电化学与过程工程的博士研究。'),
  }),
  'xiamen-university-doctorate-english-083002-d8f50765': xmuPhd({
    name: t('Environmental Engineering', '环境工程'),
    faculty: t('College of the Environment and Ecology', '环境与生态学院'),
    campus: t('Xiang’an Campus', '翔安校区'),
    scope: t('Doctoral research in wastewater treatment, coastal pollution remediation, resource recovery and environmental technology.', '聚焦水污染控制、滨海环境修复、资源化利用与环境工程技术的博士研究。'),
  }),
  'xiamen-university-doctorate-english-083001-d8f50765': xmuPhd({
    name: t('Environmental Science', '环境科学'),
    faculty: t('College of the Environment and Ecology', '环境与生态学院'),
    campus: t('Xiang’an Campus', '翔安校区'),
    scope: t('Doctoral research in environmental chemistry, biogeochemical cycling, ecotoxicology and environmental monitoring.', '聚焦环境化学、生物地球化学循环、生态毒理与环境监测的博士研究。'),
  }),
  'xiamen-university-doctorate-english-071400-98643ef9': xmuPhd({
    name: t('Statistics', '统计学'),
    faculty: t('School of Mathematical Sciences', '数学科学学院'),
    campus: t('Siming Campus', '思明校区'),
    scope: t('Doctoral research in mathematical statistics, high-dimensional inference, statistical machine learning and data science.', '聚焦数理统计、高维统计推断、统计机器学习与数据科学的博士研究。'),
  }),
  'xiamen-university-doctorate-english-070304-d7c6369c': xmuPhd({
    name: t('Physical Chemistry', '物理化学'),
    faculty: t('College of Chemistry and Chemical Engineering', '化学化工学院'),
    campus: t('Siming Campus', '思明校区'),
    scope: t('Doctoral research in electrochemistry, surface catalysis, theoretical chemistry, energy storage and spectroscopy.', '聚焦电化学、表面催化、理论与计算化学、能源储能及谱学研究的博士培养。'),
  }),
  'xiamen-university-doctorate-english-070701-e74ff989': xmuPhd({
    name: t('Physical Oceanography', '物理海洋学'),
    faculty: t('College of Ocean and Earth Sciences', '海洋与地球学院'),
    campus: t('Xiang’an Campus', '翔安校区'),
    scope: t('Doctoral research in ocean circulation, air-sea interaction, coastal dynamics and numerical ocean modeling.', '聚焦海洋环流、海气相互作用、近海动力过程与海洋数值模拟的博士研究。'),
  }),
  'xiamen-university-doctorate-english-071007-775ff991': xmuPhd({
    name: t('Genetics', '遗传学'),
    faculty: t('School of Life Sciences', '生命科学学院'),
    campus: t('Xiang’an Campus', '翔安校区'),
    scope: t('Doctoral research in molecular genetics, genomics, epigenetics and developmental regulation.', '聚焦分子遗传学、基因组学、表观遗传学与发育调控的博士研究。'),
  }),
  'xiamen-university-doctorate-english-071009-775ff991': xmuPhd({
    name: t('Cell Biology', '细胞生物学'),
    faculty: t('School of Life Sciences', '生命科学学院'),
    campus: t('Xiang’an Campus', '翔安校区'),
    scope: t('Doctoral research in cellular signaling, organelle dynamics, membrane biology and cell metabolism.', '聚焦细胞信号转导、细胞器动力学、膜生物学与细胞代谢的博士研究。'),
  }),
  'xiamen-university-doctorate-english-071300-d8f50765': xmuPhd({
    name: t('Ecology', '生态学'),
    faculty: t('College of the Environment and Ecology', '环境与生态学院'),
    campus: t('Xiang’an Campus', '翔安校区'),
    scope: t('Doctoral research in coastal and wetland ecology, biodiversity, ecosystem carbon dynamics and conservation biology.', '聚焦滨海与湿地生态、生物多样性、生态系统碳循环及保护生物学的博士研究。'),
  }),
}
