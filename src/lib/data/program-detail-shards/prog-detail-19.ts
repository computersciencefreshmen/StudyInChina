import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 19 (60 programmes): uncovered official programmes at
 * universities whose slug starts with g-l, sorted ascending by programme slug.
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
  "guangdong-medical-university": {
    "en": "Guangdong Medical University",
    "zh": "广东医科大学",
    "ce": "Dongguan",
    "cz": "东莞"
  },
  "guangdong-university-of-foreign-studies": {
    "en": "Guangdong University of Foreign Studies",
    "zh": "广东外语外贸大学",
    "ce": "Guangzhou",
    "cz": "广州"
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
  "guangxi-university-of-chinese-medicine": {
    "en": "Guangxi University of Chinese Medicine",
    "zh": "广西中医药大学",
    "ce": "Nanning",
    "cz": "南宁"
  },
  "guangzhou-academy-of-fine-arts": {
    "en": "Guangzhou Academy of Fine Arts",
    "zh": "广州美术学院",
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
  "hainan-normal-university": {
    "en": "Hainan Normal University",
    "zh": "海南师范大学",
    "ce": "Haikou",
    "cz": "海口"
  },
  "hangzhou-normal-university": {
    "en": "Hangzhou Normal University",
    "zh": "杭州师范大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "harbin-medical-university": {
    "en": "Harbin Medical University",
    "zh": "哈尔滨医科大学",
    "ce": "Harbin",
    "cz": "哈尔滨"
  },
  "hebei-normal-university": {
    "en": "Hebei Normal University",
    "zh": "河北师范大学",
    "ce": "Shijiazhuang",
    "cz": "石家庄"
  },
  "hebei-university": {
    "en": "Hebei University",
    "zh": "河北大学",
    "ce": "Baoding",
    "cz": "保定"
  },
  "hebei-university-of-technology": {
    "en": "Hebei University of Technology",
    "zh": "河北工业大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "hefei-university-of-technology": {
    "en": "Hefei University of Technology",
    "zh": "合肥工业大学",
    "ce": "Hefei",
    "cz": "合肥"
  },
  "heilongjiang-university": {
    "en": "Heilongjiang University",
    "zh": "黑龙江大学",
    "ce": "Harbin",
    "cz": "哈尔滨"
  },
  "henan-normal-university": {
    "en": "Henan Normal University",
    "zh": "河南师范大学",
    "ce": "Xinxiang",
    "cz": "新乡"
  },
  "henan-university-of-technology": {
    "en": "Henan University of Technology",
    "zh": "河南工业大学",
    "ce": "Zhengzhou",
    "cz": "郑州"
  },
  "inner-mongolia-normal-university": {
    "en": "Inner Mongolia Normal University",
    "zh": "内蒙古师范大学",
    "ce": "Hohhot",
    "cz": "呼和浩特市"
  },
  "inner-mongolia-university": {
    "en": "Inner Mongolia University",
    "zh": "内蒙古大学",
    "ce": "Hohhot",
    "cz": "呼和浩特市"
  },
  "jiangsu-university-of-science-and-technology": {
    "en": "Jiangsu University of Science and Technology",
    "zh": "江苏科技大学",
    "ce": "Zhenjiang",
    "cz": "镇江"
  },
  "jiangxi-normal-university": {
    "en": "Jiangxi Normal University",
    "zh": "江西师范大学",
    "ce": "Nanchang",
    "cz": "南昌"
  },
  "liaoning-normal-university": {
    "en": "Liaoning Normal University",
    "zh": "辽宁师范大学",
    "ce": "Dalian",
    "cz": "大连市"
  }
}

const FACTS: Fact[] = [
  {
    "s": "gap-mew-scws-hainnu-standard-chinese-language-language",
    "u": "hainan-normal-university",
    "ne": "Standard Chinese Language Program",
    "nz": "标准汉语进修项目",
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
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-04",
      "tu": [
        14000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-scws-hainnu-tcsol-bachelor-bachelor",
    "u": "hainan-normal-university",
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
        16000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-scws-hmu-nursing-bachelor-chinese-bachelor",
    "u": "hainan-medical-university",
    "ne": "Nursing (Chinese-taught)",
    "nz": "护理学（中文授课）",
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
      "it": "other",
      "va": "2026-08-04",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-scws-hmu-traditional-chinese-medicine-bachelor-bachelor",
    "u": "hainan-medical-university",
    "ne": "Traditional Chinese Medicine",
    "nz": "中医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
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
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-scws-htu-chinese-language-program-language",
    "u": "henan-normal-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mew-scws-htu-mathematics-master-master",
    "u": "henan-normal-university",
    "ne": "Mathematics",
    "nz": "数学",
    "d": "master",
    "c": "science",
    "l": "U",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mew-scws-htu-physics-doctorate-doctorate",
    "u": "henan-normal-university",
    "ne": "Physics",
    "nz": "物理学",
    "d": "doctorate",
    "c": "science",
    "l": "U",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mve-ecma-gafa-art-studies-doctorate-doctorate",
    "u": "guangzhou-academy-of-fine-arts",
    "ne": "Art Studies",
    "nz": "艺术学",
    "d": "doctorate",
    "c": "art-design",
    "l": "C",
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
        68000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-gafa-chinese-painting-bachelor-bachelor",
    "u": "guangzhou-academy-of-fine-arts",
    "ne": "Chinese Painting",
    "nz": "中国画",
    "d": "bachelor",
    "c": "other",
    "l": "C",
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
        38000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecma-gafa-visual-communication-bachelor-bachelor",
    "u": "guangzhou-academy-of-fine-arts",
    "ne": "Visual Communication Design",
    "nz": "视觉传达设计",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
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
        38000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecs-hfut-biomedical-engineering-bachelor-bachelor",
    "u": "hefei-university-of-technology",
    "ne": "Biomedical Engineering",
    "nz": "生物医学工程",
    "d": "bachelor",
    "c": "medicine",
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
        22000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecs-hfut-international-economics-bachelor-bachelor",
    "u": "hefei-university-of-technology",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        22000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-ecs-jxnu-iclt-bachelor-bachelor",
    "u": "jiangxi-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mve-ecs-jxnu-iclt-master-master",
    "u": "jiangxi-normal-university",
    "ne": "Master of International Chinese Language Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mve-jzh-just-management-science-doctorate-doctorate",
    "u": "jiangsu-university-of-science-and-technology",
    "ne": "Management Science and Engineering",
    "nz": "管理科学与工程",
    "d": "doctorate",
    "c": "engineering",
    "l": "U",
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
      "tu": [
        25000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-just-mba-master-master",
    "u": "jiangsu-university-of-science-and-technology",
    "ne": "Master of Business Administration",
    "nz": "工商管理硕士（MBA）",
    "d": "master",
    "c": "business",
    "l": "U",
    "m": 24,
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
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-gdufs-chinese-business-bachelor-bachelor",
    "u": "guangdong-university-of-foreign-studies",
    "ne": "Chinese Language (Business Chinese)",
    "nz": "汉语言（商务汉语）",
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
        ""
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
    "s": "gap-prog-gdufs-chinese-culture-communication-bachelor-bachelor",
    "u": "guangdong-university-of-foreign-studies",
    "ne": "Chinese Language (Culture and Communication)",
    "nz": "汉语言（文化传播）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        ""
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
        20000,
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
    "s": "gap-prog-gdufs-chinese-thai-translation-bachelor-bachelor",
    "u": "guangdong-university-of-foreign-studies",
    "ne": "Chinese Language (Chinese–Thai Translation)",
    "nz": "汉语言（中泰翻译）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        ""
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
        20000,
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
    "s": "gap-prog-mew-ne-imu-chinese-one-semester-spring-language",
    "u": "inner-mongolia-university",
    "ne": "One-Semester Chinese and Chinese Culture Study Program",
    "nz": "一学期汉语与中国文化研修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-08-03",
      "op": "2026-03-02",
      "cl": "2026-10-31",
      "note": [
        "The current official guide offers a five-month spring 2027 semester in Chinese education, literature/history/philosophy, or Chinese cultural topics; applications remain open through October 31, 2026.",
        "当前官方简章设置2027年春季五个月研修，方向含国际中文教育、汉语言文学/历史/哲学及中国文化主题，申请截至2026年10月31日。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-ne-imu-chinese-one-year-language",
    "u": "inner-mongolia-university",
    "ne": "One-Academic-Year Chinese Study Program",
    "nz": "一学年汉语研修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 11,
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
      "cl": "2026-05-15",
      "note": [
        "The official 2026 guide offers an 11-month Chinese study route in International Chinese Education, Chinese literature/history/philosophy, or general Chinese.",
        "2026年官方简章设置11个月的一学年研修，方向包括国际中文教育、汉语言文学/中国历史/中国哲学及汉语研修。"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nnw-hebtu-chinese-language-literature-bachelor-bachelor",
    "u": "hebei-normal-university",
    "ne": "Chinese Language and Literature (International Chinese Education)",
    "nz": "中国语言文学类（汉语国际教育）",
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
      "it": "autumn",
      "va": "2026-08-05",
      "tu": [
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nnw-hebtu-international-chinese-education-doctorate-doctorate",
    "u": "hebei-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "doctorate",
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
      "it": "autumn",
      "va": "2026-08-05",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nnw-hebtu-international-chinese-education-master-master",
    "u": "hebei-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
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
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nnw-lnnu-chinese-language-bachelor-bachelor",
    "u": "liaoning-normal-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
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
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nnw-lnnu-chinese-language-study-language",
    "u": "liaoning-normal-university",
    "ne": "Chinese Language Study",
    "nz": "汉语语言进修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 12,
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
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nnw-lnnu-international-chinese-education-master-master",
    "u": "liaoning-normal-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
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
    "s": "gap-prog-mew-nss-hebut-business-administration-bachelor-bachelor",
    "u": "hebei-university-of-technology",
    "ne": "Business Administration",
    "nz": "工商管理",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        14000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-prog-mew-nss-hebut-international-chinese-education-bachelor-bachelor",
    "u": "hebei-university-of-technology",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        14000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-sparse-depth-0808-gxu-chinese-language-major-bachelor-bachelor",
    "u": "guangxi-university",
    "ne": "Chinese Language Major",
    "nz": "汉语言专业",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-08",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-08",
      "tu": [
        11000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-sparse-depth-0808-gxu-chinese-language-student-language",
    "u": "guangxi-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修生项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-08",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-08",
      "tu": [
        10500,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-gdmu-biomedical-engineering-bachelor-bachelor",
    "u": "guangdong-medical-university",
    "ne": "Biomedical Engineering",
    "nz": "生物医学工程",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-gdmu-clinical-medicine-bachelor-bachelor",
    "u": "guangdong-medical-university",
    "ne": "Clinical Medicine",
    "nz": "临床医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-gdmu-pharmacy-bachelor-bachelor",
    "u": "guangdong-medical-university",
    "ne": "Pharmacy",
    "nz": "药学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-gdmu-stomatology-bachelor-bachelor",
    "u": "guangdong-medical-university",
    "ne": "Stomatology",
    "nz": "口腔医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-guet-chinese-language-program-language",
    "u": "guilin-university-of-electronic-technology",
    "ne": "Chinese Language Program",
    "nz": "汉语课程",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "mx": 12,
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
        11000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-gxnu-chinese-language-culture-language",
    "u": "guangxi-normal-university",
    "ne": "Chinese Language and Culture Program",
    "nz": "汉语言文化项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-gxnu-mtcsol-master-master",
    "u": "guangxi-normal-university",
    "ne": "Master of Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-wave3-gxtcmu-acupuncture-tuina-bachelor-bachelor",
    "u": "guangxi-university-of-chinese-medicine",
    "ne": "Acupuncture, Moxibustion and Tuina",
    "nz": "针灸推拿学",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 60,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "cl": "2026-05-25",
      "note": [
        "The official 2026 international scholarship guide explicitly lists Acupuncture, Moxibustion and Tuina, taught in Chinese for 5 years, and allows eligible ASEAN applicants to apply directly to the university.",
        "2026国际奖学金官方简章明确列出针灸推拿学，中文授课，学制五年，符合条件的东盟申请人可直接向学校申请。"
      ]
    }
  },
  {
    "s": "gap-wave3-gxtcmu-chinese-internal-medicine-master-master",
    "u": "guangxi-university-of-chinese-medicine",
    "ne": "Chinese Internal Medicine",
    "nz": "中医内科学",
    "d": "master",
    "c": "medicine",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "cl": "2026-05-25",
      "note": [
        "The official 2026 international scholarship guide explicitly lists Chinese Internal Medicine, taught in Chinese for 3 years, and allows eligible ASEAN applicants to apply directly to the university.",
        "2026国际奖学金官方简章明确列出中医内科学，中文授课，学制三年，符合条件的东盟申请人可直接向学校申请。"
      ]
    }
  },
  {
    "s": "gap-wave3-gxtcmu-chinese-medicine-bachelor-bachelor",
    "u": "guangxi-university-of-chinese-medicine",
    "ne": "Chinese Medicine",
    "nz": "中医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 60,
    "mx": 96,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "cl": "2026-05-25",
      "note": [
        "The official 2026 international scholarship guide explicitly lists Chinese Medicine, taught in Chinese for 5 years, and allows eligible ASEAN applicants to apply directly to the university.",
        "2026国际奖学金官方简章明确列出中医学，中文授课，学制五年，符合条件的东盟申请人可直接向学校申请。"
      ]
    }
  },
  {
    "s": "gap-wave3-gxtcmu-history-literature-chinese-medicine-doctorate-doctorate",
    "u": "guangxi-university-of-chinese-medicine",
    "ne": "History and Literature of Chinese Medicine",
    "nz": "中医医史文献",
    "d": "doctorate",
    "c": "medicine",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "cl": "2026-05-25",
      "note": [
        "The official 2026 international scholarship guide explicitly lists History and Literature of Chinese Medicine, taught in Chinese for 3 years, and allows eligible ASEAN applicants to apply directly to the university.",
        "2026国际奖学金官方简章明确列出中医医史文献，中文授课，学制三年，符合条件的东盟申请人可直接向学校申请。"
      ]
    }
  },
  {
    "s": "gap-wave3-haut-b-food-science-and-engineering-bachelor",
    "u": "henan-university-of-technology",
    "ne": "Food Science and Engineering",
    "nz": "食品科学与工程",
    "d": "bachelor",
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
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-30",
      "op": "2026-04-01",
      "tu": [
        10000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The current guide states four years and CNY 10,000 per year for 2026 undergraduate study; HAUT's official international-student major catalogue identifies Food Science and Engineering at bachelor level. The application period is only stated as April–July, so the site must not show it as open without a day-level deadline.",
        "当期简章公布2026年本科为四年制、学费10000元/年；学校国际学生特色专业目录将食品科学与工程列为本科项目。申请期仅写“4月至7月”，无日级截止日期，因此不得显示为开放。"
      ]
    }
  },
  {
    "s": "gap-wave3-haut-m-applied-economics-master",
    "u": "henan-university-of-technology",
    "ne": "Applied Economics",
    "nz": "应用经济学",
    "d": "master",
    "c": "business",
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
      "op": "2026-04-01",
      "note": [
        "The official 2026 guide names Applied Economics in its master's scholarship conditions and gives a three-year master's structure.",
        "2026年官方简章在硕士奖学金条件中明确列出应用经济学，并公布硕士学制为三年。"
      ]
    }
  },
  {
    "s": "gap-wave3-haut-m-computer-science-and-technology-master",
    "u": "henan-university-of-technology",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "master",
    "c": "engineering",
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
      "op": "2026-04-01",
      "note": [
        "The current guide gives a three-year master's structure and explicitly sets scholarship eligibility conditions for Computer Science and Technology applicants; no day-level deadline or unverified tuition is inferred.",
        "当期简章公布硕士学制三年，并明确列出计算机科学与技术申请人的奖学金条件；不推断日级截止日期或未核实学费。"
      ]
    }
  },
  {
    "s": "gap-wave3-haut-nondegree-chinese-language-language",
    "u": "henan-university-of-technology",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "mx": 12,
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
      "op": "2026-04-01",
      "tu": [
        10000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The 2026 official guide offers elementary and intermediate Chinese classes for one semester or one year and publishes CNY 10,000 annual tuition for the one-year language route.",
        "2026年官方简章提供一学期或一学年的初级和中级汉语班，并公布一年制语言生学费为10000元/年。"
      ]
    }
  },
  {
    "s": "gap-wave3-hmu-d-international-postgraduate-programs-doctorate",
    "u": "harbin-medical-university",
    "ne": "International Doctoral Degree Programs",
    "nz": "国际学生博士学位项目",
    "d": "doctorate",
    "c": "other",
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
      "op": "2025-11-01",
      "cl": "2026-03-05",
      "note": [
        "The official 2026 notice explicitly accepts doctoral applicants and covers all postgraduate programs under two scholarship routes; the current cycle is closed.",
        "2026年官方通知明确接受博士申请，且两类奖学金覆盖全部研究生专业；当期申请已关闭。"
      ]
    }
  },
  {
    "s": "gap-wave3-hmu-m-international-postgraduate-programs-master",
    "u": "harbin-medical-university",
    "ne": "International Master's Degree Programs",
    "nz": "国际学生硕士学位项目",
    "d": "master",
    "c": "other",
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
      "op": "2025-11-01",
      "cl": "2026-03-05",
      "note": [
        "The official scholarship notice accepts master's applicants and states that the high-level graduate and Eurasian joint schemes cover all HMU postgraduate programs; the 2026 application period ended on 5 March.",
        "官方奖学金通知接受硕士申请，并说明高水平研究生项目及欧亚国家联合奖学金覆盖哈医大全部研究生专业；2026年申请已于3月5日截止。"
      ]
    }
  },
  {
    "s": "gap-wave4-fastpack-hlju-chinese-language-literature-bachelor-bachelor",
    "u": "heilongjiang-university",
    "ne": "Chinese Language and Literature for International Students (Bachelor)",
    "nz": "来华留学生汉语言文学（本科）",
    "d": "bachelor",
    "c": "chinese-education",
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
        7750,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-fastpack-hlju-international-economics-trade-bachelor-bachelor",
    "u": "heilongjiang-university",
    "ne": "International Economics and Trade for International Students (Bachelor)",
    "nz": "来华留学生国际经济与贸易（本科）",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 60,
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
        7750,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-gzhu-incoming-exchange-student-other",
    "u": "guangzhou-university",
    "ne": "Incoming Exchange Student Program",
    "nz": "来华交换生项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-31"
  },
  {
    "s": "gap-wave5-west-gzu-data-science-big-data-bachelor-bachelor",
    "u": "guizhou-university",
    "ne": "Data Science and Big Data Technology (Bachelor)",
    "nz": "数据科学与大数据技术（本科）",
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
        15500,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-west-gzu-international-economics-trade-bachelor-bachelor",
    "u": "guizhou-university",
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
      "it": "other",
      "va": "2026-07-31",
      "tu": [
        14000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave5-west-gzu-tea-science-bachelor-bachelor",
    "u": "guizhou-university",
    "ne": "Tea Science (Bachelor)",
    "nz": "茶学（本科）",
    "d": "bachelor",
    "c": "science",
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
        15500,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave7-hbu-chinese-language-bachelor-bachelor",
    "u": "hebei-university",
    "ne": "Chinese Language (Bachelor's Program)",
    "nz": "汉语言本科项目",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-hbu-tcsol-master-master",
    "u": "hebei-university",
    "ne": "Teaching Chinese to Speakers of Other Languages (Master's Program)",
    "nz": "汉语国际教育硕士项目",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-hznu-education-doctorate-doctorate",
    "u": "hangzhou-normal-university",
    "ne": "Education (Doctoral Program)",
    "nz": "教育学博士项目",
    "d": "doctorate",
    "c": "humanities",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-hznu-preventive-medicine-health-management-doctorate-doctorate",
    "u": "hangzhou-normal-university",
    "ne": "Preventive Medicine and Health Management (Doctoral Program)",
    "nz": "预防医学与健康管理博士项目",
    "d": "doctorate",
    "c": "medicine",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-01"
  },
  {
    "s": "gap-wave7-imnu-economics-bachelor-bachelor",
    "u": "inner-mongolia-normal-university",
    "ne": "Economics (Bachelor's Program)",
    "nz": "经济学本科项目",
    "d": "bachelor",
    "c": "business",
    "l": "C",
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
        "The current IMNU self-funded international catalog lists Economics as a Chinese-taught bachelor program. The guide sets liberal-arts bachelor tuition at CNY 14,000 per year and accepts the second 2026 application period through 15 August.",
        "内蒙古师范大学当前自费国际学生目录列有中文授课经济学本科；文科本科每学年14000元，2026年第二申请阶段截至8月15日。"
      ]
    }
  },
  {
    "s": "gap-wave7-imnu-international-chinese-language-education-master-master",
    "u": "inner-mongolia-normal-university",
    "ne": "International Chinese Language Education (Master's Program)",
    "nz": "国际中文教育硕士项目",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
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
        18000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "IMNU's current official catalog lists International Chinese Language Education as a Chinese-taught master's program for self-funded international students. Liberal-arts master's tuition is CNY 18,000 per year and the second 2026 application period closes 15 August.",
        "内蒙古师范大学当前官方目录将国际中文教育列为面向自费国际学生的中文授课硕士项目；文科硕士每学年18000元，2026年第二申请阶段8月15日截止。"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_19: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
