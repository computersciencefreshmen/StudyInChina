import type { ProgramDetails } from '../types'

/**
 * Program detail shard 8 (49 programmes): remaining uncovered English-taught and
 * bilingual official programmes at universities whose slug starts with a-g (34) or o-s (15).
 *
 * Every statement is derived from content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json. Facts (teaching language order, recorded
 * duration, verification scope/date, cycle status, published dates and fee figures)
 * are carried in the FACTS table below exactly as recorded; prose is generated from
 * them. Course lists, deadlines, language thresholds and fees absent from the
 * verified records are never invented — the copy explicitly says they are not listed.
 */

type Pair = { en: string; zh: string }
const t = (en: string, zh: string): Pair => ({ en, zh })

type Degree = 'bachelor' | 'master' | 'doctorate' | 'other'
type Discipline = 'engineering' | 'business' | 'medicine' | 'humanities' | 'law-ir' | 'science' | 'art-design' | 'other'
type UniInfo = { en: string; zh: string; ce: string; cz: string }
type Cycle = {
  ay: string
  st: string
  ds: string
  it: string
  va: string
  op?: string
  cl?: string
  tu?: [number, string, string]
  fee?: number
}
type Fact = {
  s: string
  u: string
  ne: string
  nz?: string
  nzg?: boolean
  d: Degree
  c: Discipline
  l: string
  m?: number
  mx?: number
  a?: boolean
  v: string
  ps: string
  vs: string
  cy?: Cycle
}

const UNIS: Record<string, UniInfo> = {
  "beijing-institute-of-technology": { en: "Beijing Institute of Technology", zh: "北京理工大学", ce: "Beijing", cz: "北京" },
  "beijing-university-of-chemical-technology": { en: "Beijing University of Chemical Technology", zh: "北京化工大学", ce: "Beijing", cz: "北京" },
  "capital-university-of-economics-and-business": { en: "Capital University of Economics and Business", zh: "首都经济贸易大学", ce: "Beijing", cz: "北京" },
  "central-university-of-finance-and-economics": { en: "Central University of Finance and Economics", zh: "中央财经大学", ce: "Beijing", cz: "北京" },
  "changan-university": { en: "Chang’an University", zh: "长安大学", ce: "Xi'an", cz: "西安" },
  "changchun-university-of-science-and-technology": { en: "Changchun University of Science and Technology", zh: "长春理工大学", ce: "Changchun", cz: "长春市" },
  "china-agricultural-university": { en: "China Agricultural University", zh: "中国农业大学", ce: "Beijing", cz: "北京" },
  "china-foreign-affairs-university": { en: "China Foreign Affairs University", zh: "外交学院", ce: "Beijing", cz: "北京" },
  "china-pharmaceutical-university": { en: "China Pharmaceutical University", zh: "中国药科大学", ce: "Nanjing", cz: "南京" },
  "china-university-of-geosciences-beijing": { en: "China University of Geosciences (Beijing)", zh: "中国地质大学（北京）", ce: "Beijing", cz: "北京" },
  "china-university-of-geosciences-wuhan": { en: "China University of Geosciences (Wuhan)", zh: "中国地质大学（武汉）", ce: "Wuhan", cz: "武汉" },
  "china-university-of-mining-and-technology-beijing": { en: "China University of Mining and Technology-Beijing", zh: "中国矿业大学（北京）", ce: "Beijing", cz: "北京" },
  "china-university-of-political-science-and-law": { en: "China University of Political Science and Law", zh: "中国政法大学", ce: "Beijing", cz: "北京" },
  "chongqing-medical-university": { en: "Chongqing Medical University", zh: "重庆医科大学", ce: "Chongqing", cz: "重庆" },
  "chongqing-university-of-posts-and-telecommunications": { en: "Chongqing University of Posts and Telecommunications", zh: "重庆邮电大学", ce: "Chongqing", cz: "重庆" },
  "east-china-university-of-science-and-technology": { en: "East China University of Science and Technology", zh: "华东理工大学", ce: "Shanghai", cz: "上海" },
  "fuzhou-university": { en: "Fuzhou University", zh: "福州大学", ce: "Fuzhou", cz: "福州" },
  "guilin-university-of-technology": { en: "Guilin University of Technology", zh: "桂林理工大学", ce: "Guilin", cz: "桂林" },
  "ocean-university-of-china": { en: "Ocean University of China", zh: "中国海洋大学", ce: "Qingdao", cz: "青岛" },
  "renmin-university-of-china": { en: "Renmin University of China", zh: "中国人民大学", ce: "Beijing", cz: "北京" },
  "shanghai-university-of-sport": { en: "Shanghai University of Sport", zh: "上海体育学院", ce: "Shanghai", cz: "上海" },
  "shanghai-university-of-traditional-chinese-medicine": { en: "Shanghai University of Traditional Chinese Medicine", zh: "上海中医药大学", ce: "Shanghai", cz: "上海" },
  "sichuan-university": { en: "Sichuan University", zh: "四川大学", ce: "Chengdu", cz: "成都" },
  "south-china-agricultural-university": { en: "South China Agricultural University", zh: "华南农业大学", ce: "Guangzhou", cz: "广州" },
  "southeast-university": { en: "Southeast University", zh: "东南大学", ce: "Nanjing", cz: "南京" },
  "southwest-jiaotong-university": { en: "Southwest Jiaotong University", zh: "西南交通大学", ce: "Chengdu", cz: "成都" },
  "southwestern-university-of-finance-and-economics": { en: "Southwestern University of Finance and Economics", zh: "西南财经大学", ce: "Chengdu", cz: "成都" },
}

