import type { ProgramDetails } from '../types'

type T = { en: string; zh: string }
const t = (en: string, zh: string): T => ({ en, zh })

/** Source-faithful note reused when an official page does not publish a course list. */
const NO_COURSE_LIST = t(
  'The official source does not publish a course-by-course list; confirm modules, supervisors and thesis topics with the school before applying.',
  '官方来源未公布逐门课程清单；申请前请向学院确认课程模块、导师和论文方向。',
)

type TjuInput = {
  name: T
  faculty: T
  months: 24 | 30 | 36
  scope: T
  campus?: T
  mba?: boolean
  portfolio?: boolean
}

const TJU_FACULTIES = {
  mech: t('School of Mechanical Engineering', '机械工程学院'),
  pharm: t('School of Pharmaceutical Science and Technology', '药物科学与技术学院'),
  med: t('Medical School', '医学院'),
  szii: t('Shenzhen International Institute of Tianjin University', '深圳国际学院'),
  hii: t('Hainan International Institute', '海南国际学院'),
  opto: t('School of Precision Instrument and Opto-electronics Engineering', '精密仪器与光电子工程学院'),
  sci: t('School of Science', '理学院'),
  micro: t('School of Microelectronics', '微电子学院'),
  civil: t('School of Civil Engineering', '建筑工程学院'),
  maggr: t('Institute of Molecular Aggregation Science', '分子聚集态科学研究院'),
  arch: t('School of Architecture', '建筑学院'),
  cyber: t('School of Cybersecurity', '网络安全学院'),
  mgmt: t('College of Management and Economics', '管理与经济学部'),
  energy: t('School of Energy', '能源学院'),
  marine: t('School of Marine Science and Technology', '海洋科学与技术学院'),
  env: t('School of Environmental Science and Engineering', '环境科学与工程学院'),
  ai: t('School of Artificial Intelligence', '人工智能学院'),
  molplus: t('Institute of Molecular Plus', '分子+研究院'),
  eie: t('School of Electrical and Information Engineering', '电气自动化与信息工程学院'),
  soft: t('School of Computer Software', '软件学院'),
  chem: t('School of Chemical Engineering and Technology', '化工学院'),
}

/** Tianjin University English-taught master's track (international admissions notice, 2027 intake). */
function tju(i: TjuInput): ProgramDetails {
  const months = String(i.months)
  const lang = i.mba
    ? t(
        'English-taught. Entry evidence: IELTS 6.0+, TOEFL 80+ or Duolingo 110+ (native-English-country exemption or an English-medium undergraduate certificate may substitute). The English-taught MBA track lists stricter conditions: IELTS 6.5 or TOEFL 85+. Graduation also requires Chinese Proficiency Standard level 3 for English-taught master’s students.',
        '英文授课。入学须雅思6.0、托福80或多邻国110以上（英语母语国家申请者可豁免，或以本科英文授课证明替代）；英文授课MBA项目要求更高：雅思6.5或托福85以上。英文授课硕士生毕业前须达到《国际汉语能力标准》三级。',
      )
    : t(
        'English-taught. Entry evidence: IELTS 6.0+, TOEFL 80+ or Duolingo 110+ (native-English-country exemption or an English-medium undergraduate certificate may substitute). English-taught master’s students must reach Chinese Proficiency Standard level 3 before graduation.',
        '英文授课。入学须雅思6.0、托福80或多邻国110以上（英语母语国家申请者可豁免，或以本科英文授课证明替代）；英文授课硕士生毕业前须达到《国际汉语能力标准》三级。',
      )
  const eligibility: T[] = [
    t('Non-Chinese citizen holding a valid foreign passport; former Chinese citizens follow MOE document Jiao Wai Han [2020] No. 12.', '非中国籍公民；原为中国公民后加入外国国籍者，按教育部教外函〔2020〕12号执行。'),
    t('Bachelor’s degree holder, aged 35 or under, of good character and health.', '具有学士学位，年龄不超过35周岁，品行良好、身心健康。'),
    t('English evidence as stated in the language policy, or a recognised exemption.', '达到语言政策所列英语水平，或符合学校认定的豁免条件。'),
  ]
  if (i.mba) {
    eligibility.push(t('English-taught MBA only: supervisor acceptance letter, GPA above 3.2/4.0 and at least one year of relevant work experience (fresh graduates cannot apply).', '仅英文授课MBA：须有导师接收函、绩点高于3.2/4.0，并具备一年以上相关工作经验（应届毕业生不可申请）。'))
  }
  const materials: T[] = [
    t('Highest degree certificate (or pre-graduation certificate for final-year students) and full transcripts.', '最高学历证书（应届生提供预毕业证明）及全部课程成绩单。'),
    t('Passport photo page valid beyond September 2027.', '护照首页扫描件（有效期晚于2027年9月）。'),
    t('English proficiency evidence or exemption document.', '英语能力证明或豁免材料。'),
    t('Study/research plan of at least 1,000 words and a CV covering study history since high school.', '不少于1000字的学习研究计划，及自高中起连续的学习经历简历。'),
    t('Two recommendation letters from associate professors or above.', '两封副教授及以上职称教师的推荐信。'),
    t('Foreigner physical examination record and a police clearance dated within six months.', '《外国人体格检查记录》及6个月内无犯罪记录证明。'),
    t('Optional supervisor acceptance form; scholarship form or bank/guarantor proof where relevant.', '教授接收意向表（可选）；视情况提供奖学金申请表或银行存款/担保证明。'),
  ]
  if (i.portfolio) materials.push(t('School of Architecture applicants: electronic portfolio and an introduction video.', '建筑学院专业申请者：电子作品集和视频介绍。'))
  return {
    faculty: i.faculty,
    overview: t(
      `${i.name.en} is an English-taught master’s track at Tianjin University, hosted by the ${i.faculty.en}, with a standard length of ${months} months. ${i.scope.en}`,
      `${i.name.zh}是天津大学${i.faculty.zh}开设的英文授课硕士项目，学制${months}个月。${i.scope.zh}`,
    ),
    qualification: t(`Master’s degree (${i.name.en})`, `硕士学位（${i.name.zh}）`),
    studyMode: 'full-time',
    languagePolicy: lang,
    curriculumHighlights: [
      i.scope,
      t('Degree awarded after completing the teaching plan, passing assessments and defending a thesis.', '完成培养方案、考核合格并通过学位论文答辩后授予硕士学位。'),
      NO_COURSE_LIST,
    ],
    eligibility,
    applicationMaterials: materials,
    ...(i.campus ? { campus: i.campus } : {}),
  }
}

