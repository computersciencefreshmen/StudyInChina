import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 15 (60 programmes): uncovered official programmes at
 * universities whose slug starts with g-l (Guizhou, Hainan, Harbin, Hebei,
 * Hefei, Heilongjiang, Henan, Hohai, Huazhong, Hubei, Hunan, Inner Mongolia,
 * Jiangsu, Jiangxi, Jilin, Jinan, Jining, Kunming, Lanzhou, Liaoning, ...),
 * sorted ascending by programme slug.
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines
 * and fees are never invented.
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
  const both = f.l === 'EC'; const lang = both ? t('English and Chinese', '英文和中文') : f.l === 'E' ? t('English', '英文') : t('Chinese', '中文')
  const durAdj = f.m != null ? (f.mx && f.mx > f.m ? durNoun(f.m, f.mx) : f.m % 12 === 0 ? t(f.m + '-month (' + f.m / 12 + '-year)', f.m + '个月（' + f.m / 12 + '年）') : t(f.m + '-month', f.m + '个月')) : null
  const dur = f.m != null ? durNoun(f.m, f.mx) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = f.ne + ' is a ' + (durAdj ? durAdj.en + ' ' : '') + deg.tag.en + ' programme offered by ' + locEn + '. Catalogue teaching language: ' + lang.en + '; discipline: ' + disc.en + '. ' + (durAdj ? '' : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (durAdj ? durAdj.zh : '') + deg.tag.zh + '项目。目录标注授课语言为' + lang.zh + '，学科归类为' + disc.zh + '。' + (durAdj ? '' : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lpPrefix = both ? t('Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.', '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。') : f.l === 'E' ? t('Catalogue teaching language: English.', '目录标注授课语言：英文。') : t('Catalogue teaching language: Chinese.', '目录标注授课语言：中文。')
  const lrItems = f.lr?.length ? f.lr.map(([k, v]) => LR_TEXT[k + '::' + v] ?? t(k + ' ' + v, k + ' ' + v)) : null
  const lrEn = lrItems ? ' Language benchmark(s) on record: ' + lrItems.map((i) => i.en).join('; ') + '.' + (lrItems.length > 1 ? ' Listed together without stating whether they are alternatives; the university’s notice decides.' : '') : ' No ' + (both ? 'language-test' : f.l === 'E' ? 'English-proficiency' : 'HSK') + ' threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = lrItems ? '记录中的语言要求：' + lrItems.map((i) => i.zh).join('；') + '。' + (lrItems.length > 1 ? '记录并列列出，未说明是否为任选其一，以学校招生简章为准。' : '') : '本项目记录中未载明' + (both ? '语言考试' : f.l === 'E' ? '英语水平' : 'HSK') + '门槛；认可的考试及分数请以官方页面为准。'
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
  "guizhou-medical-university": {
    "en": "Guizhou Medical University",
    "zh": "贵州医科大学",
    "ce": "Guiyang",
    "cz": "贵阳"
  },
  "jining-medical-university": {
    "en": "Jining Medical University",
    "zh": "济宁医学院",
    "ce": "Jining",
    "cz": "济宁"
  },
  "guangdong-university-of-foreign-studies": {
    "en": "Guangdong University of Foreign Studies",
    "zh": "广东外语外贸大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "guangzhou-university": {
    "en": "Guangzhou University",
    "zh": "广州大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "hainan-university": {
    "en": "Hainan University",
    "zh": "海南大学",
    "ce": "Haikou",
    "cz": "海口"
  },
  "jinan-university": {
    "en": "Jinan University",
    "zh": "暨南大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "lanzhou-university": {
    "en": "Lanzhou University",
    "zh": "兰州大学",
    "ce": "Lanzhou",
    "cz": "兰州"
  },
  "guizhou-normal-university": {
    "en": "Guizhou Normal University",
    "zh": "贵州师范大学",
    "ce": "Guiyang",
    "cz": "贵阳"
  },
  "hebei-university": {
    "en": "Hebei University",
    "zh": "河北大学",
    "ce": "Baoding",
    "cz": "保定"
  },
  "heilongjiang-university": {
    "en": "Heilongjiang University",
    "zh": "黑龙江大学",
    "ce": "Harbin",
    "cz": "哈尔滨"
  },
  "huaqiao-university": {
    "en": "Huaqiao University",
    "zh": "华侨大学",
    "ce": "Quanzhou",
    "cz": "泉州"
  },
  "harbin-normal-university": {
    "en": "Harbin Normal University",
    "zh": "哈尔滨师范大学",
    "ce": "Harbin",
    "cz": "哈尔滨"
  },
  "hangzhou-normal-university": {
    "en": "Hangzhou Normal University",
    "zh": "杭州师范大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "jilin-university": {
    "en": "Jilin University",
    "zh": "吉林大学",
    "ce": "Changchun",
    "cz": "长春市"
  },
  "guangxi-medical-university": {
    "en": "Guangxi Medical University",
    "zh": "广西医科大学",
    "ce": "Nanning",
    "cz": "南宁"
  },
  "guangzhou-university-of-chinese-medicine": {
    "en": "Guangzhou University of Chinese Medicine",
    "zh": "广州中医药大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "kunming-medical-university": {
    "en": "Kunming Medical University",
    "zh": "昆明医科大学",
    "ce": "Kunming",
    "cz": "昆明"
  },
  "guilin-medical-university": {
    "en": "Guilin Medical University",
    "zh": "桂林医科大学",
    "ce": "Guilin",
    "cz": "桂林"
  },
  "hainan-medical-university": {
    "en": "Hainan Medical University",
    "zh": "海南医科大学",
    "ce": "Haikou",
    "cz": "海口"
  },
  "guangdong-ocean-university": {
    "en": "Guangdong Ocean University",
    "zh": "广东海洋大学",
    "ce": "Zhanjiang",
    "cz": "湛江"
  },
  "guangdong-pharmaceutical-university": {
    "en": "Guangdong Pharmaceutical University",
    "zh": "广东药科大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "guilin-university-of-technology": {
    "en": "Guilin University of Technology",
    "zh": "桂林理工大学",
    "ce": "Guilin",
    "cz": "桂林"
  },
  "guangxi-minzu-university": {
    "en": "Guangxi Minzu University",
    "zh": "广西民族大学",
    "ce": "Nanning",
    "cz": "南宁"
  },
  "guangdong-university-of-finance-and-economics": {
    "en": "Guangdong University of Finance and Economics",
    "zh": "广东财经大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "guangxi-normal-university": {
    "en": "Guangxi Normal University",
    "zh": "广西师范大学",
    "ce": "Guilin",
    "cz": "桂林"
  },
  "jiangxi-university-of-finance-and-economics": {
    "en": "Jiangxi University of Finance and Economics",
    "zh": "江西财经大学",
    "ce": "Nanchang",
    "cz": "南昌"
  },
  "hainan-normal-university": {
    "en": "Hainan Normal University",
    "zh": "海南师范大学",
    "ce": "Haikou",
    "cz": "海口"
  }
}

const FACTS: Fact[] = [
  {
    "s": "gap-breadth-gzmu-b-stomatology-bachelor",
    "u": "guizhou-medical-university",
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
      "it": "other",
      "va": "2026-07-30",
      "note": [
        "The university's official international admissions source identifies Stomatology as a five-year Chinese-taught bachelor program.",
        "贵州医科大学国际招生官方来源确认口腔医学为五年制中文授课本科项目。"
      ]
    }
  },
  {
    "s": "gap-breadth-jnmc-m-clinical-medicine-master",
    "u": "jining-medical-university",
    "ne": "Clinical Medicine (Professional Master's)",
    "nz": "临床医学专业型硕士",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-breadth-jnmc-m-pharmacy-master",
    "u": "jining-medical-university",
    "ne": "Pharmacy (Professional Master's)",
    "nz": "药学专业型硕士",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-breadth-jnmc-m-public-health-master",
    "u": "jining-medical-university",
    "ne": "Public Health (Professional Master's)",
    "nz": "公共卫生专业型硕士",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-gdufs-international-chinese-education-master-master",
    "u": "guangdong-university-of-foreign-studies",
    "ne": "International Chinese Language Education (MTCOSL)",
    "nz": "国际中文教育硕士（MTCOSL）",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 5, score 210"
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
        28000,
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
    "s": "gap-chinese-degree-gzhu-chinese-language-literature-bachelor-bachelor",
    "u": "guangzhou-university",
    "ne": "Chinese Language and Literature (Bachelor)",
    "nz": "汉语言文学（本科）",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-chinese-degree-gzhu-chinese-language-nondegree-language",
    "u": "guangzhou-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "mx": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-chinese-degree-gzhu-international-chinese-education-doctorate-doctorate",
    "u": "guangzhou-university",
    "ne": "International Chinese Language Education (Doctorate)",
    "nz": "国际中文教育（汉语国际教育）博士",
    "d": "doctorate",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-clw-sw-gdufs-iclt-year-language",
    "u": "guangdong-university-of-foreign-studies",
    "ne": "International Chinese Language Education — One-Academic-Year Study",
    "nz": "国际中文教育一学年研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 11,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "op": "2026-03-04",
      "cl": "2026-05-15",
      "note": [
        "GDUFS 2026 International Chinese Language Teachers Scholarship Guide confirms International Chinese Language Education — One-Academic-Year Study as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred.",
        "GDUFS 2026 International Chinese Language Teachers Scholarship Guide确认“国际中文教育一学年研修”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-hainanu-chinese-culture-semester-language",
    "u": "hainan-university",
    "ne": "Chinese Language and Culture — One Semester",
    "nz": "汉语言文化一学期项目",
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
      "it": "spring",
      "va": "2026-08-02",
      "cl": "2026-12-31",
      "tu": [
        8050,
        "semester",
        "confirmed"
      ],
      "note": [
        "Hainan University 2026–2027 International Admission Guide confirms Chinese Language and Culture — One Semester as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred.",
        "Hainan University 2026–2027 International Admission Guide确认“汉语言文化一学期项目”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-jnu-chinese-culture-education-bachelor-bachelor",
    "u": "jinan-university",
    "ne": "Chinese Language and Culture Education",
    "nz": "华文教育",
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
        "Level 5, score 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-05-31",
      "tu": [
        22000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "The official guide lists two 2026 application-review windows, 15 January–28 February and 1 April–31 May. The final deadline, tuition and CNY 500 fee are historical only; no continuous opening interval or 2027 cycle is inferred.",
        "官方简章列出2026年两段申请审核期：1月15日至2月28日、4月1日至5月31日。最终截止日、学费和500元报名费仅作历史记录，不虚构连续开放期或2027周期。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-jnu-chinese-language-bachelor-bachelor",
    "u": "jinan-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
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
        "Level 5, score 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-05-31",
      "tu": [
        22000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "The official guide lists two 2026 application-review windows, 15 January–28 February and 1 April–31 May. The final deadline, tuition and CNY 500 fee are historical only; no continuous opening interval or 2027 cycle is inferred.",
        "官方简章列出2026年两段申请审核期：1月15日至2月28日、4月1日至5月31日。最终截止日、学费和500元报名费仅作历史记录，不虚构连续开放期或2027周期。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-jnu-tcsol-bachelor-bachelor",
    "u": "jinan-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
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
        "Level 5, score 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-05-31",
      "tu": [
        22000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "The official guide lists two 2026 application-review windows, 15 January–28 February and 1 April–31 May. The final deadline, tuition and CNY 500 fee are historical only; no continuous opening interval or 2027 cycle is inferred.",
        "官方简章列出2026年两段申请审核期：1月15日至2月28日、4月1日至5月31日。最终截止日、学费和500元报名费仅作历史记录，不虚构连续开放期或2027周期。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-lzu-chinese-language-bachelor-bachelor",
    "u": "lanzhou-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-clw-sw-lzu-international-chinese-education-bachelor-bachelor",
    "u": "lanzhou-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-confirmed-gznu-chinese-language-language",
    "u": "guizhou-normal-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-confirmed-hbu-long-term-chinese-language-language",
    "u": "hebei-university",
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
    "s": "gap-confirmed-hlju-chinese-language-language",
    "u": "heilongjiang-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-confirmed-hqu-chinese-language-language",
    "u": "huaqiao-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-confirmed-hrbnu-chinese-language-bachelor-bachelor",
    "u": "harbin-normal-university",
    "ne": "Chinese Language Bachelor's Program",
    "nz": "汉语言本科项目",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30"
  },
  {
    "s": "gap-hznu-2026-bachelor-icle-bachelor",
    "u": "hangzhou-normal-university",
    "ne": "Bachelor of International Chinese Language Education",
    "nz": "国际中文教育本科",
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
      "cl": "2026-05-15",
      "note": [
        "A four-year undergraduate degree in international Chinese-language education for international scholarship applicants.",
        "面向国际奖学金申请人的四年制国际中文教育本科项目。"
      ]
    }
  },
  {
    "s": "gap-hznu-2026-one-year-icle-language",
    "u": "hangzhou-normal-university",
    "ne": "One-year International Chinese Language Education Study",
    "nz": "国际中文教育一年研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 11,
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
        "An eleven-month non-degree route focused on international Chinese-language education.",
        "以国际中文教育为方向的 11 个月非学历研修项目。"
      ]
    }
  },
  {
    "s": "gap-jlu-2026-chinese-language-culture-language",
    "u": "jilin-university",
    "ne": "Chinese Language and Culture Program",
    "nz": "汉语言文化项目",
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
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        9000,
        "semester",
        "reference"
      ]
    }
  },
  {
    "s": "gap-jlu-2026-master-icle-master",
    "u": "jilin-university",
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
    "s": "gap-local-gxmu-b-clinical-medicine-cn-bachelor",
    "u": "guangxi-medical-university",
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
      "ds": "published",
      "it": "other",
      "va": "2026-07-30",
      "op": "2026-01-01",
      "cl": "2026-08-15",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The current official guide lists the Chinese-medium five-year Clinical Medicine bachelor's program at CNY 28,000 per year and an application window of January 1 to August 15, 2026.",
        "The current official guide lists the Chinese-medium five-year Clinical Medicine bachelor's program at CNY 28,000 per year and an application window of January 1 to August 15, 2026."
      ]
    }
  },
  {
    "s": "gap-local-gxmu-b-stomatology-cn-bachelor",
    "u": "guangxi-medical-university",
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
      "ds": "published",
      "it": "other",
      "va": "2026-07-30",
      "op": "2026-01-01",
      "cl": "2026-08-15",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The current official guide lists Stomatology as a five-year Chinese-taught bachelor's program at CNY 28,000 per year.",
        "The current official guide lists Stomatology as a five-year Chinese-taught bachelor's program at CNY 28,000 per year."
      ]
    }
  },
  {
    "s": "gap-local-gzucm-b-tcm-cn-bachelor",
    "u": "guangzhou-university-of-chinese-medicine",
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
    "s": "gap-local-kmmu-chinese-language-language",
    "u": "kunming-medical-university",
    "ne": "Chinese Language Advanced Training",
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
      "ds": "published",
      "it": "other",
      "va": "2026-07-30",
      "cl": "2026-07-31",
      "tu": [
        12000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The current official guide names Chinese Language Advanced Training as a non-degree category at CNY 12,000 per year and gives July 31, 2026 as the self-funded deadline.",
        "The current official guide names Chinese Language Advanced Training as a non-degree category at CNY 12,000 per year and gives July 31, 2026 as the self-funded deadline."
      ]
    }
  },
  {
    "s": "gap-local-kmmu-medical-advanced-training-other",
    "u": "kunming-medical-university",
    "ne": "Medical Advanced Training",
    "nz": "医学进修项目",
    "d": "other",
    "c": "medicine",
    "l": "C",
    "v": "identity",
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
        23000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The current official guide names Medical Advanced Training as a non-degree category at CNY 23,000 per year and gives July 31, 2026 as the self-funded deadline.",
        "The current official guide names Medical Advanced Training as a non-degree category at CNY 23,000 per year and gives July 31, 2026 as the self-funded deadline."
      ]
    }
  },
  {
    "s": "gap-local-strong-glmu-b-clinical-medicine-cn-bachelor",
    "u": "guilin-medical-university",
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
      "note": [
        "The official 2026 source lists Clinical Medicine as a five-year Chinese-taught bachelor's program.",
        "官方2026年来源列出临床医学为五年制中文授课本科项目。"
      ]
    }
  },
  {
    "s": "gap-local-strong-glmu-b-pharmacy-cn-bachelor",
    "u": "guilin-medical-university",
    "ne": "Pharmacy",
    "nz": "药学",
    "d": "bachelor",
    "c": "medicine",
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
      "note": [
        "The official 2026 source lists Pharmacy as a four-year Chinese-taught bachelor's program.",
        "官方2026年来源列出药学为四年制中文授课本科项目。"
      ]
    }
  },
  {
    "s": "gap-local-strong-gmu-b-clinical-medicine-cn-bachelor",
    "u": "guizhou-medical-university",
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
      "note": [
        "The official source lists Clinical Medicine as a five-year Chinese-taught bachelor's program.",
        "官方来源列出临床医学五年制中文授课本科项目。"
      ]
    }
  },
  {
    "s": "gap-local-strong-jnmc-m-clinical-medicine-cn-master",
    "u": "jining-medical-university",
    "ne": "Clinical Medicine (Professional Master)",
    "nz": "临床医学专业硕士",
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
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-strong-muhn-b-clinical-medicine-cn-bachelor",
    "u": "hainan-medical-university",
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
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-gdou-aquaculture-bachelor-bachelor",
    "u": "guangdong-ocean-university",
    "ne": "Aquaculture",
    "nz": "水产养殖学",
    "d": "bachelor",
    "c": "other",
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
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-gdou-aquaculture-doctorate-doctorate",
    "u": "guangdong-ocean-university",
    "ne": "Aquaculture",
    "nz": "水产养殖学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-05"
  },
  {
    "s": "gap-mew-0805-scw-gdou-chinese-language-year-language",
    "u": "guangdong-ocean-university",
    "ne": "Chinese Language Course — One Year",
    "nz": "汉语课程（一年制）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-05"
  },
  {
    "s": "gap-mew-0805-scw-gdou-marine-biology-master-master",
    "u": "guangdong-ocean-university",
    "ne": "Marine Biology",
    "nz": "海洋生物学",
    "d": "master",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-05"
  },
  {
    "s": "gap-mew-0805-scw-gdou-tcsol-bachelor-bachelor",
    "u": "guangdong-ocean-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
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
    "s": "gap-mew-0805-scw-gdpu-basic-medicine-master-master",
    "u": "guangdong-pharmaceutical-university",
    "ne": "Basic Medicine (Academic Master)",
    "nz": "基础医学（学术硕士）",
    "d": "master",
    "c": "medicine",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "IELTS",
        "Academic 6.0 overall, with each component at least 5.5, for applicants from non-English-speaking countries"
      ],
      [
        "other",
        "Equivalent English certificate, English-medium prior degree, or university online interview accepted"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-06-30",
      "note": [
        "The official 2026 postgraduate guide closes on 30 June 2026. It does not state tuition or an application fee, so both remain officially not announced instead of being copied from an aggregator or another year.",
        "2026年官方研究生简章截止日为2026年6月30日。简章未公布学费和申请费，因此两项继续标记为官网未公布，不引用聚合站或其他年份。"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-gdpu-bioengineering-master-master",
    "u": "guangdong-pharmaceutical-university",
    "ne": "Bioengineering (Academic Master)",
    "nz": "生物工程（学术硕士）",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "IELTS",
        "Academic 6.0 overall, with each component at least 5.5, for applicants from non-English-speaking countries"
      ],
      [
        "other",
        "Equivalent English certificate, English-medium prior degree, or university online interview accepted"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-06-30",
      "note": [
        "The official 2026 postgraduate guide closes on 30 June 2026. It does not state tuition or an application fee, so both remain officially not announced instead of being copied from an aggregator or another year.",
        "2026年官方研究生简章截止日为2026年6月30日。简章未公布学费和申请费，因此两项继续标记为官网未公布，不引用聚合站或其他年份。"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-gdpu-integrated-medicine-master-master",
    "u": "guangdong-pharmaceutical-university",
    "ne": "Integrated Chinese and Western Medicine (Academic Master)",
    "nz": "中西医结合（学术硕士）",
    "d": "master",
    "c": "medicine",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "IELTS",
        "Academic 6.0 overall, with each component at least 5.5, for applicants from non-English-speaking countries"
      ],
      [
        "other",
        "Equivalent English certificate, English-medium prior degree, or university online interview accepted"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-06-30",
      "note": [
        "The official 2026 postgraduate guide closes on 30 June 2026. It does not state tuition or an application fee, so both remain officially not announced instead of being copied from an aggregator or another year.",
        "2026年官方研究生简章截止日为2026年6月30日。简章未公布学费和申请费，因此两项继续标记为官网未公布，不引用聚合站或其他年份。"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-gdpu-pharmacy-academic-master-master",
    "u": "guangdong-pharmaceutical-university",
    "ne": "Pharmacy (Academic Master)",
    "nz": "药学（学术硕士）",
    "d": "master",
    "c": "medicine",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "IELTS",
        "Academic 6.0 overall, with each component at least 5.5, for applicants from non-English-speaking countries"
      ],
      [
        "other",
        "Equivalent English certificate, English-medium prior degree, or university online interview accepted"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-06-30",
      "note": [
        "The official 2026 postgraduate guide closes on 30 June 2026. It does not state tuition or an application fee, so both remain officially not announced instead of being copied from an aggregator or another year.",
        "2026年官方研究生简章截止日为2026年6月30日。简章未公布学费和申请费，因此两项继续标记为官网未公布，不引用聚合站或其他年份。"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-gdpu-public-health-preventive-master-master",
    "u": "guangdong-pharmaceutical-university",
    "ne": "Public Health and Preventive Medicine (Academic Master)",
    "nz": "公共卫生与预防医学（学术硕士）",
    "d": "master",
    "c": "medicine",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "IELTS",
        "Academic 6.0 overall, with each component at least 5.5, for applicants from non-English-speaking countries"
      ],
      [
        "other",
        "Equivalent English certificate, English-medium prior degree, or university online interview accepted"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-06-30",
      "note": [
        "The official 2026 postgraduate guide closes on 30 June 2026. It does not state tuition or an application fee, so both remain officially not announced instead of being copied from an aggregator or another year.",
        "2026年官方研究生简章截止日为2026年6月30日。简章未公布学费和申请费，因此两项继续标记为官网未公布，不引用聚合站或其他年份。"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-glut-civil-engineering-master-chinese-master",
    "u": "guilin-university-of-technology",
    "ne": "Civil Engineering (Chinese-taught)",
    "nz": "土木工程（中文授课硕士）",
    "d": "master",
    "c": "engineering",
    "l": "C",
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
        16000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-glut-long-chinese-year-language",
    "u": "guilin-university-of-technology",
    "ne": "Long-term Chinese Language Course — One Academic Year",
    "nz": "长期汉语课程（一学年）",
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
        11800,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-glut-tcsol-bachelor-bachelor",
    "u": "guilin-university-of-technology",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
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
        13800,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-0805-scw-gxmzu-iclt-bachelor-bachelor",
    "u": "guangxi-minzu-university",
    "ne": "International Chinese Language Education",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05"
  },
  {
    "s": "gap-mew-0805-scw-gxmzu-short-chinese-culture-other",
    "u": "guangxi-minzu-university",
    "ne": "Short-term Chinese Culture Experience Program",
    "nz": "短期中国文化体验项目",
    "d": "other",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-05"
  },
  {
    "s": "gap-mew-csw-gdufe-international-chinese-education-master-master",
    "u": "guangdong-university-of-finance-and-economics",
    "ne": "International Chinese Language Education (Professional Master's)",
    "nz": "国际中文教育（专业硕士）",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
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
      "cl": "2026-06-01",
      "tu": [
        25000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "The official 2026 master guide confirms annual tuition of CNY 25,000, a CNY 500 application fee and a 1 June 2026 deadline. The round is closed and is not a 2027 announcement.",
        "2026年官方硕士简章确认学费每学年25,000元、申请费500元、截止日为2026年6月1日。该轮次已结束，不代表2027年公告。"
      ]
    }
  },
  {
    "s": "gap-mew-csw-gdufe-international-trade-doctorate-doctorate",
    "u": "guangdong-university-of-finance-and-economics",
    "ne": "International Trade",
    "nz": "国际贸易学",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "mx": 84,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "HSK",
        "Level 5, score 180, or an accepted prior Chinese-medium degree"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-05-01",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "The official 2026 doctoral guide confirms four years of standard study, CNY 30,000 annual tuition, a CNY 500 application fee and a 1 May 2026 deadline. The round is closed.",
        "2026年官方博士简章确认标准学制4年、学费每学年30,000元、申请费500元、截止日为2026年5月1日；该轮次已结束。"
      ]
    }
  },
  {
    "s": "gap-mew-csw-gxnu-chinese-language-literature-doctorate-doctorate",
    "u": "guangxi-normal-university",
    "ne": "Chinese Language and Literature",
    "nz": "中国语言文学",
    "d": "doctorate",
    "c": "chinese-education",
    "l": "C",
    "m": 36,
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
        22000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-csw-gxnu-chinese-language-literature-master-master",
    "u": "guangxi-normal-university",
    "ne": "Chinese Language and Literature",
    "nz": "中国语言文学",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-03",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-csw-gxnu-computer-science-technology-master-master",
    "u": "guangxi-normal-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 24,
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
    "s": "gap-mew-csw-jufe-tcsol-bachelor-bachelor",
    "u": "jiangxi-university-of-finance-and-economics",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03"
  },
  {
    "s": "gap-mew-scws-glmu-administrative-management-master-master",
    "u": "guilin-medical-university",
    "ne": "Administrative Management",
    "nz": "行政管理",
    "d": "master",
    "c": "business",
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
      "cl": "2026-07-15",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "The current international postgraduate guide lists Administrative Management, taught in Chinese for three years with annual tuition of CNY 20,000.",
        "当前国际研究生指南列出行政管理，中文授课、学制3年、学费每年20000元。"
      ]
    }
  },
  {
    "s": "gap-mew-scws-glmu-epidemiology-health-statistics-master-master",
    "u": "guilin-medical-university",
    "ne": "Epidemiology and Health Statistics",
    "nz": "流行病与卫生统计学",
    "d": "master",
    "c": "other",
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
      "cl": "2026-07-15",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "note": [
        "GLMU's official 2026 international postgraduate guide lists Epidemiology and Health Statistics as a three-year Chinese-taught program with CNY 20,000 annual tuition.",
        "桂林医科大学2026国际研究生指南列出流行病与卫生统计学，中文授课、学制3年、学费每年20000元。"
      ]
    }
  },
  {
    "s": "gap-mew-scws-glmu-stomatology-bachelor-bachelor",
    "u": "guilin-medical-university",
    "ne": "Stomatology",
    "nz": "口腔医学",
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
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-scws-gxmzu-nondegree-chinese-language-language",
    "u": "guangxi-minzu-university",
    "ne": "Non-degree Chinese Language Program",
    "nz": "汉语进修生项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-04"
  },
  {
    "s": "gap-mew-scws-hainnu-international-chinese-education-master-master",
    "u": "hainan-normal-university",
    "ne": "International Chinese Language Education",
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
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_15: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
