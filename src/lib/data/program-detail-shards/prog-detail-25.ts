import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 25 (140 programmes): first 140 remaining uncovered
 * official programmes at universities whose slug starts with s-z, sorted
 * ascending by programme slug.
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
  'HSK::HSK Level 5: 210 and HSKK Intermediate: 60.': t('HSK Level 5: 210 and HSKK Intermediate: 60', 'HSK五级210分且HSKK中级60分'),
  'HSK::HSK Level 3: 180; an HSKK score is also required for the International Chinese Language Education / Chinese Language and Literature one-semester track.': t('HSK Level 3: 180; an HSKK score is also required for the International Chinese Language Education / Chinese Language and Literature one-semester track', 'HSK三级180分；国际中文教育/汉语言文学一学期项目另须提供HSKK成绩'),
  'HSK::Level 5, 180; alternatively at least two years of Chinese-language study': t('HSK Level 5, 180; alternatively at least two years of Chinese-language study', 'HSK五级180分，或至少两年汉语学习经历'),
  'other::Professional-level English proficiency': t('Professional-level English proficiency', '具备专业水平的英语能力'),
  'HSK::Level 5': t('HSK Level 5', 'HSK五级'),
  'other::Chinese oral and English written/oral assessment; CSCA Chinese and Mathematics': t('Chinese oral and English written/oral assessment; CSCA Chinese and Mathematics', '中文口试及英文笔试/口试评估；CSCA中文与数学考核'),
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
  "shandong-university-of-traditional-chinese-medicine": {
    "en": "Shandong University of Traditional Chinese Medicine",
    "zh": "山东中医药大学",
    "ce": "Jinan",
    "cz": "济南"
  },
  "shanghai-conservatory-of-music": {
    "en": "Shanghai Conservatory of Music",
    "zh": "上海音乐学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-university-of-political-science-and-law": {
    "en": "Shanghai University of Political Science and Law",
    "zh": "上海政法学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-university-of-sport": {
    "en": "Shanghai University of Sport",
    "zh": "上海体育学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "zhejiang-chinese-medical-university": {
    "en": "Zhejiang Chinese Medical University",
    "zh": "浙江中医药大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "shanghai-lixin-university-of-accounting-and-finance": {
    "en": "Shanghai Lixin University of Accounting and Finance",
    "zh": "上海立信会计金融学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-ocean-university": {
    "en": "Shanghai Ocean University",
    "zh": "上海海洋大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "soochow-university": {
    "en": "Soochow University",
    "zh": "苏州大学",
    "ce": "Suzhou",
    "cz": "苏州"
  },
  "shanghai-university-of-electric-power": {
    "en": "Shanghai University of Electric Power",
    "zh": "上海电力大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "yangzhou-university": {
    "en": "Yangzhou University",
    "zh": "扬州大学",
    "ce": "Yangzhou",
    "cz": "扬州"
  },
  "zhejiang-university-of-science-and-technology": {
    "en": "Zhejiang University of Science and Technology",
    "zh": "浙江科技大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "shanghai-theatre-academy": {
    "en": "Shanghai Theatre Academy",
    "zh": "上海戏剧学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "tianjin-university-of-traditional-chinese-medicine": {
    "en": "Tianjin University of Traditional Chinese Medicine",
    "zh": "天津中医药大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "shanxi-university": {
    "en": "Shanxi University",
    "zh": "山西大学",
    "ce": "Taiyuan",
    "cz": "太原市"
  },
  "shenyang-normal-university": {
    "en": "Shenyang Normal University",
    "zh": "沈阳师范大学",
    "ce": "Shenyang",
    "cz": "沈阳市"
  },
  "tiangong-university": {
    "en": "Tiangong University",
    "zh": "天津工业大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "taiyuan-university-of-technology": {
    "en": "Taiyuan University of Technology",
    "zh": "太原理工大学",
    "ce": "Taiyuan",
    "cz": "太原市"
  },
  "shanghai-maritime-university": {
    "en": "Shanghai Maritime University",
    "zh": "上海海事大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "sichuan-international-studies-university": {
    "en": "Sichuan International Studies University",
    "zh": "四川外国语大学",
    "ce": "Chongqing",
    "cz": "重庆"
  },
  "university-of-jinan": {
    "en": "University of Jinan",
    "zh": "济南大学",
    "ce": "Jinan",
    "cz": "济南"
  },
  "university-of-shanghai-for-science-and-technology": {
    "en": "University of Shanghai for Science and Technology",
    "zh": "上海理工大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "zhejiang-gongshang-university": {
    "en": "Zhejiang Gongshang University",
    "zh": "浙江工商大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "zhejiang-sci-tech-university": {
    "en": "Zhejiang Sci-Tech University",
    "zh": "浙江理工大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "sichuan-normal-university": {
    "en": "Sichuan Normal University",
    "zh": "四川师范大学",
    "ce": "Chengdu",
    "cz": "成都"
  },
  "shenyang-pharmaceutical-university": {
    "en": "Shenyang Pharmaceutical University",
    "zh": "沈阳药科大学",
    "ce": "Shenyang",
    "cz": "沈阳市"
  },
  "tianjin-university-of-finance-and-economics": {
    "en": "Tianjin University of Finance and Economics",
    "zh": "天津财经大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "yantai-university": {
    "en": "Yantai University",
    "zh": "烟台大学",
    "ce": "Yantai",
    "cz": "烟台"
  },
  "zhejiang-university-of-finance-and-economics": {
    "en": "Zhejiang University of Finance and Economics",
    "zh": "浙江财经大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "shandong-university": {
    "en": "Shandong University",
    "zh": "山东大学",
    "ce": "Jinan",
    "cz": "济南"
  },
  "shanghai-international-studies-university": {
    "en": "Shanghai International Studies University",
    "zh": "上海外国语大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-normal-university": {
    "en": "Shanghai Normal University",
    "zh": "上海师范大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-university": {
    "en": "Shanghai University",
    "zh": "上海大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "southern-university-of-science-and-technology": {
    "en": "Southern University of Science and Technology",
    "zh": "南方科技大学",
    "ce": "Shenzhen",
    "cz": "深圳"
  },
  "wuhan-university-of-science-and-technology": {
    "en": "Wuhan University of Science and Technology",
    "zh": "武汉科技大学",
    "ce": "Wuhan",
    "cz": "武汉"
  },
  "zhongnan-university-of-economics-and-law": {
    "en": "Zhongnan University of Economics and Law",
    "zh": "中南财经政法大学",
    "ce": "Wuhan",
    "cz": "武汉"
  },
  "tianjin-normal-university": {
    "en": "Tianjin Normal University",
    "zh": "天津师范大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "sichuan-agricultural-university": {
    "en": "Sichuan Agricultural University",
    "zh": "四川农业大学",
    "ce": "Chengdu",
    "cz": "成都"
  },
  "yunnan-university": {
    "en": "Yunnan University",
    "zh": "云南大学",
    "ce": "Kunming",
    "cz": "昆明"
  },
  "shenyang-aerospace-university": {
    "en": "Shenyang Aerospace University",
    "zh": "沈阳航空航天大学",
    "ce": "Shenyang",
    "cz": "沈阳市"
  },
  "shandong-university-of-finance-and-economics": {
    "en": "Shandong University of Finance and Economics",
    "zh": "山东财经大学",
    "ce": "Jinan",
    "cz": "济南"
  },
  "shenzhen-technology-university": {
    "en": "Shenzhen Technology University",
    "zh": "深圳技术大学",
    "ce": "Shenzhen",
    "cz": "深圳"
  },
  "xian-university-of-technology": {
    "en": "Xi'an University of Technology",
    "zh": "西安理工大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "xian-international-studies-university": {
    "en": "Xi’an International Studies University",
    "zh": "西安外国语大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "wenzhou-university": {
    "en": "Wenzhou University",
    "zh": "温州大学",
    "ce": "Wenzhou",
    "cz": "温州"
  },
  "zhejiang-normal-university": {
    "en": "Zhejiang Normal University",
    "zh": "浙江师范大学",
    "ce": "Jinhua",
    "cz": "金华"
  },
  "shanxi-university-of-chinese-medicine": {
    "en": "Shanxi University of Chinese Medicine",
    "zh": "山西中医药大学",
    "ce": "Jinzhong",
    "cz": "晋中"
  },
  "xinjiang-university": {
    "en": "Xinjiang University",
    "zh": "新疆大学",
    "ce": "Urumqi",
    "cz": "乌鲁木齐"
  },
  "shanghai-university-of-international-business-and-economics": {
    "en": "Shanghai University of International Business and Economics",
    "zh": "上海对外经贸大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "yunnan-university-of-finance-and-economics": {
    "en": "Yunnan University of Finance and Economics",
    "zh": "云南财经大学",
    "ce": "Kunming",
    "cz": "昆明"
  },
  "wuhan-textile-university": {
    "en": "Wuhan Textile University",
    "zh": "武汉纺织大学",
    "ce": "Wuhan",
    "cz": "武汉"
  },
  "shandong-normal-university": {
    "en": "Shandong Normal University",
    "zh": "山东师范大学",
    "ce": "Jinan",
    "cz": "济南"
  },
  "shihezi-university": {
    "en": "Shihezi University",
    "zh": "石河子大学",
    "ce": "Shihezi",
    "cz": "石河子"
  },
  "shaanxi-normal-university": {
    "en": "Shaanxi Normal University",
    "zh": "陕西师范大学",
    "ce": "Xi'an",
    "cz": "西安"
  }
}

const FACTS: Fact[] = [
  {
    "s": "gap-mve-ecma-sdutcm-tcm-bachelor-bachelor",
    "u": "shandong-university-of-traditional-chinese-medicine",
    "ne": "Traditional Chinese Medicine",
    "nz": "中医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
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
        23000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-shcm-art-theory-doctorate-doctorate",
    "u": "shanghai-conservatory-of-music",
    "ne": "Art Theory",
    "nz": "艺术学理论",
    "d": "doctorate",
    "c": "art-design",
    "l": "U",
    "m": 36,
    "mx": 72,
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
        48000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-shcm-music-therapy-master-master",
    "u": "shanghai-conservatory-of-music",
    "ne": "Music Therapy",
    "nz": "音乐治疗",
    "d": "master",
    "c": "art-design",
    "l": "U",
    "m": 36,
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
        40000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-shupl-iclte-bachelor-bachelor",
    "u": "shanghai-university-of-political-science-and-law",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-05",
      "tu": [
        21500,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-sus-sport-rehabilitation-doctorate-doctorate",
    "u": "shanghai-university-of-sport",
    "ne": "Sport Rehabilitation",
    "nz": "运动康复学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-05",
      "op": "2026-01-01",
      "cl": "2026-05-30",
      "note": [
        "The official international doctorate table lists Sport Rehabilitation, confirms the four-year Chinese-language doctoral route and the closed May 30 deadline.",
        "国际博士官方表列出运动康复学，确认中文授课四年制博士及已截止的5月30日申请日期。"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-sus-traditional-chinese-sports-master-master",
    "u": "shanghai-university-of-sport",
    "ne": "Traditional Chinese Sports",
    "nz": "民族传统体育学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-05",
      "op": "2026-01-01",
      "cl": "2026-05-30",
      "note": [
        "The official 2026 international graduate catalogue lists a three-year Chinese-taught master's in Traditional Chinese Sports and the January 1–May 30 application window.",
        "2026国际研究生官方目录列出中文授课民族传统体育学三年制硕士，申请期为1月1日至5月30日。"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-zcmu-chinese-medicine-bachelor-bachelor",
    "u": "zhejiang-chinese-medical-university",
    "ne": "Chinese Medicine",
    "nz": "中医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-05",
      "tu": [
        25000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-zcmu-pharmacy-bachelor-bachelor",
    "u": "zhejiang-chinese-medical-university",
    "ne": "Pharmacy",
    "nz": "药学",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-05",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-lixin-chinese-literature-bachelor-bachelor",
    "u": "shanghai-lixin-university-of-accounting-and-finance",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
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
      "it": "other",
      "va": "2026-08-03",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-lixin-chinese-semester-language",
    "u": "shanghai-lixin-university-of-accounting-and-finance",
    "ne": "Chinese Language Program — One Semester",
    "nz": "汉语进修项目（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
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
        6400,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-shou-chinese-foundation-foundation",
    "u": "shanghai-ocean-university",
    "ne": "Chinese Preparatory Route for Bachelor's Applicants",
    "nz": "本科汉语预科项目",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "cl": "2026-05-30",
      "note": [
        "SHOU's 2026 guide allows eligible bachelor applicants to take a Chinese preparatory route and explicitly describes a one-year 1+4 scholarship pathway.",
        "上海海洋大学2026年指南允许符合条件的本科申请人修读汉语预科，并明确说明一年制1+4奖学金路径。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-shou-long-chinese-language",
    "u": "shanghai-ocean-university",
    "ne": "Long-term Chinese Language Program",
    "nz": "长期汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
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
        "The official program page describes semester-based long-term Chinese study for international applicants and states June 30 for autumn applications.",
        "官方项目页说明面向国际申请人的学期制长期汉语学习，并公布秋季申请截止日为6月30日。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-suda-iclt-one-year-language",
    "u": "soochow-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Year Study",
    "nz": "国际中文教师奖学金一学年研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 11,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "cl": "2026-05-15",
      "note": [
        "Soochow University's official 2026 guide confirms an 11-month one-year study route for international applicants; the September intake deadline has passed.",
        "苏州大学2026年官方指南确认面向国际申请人的11个月一学年研修，九月入学申请已截止。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-suda-long-chinese-semester-language",
    "u": "soochow-university",
    "ne": "Long-term Chinese Language Program — One Semester",
    "nz": "长期汉语进修（一学期）",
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
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-10",
      "op": "2026-04-01",
      "cl": "2026-09-30",
      "tu": [
        8500,
        "semester",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "The official 2026 notice publishes the semester dates, CNY 8,500 tuition, a CNY 500 application fee and a September 30, 2026 deadline.",
        "苏州大学2026年官方通知公布长期汉语一学期项目、8500元学费、500元报名费及2026年9月30日截止日期。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-suda-long-chinese-year-language",
    "u": "soochow-university",
    "ne": "Long-term Chinese Language Program — One Academic Year",
    "nz": "长期汉语进修（一学年）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-10",
      "op": "2026-04-01",
      "cl": "2026-09-30",
      "tu": [
        17000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "The official long-term Chinese notice lists the academic-year option, CNY 17,000 tuition, a CNY 500 application fee and a September 30, 2026 deadline.",
        "官方长期汉语通知列出一学年选项、17000元学费、500元报名费及2026年9月30日截止日期。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-suep-control-science-master-master",
    "u": "shanghai-university-of-electric-power",
    "ne": "Control Science and Engineering",
    "nz": "控制科学与工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 30,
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
        29000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-suep-electrical-engineering-doctorate-doctorate",
    "u": "shanghai-university-of-electric-power",
    "ne": "Electrical Engineering",
    "nz": "电气工程博士",
    "d": "doctorate",
    "c": "engineering",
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
      "tu": [
        38000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-suep-english-translation-master-master",
    "u": "shanghai-university-of-electric-power",
    "ne": "English Translation",
    "nz": "英语笔译",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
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
        25000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-suep-power-engineering-master-master",
    "u": "shanghai-university-of-electric-power",
    "ne": "Power Engineering and Engineering Thermophysics",
    "nz": "动力工程及工程热物理",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 30,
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
        29000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-yzu-tcsol-bachelor-bachelor",
    "u": "yangzhou-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育本科",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "cl": "2026-05-30",
      "note": [
        "YZU's official curriculum confirms a four-year Chinese-taught TCSOL bachelor's program designed for international students.",
        "扬州大学官方培养方案确认四年制中文授课汉语国际教育本科，课程面向国际学生培养目标。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-zust-iclt-master-master",
    "u": "zhejiang-university-of-science-and-technology",
    "ne": "Master of International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-10",
    "lr": [
      [
        "HSK",
        "HSK Level 5: 210 and HSKK Intermediate: 60."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-10",
      "cl": "2026-05-15",
      "note": [
        "The official ZUST guide confirms a two-academic-year master's scholarship route beginning September 2026.",
        "浙科大官方指南确认2026年9月入学、奖学金期限两学年的国际中文教育硕士。"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-zust-iclt-semester-language",
    "u": "zhejiang-university-of-science-and-technology",
    "ne": "International Chinese Language Education — One-Semester Study",
    "nz": "国际中文教育一学期研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-10",
    "lr": [
      [
        "HSK",
        "HSK Level 3: 180; an HSKK score is also required for the International Chinese Language Education / Chinese Language and Literature one-semester track."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-08-10",
      "cl": "2026-10-31",
      "note": [
        "ZUST confirms a five-month semester route. The March 2027 intake remains open until October 31, 2026.",
        "浙科大确认五个月的一学期研修；2027年3月入学申请截至2026年10月31日。"
      ]
    }
  },
  {
    "s": "gap-mve-root-sta-acting-bachelor-bachelor",
    "u": "shanghai-theatre-academy",
    "ne": "Acting (Theatre and Film)",
    "nz": "表演（戏剧影视）",
    "d": "bachelor",
    "c": "art-design",
    "l": "U",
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
        36000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-root-sta-chinese-language-semester-language",
    "u": "shanghai-theatre-academy",
    "ne": "Chinese Language Semester Program",
    "nz": "汉语生学期项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": {
      "ay": "2025-2026",
      "st": "stale",
      "ds": "not-announced",
      "it": "spring",
      "va": "2026-08-05",
      "tu": [
        9000,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-root-sta-dance-chinese-bachelor-bachelor",
    "u": "shanghai-theatre-academy",
    "ne": "Dance Performance (Chinese Dance)",
    "nz": "舞蹈表演（中国舞）",
    "d": "bachelor",
    "c": "other",
    "l": "U",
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
        48000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-root-sta-digital-media-art-bachelor-bachelor",
    "u": "shanghai-theatre-academy",
    "ne": "Digital Media Art",
    "nz": "数字媒体艺术",
    "d": "bachelor",
    "c": "art-design",
    "l": "U",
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
        36000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-root-sta-directing-bachelor-bachelor",
    "u": "shanghai-theatre-academy",
    "ne": "Theatre and Film Directing",
    "nz": "戏剧影视导演",
    "d": "bachelor",
    "c": "art-design",
    "l": "U",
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
        36000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-tjutcm-international-chinese-education-master-master",
    "u": "tianjin-university-of-traditional-chinese-medicine",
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
      "it": "autumn",
      "va": "2026-08-03",
      "tu": [
        31000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-sxu-chinese-language-language",
    "u": "shanxi-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-06-15",
      "note": [
        "The official source explicitly lists Chinese Language Program for international applicants. The same source states teaching language: Chinese; duration: September 2026 to July 2027; verified deadline: 2026-06-15.",
        "官方来源明确列出面向国际申请人的汉语进修项目。同一来源注明授课语言：Chinese；学制：September 2026 to July 2027；已核实截止日期：2026-06-15。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-sxu-foundation-foundation",
    "u": "shanxi-university",
    "ne": "1+4 International Student Foundation Program",
    "nz": "1+4国际学生预科项目",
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
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        5000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-synu-four-week-chinese-study-other",
    "u": "shenyang-normal-university",
    "ne": "Four-week Chinese Language Study",
    "nz": "四周汉语研修",
    "d": "other",
    "c": "chinese-education",
    "l": "C",
    "m": 1,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-08-04",
      "cl": "2026-09-15",
      "note": [
        "The official source explicitly lists Four-week Chinese Language Study for international applicants. The same source states teaching language: Chinese; duration: 4 weeks; verified deadline: 2026-09-15.",
        "官方来源明确列出面向国际申请人的四周汉语研修。同一来源注明授课语言：Chinese；学制：4 weeks；已核实截止日期：2026-09-15。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-synu-international-chinese-education-bachelor-bachelor",
    "u": "shenyang-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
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
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly lists International Chinese Language Education for international applicants. The same source states teaching language: Chinese; duration: 4 academic years; verified deadline: 2026-05-15.",
        "官方来源明确列出面向国际申请人的国际中文教育。同一来源注明授课语言：Chinese；学制：4 academic years；已核实截止日期：2026-05-15。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-synu-international-chinese-education-master-master",
    "u": "shenyang-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "mx": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly lists International Chinese Language Education for international applicants. The same source states teaching language: Chinese; duration: 3 academic years; scholarship funds 2 years; verified deadline: 2026-05-15.",
        "官方来源明确列出面向国际申请人的国际中文教育。同一来源注明授课语言：Chinese；学制：3 academic years; scholarship funds 2 years；已核实截止日期：2026-05-15。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-synu-one-year-chinese-study-language",
    "u": "shenyang-normal-university",
    "ne": "One-academic-year Chinese Language Study",
    "nz": "一学年汉语研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 11,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly lists One-academic-year Chinese Language Study for international applicants. The same source states teaching language: Chinese; duration: 11 months; verified deadline: 2026-05-15.",
        "官方来源明确列出面向国际申请人的一学年汉语研修。同一来源注明授课语言：Chinese；学制：11 months；已核实截止日期：2026-05-15。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-tgu-artificial-intelligence-bachelor-bachelor",
    "u": "tiangong-university",
    "ne": "Artificial Intelligence",
    "nz": "人工智能",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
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
      "cl": "2026-03-01",
      "note": [
        "The official source explicitly lists Artificial Intelligence for international applicants. The same source states teaching language: English; duration: 4 academic years; verified deadline: 2026-03-01.",
        "官方来源明确列出面向国际申请人的人工智能。同一来源注明授课语言：English；学制：4 academic years；已核实截止日期：2026-03-01。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-tgu-chinese-language-general-scholar-language",
    "u": "tiangong-university",
    "ne": "Chinese Language General Scholar",
    "nz": "汉语普通进修生",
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
      "it": "other",
      "va": "2026-08-04",
      "tu": [
        16000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-tgu-performance-model-bachelor-bachelor",
    "u": "tiangong-university",
    "ne": "Performance (Fashion Modeling)",
    "nz": "表演（服装表演）",
    "d": "bachelor",
    "c": "other",
    "l": "U",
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
      "cl": "2026-03-01",
      "note": [
        "The official source explicitly lists Performance (Fashion Modeling) for international applicants. The same source states teaching language: English; duration: 4 academic years; verified deadline: 2026-03-01.",
        "官方来源明确列出面向国际申请人的表演（服装表演）。同一来源注明授课语言：English；学制：4 academic years；已核实截止日期：2026-03-01。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-tyut-chemical-engineering-doctorate-doctorate",
    "u": "taiyuan-university-of-technology",
    "ne": "Chemical Engineering and Technology",
    "nz": "化学工程与技术",
    "d": "doctorate",
    "c": "engineering",
    "l": "U",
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
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-tyut-foundation-foundation",
    "u": "taiyuan-university-of-technology",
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
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        6000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-tyut-mechanical-engineering-master-master",
    "u": "taiyuan-university-of-technology",
    "ne": "Mechanical Engineering",
    "nz": "机械工程",
    "d": "master",
    "c": "engineering",
    "l": "U",
    "m": 36,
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
        12000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-tyut-teaching-chinese-bachelor-bachelor",
    "u": "taiyuan-university-of-technology",
    "ne": "Teaching Chinese to Speakers of Other Languages",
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
        10000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-shmtu-logistics-management-bachelor-2026-bachelor",
    "u": "shanghai-maritime-university",
    "ne": "Logistics Management",
    "nz": "物流管理",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-prog-shmtu-traffic-engineering-bachelor-2026-bachelor",
    "u": "shanghai-maritime-university",
    "ne": "Traffic Engineering",
    "nz": "交通工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-prog-shmtu-transportation-bachelor-2026-bachelor",
    "u": "shanghai-maritime-university",
    "ne": "Communications and Transportation",
    "nz": "交通运输",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-prog-sisu-chinese-language-2026-2027-language",
    "u": "sichuan-international-studies-university",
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
      "ds": "published",
      "it": "spring",
      "va": "2026-08-02",
      "cl": "2027-03-30",
      "note": [
        "The current 2026–2027 guide explicitly accepts non-Chinese citizens aged 18–60 for semester, academic-year and short-term Chinese programs. November 2026 and March/May 2027 intakes remain open as of the check date.",
        "2026-2027官方简章明确面向18至60岁的非中国籍申请人，提供一学期、一学年和短期汉语项目；截至核查日，2026年11月及2027年3月、5月入学仍可申请。"
      ]
    }
  },
  {
    "s": "gap-prog-ujn-chinese-language-culture-language",
    "u": "university-of-jinan",
    "ne": "Chinese Language and Culture Program",
    "nz": "汉语语言文化项目",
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
      "it": "other",
      "va": "2026-08-02",
      "tu": [
        14000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-usst-chinese-language-preparatory-2026-foundation",
    "u": "university-of-shanghai-for-science-and-technology",
    "ne": "Chinese Language Preparatory Program",
    "nz": "汉语预科项目",
    "d": "foundation",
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
      "ds": "published",
      "it": "spring",
      "va": "2026-08-02",
      "cl": "2026-12-30",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ],
      "note": [
        "USST's official 2026 FAQ explicitly describes the self-funded Chinese Language Preparatory Program for international students, with semester/year options and an open 30 December 2026 deadline for the spring 2027 intake.",
        "上理工2026官方FAQ明确该自费汉语预科面向国际学生，可按学期或学年学习；2027春季入学截至2026年12月30日，当前仍可申请。"
      ]
    }
  },
  {
    "s": "gap-prog-zjgsu-chinese-language-culture-2026-language",
    "u": "zhejiang-gongshang-university",
    "ne": "Chinese Language and Culture Program",
    "nz": "汉语语言文化项目",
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
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "cl": "2026-05-01",
      "note": [
        "The official international education page describes one-semester and one-year Chinese language and culture study for non-Chinese citizens aged 18–60.",
        "国际教育学院官方页面明确项目面向18至60岁的非中国籍人士，可选择一学期或一学年。"
      ]
    }
  },
  {
    "s": "gap-prog-zstu-chinese-language-literature-bachelor-bachelor",
    "u": "zhejiang-sci-tech-university",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-prog-zstu-chinese-language-nondegree-language",
    "u": "zhejiang-sci-tech-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 4,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-remaining-sicnu-b-tcsol-bachelor",
    "u": "sichuan-normal-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "U",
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
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-remaining-syphu-b-pharmacy-bachelor",
    "u": "shenyang-pharmaceutical-university",
    "ne": "Pharmacy",
    "nz": "药学",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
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
        25000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-remaining-tjufe-b-international-economics-trade-china-commerce-bachelor",
    "u": "tianjin-university-of-finance-and-economics",
    "ne": "International Economics and Trade (China Economy and Commerce)",
    "nz": "国际经济与贸易（中国经济通商）",
    "d": "bachelor",
    "c": "business",
    "l": "U",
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
        16600,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-remaining-ytu-nondegree-chinese-language-spring-2026-language",
    "u": "yantai-university",
    "ne": "Non-degree Chinese Language Program",
    "nz": "非学历汉语言项目",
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
        "The official Spring 2026 guide explicitly includes a non-degree Chinese language program for international applicants with a high-school-level qualification and no language prerequisite. The spring intake is retained only as a closed historical reference.",
        "The official Spring 2026 guide explicitly includes a non-degree Chinese language program for international applicants with a high-school-level qualification and no language prerequisite. The spring intake is retained only as a closed historical reference."
      ]
    }
  },
  {
    "s": "gap-remaining-zufe-b-finance-bachelor",
    "u": "zhejiang-university-of-finance-and-economics",
    "ne": "Finance",
    "nz": "金融学",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2025-2026",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "note": [
        "The official Study at ZUFE page describes Finance as an international undergraduate program recruiting students worldwide. The official application page still exposes the 2025 application bulletin, which is retained only as a closed historical reference; unverified dynamic fields are left unannounced.",
        "The official Study at ZUFE page describes Finance as an international undergraduate program recruiting students worldwide. The official application page still exposes the 2025 application bulletin, which is retained only as a closed historical reference; unverified dynamic fields are left unannounced."
      ]
    }
  },
  {
    "s": "gap-sdu-2026-master-icle-master",
    "u": "shandong-university",
    "ne": "Master of International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "a": true,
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
        22000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-shisu-2026-bachelor-tcsol-bachelor",
    "u": "shanghai-international-studies-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25"
  },
  {
    "s": "gap-shisu-2026-master-icle-master",
    "u": "shanghai-international-studies-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 5, 180; alternatively at least two years of Chinese-language study"
      ],
      [
        "other",
        "Professional-level English proficiency"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-04-30",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 800,
      "note": [
        "Closed 2026 autumn round. The master catalogue confirms HSK 5 (180) or two years of Chinese study, professional English, CNY 26,000 annual tuition and a CNY 800 fee.",
        "2026年秋季轮次已关闭。硕士目录确认HSK五级180分或两年汉语学习经历、专业英语能力、学费26,000元/年及报名费800元。"
      ]
    }
  },
  {
    "s": "gap-shnu-2026-master-icle-master",
    "u": "shanghai-normal-university",
    "ne": "Master of International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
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
        "A two-year master's program in international Chinese-language education with an official international scholarship route.",
        "具有官方国际中文教师奖学金申请路线的两年制国际中文教育硕士项目。"
      ]
    }
  },
  {
    "s": "gap-shnu-2026-one-year-chinese-literature-language",
    "u": "shanghai-normal-university",
    "ne": "One-year Chinese Language and Literature Study",
    "nz": "汉语言文学一年研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 11,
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
        "An eleven-month Chinese-language and literature study route for international scholarship applicants.",
        "面向国际奖学金申请人的 11 个月汉语言文学研修项目。"
      ]
    }
  },
  {
    "s": "gap-shu-2026-bachelor-icle-bachelor",
    "u": "shanghai-university",
    "ne": "Bachelor of International Chinese Language Education",
    "nz": "国际中文教育本科",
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
      "cl": "2026-05-15",
      "note": [
        "A four-year undergraduate program in international Chinese-language education documented in the university's official 2026 guide.",
        "上海大学官方 2026 年简章确认的四年制国际中文教育本科项目。"
      ]
    }
  },
  {
    "s": "gap-shu-2026-master-icle-master",
    "u": "shanghai-university",
    "ne": "Master of International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "a": true,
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
        "A two-year master's in international Chinese-language education documented in Shanghai University's official 2026 guide. Official-source review 2026-08-26. Historical cycle only: the deadline has passed and no later deadline is inferred. Funding note: full tuition under scholarship. Official route requirements: Bachelor's degree; HSK 5 score 210; HSKK Intermediate score 60; two academic recommendations.",
        "上海大学官方 2026 年简章确认的两年制国际中文教育硕士项目。"
      ]
    }
  },
  {
    "s": "gap-sparse-depth-0808-sustech-bioinformatics-bachelor-bachelor",
    "u": "southern-university-of-science-and-technology",
    "ne": "Bioinformatics",
    "nz": "生物信息学",
    "d": "bachelor",
    "c": "science",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-08"
  },
  {
    "s": "gap-sparse-depth-0808-sustech-chemistry-bachelor-bachelor",
    "u": "southern-university-of-science-and-technology",
    "ne": "Chemistry",
    "nz": "化学",
    "d": "bachelor",
    "c": "science",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-08"
  },
  {
    "s": "gap-sparse-depth-0808-sustech-computer-science-and-technology-bachelor-bachelor",
    "u": "southern-university-of-science-and-technology",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-08"
  },
  {
    "s": "gap-sparse-depth-0808-wust-international-business-administration-bachelor-bachelor",
    "u": "wuhan-university-of-science-and-technology",
    "ne": "International Business Administration",
    "nz": "国际工商管理",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-08"
  },
  {
    "s": "gap-sparse-depth-0808-zuel-chinese-language-language",
    "u": "zhongnan-university-of-economics-and-law",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 12,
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
        16000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-tjnu-2026-doctor-icle-doctorate",
    "u": "tianjin-normal-university",
    "ne": "Doctor of International Chinese Language Education",
    "nz": "国际中文教育博士",
    "d": "doctorate",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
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
        "A four-year doctoral program in international Chinese-language education for qualified international applicants.",
        "面向符合条件国际申请人的四年制国际中文教育博士项目。"
      ]
    }
  },
  {
    "s": "gap-tjnu-2026-master-icle-master",
    "u": "tianjin-normal-university",
    "ne": "Master of International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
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
        "A two-year master's degree in international Chinese-language education documented in TJNU's official scholarship guide.",
        "天津师范大学官方奖学金简章确认的两年制国际中文教育硕士项目。"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-sicau-chinese-language-literature-bachelor-bachelor",
    "u": "sichuan-agricultural-university",
    "ne": "Chinese Language and Literature (Bachelor)",
    "nz": "汉语言文学（本科）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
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
        12000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-sicau-chinese-language-program-language",
    "u": "sichuan-agricultural-university",
    "ne": "Chinese Language Learning Program",
    "nz": "汉语学习项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "a": true,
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
        12000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-sicau-international-doctoral-programs-2026-doctorate",
    "u": "sichuan-agricultural-university",
    "ne": "International Doctoral Degree Programs 2026",
    "nz": "2026年国际博士学位项目",
    "d": "doctorate",
    "c": "other",
    "l": "U",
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
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-sicau-international-master-programs-2026-master",
    "u": "sichuan-agricultural-university",
    "ne": "International Master's Degree Programs 2026",
    "nz": "2026年国际硕士学位项目",
    "d": "master",
    "c": "other",
    "l": "U",
    "m": 36,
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
        16000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-ynu-ecology-doctorate-doctorate",
    "u": "yunnan-university",
    "ne": "Ecology (Doctorate)",
    "nz": "生态学（博士）",
    "d": "doctorate",
    "c": "other",
    "l": "U",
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
        10000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-ynu-finance-bachelor-bachelor",
    "u": "yunnan-university",
    "ne": "Finance (Bachelor)",
    "nz": "金融学（本科）",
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
        10000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-ynu-international-chinese-education-master-master",
    "u": "yunnan-university",
    "ne": "International Chinese Language Education (Master)",
    "nz": "国际中文教育（硕士）",
    "d": "master",
    "c": "chinese-education",
    "l": "U",
    "m": 36,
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
        9000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-sau-b-aeronautical-engineering-bachelor",
    "u": "shenyang-aerospace-university",
    "ne": "Aeronautical Engineering",
    "nz": "航空工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-sau-b-computer-science-and-technology-bachelor",
    "u": "shenyang-aerospace-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-sau-b-international-economics-and-trade-bachelor",
    "u": "shenyang-aerospace-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-sdufe-chinese-language-program-language",
    "u": "shandong-university-of-finance-and-economics",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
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
        7000,
        "program",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-sztu-cs-chinese-bachelor-bachelor",
    "u": "shenzhen-technology-university",
    "ne": "Computer Science and Technology (Chinese-taught Bachelor)",
    "nz": "计算机科学与技术（中文授课本科）",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        28000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-xaut-b-international-undergraduate-bachelor",
    "u": "xian-university-of-technology",
    "ne": "International Undergraduate Degree Programs",
    "nz": "国际学生本科项目",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-xaut-d-international-doctoral-doctorate",
    "u": "xian-university-of-technology",
    "ne": "International Doctoral Degree Programs",
    "nz": "国际学生博士项目",
    "d": "doctorate",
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
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        28000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-xaut-m-international-postgraduate-master",
    "u": "xian-university-of-technology",
    "ne": "International Master's Degree Programs",
    "nz": "国际学生硕士项目",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-xisu-b-international-economics-and-trade-bachelor",
    "u": "xian-international-studies-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "U",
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
        16000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-xisu-b-russian-bachelor",
    "u": "xian-international-studies-university",
    "ne": "Russian",
    "nz": "俄语",
    "d": "bachelor",
    "c": "other",
    "l": "U",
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
        16000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-xisu-foundation-pre-university-foundation",
    "u": "xian-international-studies-university",
    "ne": "Pre-University Foundation Program",
    "nz": "本科预科项目",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "m": 12,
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
    "s": "gap-wave3-xisu-language-general-chinese-language",
    "u": "xian-international-studies-university",
    "ne": "General Chinese Language Program",
    "nz": "普通汉语进修项目",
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
      "it": "spring",
      "va": "2026-07-30",
      "tu": [
        14600,
        "academic-year",
        "reference"
      ],
      "note": [
        "Official program reference: one semester or longer; 20 periods/week (45 minutes each). The reference table lists CNY 7,300 tuition, 400 registration and 500 insurance per semester, or 14,600 tuition, 600 registration and 1,000 insurance per academic year. December 20 is the recurring spring deadline without a stated year. English text explicitly dates spring teaching to 2026; Chinese text dates autumn teaching to September 2026–January/July 2027. These do not confirm the Spring 2027 teaching calendar, exact application dates or current fees. Application opening is unannounced; age 16–60 has a documented older-applicant health/guarantor exception. Contact admission@xisu.edu.cn.",
        "官网项目参考：一学期及以上；每周20课时，每课时45分钟。费用表列出学费7300元、报名注册费400元、保险500元/学期；一学年分别为14600、600、1000元。春季12月20日截止为未注明年份的常年规则。英文春季教学日程明确为2026年；中文秋季教学日程为2026年9月至2027年1月或7月，均不能证明2027春季日程、精确申请日期或当期费用。开放日期未公布；16–60岁规则同时列有高龄申请者健康证明和担保例外。联系：admission@xisu.edu.cn。"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-tjnu-computer-science-bachelor-bachelor",
    "u": "tianjin-normal-university",
    "ne": "Computer Science and Technology (Bachelor)",
    "nz": "计算机科学与技术（本科）",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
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
        17800,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-tjnu-foundation-one-year-foundation",
    "u": "tianjin-normal-university",
    "ne": "International Foundation Program",
    "nz": "国际学生预科项目",
    "d": "foundation",
    "c": "other",
    "l": "U",
    "m": 12,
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
        17800,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-tjnu-long-term-chinese-language-language",
    "u": "tianjin-normal-university",
    "ne": "Long-term Chinese Language Study",
    "nz": "长期汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "mx": 6,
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
        7800,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-wzu-chinese-language-literature-bachelor-bachelor",
    "u": "wenzhou-university",
    "ne": "Chinese Language and Literature (Bachelor)",
    "nz": "汉语言文学（本科）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "op": "2026-03-01",
      "cl": "2026-06-30",
      "note": [
        "Wenzhou University's official international admissions materials list Chinese Language and Literature among the majors available to international students. The 2026 application window is closed; program-specific language, duration and tuition are not guessed.",
        "温州大学官方国际招生材料将汉语言文学列入国际学生可选专业。2026年申请期现已关闭；本记录不猜测专业对应的授课语言、学制和学费。"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-wzu-computer-science-technology-bachelor-bachelor",
    "u": "wenzhou-university",
    "ne": "Computer Science and Technology (Bachelor)",
    "nz": "计算机科学与技术（本科）",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "op": "2026-03-01",
      "cl": "2026-06-30",
      "note": [
        "Wenzhou University's official international admissions materials list Computer Science and Technology among the majors available to international students. The 2026 application window ran from 3 March to 30 June and is closed; program-specific language, duration and tuition are not inferred here.",
        "温州大学官方国际招生材料将计算机科学与技术列入国际学生可选专业。2026年申请期为3月3日至6月30日，现已关闭；本记录不推断专业对应的授课语言、学制和学费。"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-wzu-international-economics-trade-bachelor-bachelor",
    "u": "wenzhou-university",
    "ne": "International Economics and Trade (Bachelor)",
    "nz": "国际经济与贸易（本科）",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "op": "2026-03-01",
      "cl": "2026-06-30",
      "note": [
        "Wenzhou University's official international admissions materials list International Economics and Trade among the majors available to international students. The 2026 application window closed on 30 June; program-specific language, duration and tuition remain unannounced in this record.",
        "温州大学官方国际招生材料将国际经济与贸易列入国际学生可选专业。2026年申请期已于6月30日关闭；本记录对专业对应的授课语言、学制和学费保持未公布状态。"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-zjnu-chinese-language-culture-language",
    "u": "zhejiang-normal-university",
    "ne": "Chinese Language and Culture",
    "nz": "汉语言与中国文化进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "a": true,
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
        14000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-medicine-sxtcm-acupuncture-massage-bachelor-bachelor",
    "u": "shanxi-university-of-chinese-medicine",
    "ne": "Acupuncture and Massage (Bachelor)",
    "nz": "针灸推拿学（本科）",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "m": 60,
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
      "op": "2026-03-01",
      "cl": "2026-07-31",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The official 2026 international-student brochure explicitly lists Acupuncture and Massage as a five-year undergraduate major, with tuition of RMB 21,000 per academic year. The verified application window runs from 1 March through 31 July 2026.",
        "???????2026?????????????????????????????21000??????????2026?3?1??7?31??"
      ]
    }
  },
  {
    "s": "gap-wave4-medicine-sxtcm-acupuncture-tuina-master-master",
    "u": "shanxi-university-of-chinese-medicine",
    "ne": "Acupuncture and Tuina (Master)",
    "nz": "针灸推拿学（硕士）",
    "d": "master",
    "c": "other",
    "l": "U",
    "m": 36,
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
      "op": "2026-03-01",
      "cl": "2026-07-31",
      "tu": [
        22000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The official 2026 international-student brochure lists Acupuncture and Tuina as a three-year master program and sets master tuition at RMB 22,000 per academic year. The application deadline is 31 July 2026.",
        "??2026???????????????????????????????22000????????2026?7?31??"
      ]
    }
  },
  {
    "s": "gap-wave4-medicine-sxtcm-pharmacy-bachelor-bachelor",
    "u": "shanxi-university-of-chinese-medicine",
    "ne": "Pharmacy (Bachelor)",
    "nz": "药学（本科）",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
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
      "op": "2026-03-01",
      "cl": "2026-07-31",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The university-issued 2026 international admissions brochure lists Pharmacy as a four-year undergraduate program and sets undergraduate tuition at RMB 21,000 per academic year. Applications are accepted through 31 July 2026.",
        "??2026???????????????????????????21000??????2026?7?31??"
      ]
    }
  },
  {
    "s": "gap-wave4-medicine-syphu-medicinal-chemistry-master-master",
    "u": "shenyang-pharmaceutical-university",
    "ne": "Medicinal Chemistry (Master)",
    "nz": "药物化学（硕士）",
    "d": "master",
    "c": "science",
    "l": "U",
    "m": 36,
    "a": true,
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
        33000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-medicine-syphu-pharmaceutics-master-master",
    "u": "shenyang-pharmaceutical-university",
    "ne": "Pharmaceutics (Master)",
    "nz": "药剂学（硕士）",
    "d": "master",
    "c": "other",
    "l": "U",
    "m": 36,
    "a": true,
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
        33000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-west-xju-international-economics-trade-bachelor-bachelor",
    "u": "xinjiang-university",
    "ne": "International Economics and Trade (Chinese-taught Bachelor)",
    "nz": "国际经济与贸易（中文授课本科）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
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
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave6-suibe-tcsol-business-chinese-bachelor-bachelor",
    "u": "shanghai-university-of-international-business-and-economics",
    "ne": "Teaching Chinese to Speakers of Other Languages (Business Chinese)",
    "nz": "汉语国际教育（商务汉语方向）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "U",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31"
  },
  {
    "s": "gap-wave7-tjufe-business-administration-bachelor-bachelor",
    "u": "tianjin-university-of-finance-and-economics",
    "ne": "Business Administration (Bachelor's Program)",
    "nz": "工商管理本科项目",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-tjufe-chinese-language-literature-international-business-bachelor-bachelor",
    "u": "tianjin-university-of-finance-and-economics",
    "ne": "Chinese Language and Literature (International Business) (Bachelor's Program)",
    "nz": "汉语言文学（国际商务）本科项目",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "U",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-tjufe-theoretical-economics-master-master",
    "u": "tianjin-university-of-finance-and-economics",
    "ne": "Theoretical Economics (Master's Program)",
    "nz": "理论经济学硕士项目",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-ynufe-international-business-bachelor-bachelor",
    "u": "yunnan-university-of-finance-and-economics",
    "ne": "International Business",
    "nz": "国际商务",
    "d": "bachelor",
    "c": "business",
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
        16600,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave7-zufe-business-administration-bachelor-bachelor",
    "u": "zhejiang-university-of-finance-and-economics",
    "ne": "Business Administration",
    "nz": "工商管理",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-zufe-international-law-master-master",
    "u": "zhejiang-university-of-finance-and-economics",
    "ne": "International Law (LL.M.)",
    "nz": "国际法硕士项目",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-zufe-international-trade-master-master",
    "u": "zhejiang-university-of-finance-and-economics",
    "ne": "International Trade (Master's Program)",
    "nz": "国际贸易硕士项目",
    "d": "master",
    "c": "business",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave8-2-shupl-international-law-bachelor-bachelor",
    "u": "shanghai-university-of-political-science-and-law",
    "ne": "Law — International Law (Bachelor's Program)",
    "nz": "法学（国际法）本科项目",
    "d": "bachelor",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-2-suep-electrical-engineering-automation-bachelor-bachelor",
    "u": "shanghai-university-of-electric-power",
    "ne": "Electrical Engineering and Automation (Bachelor's Program)",
    "nz": "电气工程及其自动化本科项目",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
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
        23000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-2-wtu-design-doctorate-doctorate",
    "u": "wuhan-textile-university",
    "ne": "Design (Doctoral Program)",
    "nz": "设计学博士项目",
    "d": "doctorate",
    "c": "art-design",
    "l": "U",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "cl": "2026-05-17",
      "note": [
        "The official 2026 notice names Design as the second international doctoral major and confirms a four-year full-time program. The application deadline is closed; unpublished dynamic facts remain unknown.",
        "官方2026通知将设计学列为第二个外国博士专业，并确认四年全日制；申请截止已关闭，未公布动态字段保持未知。"
      ]
    }
  },
  {
    "s": "gap-wave8-2-wtu-textile-science-engineering-doctorate-doctorate",
    "u": "wuhan-textile-university",
    "ne": "Textile Science and Engineering (Doctoral Program)",
    "nz": "纺织科学与工程博士项目",
    "d": "doctorate",
    "c": "engineering",
    "l": "U",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "cl": "2026-05-17",
      "note": [
        "WTU's official foreign-doctoral notice explicitly lists Textile Science and Engineering, a standard four-year full-time route and an application-assessment process. The May 17 deadline is closed; language and international tuition are not stated.",
        "武汉纺织大学外国博士招生通知明确列出纺织科学与工程、标准四年全日制及申请考核流程；5月17日截止已关闭，授课语言和国际生学费未公布。"
      ]
    }
  },
  {
    "s": "gap-wave8-sdnu-chinese-language-bachelor-bachelor",
    "u": "shandong-normal-university",
    "ne": "Chinese Language (Bachelor's Program)",
    "nz": "汉语言本科项目",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "mx": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-sdnu-mtcsol-master-master",
    "u": "shandong-normal-university",
    "ne": "Teaching Chinese to Speakers of Other Languages (Master's Program)",
    "nz": "汉语国际教育硕士项目",
    "d": "master",
    "c": "chinese-education",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-sdnu-tcsol-bachelor-bachelor",
    "u": "shandong-normal-university",
    "ne": "Teaching Chinese to Speakers of Other Languages (Bachelor's Program)",
    "nz": "汉语国际教育本科项目",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-sdu-chinese-language-program-2026-language",
    "u": "shandong-university",
    "ne": "2026 Chinese Language Program",
    "nz": "2026国际学生汉语研修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-sdu-undergraduate-preparatory-program-foundation",
    "u": "shandong-university",
    "ne": "Undergraduate Preparatory Program",
    "nz": "国际学生本科预科项目",
    "d": "foundation",
    "c": "other",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-shzu-energy-power-master-master",
    "u": "shihezi-university",
    "ne": "Energy and Power Engineering (Master's Program)",
    "nz": "能源动力硕士项目",
    "d": "master",
    "c": "engineering",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-shzu-energy-storage-technology-master-master",
    "u": "shihezi-university",
    "ne": "Energy Storage Technology (Master's Program)",
    "nz": "储能技术硕士项目",
    "d": "master",
    "c": "engineering",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-sicnu-chinese-refresher-course-language",
    "u": "sichuan-normal-university",
    "ne": "Chinese Refresher Course",
    "nz": "汉语进修课程",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 4,
    "a": true,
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
        7400,
        "program",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-sicnu-hsk-special-training-other",
    "u": "sichuan-normal-university",
    "ne": "HSK 4–6 Special Training",
    "nz": "HSK四至六级专项培训",
    "d": "other",
    "c": "other",
    "l": "C",
    "a": true,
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
        2300,
        "program",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-sicnu-international-chinese-education-doctorate-doctorate",
    "u": "sichuan-normal-university",
    "ne": "International Chinese Language Education (Doctoral Program)",
    "nz": "国际中文教育博士项目",
    "d": "doctorate",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-sicnu-international-chinese-education-master-master",
    "u": "sichuan-normal-university",
    "ne": "International Chinese Language Education (Master's Program)",
    "nz": "国际中文教育硕士项目",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-wust-civil-engineering-bachelor-bachelor",
    "u": "wuhan-university-of-science-and-technology",
    "ne": "Civil Engineering (Bachelor's Program)",
    "nz": "土木工程本科项目",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-wust-clinical-medicine-bachelor-bachelor",
    "u": "wuhan-university-of-science-and-technology",
    "ne": "Clinical Medicine (Bachelor's Program)",
    "nz": "临床医学本科项目",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-ytu-applied-economics-master-master",
    "u": "yantai-university",
    "ne": "Applied Economics (Master's Program)",
    "nz": "应用经济学硕士项目",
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
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-02",
      "tu": [
        21000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-ytu-chinese-language-bachelor-bachelor",
    "u": "yantai-university",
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
      "it": "other",
      "va": "2026-08-02",
      "tu": [
        12400,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-ytu-international-economics-trade-bachelor-bachelor",
    "u": "yantai-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "a": true,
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
        12400,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-ytu-law-doctorate-doctorate",
    "u": "yantai-university",
    "ne": "Law (Doctoral Program)",
    "nz": "法学博士项目",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "a": true,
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
        30000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "shaanxi-normal-university-master-b742f27d2b8c70beca402287",
    "u": "shaanxi-normal-university",
    "ne": "Chinese Philosophy",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "shandong-university-foundation-719104faee4ebe8434ae8ab1",
    "u": "shandong-university",
    "ne": "shandong-university-foundation-719104faee4ebe8434ae8ab1",
    "nz": "本科预科生项目",
    "d": "foundation",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "shandong-university-master-5ebcaac2ec8e8379e1f2d01f",
    "u": "shandong-university",
    "ne": "shandong-university-master-5ebcaac2ec8e8379e1f2d01f",
    "nz": "国际中文教育",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "shandong-university-of-finance-and-economics-bachelor-fa5683f3921d195c54e54d51",
    "u": "shandong-university-of-finance-and-economics",
    "ne": "shandong-university-of-finance-and-economics-bachelor-fa5683f3921d195c54e54d51",
    "nz": "工商管理",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "shanghai-conservatory-of-music-bachelor-2fb56f4632234a40cd8bc5db",
    "u": "shanghai-conservatory-of-music",
    "ne": "Musicology",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "shanghai-conservatory-of-music-composition-bachelor",
    "u": "shanghai-conservatory-of-music",
    "ne": "Composition",
    "nz": "作曲",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "shanghai-conservatory-of-music-vocal-performance-bachelor",
    "u": "shanghai-conservatory-of-music",
    "ne": "Vocal Performance",
    "nz": "声乐演唱",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "shanghai-international-studies-university-translation-bachelor",
    "u": "shanghai-international-studies-university",
    "ne": "Translation",
    "nz": "翻译",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 5"
      ],
      [
        "other",
        "Chinese oral and English written/oral assessment; CSCA Chinese and Mathematics"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-04-15",
      "tu": [
        24800,
        "academic-year",
        "confirmed"
      ],
      "fee": 750,
      "note": [
        "Closed 2026 autumn round. The bachelor catalogue confirms HSK 5, language assessments, CSCA Chinese/Mathematics, CNY 24,800 annual tuition and a CNY 750 fee.",
        "2026年秋季轮次已关闭。本科目录确认HSK五级、语言测试、CSCA中文与数学、学费24,800元/年及报名费750元。"
      ]
    }
  },
  {
    "s": "shanghai-maritime-artificial-intelligence-bachelor-chinese",
    "u": "shanghai-maritime-university",
    "ne": "Artificial Intelligence",
    "nz": "人工智能",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-05-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This listing uses the self-financed window. The programme catalogue lists Chinese Proficiency in Science Subjects and Mathematics as required, with Physics in its elective column. Use Chinese CSCA papers for this Chinese-taught route. The portal is linked by the university. The academic term starts in September, with the specific date in the admission letter.",
        "本条按自费申请窗口。目录列理科中文、数学为相关必考科目，物理列在选考栏；中文授课轨道用中文试卷。申请入口由学校公布。9 月开学，具体日期以录取通知书为准。"
      ]
    }
  },
  {
    "s": "shanghai-maritime-communication-engineering-bachelor-chinese",
    "u": "shanghai-maritime-university",
    "ne": "Communication Engineering",
    "nz": "通信工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-05-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This listing uses the self-financed window. The programme catalogue lists Chinese Proficiency in Science Subjects and Mathematics as required, with Physics in its elective column. Use Chinese CSCA papers for this Chinese-taught route. The portal is linked by the university. The academic term starts in September, with the specific date in the admission letter.",
        "本条按自费申请窗口。目录列理科中文、数学为相关必考科目，物理列在选考栏；中文授课轨道用中文试卷。申请入口由学校公布。9 月开学，具体日期以录取通知书为准。"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_25: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