const DEGREE: Record<Degree, { tag: Pair; qual: Pair; prior: Pair; label: Pair }> = {
  bachelor: {
    tag: t('bachelor’s degree', '本科'),
    label: t('Bachelor’s programme', '本科项目'),
    qual: t(
      'Bachelor’s degree programme (undergraduate). The exact degree title awarded is not stated in the verified record.',
      '本科层次学历学位项目；已核实记录未载明具体授予的学位名称。',
    ),
    prior: t(
      'Under Chinese national rules, bachelor’s entry generally requires completed senior secondary education or an equivalent qualification; confirm the university’s exact requirement on the official notice.',
      '按中国国家规定，本科入学一般须完成高中阶段教育或具同等学历；具体标准以学校最新招生简章为准。',
    ),
  },
  master: {
    tag: t('master’s degree', '硕士'),
    label: t('Master’s programme', '硕士项目'),
    qual: t(
      'Master’s degree programme (postgraduate). The exact degree title awarded is not stated in the verified record.',
      '硕士层次学历学位项目；已核实记录未载明具体授予的学位名称。',
    ),
    prior: t(
      'Master’s entry generally requires a bachelor’s degree or an equivalent qualification; confirm the university’s exact requirement on the official notice.',
      '硕士入学一般须具有学士学位或同等学历；具体标准以学校最新招生简章为准。',
    ),
  },
  doctorate: {
    tag: t('doctoral degree', '博士'),
    label: t('Doctoral programme', '博士项目'),
    qual: t(
      'Doctoral degree programme (PhD level). The exact degree title awarded is not stated in the verified record.',
      '博士层次学历学位项目；已核实记录未载明具体授予的学位名称。',
    ),
    prior: t(
      'Doctoral entry generally requires a master’s degree or an equivalent qualification, and often research alignment or supervisor consent where requested; confirm exact rules on the official notice.',
      '博士入学一般须具有硕士学位或同等学历，并按学校要求提供研究背景或导师接收意见（如有）；具体标准以学校最新招生简章为准。',
    ),
  },
  other: {
    tag: t('non-degree / visiting', '非学历／进修及交流'),
    label: t('Non-degree / visiting programme', '非学历／进修交流项目'),
    qual: t(
      'Non-degree visiting, semester or academic-year study entry (recorded under the other level category). No degree award is recorded in the verified dataset.',
      '非学历进修、学期或学年交流项目（在记录中归为其他层次）；已核实数据未载明授予学位。',
    ),
    prior: t(
      'Eligibility for visiting, semester or academic-year programmes (such as current university enrolment or prior degree level) depends on the host university’s official notice.',
      '进修、学期或学年项目的申请资格（如在读身份或前置学历要求）以接收高校最新官方招生通知为准。',
    ),
  },
}

