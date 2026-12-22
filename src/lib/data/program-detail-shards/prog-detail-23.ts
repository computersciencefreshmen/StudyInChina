import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 23 (85 programmes): all remaining uncovered official
 * programmes at universities whose slug starts with g-l, sorted ascending by
 * programme slug.
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines,
 * teaching languages and fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Lang = 'C' | 'E' | 'EC' | 'CM' | 'TBC' | 'U'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: Lang; m?: number; mx?: number; a?: boolean; v: string; ps: string; va: string; lr?: [string, string][]; cy?: Cycle }

const DEGREE: Record<Degree, { tag: LocalizedText; qual: LocalizedText; prior: LocalizedText | null }> = {
  bachelor: { tag: t('bachelor degree', '本科'), qual: t('Bachelor degree programme (undergraduate). The exact degree title awarded is not stated in the verified record.', '本科层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Bachelor entry under Chinese national rules generally requires completed senior secondary education or an equivalent qualification; the university’s notice sets the exact standard.', '按中国国家规定，本科入学一般须完成高中阶段教育或具同等学历；具体标准以学校招生简章为准。') },
  master: { tag: t('master degree', '硕士'), qual: t('Master degree programme (postgraduate). The exact degree title awarded is not stated in the verified record.', '硕士层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Master entry generally requires a bachelor degree or an equivalent qualification; the university’s notice sets the exact standard.', '硕士入学一般须具有学士学位或同等学历；具体标准以学校招生简章为准。') },
  doctorate: { tag: t('doctoral', '博士'), qual: t('Doctoral degree programme. The exact degree title awarded is not stated in the verified record.', '博士层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Doctoral entry generally requires a master degree or an equivalent qualification; the university’s notice sets the exact standard.', '博士入学一般须具有硕士学位或同等学历；具体标准以学校招生简章为准。') },
  language: { tag: t('non-degree language', '非学历语言'), qual: t('Non-degree language study; no degree is awarded according to the catalogue category.', '非学历语言学习项目；按目录类别不授予学位。'), prior: null },
  foundation: { tag: t('non-degree foundation', '非学历预科'), qual: t('Non-degree foundation / pre-university study; no degree is awarded according to the catalogue category.', '非学历预科/基础阶段项目；按目录类别不授予学位。'), prior: null },
  other: { tag: t('non-degree', '非学历'), qual: t('Non-degree study; the verified record does not state a qualification awarded.', '非学历项目；已核实记录未载明授予何种证书。'), prior: null },
}

