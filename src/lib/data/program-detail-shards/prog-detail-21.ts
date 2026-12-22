import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 21 (60 programmes): uncovered official programmes at
 * universities whose slug starts with s-z, sorted ascending by programme slug.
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
  "shandong-jianzhu-university": {
    "en": "Shandong Jianzhu University",
    "zh": "山东建筑大学",
    "ce": "Jinan",
    "cz": "济南"
  },
  "xinjiang-agricultural-university": {
    "en": "Xinjiang Agricultural University",
    "zh": "新疆农业大学",
    "ce": "Urumqi",
    "cz": "乌鲁木齐"
  },
  "xuzhou-medical-university": {
    "en": "Xuzhou Medical University",
    "zh": "徐州医科大学",
    "ce": "Xuzhou",
    "cz": "徐州"
  },
  "south-china-normal-university": {
    "en": "South China Normal University",
    "zh": "华南师范大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "yunnan-normal-university": {
    "en": "Yunnan Normal University",
    "zh": "云南师范大学",
    "ce": "Kunming",
    "cz": "昆明"
  },
  "zhejiang-normal-university": {
    "en": "Zhejiang Normal University",
    "zh": "浙江师范大学",
    "ce": "Jinhua",
    "cz": "金华"
  },
  "shaanxi-normal-university": {
    "en": "Shaanxi Normal University",
    "zh": "陕西师范大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "southwest-university": {
    "en": "Southwest University",
    "zh": "西南大学",
    "ce": "Chongqing",
    "cz": "重庆"
  },
  "xian-international-studies-university": {
    "en": "Xi’an International Studies University",
    "zh": "西安外国语大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "xiamen-university": {
    "en": "Xiamen University",
    "zh": "厦门大学",
    "ce": "Xiamen",
    "cz": "厦门"
  },
  "yunnan-university": {
    "en": "Yunnan University",
    "zh": "云南大学",
    "ce": "Kunming",
    "cz": "昆明"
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
  "shanghai-university-of-international-business-and-economics": {
    "en": "Shanghai University of International Business and Economics",
    "zh": "上海对外经贸大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "tibet-university": {
    "en": "Tibet University",
    "zh": "西藏大学",
    "ce": "Lhasa",
    "cz": "拉萨"
  },
  "university-of-chinese-academy-of-sciences": {
    "en": "University of Chinese Academy of Sciences",
    "zh": "中国科学院大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "sichuan-international-studies-university": {
    "en": "Sichuan International Studies University",
    "zh": "四川外国语大学",
    "ce": "Chongqing",
    "cz": "重庆"
  },
  "shanxi-university-of-chinese-medicine": {
    "en": "Shanxi University of Chinese Medicine",
    "zh": "山西中医药大学",
    "ce": "Jinzhong",
    "cz": "晋中"
  },
  "yangtze-university": {
    "en": "Yangtze University",
    "zh": "长江大学",
    "ce": "Jingzhou",
    "cz": "荆州"
  },
  "yunnan-university-of-finance-and-economics": {
    "en": "Yunnan University of Finance and Economics",
    "zh": "云南财经大学",
    "ce": "Kunming",
    "cz": "昆明"
  },
  "zhejiang-chinese-medical-university": {
    "en": "Zhejiang Chinese Medical University",
    "zh": "浙江中医药大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "tianjin-foreign-studies-university": {
    "en": "Tianjin Foreign Studies University",
    "zh": "天津外国语大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "zhejiang-sci-tech-university": {
    "en": "Zhejiang Sci-Tech University",
    "zh": "浙江理工大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "sichuan-fine-arts-institute": {
    "en": "Sichuan Fine Arts Institute",
    "zh": "四川美术学院",
    "ce": "Chongqing",
    "cz": "重庆"
  },
  "southwest-jiaotong-university": {
    "en": "Southwest Jiaotong University",
    "zh": "西南交通大学",
    "ce": "Chengdu",
    "cz": "成都"
  },
  "xiangtan-university": {
    "en": "Xiangtan University",
    "zh": "湘潭大学",
    "ce": "Xiangtan",
    "cz": "湘潭"
  },
  "xinjiang-normal-university": {
    "en": "Xinjiang Normal University",
    "zh": "新疆师范大学",
    "ce": "Urumqi",
    "cz": "乌鲁木齐"
  }
}