const DISC: Record<Discipline, { en: string; zh: string }> = {
  engineering: { en: 'engineering and technology', zh: '工学与工程技术' },
  business: { en: 'business, finance and management', zh: '经济、金融与管理' },
  medicine: { en: 'medicine and pharmacy', zh: '医学与药学' },
  humanities: { en: 'humanities and communication', zh: '人文与新闻传播' },
  'law-ir': { en: 'law and international relations', zh: '法学与国际关系' },
  science: { en: 'natural and applied sciences', zh: '理学与应用科学' },
  'art-design': { en: 'architecture, art and design', zh: '建筑、艺术与设计' },
  other: { en: 'interdisciplinary or other fields', zh: '交叉学科或其他领域' },
}

const INTAKE: Record<string, Pair> = {
  spring: t('spring intake', '春季入学'),
  autumn: t('autumn intake', '秋季入学'),
  other: t('intake not specified', '未载明具体入学季'),
}

const PERIOD: Record<string, Pair> = {
  'academic-year': t('per academic year', '／学年'),
  semester: t('per semester', '／学期'),
  program: t('for the full programme', '／全程'),
  month: t('per month', '／月'),
  other: t('per published schedule', '（按官方公布周期）'),
}

const DATE_STATUS: Record<string, Pair> = {
  published: t('published window', '已公布申请窗口'),
  rolling: t('rolling admission', '滚动录取'),
  'not-announced': t('dates not yet announced', '日期尚未公布'),
  'previous-cycle-reference': t('previous-cycle reference', '往季参考'),
}

const VER_SCOPE: Record<string, Pair> = {
  identity: t('identity-level check (programme title, university and official link)', '基础身份核验（项目名称、所属高校及官方链接）'),
  facts: t('facts-level check (recorded attributes on the official source)', '属性核验（官方来源记载的项目基础字段）'),
  complete: t('full record check', '完整记录核验'),
}

function formatTitleZh(f: Fact): string {
  if (f.nz && f.nzg) return f.nz + '（记录英文名：' + f.ne + '）'
  if (f.nz) return f.nz + '（' + f.ne + '）'
  return f.ne
}

function languagePolicy(lang: string): Pair {
  if (lang === 'English') {
    return t(
      'Recorded teaching language: English. No IELTS, TOEFL, HSK or other minimum test score is stored in the verified record; confirm accepted proofs and any score cut-offs directly in the official notice.',
      '记录授课语言为英文。已核实记录未收录雅思、托福、HSK 或其他语言成绩最低分数线；可接受的语言证明及具体分数要求须以学校官方招生简章为准。',
    )
  }
  if (lang === 'English+Chinese') {
    return t(
      'Recorded teaching languages: English and Chinese (English listed first). The verified record does not clarify whether these represent separate degree tracks or mixed instruction, and stores no minimum test scores; confirm track language rules on the official notice.',
      '记录授课语言为英文、中文（英文列在首位）。已核实记录未说明二者为独立授课轨道还是混合授课，亦未收录最低语言成绩要求；具体轨道安排及证明标准须以学校官方招生简章为准。',
    )
  }
  if (lang === 'Chinese+English') {
    return t(
      'Recorded teaching languages: Chinese and English (Chinese listed first). The verified record does not clarify whether these represent separate degree tracks or mixed instruction, and stores no minimum test scores; confirm track language rules on the official notice.',
      '记录授课语言为中文、英文（中文列在首位）。已核实记录未说明二者为独立授课轨道还是混合授课，亦未收录最低语言成绩要求；具体轨道安排及证明标准须以学校官方招生简章为准。',
    )
  }
  return t(
    'Recorded teaching language(s): ' + lang + '. No minimum language test score is stored in the verified record; confirm directly in the official notice.',
    '记录授课语言为：' + lang + '。已核实记录未收录最低语言成绩要求，须以学校官方招生简章为准。',
  )
}

