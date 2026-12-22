import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 16 (60 programmes): uncovered official programmes at
 * universities whose slug starts with m-r, sorted ascending by programme slug.
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines
 * and fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: string; m?: number; mx?: number; a?: boolean; v: string; ps: string; va: string; cy?: Cycle[] }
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
const INTAKE: Record<string, LocalizedText> = { autumn: t('autumn', '秋季'), spring: t('spring', '春季'), other: t('other-intake', '其他') }
const PERIOD: Record<string, LocalizedText> = { program: t('for the whole programme', '全项目合计'), semester: t('per semester', '每学期'), 'academic-year': t('per academic year', '每学年'), month: t('per month', '每月'), other: t('(billing period not stated)', '（计费周期未载明）') }
const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const durNoun = (m: number, mx?: number): LocalizedText => {
  if (mx && mx > m) return m % 12 === 0 && mx % 12 === 0 ? t(m + '-' + mx + ' months (' + m / 12 + '-' + mx / 12 + ' years)', m + '—' + mx + '个月（' + m / 12 + '—' + mx / 12 + '年）') : t(m + '-' + mx + ' months', m + '—' + mx + '个月')
  return m % 12 === 0 ? t(m + ' months (' + m / 12 + (m === 12 ? ' year)' : ' years)'), m + '个月（' + m / 12 + '年）') : t(m + ' months', m + '个月')
}
function oneCycle(c: Cycle): LocalizedText {
  const it = INTAKE[c.it] ?? INTAKE.other
  let en = c.ds === 'published' ? (c.op && c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official window from ' + c.op + ' to ' + c.cl + '.' : c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official application deadline of ' + c.cl + '.' : 'The ' + c.ay + ' ' + it.en + ' cycle records a published official intake.') : c.ds === 'previous-cycle-reference' ? 'Only a previous-cycle (' + c.ay + ') reference is on record; treat it as historical rather than dates for the next intake.' : c.ds === 'rolling' ? 'The ' + c.ay + ' ' + it.en + ' cycle is recorded as rolling admission.' : 'The ' + c.ay + ' ' + it.en + ' cycle in the record has no published application dates yet.'
  let zh = c.ds === 'published' ? (c.op && c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录了官方申请窗口：' + c.op + '至' + c.cl + '。' : c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录的官方申请截止日期为' + c.cl + '。' : '本页' + c.ay + '学年' + it.zh + '批次为已公布官方招生批次。') : c.ds === 'previous-cycle-reference' ? '记录中仅有往届（' + c.ay + '学年）参考信息，应视为历史资料，而非下一届的申请日期。' : c.ds === 'rolling' ? c.ay + '学年' + it.zh + '批次记录为滚动录取。' : '记录中' + c.ay + '学年' + it.zh + '批次尚未公布申请日期。'
  en += c.st === 'verified' ? ' That cycle row was verified on ' + c.va + '.' : c.st === 'stale' ? ' That cycle row was last checked on ' + c.va + ' and is flagged for re-verification.' : ' That cycle row is a draft placeholder.'
  zh += c.st === 'verified' ? '该批次数据核实于' + c.va + '。' : c.st === 'stale' ? '该批次数据最后核对于' + c.va + '（已标记待复核）。' : '该批次数据为草稿占位。'
  if (c.tu) { const [n, per, ts] = c.tu; const p = PERIOD[per] ?? PERIOD.other; en += ' Tuition on record: CNY ' + fmt(n) + ' ' + p.en + ' (' + (ts === 'confirmed' ? 'marked confirmed' : 'reference figure') + ').'; zh += '记录学费：' + p.zh + fmt(n) + '元（' + (ts === 'confirmed' ? '已确认' : '参考标准') + '）。' }
  if (c.fee != null) { en += ' Application fee on record: CNY ' + fmt(c.fee) + '.'; zh += '记录申请费：' + fmt(c.fee) + '元。' }
  return t(en, zh)
}
function cycleText(cys?: Cycle[]): LocalizedText {
  if (!cys?.length) return t('No admission-cycle row exists for this programme in the verified record yet, so no application window, tuition or application fee is shown here.', '已核实记录中尚无本项目的招生批次数据，因此本页不显示申请时间、学费或申请费。')
  const parts = cys.map(oneCycle)
  return t(parts.map((p) => p.en).join(' '), parts.map((p) => p.zh).join(''))
}
function build(f: Fact): ProgramDetails {
  const u = UNIS[f.u]; const deg = DEGREE[f.d]; const disc = DISC[f.c] ?? DISC.other
  const lang = f.l === 'EC' ? t('English and Chinese', '英文和中文') : f.l === 'E' ? t('English', '英文') : f.l === 'C' ? t('Chinese', '中文') : t('not stated in the catalogue', '目录未载明')
  const durAdj = f.m != null ? (f.mx && f.mx > f.m ? durNoun(f.m, f.mx) : f.m % 12 === 0 ? t(f.m + '-month (' + f.m / 12 + '-year)', f.m + '个月（' + f.m / 12 + '年）') : t(f.m + '-month', f.m + '个月')) : null
  const dur = f.m != null ? durNoun(f.m, f.mx) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = f.ne + ' is a ' + (durAdj ? durAdj.en + ' ' : '') + deg.tag.en + ' programme offered by ' + locEn + '. Catalogue teaching language: ' + lang.en + '; discipline: ' + disc.en + '. ' + (durAdj ? '' : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (durAdj ? durAdj.zh : '') + deg.tag.zh + '项目。目录标注授课语言：' + lang.zh + '，学科归类为' + disc.zh + '。' + (durAdj ? '' : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lpPrefix = f.l === 'EC' ? t('Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.', '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。') : f.l === 'E' ? t('Catalogue teaching language: English.', '目录标注授课语言：英文。') : f.l === 'C' ? t('Catalogue teaching language: Chinese.', '目录标注授课语言：中文。') : t('Catalogue teaching language is not stated in the verified record.', '已核实目录未载明授课语言。')
  const lrEn = ' No ' + (f.l === 'E' ? 'English-proficiency' : f.l === 'C' ? 'HSK' : 'language-test') + ' threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = '本项目记录中未载明' + (f.l === 'E' ? '英语水平' : f.l === 'C' ? 'HSK' : '语言考试') + '门槛；认可的考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme and avoid unofficial agents or look-alike sites.', '请通过本项目记录的官方申请链接提交申请，避免使用非官方中介或仿冒网站。') : t('No dedicated application link is recorded for this programme; use the university’s official international admissions page.', '本项目未记录专属申请链接；请使用学校官方国际学生招生页面。'), t('The verified record does not list required documents; use the official programme page linked from this listing for the full checklist.', '已核实记录未列明所需材料；完整清单请以本页链接的官方专业页面为准。')]
  const seen = new Set<string>()
  for (const c of f.cy ?? []) {
    if (c.note && (c.note[0] || c.note[1])) {
      const k = c.note[0] + '::' + c.note[1]
      if (!seen.has(k)) { seen.add(k); mats.push(t('Note from the admission-cycle record: ' + (c.note[0] || c.note[1]), '招生批次记录中的说明：' + (c.note[1] || c.note[0]))) }
    }
  }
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
  "peking-university": {
    "en": "Peking University",
    "zh": "北京大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "northwest-university": {
    "en": "Northwest University",
    "zh": "西北大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "ningxia-university": {
    "en": "Ningxia University",
    "zh": "宁夏大学",
    "ce": "Yinchuan",
    "cz": "银川"
  },
  "qinghai-university": {
    "en": "Qinghai University",
    "zh": "青海大学",
    "ce": "Xining",
    "cz": "西宁"
  },
  "nanchang-university": {
    "en": "Nanchang University",
    "zh": "南昌大学",
    "ce": "Nanchang",
    "cz": "南昌"
  },
  "northwest-normal-university": {
    "en": "Northwest Normal University",
    "zh": "西北师范大学",
    "ce": "Lanzhou",
    "cz": "兰州"
  },
  "nanjing-agricultural-university": {
    "en": "Nanjing Agricultural University",
    "zh": "南京农业大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-medical-university": {
    "en": "Nanjing Medical University",
    "zh": "南京医科大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-university-of-chinese-medicine": {
    "en": "Nanjing University of Chinese Medicine",
    "zh": "南京中医药大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-tech-university": {
    "en": "Nanjing Tech University",
    "zh": "南京工业大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nantong-university": {
    "en": "Nantong University",
    "zh": "南通大学",
    "ce": "Nantong",
    "cz": "南通"
  },
  "nanjing-university-of-finance-and-economics": {
    "en": "Nanjing University of Finance and Economics",
    "zh": "南京财经大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-university-of-information-science-and-technology": {
    "en": "Nanjing University of Information Science and Technology",
    "zh": "南京信息工程大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "northeast-normal-university": {
    "en": "Northeast Normal University",
    "zh": "东北师范大学",
    "ce": "Changchun",
    "cz": "长春市"
  },
  "nanjing-university": {
    "en": "Nanjing University",
    "zh": "南京大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "northeast-agricultural-university": {
    "en": "Northeast Agricultural University",
    "zh": "东北农业大学",
    "ce": "Harbin",
    "cz": "哈尔滨"
  },
  "qingdao-university-of-science-and-technology": {
    "en": "Qingdao University of Science and Technology",
    "zh": "青岛科技大学",
    "ce": "Qingdao",
    "cz": "青岛"
  },
  "northeast-electric-power-university": {
    "en": "Northeast Electric Power University",
    "zh": "东北电力大学",
    "ce": "Jilin",
    "cz": "吉林"
  },
  "northwest-university-of-political-science-and-law": {
    "en": "Northwest University of Political Science and Law",
    "zh": "西北政法大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "north-china-electric-power-university": {
    "en": "North China Electric Power University",
    "zh": "华北电力大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "ningbo-university": {
    "en": "Ningbo University",
    "zh": "宁波大学",
    "ce": "Ningbo",
    "cz": "宁波"
  },
  "ocean-university-of-china": {
    "en": "Ocean University of China",
    "zh": "中国海洋大学",
    "ce": "Qingdao",
    "cz": "青岛"
  },
  "qingdao-university": {
    "en": "Qingdao University",
    "zh": "青岛大学",
    "ce": "Qingdao",
    "cz": "青岛"
  },
  "nanjing-audit-university": {
    "en": "Nanjing Audit University",
    "zh": "南京审计大学",
    "ce": "Nanjing",
    "cz": "南京"
  }
}

const FACTS: Fact[] = [
  {
    "s": "gap-chinese-degree-pku-international-chinese-education-master-master",
    "u": "peking-university",
    "ne": "International Chinese Language Education (Master)",
    "nz": "汉语国际教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-02",
        "tu": [
          78000,
          "program",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-confirmed-nwu-chinese-language-language",
    "u": "northwest-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 1,
    "mx": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-confirmed-nxu-chinese-language-language",
    "u": "ningxia-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-confirmed-qhu-chinese-language-student-language",
    "u": "qinghai-university",
    "ne": "Chinese Language Student Program",
    "nz": "汉语言生项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-mew-scws-ncu-business-chinese-short-course-other",
    "u": "nanchang-university",
    "ne": "Business Chinese Class",
    "nz": "商务汉语班",
    "d": "other",
    "c": "chinese-education",
    "l": "C",
    "m": 2,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "other",
        "va": "2026-08-04",
        "tu": [
          3000,
          "program",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mew-scws-ncu-chinese-language-training-language",
    "u": "nanchang-university",
    "ne": "Chinese Language Training Class",
    "nz": "汉语培训班",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "other",
        "va": "2026-08-04",
        "tu": [
          10000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mew-scws-nwnu-chinese-philology-master-master",
    "u": "northwest-normal-university",
    "ne": "Chinese Philology",
    "nz": "汉语言文字学",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": [
      {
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
    ]
  },
  {
    "s": "gap-mew-scws-nwnu-international-chinese-education-doctorate-doctorate",
    "u": "northwest-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "doctorate",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "other",
        "va": "2026-08-04",
        "tu": [
          24000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mew-scws-nwnu-international-chinese-education-master-master",
    "u": "northwest-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": [
      {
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
    ]
  },
  {
    "s": "gap-mve-ecma-njau-food-science-bachelor-bachelor",
    "u": "nanjing-agricultural-university",
    "ne": "Food Science and Engineering",
    "nz": "食品科学与工程",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-05",
        "cl": "2026-05-31",
        "note": [
          "NAU's official foreign-undergraduate table includes Chinese-taught Food Science and Engineering for the 2026 intake; the cycle is closed and unitemized facts are not inferred.",
          "南农官方外国本科生表列出2026年中文授课食品科学与工程；当期已截止，未逐项列明的事实不推断。"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-ecma-njau-seed-science-bachelor-bachelor",
    "u": "nanjing-agricultural-university",
    "ne": "Seed Science and Engineering",
    "nz": "种子科学与工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-05",
        "cl": "2026-05-31",
        "note": [
          "The official 2026 foreign-undergraduate catalogue lists the Chinese-taught Seed Science and Engineering major and the closed May 31 deadline; unsupported fee and duration values are withheld.",
          "2026外国本科生官方目录列出中文授课种子科学与工程专业，5月31日已截止；未在材料中对应的学费和学制不填。"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-ecma-njmu-clinical-medicine-chinese-bachelor-bachelor",
    "u": "nanjing-medical-university",
    "ne": "Clinical Medicine (Chinese-taught)",
    "nz": "临床医学（中文授课）",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-05",
        "tu": [
          30000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-ecma-njucm-health-preservation-bachelor-bachelor",
    "u": "nanjing-university-of-chinese-medicine",
    "ne": "Traditional Chinese Medicine Health Preservation",
    "nz": "中医养生学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-05",
        "tu": [
          24000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-ecma-njucm-materia-medica-pharmacy-bachelor-bachelor",
    "u": "nanjing-university-of-chinese-medicine",
    "ne": "Chinese Materia Medica Pharmacy",
    "nz": "中药学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-05",
        "tu": [
          24000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-ecs-njtech-iclt-bachelor-bachelor",
    "u": "nanjing-tech-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": [
      {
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
    ]
  },
  {
    "s": "gap-mve-ecs-ntu-chinese-semester-language",
    "u": "nantong-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "other",
        "va": "2026-08-04",
        "tu": [
          8000,
          "semester",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-ecs-ntu-iclt-bachelor-bachelor",
    "u": "nantong-university",
    "ne": "International Education of Chinese Language",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": [
      {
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
    ]
  },
  {
    "s": "gap-mve-jzh-nufe-accounting-bachelor-bachelor",
    "u": "nanjing-university-of-finance-and-economics",
    "ne": "Accounting",
    "nz": "会计学",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-03",
        "tu": [
          17000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-jzh-nufe-ai-master-master",
    "u": "nanjing-university-of-finance-and-economics",
    "ne": "Artificial Intelligence",
    "nz": "人工智能",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-03",
        "tu": [
          23000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-jzh-nufe-chinese-foundation-foundation",
    "u": "nanjing-university-of-finance-and-economics",
    "ne": "Chinese Foundation Program",
    "nz": "汉语预科项目",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-03",
        "tu": [
          13000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-jzh-nufe-chinese-literature-bachelor-bachelor",
    "u": "nanjing-university-of-finance-and-economics",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-03",
        "tu": [
          17000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-jzh-nuist-chinese-literature-bachelor-bachelor",
    "u": "nanjing-university-of-information-science-and-technology",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-03",
        "cl": "2026-05-07",
        "note": [
          "NUIST's official scholarship guide lists a four-year Chinese Language and Literature bachelor's route for international applicants.",
          "南京信息工程大学官方奖学金指南列出面向国际申请人的四年制汉语言文学本科项目。"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-jzh-nuist-iclt-master-master",
    "u": "nanjing-university-of-information-science-and-technology",
    "ne": "Master of International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-03",
        "cl": "2026-05-07",
        "note": [
          "The official 2026 NUIST guide lists the two-year master's route and its international eligibility; the May 7 deadline is closed.",
          "南京信息工程大学2026年官方指南列出两年制国际中文教育硕士，5月7日截止日期已过。"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-jzh-nuist-iclt-one-year-language",
    "u": "nanjing-university-of-information-science-and-technology",
    "ne": "International Chinese Language Education — One-Year Study",
    "nz": "国际中文教育一学年研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 11,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-03",
        "cl": "2026-05-07",
        "note": [
          "The official guide confirms the 11-month one-year international Chinese route; the 2026 application deadline has passed.",
          "官方指南确认11个月的一学年国际中文研修，2026年申请截止日期已过。"
        ]
      }
    ]
  },
  {
    "s": "gap-mve-jzh-nuist-iclt-semester-language",
    "u": "nanjing-university-of-information-science-and-technology",
    "ne": "International Chinese Language Education — One-Semester Study",
    "nz": "国际中文教育一学期研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-03",
        "cl": "2026-05-07",
        "note": [
          "NUIST confirms a five-month semester route. The September intake is closed, while the official deadline for March 2027 is October 29, 2026.",
          "南京信息工程大学确认五个月一学期项目；九月入学已截止，2027年3月入学截止到2026年10月29日。"
        ]
      },
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "spring",
        "va": "2026-08-03",
        "cl": "2026-10-29",
        "note": [
          "NUIST confirms a five-month semester route. The September intake is closed, while the official deadline for March 2027 is October 29, 2026.",
          "南京信息工程大学确认五个月一学期项目；九月入学已截止，2027年3月入学截止到2026年10月29日。"
        ]
      }
    ]
  },
  {
    "s": "gap-nenu-2026-bachelor-tcsol-bachelor",
    "u": "northeast-normal-university",
    "ne": "Bachelor of Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育本科",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-02",
        "cl": "2026-04-30",
        "note": [
          "A four-year undergraduate TCSOL route explicitly open to international scholarship applicants.",
          "明确面向国际奖学金申请人的四年制汉语国际教育本科项目。"
        ]
      }
    ]
  },
  {
    "s": "gap-nenu-2026-one-year-chinese-literature-language",
    "u": "northeast-normal-university",
    "ne": "One-year Chinese Language and Literature Study",
    "nz": "汉语言文学一年研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 11,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-02",
        "cl": "2026-04-30",
        "note": [
          "An eleven-month non-degree study route in Chinese language and literature for international participants.",
          "面向国际学习者的 11 个月汉语言文学非学历研修项目。"
        ]
      }
    ]
  },
  {
    "s": "gap-nju-2026-bachelor-tcsol-bachelor",
    "u": "nanjing-university",
    "ne": "Bachelor of Chinese Language and Literature (TCSOL)",
    "nz": "汉语言文学本科（汉语国际教育方向）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-02",
        "op": "2026-03-01",
        "cl": "2026-05-01",
        "note": [
          "A four-year Chinese language and literature bachelor's route with a TCSOL focus for international scholarship applicants.",
          "面向国际奖学金申请人的四年制汉语言文学本科（汉语国际教育方向）。"
        ]
      }
    ]
  },
  {
    "s": "gap-nju-2026-master-icle-master",
    "u": "nanjing-university",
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
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-02",
        "op": "2026-03-01",
        "cl": "2026-05-01",
        "note": [
          "A two-year master's program in international Chinese-language education explicitly recommended by NJU under the scholarship route.",
          "南京大学在奖学金申请路线中明确推荐的两年制国际中文教育硕士项目。"
        ]
      }
    ]
  },
  {
    "s": "gap-pku-depth-chinese-language-summer-school-other",
    "u": "peking-university",
    "ne": "Peking University Chinese Language Summer School",
    "nz": "北京大学汉语暑期学校",
    "d": "other",
    "c": "chinese-education",
    "l": "C",
    "m": 1,
    "mx": 2,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "other",
        "va": "2026-07-30",
        "op": "2025-12-01",
        "cl": "2026-07-04",
        "note": [
          "The official 2026 brochure offers one Chinese Language Summer School identity with four-, six-, and eight-week tracks, including Business Chinese. The formal month-granularity catalog stores a one-to-two-month range, while this summary preserves the exact options. Tuition is CNY 8,000, 11,000, or 14,000 by track.",
          "2026年官方简章公布同一汉语暑期学校下四周、六周、八周课程（含商务汉语）。正式目录按月保存一至两个月区间，本摘要保留精确周数；各课程学费分别为8000元、11000元或14000元。"
        ]
      }
    ]
  },
  {
    "s": "gap-pku-depth-gvs-chinese-language-language",
    "u": "peking-university",
    "ne": "General Visiting Student Program — Chinese Language Track",
    "nz": "普通进修生项目—汉语课程方向",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "mx": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-07-30",
        "tu": [
          18000,
          "semester",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-pku-depth-gvs-credit-courses-other",
    "u": "peking-university",
    "ne": "General Visiting Student Program — Credit Courses",
    "nz": "普通进修生项目—专业学分课程方向",
    "d": "other",
    "c": "other",
    "l": "U",
    "m": 6,
    "mx": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-07-30",
        "tu": [
          24000,
          "semester",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-pku-depth-research-scholar-other",
    "u": "peking-university",
    "ne": "Research Scholar Program",
    "nz": "研究学者项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "rolling",
        "it": "other",
        "va": "2026-07-30",
        "tu": [
          3320,
          "month",
          "confirmed"
        ],
        "note": [
          "The official visiting-program page states that international research scholars may apply all year round. PKU's official fee guidance lists CNY 3,320 per month; no fixed program duration or teaching language is inferred.",
          "访问项目官方页面明确国际研究学者全年可申请；北大官方费用指南列明每月3320元，不推断固定学制或授课语言。"
        ]
      }
    ]
  },
  {
    "s": "gap-pku-depth-senior-visiting-student-other",
    "u": "peking-university",
    "ne": "Senior Visiting Student Program",
    "nz": "高级进修生项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "m": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-07-30",
        "op": "2026-03-01",
        "cl": "2026-03-31",
        "note": [
          "The official PKU page confirms a one-year research-oriented program for non-Chinese applicants with a master's degree or above. Tuition is field-specific: CNY 30,000 for humanities or CNY 34,000 for sciences per academic year.",
          "北大官方页面确认面向具有硕士及以上学历的非中国籍申请人的一年制研究型高级进修项目；文科学费每学年30000元，理科34000元。"
        ]
      }
    ]
  },
  {
    "s": "gap-pku-depth-spring-four-week-chinese-other",
    "u": "peking-university",
    "ne": "Spring Four-week Chinese Language Studies Program",
    "nz": "春季四周汉语学习项目",
    "d": "other",
    "c": "chinese-education",
    "l": "C",
    "m": 1,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "spring",
        "va": "2026-07-30",
        "tu": [
          8000,
          "program",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-pku-depth-undergraduate-international-degree-entry-bachelor",
    "u": "peking-university",
    "ne": "Undergraduate Degree Programs for International Students",
    "nz": "外国留学生本科项目",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-07-30",
        "op": "2025-12-19",
        "cl": "2026-07-10",
        "note": [
          "The official 2026 notices confirm direct and entrance-examination application routes for international undergraduates. PKU academic guidance states that undergraduate programs are Chinese-taught with a standard four-year duration; extensions up to six years are an academic limit, not the published program length. No individual major is inferred.",
          "2026年官方通知确认外国留学生本科免笔试及入学考试两类申请渠道。北大学业指南说明本科项目采用中文授课，标准学制四年；最长六年属于修业年限上限，不作为项目学制发布。本记录不推断具体专业。"
        ]
      }
    ]
  },
  {
    "s": "gap-pku-depth-yenching-china-studies-master-master",
    "u": "peking-university",
    "ne": "Yenching Academy Master's Program in China Studies",
    "nz": "燕京学堂中国学硕士项目",
    "d": "master",
    "c": "other",
    "l": "U",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-07-30",
        "op": "2025-09-10",
        "cl": "2025-12-01",
        "note": [
          "The official 2026 entry notice confirms a two-year interdisciplinary China Studies master's program open to non-Chinese applicants. All admitted students receive the Yenching Fellowship; teaching language is not inferred from application-language requirements.",
          "2026年官方招生通知确认面向非中国籍申请人的两年制跨学科中国学硕士项目，所有录取者均获燕京奖学金；不根据申请材料语言推断授课语言。"
        ]
      }
    ]
  },
  {
    "s": "gap-pku-depth-yuke-pre-university-foundation",
    "u": "peking-university",
    "ne": "PKU Yuke / Pre-university Program for International Students",
    "nz": "北京大学外国留学生预科项目",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "m": 12,
    "mx": 18,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-07-30",
        "tu": [
          27000,
          "semester",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-prog-mew-ne-neau-international-chinese-education-master-master",
    "u": "northeast-agricultural-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-03",
        "op": "2025-11-01",
        "cl": "2026-03-15",
        "note": [
          "The official 2026 postgraduate scholarship catalog lists a three-year Chinese-taught master's in International Chinese Language Education.",
          "2026年官方研究生奖学金专业目录列出三年制中文授课国际中文教育硕士。"
        ]
      }
    ]
  },
  {
    "s": "gap-prog-mew-ne-neau-tcsol-bachelor-bachelor",
    "u": "northeast-agricultural-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-03",
        "tu": [
          16000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-prog-mew-ne-qust-chinese-language-literature-bachelor-bachelor",
    "u": "qingdao-university-of-science-and-technology",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "other",
        "va": "2026-08-03",
        "tu": [
          17000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-prog-mew-ne-qust-chinese-language-semester-language",
    "u": "qingdao-university-of-science-and-technology",
    "ne": "Chinese Language Program — One Semester",
    "nz": "汉语进修生项目（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": [
      {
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
    ]
  },
  {
    "s": "gap-prog-mew-nnw-neepu-electrical-engineering-bachelor-bachelor",
    "u": "northeast-electric-power-university",
    "ne": "Electrical Engineering and Automation",
    "nz": "电气工程及其自动化",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-05",
        "tu": [
          19000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-prog-mew-nnw-neepu-energy-power-engineering-bachelor-bachelor",
    "u": "northeast-electric-power-university",
    "ne": "Energy and Power Engineering",
    "nz": "能源与动力工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-05",
        "tu": [
          19000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-prog-mew-nnw-nwupl-chinese-language-language",
    "u": "northwest-university-of-political-science-and-law",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-05",
        "tu": [
          8000,
          "semester",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-prog-mew-nnw-nwupl-law-master-master",
    "u": "northwest-university-of-political-science-and-law",
    "ne": "Law",
    "nz": "法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-05",
        "tu": [
          18000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-prog-mew-nss-ncepu-chinese-language-language",
    "u": "north-china-electric-power-university",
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
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-08-04",
        "tu": [
          18000,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-remaining-nbu-nondegree-chinese-language-language",
    "u": "ningbo-university",
    "ne": "Chinese Language Program",
    "nz": "汉语语言项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "other",
        "va": "2026-07-30",
        "note": [
          "The official international-student admissions page explicitly offers a non-degree Chinese language program and directs individual applicants to the university's international admission website. No current program-specific dates or fees were verified.",
          "The official international-student admissions page explicitly offers a non-degree Chinese language program and directs individual applicants to the university's international admission website. No current program-specific dates or fees were verified."
        ]
      }
    ]
  },
  {
    "s": "gap-sparse-depth-0808-ouc-business-administration-bachelor-bachelor",
    "u": "ocean-university-of-china",
    "ne": "Business Administration",
    "nz": "工商管理",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-08"
  },
  {
    "s": "gap-sparse-depth-0808-ouc-computer-science-and-technology-bachelor-bachelor",
    "u": "ocean-university-of-china",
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
    "s": "gap-sparse-depth-0808-ouc-international-economics-and-trade-bachelor-bachelor",
    "u": "ocean-university-of-china",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-08"
  },
  {
    "s": "gap-wave3-depth-nenu-education-bachelor-bachelor",
    "u": "northeast-normal-university",
    "ne": "Education (Bachelor)",
    "nz": "教育学（本科）",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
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
    ]
  },
  {
    "s": "gap-wave3-depth-nenu-finance-bachelor-bachelor",
    "u": "northeast-normal-university",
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
    "cy": [
      {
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
    ]
  },
  {
    "s": "gap-wave3-depth-nenu-international-chinese-education-master-master",
    "u": "northeast-normal-university",
    "ne": "International Chinese Language Education (Master)",
    "nz": "国际中文教育（汉语国际教育）硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-07-30",
        "tu": [
          18600,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-wave4-depth-qdu-international-chinese-education-master-master",
    "u": "qingdao-university",
    "ne": "International Chinese Language Education (Master)",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "not-announced",
        "it": "autumn",
        "va": "2026-07-30",
        "tu": [
          20500,
          "academic-year",
          "reference"
        ]
      }
    ]
  },
  {
    "s": "gap-wave5-nbu-general-scholar-other",
    "u": "ningbo-university",
    "ne": "General Scholar Program",
    "nz": "普通进修生项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-31"
  },
  {
    "s": "gap-wave5-nbu-senior-scholar-other",
    "u": "ningbo-university",
    "ne": "Senior Scholar Program",
    "nz": "高级进修生项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-31"
  },
  {
    "s": "gap-wave8-2-nwupl-cross-border-ecommerce-bachelor-bachelor",
    "u": "northwest-university-of-political-science-and-law",
    "ne": "Cross-Border E-Commerce (Bachelor's Program)",
    "nz": "跨境电子商务本科项目",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "mx": 72,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-02",
        "cl": "2026-06-20",
        "note": [
          "NWUPL's current guide explicitly lists Cross-Border E-Commerce for international bachelor's applicants, taught in Chinese over 4–6 years. The 2026 cycle is closed.",
          "西北政法大学当前简章明确列出面向国际本科申请人的跨境电子商务，中文授课、学制4至6年；2026周期已关闭。"
        ]
      }
    ]
  },
  {
    "s": "gap-wave8-2-nwupl-law-bachelor-bachelor",
    "u": "northwest-university-of-political-science-and-law",
    "ne": "Law (Bachelor's Program)",
    "nz": "法学本科项目",
    "d": "bachelor",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 72,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": [
      {
        "ay": "2026-2027",
        "st": "stale",
        "ds": "published",
        "it": "autumn",
        "va": "2026-08-02",
        "cl": "2026-06-20",
        "note": [
          "The official 2026 guide lists Law among Chinese-taught bachelor's programs with a 4–6 year study range and an online personal application route. The June 20 deadline is closed.",
          "官方2026简章将法学列入中文授课本科，学制4至6年并提供个人在线申请；6月20日截止，当前已关闭。"
        ]
      }
    ]
  },
  {
    "s": "gap-wave8-final-nau-chinese-language-nondegree-language",
    "u": "nanjing-audit-university",
    "ne": "Chinese Language Non-degree Program",
    "nz": "汉语语言非学历项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  }
]

export const PROGRAM_DETAIL_SHARD_16: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