type XmuInput = {
  name: T
  faculty: T
  campus: T
  months: number
  scope: T
  level: 'master' | 'doctorate'
  art?: boolean
}

const XMU_LANGUAGE = t(
  'English-taught. Evidence: TOEFL iBT 80+ (XMU institution code C310) or IELTS Academic 6.0+; an English-medium prior-degree certificate may substitute, applicants from official-English-language countries are exempt, and XMU-recognised equivalents are accepted.',
  '英文授课。语言证明：TOEFL iBT 80分以上（厦门大学机构代码C310）或IELTS Academic 6.0以上；可提交前置学历英文授课证明，英语为官方语言国家的申请者免交，接受厦门大学认定的其他同等证明。',
)

/** Xiamen University English-taught master's/doctoral track (2027 international admissions guide). */
function xmu(i: XmuInput): ProgramDetails {
  const doc = i.level === 'doctorate'
  const months = String(i.months)
  const eligibility: T[] = [
    t('Non-Chinese citizen in good health holding a valid foreign regular passport; applicants of Chinese origin must pass nationality pre-screening.', '身心健康、持外国有效普通护照的非中国籍公民；外籍华人等须通过国籍预审。'),
    doc
      ? t('Aged no more than 50 by 1 September 2027; holds, or is about to receive, a master’s degree or above.', '截至2027年9月1日年龄一般不超过50周岁；应届硕士毕业生或具有硕士以上学历。')
      : t('Aged no more than 45 by 1 September 2027; holds, or is about to receive, a bachelor’s degree or above.', '截至2027年9月1日年龄一般不超过45周岁；应届本科毕业生或具有本科以上学历。'),
    doc
      ? t('Schools may arrange remote written tests or interviews on subject background, language and research ability.', '院系可能安排远程笔试或面试，考查专业基础、语言与科研能力。')
      : t('English-taught international master’s programmes generally open only with five or more enrolled students.', '英文授课国际硕士项目原则上开班人数须达5人及以上。'),
  ]
  const materials: T[] = [
    t('Regular passport photo page valid beyond 31 October 2027, birth certificate and parents’ valid IDs.', '普通护照首页（有效期至2027年10月31日后）、出生证明及父母有效身份证件。'),
    doc
      ? t('Bachelor’s and master’s certificates plus full transcripts for both stages; notarisation for degrees obtained abroad.', '本科和硕士阶段学历学位证书及完整成绩单；境外学历须公证。')
      : t('Degree certificate and full transcripts (pre-graduation certificate for final-year students); notarisation for degrees obtained abroad.', '学历证书及完整成绩单（应届生提供预毕业证明）；境外学历须公证。'),
    t('Language proficiency evidence or exemption document.', '语言水平证明或豁免材料。'),
    t('Two recommendation letters from associate professors or above, in Chinese or English.', '两封副教授及以上专家推荐信（中文或英文）。'),
    t('English study/research plan of at least 1,000 words and a CV.', '不少于1000字的英文学习研究计划及个人简历。'),
    t('Foreigner physical examination record, financial guarantee and a police clearance dated within six months.', '体格检查记录、经济担保材料及6个月内无犯罪记录证明。'),
    t('Optional supervisor acceptance letter (signed by the supervisor, stamped by the school) gives priority.', '可选的导师接收意向函（导师签字、学院盖章）可获优先录取。'),
  ]
  if (i.art) materials.push(t('Art-related majors: personal portfolio and related materials.', '艺术类专业：个人作品及相关材料。'))
  return {
    faculty: i.faculty,
    overview: t(
      `${i.name.en} is an English-taught ${doc ? 'doctoral' : 'master’s'} track at Xiamen University, hosted by the ${i.faculty.en} on the ${i.campus.en}, with a standard length of ${months} months. ${i.scope.en}`,
      `${i.name.zh}是厦门大学${i.faculty.zh}在${i.campus.zh}开设的英文授课${doc ? '博士' : '硕士'}项目，学制${months}个月。${i.scope.zh}`,
    ),
    qualification: doc ? t('Doctoral degree', '博士学位') : t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: XMU_LANGUAGE,
    curriculumHighlights: [
      i.scope,
      doc
        ? t('Research-led training under a supervisor, culminating in a doctoral dissertation.', '在导师指导下以科研为主，最终完成博士学位论文。')
        : t('Coursework combined with a supervised master’s thesis.', '课程学习与导师指导下的硕士学位论文相结合。'),
      NO_COURSE_LIST,
    ],
    eligibility,
    applicationMaterials: materials,
    campus: i.campus,
  }
}