const DISC: Record<string, LocalizedText> = { engineering: t('engineering', '工学'), business: t('business and economics', '商科与经济管理'), medicine: t('medicine and health', '医学与健康'), 'chinese-education': t('Chinese language and education', '汉语与教育'), humanities: t('humanities', '人文学科'), 'law-ir': t('law and international relations', '法学与国际关系'), science: t('natural science', '理学'), 'art-design': t('art and design', '艺术与设计'), other: t('general / interdisciplinary studies', '综合/跨学科') }
const VERIFY: Record<string, LocalizedText> = {
  complete: t('The programme record is fully verified against the official source; course-level syllabi are still not reproduced.', '本项目记录已对照官方来源完整核实；但仍未逐门列出课程大纲。'),
  facts: t('Core facts on record (teaching language, duration where shown, official links) were checked against official sources; module-level course content was not.', '记录中的核心事实（授课语言、已列明的学制、官方链接）已对照官方来源核对；具体课程内容未核对。'),
  identity: t('Only the programme identity (name, university and official link) is verified so far; treat everything else as unconfirmed until you check the official page.', '目前仅核实了项目身份信息（名称、院校和官方链接）；其他信息请以官方页面为准，视为尚未确认。'),
  none: t('Verification scope is not recorded; check the official page for every detail.', '未记录核实范围；所有细节请以官方页面为准。'),
}
const LR_TEXT: Record<string, LocalizedText> = {
  'HSK::Applicants for Year 1 need no HSK certificate at application but must have Chinese proficiency equivalent to HSK Level 3. CSCA mathematics is required; liberal-arts Chinese is required unless the official HSK4 180-point exemption applies. Entry to Year 2 requires HSK4 with 180 points or above. The current notice does not confirm Year 3 entry for the general Chinese B.A. route.': t('Applicants for Year 1 need no HSK certificate at application but must have Chinese proficiency equivalent to HSK Level 3; CSCA mathematics is required and liberal-arts Chinese is required unless the official HSK4 180-point exemption applies; entry to Year 2 requires HSK4 with 180 points or above (the current notice does not confirm Year 3 entry for the general Chinese B.A. route)', '申请一年级无需提交HSK证书，但须具备相当于HSK三级水平的汉语能力；须参加CSCA数学考试，文科中文须按规定参加或符合官方HSK四级180分免考条件；升入二年级须达到HSK四级180分及以上（现行简章未确认汉语言本科普通方向三年级插班）'),
  'HSK::Level 3 or above': t('HSK Level 3 or above', 'HSK三级及以上'),
  'HSK::Level 3, 180': t('HSK Level 3, score 180', 'HSK三级180分'),
  'HSK::Level 3, score 180': t('HSK Level 3, score 180', 'HSK三级180分'),
  'HSK::Level 3, 180 for International Chinese Language Education; an HSK score is required for Taiji Culture': t('HSK Level 3 (180) for International Chinese Language Education; an HSK score is required for Taiji Culture', '国际中文教育方向须达HSK三级180分；太极文化方向须提供HSK成绩'),
  'HSK::Level 4, 180': t('HSK Level 4, score 180', 'HSK四级180分'),
  'HSK::Level 4 or higher; some Chinese-taught disciplines may require Level 5': t('HSK Level 4 or higher; some Chinese-taught disciplines may require Level 5', 'HSK四级及以上；部分中文授课专业可能要求HSK五级'),
  'HSK::Level 5, 180': t('HSK Level 5, score 180', 'HSK五级180分'),
  'HSK::Level 5, score 180': t('HSK Level 5, score 180', 'HSK五级180分'),
  'other::An HSKK result and a recommendation from an eligible recommending institution are required by the scholarship route.': t('An HSKK result and a recommendation from an eligible recommending institution are required by the scholarship route', '奖学金途径须提供HSKK成绩及符合资格推荐机构的推荐意见'),
  'other::Applicant must be a non-Chinese citizen in good physical and mental health.': t('Non-Chinese citizen in good physical and mental health', '须为身心健康的非中国籍公民'),
  'other::HSKK required': t('HSKK required', '须提供HSKK成绩'),
  'other::HSKK required for International Chinese Language Education; preferred for Taiji Culture': t('HSKK required for International Chinese Language Education; preferred for Taiji Culture', '国际中文教育方向须提供HSKK成绩；太极文化方向优先考虑提供HSKK成绩'),
  'other::No minimum HSK score is published for the 36-week Chinese-taught route.': t('No minimum HSK score is published for the 36-week Chinese-taught route', '36周中文授课项目未公布最低HSK分数要求'),
  'other::No minimum HSK score is published; classes cover elementary (including beginner), intermediate and advanced levels.': t('No minimum HSK score is published; classes cover elementary (including beginner), intermediate and advanced levels', '未公布最低HSK分数要求；开设初级（含零起点）、中级和高级班'),
  'other::Non-Chinese citizen in good physical and mental health, holding a high-school diploma or equivalent and normally age 18–28; applicants under 18 must provide the required guardian documentation.': t('Non-Chinese citizen in good physical and mental health, holding a high-school diploma or equivalent and normally age 18–28 (guardian documentation required if under 18)', '身心健康的非中国籍公民，须具高中毕业或同等学历，通常18—28周岁（未满18周岁须提供规定监护人证明材料）'),
  'other::Non-Chinese citizen in good physical and mental health; normally age 18 or above, with a notarized guardianship certificate required for a student under 18 by September 2026.': t('Non-Chinese citizen in good physical and mental health, normally age 18 or above (notarized guardianship certificate required if under 18 by September 2026)', '身心健康的非中国籍公民，通常年满18周岁（2026年9月前未满18周岁者须提供经公证的监护人保证书）'),
  'other::The 2026 self-funded semester route states no Chinese-language prerequisite; applicants must be 18–35 and eligible for a Chinese study visa.': t('The 2026 self-funded semester route states no Chinese-language prerequisite; applicants must be 18–35 and eligible for a Chinese study visa', '2026年自费一学期项目未设汉语前置门槛；申请者须年满18—35周岁并符合办理中国学习签证条件'),
  'other::The official short-term guide does not publish a minimum HSK score.': t('The official short-term guide does not publish a minimum HSK score', '官方短期项目简章未公布最低HSK分数要求'),
  'other::The university telephone interview is required.': t('University telephone interview required', '须参加学校电话面试'),
}
const LANG_META: Record<Lang, { label: LocalizedText; policy: LocalizedText; key: LocalizedText }> = {
  E: { label: t('English', '英文'), policy: t('Catalogue teaching language: English.', '目录标注授课语言：英文。'), key: t('English-proficiency', '英语水平') },
  C: { label: t('Chinese', '中文'), policy: t('Catalogue teaching language: Chinese.', '目录标注授课语言：中文。'), key: t('HSK', 'HSK') },
  EC: { label: t('English and Chinese', '英文和中文'), policy: t('Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.', '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。'), key: t('language-test', '语言考试') },
  CM: { label: t('Chinese and Mongolian', '中文和蒙古文'), policy: t('Catalogue teaching languages: Chinese and Mongolian; the record does not say which courses use which language.', '目录标注授课语言：中文和蒙古文；记录未说明哪些课程使用哪种语言。'), key: t('language-test', '语言考试') },
  TBC: { label: t('to be confirmed', '待确认'), policy: t('Catalogue teaching language is marked as to be confirmed; verify the medium of instruction on the official page.', '目录标注授课语言为待确认；请以官方页面为准。'), key: t('language-test', '语言考试') },
  U: { label: t('not specified in the catalogue record', '未载明'), policy: t('Catalogue teaching language: not specified in the verified record.', '目录授课语言：已核实记录未载明。'), key: t('language-test', '语言考试') },
}
const INTAKE: Record<string, LocalizedText> = { autumn: t('autumn', '秋季'), spring: t('spring', '春季'), other: t('other-intake', '其他') }
const PERIOD: Record<string, LocalizedText> = { program: t('for the whole programme', '全项目合计'), semester: t('per semester', '每学期'), 'academic-year': t('per academic year', '每学年'), month: t('per month', '每月'), other: t('(billing period not stated)', '（计费周期未载明）') }
const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const durNoun = (m: number, mx?: number): LocalizedText => {
  if (mx && mx > m) return m % 12 === 0 && mx % 12 === 0 ? t(m + '-' + mx + ' months (' + m / 12 + '-' + mx / 12 + ' years)', m + '—' + mx + '个月（' + m / 12 + '—' + mx / 12 + '年）') : t(m + '-' + mx + ' months', m + '—' + mx + '个月')
  return m % 12 === 0 ? t(m + ' months (' + m / 12 + (m === 12 ? ' year)' : ' years)'), m + '个月（' + m / 12 + '年）') : t(m + ' months', m + '个月')
}
function cycleText(c?: Cycle): LocalizedText {
  if (!c) return t('No admission-cycle row exists for this programme in the verified record yet, so no application window, tuition or application fee is shown here.', '已核实记录中尚无本项目的招生批次数据，因此本页不显示申请时间、学费或申请费。')
  const it = INTAKE[c.it] ?? INTAKE.other
  let en = c.ds === 'published' ? (c.op && c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official window from ' + c.op + ' to ' + c.cl + '.' : c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official application deadline of ' + c.cl + '.' : 'The ' + c.ay + ' ' + it.en + ' cycle records a published official intake.') : c.ds === 'previous-cycle-reference' ? 'Only a previous-cycle (' + c.ay + ') reference is on record; treat it as historical rather than dates for the next intake.' : c.ds === 'rolling' ? 'The ' + c.ay + ' ' + it.en + ' cycle is recorded as rolling admission.' : 'The ' + c.ay + ' ' + it.en + ' cycle in the record has no published application dates yet.'
  let zh = c.ds === 'published' ? (c.op && c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录了官方申请窗口：' + c.op + '至' + c.cl + '。' : c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录的官方申请截止日期为' + c.cl + '。' : '本页' + c.ay + '学年' + it.zh + '批次为已公布官方招生批次。') : c.ds === 'previous-cycle-reference' ? '记录中仅有往届（' + c.ay + '学年）参考信息，应视为历史资料，而非下一届的申请日期。' : c.ds === 'rolling' ? c.ay + '学年' + it.zh + '批次记录为滚动录取。' : '记录中' + c.ay + '学年' + it.zh + '批次尚未公布申请日期。'
  en += c.st === 'verified' ? ' That cycle row was verified on ' + c.va + '.' : c.st === 'stale' ? ' That cycle row was last checked on ' + c.va + ' and is flagged for re-verification.' : ' That cycle row is a draft placeholder.'
  zh += c.st === 'verified' ? '该批次数据核实于' + c.va + '。' : c.st === 'stale' ? '该批次数据最后核对于' + c.va + '（已标记待复核）。' : '该批次数据为草稿占位。'
  if (c.tu) { const [n, per, ts] = c.tu; const p = PERIOD[per] ?? PERIOD.other; en += ' Tuition on record: CNY ' + fmt(n) + ' ' + p.en + ' (' + (ts === 'confirmed' ? 'marked confirmed' : 'reference figure') + ').'; zh += '记录学费：' + p.zh + fmt(n) + '元（' + (ts === 'confirmed' ? '已确认' : '参考标准') + '）。' }
  if (c.fee != null) { en += ' Application fee on record: CNY ' + fmt(c.fee) + '.'; zh += '记录申请费：' + fmt(c.fee) + '元。' }
  return t(en, zh)
}
function build(f: Fact): ProgramDetails {
  const u = UNIS[f.u]; const deg = DEGREE[f.d]; const disc = DISC[f.c] ?? DISC.other; const lm = LANG_META[f.l]
  const durAdj = f.m != null ? (f.mx && f.mx > f.m ? durNoun(f.m, f.mx) : f.m % 12 === 0 ? t(f.m + '-month (' + f.m / 12 + '-year)', f.m + '个月（' + f.m / 12 + '年）') : t(f.m + '-month', f.m + '个月')) : null
  const dur = f.m != null ? durNoun(f.m, f.mx) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = f.ne + ' is a ' + (durAdj ? durAdj.en + ' ' : '') + deg.tag.en + ' programme offered by ' + locEn + '. Catalogue teaching language: ' + lm.label.en + '; discipline: ' + disc.en + '. ' + (durAdj ? '' : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (durAdj ? durAdj.zh : '') + deg.tag.zh + '项目。目录标注授课语言为' + lm.label.zh + '，学科归类为' + disc.zh + '。' + (durAdj ? '' : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lrItems = f.lr?.length ? f.lr.map(([k, v]) => LR_TEXT[k + '::' + v] ?? t(k + ' ' + v, k + ' ' + v)) : null
  const lrEn = lrItems ? ' Language benchmark(s) on record: ' + lrItems.map((i) => i.en).join('; ') + '.' + (lrItems.length > 1 ? ' Listed together without stating whether they are alternatives; the university’s notice decides.' : '') : ' No ' + lm.key.en + ' threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = lrItems ? '记录中的语言要求：' + lrItems.map((i) => i.zh).join('；') + '。' + (lrItems.length > 1 ? '记录并列列出，未说明是否为任选其一，以学校招生简章为准。' : '') : '本项目记录中未载明' + lm.key.zh + '门槛；认可的考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme and avoid unofficial agents or look-alike sites.', '请通过本项目记录的官方申请链接提交申请，避免使用非官方中介或仿冒网站。') : t('No dedicated application link is recorded for this programme; use the university’s official international admissions page.', '本项目未记录专属申请链接；请使用学校官方国际学生招生页面。'), t('The verified record does not list required documents; use the official programme page linked from this listing for the full checklist.', '已核实记录未列明所需材料；完整清单请以本页链接的官方专业页面为准。')]
  if (f.cy?.note) { const [ne, nz] = f.cy.note; if (ne || nz) mats.push(t('Note from the admission-cycle record: ' + (ne || nz), '招生批次记录中的说明：' + (nz || ne))) }
  return {
    faculty: t(u.en + ' (the specific school or department is not named in the verified record)', u.zh + '（已核实记录未注明具体学院或系所）'),
    overview: t(ovEn, ovZh), qualification: deg.qual, studyMode: 'full-time',
    languagePolicy: t(lm.policy.en + lrEn, lm.policy.zh + lrZh),
    curriculumHighlights: [t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'), dur ? t('Standard duration on record: ' + dur.en + '.', '记录的标准学制：' + dur.zh + '。') : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'), VERIFY[f.v] ?? VERIFY.none, t('The verified catalogue sources do not list individual courses or modules; confirm the syllabus, research directions and supervisor options on the official programme page.', '已核实的目录资料未逐门列出课程或模块；课程大纲、研究方向及导师安排请以学校官方专业页面为准。')],
    eligibility: [...(deg.prior ? [deg.prior] : []), t('Nationality, age, health, financial and prior-qualification rules are set by the university’s own notice; none of them are reproduced in the verified record for this programme.', '国籍、年龄、健康、经济能力及前置学历等具体规则由学校招生简章规定；已核实记录未转载本项目的这些条件。'), ...(f.d === 'master' || f.d === 'doctorate' ? [t('Research-degree applications commonly involve a study plan and referee letters, but this programme’s exact list is not in the record.', '研究型学位申请通常涉及学习/研究计划和推荐信，但本项目的具体清单未载入记录。')] : [])],
    applicationMaterials: mats,
  }
}

const UNIS: Record<string, { en: string; zh: string; ce: string; cz: string }> = {
  "inner-mongolia-normal-university": {
    "en": "Inner Mongolia Normal University",
    "zh": "内蒙古师范大学",
    "ce": "Hohhot",
    "cz": "呼和浩特市"
  },
  "guizhou-normal-university": {
    "en": "Guizhou Normal University",
    "zh": "贵州师范大学",
    "ce": "Guiyang",
    "cz": "贵阳"
  },
  "guangzhou-university-of-chinese-medicine": {
    "en": "Guangzhou University of Chinese Medicine",
    "zh": "广州中医药大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "harbin-institute-of-technology": {
    "en": "Harbin Institute of Technology",
    "zh": "哈尔滨工业大学",
    "ce": "Harbin",
    "cz": "哈尔滨"
  },
  "harbin-normal-university": {
    "en": "Harbin Normal University",
    "zh": "哈尔滨师范大学",
    "ce": "Harbin",
    "cz": "哈尔滨"
  },
  "jilin-university": {
    "en": "Jilin University",
    "zh": "吉林大学",
    "ce": "Changchun",
    "cz": "长春市"
  },
  "guangdong-university-of-foreign-studies": {
    "en": "Guangdong University of Foreign Studies",
    "zh": "广东外语外贸大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "guangdong-university-of-technology": {
    "en": "Guangdong University of Technology",
    "zh": "广东工业大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "guangxi-minzu-university": {
    "en": "Guangxi Minzu University",
    "zh": "广西民族大学",
    "ce": "Nanning",
    "cz": "南宁"
  },
  "guangxi-normal-university": {
    "en": "Guangxi Normal University",
    "zh": "广西师范大学",
    "ce": "Guilin",
    "cz": "桂林"
  },
  "guangxi-university": {
    "en": "Guangxi University",
    "zh": "广西大学",
    "ce": "Nanning",
    "cz": "南宁"
  },
  "guangzhou-medical-university": {
    "en": "Guangzhou Medical University",
    "zh": "广州医科大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "guangzhou-university": {
    "en": "Guangzhou University",
    "zh": "广州大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "guilin-university-of-electronic-technology": {
    "en": "Guilin University of Electronic Technology",
    "zh": "桂林电子科技大学",
    "ce": "Guilin",
    "cz": "桂林"
  },
  "guizhou-medical-university": {
    "en": "Guizhou Medical University",
    "zh": "贵州医科大学",
    "ce": "Guiyang",
    "cz": "贵阳"
  },
  "guizhou-university": {
    "en": "Guizhou University",
    "zh": "贵州大学",
    "ce": "Guiyang",
    "cz": "贵阳"
  },
  "hainan-medical-university": {
    "en": "Hainan Medical University",
    "zh": "海南医科大学",
    "ce": "Haikou",
    "cz": "海口"
  },
  "hainan-university": {
    "en": "Hainan University",
    "zh": "海南大学",
    "ce": "Haikou",
    "cz": "海口"
  },
  "hangzhou-dianzi-university": {
    "en": "Hangzhou Dianzi University",
    "zh": "杭州电子科技大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "hangzhou-normal-university": {
    "en": "Hangzhou Normal University",
    "zh": "杭州师范大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "hebei-normal-university": {
    "en": "Hebei Normal University",
    "zh": "河北师范大学",
    "ce": "Shijiazhuang",
    "cz": "石家庄"
  },
  "heilongjiang-university": {
    "en": "Heilongjiang University",
    "zh": "黑龙江大学",
    "ce": "Harbin",
    "cz": "哈尔滨"
  },
  "henan-university": {
    "en": "Henan University",
    "zh": "河南大学",
    "ce": "Kaifeng",
    "cz": "开封"
  },
  "hohai-university": {
    "en": "Hohai University",
    "zh": "河海大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "huaqiao-university": {
    "en": "Huaqiao University",
    "zh": "华侨大学",
    "ce": "Quanzhou",
    "cz": "泉州"
  },
  "huazhong-university-of-science-and-technology": {
    "en": "Huazhong University of Science and Technology",
    "zh": "华中科技大学",
    "ce": "Wuhan",
    "cz": "武汉"
  },
  "hunan-normal-university": {
    "en": "Hunan Normal University",
    "zh": "湖南师范大学",
    "ce": "Changsha",
    "cz": "长沙"
  },
  "inner-mongolia-university": {
    "en": "Inner Mongolia University",
    "zh": "内蒙古大学",
    "ce": "Hohhot",
    "cz": "呼和浩特市"
  },
  "jiangnan-university": {
    "en": "Jiangnan University",
    "zh": "江南大学",
    "ce": "Wuxi",
    "cz": "无锡"
  },
  "jiangsu-university": {
    "en": "Jiangsu University",
    "zh": "江苏大学",
    "ce": "Zhenjiang",
    "cz": "镇江"
  },
  "jiangsu-university-of-science-and-technology": {
    "en": "Jiangsu University of Science and Technology",
    "zh": "江苏科技大学",
    "ce": "Zhenjiang",
    "cz": "镇江"
  },
  "jinan-university": {
    "en": "Jinan University",
    "zh": "暨南大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "jining-medical-university": {
    "en": "Jining Medical University",
    "zh": "济宁医学院",
    "ce": "Jining",
    "cz": "济宁"
  },
  "kunming-medical-university": {
    "en": "Kunming Medical University",
    "zh": "昆明医科大学",
    "ce": "Kunming",
    "cz": "昆明"
  },
  "lanzhou-university": {
    "en": "Lanzhou University",
    "zh": "兰州大学",
    "ce": "Lanzhou",
    "cz": "兰州"
  },
  "liaoning-university": {
    "en": "Liaoning University",
    "zh": "辽宁大学",
    "ce": "Shenyang",
    "cz": "沈阳市"
  },
  "luxun-academy-of-fine-arts": {
    "en": "Luxun Academy of Fine Arts",
    "zh": "鲁迅美术学院",
    "ce": "Shenyang",
    "cz": "沈阳市"
  }
}

const FACTS: Fact[] = [
  {
    "s": "gap-wave7-imnu-translation-bachelor-bachelor",
    "u": "inner-mongolia-normal-university",
    "ne": "Translation (Bachelor's Program)",
    "nz": "翻译本科项目",
    "d": "bachelor",
    "c": "other",
    "l": "CM",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-01",
      "op": "2026-07-05",
      "cl": "2026-08-15",
      "tu": [
        14000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "IMNU's current official self-funded international-student catalog lists Translation as a bachelor program taught in Chinese or Mongolian. Liberal-arts bachelor tuition is CNY 14,000 per year, and the second 2026 application period remains open through 15 August.",
        "内蒙古师范大学当前自费国际学生官方目录列有翻译本科，授课语言为中文或蒙古语；文科本科每学年14000元，2026年第二申请阶段开放至8月15日。"
      ]
    }
  },
  {
    "s": "gap-wave8-gznu-chinese-language-one-semester-fall-2026-language",
    "u": "guizhou-normal-university",
    "ne": "Chinese Language Program — One Semester",
    "nz": "汉语进修项目（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        8000,
        "program",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-gznu-chinese-language-one-year-fall-2026-language",
    "u": "guizhou-normal-university",
    "ne": "Chinese Language Program — One Academic Year",
    "nz": "汉语进修项目（一学年）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        14000,
        "program",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-gznu-tourism-management-master-master",
    "u": "guizhou-normal-university",
    "ne": "Tourism Management (Master's Program)",
    "nz": "旅游管理硕士项目",
    "d": "master",
    "c": "business",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "op": "2026-04-29",
      "cl": "2026-05-25",
      "note": [
        "GZNU's current 2026/2027 Silk Road scholarship call names Tourism Management as its Chinese-taught master's major for eligible international applicants and provides individual CSC application instructions. The 25 May 2026 deadline is closed; the page does not establish the program duration.",
        "贵州师范大学当前2026/2027丝绸之路奖学金简章将旅游管理明确列为面向符合条件国际申请人的中文授课硕士专业，并提供CSC个人申请说明；2026年5月25日截止已关闭，页面未明确学制。"
      ]
    }
  },
  {
    "s": "gap-wave8-gzucm-acupuncture-moxibustion-tuina-master-historical-identity-master",
    "u": "guangzhou-university-of-chinese-medicine",
    "ne": "Acupuncture-Moxibustion and Tuina (Master's Program)",
    "nz": "针灸推拿学硕士项目",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-gzucm-chinese-medicine-internal-medicine-master-historical-identity-master",
    "u": "guangzhou-university-of-chinese-medicine",
    "ne": "Chinese Medicine Internal Medicine (Master's Program)",
    "nz": "中医内科学硕士项目",
    "d": "master",
    "c": "medicine",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-hit-long-term-chinese-language-language",
    "u": "harbin-institute-of-technology",
    "ne": "Long-Term Chinese Language Program",
    "nz": "长期汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 4,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "other",
        "No minimum HSK score is published; classes cover elementary (including beginner), intermediate and advanced levels."
      ],
      [
        "other",
        "Non-Chinese citizen in good physical and mental health; normally age 18 or above, with a notarized guardianship certificate required for a student under 18 by September 2026."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-07-15",
      "tu": [
        7300,
        "semester",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "The 16-week autumn 2026 Chinese program cost CNY 7,300 per semester plus a CNY 400 application fee. Its 15 July 2026 deadline is closed. Evidence: Program Duration; Fees; Eligibility; Application Process.",
        "2026秋季16周汉语项目学费每学期7300元，申请费400元；2026年7月15日截止，当前已关闭。证据定位：项目学制、费用、资格、申请流程。"
      ]
    }
  },
  {
    "s": "gap-wave8-hit-pre-university-program-foundation",
    "u": "harbin-institute-of-technology",
    "ne": "Chinese-Taught Pre-University Program — 36 Weeks",
    "nz": "中文授课预科项目（36周）",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "m": 9,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "other",
        "No minimum HSK score is published for the 36-week Chinese-taught route."
      ],
      [
        "other",
        "Non-Chinese citizen in good physical and mental health, holding a high-school diploma or equivalent and normally age 18–28; applicants under 18 must provide the required guardian documentation."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-07-31",
      "tu": [
        24600,
        "program",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Chinese-taught 36-week route covering autumn and spring terms; CNY 24,600 tuition and CNY 400 application fee. The 31 July 2026 deadline is closed. Evidence: Programs and Fees table; Eligibility; Application Documents; Application Process.",
        "中文授课36周路线覆盖秋季和春季，学费24600元、申请费400元；2026年7月31日截止，当前已关闭。证据定位：项目与费用表、资格、申请材料、申请流程。"
      ]
    }
  },
  {
    "s": "gap-wave8-hit-winter-short-term-chinese-2026-other",
    "u": "harbin-institute-of-technology",
    "ne": "2026–2027 Winter Short-Term Chinese Language Program",
    "nz": "2026—2027冬季短期汉语项目",
    "d": "other",
    "c": "chinese-education",
    "l": "C",
    "m": 1,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-09-28",
    "lr": [
      [
        "other",
        "The official short-term guide does not publish a minimum HSK score."
      ],
      [
        "other",
        "Applicant must be a non-Chinese citizen in good physical and mental health."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-09-28",
      "cl": "2026-11-30",
      "tu": [
        3500,
        "program",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Winter study runs from 28 December 2026 to 22 January 2027. Insurance is CNY 160. Accommodation is CNY 1,000–1,200 per month per bed, including utilities; availability is limited. The current page does not state a blanket refund policy. Evidence: Program Duration; Fees; Application Process.",
        "冬季课程为2026年12月28日至2027年1月22日。保险费160元；住宿1000—1200元/月/床，包含水电，床位有限。当前页面未说明统一退款政策。证据定位：项目时间、费用、申请流程。"
      ]
    }
  },
  {
    "s": "gap-wave8-hrbnu-long-term-international-course-language",
    "u": "harbin-normal-university",
    "ne": "Long-Term Course for International Students",
    "nz": "国际学生长期进修课程",
    "d": "language",
    "c": "other",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-hrbnu-short-term-international-course-other",
    "u": "harbin-normal-university",
    "ne": "Short-Term Course for International Students",
    "nz": "国际学生短期进修课程",
    "d": "other",
    "c": "other",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-jlu-chinese-language-bachelor-bachelor",
    "u": "jilin-university",
    "ne": "Chinese Language (Bachelor's Program)",
    "nz": "汉语言本科项目",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        19000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-jlu-international-economics-trade-bachelor-bachelor",
    "u": "jilin-university",
    "ne": "International Economics and Trade (Bachelor's Program)",
    "nz": "国际经济与贸易本科项目",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        19000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "guangdong-university-of-foreign-studies-chinese-language-bachelor",
    "u": "guangdong-university-of-foreign-studies",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-17",
    "lr": [
      [
        "HSK",
        "Applicants for Year 1 need no HSK certificate at application but must have Chinese proficiency equivalent to HSK Level 3. CSCA mathematics is required; liberal-arts Chinese is required unless the official HSK4 180-point exemption applies. Entry to Year 2 requires HSK4 with 180 points or above. The current notice does not confirm Year 3 entry for the general Chinese B.A. route."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-17",
      "op": "2026-09-30",
      "cl": "2026-12-10",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Spring 2027 notice: submit the online application and obtain IIE confirmation. CNY 20,000 per year; CNY 500 one-time fee for new students. Year-1 and advanced-entry language rules differ. The CSCA attachment separately states spring results are due before early January; confirm document timing with IIE rather than assuming an extension to the 10 December application deadline. The generic age wording differs between Chinese and English versions; applicants aged 30 should confirm. The appendix retains a 1 September 2026 under-18 reference; confirm its applicability instead of advancing it to 2027.",
        "2027年春季通知：网上报名后须与留学生院确认；学费每学年20000元，新生一次性报名费500元。一年级及插班语言要求不同。CSCA附表另写春季成绩须于每年1月初前提交，应向学院确认材料时限，不能据此延长12月10日报名截止日。中英文年龄口径有差异，年满30周岁者须确认；附录仍使用2026年9月1日的未满18周岁参考日期，须确认适用情形，不自动改为2027年。"
      ]
    }
  },
  {
    "s": "guangdong-university-of-foreign-studies-chinese-language-semester-language",
    "u": "guangdong-university-of-foreign-studies",
    "ne": "Chinese Language Semester Program",
    "nz": "汉语进修（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 4,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "other",
        "The 2026 self-funded semester route states no Chinese-language prerequisite; applicants must be 18–35 and eligible for a Chinese study visa."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "op": "2026-03-23",
      "cl": "2026-06-30",
      "tu": [
        8600,
        "semester",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "The official 2026 autumn self-funded route ran from 3 September to 31 December 2026. Its application window is closed; the separate spring 2027 scholarship cycle remains unchanged.",
        "官网公布的2026年秋季自费项目学习期为2026年9月3日至12月31日，申请现已截止；另有的2027春季奖学金周期保持不变。"
      ]
    }
  },
  {
    "s": "guangdong-university-of-foreign-studies-global-economic-governance-doctorate",
    "u": "guangdong-university-of-foreign-studies",
    "ne": "Global Economic Governance",
    "nz": "全球经济治理",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 5, score 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "op": "2026-03-01",
      "cl": "2026-06-20",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Verified from the official 2026 guide. Applications ran from 1 March to 20 June 2026 and are closed; no 2027 dates are inferred.",
        "依据2026年官方简章核验。申请期为2026年3月1日至6月20日，现已截止；不推定2027年日期。"
      ]
    }
  },
  {
    "s": "guangdong-university-of-foreign-studies-iclt-one-semester-language",
    "u": "guangdong-university-of-foreign-studies",
    "ne": "International Chinese Language Teachers Scholarship One-Semester Study",
    "nz": "国际中文教师奖学金一学期研修",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-10-13",
    "lr": [
      [
        "HSK",
        "Level 3, score 180"
      ],
      [
        "other",
        "An HSKK result and a recommendation from an eligible recommending institution are required by the scholarship route."
      ],
      [
        "other",
        "The university telephone interview is required."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-13",
      "op": "2026-03-04",
      "cl": "2026-10-31",
      "note": [
        "March 2027 GDUFS one-semester scholarship route; apply by October 31, 2026 (Beijing time). The opening date resolves the guide’s “from today” against its March 4, 2026 publication date. Five-month funding covers tuition, accommodation, CNY 2,500/month living allowance and medical insurance; these benefits are not a numeric self-funded tuition price. Apply through both www.chinese.cn and https://gdufs.17gz.org/. Requires HSK3 at least 180, an HSKK score and the university phone interview. Separate application fee and tuition billing period are not announced.",
        "广外2027年3月一学期奖学金路线，申请截止2026年10月31日（北京时间）。开始日期由2026年3月4日简章发布日期与“即日起”推导。资助5个月，覆盖学费、住宿、每月2500元生活费及医疗保险，不能据此填写自费学费价格。须在www.chinese.cn和https://gdufs.17gz.org/双系统申请，并满足HSK三级180分、HSKK成绩及学校电话面试要求。未公布单独报名费和学费计费周期。"
      ]
    }
  },
  {
    "s": "guangdong-university-of-technology-bachelor-f249a7b8c61c6ac6fa1e217e",
    "u": "guangdong-university-of-technology",
    "ne": "International Economics and Trade Bachelor Degree Program (English-taught)",
    "nz": "International Economics and Trade Bachelor Degree Program (English-taught)",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "guangdong-university-of-technology-chinese-language-training-one-semester-language",
    "u": "guangdong-university-of-technology",
    "ne": "Chinese Language Training — One Semester",
    "nz": "汉语言培训（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "rolling",
      "it": "other",
      "va": "2026-08-07",
      "tu": [
        8000,
        "semester",
        "confirmed"
      ],
      "fee": 400
    }
  },
  {
    "s": "guangdong-university-of-technology-civil-engineering-chinese-international-student-class-bachelor",
    "u": "guangdong-university-of-technology",
    "ne": "Civil Engineering (Chinese International Student Class)",
    "nz": "土木工程（中文国际学生班）",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "guangxi-minzu-university-language-de9a3b3a53654538515a97b5",
    "u": "guangxi-minzu-university",
    "ne": "2026 Guangxi Minzu University International Student Admission Brochure(Non-degree Chinese Language Program)",
    "nz": "2026 Guangxi Minzu University International Student Admission Brochure(Non-degree Chinese Language Program)",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "guangxi-normal-university-bachelor-49e8ace69594913d754197a9",
    "u": "guangxi-normal-university",
    "ne": "汉语言",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "guangxi-university-electrical-engineering-and-automation-bachelor",
    "u": "guangxi-university",
    "ne": "Electrical Engineering and Automation",
    "nz": "电气工程及其自动化",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "guangxi-university-electrical-engineering-master",
    "u": "guangxi-university",
    "ne": "Electrical Engineering",
    "nz": "电气工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "guangzhou-medical-university-clinical-medicine-academic-master-s-master",
    "u": "guangzhou-medical-university",
    "ne": "Clinical Medicine (Academic Master's)",
    "nz": "临床医学（学术型硕士）",
    "d": "master",
    "c": "medicine",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "guangzhou-medical-university-medical-fields-academic-doctorate",
    "u": "guangzhou-medical-university",
    "ne": "Academic Doctorate in Medicine and Medical-related Fields",
    "nz": "医学及医学相关专业学术型博士",
    "d": "doctorate",
    "c": "medicine",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 4, 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "op": "2026-03-01",
      "cl": "2026-06-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ]
    }
  },
  {
    "s": "guangzhou-university-public-administration-smart-governance-bachelor",
    "u": "guangzhou-university",
    "ne": "Public Administration (Smart Governance)",
    "nz": "行政管理（智慧治理方向）",
    "d": "bachelor",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 84,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 4 or higher; some Chinese-taught disciplines may require Level 5"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-04-30",
      "fee": 0,
      "note": [
        "The official self-funded undergraduate tuition is a CNY 18,000–20,000 annual range; no single value is inferred.",
        "官网公布自费本科年学费区间为18000–20000元；不推断单一金额。"
      ]
    }
  },
  {
    "s": "guilin-university-of-electronic-technology-bachelor-fd6bda0f1ed77037851f32a9",
    "u": "guilin-university-of-electronic-technology",
    "ne": "Financial Engineering",
    "nz": "金融工程",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "guizhou-medical-university-medical-laboratory-technology-asean-cgs-bachelor",
    "u": "guizhou-medical-university",
    "ne": "Medical Laboratory Technology — China-ASEAN Scholarship Route",
    "nz": "医学检验技术（中国—东盟奖学金路线）",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 4, 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-04-16"
    }
  },
  {
    "s": "guizhou-medical-university-nursing-asean-cgs-bachelor",
    "u": "guizhou-medical-university",
    "ne": "Nursing — China-ASEAN Scholarship Route",
    "nz": "护理学（中国—东盟奖学金路线）",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 4, 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-04-16"
    }
  },
  {
    "s": "guizhou-medical-university-preventive-medicine-asean-cgs-bachelor",
    "u": "guizhou-medical-university",
    "ne": "Preventive Medicine — China-ASEAN Scholarship Route",
    "nz": "预防医学（中国—东盟奖学金路线）",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 4, 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-04-16"
    }
  },
  {
    "s": "guizhou-university-bachelor-8e72d5b0fa676889e96155c9",
    "u": "guizhou-university",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "guizhou-university-other-7a5cd16d4eb6285778ed5033",
    "u": "guizhou-university",
    "ne": "2019年留学生“感知中国 体验贵州”短期游学项目",
    "nz": "2019年留学生“感知中国 体验贵州”短期游学项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "gzu-iclt-one-semester-spring-2027",
    "u": "guizhou-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180 for International Chinese Language Education; an HSK score is required for Taiji Culture"
      ],
      [
        "other",
        "HSKK required for International Chinese Language Education; preferred for Taiji Culture"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31",
      "note": [
        "Directions include International Chinese Language Education and Taiji Culture. Submit through the central scholarship portal and the Guizhou University international student system.",
        "方向包括国际中文教育和太极文化。须通过奖学金中央系统和贵州大学国际学生系统提交。"
      ]
    }
  },
  {
    "s": "hainan-medical-university-bachelor-08c518ac40f075eafa8f013f",
    "u": "hainan-medical-university",
    "ne": "Social Medicine and Health Management",
    "nz": "社会医学与卫生事业管理",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "hainan-medical-university-bachelor-66ab45a75eec3be43e6a2ff1",
    "u": "hainan-medical-university",
    "ne": "Traditional Chinese Medicine (including Acupuncture, Tuina, and Integrated Traditional Chinese and Western Medicine programs)",
    "nz": "中医学(含针灸推拿、中西医结合专业)",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "hainan-medical-university-bachelor-befcda9b5fbf8e687adb8bc0",
    "u": "hainan-medical-university",
    "ne": "Nursing",
    "nz": "护理学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "hainan-medical-university-master-085ebae5642cd84e53539db8",
    "u": "hainan-medical-university",
    "ne": "Master of Public Health (Professional Master)",
    "nz": "公共卫生(专硕)",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "hainan-university-master-82ff27d28ed6741b8439ec52",
    "u": "hainan-university",
    "ne": "Master of International Business",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "hangzhou-dianzi-university-chinese-language-program-language",
    "u": "hangzhou-dianzi-university",
    "ne": "Chinese Language Program",
    "nz": "汉语言进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-06-15",
      "tu": [
        14000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The guide also says applications may close when seats are full. Its CNY 600 registration charge is not an application fee, so applicationFeeCny remains unknown.",
        "简章同时说明名额满时可提前截止；600元为注册费而非申请费，因此 applicationFeeCny 保持未知。"
      ]
    }
  },
  {
    "s": "hangzhou-dianzi-university-international-chinese-language-education-master",
    "u": "hangzhou-dianzi-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 5, 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-06-15",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The guide also says applications may close when seats are full. Its CNY 600 registration charge is not an application fee, so applicationFeeCny remains unknown.",
        "简章同时说明名额满时可提前截止；600元为注册费而非申请费，因此 applicationFeeCny 保持未知。"
      ]
    }
  },
  {
    "s": "hangzhou-normal-university-bachelor-6cfabff61fd2e731bccebd74",
    "u": "hangzhou-normal-university",
    "ne": "Bachelor-Nursing",
    "nz": "护理学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-01"
  },
  {
    "s": "harbin-institute-of-technology-pre-university-chinese-18-week-foundation",
    "u": "harbin-institute-of-technology",
    "ne": "Chinese-Taught Pre-University Program — 18 Weeks",
    "nz": "中文授课预科项目（18周）",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "m": 4,
    "mx": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 3 or above"
      ],
      [
        "other",
        "Non-Chinese citizen in good physical and mental health, holding a high-school diploma or equivalent and normally age 18–28; applicants under 18 must provide the required guardian documentation."
      ]
    ],
    "cy": {
      "ay": "2025-2026",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "spring",
      "va": "2026-08-25",
      "cl": "2026-01-31",
      "tu": [
        12300,
        "program",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Chinese-taught 18-week spring route requiring HSK 3 or above; CNY 12,300 tuition and CNY 400 application fee. The 31 January 2026 deadline is closed. Evidence: Programs and Fees table; Application Documents item 4; Application Process.",
        "中文授课18周春季路线要求HSK三级及以上，学费12300元、申请费400元；2026年1月31日截止，当前已关闭。证据定位：项目与费用表、申请材料第4项、申请流程。"
      ]
    }
  },
  {
    "s": "hebei-normal-university-language-fb06cabe28c900b5ffa2eca8",
    "u": "hebei-normal-university",
    "ne": "长期汉语言进修项目",
    "nz": "长期汉语言进修项目",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "heilongjiang-university-law-master",
    "u": "heilongjiang-university",
    "ne": "Law",
    "nz": "法学",
    "d": "master",
    "c": "law-ir",
    "l": "TBC",
    "a": true,
    "v": "none",
    "ps": "draft",
    "va": "2026-07-16",
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-16"
    }
  },
  {
    "s": "heilongjiang-university-translation-bachelor",
    "u": "heilongjiang-university",
    "ne": "Translation and Interpreting",
    "nz": "翻译",
    "d": "bachelor",
    "c": "humanities",
    "l": "TBC",
    "a": true,
    "v": "none",
    "ps": "draft",
    "va": "2026-07-16",
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-16"
    }
  },
  {
    "s": "henan-university-bachelor-3ab8c0d58c312f4666a5d8c4",
    "u": "henan-university",
    "ne": "汉语国际教育",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-16"
  },
  {
    "s": "henan-university-chinese-language-bachelor",
    "u": "henan-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "henan-university-international-economics-and-trade-bachelor",
    "u": "henan-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "henan-university-master-37461d61f81877bfa3975f71",
    "u": "henan-university",
    "ne": "汉语国际教育",
    "nz": "汉语国际教育",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-01"
  },
  {
    "s": "hohai-university-bachelor-1ea3bc52c9e415e5ba86fa99",
    "u": "hohai-university",
    "ne": "国际经济与贸易",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "hohai-university-bachelor-cb076b3b3112fa91463651bc",
    "u": "hohai-university",
    "ne": "Bachelor Program (Taught in English)",
    "nz": "河海大学全英文留学本科生培养方案",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "huaqiao-applied-ethics-master-chinese",
    "u": "huaqiao-university",
    "ne": "Applied Ethics",
    "nz": "应用伦理",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-23",
      "op": "2027-03-01",
      "cl": "2027-05-20",
      "tu": [
        19000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "This is the general full-time master route in the stated 2027 batch, not a scholarship deadline. The guide requires one programme choice only; pilot language requirements and scholarship language requirements may differ. Tuition is CNY 19,000 per academic year, subject to approved adjustments, with separate rates for formally contracted cooperation classes. The guide does not give an application fee or an exact enrolment date here; those values are not inferred. The official application landing page returned HTTP 200 without a redirect; no login or application was attempted.",
        "本条为所列2027一般全日制硕士批次，不作为奖学金截止期。每人只能报一个专业；试点及招生类奖学金语言要求可能另定。学费按每学年19000元列示，调整以物价部门核准为准，正式协议合作班按协议收费。此处未提供报名费或具体入学日，保持未知，不推断入学季。官方申请落地页普通GET返回200且无跳转，未登录或提交申请。"
      ]
    }
  },
  {
    "s": "huaqiao-digital-economics-master-chinese",
    "u": "huaqiao-university",
    "ne": "Digital Economics",
    "nz": "数字经济",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-23",
      "op": "2027-03-01",
      "cl": "2027-05-20",
      "tu": [
        19000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "This is the general full-time master route in the stated 2027 batch, not a scholarship deadline. The guide requires one programme choice only; pilot language requirements and scholarship language requirements may differ. Tuition is CNY 19,000 per academic year, subject to approved adjustments, with separate rates for formally contracted cooperation classes. The guide does not give an application fee or an exact enrolment date here; those values are not inferred. The official application landing page returned HTTP 200 without a redirect; no login or application was attempted.",
        "本条为所列2027一般全日制硕士批次，不作为奖学金截止期。每人只能报一个专业；试点及招生类奖学金语言要求可能另定。学费按每学年19000元列示，调整以物价部门核准为准，正式协议合作班按协议收费。此处未提供报名费或具体入学日，保持未知，不推断入学季。官方申请落地页普通GET返回200且无跳转，未登录或提交申请。"
      ]
    }
  },
  {
    "s": "huaqiao-finance-master-chinese",
    "u": "huaqiao-university",
    "ne": "Finance",
    "nz": "金融",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-23",
      "op": "2027-03-01",
      "cl": "2027-05-20",
      "tu": [
        19000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "This is the general full-time master route in the stated 2027 batch, not a scholarship deadline. The guide requires one programme choice only; pilot language requirements and scholarship language requirements may differ. Tuition is CNY 19,000 per academic year, subject to approved adjustments, with separate rates for formally contracted cooperation classes. The guide does not give an application fee or an exact enrolment date here; those values are not inferred. The official application landing page returned HTTP 200 without a redirect; no login or application was attempted.",
        "本条为所列2027一般全日制硕士批次，不作为奖学金截止期。每人只能报一个专业；试点及招生类奖学金语言要求可能另定。学费按每学年19000元列示，调整以物价部门核准为准，正式协议合作班按协议收费。此处未提供报名费或具体入学日，保持未知，不推断入学季。官方申请落地页普通GET返回200且无跳转，未登录或提交申请。"
      ]
    }
  },
  {
    "s": "huaqiao-philosophy-master-chinese",
    "u": "huaqiao-university",
    "ne": "Philosophy",
    "nz": "哲学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-23",
      "op": "2027-03-01",
      "cl": "2027-05-20",
      "tu": [
        19000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "This is the general full-time master route in the stated 2027 batch, not a scholarship deadline. The guide requires one programme choice only; pilot language requirements and scholarship language requirements may differ. Tuition is CNY 19,000 per academic year, subject to approved adjustments, with separate rates for formally contracted cooperation classes. The guide does not give an application fee or an exact enrolment date here; those values are not inferred. The official application landing page returned HTTP 200 without a redirect; no login or application was attempted.",
        "本条为所列2027一般全日制硕士批次，不作为奖学金截止期。每人只能报一个专业；试点及招生类奖学金语言要求可能另定。学费按每学年19000元列示，调整以物价部门核准为准，正式协议合作班按协议收费。此处未提供报名费或具体入学日，保持未知，不推断入学季。官方申请落地页普通GET返回200且无跳转，未登录或提交申请。"
      ]
    }
  },
  {
    "s": "huazhong-university-of-science-and-technology-chinese-language-program-l",
    "u": "huazhong-university-of-science-and-technology",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-27",
      "fee": 600
    }
  },
  {
    "s": "huazhong-university-of-science-and-technology-language-2c6d0d9fd0fc763bdf2675c0",
    "u": "huazhong-university-of-science-and-technology",
    "ne": "Long-term Chinese Language Program",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "hunan-normal-university-bachelor-6e03c60aa81976524b1950cc",
    "u": "hunan-normal-university",
    "ne": "Law",
    "nz": "法学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "hunan-normal-university-business-administration-bachelor",
    "u": "hunan-normal-university",
    "ne": "Business Administration",
    "nz": "工商管理",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "hunan-normal-university-chinese-language-bachelor",
    "u": "hunan-normal-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "hunnu-iclt-one-semester-spring-2027",
    "u": "hunan-normal-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180"
      ],
      [
        "other",
        "HSKK required"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31",
      "note": [
        "One-semester International Chinese Language Education study. Submit in both the central portal and the Hunan Normal University system, including a Chinese or English introduction video of no more than five minutes.",
        "一学期国际中文教育研修。须同时在中央系统和湖南师范大学系统提交，并上传不超过5分钟的中／英文自我介绍视频。"
      ]
    }
  },
  {
    "s": "hust-iclt-one-semester-spring-2027",
    "u": "huazhong-university-of-science-and-technology",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180"
      ],
      [
        "other",
        "HSKK required"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31",
      "note": [
        "One-semester Chinese-language study. Submit through the central portal and the HUST international application system, including the scholarship form as proof for the registration-payment item. The ordinary CNY 600 self-funded fee is not copied to this route.",
        "一学期中文研修。须通过中央系统和华中科技大学国际申请系统提交，并将奖学金申请表作为注册付款项证明上传；普通自费项目600元申请费不套用于本路线。"
      ]
    }
  },
  {
    "s": "hznu-iclt-one-semester-spring-2027",
    "u": "hangzhou-normal-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180"
      ],
      [
        "other",
        "HSKK required"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31",
      "note": [
        "Directions include International Chinese Language Education, Chinese Language and Literature, Chinese History and Chinese Philosophy. Apply through the central scholarship portal and select Hangzhou Normal University. The page does not state a list-price tuition, application fee or exact living-allowance amount.",
        "方向包括国际中文教育、汉语言文学、中国历史和中国哲学。通过奖学金中央系统申请并选择杭州师范大学；页面未公布标价学费、申请费和生活费具体金额。"
      ]
    }
  },
  {
    "s": "imnu-chinese-tourism-management-spring-2027",
    "u": "inner-mongolia-normal-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180"
      ],
      [
        "other",
        "HSKK required"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31",
      "note": [
        "Chinese Language plus Tourism Management is one integrated study direction. Apply through the central scholarship portal. The receiving institution review deadline is November 10, 2026.",
        "“汉语+旅游管理”为一个完整研修方向。通过奖学金中央系统申请；接收院校审核截止日期为2026年11月10日。"
      ]
    }
  },
  {
    "s": "inner-mongolia-university-bachelor-9e7dec6a75f1a3c874afc996",
    "u": "inner-mongolia-university",
    "ne": "Sports Training",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-01"
  },
  {
    "s": "inner-mongolia-university-one-semester-study-program-chinese-medicine-an",
    "u": "inner-mongolia-university",
    "ne": "One-Semester Study Program — Chinese Medicine and Taiji Culture",
    "nz": "一学期研修生（中医与太极文化方向）",
    "d": "language",
    "c": "medicine",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-27",
      "op": "2026-03-02",
      "cl": "2026-10-31"
    }
  },
  {
    "s": "inner-mongolia-university-one-semester-study-program-international-chine",
    "u": "inner-mongolia-university",
    "ne": "One-Semester Study Program — International Chinese Language Education",
    "nz": "一学期研修生（国际中文教育方向）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-27",
      "op": "2026-03-02",
      "cl": "2026-10-31"
    }
  },
  {
    "s": "jiangnan-university-food-science-and-engineering-bachelor",
    "u": "jiangnan-university",
    "ne": "Food Science and Engineering",
    "nz": "食品科学与工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-27",
      "cl": "2026-06-30"
    }
  },
  {
    "s": "jiangnan-university-industrial-design-bachelor",
    "u": "jiangnan-university",
    "ne": "Industrial Design",
    "nz": "工业设计",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "jiangsu-university-csca-international-chinese-standard-pre-university-one-year-foundation",
    "u": "jiangsu-university",
    "ne": "CSCA International Chinese Standard Pre-university — One Year",
    "nz": "CSCA国际中文标准预科（一年）",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "jiangsu-university-culture-and-practice-one-semester-other",
    "u": "jiangsu-university",
    "ne": "Culture and Practice — One Semester",
    "nz": "文化与实践（一学期）",
    "d": "other",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "jiangsu-university-master-fc273a406fc5f26335e0c1b5",
    "u": "jiangsu-university",
    "ne": "Master of International Chinese Language Education",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "jiangsu-university-of-science-and-technology-doctorate-ae5c49e50fe3a348c6ac76ad",
    "u": "jiangsu-university-of-science-and-technology",
    "ne": "Training Program for Overseas Doctoral Students in the Discipline of Animal Science",
    "nz": "畜牧学 学科 全日制学术型博士留学生研究生培养方案",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "jilin-university-bachelor-f225d5e41d39e1b5a781780e",
    "u": "jilin-university",
    "ne": "外交学",
    "nz": "外交学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "jinan-university-foundation-7ec839583961ec500c2602a6",
    "u": "jinan-university",
    "ne": "College Prep Program",
    "d": "foundation",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "jining-medical-university-master-6e75d4e1e94614d8721b9c07",
    "u": "jining-medical-university",
    "ne": "临床医学",
    "nz": "临床医学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "jining-medical-university-master-9273f0b509fd63a89ece9f3c",
    "u": "jining-medical-university",
    "ne": "公共卫生",
    "nz": "公共卫生",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "kunming-medical-university-bachelor-4990532d778c01e10fe07259",
    "u": "kunming-medical-university",
    "ne": "Forensic Medicine",
    "nz": "法医学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "kunming-medical-university-bachelor-864dac84bca0b8220c2bd9aa",
    "u": "kunming-medical-university",
    "ne": "Stomatology",
    "nz": "口腔医学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "kunming-medical-university-bachelor-c3feb2499d83e8404d898525",
    "u": "kunming-medical-university",
    "ne": "Clinical Medicine",
    "nz": "临床医学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "lanzhou-university-applied-meteorology-bachelor",
    "u": "lanzhou-university",
    "ne": "Applied Meteorology",
    "nz": "应用气象学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "lanzhou-university-atmosphere-science-bachelor",
    "u": "lanzhou-university",
    "ne": "Atmosphere Science",
    "nz": "大气科学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "liaoning-university-long-term-chinese-language-study-program-language",
    "u": "liaoning-university",
    "ne": "Long-term Chinese Language Study Program",
    "nz": "长期汉语进修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-27",
      "op": "2026-04-01",
      "cl": "2026-08-15",
      "fee": 800
    }
  },
  {
    "s": "vm-lumei-fine-arts-calligraphy-master",
    "u": "luxun-academy-of-fine-arts",
    "ne": "Fine Arts and Calligraphy (Professional Master)",
    "nz": "美术与书法（专业学位硕士）",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "m": 36,
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-11-16",
      "op": "2026-03-20",
      "cl": "2026-05-30",
      "tu": [
        30400,
        "academic-year",
        "reference"
      ],
      "note": [
        "2026 historical reference only. No 2027 deadline or fee is inferred.",
        "仅2026历史参考，不推断2027日期或费用。"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_23: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
