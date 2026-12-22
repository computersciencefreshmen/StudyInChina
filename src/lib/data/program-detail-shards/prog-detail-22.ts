import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 22 (134 programmes): all remaining uncovered official
 * programmes at universities whose slug starts with a-f, sorted ascending by
 * programme slug.
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines,
 * teaching languages and fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: string; m?: number; mx?: number; a?: boolean; v: string; ps: string; va: string; lr?: [string, string][]; cy?: Cycle }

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
  'HSK::Level 5, 210': t('HSK Level 5, 210', 'HSK五级210分'),
  'HSK::Level 5, score 180': t('HSK Level 5, score 180', 'HSK五级180分'),
  'HSK::Level 5, score 210': t('HSK Level 5, score 210', 'HSK五级210分'),
  'HSK::Level 5, score 180, or an accepted prior Chinese-medium degree': t('HSK Level 5, score 180, or an accepted prior Chinese-medium degree', 'HSK五级180分或经认可的前置中文授课学位'),
  'IELTS::Academic 6.0 overall, with each component at least 5.5, for applicants from non-English-speaking countries': t('IELTS Academic 6.0 overall (each component at least 5.5) for applicants from non-English-speaking countries', '非英语国家申请者须提供学术类雅思总分6.0分及以上（各单项不低于5.5分）'),
  'other::Equivalent English certificate, English-medium prior degree, or university online interview accepted': t('Equivalent English certificate, English-medium prior degree, or university online interview accepted', '认可同等英语水平证书、全英文前置学位或学校线上面试'),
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
  const u = UNIS[f.u]; const deg = DEGREE[f.d]; const disc = DISC[f.c] ?? DISC.other
  const both = f.l === 'EC'; const unspec = f.l === 'U'; const lang = both ? t('English and Chinese', '英文和中文') : f.l === 'E' ? t('English', '英文') : unspec ? t('not specified in the catalogue record', '未载明') : t('Chinese', '中文')
  const durAdj = f.m != null ? (f.mx && f.mx > f.m ? durNoun(f.m, f.mx) : f.m % 12 === 0 ? t(f.m + '-month (' + f.m / 12 + '-year)', f.m + '个月（' + f.m / 12 + '年）') : t(f.m + '-month', f.m + '个月')) : null
  const dur = f.m != null ? durNoun(f.m, f.mx) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = f.ne + ' is a ' + (durAdj ? durAdj.en + ' ' : '') + deg.tag.en + ' programme offered by ' + locEn + '. Catalogue teaching language: ' + lang.en + '; discipline: ' + disc.en + '. ' + (durAdj ? '' : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (durAdj ? durAdj.zh : '') + deg.tag.zh + '项目。目录标注授课语言为' + lang.zh + '，学科归类为' + disc.zh + '。' + (durAdj ? '' : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lpPrefix = both ? t('Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.', '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。') : f.l === 'E' ? t('Catalogue teaching language: English.', '目录标注授课语言：英文。') : unspec ? t('Catalogue teaching language: not specified in the verified record.', '目录授课语言：已核实记录未载明。') : t('Catalogue teaching language: Chinese.', '目录标注授课语言：中文。')
  const lrItems = f.lr?.length ? f.lr.map(([k, v]) => LR_TEXT[k + '::' + v] ?? t(k + ' ' + v, k + ' ' + v)) : null
  const lrEn = lrItems ? ' Language benchmark(s) on record: ' + lrItems.map((i) => i.en).join('; ') + '.' + (lrItems.length > 1 ? ' Listed together without stating whether they are alternatives; the university’s notice decides.' : '') : ' No ' + (both || unspec ? 'language-test' : f.l === 'E' ? 'English-proficiency' : 'HSK') + ' threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = lrItems ? '记录中的语言要求：' + lrItems.map((i) => i.zh).join('；') + '。' + (lrItems.length > 1 ? '记录并列列出，未说明是否为任选其一，以学校招生简章为准。' : '') : '本项目记录中未载明' + (both || unspec ? '语言考试' : f.l === 'E' ? '英语水平' : 'HSK') + '门槛；认可的考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme and avoid unofficial agents or look-alike sites.', '请通过本项目记录的官方申请链接提交申请，避免使用非官方中介或仿冒网站。') : t('No dedicated application link is recorded for this programme; use the university’s official international admissions page.', '本项目未记录专属申请链接；请使用学校官方国际学生招生页面。'), t('The verified record does not list required documents; use the official programme page linked from this listing for the full checklist.', '已核实记录未列明所需材料；完整清单请以本页链接的官方专业页面为准。')]
  if (f.cy?.note) { const [ne, nz] = f.cy.note; if (ne || nz) mats.push(t('Note from the admission-cycle record: ' + (ne || nz), '招生批次记录中的说明：' + (nz || ne))) }
  return {
    faculty: t(u.en + ' (the specific school or department is not named in the verified record)', u.zh + '（已核实记录未注明具体学院或系所）'),
    overview: t(ovEn, ovZh), qualification: deg.qual, studyMode: 'full-time',
    languagePolicy: t(lpPrefix.en + lrEn, lpPrefix.zh + lrZh),
    curriculumHighlights: [t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'), dur ? t('Standard duration on record: ' + dur.en + '.', '记录的标准学制：' + dur.zh + '。') : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'), VERIFY[f.v] ?? VERIFY.none, t('The verified catalogue sources do not list individual courses or modules; confirm the syllabus, research directions and supervisor options on the official programme page.', '已核实的目录资料未逐门列出课程或模块；课程大纲、研究方向及导师安排请以学校官方专业页面为准。')],
    eligibility: [...(deg.prior ? [deg.prior] : []), t('Nationality, age, health, financial and prior-qualification rules are set by the university’s own notice; none of them are reproduced in the verified record for this programme.', '国籍、年龄、健康、经济能力及前置学历等具体规则由学校招生简章规定；已核实记录未转载本项目的这些条件。'), ...(f.d === 'master' || f.d === 'doctorate' ? [t('Research-degree applications commonly involve a study plan and referee letters, but this programme’s exact list is not in the record.', '研究型学位申请通常涉及学习/研究计划和推荐信，但本项目的具体清单未载入记录。')] : [])],
    applicationMaterials: mats,
  }
}