const FACTS: Fact[] = [
  {
    "s": "gap-breadth-sdjzu-language-chinese-language",
    "u": "shandong-jianzhu-university",
    "ne": "Chinese Language Program",
    "nz": "汉语语言项目",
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
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        5000,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-breadth-xjau-m-veterinary-medicine-master",
    "u": "xinjiang-agricultural-university",
    "ne": "Veterinary Medicine",
    "nz": "兽医学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "note": [
        "The official 2026 international program catalogue identifies Veterinary Medicine at master's level; unsupported language, duration, and fee facts are left unannounced.",
        "新疆农业大学2026年国际项目官方目录列明兽医学硕士；语言、学制和费用等未充分核实字段保留为未公布。"
      ]
    }
  },
  {
    "s": "gap-breadth-xzhmu-b-stomatology-bachelor",
    "u": "xuzhou-medical-university",
    "ne": "Stomatology",
    "nz": "口腔医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "note": [
        "The university's official international undergraduate admissions section publishes a 2026 Stomatology route; unconfirmed dynamic facts are intentionally left blank.",
        "学校国际本科招生官网公布2026年口腔医学项目；未能确认的动态事实按规则留空。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-scnu-chinese-language-bachelor-bachelor",
    "u": "south-china-normal-university",
    "ne": "Chinese Language (Bachelor)",
    "nz": "汉语言本科",
    "d": "bachelor",
    "c": "chinese-education",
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
        21000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-scnu-international-chinese-education-doctorate-doctorate",
    "u": "south-china-normal-university",
    "ne": "International Chinese Language Education (Doctorate)",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        34000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-scnu-international-chinese-education-master-master",
    "u": "south-china-normal-university",
    "ne": "International Chinese Language Education (Master)",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        29000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-ynnu-international-chinese-education-master-master",
    "u": "yunnan-normal-university",
    "ne": "International Chinese Language Education (Master)",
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
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-02",
      "tu": [
        17000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-zjnu-international-chinese-education-bachelor-bachelor",
    "u": "zhejiang-normal-university",
    "ne": "International Chinese Language Education (Bachelor)",
    "nz": "汉语国际教育本科",
    "d": "bachelor",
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
      "op": "2026-03-01",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly offers International Chinese Language Education (Bachelor) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred.",
        "官方来源明确面向国际申请人开设汉语国际教育本科。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-zjnu-international-chinese-education-doctorate-doctorate",
    "u": "zhejiang-normal-university",
    "ne": "International Chinese Language Education (Doctorate)",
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
      "op": "2026-03-01",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly offers International Chinese Language Education (Doctorate) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred.",
        "官方来源明确面向国际申请人开设国际中文教育博士。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-zjnu-international-chinese-education-master-master",
    "u": "zhejiang-normal-university",
    "ne": "International Chinese Language Education (Master)",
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
      "op": "2026-03-01",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly offers International Chinese Language Education (Master) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred.",
        "官方来源明确面向国际申请人开设国际中文教育硕士。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-scnu-general-chinese-year-language",
    "u": "south-china-normal-university",
    "ne": "General Chinese — One Academic Year",
    "nz": "普通汉语一学年项目",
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
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "cl": "2026-07-15",
      "tu": [
        17000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "SCNU 2026 Non-Degree Chinese Programs confirms General Chinese — One Academic Year as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred.",
        "SCNU 2026 Non-Degree Chinese Programs确认“普通汉语一学年项目”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-scnu-intensive-chinese-semester-language",
    "u": "south-china-normal-university",
    "ne": "Intensive Chinese — One Semester",
    "nz": "强化汉语一学期项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "cl": "2026-07-15",
      "tu": [
        16500,
        "semester",
        "confirmed"
      ],
      "note": [
        "SCNU 2026 Non-Degree Chinese Programs confirms Intensive Chinese — One Semester as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred.",
        "SCNU 2026 Non-Degree Chinese Programs确认“强化汉语一学期项目”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-snnu-icl-doctorate-doctorate",
    "u": "shaanxi-normal-university",
    "ne": "Doctorate in International Chinese Language Education",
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
        "SNNU 2026 International Chinese Language Teachers Scholarship Guide confirms Doctorate in International Chinese Language Education as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred.",
        "SNNU 2026 International Chinese Language Teachers Scholarship Guide确认“国际中文教育博士”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-snnu-icl-master-master",
    "u": "shaanxi-normal-university",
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
        "SNNU 2026 International Chinese Language Teachers Scholarship Guide confirms Master of International Chinese Language Education as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred.",
        "SNNU 2026 International Chinese Language Teachers Scholarship Guide确认“国际中文教育硕士”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-swu-icl-bachelor-bachelor",
    "u": "southwest-university",
    "ne": "Bachelor of International Chinese Language Education",
    "nz": "国际中文教育本科",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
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
        "Southwest University 2026 International Chinese Language Teachers Scholarship confirms Bachelor of International Chinese Language Education as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred.",
        "Southwest University 2026 International Chinese Language Teachers Scholarship确认“国际中文教育本科”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-swu-icl-master-master",
    "u": "southwest-university",
    "ne": "Master of International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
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
        "Southwest University 2026 International Chinese Language Teachers Scholarship confirms Master of International Chinese Language Education as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred.",
        "Southwest University 2026 International Chinese Language Teachers Scholarship确认“国际中文教育硕士”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-xisu-chinese-summer-2026-other",
    "u": "xian-international-studies-university",
    "ne": "2026 XISU Chinese Language Summer School",
    "nz": "2026西安外国语大学汉语暑期学校",
    "d": "other",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-clw-sw-xmu-chinese-business-bachelor-bachelor",
    "u": "xiamen-university",
    "ne": "Chinese for Business",
    "nz": "商务汉语",
    "d": "bachelor",
    "c": "chinese-education",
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
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-clw-sw-xmu-chinese-education-bachelor-bachelor",
    "u": "xiamen-university",
    "ne": "Chinese for Education",
    "nz": "教育汉语",
    "d": "bachelor",
    "c": "chinese-education",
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
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-clw-sw-xmu-icl-master-master",
    "u": "xiamen-university",
    "ne": "Master of International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-26",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-26",
      "cl": "2026-05-15",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 400,
      "note": [
        "Xiamen University 2026 International Chinese Language Teachers Scholarship Guide confirms Master of International Chinese Language Education as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred. Official-source review 2026-08-26. Historical cycle only: the deadline has passed and no later deadline is inferred.",
        "Xiamen University 2026 International Chinese Language Teachers Scholarship Guide确认“国际中文教育硕士”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-ynnu-chinese-language-year-language",
    "u": "yunnan-normal-university",
    "ne": "Chinese Language Student — One Academic Year",
    "nz": "汉语进修生一学年项目",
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
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        12500,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-clw-sw-ynu-chinese-language-2026-language",
    "u": "yunnan-university",
    "ne": "Chinese Language Program 2026",
    "nz": "2026汉语项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-confirmed-sdnu-chinese-language-language",
    "u": "shandong-normal-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-confirmed-shzu-clinical-medicine-mbbs-bachelor",
    "u": "shihezi-university",
    "ne": "Clinical Medicine (MBBS)",
    "nz": "临床医学（MBBS）",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-confirmed-suibe-international-economics-trade-bachelor-bachelor",
    "u": "shanghai-university-of-international-business-and-economics",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-confirmed-swu-chinese-language-training-language",
    "u": "southwest-university",
    "ne": "Chinese Language Training Program",
    "nz": "汉语培训项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-26"
  },
  {
    "s": "gap-confirmed-tibet-university-tibetan-language-nondegree-language",
    "u": "tibet-university",
    "ne": "Tibetan Language Non-degree Program",
    "nz": "藏语言进修项目",
    "d": "language",
    "c": "humanities",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-confirmed-ucas-international-visiting-student-other",
    "u": "university-of-chinese-academy-of-sciences",
    "ne": "International Visiting Student Program",
    "nz": "国际进修生项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-local-sisu-b-international-economics-trade-bachelor",
    "u": "sichuan-international-studies-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "v": "identity",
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
    "s": "gap-local-sisu-b-tcsol-cn-bachelor",
    "u": "sichuan-international-studies-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "U",
    "v": "identity",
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
    "s": "gap-local-sisu-chinese-language-year-language",
    "u": "sichuan-international-studies-university",
    "ne": "Chinese Language Academic-Year Program",
    "nz": "汉语进修学年项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-30",
      "cl": "2026-09-30",
      "tu": [
        14000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The official page offers one academic year of Chinese-language study at CNY 14,000 and publishes September 30, 2026 as the deadline for the November 2026 session.",
        "The official page offers one academic year of Chinese-language study at CNY 14,000 and publishes September 30, 2026 as the deadline for the November 2026 session."
      ]
    }
  },
  {
    "s": "gap-local-strong-sxtcm-b-traditional-chinese-medicine-cn-bachelor",
    "u": "shanxi-university-of-chinese-medicine",
    "ne": "Traditional Chinese Medicine",
    "nz": "中医学",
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
      "ds": "published",
      "it": "other",
      "va": "2026-07-30",
      "cl": "2026-07-31",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The official source lists a five-year Chinese-taught Traditional Chinese Medicine bachelor's program at CNY 21,000 per year and an application deadline of July 31, 2026.",
        "官方来源列出中医学五年制中文授课本科项目，学费每年21000元，申请截止日期为2026年7月31日。"
      ]
    }
  },
  {
    "s": "gap-local-strong-xjau-b-animal-medicine-bachelor",
    "u": "xinjiang-agricultural-university",
    "ne": "Animal Medicine",
    "nz": "动物医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "note": [
        "The official 2026 catalog confirms the Animal Medicine bachelor's program identity. Uncaptured dynamic facts remain unannounced.",
        "官方2026年目录确认动物医学本科项目身份；未获取的动态事实保持未公布。"
      ]
    }
  },
  {
    "s": "gap-local-strong-xzmu-b-mbbs-bachelor",
    "u": "xuzhou-medical-university",
    "ne": "Clinical Medicine (MBBS)",
    "nz": "临床医学（MBBS）",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "note": [
        "The official international-education page confirms the MBBS program identity. Uncaptured language, duration, tuition and cycle facts remain explicitly unannounced.",
        "学校国际教育官方页面确认MBBS项目身份；未从页面明确获取的语言、学制、学费和周期均保持未公布状态。"
      ]
    }
  },
  {
    "s": "gap-local-strong-yangtzeu-b-clinical-medicine-cn-bachelor",
    "u": "yangtze-university",
    "ne": "Clinical Medicine",
    "nz": "临床医学",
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
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-strong-ynufe-language-chinese-language",
    "u": "yunnan-university-of-finance-and-economics",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 10,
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
        "The official PDF identifies a ten-month Chinese Language program. Uncaptured tuition and deadline facts remain unannounced.",
        "官方PDF确认十个月汉语进修项目；未获取的学费和截止日期保持未公布。"
      ]
    }
  },
  {
    "s": "gap-local-strong-zcmu-b-clinical-medicine-bachelor",
    "u": "zhejiang-chinese-medical-university",
    "ne": "Clinical Medicine",
    "nz": "临床医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "note": [
        "The official international-education entry confirms the Clinical Medicine program identity; unverified dynamic facts remain unannounced.",
        "学校国际教育官方入口确认临床医学项目身份；未核实的动态事实保持未公布。"
      ]
    }
  },
  {
    "s": "gap-local-tjfsu-b-international-business-ecommerce-cn-bachelor",
    "u": "tianjin-foreign-studies-university",
    "ne": "International Business (Cross-border E-commerce)",
    "nz": "国际商务（跨境电商）",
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
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        15400,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-tjfsu-b-tcsol-cn-bachelor",
    "u": "tianjin-foreign-studies-university",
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
        15400,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-tjfsu-chinese-language-autumn-language",
    "u": "tianjin-foreign-studies-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-06",
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-06",
      "cl": "2026-12-31",
      "tu": [
        6700,
        "semester",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Spring 2027 Chinese Language Program: registration February 24–25, 2027. The application opening date is not announced; the published deadline is December 31, 2026. One semester is approximately 16–18 weeks; one-year study is also offered, with annual tuition CNY 13,400. New students take written and oral placement tests for elementary, intermediate or advanced classes; this is placement, and no HSK waiver or prerequisite is inferred. Applicants must be non-Chinese citizens aged 18–60 with good conduct and physical and mental health, and follow Chinese law and university rules. Required materials are the passport information page (valid beyond February 15, 2028), Foreigner Physical Examination Form, non-criminal record and bank proof of more than CNY 20,000 held by the applicant or financial guarantor; the proof of funds is not a payable fee. Other-language documents require notarized Chinese or English translations. Insurance is CNY 400 per semester or CNY 800 per year. Double-room accommodation is quoted at CNY 50 per day, without a stated per-person or per-room basis. On-campus residence is required during the semester unless special circumstances apply. All listed fees are non-refundable. Contact: +86-22-2328-6974, foreignstudents@tjfsu.edu.cn, tfsulb@tjfsu.edu.cn. Teaching language and an exact integer-month duration remain unconfirmed. The HTTPS login endpoint at the university-linked host and path was independently checked on October 6, 2026.",
        "2027年春季汉语言项目：2027年2月24日至25日报到，报名截止2026年12月31日，开放日期未公布。每学期约16至18周，也可选择一学年，全年学费13,400元。新生通过笔试和口试分入初级、中级或高级班；这是分班测试，不据此推断HSK豁免或先修门槛。申请者须为18至60岁的非中国籍公民，品行良好、身心健康，遵守中国法律及学校规章。材料为护照首页（有效期须晚于2028年2月15日）、外国人体格检查表、无犯罪记录及申请者或经济担保人超过2万元的银行存款证明；存款证明属于资金能力证明，并非应缴费用。非中文或英文材料须附公证的中文或英文译文。保险每学期400元或每年800元。双人间住宿报价50元/天，未说明按人还是按房间计费。除特殊情况外，学期内须住校。上述费用缴纳后不退。咨询：+86-22-2328-6974，foreignstudents@tjfsu.edu.cn，tfsulb@tjfsu.edu.cn。授课语言及精确月数学制待确认；大学简章链接的同一主机和路径的HTTPS登录入口已于2026年10月6日独立检查。"
      ]
    }
  },
  {
    "s": "gap-local-ynnu-b-business-administration-cn-bachelor",
    "u": "yunnan-normal-university",
    "ne": "Business Administration",
    "nz": "工商管理",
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
      "it": "other",
      "va": "2026-07-30",
      "cl": "2026-06-10",
      "note": [
        "The official 2026 guide lists Business Administration among four-year Chinese-taught undergraduate majors. Only category-level tuition is published.",
        "The official 2026 guide lists Business Administration among four-year Chinese-taught undergraduate majors. Only category-level tuition is published."
      ]
    }
  },
  {
    "s": "gap-local-ynnu-b-chinese-education-overseas-bachelor",
    "u": "yunnan-normal-university",
    "ne": "Chinese Education for Overseas Chinese",
    "nz": "华文教育",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-30",
      "cl": "2026-06-10",
      "note": [
        "The official 2026 guide lists Chinese Education for Overseas Chinese as a four-year Chinese-taught undergraduate major. Only category-level tuition is published.",
        "The official 2026 guide lists Chinese Education for Overseas Chinese as a four-year Chinese-taught undergraduate major. Only category-level tuition is published."
      ]
    }
  },
  {
    "s": "gap-local-ynnu-b-tcsol-cn-bachelor",
    "u": "yunnan-normal-university",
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
      "ds": "published",
      "it": "other",
      "va": "2026-07-30",
      "cl": "2026-06-10",
      "note": [
        "The current official guide lists Teaching Chinese to Speakers of Other Languages among four-year Chinese-taught undergraduate majors. It publishes category-level tuition but does not map this individual major to a tuition category.",
        "The current official guide lists Teaching Chinese to Speakers of Other Languages among four-year Chinese-taught undergraduate majors. It publishes category-level tuition but does not map this individual major to a tuition category."
      ]
    }
  },
  {
    "s": "gap-local-zstu-short-chinese-language-culture-other",
    "u": "zhejiang-sci-tech-university",
    "ne": "Short-term Chinese Language and Culture Program",
    "nz": "短期汉语语言与文化项目",
    "d": "other",
    "c": "chinese-education",
    "l": "C",
    "m": 1,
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
        "The official international application page explicitly offers a two-to-four-week Short-term Chinese Language and Culture Program for groups. Program-specific tuition and cycle dates are not announced on the verified page.",
        "The official international application page explicitly offers a two-to-four-week Short-term Chinese Language and Culture Program for groups. Program-specific tuition and cycle dates are not announced on the verified page."
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-scfai-art-studies-doctorate-doctorate",
    "u": "sichuan-fine-arts-institute",
    "ne": "Art Studies (Academic Doctorate)",
    "nz": "艺术学（学术博士）",
    "d": "doctorate",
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
      "it": "other",
      "va": "2026-08-05",
      "tu": [
        35000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-scfai-art-studies-master-master",
    "u": "sichuan-fine-arts-institute",
    "ne": "Art Studies (Academic Master)",
    "nz": "艺术学（学术硕士）",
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
      "it": "other",
      "va": "2026-08-05",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-scfai-painting-bachelor-bachelor",
    "u": "sichuan-fine-arts-institute",
    "ne": "Painting",
    "nz": "绘画",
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
    "s": "gap-mew-csw-swjtu-chinese-language-literature-master-master",
    "u": "southwest-jiaotong-university",
    "ne": "Chinese Language and Literature",
    "nz": "中国语言文学",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03"
  },
  {
    "s": "gap-mew-csw-swjtu-international-chinese-education-master-master",
    "u": "southwest-jiaotong-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03"
  },
  {
    "s": "gap-mew-csw-xtu-artificial-intelligence-bachelor-bachelor",
    "u": "xiangtan-university",
    "ne": "Artificial Intelligence",
    "nz": "人工智能",
    "d": "bachelor",
    "c": "engineering",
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
    "s": "gap-mew-csw-xtu-communication-engineering-bachelor-bachelor",
    "u": "xiangtan-university",
    "ne": "Communication Engineering",
    "nz": "通信工程",
    "d": "bachelor",
    "c": "engineering",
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
    "s": "gap-mew-csw-xtu-finance-bachelor-bachelor",
    "u": "xiangtan-university",
    "ne": "Finance",
    "nz": "金融学",
    "d": "bachelor",
    "c": "business",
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
    "s": "gap-mew-csw-xtu-philosophy-bachelor-bachelor",
    "u": "xiangtan-university",
    "ne": "Philosophy",
    "nz": "哲学",
    "d": "bachelor",
    "c": "other",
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
    "s": "gap-mew-scws-xjau-animal-science-bachelor-bachelor",
    "u": "xinjiang-agricultural-university",
    "ne": "Animal Science",
    "nz": "动物科学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "m": 48,
    "mx": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mew-scws-xjau-civil-engineering-bachelor-bachelor",
    "u": "xinjiang-agricultural-university",
    "ne": "Civil Engineering",
    "nz": "土木工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "m": 48,
    "mx": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mew-scws-xjau-food-science-master-master",
    "u": "xinjiang-agricultural-university",
    "ne": "Food Science",
    "nz": "食品科学",
    "d": "master",
    "c": "other",
    "l": "U",
    "m": 36,
    "mx": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mew-scws-xjnu-chinese-language-nondegree-language",
    "u": "xinjiang-normal-university",
    "ne": "Chinese Language (Non-degree)",
    "nz": "汉语言进修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-03-01",
      "cl": "2026-07-31",
      "tu": [
        6500,
        "semester",
        "confirmed"
      ],
      "note": [
        "The official 2026 guide lists one-year Chinese-language non-degree study, CNY 6,500 per semester, and a July 31 fall deadline.",
        "官方2026简章列出一学年汉语言进修，学费每学期6500元，秋季申请截止7月31日。"
      ]
    }
  },
  {
    "s": "gap-mew-scws-xjnu-international-chinese-education-bachelor-bachelor",
    "u": "xinjiang-normal-university",
    "ne": "International Chinese Language Education",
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
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-03-01",
      "cl": "2026-07-31",
      "tu": [
        15000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The current official guide lists International Chinese Language Education for international bachelor applicants, with a four-year duration and humanities tuition of CNY 15,000 per year.",
        "当前官方简章列出面向国际本科生的汉语国际教育，学制4年，文科本科收费每年15000元。"
      ]
    }
  },
  {
    "s": "gap-mew-scws-xjnu-international-chinese-education-master-master",
    "u": "xinjiang-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-03-01",
      "cl": "2026-07-31",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The official 2026 international guide lists International Chinese Language Education at master's level; master's study lasts three years and the humanities rate is CNY 25,000 per year.",
        "官方2026国际学生简章列出汉语国际教育硕士；硕士学制3年，文科收费每年25000元。"
      ]
    }
  },
  {
    "s": "gap-mew-scws-xjnu-linguistics-applied-linguistics-master-master",
    "u": "xinjiang-normal-university",
    "ne": "Linguistics and Applied Linguistics",
    "nz": "语言学及应用语言学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-04",
      "op": "2026-03-01",
      "cl": "2026-07-31",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The official 2026 international guide lists Linguistics and Applied Linguistics at master's level; master's study lasts three years and the humanities rate is CNY 25,000 per year.",
        "官方2026国际学生简章列出语言学及应用语言学硕士；硕士学制3年，文科收费每年25000元。"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_21: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