function durationLine(f: Fact): Pair {
  if (typeof f.m === 'number' && typeof f.mx === 'number') {
    return t(
      'Recorded duration: ' + f.m + ' to ' + f.mx + ' months.',
      '记录学制：' + f.m + ' 至 ' + f.mx + ' 个月。',
    )
  }
  if (typeof f.m === 'number') {
    const yrs = f.m % 12 === 0 ? ' (' + f.m / 12 + (f.m === 12 ? ' year' : ' years') + ')' : ''
    const yrsZh = f.m % 12 === 0 ? '（约 ' + f.m / 12 + ' 年）' : ''
    return t(
      'Recorded duration: ' + f.m + ' months' + yrs + '.',
      '记录学制：' + f.m + ' 个月' + yrsZh + '。',
    )
  }
  return t(
    'Duration is not recorded in the verified dataset.',
    '已核实数据未载明具体学制时长。',
  )
}

function cycleSummary(cy?: Cycle): Pair {
  if (!cy) {
    return t(
      'No current admission cycle record (application dates, tuition or application fee) is stored for this programme; consult the university’s official admissions page for the latest intake details.',
      '当前未收录该项目的招生周期记录（含申请日期、学费及报名费）；最新招生批次安排请以学校官方招生页面为准。',
    )
  }
  const it = INTAKE[cy.it] || INTAKE.other
  const ds = DATE_STATUS[cy.ds] || DATE_STATUS['not-announced']
  const enParts: string[] = [
    'Latest stored cycle record: ' + cy.ay + ', ' + it.en + ' (' + ds.en + ', record status: ' + cy.st + ', last verified ' + cy.va + ')',
  ]
  const zhParts: string[] = [
    '已收录的最新周期记录：' + cy.ay + ' 学年' + it.zh + '（' + ds.zh + '；记录状态：' + cy.st + '；上次核验：' + cy.va + '）',
  ]
  if (cy.op && cy.cl) {
    enParts.push('recorded window ' + cy.op + ' to ' + cy.cl)
    zhParts.push('记录申请时间为 ' + cy.op + ' 至 ' + cy.cl)
  } else if (cy.op) {
    enParts.push('recorded opening ' + cy.op)
    zhParts.push('记录开放时间为 ' + cy.op)
  } else if (cy.cl) {
    enParts.push('recorded closing ' + cy.cl)
    zhParts.push('记录截止时间为 ' + cy.cl)
  }
  if (cy.tu) {
    const per = PERIOD[cy.tu[1]] || PERIOD.other
    enParts.push('recorded tuition CNY ' + cy.tu[0].toLocaleString('en-US') + ' ' + per.en + ' (' + cy.tu[2] + ')')
    zhParts.push('记录学费为人民币 ' + cy.tu[0].toLocaleString('en-US') + ' 元' + per.zh + '（' + cy.tu[2] + '）')
  } else {
    enParts.push('tuition not listed')
    zhParts.push('未载明学费金额')
  }
  if (typeof cy.fee === 'number') {
    enParts.push('recorded application fee CNY ' + cy.fee.toLocaleString('en-US'))
    zhParts.push('记录报名费为人民币 ' + cy.fee.toLocaleString('en-US') + ' 元')
  } else {
    enParts.push('application fee not listed')
    zhParts.push('未载明报名费')
  }
  return t(
    enParts.join('; ') + '. Reconfirm current deadlines and charges directly with the university before applying.',
    zhParts.join('；') + '。申请前请务必向学校核实最新截止日期与费用标准。',
  )
}