const XMU_SIMING = t('Siming Campus', '思明校区')
const XMU_MATH = t('School of Mathematical Sciences', '数学科学学院')

type PgInput = {
  school: string
  name: T
  faculty: T
  months: T
  scope: T
  language: T
  award: T
  campus?: T
  materialsExtra?: T[]
}

/** Generic taught-postgraduate builder for institutions that publish no per-course list on the source page. */
function pg(i: PgInput): ProgramDetails {
  return {
    faculty: i.faculty,
    overview: t(
      `${i.name.en} is an English-taught postgraduate programme at ${i.school}. ${i.scope.en} Length: ${i.months.en}.`,
      `${i.name.zh}是${i.school}的英文授课研究生项目。${i.scope.zh}学制：${i.months.zh}。`,
    ),
    qualification: i.award,
    studyMode: 'full-time',
    languagePolicy: i.language,
    curriculumHighlights: [i.scope, NO_COURSE_LIST],
    eligibility: [
      t('Recognised bachelor’s degree or equivalent; the programme page states any subject-background expectations.', '具有认可的学士学位或同等学历；专业背景要求以项目页面为准。'),
      i.language,
      t('Admission is competitive; meeting the minimum entry conditions does not guarantee an offer.', '录取竞争性强；满足最低入学条件不等于获得录取。'),
    ],
    applicationMaterials: [
      t('Completed online application form.', '完整填写的在线申请表。'),
      t('Degree certificate (or expected-graduation proof) and official transcripts.', '学位证书（或预期毕业证明）及官方成绩单。'),
      t('English language test result or exemption proof.', '英语考试成绩或豁免证明。'),
      t('Personal statement, CV and referee details where requested by the programme.', '个人陈述、简历及项目要求的推荐人信息。'),
      ...(i.materialsExtra ?? []),
    ],
    ...(i.campus ? { campus: i.campus } : {}),
  }
}