const UNIS: Record<string, { en: string; zh: string; ce: string; cz: string }> = {
  "east-china-normal-university": {
    "en": "East China Normal University",
    "zh": "华东师范大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "fudan-university": {
    "en": "Fudan University",
    "zh": "复旦大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "central-academy-of-drama": {
    "en": "Central Academy of Drama",
    "zh": "中央戏剧学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "central-academy-of-fine-arts": {
    "en": "Central Academy of Fine Arts",
    "zh": "中央美术学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "chengdu-university-of-traditional-chinese-medicine": {
    "en": "Chengdu University of Traditional Chinese Medicine",
    "zh": "成都中医药大学",
    "ce": "Chengdu",
    "cz": "成都"
  },
  "capital-normal-university": {
    "en": "Capital Normal University",
    "zh": "首都师范大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "chongqing-university-of-posts-and-telecommunications": {
    "en": "Chongqing University of Posts and Telecommunications",
    "zh": "重庆邮电大学",
    "ce": "Chongqing",
    "cz": "重庆"
  },
  "dalian-university-of-foreign-languages": {
    "en": "Dalian University of Foreign Languages",
    "zh": "大连外国语大学",
    "ce": "Dalian",
    "cz": "大连市"
  },
  "dalian-medical-university": {
    "en": "Dalian Medical University",
    "zh": "大连医科大学",
    "ce": "Dalian",
    "cz": "大连市"
  },
  "anhui-medical-university": {
    "en": "Anhui Medical University",
    "zh": "安徽医科大学",
    "ce": "Hefei",
    "cz": "合肥"
  },
  "beijing-institute-of-petrochemical-technology": {
    "en": "Beijing Institute of Petrochemical Technology",
    "zh": "北京石油化工学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "chongqing-normal-university": {
    "en": "Chongqing Normal University",
    "zh": "重庆师范大学",
    "ce": "Chongqing",
    "cz": "重庆"
  },
  "anhui-university": {
    "en": "Anhui University",
    "zh": "安徽大学",
    "ce": "Hefei",
    "cz": "合肥"
  },
  "central-china-normal-university": {
    "en": "Central China Normal University",
    "zh": "华中师范大学",
    "ce": "Wuhan",
    "cz": "武汉"
  },
  "fuzhou-university": {
    "en": "Fuzhou University",
    "zh": "福州大学",
    "ce": "Fuzhou",
    "cz": "福州"
  },
  "dongguan-university-of-technology": {
    "en": "Dongguan University of Technology",
    "zh": "东莞理工学院",
    "ce": "Dongguan",
    "cz": "东莞"
  },
  "china-academy-of-art": {
    "en": "China Academy of Art",
    "zh": "中国美术学院",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "fujian-medical-university": {
    "en": "Fujian Medical University",
    "zh": "福建医科大学",
    "ce": "Fuzhou",
    "cz": "福州"
  },
  "china-university-of-mining-and-technology": {
    "en": "China University of Mining and Technology",
    "zh": "中国矿业大学",
    "ce": "Xuzhou",
    "cz": "徐州"
  },
  "east-china-university-of-political-science-and-law": {
    "en": "East China University of Political Science and Law",
    "zh": "华东政法大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "east-china-university-of-science-and-technology": {
    "en": "East China University of Science and Technology",
    "zh": "华东理工大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "communication-university-of-zhejiang": {
    "en": "Communication University of Zhejiang",
    "zh": "浙江传媒学院",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "dongbei-university-of-finance-and-economics": {
    "en": "Dongbei University of Finance and Economics",
    "zh": "东北财经大学",
    "ce": "Dalian",
    "cz": "大连市"
  },
  "beijing-international-studies-university": {
    "en": "Beijing International Studies University",
    "zh": "北京第二外国语学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-technology-and-business-university": {
    "en": "Beijing Technology and Business University",
    "zh": "北京工商大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "dalian-maritime-university": {
    "en": "Dalian Maritime University",
    "zh": "大连海事大学",
    "ce": "Dalian",
    "cz": "大连市"
  },
  "china-university-of-petroleum-east-china": {
    "en": "China University of Petroleum (East China)",
    "zh": "中国石油大学（华东）",
    "ce": "Qingdao",
    "cz": "青岛"
  },
  "beijing-sport-university": {
    "en": "Beijing Sport University",
    "zh": "北京体育大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-wuzi-university": {
    "en": "Beijing Wuzi University",
    "zh": "北京物资学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "central-conservatory-of-music": {
    "en": "Central Conservatory of Music",
    "zh": "中央音乐学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-foreign-affairs-university": {
    "en": "China Foreign Affairs University",
    "zh": "外交学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-university-of-political-science-and-law": {
    "en": "China University of Political Science and Law",
    "zh": "中国政法大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "dalian-university-of-technology": {
    "en": "Dalian University of Technology",
    "zh": "大连理工大学",
    "ce": "Dalian",
    "cz": "大连市"
  },
  "china-conservatory-of-music": {
    "en": "China Conservatory of Music",
    "zh": "中国音乐学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "central-south-university": {
    "en": "Central South University",
    "zh": "中南大学",
    "ce": "Changsha",
    "cz": "长沙"
  },
  "chongqing-technology-and-business-university": {
    "en": "Chongqing Technology and Business University",
    "zh": "重庆工商大学",
    "ce": "Chongqing",
    "cz": "重庆"
  },
  "china-university-of-geosciences-beijing": {
    "en": "China University of Geosciences (Beijing)",
    "zh": "中国地质大学（北京）",
    "ce": "Beijing",
    "cz": "北京"
  },
  "chengdu-university-of-technology": {
    "en": "Chengdu University of Technology",
    "zh": "成都理工大学",
    "ce": "Chengdu",
    "cz": "成都"
  },
  "chongqing-medical-university": {
    "en": "Chongqing Medical University",
    "zh": "重庆医科大学",
    "ce": "Chongqing",
    "cz": "重庆"
  },
  "beijing-forestry-university": {
    "en": "Beijing Forestry University",
    "zh": "北京林业大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-university-of-mining-and-technology-beijing": {
    "en": "China University of Mining and Technology-Beijing",
    "zh": "中国矿业大学（北京）",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-university-of-petroleum-beijing": {
    "en": "China University of Petroleum (Beijing)",
    "zh": "中国石油大学（北京）",
    "ce": "Beijing",
    "cz": "北京"
  },
  "fujian-normal-university": {
    "en": "Fujian Normal University",
    "zh": "福建师范大学",
    "ce": "Fuzhou",
    "cz": "福州"
  },
  "china-jiliang-university": {
    "en": "China Jiliang University",
    "zh": "中国计量大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "capital-university-of-economics-and-business": {
    "en": "Capital University of Economics and Business",
    "zh": "首都经济贸易大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "chengdu-university-of-information-technology": {
    "en": "Chengdu University of Information Technology",
    "zh": "成都信息工程大学",
    "ce": "Chengdu",
    "cz": "成都"
  },
  "beijing-normal-hong-kong-baptist-university": {
    "en": "Beijing Normal–Hong Kong Baptist University",
    "zh": "北师香港浸会大学",
    "ce": "Zhuhai",
    "cz": "珠海"
  },
  "communication-university-of-china": {
    "en": "Communication University of China",
    "zh": "中国传媒大学",
    "ce": "Beijing",
    "cz": "北京"
  }
}

const FACTS: Fact[] = [
  {
    "s": "gap-chinese-degree-ecnu-international-chinese-education-master-master",
    "u": "east-china-normal-university",
    "ne": "International Chinese Language Education (Master)",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-26",
    "lr": [
      [
        "HSK",
        "Level 5, 210"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-26",
      "cl": "2026-05-15",
      "tu": [
        25800,
        "academic-year",
        "reference"
      ],
      "note": [
        "The official source explicitly offers International Chinese Language Education (Master) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred. Official-source review 2026-08-26. Reference record only: no unambiguous current application window is asserted. Official route requirements: HSK 5 score 210.",
        "官方来源明确面向国际申请人开设国际中文教育硕士。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-fudan-chinese-language-foreign-bachelor-bachelor",
    "u": "fudan-university",
    "ne": "Chinese Language (International Track, Bachelor)",
    "nz": "汉语言（对外）本科",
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
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "op": "2026-03-01",
      "cl": "2026-04-15",
      "note": [
        "The official source explicitly offers Chinese Language (International Track, Bachelor) to international applicants. The 2026 application deadline of 2026-04-15 is closed; no later cycle is inferred.",
        "官方来源明确面向国际申请人开设汉语言（对外）本科。2026年截止日为2026-04-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-fudan-international-chinese-education-master-master",
    "u": "fudan-university",
    "ne": "International Chinese Language Education (Master)",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-26",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly offers International Chinese Language Education (Master) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred. Official-source review 2026-08-26. Historical cycle only: the deadline has passed and no later deadline is inferred. Funding note: scholarship funds first two years; student bears third-year tuition and related costs. Official route requirements: Bachelor's degree; HSK 6 score 180; HSKK Advanced score 60; two academic recommendations.",
        "官方来源明确面向国际申请人开设国际中文教育硕士。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-confirmed-cad-drama-film-master-master",
    "u": "central-academy-of-drama",
    "ne": "Drama and Film (Master's Program)",
    "nz": "戏剧与影视硕士项目",
    "d": "master",
    "c": "art-design",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-confirmed-cafa-international-foundation-foundation",
    "u": "central-academy-of-fine-arts",
    "ne": "International Foundation Program",
    "nz": "国际预科项目",
    "d": "foundation",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-confirmed-cdutcm-chinese-medicine-internal-medicine-master-master",
    "u": "chengdu-university-of-traditional-chinese-medicine",
    "ne": "Chinese Medicine Internal Medicine",
    "nz": "中医内科学",
    "d": "master",
    "c": "medicine",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-confirmed-cnu-international-admissions-entry-other",
    "u": "capital-normal-university",
    "ne": "International Admissions Program Entry",
    "nz": "国际学生招生项目入口",
    "d": "other",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-confirmed-cqupt-long-term-chinese-language-language",
    "u": "chongqing-university-of-posts-and-telecommunications",
    "ne": "Long-term Chinese Language Program",
    "nz": "长期汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-ecnu-2026-doctor-icle-doctorate",
    "u": "east-china-normal-university",
    "ne": "Doctor of International Chinese Language Education",
    "nz": "国际中文教育博士",
    "d": "doctorate",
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
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "cl": "2026-05-15",
      "note": [
        "A full-time four-year doctorate in international Chinese-language education for qualified international applicants.",
        "面向符合条件国际申请人的全日制四年制国际中文教育博士项目。"
      ]
    }
  },
  {
    "s": "gap-local-dlufl-b-chinese-culture-bachelor",
    "u": "dalian-university-of-foreign-languages",
    "ne": "Chinese (Chinese Culture)",
    "nz": "汉语言（中国文化）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        21400,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-dlufl-b-chinese-international-trade-bachelor",
    "u": "dalian-university-of-foreign-languages",
    "ne": "Chinese (International Trade)",
    "nz": "汉语言（国际贸易）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        21400,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-dlufl-b-tcsol-bachelor",
    "u": "dalian-university-of-foreign-languages",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        21400,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-dmu-b-clinical-medicine-cn-bachelor",
    "u": "dalian-medical-university",
    "ne": "Clinical Medicine (Chinese Medium)",
    "nz": "临床医学（中文授课）",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        25000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-dmu-b-mbbs-bachelor",
    "u": "dalian-medical-university",
    "ne": "Clinical Medicine (MBBS)",
    "nz": "临床医学（MBBS）",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "m": 72,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-30",
      "op": "2025-11-05",
      "tu": [
        42000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The official program page lists Clinical Medicine (MBBS) as six years at CNY 42,000 per year, with March and September starts. The official Spring 2026 guide confirms the program and a November 5, 2025 system opening but publishes no closing date.",
        "The official program page lists Clinical Medicine (MBBS) as six years at CNY 42,000 per year, with March and September starts. The official Spring 2026 guide confirms the program and a November 5, 2025 system opening but publishes no closing date."
      ]
    }
  },
  {
    "s": "gap-local-dmu-b-stomatology-bachelor",
    "u": "dalian-medical-university",
    "ne": "Stomatology (BDS)",
    "nz": "口腔医学（BDS）",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        45000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-dmu-pre-medical-foundation",
    "u": "dalian-medical-university",
    "ne": "Pre-medical Program",
    "nz": "医学预科项目",
    "d": "foundation",
    "c": "medicine",
    "l": "U",
    "m": 6,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-30",
      "op": "2025-11-05",
      "tu": [
        15000,
        "program",
        "confirmed"
      ],
      "note": [
        "The official page lists a one-semester pre-medical program starting in March at CNY 15,000. The Spring 2026 guide confirms it but does not publish a closing date.",
        "The official page lists a one-semester pre-medical program starting in March at CNY 15,000. The Spring 2026 guide confirms it but does not publish a closing date."
      ]
    }
  },
  {
    "s": "gap-local-strong-ahmu-m-anesthesiology-master",
    "u": "anhui-medical-university",
    "ne": "Anesthesiology",
    "nz": "麻醉学",
    "d": "master",
    "c": "other",
    "l": "U",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "note": [
        "The official postgraduate source identifies a three-year Anesthesiology master's route. Language and tuition are not inferred.",
        "官方研究生招生来源确认麻醉学三年制硕士项目；未明确的授课语言和学费不作推断。"
      ]
    }
  },
  {
    "s": "gap-local-strong-bipt-b-chemical-engineering-cn-bachelor",
    "u": "beijing-institute-of-petrochemical-technology",
    "ne": "Chemical Engineering and Technology",
    "nz": "化学工程与工艺",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-strong-cqnu-language-chinese-language",
    "u": "chongqing-normal-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "note": [
        "The official international-office page confirms a Chinese Language Program for international students. Uncaptured dynamic facts remain unannounced.",
        "学校国际处官方页面确认面向国际学生的汉语进修项目；未获取的动态事实保持未公布。"
      ]
    }
  },
  {
    "s": "gap-mew-csw-ahu-chinese-language-literature-bachelor-bachelor",
    "u": "anhui-university",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-csw-ahu-finance-bachelor-bachelor",
    "u": "anhui-university",
    "ne": "Finance",
    "nz": "金融学",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-csw-ahu-international-chinese-education-bachelor-bachelor",
    "u": "anhui-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-csw-ahu-software-engineering-bachelor-bachelor",
    "u": "anhui-university",
    "ne": "Software Engineering",
    "nz": "软件工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-csw-ccnu-chinese-literature-icl-bachelor-bachelor",
    "u": "central-china-normal-university",
    "ne": "Chinese Language and Literature (International Chinese Language Education)",
    "nz": "汉语言文学（国际中文教育方向）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "op": "2026-03-10",
      "cl": "2026-05-15",
      "note": [
        "CCNU's 2026 guide confirms a four-year Chinese Language and Literature bachelor's category oriented to International Chinese Language Education for international scholarship applicants.",
        "华中师范大学2026年指南确认面向国际奖学金申请者的4年制汉语言文学（国际中文教育方向）本科。"
      ]
    }
  },
  {
    "s": "gap-mew-csw-ccnu-international-chinese-education-master-master",
    "u": "central-china-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "op": "2026-03-10",
      "cl": "2026-05-15",
      "note": [
        "CCNU's 2026 official guide offers the two-year master's in International Chinese Language Education for September 2026 under the international scholarship route.",
        "华中师范大学2026年官方指南面向国际申请者提供国际中文教育硕士，学制2年、2026年9月入学。"
      ]
    }
  },
  {
    "s": "gap-mew-csw-fzu-chinese-language-bachelor-bachelor",
    "u": "fuzhou-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-03",
      "tu": [
        14000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-scws-cdutcm-acupuncture-tuina-master-master",
    "u": "chengdu-university-of-traditional-chinese-medicine",
    "ne": "Acupuncture and Tuina",
    "nz": "针灸推拿学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mew-scws-cdutcm-chinese-materia-medica-master-master",
    "u": "chengdu-university-of-traditional-chinese-medicine",
    "ne": "Chinese Materia Medica",
    "nz": "中药学",
    "d": "master",
    "c": "medicine",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mew-scws-cdutcm-nursing-master-master",
    "u": "chengdu-university-of-traditional-chinese-medicine",
    "ne": "Nursing",
    "nz": "护理学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mew-scws-dgut-food-and-nutrition-master-master",
    "u": "dongguan-university-of-technology",
    "ne": "Food and Nutrition",
    "nz": "食品与营养",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-04-30",
      "cl": "2026-06-30",
      "note": [
        "DGUT's official 2026 international master's directory explicitly lists Food and Nutrition; the 2026 application window closed on June 30.",
        "东莞理工学院官方2026国际硕士目录明确列出食品与营养；当年申请已于6月30日截止。"
      ]
    }
  },
  {
    "s": "gap-mew-scws-dgut-integrated-circuit-engineering-master-master",
    "u": "dongguan-university-of-technology",
    "ne": "Integrated Circuit Engineering",
    "nz": "集成电路工程",
    "d": "master",
    "c": "engineering",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-04-30",
      "cl": "2026-06-30",
      "note": [
        "DGUT's official 2026 international master's directory explicitly lists Integrated Circuit Engineering; the 2026 application window closed on June 30.",
        "东莞理工学院官方2026国际硕士目录明确列出集成电路工程；当年申请已于6月30日截止。"
      ]
    }
  },
  {
    "s": "gap-mew-scws-dgut-social-work-master-master",
    "u": "dongguan-university-of-technology",
    "ne": "Social Work",
    "nz": "社会工作",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-04-30",
      "cl": "2026-06-30",
      "note": [
        "DGUT's official 2026 international master's directory explicitly lists Social Work; the 2026 application window closed on June 30.",
        "东莞理工学院官方2026国际硕士目录明确列出社会工作；当年申请已于6月30日截止。"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-caa-product-design-bachelor-bachelor",
    "u": "china-academy-of-art",
    "ne": "Product Design",
    "nz": "产品设计",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-05",
      "tu": [
        52000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-fjmu-pharmacology-master-master",
    "u": "fujian-medical-university",
    "ne": "Pharmacology",
    "nz": "药理学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-05"
  },
  {
    "s": "gap-mve-ecs-ahmu-epidemiology-master-master",
    "u": "anhui-medical-university",
    "ne": "Epidemiology and Health Statistics",
    "nz": "流行病与卫生统计学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mve-ecs-ahmu-immunology-master-master",
    "u": "anhui-medical-university",
    "ne": "Immunology",
    "nz": "免疫学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mve-ecs-ahmu-pharmacology-master-master",
    "u": "anhui-medical-university",
    "ne": "Pharmacology",
    "nz": "药理学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mve-ecs-cumt-chinese-one-year-language",
    "u": "china-university-of-mining-and-technology",
    "ne": "One-Year Chinese Training Program",
    "nz": "一学年汉语培训项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-07-10",
      "tu": [
        12000,
        "program",
        "reference"
      ],
      "fee": 400,
      "note": [
        "Official September 2026 intake only: application deadline July 10, 2026; registration September 2–3, 2026; teaching September 2026–July 2027. Listed program tuition CNY 12,000 and application fee CNY 400. Opening date is not stated. This ended application window does not establish 2027 admissions. Accommodation CNY 3,000 for a twin room, insurance CNY 690 or 890, textbooks about CNY 400; billing periods and accommodation per-person basis are not specified.",
        "仅适用于官网2026年9月入学项目：申请截止2026年7月10日，注册9月2–3日，教学2026年9月至2027年7月。项目学费12,000元，报名费400元。未公布申请开始日期，已结束的申请窗口不能用于2027年招生。双人间住宿3,000元，保险690或890元，教材约400元；未说明这些费用的计费周期及住宿是否按人计费。"
      ]
    }
  },
  {
    "s": "gap-mve-ecs-ecupl-business-chinese-bachelor-bachelor",
    "u": "east-china-university-of-political-science-and-law",
    "ne": "Chinese Language and Literature — Business Chinese",
    "nz": "汉语言文学（商务汉语方向）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-05-01",
      "cl": "2026-09-30",
      "tu": [
        22000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The official 2026 catalogue lists the Business Chinese bachelor direction at CNY 22,000 per year; self-funded applications remain open to September 30.",
        "2026官方目录列出商务汉语方向本科，学费每年22000元；自费申请截至9月30日。"
      ]
    }
  },
  {
    "s": "gap-mve-ecs-ecupl-economic-investigation-bachelor-bachelor",
    "u": "east-china-university-of-political-science-and-law",
    "ne": "Economic Investigation",
    "nz": "经济侦查学",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-05-01",
      "cl": "2026-09-30",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The current official guide lists this Chinese-taught bachelor program; the self-funded window runs through September 30, 2026.",
        "当期官方简章列出中文授课经济侦查学本科，自费申请截至2026年9月30日。"
      ]
    }
  },
  {
    "s": "gap-mve-ecs-ecupl-politics-administration-bachelor-bachelor",
    "u": "east-china-university-of-political-science-and-law",
    "ne": "Politics and Administration",
    "nz": "政治学与行政学",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-05-01",
      "cl": "2026-09-30",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "ECUPL's current catalogue lists the four-year Chinese-taught program and an open self-funded deadline of September 30.",
        "华政当期国际本科目录列出四年制中文项目，自费申请开放至9月30日。"
      ]
    }
  },
  {
    "s": "gap-mve-ecs-ecust-business-chinese-language",
    "u": "east-china-university-of-science-and-technology",
    "ne": "Business Chinese Programme",
    "nz": "商务汉语项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-07-15",
      "tu": [
        11000,
        "semester",
        "confirmed"
      ],
      "note": [
        "ECUST's official page publishes the Business Chinese semester option at CNY 11,000 and a closed July 15 deadline.",
        "华东理工官方页面公布商务汉语一学期项目、11000元学费及已截止的7月15日日期。"
      ]
    }
  },
  {
    "s": "gap-mve-ecs-ecust-intensive-chinese-language",
    "u": "east-china-university-of-science-and-technology",
    "ne": "Intensive Chinese Language Programme",
    "nz": "强化汉语项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-07-15",
      "tu": [
        14000,
        "semester",
        "confirmed"
      ],
      "note": [
        "The official page publishes the intensive semester option, CNY 14,000 tuition and the closed July 15 deadline.",
        "官方页面公布强化汉语一学期选项、14000元学费及已截止的7月15日日期。"
      ]
    }
  },
  {
    "s": "gap-mve-ecs-ecust-standard-chinese-language",
    "u": "east-china-university-of-science-and-technology",
    "ne": "Standard Chinese Language Programme",
    "nz": "标准汉语项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-07-15",
      "note": [
        "ECUST's official page lists the standard semester route and a July 15, 2026 deadline, which is closed.",
        "华东理工官方页面列出标准汉语学期项目及2026年7月15日截止日期，现已截止。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-cuz-chinese-literature-bachelor-bachelor",
    "u": "communication-university-of-zhejiang",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "cl": "2026-06-30",
      "note": [
        "CUZ's official Admissions catalog explicitly lists Chinese Language and Literature among programs for international students.",
        "浙江传媒学院官方国际招生目录明确列出汉语言文学本科。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-cuz-digital-media-technology-bachelor-bachelor",
    "u": "communication-university-of-zhejiang",
    "ne": "Digital Media Technology",
    "nz": "数字媒体技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "cl": "2026-06-30",
      "note": [
        "The official international admissions catalog lists Digital Media Technology under the School of Media Engineering.",
        "官方国际招生目录在媒体工程学院下列出数字媒体技术本科。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-cuz-iclt-master-master",
    "u": "communication-university-of-zhejiang",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "U",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "cl": "2026-06-30",
      "note": [
        "CUZ's official international catalog lists the professional master's in International Chinese Language Education; the university postgraduate page states three years for full-time programs.",
        "浙传官方国际目录列出国际中文教育专业硕士，研究生页面说明全日制项目学制三年。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-cuz-summer-school-other",
    "u": "communication-university-of-zhejiang",
    "ne": "CUZ Summer School: Media, Technology and Chinese Culture",
    "nz": "浙传媒体、科技与中国文化暑校",
    "d": "other",
    "c": "chinese-education",
    "l": "U",
    "m": 1,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03"
  },
  {
    "s": "gap-prog-dufe-chinese-language-language",
    "u": "dongbei-university-of-finance-and-economics",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "mx": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "spring",
      "va": "2026-08-02",
      "note": [
        "DUFE's official international education site lists long-term Chinese study at CNY 8,800 per semester or CNY 16,500 per year, with recurring spring and autumn deadlines.",
        "东财国际教育学院官网列出长期汉语项目，每学期8800元或每年16500元，并提供春秋季固定申请节点。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-bisu-chinese-language-bachelor-bachelor",
    "u": "beijing-international-studies-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2025-2026",
      "st": "stale",
      "ds": "not-announced",
      "it": "spring",
      "va": "2026-08-03",
      "tu": [
        22000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-bisu-chinese-language-nondegree-language",
    "u": "beijing-international-studies-university",
    "ne": "Long-term Chinese Language Program",
    "nz": "长期汉语进修生项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2025-2026",
      "st": "stale",
      "ds": "not-announced",
      "it": "spring",
      "va": "2026-08-03",
      "tu": [
        19400,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-bisu-foundation-foundation",
    "u": "beijing-international-studies-university",
    "ne": "Chinese and Academic Foundation Program",
    "nz": "汉语言与专业汉语预科项目",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        25600,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-bisu-international-chinese-education-master-master",
    "u": "beijing-international-studies-university",
    "ne": "International Chinese Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        27000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-btbu-business-administration-bachelor-bachelor",
    "u": "beijing-technology-and-business-university",
    "ne": "Business Administration",
    "nz": "工商管理",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-03",
      "note": [
        "The official 2026 international guide lists Chinese-taught Business Administration with a stated three-year duration.",
        "2026年官方国际学生简章列出中文授课工商管理专业，标注学制三年。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-btbu-finance-bachelor-bachelor",
    "u": "beijing-technology-and-business-university",
    "ne": "Finance",
    "nz": "金融学",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-03",
      "note": [
        "The 2026 official international undergraduate guide includes Finance among the programs open to international applicants.",
        "2026年官方国际学生本科简章将金融学列入面向国际申请人的招生专业。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-btbu-international-economics-trade-bachelor-bachelor",
    "u": "beijing-technology-and-business-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-03",
      "note": [
        "The 2026 official international undergraduate guide lists the four-year Chinese-taught International Economics and Trade program.",
        "2026年官方国际学生本科简章列出四年制中文授课国际经济与贸易专业。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-btbu-polymer-materials-bachelor-bachelor",
    "u": "beijing-technology-and-business-university",
    "ne": "Polymer Materials and Engineering",
    "nz": "高分子材料与工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-03",
      "note": [
        "The 2026 official international undergraduate catalog lists the four-year Chinese-taught Polymer Materials and Engineering program.",
        "2026年官方国际学生本科目录列出四年制中文授课高分子材料与工程专业。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-dlmu-chinese-language-semester-language",
    "u": "dalian-maritime-university",
    "ne": "Chinese Language Program — One Semester",
    "nz": "汉语培训项目（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        8500,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-dlmu-marine-engineering-bachelor-bachelor",
    "u": "dalian-maritime-university",
    "ne": "Marine Engineering",
    "nz": "轮机工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-dlmu-nautical-science-bachelor-bachelor",
    "u": "dalian-maritime-university",
    "ne": "Nautical Science",
    "nz": "航海技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-upc-chinese-language-semester-language",
    "u": "china-university-of-petroleum-east-china",
    "ne": "Chinese Language Program — One Semester",
    "nz": "汉语言课程（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-03",
      "tu": [
        7000,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-bsu-chinese-language-language",
    "u": "beijing-sport-university",
    "ne": "Chinese Language Study",
    "nz": "汉语进修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "mx": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "note": [
        "The official source explicitly lists Chinese Language Study for international applicants. The same source states teaching language: Chinese; duration: 1 semester or 1 academic year.",
        "官方来源明确列出面向国际申请人的汉语进修。同一来源注明授课语言：Chinese；学制：1 semester or 1 academic year。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-bsu-international-chinese-education-bachelor-bachelor",
    "u": "beijing-sport-university",
    "ne": "International Chinese Education",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        25000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-bsu-international-chinese-education-master-master",
    "u": "beijing-sport-university",
    "ne": "International Chinese Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-03-01",
      "note": [
        "The official source explicitly lists International Chinese Education for international applicants. The same source states teaching language: Chinese; duration: 2 academic years; verified deadline: 2026-03-01.",
        "官方来源明确列出面向国际申请人的国际中文教育。同一来源注明授课语言：Chinese；学制：2 academic years；已核实截止日期：2026-03-01。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-bsu-wushu-training-other",
    "u": "beijing-sport-university",
    "ne": "Wushu Training",
    "nz": "武术进修",
    "d": "other",
    "c": "other",
    "l": "C",
    "m": 6,
    "mx": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "note": [
        "The official source explicitly lists Wushu Training for international applicants. The same source states teaching language: Chinese; duration: 1 semester or 1 academic year.",
        "官方来源明确列出面向国际申请人的武术进修。同一来源注明授课语言：Chinese；学制：1 semester or 1 academic year。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-bwu-long-term-chinese-language-language",
    "u": "beijing-wuzi-university",
    "ne": "Long-term Chinese Language Study",
    "nz": "长期汉语进修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-prog-mew-nss-cad-acting-bachelor-bachelor",
    "u": "central-academy-of-drama",
    "ne": "Acting",
    "nz": "表演",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "note": [
        "The official source explicitly lists Acting for international applicants. The same source states teaching language: Chinese; duration: 4 academic years.",
        "官方来源明确列出面向国际申请人的表演。同一来源注明授课语言：Chinese；学制：4 academic years。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-cad-drama-film-doctorate-doctorate",
    "u": "central-academy-of-drama",
    "ne": "Drama and Film",
    "nz": "戏剧与影视",
    "d": "doctorate",
    "c": "art-design",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "note": [
        "The official source explicitly lists Drama and Film for international applicants. The same source states teaching language: Chinese.",
        "官方来源明确列出面向国际申请人的戏剧与影视。同一来源注明授课语言：Chinese。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-ccom-general-visiting-music-other",
    "u": "central-conservatory-of-music",
    "ne": "Music Professional Study – General Visiting Student",
    "nz": "音乐专业进修（普通进修生）",
    "d": "other",
    "c": "art-design",
    "l": "C",
    "m": 6,
    "mx": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        43000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-ccom-music-doctorate-doctorate",
    "u": "central-conservatory-of-music",
    "ne": "Music",
    "nz": "音乐",
    "d": "doctorate",
    "c": "art-design",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "note": [
        "The official source explicitly lists Music for international applicants. The same source states teaching language: Chinese.",
        "官方来源明确列出面向国际申请人的音乐。同一来源注明授课语言：Chinese。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-ccom-music-master-master",
    "u": "central-conservatory-of-music",
    "ne": "Music",
    "nz": "音乐",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "note": [
        "The official source explicitly lists Music for international applicants. The same source states teaching language: Chinese.",
        "官方来源明确列出面向国际申请人的音乐。同一来源注明授课语言：Chinese。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-ccom-senior-visiting-music-other",
    "u": "central-conservatory-of-music",
    "ne": "Music Professional Study – Senior Visiting Student",
    "nz": "音乐专业进修（高级进修生）",
    "d": "other",
    "c": "art-design",
    "l": "C",
    "m": 6,
    "mx": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        48000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-cfau-chinese-language-language",
    "u": "china-foreign-affairs-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "mx": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-prog-mew-nss-cfau-international-economics-trade-bachelor-bachelor",
    "u": "china-foreign-affairs-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-05-01",
      "note": [
        "The official source explicitly lists International Economics and Trade for international applicants. The same source states teaching language: Chinese; duration: 4 academic years; verified deadline: 2026-05-01.",
        "官方来源明确列出面向国际申请人的国际经济与贸易。同一来源注明授课语言：Chinese；学制：4 academic years；已核实截止日期：2026-05-01。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-cfau-international-law-bachelor-bachelor",
    "u": "china-foreign-affairs-university",
    "ne": "International Law",
    "nz": "国际法",
    "d": "bachelor",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-05-01",
      "note": [
        "The official source explicitly lists International Law for international applicants. The same source states teaching language: Chinese; duration: 4 academic years; verified deadline: 2026-05-01.",
        "官方来源明确列出面向国际申请人的国际法。同一来源注明授课语言：Chinese；学制：4 academic years；已核实截止日期：2026-05-01。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-cupl-chinese-language-language",
    "u": "china-university-of-political-science-and-law",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "mx": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2025-2026",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "note": [
        "The official source explicitly lists Chinese Language Program for international applicants. The same source states teaching language: Chinese; duration: 1 semester or 1 academic year.",
        "官方来源明确列出面向国际申请人的汉语进修项目。同一来源注明授课语言：Chinese；学制：1 semester or 1 academic year。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-cupl-law-bachelor-bachelor",
    "u": "china-university-of-political-science-and-law",
    "ne": "Law",
    "nz": "法学",
    "d": "bachelor",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "note": [
        "The official source explicitly lists Law for international applicants. The same source states teaching language: Chinese; duration: 4 academic years.",
        "官方来源明确列出面向国际申请人的法学。同一来源注明授课语言：Chinese；学制：4 academic years。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-dut-foundation-foundation",
    "u": "dalian-university-of-technology",
    "ne": "International Student Foundation Program",
    "nz": "国际学生预科项目",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "m": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-04",
      "tu": [
        28000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-dut-international-chinese-education-master-master",
    "u": "dalian-university-of-technology",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-prog-mew-nss-dut-long-term-chinese-language-language",
    "u": "dalian-university-of-technology",
    "ne": "Long-term Chinese Language Program",
    "nz": "长期汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 4,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-sparse-depth-0808-ccmusic-composition-bachelor-bachelor",
    "u": "china-conservatory-of-music",
    "ne": "Composition and Composition Theory",
    "nz": "作曲与作曲技术理论",
    "d": "bachelor",
    "c": "art-design",
    "l": "U",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-08",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-08",
      "tu": [
        32000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-sparse-depth-0808-ccmusic-conducting-bachelor-bachelor",
    "u": "china-conservatory-of-music",
    "ne": "Music Performance (Conducting)",
    "nz": "音乐表演（指挥）",
    "d": "bachelor",
    "c": "art-design",
    "l": "U",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-08",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-08",
      "tu": [
        32000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-sparse-depth-0808-ccmusic-music-education-vocal-bachelor-bachelor",
    "u": "china-conservatory-of-music",
    "ne": "Music Education (Vocal Specialty)",
    "nz": "音乐教育（声乐特长）",
    "d": "bachelor",
    "c": "humanities",
    "l": "U",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-08",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-08",
      "tu": [
        32000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-sparse-depth-0808-csu-chinese-language-language",
    "u": "central-south-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 6,
    "mx": 12,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-08"
  },
  {
    "s": "gap-wave3-ctbu-b-international-economics-and-trade-bachelor",
    "u": "chongqing-technology-and-business-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "cl": "2026-03-01",
      "note": [
        "The official 2026/27 table lists International Economics and Trade as a four-year Mandarin-taught bachelor program; the scholarship deadline was 1 March 2026.",
        "2026/27官方专业表将国际经济与贸易列为四年制中文授课本科项目；奖学金申请已于2026年3月1日截止。"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-cugb-computer-science-bachelor-bachelor",
    "u": "china-university-of-geosciences-beijing",
    "ne": "Computer Science and Technology (Bachelor)",
    "nz": "计算机科学与技术（本科）",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "cl": "2026-06-30",
      "note": [
        "The official 2026 guide lists Computer Science and Technology in the Chinese-taught international bachelor table and gives the bachelor duration as four years. Only a degree-wide tuition range is published, so the exact amount remains unannounced.",
        "2026官方简章在中文授课国际本科表中列出计算机科学与技术，并明确本科学制4年；仅公布学历层级学费区间，专业精确金额未公布。"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-cugb-geology-bachelor-bachelor",
    "u": "china-university-of-geosciences-beijing",
    "ne": "Geology (Bachelor)",
    "nz": "地质学（本科）",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "cl": "2026-06-30",
      "note": [
        "CUGB's official 2026 guide lists Geology among Chinese-taught international bachelor majors and states a four-year duration. It publishes only a bachelor-wide tuition range of RMB 26,000–39,000, so no major-specific amount is exposed. The deadline was 30 June.",
        "中国地质大学（北京）2026官方简章将地质学列入中文授课国际本科专业并明确学制4年。简章仅公布本科统一区间26000–39000元，故不展示专业精确学费；截止日为6月30日。"
      ]
    }
  },
  {
    "s": "gap-wave3-dgut-international-business-master-master",
    "u": "dongguan-university-of-technology",
    "ne": "International Business (Professional Master)",
    "nz": "国际商务专业硕士",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-dgut-software-engineering-master-master",
    "u": "dongguan-university-of-technology",
    "ne": "Software Engineering (Professional Master)",
    "nz": "软件工程专业硕士",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-fjmu-clinical-medicine-chinese-bachelor-bachelor",
    "u": "fujian-medical-university",
    "ne": "Clinical Medicine (Chinese-taught Bachelor)",
    "nz": "临床医学（中文授课本科）",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave4-cdut-b-computer-science-and-technology-bachelor",
    "u": "chengdu-university-of-technology",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        5000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-cdut-b-mechanical-engineering-bachelor",
    "u": "chengdu-university-of-technology",
    "ne": "Mechanical Engineering",
    "nz": "机械工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        5000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-cdut-b-resource-exploration-engineering-bachelor",
    "u": "chengdu-university-of-technology",
    "ne": "Resource Exploration Engineering",
    "nz": "资源勘查工程",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        5000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-cqmu-b-medical-imaging-bachelor",
    "u": "chongqing-medical-university",
    "ne": "Medical Imaging",
    "nz": "医学影像学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "note": [
        "The official international catalog lists Medical Imaging as a five-year Chinese-taught bachelor program for 2026. The attachment does not publish tuition or exact application dates, so neither is inferred.",
        "2026年来华留学本科官方目录列出医学影像学五年制中文授课项目；附件未公布学费和精确申请日期，均不作推断。"
      ]
    }
  },
  {
    "s": "gap-wave4-cqmu-b-rehabilitation-science-bachelor",
    "u": "chongqing-medical-university",
    "ne": "Rehabilitation Science",
    "nz": "康复治疗学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "note": [
        "CQMU's official 2026 international bachelor catalog lists Rehabilitation Science as a five-year Chinese-taught program. Tuition and an exact application window are not present in the catalog attachment and remain unannounced here.",
        "重庆医科大学2026年来华留学本科官方专业目录列出康复治疗学，为五年制中文授课项目；目录附件未列学费和精确申请期，因此保持未公布。"
      ]
    }
  },
  {
    "s": "gap-wave4-cqmu-b-stomatology-bachelor",
    "u": "chongqing-medical-university",
    "ne": "Stomatology",
    "nz": "口腔医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "note": [
        "CQMU's official 2026 catalog confirms a five-year Chinese-taught Stomatology bachelor program for international students. Unlisted tuition and exact cycle dates remain explicitly unannounced.",
        "重庆医科大学2026年官方目录确认面向国际学生的五年制中文授课口腔医学本科；未列出的学费及精确周期日期保持未公布。"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-bjfu-forestry-bachelor-bachelor",
    "u": "beijing-forestry-university",
    "ne": "Forestry (Bachelor)",
    "nz": "林学（本科）",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        24800,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-bjfu-international-economics-trade-bachelor-bachelor",
    "u": "beijing-forestry-university",
    "ne": "International Economics and Trade (Bachelor)",
    "nz": "国际经济与贸易（本科）",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        24800,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-bjfu-landscape-architecture-bachelor-bachelor",
    "u": "beijing-forestry-university",
    "ne": "Landscape Architecture (Bachelor)",
    "nz": "风景园林（本科）",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        24800,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-depth-cnu-chinese-language-bachelor-bachelor",
    "u": "capital-normal-university",
    "ne": "Chinese Language (Bachelor)",
    "nz": "汉语言（本科）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-31"
  },
  {
    "s": "gap-wave5-depth-cnu-chinese-language-training-language",
    "u": "capital-normal-university",
    "ne": "Chinese Language Training Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31"
  },
  {
    "s": "gap-wave5-depth-cnu-preparatory-education-foundation",
    "u": "capital-normal-university",
    "ne": "Preparatory Education Program",
    "nz": "预科教育项目",
    "d": "foundation",
    "c": "humanities",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-31"
  },
  {
    "s": "gap-wave5-depth-cumtb-artificial-intelligence-bachelor-bachelor",
    "u": "china-university-of-mining-and-technology-beijing",
    "ne": "Artificial Intelligence (Bachelor)",
    "nz": "人工智能（本科）",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-31",
      "tu": [
        20600,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-depth-cumtb-computer-science-bachelor-bachelor",
    "u": "china-university-of-mining-and-technology-beijing",
    "ne": "Computer Science and Technology (Bachelor)",
    "nz": "计算机科学与技术（本科）",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-31",
      "tu": [
        20600,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-depth-cumtb-mining-engineering-bachelor-bachelor",
    "u": "china-university-of-mining-and-technology-beijing",
    "ne": "Mining Engineering (Bachelor)",
    "nz": "采矿工程（本科）",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-31",
      "tu": [
        20600,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-depth-cupb-chinese-language-one-year-2026-language",
    "u": "china-university-of-petroleum-beijing",
    "ne": "Chinese Language Program — One Academic Year",
    "nz": "汉语进修项目（一学年）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-31",
      "tu": [
        21000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-fjnu-computer-science-and-technology-bachelor-bachelor",
    "u": "fujian-normal-university",
    "ne": "Computer Science and Technology (Bachelor)",
    "nz": "计算机科学与技术（本科）",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-31",
      "tu": [
        16000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-fjnu-education-bachelor-bachelor",
    "u": "fujian-normal-university",
    "ne": "Education (Bachelor)",
    "nz": "教育学（本科）",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-31",
      "tu": [
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-fjnu-international-economics-and-trade-bachelor-bachelor",
    "u": "fujian-normal-university",
    "ne": "International Economics and Trade (Bachelor)",
    "nz": "国际经济与贸易（本科）",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-31",
      "tu": [
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave6-cjlu-electronic-information-engineering-bachelor-bachelor",
    "u": "china-jiliang-university",
    "ne": "Electronic Information Engineering",
    "nz": "电子信息工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31"
  },
  {
    "s": "gap-wave6-cueb-chinese-language-language",
    "u": "capital-university-of-economics-and-business",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31"
  },
  {
    "s": "gap-wave7-bipt-biological-pharmacy-bachelor-bachelor",
    "u": "beijing-institute-of-petrochemical-technology",
    "ne": "Biological Pharmacy (Bachelor's Program)",
    "nz": "生物制药本科项目",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-01",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave7-bipt-chinese-language-program-language",
    "u": "beijing-institute-of-petrochemical-technology",
    "ne": "Chinese Language Program",
    "nz": "汉语语言进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-08-01",
      "op": "2026-11-01",
      "cl": "2026-12-30",
      "tu": [
        16000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "BIPT's official 2026 international admission guide accepts non-Chinese applicants for Chinese-language study, sets annual tuition at CNY 16,000 and publishes a second application window from 1 November to 30 December 2026. The study duration is not specified.",
        "北石化2026来华留学生官方简章面向非中国籍申请人开设汉语语言项目，学费为每学年16000元，并公布2026年11月1日至12月30日的第二申请窗口；简章未明确学制。"
      ]
    }
  },
  {
    "s": "gap-wave7-bipt-robotics-engineering-bachelor-bachelor",
    "u": "beijing-institute-of-petrochemical-technology",
    "ne": "Robotics Engineering (Bachelor's Program)",
    "nz": "机器人工程本科项目",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-01",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave7-cad-art-theory-graduate-master",
    "u": "central-academy-of-drama",
    "ne": "Art Theory (International Graduate Program)",
    "nz": "艺术学理论国际研究生项目",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-cafa-art-theory-doctorate-doctorate",
    "u": "central-academy-of-fine-arts",
    "ne": "Art Theory (Doctoral Program)",
    "nz": "艺术学博士项目",
    "d": "doctorate",
    "c": "art-design",
    "l": "U",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-cafa-design-doctorate-doctorate",
    "u": "central-academy-of-fine-arts",
    "ne": "Design (Doctoral Program)",
    "nz": "设计学博士项目",
    "d": "doctorate",
    "c": "art-design",
    "l": "U",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave8-2-bwu-international-trade-economics-bachelor-bachelor",
    "u": "beijing-wuzi-university",
    "ne": "International Trade and Economics (Bachelor's Program)",
    "nz": "国际经济与贸易本科项目",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-02",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-2-bwu-logistics-management-bachelor-bachelor",
    "u": "beijing-wuzi-university",
    "ne": "Logistics Management (Bachelor's Program)",
    "nz": "物流管理本科项目",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-02",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-2-cuit-atmospheric-science-master-master",
    "u": "chengdu-university-of-information-technology",
    "ne": "Atmospheric Science (Master's Program)",
    "nz": "大气科学硕士项目",
    "d": "master",
    "c": "other",
    "l": "U",
    "m": 36,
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
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-2-cuit-chinese-language-culture-language",
    "u": "chengdu-university-of-information-technology",
    "ne": "Chinese Language and Culture Program",
    "nz": "汉语言文化进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "mx": 12,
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
        6000,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-bisu-english-translation-master-master",
    "u": "beijing-international-studies-university",
    "ne": "English Translation (Master's Program)",
    "nz": "英语笔译硕士项目",
    "d": "master",
    "c": "other",
    "l": "U",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-bisu-international-business-master-master",
    "u": "beijing-international-studies-university",
    "ne": "International Business (Master's Program)",
    "nz": "国际商务硕士项目",
    "d": "master",
    "c": "business",
    "l": "U",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-cqupt-computer-science-technology-master-master",
    "u": "chongqing-university-of-posts-and-telecommunications",
    "ne": "Computer Science and Technology (Master's Program)",
    "nz": "计算机科学与技术硕士项目",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-cqupt-information-communication-engineering-doctorate-doctorate",
    "u": "chongqing-university-of-posts-and-telecommunications",
    "ne": "Information and Communication Engineering (Doctoral Program)",
    "nz": "信息与通信工程博士项目",
    "d": "doctorate",
    "c": "engineering",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-cqupt-information-communication-engineering-master-master",
    "u": "chongqing-university-of-posts-and-telecommunications",
    "ne": "Information and Communication Engineering (Master's Program)",
    "nz": "信息与通信工程硕士项目",
    "d": "master",
    "c": "engineering",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-ecupl-chinese-language-training-language",
    "u": "east-china-university-of-political-science-and-law",
    "ne": "Chinese Language Training Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-02",
      "tu": [
        9400,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "vm-bnbu-communication-master",
    "u": "beijing-normal-hong-kong-baptist-university",
    "ne": "Master of Arts in Communication",
    "nz": "传播学文学硕士",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "m": 12,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-11-17",
      "note": [
        "Only explicitly reviewed dates and CNY fees are structured. Unknown fees and application charges remain null.",
        "仅结构化经明确复核的日期及人民币学费；未知学费及申请费保持空值。"
      ]
    }
  },
  {
    "s": "vm-caa-design-professional-master",
    "u": "china-academy-of-art",
    "ne": "Design (Professional Master)",
    "nz": "设计（专业学位硕士）",
    "d": "master",
    "c": "art-design",
    "l": "U",
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-11-16",
      "note": [
        "2026 historical reference only. No 2027 deadline or fee is inferred.",
        "仅2026历史参考，不推断2027日期或费用。"
      ]
    }
  },
  {
    "s": "vm-caa-drama-film-professional-master",
    "u": "china-academy-of-art",
    "ne": "Drama and Film (Professional Master)",
    "nz": "戏剧与影视（专业学位硕士）",
    "d": "master",
    "c": "art-design",
    "l": "U",
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-11-16",
      "note": [
        "2026 historical reference only. No 2027 deadline or fee is inferred.",
        "仅2026历史参考，不推断2027日期或费用。"
      ]
    }
  },
  {
    "s": "vm-caa-fine-arts-calligraphy-master",
    "u": "china-academy-of-art",
    "ne": "Fine Arts and Calligraphy (Professional Master)",
    "nz": "美术与书法（专业学位硕士）",
    "d": "master",
    "c": "art-design",
    "l": "U",
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-11-16",
      "note": [
        "2026 historical reference only. No 2027 deadline or fee is inferred.",
        "仅2026历史参考，不推断2027日期或费用。"
      ]
    }
  },
  {
    "s": "vm-cuc-art-studies-master",
    "u": "communication-university-of-china",
    "ne": "Art Studies (Academic Master)",
    "nz": "艺术学（学术硕士）",
    "d": "master",
    "c": "art-design",
    "l": "U",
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
      "cl": "2026-05-15",
      "tu": [
        35000,
        "academic-year",
        "reference"
      ],
      "note": [
        "2026 historical reference only. No 2027 deadline or fee is inferred.",
        "仅2026历史参考，不推断2027日期或费用。"
      ]
    }
  },
  {
    "s": "vm-cuc-design-professional-master",
    "u": "communication-university-of-china",
    "ne": "Design (Professional Master)",
    "nz": "设计（专业学位硕士）",
    "d": "master",
    "c": "art-design",
    "l": "U",
    "m": 24,
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-11-16",
      "cl": "2026-05-15",
      "tu": [
        35000,
        "academic-year",
        "reference"
      ],
      "note": [
        "2026 historical reference only. No 2027 deadline or fee is inferred.",
        "仅2026历史参考，不推断2027日期或费用。"
      ]
    }
  },
  {
    "s": "vm-cuc-drama-film-professional-master",
    "u": "communication-university-of-china",
    "ne": "Drama and Film (Professional Master)",
    "nz": "戏剧与影视（专业学位硕士）",
    "d": "master",
    "c": "art-design",
    "l": "U",
    "m": 24,
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-11-16",
      "cl": "2026-05-15",
      "tu": [
        35000,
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

export const PROGRAM_DETAIL_SHARD_22: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