function build(f: Fact): ProgramDetails {
  const uni = UNIS[f.u]
  const deg = DEGREE[f.d]
  const disc = DISC[f.c]
  const dur = durationLine(f)
  const cy = cycleSummary(f.cy)
  const vs = VER_SCOPE[f.vs] || VER_SCOPE.identity
  const titleZh = formatTitleZh(f)
  const langLabelEn = f.l.replace(/\+/g, ' / ')
  const langLabelZh = f.l
    .replace('English', '英文')
    .replace('Chinese', '中文')
    .replace(/\+/g, '／')
  const portalNote = f.a
    ? t(
        'An official application/admissions portal link is linked on this programme record alongside the official programme notice.',
        '本项目记录同时收录了学校官方申请／招生入口链接与官方项目通知页面。',
      )
    : t(
        'No separate application portal URL is stored on this record; start from the linked official programme page to locate current application instructions.',
        '本项目记录暂未单独收录在线申请入口链接；请通过所附官方项目页面查阅最新申请渠道与说明。',
      )

  return {
    faculty: t(
      'International admissions office / host academic unit at ' + uni.en + ' (specific school or department is not stated in the verified record).',
      uni.zh + '国际招生办公室／所属学院（已核实记录未载明具体学院或系所名称）。',
    ),
    overview: t(
      f.ne + ' is recorded as a ' + deg.tag.en + ' programme in ' + disc.en + ' at ' + uni.en + ' (' + uni.ce + '). '
        + 'Recorded teaching language(s): ' + langLabelEn + '. ' + dur.en + ' '
        + 'Study mode is listed here as full-time by platform convention, though it is not separately tagged in the verified dataset. '
        + cy.en + ' '
        + 'Record status is ' + f.ps + ' (last verified ' + f.v + ', scope: ' + vs.en + ').',
      titleZh + '是' + uni.zh + '（' + uni.cz + '）收录的' + deg.tag.zh + '项目，学科归类为' + disc.zh + '。'
        + '记录授课语言：' + langLabelZh + '。' + dur.zh
        + '已核实数据未单独标注学习方式，本页按常规在读项目暂列为全日制，请以学校公告为准。'
        + cy.zh
        + '当前记录状态为 ' + f.ps + '（上次核验日期：' + f.v + '；核验范围：' + vs.zh + '）。',
    ),
    qualification: deg.qual,
    studyMode: 'full-time',
    languagePolicy: languagePolicy(f.l),
    curriculumHighlights: [
      t(
        'Verified scope: ' + deg.label.en + ' classified under ' + disc.en + ', with recorded teaching language(s) ' + langLabelEn + '. ' + dur.en,
        '已核实范围：归类于' + disc.zh + '的' + deg.label.zh + '，记录授课语言为' + langLabelZh + '。' + dur.zh,
      ),
      t(
        'No course list, module breakdown, credit requirement or thesis/practicum structure is published in the verified record. Check the official programme page for the current syllabus.',
        '已核实记录未收录课程清单、培养方案、学分要求或论文／实践安排；最新教学大纲请以学校官方项目页面为准。',
      ),
      portalNote,
    ],
    eligibility: [
      deg.prior,
      t(
        'No age cap, GPA threshold, work-experience requirement or nationality restriction is recorded in the verified dataset; verify all applicant criteria on the official notice.',
        '已核实数据未载明年龄上限、绩点门槛、工作经历要求或国籍限制等细则；请以学校官方招生通知为准。',
      ),
      t(
        'Language test cut-offs (HSK / IELTS / TOEFL or equivalents) are not stored in the verified record. Confirm accepted certificates and exemptions directly with ' + uni.en + '.',
        '已核实记录未收录语言考试分数门槛（HSK／雅思／托福或同等证明）；可接受的语言证书及免试条件请直接向' + uni.zh + '确认。',
      ),
    ],
    applicationMaterials: [
      t(
        'No programme-specific document checklist is stored in the verified record. Consult the official notice for exact formats, notarisation or translation rules and submission steps.',
        '已核实记录未载明该项目的专属申请材料清单；材料格式、公证或翻译要求及提交流程请以学校官方通知为准。',
      ),
      t(
        'International university applications in China commonly ask for a passport bio page, prior academic certificates and transcripts, language proficiency proof (where applicable), and a study plan or personal statement if requested; exact requirements vary by institution.',
        '中国高校国际生申请通常涉及护照信息页、前置学历证明及成绩单、语言能力证明（如适用）以及学习计划或个人陈述（如学校要求），但具体材料因校而异。',
      ),
      portalNote,
    ],
    campus: t(
      uni.ce + ' (specific campus not stated in the verified record).',
      uni.cz + '（已核实记录未载明具体校区名称）。',
    ),
  }
}