export const PROGRAM_DETAIL_SHARD_2: Record<string, ProgramDetails> = {
  'tju-master-01df3978f33d': tju({ name: t('Mechanics', '力学'), faculty: TJU_FACULTIES.mech, months: 36,
    scope: t('Covers solid, fluid and computational mechanics as the foundation for engineering analysis and research.', '涵盖固体力学、流体力学与计算力学，为工程分析与科研打下基础。') }),
  'tju-master-0495ba9e703b': tju({ name: t('Health and Pharmacy Administration', '卫生事业与药事管理'), faculty: TJU_FACULTIES.pharm, months: 36,
    scope: t('Focuses on health-system and pharmaceutical management, policy and regulation.', '聚焦卫生事业与药事管理、政策与监管。') }),
  'tju-master-083df9c7e8bd': tju({ name: t('Biomedical Engineering (Engineering)', '生物医学工程（工）'), faculty: TJU_FACULTIES.med, months: 36,
    scope: t('Applies engineering methods to medical devices, signals and imaging in the engineering-degree stream.', '工学学位方向，将工程方法应用于医疗器械、生物医学信号与影像。') }),
  'tju-master-0c25c7638abb': tju({ name: t('Brain-Computer Interface', '脑机接口'), faculty: TJU_FACULTIES.szii, months: 24, campus: TJU_FACULTIES.szii,
    scope: t('Studies neural signal acquisition, decoding and interface systems, taught at the Shenzhen International Institute.', '研究神经信号采集、解码与接口系统，在深圳国际学院开展教学。') }),
  'tju-master-0e071f2e3e84': tju({ name: t('Optical Engineering', '光学工程'), faculty: TJU_FACULTIES.opto, months: 36,
    scope: t('Addresses optical design, photonic sensing and opto-electronic systems.', '涉及光学设计、光子传感与光电系统。') }),
  'tju-master-14adcd93dda1': tju({ name: t('Computer Science and Technology', '计算机科学与技术'), faculty: TJU_FACULTIES.szii, months: 24, campus: TJU_FACULTIES.szii,
    scope: t('Covers core computing topics such as algorithms, systems and intelligent software, taught at the Shenzhen International Institute.', '涵盖算法、系统与智能软件等计算机核心领域，在深圳国际学院开展教学。') }),
  'tju-master-1df1007e9099': tju({ name: t('Chemistry', '化学'), faculty: TJU_FACULTIES.sci, months: 36,
    scope: t('Trains research skills across physical, organic, inorganic and analytical chemistry.', '培养物理、有机、无机与分析化学等方向的科研能力。') }),
  'tju-master-260581612d16': tju({ name: t('Electronic Science and Technology', '电子科学与技术'), faculty: TJU_FACULTIES.micro, months: 36,
    scope: t('Centres on microelectronic devices, circuits and electronic materials.', '以微电子器件、电路与电子材料为核心。') }),
  'tju-master-2e0fa4ec98c7': tju({ name: t('Civil Engineering', '土木工程'), faculty: TJU_FACULTIES.civil, months: 24,
    scope: t('Covers structural, geotechnical and construction engineering for civil infrastructure.', '涵盖结构、岩土与施工工程等土木基础设施方向。') }),
  'tju-master-2fc23dfc68f7': tju({ name: t('Intelligent Medical Engineering (Engineering)', '智能医学工程（工）'), faculty: TJU_FACULTIES.med, months: 36,
    scope: t('Combines artificial intelligence with medical data, imaging and diagnostic devices.', '将人工智能与医学数据、影像及诊断设备相结合。') }),
  'tju-master-38adee37c7bf': tju({ name: t('Chemistry', '化学'), faculty: TJU_FACULTIES.maggr, months: 36,
    scope: t('Chemistry research with a molecular aggregation-science focus, hosted by the Institute of Molecular Aggregation Science.', '以分子聚集态科学为特色的化学研究，由分子聚集态科学研究院承办。') }),
  'tju-master-40441b5424a5': tju({ name: t('Architecture', '建筑'), faculty: TJU_FACULTIES.arch, months: 30, portfolio: true,
    scope: t('Design-led architecture training; applicants submit a portfolio and introduction video.', '以设计为主导的建筑学培养；申请者须提交作品集和视频介绍。') }),
  'tju-master-54c73210c31f': tju({ name: t('Electronic Information', '电子信息'), faculty: TJU_FACULTIES.cyber, months: 36,
    scope: t('Electronic information stream hosted by the School of Cybersecurity; confirm the research directions with the school.', '由网络安全学院承办的电子信息方向；研究方向请向学院确认。') }),
  'tju-master-5b56b4619a27': tju({ name: t('Business Administration', '工商管理'), faculty: TJU_FACULTIES.mgmt, months: 24, mba: true,
    scope: t('Management training for experienced professionals; this track carries stricter MBA entry conditions.', '面向有经验职场人士的管理培养；该方向设有更严格的MBA入学条件。') }),
  'tju-master-5ba0f241be8e': tju({ name: t('Physics', '物理学'), faculty: TJU_FACULTIES.sci, months: 36,
    scope: t('Builds research training in condensed-matter, optical and theoretical physics.', '培养凝聚态、光学与理论物理等方向的科研能力。') }),
  'tju-master-5de5ed21eb7d': tju({ name: t('Energy Storage Science and Engineering', '储能科学与工程'), faculty: TJU_FACULTIES.energy, months: 36,
    scope: t('Studies batteries, storage materials and energy-system integration.', '研究电池、储能材料与能源系统集成。') }),
  'tju-master-61d7d09b5b53': tju({ name: t('Marine Technology', '海洋技术'), faculty: TJU_FACULTIES.marine, months: 36,
    scope: t('Covers ocean observation, detection and marine engineering technology.', '涉及海洋观测、探测与海洋工程技术。') }),
  'tju-master-691aaf4fb067': tju({ name: t('Environmental Engineering', '环境工程'), faculty: TJU_FACULTIES.env, months: 36,
    scope: t('Addresses water, air and solid-waste pollution control engineering.', '涉及水、大气与固体废物污染控制工程。') }),
  'tju-master-6e625aee04f1': tju({ name: t('Heat Supply, Gas Supply, Ventilation and Air-conditioner Engineering', '供热、供燃气、通风及空调工程'), faculty: TJU_FACULTIES.env, months: 36,
    scope: t('Covers building and urban heating, gas supply, ventilation and air-conditioning systems.', '涵盖建筑与城市供热、燃气供应、通风和空调系统。') }),
  'tju-master-6e846367598e': tju({ name: t('Electronic Information', '电子信息'), faculty: TJU_FACULTIES.ai, months: 36,
    scope: t('Electronic information stream hosted by the School of Artificial Intelligence; confirm the research directions with the school.', '由人工智能学院承办的电子信息方向；研究方向请向学院确认。') }),
  'tju-master-736492ed90db': tju({ name: t('Biomedical Engineering (Medicine)', '生物医学工程（医）'), faculty: TJU_FACULTIES.med, months: 36,
    scope: t('Medical-degree stream of biomedical engineering linking engineering tools with clinical and biological research.', '生物医学工程的医学学位方向，将工程手段与临床和生物研究结合。') }),
  'tju-master-7633d08923a5': tju({ name: t('Pharmaceutical Science', '药学'), faculty: TJU_FACULTIES.pharm, months: 36,
    scope: t('Covers drug discovery, pharmaceutics and pharmaceutical analysis research.', '涵盖药物发现、药剂学与药物分析研究。') }),
  'tju-master-80d587c8ed3b': tju({ name: t('Environmental Science', '环境科学'), faculty: TJU_FACULTIES.env, months: 36,
    scope: t('Studies environmental chemistry, pollution processes and ecosystem protection.', '研究环境化学、污染过程与生态系统保护。') }),
  'tju-master-93424d013e9f': tju({ name: t('Energy Chemical Engineering', '能源化工'), faculty: TJU_FACULTIES.molplus, months: 36,
    scope: t('Applies chemical engineering to energy conversion, fuels and clean-energy materials; hosted by the Institute of Molecular Plus.', '将化学工程应用于能源转化、燃料与清洁能源材料；由分子+研究院承办。') }),
  'tju-master-953f866b0375': tju({ name: t('Electrical Engineering', '电气工程'), faculty: TJU_FACULTIES.eie, months: 36,
    scope: t('Covers power systems, electrical machines and power electronics.', '涵盖电力系统、电机与电力电子。') }),
  'tju-master-985759a8e257': tju({ name: t('Integrated Circuit Science and Engineering', '集成电路科学与工程'), faculty: TJU_FACULTIES.micro, months: 36,
    scope: t('Focuses on integrated-circuit design, fabrication and device physics.', '聚焦集成电路设计、制造与器件物理。') }),
  'tju-master-98bf029bfa32': tju({ name: t('Hydraulic Engineering', '水利工程'), faculty: TJU_FACULTIES.civil, months: 24,
    scope: t('Covers water resources, hydraulic structures and river and coastal engineering.', '涵盖水资源、水工结构及河流与海岸工程。') }),
  'tju-master-9f08ddd3e96e': tju({ name: t('Biomedical Engineering', '生物医学工程'), faculty: TJU_FACULTIES.szii, months: 24, campus: TJU_FACULTIES.szii,
    scope: t('Biomedical engineering taught at the Shenzhen International Institute, linking devices, signals and biology.', '在深圳国际学院开展的生物医学工程，连接医疗器械、信号与生物学。') }),
  'tju-master-9fd9b6ca5580': tju({ name: t('Management Science and Engineering (Sino-foreign cooperative programme)', '管理科学与工程（中外合作办学）'), faculty: TJU_FACULTIES.hii, months: 36, campus: TJU_FACULTIES.hii,
    scope: t('Sino-foreign cooperative management programme hosted by the Hainan International Institute; check the official notice for partner and degree arrangements.', '由海南国际学院承办的中外合作办学管理类项目；合作方与学位安排请以官方通知为准。') }),
  'tju-master-a53338060608': tju({ name: t('Landscape Architecture', '风景园林'), faculty: TJU_FACULTIES.arch, months: 36, portfolio: true,
    scope: t('Design-led landscape architecture training; applicants submit a portfolio and introduction video.', '以设计为主导的风景园林培养；申请者须提交作品集和视频介绍。') }),
  'tju-master-bd48133bb425': tju({ name: t('Information and Communication Engineering', '信息与通信工程'), faculty: TJU_FACULTIES.eie, months: 36,
    scope: t('Covers communication systems, signal processing and information networks.', '涵盖通信系统、信号处理与信息网络。') }),
  'tju-master-c31f810fe780': tju({ name: t('Power Engineering and Engineering Thermophysics', '动力工程及工程热物理'), faculty: TJU_FACULTIES.mech, months: 36,
    scope: t('Studies thermal systems, combustion, fluid machinery and energy conversion.', '研究热力系统、燃烧、流体机械与能量转换。') }),
  'tju-master-c8a42aff80fe': tju({ name: t('Mechanical Engineering', '机械工程'), faculty: TJU_FACULTIES.mech, months: 36,
    scope: t('Covers mechanical design, manufacturing and mechatronic systems.', '涵盖机械设计、制造与机电系统。') }),
  'tju-master-c9c48d608542': tju({ name: t('Instruments Science and Technology', '仪器科学与技术'), faculty: TJU_FACULTIES.opto, months: 36,
    scope: t('Focuses on precision measurement, sensing and instrumentation technology.', '聚焦精密测量、传感与仪器技术。') }),
  'tju-master-cae51f24b265': tju({ name: t('Urban Planning', '城乡规划'), faculty: TJU_FACULTIES.arch, months: 30, portfolio: true,
    scope: t('Planning and urban-design training for cities and regions; applicants submit a portfolio and introduction video.', '面向城市与区域的规划与城市设计培养；申请者须提交作品集和视频介绍。') }),
  'tju-master-d6b2626b68c7': tju({ name: t('Control Science and Engineering', '控制科学与工程'), faculty: TJU_FACULTIES.eie, months: 36,
    scope: t('Covers control theory, automation, robotics and intelligent systems.', '涵盖控制理论、自动化、机器人与智能系统。') }),
  'tju-master-d98d6a49321e': tju({ name: t('Artificial Intelligence', '人工智能'), faculty: TJU_FACULTIES.szii, months: 24, campus: TJU_FACULTIES.szii,
    scope: t('Artificial intelligence taught at the Shenzhen International Institute, spanning machine learning and intelligent applications.', '在深圳国际学院开展的人工智能培养，涉及机器学习与智能应用。') }),
  'tju-master-dd37a56a3fdb': tju({ name: t('Electronic Information', '电子信息'), faculty: TJU_FACULTIES.soft, months: 36,
    scope: t('Electronic information stream hosted by the School of Computer Software; confirm the research directions with the school.', '由软件学院承办的电子信息方向；研究方向请向学院确认。') }),
  'tju-master-e0b00671aa22': tju({ name: t('Ocean and Naval Structure Engineering', '船舶与海洋工程'), faculty: TJU_FACULTIES.civil, months: 24,
    scope: t('Covers ship, offshore and ocean-structure engineering.', '涵盖船舶、海洋平台与海洋结构工程。') }),
  'tju-master-ee6089e18e78': tju({ name: t('Chemical Engineering', '化学工程'), faculty: TJU_FACULTIES.chem, months: 24,
    scope: t('Covers reaction engineering, separation processes and process systems.', '涵盖反应工程、分离过程与过程系统。') }),
  'xiamen-university-civil-and-commercial-law-master-english': xmu({ level: 'master', name: t('Civil and Commercial Law', '民商法学'), faculty: t('School of Law', '法学院'), campus: XMU_SIMING, months: 24,
    scope: t('Studies civil, contract, property and commercial law with an international perspective.', '以国际视野研习民法、合同法、物权法与商法。') }),
  'xiamen-university-design-master-english': xmu({ level: 'master', name: t('Design', '设计'), faculty: t('Institute of Creativity and Innovation', '创意与创新学院'), campus: t('Zhangzhou Campus', '漳州校区'), months: 24, art: true,
    scope: t('Design research and practice; applicants submit a personal portfolio.', '设计研究与实践；申请者须提交个人作品集。') }),
  'xiamen-university-doctorate-english-020100-e0f4c493': xmu({ level: 'doctorate', name: t('Theoretical Economics', '理论经济学'), faculty: t('School of Economics', '经济学院'), campus: XMU_SIMING, months: 48,
    scope: t('Doctoral research in economic theory; School of Economics applicants must use the research-plan template.', '理论经济学博士研究；经济学院申请者须使用研究计划专用模板。') }),
  'xiamen-university-doctorate-english-020200-f7a39888': xmu({ level: 'doctorate', name: t('Applied Economics', '应用经济学'), faculty: t('The Wang Yanan Institute for Studies in Economics', '王亚南经济研究院'), campus: XMU_SIMING, months: 48,
    scope: t('Doctoral research in applied and quantitative economics; WISE applicants must use the research-plan template.', '应用与计量经济学博士研究；王亚南经济研究院申请者须使用研究计划专用模板。') }),
  'xiamen-university-doctorate-english-070101-98643ef9': xmu({ level: 'doctorate', name: t('Fundamental Mathematics', '基础数学'), faculty: XMU_MATH, campus: XMU_SIMING, months: 48,
    scope: t('Doctoral research in pure mathematics such as algebra, analysis and geometry.', '代数、分析、几何等纯数学方向的博士研究。') }),
  'xiamen-university-doctorate-english-070102-98643ef9': xmu({ level: 'doctorate', name: t('Computational Mathematics', '计算数学'), faculty: XMU_MATH, campus: XMU_SIMING, months: 48,
    scope: t('Doctoral research in numerical methods and scientific computing.', '数值方法与科学计算方向的博士研究。') }),
  'xiamen-university-doctorate-english-070103-98643ef9': xmu({ level: 'doctorate', name: t('Probability Theory and Mathematical Statistics', '概率论与数理统计'), faculty: XMU_MATH, campus: XMU_SIMING, months: 48,
    scope: t('Doctoral research in probability, statistical theory and stochastic modelling.', '概率、统计理论与随机建模方向的博士研究。') }),
  'xiamen-university-doctorate-english-070104-98643ef9': xmu({ level: 'doctorate', name: t('Applied Mathematics', '应用数学'), faculty: XMU_MATH, campus: XMU_SIMING, months: 48,
    scope: t('Doctoral research in mathematical modelling and applied analysis.', '数学建模与应用分析方向的博士研究。') }),
  'xiamen-university-clinical-medicine-mbbs-bachelor-english': {
    faculty: t('School of Medicine', '医学院'),
    overview: t(
      'Clinical Medicine (MBBS) is an English-taught six-year (72-month) undergraduate medical programme at Xiamen University’s School of Medicine on the Xiang’an Campus.',
      '临床医学（MBBS）是厦门大学医学院在翔安校区开设的英文授课本科项目，学制六年（72个月）。',
    ),
    qualification: t('Bachelor’s degree (MBBS)', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. Evidence: TOEFL iBT 80+ (XMU code C310) or IELTS Academic 6.0+; an English-medium prior-degree certificate may substitute and official-English-language-country applicants are exempt. CSCA requirements follow the official 2027 undergraduate guide.',
      '英文授课。语言证明：TOEFL iBT 80分以上（机构代码C310）或IELTS Academic 6.0以上；可提交前置学历英文授课证明，英语为官方语言国家申请者免交。CSCA要求以官方2027本科指南为准。',
    ),
    curriculumHighlights: [
      t('Six-year medical curriculum taught in English at the Xiang’an Campus.', '在翔安校区以英文开展的六年制临床医学课程。'),
      t('The official source does not list individual courses, clinical rotations or fees; confirm these with the School of Medicine.', '官方来源未列出具体课程、临床轮转与学费；请向医学院确认。'),
    ],
    eligibility: [
      t('Non-Chinese citizen with a valid foreign regular passport; Chinese-origin applicants must pass nationality pre-screening.', '持外国有效普通护照的非中国籍公民；外籍华人等须通过国籍预审。'),
      t('Aged 18–30 by 1 September 2027 (guardian guarantee if under 18); high-school graduate or final-year student with good grades.', '截至2027年9月1日年龄18–30周岁（未满18周岁须监护担保）；高中毕业或应届高中毕业，成绩良好。'),
      t('Meets the CSCA and language requirements in the official 2027 undergraduate guide.', '须满足官方2027本科指南中的CSCA与语言要求。'),
    ],
    applicationMaterials: [
      t('Regular passport photo page valid beyond 31 October 2027, birth certificate and parents’ IDs.', '普通护照首页（有效期至2027年10月31日后）、出生证明及父母身份证件。'),
      t('High-school certificate and full transcripts, notarised if issued abroad.', '高中毕业证明及完整成绩单；境外颁发的须公证。'),
      t('Language proficiency evidence or exemption document.', '语言水平证明或豁免材料。'),
      t('Physical examination record, financial guarantee and a police clearance dated within six months.', '体格检查记录、经济担保材料及6个月内无犯罪记录证明。'),
    ],
    campus: t('Xiang’an Campus', '翔安校区'),
  },
  'vm-hkbu-ma-communication-master': pg({ school: 'Hong Kong Baptist University', name: t('Master of Arts in Communication', '传播学文学硕士'),
    faculty: t('School of Communication, Hong Kong Baptist University', '香港浸会大学传理学院'), months: t('12 months full-time', '全日制12个月'),
    scope: t('Taught master’s in communication studies; confirm the available concentrations on the programme page.', '传播学授课型硕士；可选方向请以项目页面为准。'),
    language: t('English-taught. The data lists no minimum score for this programme; use the English test requirement on the official HKBU programme page.', '英文授课。本项目数据未列明最低分数；请以香港浸会大学官方项目页面的英语要求为准。'),
    award: t('Master of Arts in Communication', '传播学文学硕士') }),
  'vm-hkbu-ma-producing-master': pg({ school: 'Hong Kong Baptist University', name: t('Master of Arts in Producing for Film, Television and New Media', '电影电视与新媒体制片管理文学硕士'),
    faculty: t('Academy of Film, Hong Kong Baptist University', '香港浸会大学电影学院'), months: t('12 months full-time', '全日制12个月'),
    scope: t('Trains producers for film, television and new-media projects; creative work samples may be requested.', '培养电影、电视与新媒体项目制片人才；可能需提交创作样本。'),
    language: t('English-taught. IELTS 6.5 listed for this programme; see the official page for TOEFL or other accepted tests.', '英文授课。本项目列明IELTS 6.5；其他可接受考试请见官方页面。'),
    award: t('Master of Arts in Producing for Film, Television and New Media', '电影电视与新媒体制片管理文学硕士'),
    materialsExtra: [t('Creative work samples or portfolio if required by the Academy.', '如学院要求，提交创作样本或作品集。')] }),
  'vm-hkbu-ma-visual-arts-master': pg({ school: 'Hong Kong Baptist University', name: t('Master of Arts in Visual Arts', '视觉艺术文学硕士'),
    faculty: t('Academy of Visual Arts, Hong Kong Baptist University', '香港浸会大学视觉艺术院'), months: t('12 months full-time', '全日制12个月'),
    scope: t('Studio and research-based visual arts study; a portfolio is typically part of the application.', '以工作室实践和研究为基础的视觉艺术培养；申请通常需提交作品集。'),
    language: t('English-taught. IELTS 6.5 listed for this programme; see the official page for other accepted tests.', '英文授课。本项目列明IELTS 6.5；其他可接受考试请见官方页面。'),
    award: t('Master of Arts in Visual Arts', '视觉艺术文学硕士'),
    materialsExtra: [t('Portfolio of artworks as specified on the programme page.', '按项目页面要求提交艺术作品集。')] }),
  'vm-hkbu-mfa-cinematic-arts-master': pg({ school: 'Hong Kong Baptist University', name: t('Master of Fine Arts in Cinematic Arts and Creative Practice', '电影艺术与创意实践艺术硕士'),
    faculty: t('Academy of Film, Hong Kong Baptist University', '香港浸会大学电影学院'), months: t('24 months full-time', '全日制24个月'),
    scope: t('Practice-led film and creative-practice MFA culminating in a creative project.', '以实践为主的电影与创意实践艺术硕士，以创作项目收尾。'),
    language: t('English-taught. IELTS 6.5 listed for this programme; see the official page for other accepted tests.', '英文授课。本项目列明IELTS 6.5；其他可接受考试请见官方页面。'),
    award: t('Master of Fine Arts in Cinematic Arts and Creative Practice', '电影艺术与创意实践艺术硕士'),
    materialsExtra: [t('Creative portfolio or showreel as specified by the Academy.', '按学院要求提交创作作品集或作品集锦。')] }),
  'vm-hkbu-msc-ai-digital-media-master': pg({ school: 'Hong Kong Baptist University', name: t('Master of Science in AI and Digital Media', '人工智能与数字媒体理学硕士'),
    faculty: t('Hong Kong Baptist University (host academic unit as listed on the programme page)', '香港浸会大学（承办单位以项目页面为准）'), months: t('12 months full-time', '全日制12个月'),
    scope: t('Combines artificial intelligence with digital media production and analysis.', '将人工智能与数字媒体制作和分析相结合。'),
    language: t('English-taught. Listed minimum: IELTS 6.0 or TOEFL 74.', '英文授课。列明最低要求：IELTS 6.0或TOEFL 74。'),
    award: t('Master of Science in AI and Digital Media', '人工智能与数字媒体理学硕士') }),
  'vm-xjtlu-cultural-creative-industries-master': pg({ school: 'Xi’an Jiaotong-Liverpool University (XJTLU), Suzhou', name: t('MSc Cultural and Creative Industries', '文化与创意产业理学硕士'),
    faculty: t('Xi’an Jiaotong-Liverpool University (host school as listed on the programme page)', '西交利物浦大学（承办学院以项目页面为准）'), months: t('see the official programme page (duration not confirmed in the catalogue)', '以官方项目页面为准（目录中未确认学制）'),
    scope: t('Examines cultural policy, creative-industry management and media markets.', '研究文化政策、创意产业管理与媒体市场。'),
    language: t('English-taught. The catalogue lists no minimum score; follow XJTLU’s postgraduate English requirement.', '英文授课。目录未列最低分数；请遵循西交利物浦大学研究生英语要求。'),
    award: t('MSc Cultural and Creative Industries', '文化与创意产业理学硕士') }),
  'vm-xjtlu-digital-media-global-communication-master': pg({ school: 'Xi’an Jiaotong-Liverpool University (XJTLU), Suzhou', name: t('MSc Digital Media and Global Communication', '数字媒体与全球传播理学硕士'),
    faculty: t('Xi’an Jiaotong-Liverpool University (host school as listed on the programme page)', '西交利物浦大学（承办学院以项目页面为准）'), months: t('18 months', '18个月'),
    scope: t('Studies digital media, global communication and media practice in an international setting.', '在国际化环境中研究数字媒体、全球传播与媒体实践。'),
    language: t('English-taught. The catalogue lists no minimum score; follow XJTLU’s postgraduate English requirement.', '英文授课。目录未列最低分数；请遵循西交利物浦大学研究生英语要求。'),
    award: t('MSc Digital Media and Global Communication', '数字媒体与全球传播理学硕士') }),
  'cityuhk-ma-international-studies': pg({ school: 'City University of Hong Kong', name: t('MA International Studies', '国际研究文学硕士'),
    faculty: t('Department of Public and International Affairs, College of Liberal Arts and Social Sciences, City University of Hong Kong', '香港城市大学人文社会科学院公共及国际事务学系'), months: t('12 months', '12个月'),
    scope: t('Covers international relations, global governance and regional politics, with emphasis on Asia.', '涵盖国际关系、全球治理与区域政治，侧重亚洲。'),
    language: t('English-taught. The catalogue lists no minimum score; check CityUHK’s postgraduate English requirement on the programme page.', '英文授课。目录未列最低分数；请查看香港城市大学项目页面的研究生英语要求。'),
    award: t('Master of Arts in International Studies', '国际研究文学硕士'), campus: t('Kowloon Tong, Hong Kong', '香港九龙塘') }),
  'zjut-food-science-and-engineering-master-english': pg({ school: 'Zhejiang University of Technology (ZJUT)', name: t('Food Science and Engineering', '食品科学与工程'),
    faculty: t('Zhejiang University of Technology (host college per the International College brochure)', '浙江工业大学（承办学院以国际学院招生简章为准）'), months: t('36 months', '36个月'),
    scope: t('Covers food chemistry, processing technology and food safety research.', '涵盖食品化学、加工技术与食品安全研究。'),
    language: t('English-taught. The catalogue lists no minimum score; see the ZJUT International College brochure for language requirements.', '英文授课。目录未列最低分数；语言要求请见浙江工业大学国际学院招生简章。'),
    award: t('Master’s degree', '硕士学位'), materialsExtra: [t('Follow the current ZJUT international master’s brochure for the exact material list.', '具体材料清单以浙江工业大学国际硕士最新招生简章为准。')] }),
  'zjut-pharmacy-master-english': pg({ school: 'Zhejiang University of Technology (ZJUT)', name: t('Pharmacy', '药学'),
    faculty: t('Zhejiang University of Technology (host college per the International College brochure)', '浙江工业大学（承办学院以国际学院招生简章为准）'), months: t('36 months', '36个月'),
    scope: t('Covers medicinal chemistry, pharmaceutics and drug analysis research.', '涵盖药物化学、药剂学与药物分析研究。'),
    language: t('English-taught. The catalogue lists no minimum score; see the ZJUT International College brochure for language requirements.', '英文授课。目录未列最低分数；语言要求请见浙江工业大学国际学院招生简章。'),
    award: t('Master’s degree', '硕士学位'), materialsExtra: [t('Follow the current ZJUT international master’s brochure for the exact material list.', '具体材料清单以浙江工业大学国际硕士最新招生简章为准。')] }),
  'bit-mechanical-engineering-bachelor-english-beijing': {
    faculty: t('Beijing Institute of Technology (host school per the International Students brochure)', '北京理工大学（承办学院以国际学生招生简章为准）'),
    overview: t(
      'Mechanical Engineering is an English-taught four-year (48-month) undergraduate programme at Beijing Institute of Technology in Beijing, covering mechanical design, manufacturing and mechatronic systems.',
      '机械工程是北京理工大学在北京开设的英文授课本科项目，学制四年（48个月），涵盖机械设计、制造与机电系统。',
    ),
    qualification: t('Bachelor’s degree', '本科（学士学位）'),
    studyMode: 'full-time',
    languagePolicy: t(
      'English-taught. The catalogue lists no minimum test score; consult the official BIT international undergraduate brochure for English and Chinese-learning requirements.',
      '英文授课。目录未列最低考试分数；英语与汉语学习要求请查阅北京理工大学国际本科招生简章。',
    ),
    curriculumHighlights: [
      t('Four-year English-medium engineering curriculum with mechanical design and manufacturing foundations.', '四年制英文工程课程，含机械设计与制造基础。'),
      NO_COURSE_LIST,
    ],
    eligibility: [
      t('Non-Chinese citizen with a valid passport and a high-school diploma or equivalent.', '持有效护照的非中国籍公民，具有高中毕业证书或同等学历。'),
      t('Meets BIT’s English and any CSCA/entrance requirements stated in the official brochure.', '满足北京理工大学招生简章规定的英语及入学考试要求。'),
    ],
    applicationMaterials: [
      t('Passport copy and completed online application.', '护照复印件及在线申请表。'),
      t('High-school certificate and transcripts.', '高中毕业证明及成绩单。'),
      t('Language proficiency evidence, physical examination record and police clearance as listed by BIT.', '按学校要求提交语言证明、体检记录与无犯罪记录证明。'),
    ],
    campus: t('Beijing', '北京'),
  },
}