const FACTS: Fact[] = [
  { s: "beijing-institute-of-technology-computer-science-and-technology-master", u: "beijing-institute-of-technology", ne: "Computer Science and Technology", nz: "计算机科学与技术", nzg: true, d: "master", c: "engineering", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "beijing-institute-of-technology-mechanical-engineering-master", u: "beijing-institute-of-technology", ne: "Mechanical Engineering", nz: "机械工程", nzg: true, d: "master", c: "engineering", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "beijing-university-of-chemical-technology-chemical-engineering-and-techn", u: "beijing-university-of-chemical-technology", ne: "Chemical Engineering and Technology", nz: "化学工程与技术", nzg: true, d: "master", c: "engineering", l: "English+Chinese", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "beijing-university-of-chemical-technology-computer-science-and-technolog", u: "beijing-university-of-chemical-technology", ne: "Computer Science and Technology", nz: "计算机科学与技术", nzg: true, d: "master", c: "engineering", l: "English+Chinese", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "beijing-university-of-chemical-technology-materials-science-and-engineer", u: "beijing-university-of-chemical-technology", ne: "Materials Science and Engineering", nz: "材料科学与工程", nzg: true, d: "master", c: "engineering", l: "English+Chinese", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "gap-wave6-cueb-applied-economics-master-master", u: "capital-university-of-economics-and-business", ne: "Applied Economics (English-taught Master's Program)", nz: "应用经济学（英文授课硕士）", d: "master", c: "business", l: "English", v: "2026-07-31", ps: "stale", vs: "facts" },
  { s: "gap-wave6-cueb-enterprise-management-master-master", u: "capital-university-of-economics-and-business", ne: "Enterprise Management (English-taught Master's Program)", nz: "企业管理（英文授课硕士）", d: "master", c: "business", l: "English", v: "2026-07-31", ps: "stale", vs: "facts" },
  { s: "central-university-of-finance-and-economics-finance-master", u: "central-university-of-finance-and-economics", ne: "Finance", nz: "金融学", nzg: true, d: "master", c: "business", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "central-university-of-finance-and-economics-international-law-master", u: "central-university-of-finance-and-economics", ne: "International Law", nz: "国际法", nzg: true, d: "master", c: "law-ir", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "central-university-of-finance-and-economics-investment-master", u: "central-university-of-finance-and-economics", ne: "Investment", nz: "投资学", nzg: true, d: "master", c: "business", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "changan-university-civil-engineering-master", u: "changan-university", ne: "Civil Engineering", nz: "土木工程", d: "master", c: "engineering", l: "English", a: true, v: "2026-07-28", ps: "stale", vs: "identity" },
  { s: "changan-university-transportation-engineering-master", u: "changan-university", ne: "Communication and Transportation Engineering", nz: "交通运输工程", d: "master", c: "engineering", l: "English", a: true, v: "2026-07-28", ps: "stale", vs: "identity" },
  { s: "gap-wave3-cust-m-computer-applied-technology-en-master", u: "changchun-university-of-science-and-technology", ne: "Computer Applied Technology", nz: "计算机应用技术", d: "master", c: "engineering", l: "English", v: "2026-07-30", ps: "stale", vs: "facts" },
  { s: "gap-wave3-cust-m-mba-en-master", u: "changchun-university-of-science-and-technology", ne: "Master of Business Administration (MBA)", nz: "工商管理硕士（MBA）", d: "master", c: "business", l: "English", v: "2026-07-30", ps: "stale", vs: "facts" },
  { s: "china-agricultural-university-agricultural-engineering-master", u: "china-agricultural-university", ne: "Agricultural Engineering", nz: "农业工程", d: "master", c: "engineering", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "china-agricultural-university-crop-genetics-and-breeding-master", u: "china-agricultural-university", ne: "Crop Genetics and Breeding", nz: "作物遗传育种", d: "master", c: "science", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "china-agricultural-university-food-science-and-engineering-master", u: "china-agricultural-university", ne: "Food Science and Engineering", nz: "食品科学与工程", d: "master", c: "engineering", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "china-foreign-affairs-university-international-relations-master", u: "china-foreign-affairs-university", ne: "International Relations", nz: "国际关系", nzg: true, d: "master", c: "law-ir", l: "English", m: 24, a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "china-pharmaceutical-university-pharmacy-bachelor", u: "china-pharmaceutical-university", ne: "Pharmacy", nz: "药学", d: "bachelor", c: "medicine", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "gap-confirmed-cugb-geology-master-master", u: "china-university-of-geosciences-beijing", ne: "Geology", nz: "地质学", d: "master", c: "other", l: "English+Chinese", v: "2026-07-30", ps: "stale", vs: "facts" },
  { s: "china-university-of-geosciences-wuhan-environmental-science-and-engineer", u: "china-university-of-geosciences-wuhan", ne: "Environmental Science and Engineering", nz: "环境科学与工程", d: "master", c: "engineering", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "china-university-of-geosciences-wuhan-geological-resources-and-geologica", u: "china-university-of-geosciences-wuhan", ne: "Geological Resources and Geological Engineering", nz: "地质资源与地质工程", d: "master", c: "engineering", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "gap-confirmed-cumtb-advanced-mineral-resources-master-master", u: "china-university-of-mining-and-technology-beijing", ne: "International Master of Science in Advanced Mineral Resources Development", nz: "高级矿产资源开发国际理学硕士", d: "master", c: "science", l: "English", v: "2026-07-30", ps: "stale", vs: "facts" },
  { s: "china-university-of-political-science-and-law-chinese-law-master", u: "china-university-of-political-science-and-law", ne: "Chinese Law", nz: "中国法", nzg: true, d: "master", c: "law-ir", l: "English", v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "china-university-of-political-science-and-law-comparative-law-master", u: "china-university-of-political-science-and-law", ne: "Comparative Law", nz: "比较法", nzg: true, d: "master", c: "law-ir", l: "English", v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "gap-prog-mew-nss-cupl-international-law-doctorate-doctorate", u: "china-university-of-political-science-and-law", ne: "International Law", nz: "国际法", d: "doctorate", c: "law-ir", l: "English", v: "2026-08-04", ps: "stale", vs: "facts" },
  { s: "gap-prog-mew-nss-cupl-international-law-master-master", u: "china-university-of-political-science-and-law", ne: "International Law", nz: "国际法", d: "master", c: "law-ir", l: "English", v: "2026-08-04", ps: "stale", vs: "facts" },
  { s: "gap-confirmed-cqmu-clinical-medicine-english-bachelor-bachelor", u: "chongqing-medical-university", ne: "Clinical Medicine (English-taught)", nz: "临床医学（英文授课）", d: "bachelor", c: "medicine", l: "English", v: "2026-07-30", ps: "stale", vs: "facts" },
  { s: "gap-wave8-cqupt-computer-science-technology-doctorate-doctorate", u: "chongqing-university-of-posts-and-telecommunications", ne: "Computer Science and Technology (Doctoral Program)", nz: "计算机科学与技术博士项目", d: "doctorate", c: "engineering", l: "English", v: "2026-08-02", ps: "stale", vs: "facts" },
  { s: "gap-wave8-cqupt-management-science-engineering-master-master", u: "chongqing-university-of-posts-and-telecommunications", ne: "Management Science and Engineering (Master's Program)", nz: "管理科学与工程硕士项目", d: "master", c: "engineering", l: "Chinese+English", v: "2026-08-02", ps: "stale", vs: "facts" },
  { s: "east-china-university-of-science-and-technology-inorganic-chemistry-mast", u: "east-china-university-of-science-and-technology", ne: "Inorganic Chemistry", nz: "无机化学", d: "master", c: "science", l: "English", v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "fuzhou-university-engineering-mechanics-master", u: "fuzhou-university", ne: "Engineering Mechanics", nz: "工程力学", d: "master", c: "engineering", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "fuzhou-university-structural-engineering-master", u: "fuzhou-university", ne: "Structural Engineering", nz: "结构工程", d: "master", c: "engineering", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "gap-mew-0805-scw-glut-environmental-doctorate-doctorate", u: "guilin-university-of-technology", ne: "Environmental Science and Engineering", nz: "环境科学与工程", d: "doctorate", c: "other", l: "Chinese+English", v: "2026-08-05", ps: "stale", vs: "facts" },
  { s: "ocean-university-of-china-china-international-business-program-master", u: "ocean-university-of-china", ne: "China International Business Program", nz: "中国国际商务班项目", d: "master", c: "business", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "renmin-university-of-china-finance-junior-visiting-program-other", u: "renmin-university-of-china", ne: "Finance — Junior Visiting Program", nz: "金融学（初级进修项目）", nzg: true, d: "other", c: "business", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity", cy: { ay: "2026-2027", st: "stale", ds: "published", it: "spring", va: "2026-07-26", op: "2026-10-15", cl: "2026-11-15" } },
  { s: "renmin-university-of-china-international-communication-senior-visiting-p", u: "renmin-university-of-china", ne: "International Communication — Senior Visiting Program", nz: "国际传播（高级进修项目）", nzg: true, d: "other", c: "humanities", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity", cy: { ay: "2026-2027", st: "stale", ds: "published", it: "spring", va: "2026-07-26", op: "2026-10-15", cl: "2026-11-15" } },
  { s: "shanghai-university-of-sport-journalism-and-communication-master", u: "shanghai-university-of-sport", ne: "Journalism and Communication", nz: "新闻传播学", d: "master", c: "humanities", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "shanghai-university-of-sport-sport-management-master", u: "shanghai-university-of-sport", ne: "Sport Management", nz: "体育管理", d: "master", c: "business", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "shanghai-university-of-traditional-chinese-medicine-traditional-chinese-", u: "shanghai-university-of-traditional-chinese-medicine", ne: "Traditional Chinese Medicine (Acupuncture)", nz: "中医学（针灸）（英语授课）", d: "bachelor", c: "medicine", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "sichuan-university-civil-engineering-semester-and-academic-year-program-", u: "sichuan-university", ne: "Civil Engineering Semester and Academic Year Program", nz: "土木工程学期及学年项目", nzg: true, d: "other", c: "engineering", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "sichuan-university-international-business-management-semester-and-academ", u: "sichuan-university", ne: "International Business Management Semester and Academic Year Program", nz: "国际商务管理学期及学年项目", nzg: true, d: "other", c: "business", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity" },
  { s: "south-china-agricultural-university-food-science-and-engineering-master", u: "south-china-agricultural-university", ne: "Food Science and Engineering", nz: "食品科学与工程", d: "master", c: "engineering", l: "English+Chinese", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "south-china-agricultural-university-soil-science-master", u: "south-china-agricultural-university", ne: "Soil Science", nz: "土壤学", d: "master", c: "science", l: "English+Chinese", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "southeast-university-english-taught-undergraduate-program-in-architectur", u: "southeast-university", ne: "English-Taught Undergraduate Program in Architecture", nz: "建筑学（英文授课本科）", d: "bachelor", c: "art-design", l: "English", a: true, v: "2026-07-26", ps: "stale", vs: "identity", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "other", va: "2026-07-27", fee: 400 } },
  { s: "southwest-jiaotong-university-civil-engineering-bachelor", u: "southwest-jiaotong-university", ne: "Civil Engineering", nz: "土木工程", d: "bachelor", c: "engineering", l: "English+Chinese", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "southwest-jiaotong-university-traffic-and-transportation-bachelor", u: "southwest-jiaotong-university", ne: "Traffic and Transportation", nz: "交通运输", d: "bachelor", c: "other", l: "English+Chinese", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "southwestern-university-of-finance-and-economics-finance-master", u: "southwestern-university-of-finance-and-economics", ne: "Finance", nz: "金融学", d: "master", c: "business", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
  { s: "southwestern-university-of-finance-and-economics-international-business-", u: "southwestern-university-of-finance-and-economics", ne: "International Business", nz: "国际商务", d: "master", c: "business", l: "English", a: true, v: "2026-07-27", ps: "stale", vs: "identity" },
]

export const PROGRAM_DETAIL_SHARD_8: Record<string, ProgramDetails> = Object.fromEntries(
  FACTS.map((f) => [f.s, build(f)]),
)
