import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 18 (60 programmes): uncovered official programmes at
 * universities whose slug starts with a-f, sorted ascending by programme slug.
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
  "anhui-medical-university": {
    "en": "Anhui Medical University",
    "zh": "安徽医科大学",
    "ce": "Hefei",
    "cz": "合肥"
  },
  "beijing-foreign-studies-university": {
    "en": "Beijing Foreign Studies University",
    "zh": "北京外国语大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-language-and-culture-university": {
    "en": "Beijing Language and Culture University",
    "zh": "北京语言大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-normal-university": {
    "en": "Beijing Normal University",
    "zh": "北京师范大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "central-university-of-finance-and-economics": {
    "en": "Central University of Finance and Economics",
    "zh": "中央财经大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-university-of-petroleum-beijing": {
    "en": "China University of Petroleum (Beijing)",
    "zh": "中国石油大学（北京）",
    "ce": "Beijing",
    "cz": "北京"
  },
  "communication-university-of-china": {
    "en": "Communication University of China",
    "zh": "中国传媒大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "communication-university-of-zhejiang": {
    "en": "Communication University of Zhejiang",
    "zh": "浙江传媒学院",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "dalian-maritime-university": {
    "en": "Dalian Maritime University",
    "zh": "大连海事大学",
    "ce": "Dalian",
    "cz": "大连市"
  },
  "dalian-medical-university": {
    "en": "Dalian Medical University",
    "zh": "大连医科大学",
    "ce": "Dalian",
    "cz": "大连市"
  },
  "dalian-university-of-technology": {
    "en": "Dalian University of Technology",
    "zh": "大连理工大学",
    "ce": "Dalian",
    "cz": "大连市"
  },
  "dongguan-university-of-technology": {
    "en": "Dongguan University of Technology",
    "zh": "东莞理工学院",
    "ce": "Dongguan",
    "cz": "东莞"
  },
  "donghua-university": {
    "en": "Donghua University",
    "zh": "东华大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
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
  "fujian-normal-university": {
    "en": "Fujian Normal University",
    "zh": "福建师范大学",
    "ce": "Fuzhou",
    "cz": "福州"
  },
  "fuzhou-university": {
    "en": "Fuzhou University",
    "zh": "福州大学",
    "ce": "Fuzhou",
    "cz": "福州"
  }
}

const FACTS: Fact[] = [
  {
    "s": "communication-university-of-china-digital-media-art-bachelor",
    "u": "communication-university-of-china",
    "ne": "Digital Media Art",
    "nz": "数字媒体艺术",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "communication-university-of-china-journalism-bachelor",
    "u": "communication-university-of-china",
    "ne": "Journalism",
    "nz": "新闻学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "communication-university-of-china-master-2bb4ddaf7118a687f0de0255",
    "u": "communication-university-of-china",
    "ne": "Master of Arts (MA) in Media and Globalization",
    "nz": "H1 :传播学(媒介与全球化)",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "communication-university-of-china-master-2fbe02ed60345c9a4dc196d3",
    "u": "communication-university-of-china",
    "ne": "Master of Arts (MA) in Museum and Heritage Development",
    "nz": "H3 :传媒经济学(文博管理)",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "communication-university-of-china-master-ee07e56e10e2287af4fda2e0",
    "u": "communication-university-of-china",
    "ne": "Master of Arts (MA) in Broadcast Journalism",
    "nz": "H2 :新闻与传播(国际广播电视)",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "communication-university-of-zhejiang-bachelor-855016ac1ed074235dcf3f27",
    "u": "communication-university-of-zhejiang",
    "ne": "International Journalism and Communication Program (English-taught) for International Students",
    "nz": "浙江传媒学院2026国际新闻与传播专业(全英授课)国际生招生简章",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-16"
  },
  {
    "s": "cufe-accounting-bachelor-chinese",
    "u": "central-university-of-finance-and-economics",
    "ne": "Accounting",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-22",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-22",
      "op": "2026-11-01",
      "cl": "2027-03-24",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general degree-admissions guide, Chinese-taught undergraduate scope. Autumn semester starts in early September 2027; exact registration day follows the notice. These two phases are distinct application windows, not an uninterrupted period. No full-time designation, specific degree-award title, CSCA exemption or scholarship entitlement is inferred. The English-taught Finance programme in the School of Innovation and Development is a separate track and is not imported here.",
        ""
      ]
    }
  },
  {
    "s": "cufe-auditing-bachelor-chinese",
    "u": "central-university-of-finance-and-economics",
    "ne": "Auditing",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-22",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-22",
      "op": "2026-11-01",
      "cl": "2027-03-24",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general degree-admissions guide, Chinese-taught undergraduate scope. Autumn semester starts in early September 2027; exact registration day follows the notice. These two phases are distinct application windows, not an uninterrupted period. No full-time designation, specific degree-award title, CSCA exemption or scholarship entitlement is inferred. The English-taught Finance programme in the School of Innovation and Development is a separate track and is not imported here.",
        ""
      ]
    }
  },
  {
    "s": "cufe-finance-bachelor-chinese",
    "u": "central-university-of-finance-and-economics",
    "ne": "Finance",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-22",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-22",
      "op": "2026-11-01",
      "cl": "2027-03-24",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general degree-admissions guide, Chinese-taught undergraduate scope. Autumn semester starts in early September 2027; exact registration day follows the notice. These two phases are distinct application windows, not an uninterrupted period. No full-time designation, specific degree-award title, CSCA exemption or scholarship entitlement is inferred. The English-taught Finance programme in the School of Innovation and Development is a separate track and is not imported here.",
        ""
      ]
    }
  },
  {
    "s": "cufe-financial-management-bachelor-chinese",
    "u": "central-university-of-finance-and-economics",
    "ne": "Financial Management",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-22",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-22",
      "op": "2026-11-01",
      "cl": "2027-03-24",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general degree-admissions guide, Chinese-taught undergraduate scope. Autumn semester starts in early September 2027; exact registration day follows the notice. These two phases are distinct application windows, not an uninterrupted period. No full-time designation, specific degree-award title, CSCA exemption or scholarship entitlement is inferred. The English-taught Finance programme in the School of Innovation and Development is a separate track and is not imported here.",
        ""
      ]
    }
  },
  {
    "s": "cufe-public-finance-bachelor-chinese",
    "u": "central-university-of-finance-and-economics",
    "ne": "Public Finance",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-22",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-22",
      "op": "2026-11-01",
      "cl": "2027-03-24",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general degree-admissions guide, Chinese-taught undergraduate scope. Autumn semester starts in early September 2027; exact registration day follows the notice. These two phases are distinct application windows, not an uninterrupted period. No full-time designation, specific degree-award title, CSCA exemption or scholarship entitlement is inferred. The English-taught Finance programme in the School of Innovation and Development is a separate track and is not imported here.",
        ""
      ]
    }
  },
  {
    "s": "cupb-chemical-engineering-and-technology-master-chinese",
    "u": "china-university-of-petroleum-beijing",
    "ne": "Chemical Engineering and Technology",
    "nz": "化学工程与技术",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-05-30",
      "tu": [
        29000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Chinese-taught self-funded master route for September 2027 entry. The official brochure is titled 2027 and the live guide labels the intake 2027–28; both original year representations are preserved, without fabricating a different cycle. The exact deadline is 30 May 2027. The brochure gives a recurring annual window of 25 October to the following 30 May, but no exact dated opening for this intake is asserted here, so an exact calendar opening date remains unconfirmed. Each selected master row explicitly specifies three years and CNY29,000 per year; the application fee is CNY400 (or USD70) and insurance is separately CNY800/year. The brochure additionally requires good conduct, friendliness toward China and the ability to study/live normally, and admission depends on comprehensive interview and expert assessment. Original passport, academic documents and transcripts are rechecked at enrollment. No full-time label or particular named master award is inferred. Manual confirmation is required for the age boundary: the Chinese and English HTML guides use ≤35, while the 2027 Chinese brochure says 35周岁以下; no source-priority statement was found and no definitive age threshold is used for eligibility matching. The study plan uses the university template: Chinese brochure 1000字以上 versus English HTML at least 1,000 words; neither is converted into a resolved common count. The health form must cover all required items, signatures/stamps/photo and reports, be issued after 15 October 2026, and the HTML guide states a six-month validity; the no-criminal-record document should generally be issued within six months before application. Applicants already in China also provide residence registration evidence. Chinese-route financial proof is CNY53,000 with the stated minimum-one-month deposit and relationship/notarization/consular authentication conditions for other-person accounts. HSK5≥180 must be obtained within two years before the deadline; English-medium/native-English waivers are not HSK waivers. An HSK4 scholarship preparatory possibility is not admitted as this direct self-funded master route. GMAT is not an eligible substitution for these selected science/engineering programmes; GRE requires both published components. ",
        "适用2027年9月入学的中文授课自费硕士路线。官方硕士简章封面写2027，现行网页申请季写2027–28，两个原始年度表述均保留，不捏造其他招生周期。精确截止2027年5月30日；简章列每年10月25日至次年5月30日的一般周期，本批未断言带年份的精确开日，精确开日保持未知。所选五行各明确3年、中文学费每年29000元；报名费400元人民币或70美元，保险费另为每年800元。简章还要求品行端正、对华友好，能满足在校正常学习和生活；须通过综合面试及专业专家评审，报到核验护照、学历学位及成绩单原件。未推定全日制或具体命名硕士学位。年龄边界须人工确认：中英文网页写≤35，2027中文简章写35周岁以下；未找到版本优先声明，不断言统一边界、不进入确定年龄资格匹配。学习计划须用学校模板，中文1000字以上、英文网页至少1,000words分别保留，不作字词换算或统一计数。体检须具备规定项目、签章照片及化验/X光报告，2026年10月15日后出具，网页另载6个月有效；无犯罪记录通常须为提交申请前6个月内出具。已在中国境内的申请者另交住宿登记证明。中文路线资信53000元，须按规定存入至少1个月；他人账户须关系证明、当地公证及中国驻外使领馆认证。HSK五级≥180，成绩为截止日前两年内取得；英语授课、英语母语或前置英语学历豁免不作为HSK豁免；奖学金HSK4预科可能性不作为本自费硕士直接准入。本次理工专业不使用限经管GMAT替代，GRE须同时满足两部分。"
      ]
    }
  },
  {
    "s": "cupb-environmental-science-and-engineering-master-chinese",
    "u": "china-university-of-petroleum-beijing",
    "ne": "Environmental Science and Engineering",
    "nz": "环境科学与工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-05-30",
      "tu": [
        29000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Chinese-taught self-funded master route for September 2027 entry. The official brochure is titled 2027 and the live guide labels the intake 2027–28; both original year representations are preserved, without fabricating a different cycle. The exact deadline is 30 May 2027. The brochure gives a recurring annual window of 25 October to the following 30 May, but no exact dated opening for this intake is asserted here, so an exact calendar opening date remains unconfirmed. Each selected master row explicitly specifies three years and CNY29,000 per year; the application fee is CNY400 (or USD70) and insurance is separately CNY800/year. The brochure additionally requires good conduct, friendliness toward China and the ability to study/live normally, and admission depends on comprehensive interview and expert assessment. Original passport, academic documents and transcripts are rechecked at enrollment. No full-time label or particular named master award is inferred. Manual confirmation is required for the age boundary: the Chinese and English HTML guides use ≤35, while the 2027 Chinese brochure says 35周岁以下; no source-priority statement was found and no definitive age threshold is used for eligibility matching. The study plan uses the university template: Chinese brochure 1000字以上 versus English HTML at least 1,000 words; neither is converted into a resolved common count. The health form must cover all required items, signatures/stamps/photo and reports, be issued after 15 October 2026, and the HTML guide states a six-month validity; the no-criminal-record document should generally be issued within six months before application. Applicants already in China also provide residence registration evidence. Chinese-route financial proof is CNY53,000 with the stated minimum-one-month deposit and relationship/notarization/consular authentication conditions for other-person accounts. HSK5≥180 must be obtained within two years before the deadline; English-medium/native-English waivers are not HSK waivers. An HSK4 scholarship preparatory possibility is not admitted as this direct self-funded master route. GMAT is not an eligible substitution for these selected science/engineering programmes; GRE requires both published components. ",
        "适用2027年9月入学的中文授课自费硕士路线。官方硕士简章封面写2027，现行网页申请季写2027–28，两个原始年度表述均保留，不捏造其他招生周期。精确截止2027年5月30日；简章列每年10月25日至次年5月30日的一般周期，本批未断言带年份的精确开日，精确开日保持未知。所选五行各明确3年、中文学费每年29000元；报名费400元人民币或70美元，保险费另为每年800元。简章还要求品行端正、对华友好，能满足在校正常学习和生活；须通过综合面试及专业专家评审，报到核验护照、学历学位及成绩单原件。未推定全日制或具体命名硕士学位。年龄边界须人工确认：中英文网页写≤35，2027中文简章写35周岁以下；未找到版本优先声明，不断言统一边界、不进入确定年龄资格匹配。学习计划须用学校模板，中文1000字以上、英文网页至少1,000words分别保留，不作字词换算或统一计数。体检须具备规定项目、签章照片及化验/X光报告，2026年10月15日后出具，网页另载6个月有效；无犯罪记录通常须为提交申请前6个月内出具。已在中国境内的申请者另交住宿登记证明。中文路线资信53000元，须按规定存入至少1个月；他人账户须关系证明、当地公证及中国驻外使领馆认证。HSK五级≥180，成绩为截止日前两年内取得；英语授课、英语母语或前置英语学历豁免不作为HSK豁免；奖学金HSK4预科可能性不作为本自费硕士直接准入。本次理工专业不使用限经管GMAT替代，GRE须同时满足两部分。"
      ]
    }
  },
  {
    "s": "cupb-geological-resources-and-geological-engineering-master-chinese",
    "u": "china-university-of-petroleum-beijing",
    "ne": "Geological Resources and Geological Engineering",
    "nz": "地质资源与地质工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-05-30",
      "tu": [
        29000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Chinese-taught self-funded master route for September 2027 entry. The official brochure is titled 2027 and the live guide labels the intake 2027–28; both original year representations are preserved, without fabricating a different cycle. The exact deadline is 30 May 2027. The brochure gives a recurring annual window of 25 October to the following 30 May, but no exact dated opening for this intake is asserted here, so an exact calendar opening date remains unconfirmed. Each selected master row explicitly specifies three years and CNY29,000 per year; the application fee is CNY400 (or USD70) and insurance is separately CNY800/year. The brochure additionally requires good conduct, friendliness toward China and the ability to study/live normally, and admission depends on comprehensive interview and expert assessment. Original passport, academic documents and transcripts are rechecked at enrollment. No full-time label or particular named master award is inferred. Manual confirmation is required for the age boundary: the Chinese and English HTML guides use ≤35, while the 2027 Chinese brochure says 35周岁以下; no source-priority statement was found and no definitive age threshold is used for eligibility matching. The study plan uses the university template: Chinese brochure 1000字以上 versus English HTML at least 1,000 words; neither is converted into a resolved common count. The health form must cover all required items, signatures/stamps/photo and reports, be issued after 15 October 2026, and the HTML guide states a six-month validity; the no-criminal-record document should generally be issued within six months before application. Applicants already in China also provide residence registration evidence. Chinese-route financial proof is CNY53,000 with the stated minimum-one-month deposit and relationship/notarization/consular authentication conditions for other-person accounts. HSK5≥180 must be obtained within two years before the deadline; English-medium/native-English waivers are not HSK waivers. An HSK4 scholarship preparatory possibility is not admitted as this direct self-funded master route. GMAT is not an eligible substitution for these selected science/engineering programmes; GRE requires both published components. ",
        "适用2027年9月入学的中文授课自费硕士路线。官方硕士简章封面写2027，现行网页申请季写2027–28，两个原始年度表述均保留，不捏造其他招生周期。精确截止2027年5月30日；简章列每年10月25日至次年5月30日的一般周期，本批未断言带年份的精确开日，精确开日保持未知。所选五行各明确3年、中文学费每年29000元；报名费400元人民币或70美元，保险费另为每年800元。简章还要求品行端正、对华友好，能满足在校正常学习和生活；须通过综合面试及专业专家评审，报到核验护照、学历学位及成绩单原件。未推定全日制或具体命名硕士学位。年龄边界须人工确认：中英文网页写≤35，2027中文简章写35周岁以下；未找到版本优先声明，不断言统一边界、不进入确定年龄资格匹配。学习计划须用学校模板，中文1000字以上、英文网页至少1,000words分别保留，不作字词换算或统一计数。体检须具备规定项目、签章照片及化验/X光报告，2026年10月15日后出具，网页另载6个月有效；无犯罪记录通常须为提交申请前6个月内出具。已在中国境内的申请者另交住宿登记证明。中文路线资信53000元，须按规定存入至少1个月；他人账户须关系证明、当地公证及中国驻外使领馆认证。HSK五级≥180，成绩为截止日前两年内取得；英语授课、英语母语或前置英语学历豁免不作为HSK豁免；奖学金HSK4预科可能性不作为本自费硕士直接准入。本次理工专业不使用限经管GMAT替代，GRE须同时满足两部分。"
      ]
    }
  },
  {
    "s": "cupb-geology-master-chinese",
    "u": "china-university-of-petroleum-beijing",
    "ne": "Geology",
    "nz": "地质学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-05-30",
      "tu": [
        29000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Chinese-taught self-funded master route for September 2027 entry. The official brochure is titled 2027 and the live guide labels the intake 2027–28; both original year representations are preserved, without fabricating a different cycle. The exact deadline is 30 May 2027. The brochure gives a recurring annual window of 25 October to the following 30 May, but no exact dated opening for this intake is asserted here, so an exact calendar opening date remains unconfirmed. Each selected master row explicitly specifies three years and CNY29,000 per year; the application fee is CNY400 (or USD70) and insurance is separately CNY800/year. The brochure additionally requires good conduct, friendliness toward China and the ability to study/live normally, and admission depends on comprehensive interview and expert assessment. Original passport, academic documents and transcripts are rechecked at enrollment. No full-time label or particular named master award is inferred. Manual confirmation is required for the age boundary: the Chinese and English HTML guides use ≤35, while the 2027 Chinese brochure says 35周岁以下; no source-priority statement was found and no definitive age threshold is used for eligibility matching. The study plan uses the university template: Chinese brochure 1000字以上 versus English HTML at least 1,000 words; neither is converted into a resolved common count. The health form must cover all required items, signatures/stamps/photo and reports, be issued after 15 October 2026, and the HTML guide states a six-month validity; the no-criminal-record document should generally be issued within six months before application. Applicants already in China also provide residence registration evidence. Chinese-route financial proof is CNY53,000 with the stated minimum-one-month deposit and relationship/notarization/consular authentication conditions for other-person accounts. HSK5≥180 must be obtained within two years before the deadline; English-medium/native-English waivers are not HSK waivers. An HSK4 scholarship preparatory possibility is not admitted as this direct self-funded master route. GMAT is not an eligible substitution for these selected science/engineering programmes; GRE requires both published components. ",
        "适用2027年9月入学的中文授课自费硕士路线。官方硕士简章封面写2027，现行网页申请季写2027–28，两个原始年度表述均保留，不捏造其他招生周期。精确截止2027年5月30日；简章列每年10月25日至次年5月30日的一般周期，本批未断言带年份的精确开日，精确开日保持未知。所选五行各明确3年、中文学费每年29000元；报名费400元人民币或70美元，保险费另为每年800元。简章还要求品行端正、对华友好，能满足在校正常学习和生活；须通过综合面试及专业专家评审，报到核验护照、学历学位及成绩单原件。未推定全日制或具体命名硕士学位。年龄边界须人工确认：中英文网页写≤35，2027中文简章写35周岁以下；未找到版本优先声明，不断言统一边界、不进入确定年龄资格匹配。学习计划须用学校模板，中文1000字以上、英文网页至少1,000words分别保留，不作字词换算或统一计数。体检须具备规定项目、签章照片及化验/X光报告，2026年10月15日后出具，网页另载6个月有效；无犯罪记录通常须为提交申请前6个月内出具。已在中国境内的申请者另交住宿登记证明。中文路线资信53000元，须按规定存入至少1个月；他人账户须关系证明、当地公证及中国驻外使领馆认证。HSK五级≥180，成绩为截止日前两年内取得；英语授课、英语母语或前置英语学历豁免不作为HSK豁免；奖学金HSK4预科可能性不作为本自费硕士直接准入。本次理工专业不使用限经管GMAT替代，GRE须同时满足两部分。"
      ]
    }
  },
  {
    "s": "cupb-iclt-one-semester-spring-2027",
    "u": "china-university-of-petroleum-beijing",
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
        ""
      ],
      [
        "other",
        ""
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
        "Directions include International Chinese Language Education, Chinese Language and Literature, Chinese History, Chinese Philosophy, Traditional Chinese Medicine and Taiji Culture. Submit through the central scholarship portal. The school review deadline is November 10, 2026.",
        "方向包括国际中文教育、汉语言文学、中国历史、中国哲学、中医和太极文化。通过奖学金中央系统提交；学校审核截止日期为2026年11月10日。"
      ]
    }
  },
  {
    "s": "cupb-petroleum-and-natural-gas-engineering-master-chinese",
    "u": "china-university-of-petroleum-beijing",
    "ne": "Petroleum and Natural Gas Engineering",
    "nz": "石油与天然气工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-05-30",
      "tu": [
        29000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Chinese-taught self-funded master route for September 2027 entry. The official brochure is titled 2027 and the live guide labels the intake 2027–28; both original year representations are preserved, without fabricating a different cycle. The exact deadline is 30 May 2027. The brochure gives a recurring annual window of 25 October to the following 30 May, but no exact dated opening for this intake is asserted here, so an exact calendar opening date remains unconfirmed. Each selected master row explicitly specifies three years and CNY29,000 per year; the application fee is CNY400 (or USD70) and insurance is separately CNY800/year. The brochure additionally requires good conduct, friendliness toward China and the ability to study/live normally, and admission depends on comprehensive interview and expert assessment. Original passport, academic documents and transcripts are rechecked at enrollment. No full-time label or particular named master award is inferred. Manual confirmation is required for the age boundary: the Chinese and English HTML guides use ≤35, while the 2027 Chinese brochure says 35周岁以下; no source-priority statement was found and no definitive age threshold is used for eligibility matching. The study plan uses the university template: Chinese brochure 1000字以上 versus English HTML at least 1,000 words; neither is converted into a resolved common count. The health form must cover all required items, signatures/stamps/photo and reports, be issued after 15 October 2026, and the HTML guide states a six-month validity; the no-criminal-record document should generally be issued within six months before application. Applicants already in China also provide residence registration evidence. Chinese-route financial proof is CNY53,000 with the stated minimum-one-month deposit and relationship/notarization/consular authentication conditions for other-person accounts. HSK5≥180 must be obtained within two years before the deadline; English-medium/native-English waivers are not HSK waivers. An HSK4 scholarship preparatory possibility is not admitted as this direct self-funded master route. GMAT is not an eligible substitution for these selected science/engineering programmes; GRE requires both published components. ",
        "适用2027年9月入学的中文授课自费硕士路线。官方硕士简章封面写2027，现行网页申请季写2027–28，两个原始年度表述均保留，不捏造其他招生周期。精确截止2027年5月30日；简章列每年10月25日至次年5月30日的一般周期，本批未断言带年份的精确开日，精确开日保持未知。所选五行各明确3年、中文学费每年29000元；报名费400元人民币或70美元，保险费另为每年800元。简章还要求品行端正、对华友好，能满足在校正常学习和生活；须通过综合面试及专业专家评审，报到核验护照、学历学位及成绩单原件。未推定全日制或具体命名硕士学位。年龄边界须人工确认：中英文网页写≤35，2027中文简章写35周岁以下；未找到版本优先声明，不断言统一边界、不进入确定年龄资格匹配。学习计划须用学校模板，中文1000字以上、英文网页至少1,000words分别保留，不作字词换算或统一计数。体检须具备规定项目、签章照片及化验/X光报告，2026年10月15日后出具，网页另载6个月有效；无犯罪记录通常须为提交申请前6个月内出具。已在中国境内的申请者另交住宿登记证明。中文路线资信53000元，须按规定存入至少1个月；他人账户须关系证明、当地公证及中国驻外使领馆认证。HSK五级≥180，成绩为截止日前两年内取得；英语授课、英语母语或前置英语学历豁免不作为HSK豁免；奖学金HSK4预科可能性不作为本自费硕士直接准入。本次理工专业不使用限经管GMAT替代，GRE须同时满足两部分。"
      ]
    }
  },
  {
    "s": "dalian-maritime-university-chinese-language-program-language",
    "u": "dalian-maritime-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "dalian-maritime-university-other-300de18cf6da2e474c707c6e",
    "u": "dalian-maritime-university",
    "ne": "dalian-maritime-university-other-300de18cf6da2e474c707c6e",
    "nz": "普通进修项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "dalian-medical-university-bachelor-7a18f7e74d1846445339925a",
    "u": "dalian-medical-university",
    "ne": "dalian-medical-university-bachelor-7a18f7e74d1846445339925a",
    "nz": "大连医科大学来华留学生口腔医学专业(BDS)五年制培养方案",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-16"
  },
  {
    "s": "dalian-medical-university-bachelor-ba540359a1f36e4c66febec0",
    "u": "dalian-medical-university",
    "ne": "dalian-medical-university-bachelor-ba540359a1f36e4c66febec0",
    "nz": "大连医科大学留学生药学培养方案",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-16"
  },
  {
    "s": "dalian-medical-university-bachelor-e4c5de152b14a7a980fb15ea",
    "u": "dalian-medical-university",
    "ne": "dalian-medical-university-bachelor-e4c5de152b14a7a980fb15ea",
    "nz": "大连医科大学来华留学生临床医学专业(MBBS)六年制培养方案",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-16"
  },
  {
    "s": "dalian-medical-university-bachelor-fb902c46f2f682046cba5241",
    "u": "dalian-medical-university",
    "ne": "dalian-medical-university-bachelor-fb902c46f2f682046cba5241",
    "nz": "大连医科大学留学生临床医学专业五年制人才培养方案",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-16"
  },
  {
    "s": "dalian-university-of-technology-chinese-language-business-bachelor-progr",
    "u": "dalian-university-of-technology",
    "ne": "Chinese Language (Business) Bachelor Program",
    "nz": "汉语（商务）本科项目",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "cy": {
      "ay": "2027-2028",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "op": "2026-11-01",
      "cl": "2027-06-30"
    }
  },
  {
    "s": "dalian-university-of-technology-chinese-language-international-chinese-l",
    "u": "dalian-university-of-technology",
    "ne": "Chinese Language (International Chinese Language Education) Bachelor Program",
    "nz": "汉语（国际中文教育）本科项目",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "cy": {
      "ay": "2027-2028",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "op": "2026-11-01",
      "cl": "2027-06-30"
    }
  },
  {
    "s": "dhu-iclt-one-semester-spring-2027",
    "u": "donghua-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        ""
      ],
      [
        "other",
        ""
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
        "Direction: Chinese Language and Literature in General Chinese Program A. Applicants holding an X1 or X2 visa are not eligible. A recommending institution is required; list-price tuition and an application fee are not stated for this scholarship route.",
        "方向：普通汉语A项目中的汉语言文学。持X1或X2签证者不符合申请条件。申请须通过推荐机构；该奖学金路线未公布标价学费和申请费。"
      ]
    }
  },
  {
    "s": "dhu-winter-chinese-2027",
    "u": "donghua-university",
    "ne": "2027 Winter Chinese Program",
    "nz": "2027年冬季汉语项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-19",
    "lr": [
      [
        "other",
        ""
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-10-19",
      "cl": "2026-11-30",
      "tu": [
        3600,
        "program",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "Existing programme and cycle identities are reused. The original exact course period is January 6–January 26, 2027; the old guessed one-month duration is removed. Registration/check-in January 4–5, 2027. Deadline November 30, 2026; no opening date is published, so opensOn is null rather than treating the July 10, 2026 page release as an opening date. Classes 09:00–11:45 China time Monday–Friday, with some afternoon cultural activities requiring advance application; at least eight students per class. CNY3600 covers this winter course, not a semester or annual fee. CNY600 registration/application fee must be paid by the deadline; waiver is available to current/former DHU students or new applicants recommended by DHU students. Application fee is non-refundable; tuition is fully refundable if study terminates before instruction starts and not refundable once instruction starts. Online payment via WeChat, Alipay, Visa or MasterCard. Admission review usually takes 2–4 weeks and is not a guarantee; admitted students receive an electronic admission notice, must pay tuition on time, prepare entry as instructed and register on time. DHU issues X2-related study documents according to actual entry/existing visa circumstances; for study under180 days the brochure describes the digital DQ form. Housing is optional off-campus or by separate on-campus application, subject to room availability and university allocation; no housing price is supplied by this programme page. The common Vacation brochure requires international-student insurance but phrases its validity sentence specifically as covering summer study; no winter insurance price or term is invented. Chinese-medium evidence combines this current programme’s immersive Chinese environment with the Chinese-as-medium teaching policy still linked from the current programme index (article id c5220a328420). Only the winter route is proposed; the same table also has two summer options, and these are not represented as covered by this record.",
        "复用既有项目与cycle身份；保留课程原文2027年1月6日至26日，删除旧估算1个月。1月4–5日报到，2026年11月30日截止；未公布开放日，opensOn置空，不把7月10日网页发布日期冒作开始申请日。周一至周五09:00–11:45，部分下午文化活动须提前申请，每班至少8人。3600元为本冬季项目费，非学期或年费。600元报名费须截止前付，在读/往届东华学生或由东华学生推荐者可申请豁免；报名费不退，开课前终止学习全额退学费、开课后不退。支持微信、支付宝、Visa/MasterCard；审核通常2–4周并非保证，录取者按通知及时交费、准备入境并报到。X2相关文件依实际入境或现持签证发，少于180天学习简章说明数字DQ。校外自行住宿或另申请校内宿舍，校内受房型、余量、申请情况影响，不保证房源；本页未给房价。Vacation简章要求购买保险，但有效期一句专写summer，未猜冬季保期及保险价。汉语媒介证据来自当前沉浸式项目说明，结合当前汉语目录仍列的c5220a328420教学理念“汉语作为媒介语”。本提案仅冬季，未把同表两条暑期路线当作已覆盖。"
      ]
    }
  },
  {
    "s": "dongguan-university-of-technology-master-0f3cfb07a2f5b62735383ecf",
    "u": "dongguan-university-of-technology",
    "ne": "Introduction to Software Engineering",
    "nz": "085405 软件工程专业介绍(仅面向2026年国际硕士)",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "dongguan-university-of-technology-master-29540cb563eab8ebc6e4c10e",
    "u": "dongguan-university-of-technology",
    "ne": "Introduction to Electrical Engineering",
    "nz": "085801 电气工程专业介绍(仅面向2026年国际硕士)",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-16"
  },
  {
    "s": "donghua-university-fashion-design-and-engineering-master",
    "u": "donghua-university",
    "ne": "Fashion Design and Engineering",
    "nz": "服装设计与工程",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "donghua-university-management-science-and-engineering-master",
    "u": "donghua-university",
    "ne": "Management Science and Engineering",
    "nz": "管理科学与工程",
    "d": "master",
    "c": "business",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "east-china-normal-university-business-chinese-language-program-language",
    "u": "east-china-normal-university",
    "ne": "Business Chinese Language Program",
    "d": "language",
    "c": "business",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-27",
      "cl": "2026-07-31",
      "tu": [
        15000,
        "semester",
        "confirmed"
      ],
      "fee": 800
    }
  },
  {
    "s": "east-china-normal-university-intensive-chinese-language-program-language",
    "u": "east-china-normal-university",
    "ne": "Intensive Chinese Language Program",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-27",
      "cl": "2026-07-31",
      "tu": [
        14000,
        "semester",
        "confirmed"
      ],
      "fee": 800
    }
  },
  {
    "s": "east-china-normal-university-standard-chinese-language-program-language",
    "u": "east-china-normal-university",
    "ne": "Standard Chinese Language Program",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 6,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-27",
      "cl": "2026-07-31",
      "tu": [
        9800,
        "semester",
        "confirmed"
      ],
      "fee": 800
    }
  },
  {
    "s": "ecnu-accounting-master-chinese",
    "u": "east-china-normal-university",
    "ne": "Accounting",
    "nz": "会计学",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-06-01",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "fee": 800,
      "note": [
        "Only the 2027 self-funded Chinese-medium master scope is reviewed. The annual general guide explicitly states early September 2027 entry and a self-funded deadline of 1 June 2027; no exact opening day or closing time is stated. The guide directly links the master catalogue, which directly links this programme description. The programme PDFs have no printed year; their stable programme metadata is corroborated by the currently linked catalogue and is not independent evidence of annual admission conditions. Each selected PDF has an unclear applicant-background cell reading “经济与管理学院”; its meaning needs university clarification and is not converted into a prior-major restriction or used for automatic eligibility matching. Chinese names are official; English names are editorial translations. The HSK alternatives and two-year validity are explicit in the annual guide; an approved Chinese-medium prior-study exemption remains conditional. A study plan of at least 1,000 Chinese characters is required for these Chinese-medium programmes. No scholarship-only physical-examination/non-criminal-document rule, scholarship deadline, supervisor requirement for doctorate applicants, or undergraduate CSCA rule is imported. Registration is governed by the individual admission notice. The officially named application host was read through HTTPS with normal certificate verification and a same-host redirect to its public login page; no login or form submission occurred.",
        "仅核2027自费中文硕士范围。年度一般指南明确2027年9月初开学，自费截止2027年6月1日；未给精确开日或截止时刻。一般指南直接链接硕士目录，目录再直接链接本专业介绍。专业PDF未标印年份，其稳定专业信息由当前实际链接目录交叉确认，不作为年度条件的独立年份证明。五PDF的“申请专业背景”格均原文填“经济与管理学院”，含义须校方澄清，不转换为前置专业限制或用于自动资格匹配。中文专业名称为官方原名，英文名称为编辑翻译。年度指南明确HSK两档及2年有效期；中文前置学习证明豁免须经学校审核认可。所选中文项目个人陈述不少于1000字。不移植奖学金专用体检/无犯罪证明文件要求、奖学金期限、博士联系导师要求或本科CSCA规则。注册精确安排以录取通知为准。官方指定申请主机经普通TLS成功读取，并同主机跳转公开登录页；未登录或提交申请。"
      ]
    }
  },
  {
    "s": "ecnu-enterprise-master-chinese",
    "u": "east-china-normal-university",
    "ne": "Enterprise Management",
    "nz": "企业管理",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-06-01",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "fee": 800,
      "note": [
        "Only the 2027 self-funded Chinese-medium master scope is reviewed. The annual general guide explicitly states early September 2027 entry and a self-funded deadline of 1 June 2027; no exact opening day or closing time is stated. The guide directly links the master catalogue, which directly links this programme description. The programme PDFs have no printed year; their stable programme metadata is corroborated by the currently linked catalogue and is not independent evidence of annual admission conditions. Each selected PDF has an unclear applicant-background cell reading “经济与管理学院”; its meaning needs university clarification and is not converted into a prior-major restriction or used for automatic eligibility matching. Chinese names are official; English names are editorial translations. The HSK alternatives and two-year validity are explicit in the annual guide; an approved Chinese-medium prior-study exemption remains conditional. A study plan of at least 1,000 Chinese characters is required for these Chinese-medium programmes. No scholarship-only physical-examination/non-criminal-document rule, scholarship deadline, supervisor requirement for doctorate applicants, or undergraduate CSCA rule is imported. Registration is governed by the individual admission notice. The officially named application host was read through HTTPS with normal certificate verification and a same-host redirect to its public login page; no login or form submission occurred.",
        "仅核2027自费中文硕士范围。年度一般指南明确2027年9月初开学，自费截止2027年6月1日；未给精确开日或截止时刻。一般指南直接链接硕士目录，目录再直接链接本专业介绍。专业PDF未标印年份，其稳定专业信息由当前实际链接目录交叉确认，不作为年度条件的独立年份证明。五PDF的“申请专业背景”格均原文填“经济与管理学院”，含义须校方澄清，不转换为前置专业限制或用于自动资格匹配。中文专业名称为官方原名，英文名称为编辑翻译。年度指南明确HSK两档及2年有效期；中文前置学习证明豁免须经学校审核认可。所选中文项目个人陈述不少于1000字。不移植奖学金专用体检/无犯罪证明文件要求、奖学金期限、博士联系导师要求或本科CSCA规则。注册精确安排以录取通知为准。官方指定申请主机经普通TLS成功读取，并同主机跳转公开登录页；未登录或提交申请。"
      ]
    }
  },
  {
    "s": "ecnu-industrial-economics-master-chinese",
    "u": "east-china-normal-university",
    "ne": "Industrial Economics",
    "nz": "产业经济学",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-06-01",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "fee": 800,
      "note": [
        "Only the 2027 self-funded Chinese-medium master scope is reviewed. The annual general guide explicitly states early September 2027 entry and a self-funded deadline of 1 June 2027; no exact opening day or closing time is stated. The guide directly links the master catalogue, which directly links this programme description. The programme PDFs have no printed year; their stable programme metadata is corroborated by the currently linked catalogue and is not independent evidence of annual admission conditions. Each selected PDF has an unclear applicant-background cell reading “经济与管理学院”; its meaning needs university clarification and is not converted into a prior-major restriction or used for automatic eligibility matching. Chinese names are official; English names are editorial translations. The HSK alternatives and two-year validity are explicit in the annual guide; an approved Chinese-medium prior-study exemption remains conditional. A study plan of at least 1,000 Chinese characters is required for these Chinese-medium programmes. No scholarship-only physical-examination/non-criminal-document rule, scholarship deadline, supervisor requirement for doctorate applicants, or undergraduate CSCA rule is imported. Registration is governed by the individual admission notice. The officially named application host was read through HTTPS with normal certificate verification and a same-host redirect to its public login page; no login or form submission occurred.",
        "仅核2027自费中文硕士范围。年度一般指南明确2027年9月初开学，自费截止2027年6月1日；未给精确开日或截止时刻。一般指南直接链接硕士目录，目录再直接链接本专业介绍。专业PDF未标印年份，其稳定专业信息由当前实际链接目录交叉确认，不作为年度条件的独立年份证明。五PDF的“申请专业背景”格均原文填“经济与管理学院”，含义须校方澄清，不转换为前置专业限制或用于自动资格匹配。中文专业名称为官方原名，英文名称为编辑翻译。年度指南明确HSK两档及2年有效期；中文前置学习证明豁免须经学校审核认可。所选中文项目个人陈述不少于1000字。不移植奖学金专用体检/无犯罪证明文件要求、奖学金期限、博士联系导师要求或本科CSCA规则。注册精确安排以录取通知为准。官方指定申请主机经普通TLS成功读取，并同主机跳转公开登录页；未登录或提交申请。"
      ]
    }
  },
  {
    "s": "ecnu-tourism-master-chinese",
    "u": "east-china-normal-university",
    "ne": "Tourism Management",
    "nz": "旅游管理",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-06-01",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "fee": 800,
      "note": [
        "Only the 2027 self-funded Chinese-medium master scope is reviewed. The annual general guide explicitly states early September 2027 entry and a self-funded deadline of 1 June 2027; no exact opening day or closing time is stated. The guide directly links the master catalogue, which directly links this programme description. The programme PDFs have no printed year; their stable programme metadata is corroborated by the currently linked catalogue and is not independent evidence of annual admission conditions. Each selected PDF has an unclear applicant-background cell reading “经济与管理学院”; its meaning needs university clarification and is not converted into a prior-major restriction or used for automatic eligibility matching. Chinese names are official; English names are editorial translations. The HSK alternatives and two-year validity are explicit in the annual guide; an approved Chinese-medium prior-study exemption remains conditional. A study plan of at least 1,000 Chinese characters is required for these Chinese-medium programmes. No scholarship-only physical-examination/non-criminal-document rule, scholarship deadline, supervisor requirement for doctorate applicants, or undergraduate CSCA rule is imported. Registration is governed by the individual admission notice. The officially named application host was read through HTTPS with normal certificate verification and a same-host redirect to its public login page; no login or form submission occurred.",
        "仅核2027自费中文硕士范围。年度一般指南明确2027年9月初开学，自费截止2027年6月1日；未给精确开日或截止时刻。一般指南直接链接硕士目录，目录再直接链接本专业介绍。专业PDF未标印年份，其稳定专业信息由当前实际链接目录交叉确认，不作为年度条件的独立年份证明。五PDF的“申请专业背景”格均原文填“经济与管理学院”，含义须校方澄清，不转换为前置专业限制或用于自动资格匹配。中文专业名称为官方原名，英文名称为编辑翻译。年度指南明确HSK两档及2年有效期；中文前置学习证明豁免须经学校审核认可。所选中文项目个人陈述不少于1000字。不移植奖学金专用体检/无犯罪证明文件要求、奖学金期限、博士联系导师要求或本科CSCA规则。注册精确安排以录取通知为准。官方指定申请主机经普通TLS成功读取，并同主机跳转公开登录页；未登录或提交申请。"
      ]
    }
  },
  {
    "s": "fudan-university-chinese-economy-and-business-program-language",
    "u": "fudan-university",
    "ne": "Chinese Economy and Business Program",
    "nz": "Chinese Economy & Business Program",
    "d": "language",
    "c": "business",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "other",
      "va": "2026-08-26",
      "cl": "2026-06-12",
      "fee": 400,
      "note": [
        "Official-source review 2026-08-26. Historical cycle only: the deadline has passed and no later deadline is inferred. Official route requirements: foreign citizen age 18-60; bachelor-equivalent study status or above; HSK 5 or equivalent.",
        ""
      ]
    }
  },
  {
    "s": "fudan-university-chinese-language-program",
    "u": "fudan-university",
    "ne": "Chinese Language Program — Spring 2027 (One Semester)",
    "nz": "2027年春季汉语进修项目（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-18",
    "lr": [
      [
        "other",
        ""
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-18",
      "op": "2026-10-16",
      "cl": "2026-12-13",
      "tu": [
        10500,
        "semester",
        "reference"
      ],
      "fee": 400,
      "note": [
        "The one-semester timetable is tentative: 15 February–25 June 2027. Check the ICES calendar for final term dates. Tuition is a reference CNY10,500 per semester; the final amount follows the Fudan Financial Office pricing at enrollment. The CNY400 application fee and submitted materials are not returned. The brochure also lists a separate one-year choice from February 2027 to January 2028 at reference tuition CNY21,000 per year; this page describes the one-semester choice. Apply from 16 October to 13 December 2026. In the application system select Personal Application, Language Student, International Cultural Exchange School and teaching language Chinese; leave Program Name blank, search and choose Chinese Language Program. Register and activate the account, complete and submit the application, pay the application fee, then follow system feedback and supply any requested corrections before their deadlines. After admission, download the admission notice and use the admission documents and China Visa Application Form to apply through a Chinese embassy or consulate overseas. The brochure advises arrival only one or two days before registration and warns that early entry may cause visa expiry; Fudan provides visa assistance only after school registration. It states that study of at least 180 days uses JW202 and shorter study uses DQ; the electronic form is available after admission and related procedures through Study in China using the student’s name, passport number and email. Passport validity must cover the study period; do not renew the passport or change its number before registration, or the electronic form becomes invalid. Housing is arranged by the student; the guide provides nearby housing information for reference and does not guarantee a room or state a housing price. A minimum academic qualification and entry HSK score are not published in this brochure; the online arrival placement test assigns the learning level. Contact ICES at yuyansheng@fudan.edu.cn or +86-21-55664859 for additional requirements and arrangements.",
        "本一学期项目预计2027年2月15日至6月25日学习，具体学期安排请以学院院历为准。学费为参考标准10500元/学期，最终以入学时学校财务定价为准；400元报名费与提交的申请材料均不退还。简章另列2027年2月至2028年1月的一学年选择，参考学费21000元/年；本页介绍一学期选择。申请期为2026年10月16日至12月13日。网申选择个人申请、学生类型语言生、招生单位国际文化交流学院、授课语言汉语，项目名称留空，查询后勾选外国留学生汉语进修项目。注册并激活账号、填写提交申请、支付报名费后，持续查看系统反馈，在要求期限内修改或补件。录取后在系统下载录取通知书，持录取文件和来华签证申请表到中国驻外使领馆申请签证。简章提示通常在报到前一至两日入境，过早入境可能导致签证过期；复旦仅在完成校内报到后提供签证协助。按简章所述，学习180天及以上为JW202表，不满180天为DQ表；学校录取及相关程序完成后，可在留学中国网使用姓名、护照号、邮箱查看下载电子表。护照有效期须覆盖学习期间，报到前不可更新护照或变更号码，否则电子证照失效。住宿由学生自主安排，简章仅提供周边信息参考，未承诺宿位或列明住宿价格。简章未公布最低学历及最低入学HSK成绩，到校后在线分班测试确定级次。其他要求和安排可联系学院：yuyansheng@fudan.edu.cn，+86-21-55664859。"
      ]
    }
  },
  {
    "s": "fudan-university-international-chinese-language-teachers-scholarship-one",
    "u": "fudan-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Chinese Language and Literature",
    "nz": "国际中文教师奖学金一学期汉语言文学研修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "v": "facts",
    "ps": "stale",
    "va": "2026-10-13",
    "lr": [
      [
        "HSK",
        ""
      ],
      [
        "other",
        ""
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-13",
      "op": "2026-03-01",
      "cl": "2026-10-31",
      "note": [
        "March 2027 one-semester Chinese Language and Literature scholarship route. Apply from 1 March to 31 October 2026 (Beijing time) through the scholarship section of chinese.cn; select Fudan first. The award funds at most five months; exact course dates are not published. Require HSK 3 at least 180 and an HSKK report, valid for two years. Applicants must be non-Chinese, healthy, law-abiding and interested in Chinese education, aged 16–35 on 1 September 2026 (in-service teachers up to 45). Similar scholarship recipients within three years are normally ineligible. Submit passport page, test reports and institutional recommendation; under-18s need a certified China-based guardian designation, and in-service teachers need employment proof and employer recommendation. Register as the admission letter directs. CLEC national standards cover tuition, free university dormitory, CNY 2,500/month and medical insurance (semester standard CNY 400); approved off-campus housing receives CNY 700/month. These award benefits do not establish self-funded tuition or application fees. Contact confucius@fudan.edu.cn, +86 21 65643793. Teaching language, study mode and timetable require confirmation.",
        "2027年3月入学的一学期汉语言文学奖学金项目。2026年3月1日至10月31日（北京时间），在chinese.cn国际中文教师奖学金板块申请，复旦大学为第一志愿。资助最多5个月，简章未公布具体教学日期。要求HSK三级至少180分及HSKK成绩，成绩有效期两年。申请人须为非中国籍，身心健康、遵纪守法、有志中文教育，以2026年9月1日计16—35岁，在职中文教师可至45岁；原则上不录取三年内享受过同类奖学金者。提交护照照片页、考试报告、推荐机构负责人推荐信；未满18岁另交在华监护人署名的委托证明，在职教师另交在职证明及雇主推荐信。按录取通知书报到。语合中心当年标准包含学费、免费校内宿舍、每月2500元生活费、医疗保险（学期标准400元）；经批准校外住宿补助每月700元。奖学金覆盖不代表自费学费或申请费已公布。联系confucius@fudan.edu.cn、+86 21 65643793；教学语言、学习方式及课表须另行确认。"
      ]
    }
  },
  {
    "s": "fudan-university-master-1270611b1481fd245f6aed51",
    "u": "fudan-university",
    "ne": "fudan-university-master-1270611b1481fd245f6aed51",
    "nz": "汉语国际教育硕士",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18"
  },
  {
    "s": "fudan-university-master-41f8e13a1c777f9dc90f40f8",
    "u": "fudan-university",
    "ne": "fudan-university-master-41f8e13a1c777f9dc90f40f8",
    "nz": "汉语国际教育硕士(外国留学生)主要课程",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "fujian-normal-university-bachelor-6845b39c57caaa161d01afd7",
    "u": "fujian-normal-university",
    "ne": "fujian-normal-university-bachelor-6845b39c57caaa161d01afd7",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "fzu-chemical-engineering-and-technology-bachelor-chinese",
    "u": "fuzhou-university",
    "ne": "Chemical Engineering and Technology",
    "nz": "化学工程与工艺",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-12-03",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-12-03",
      "op": "2026-12-01",
      "cl": "2027-05-10",
      "tu": [
        16000,
        "academic-year",
        "confirmed"
      ],
      "fee": 0,
      "note": [
        "Official 2027 general undergraduate guide, Chinese track. Paper-postal application only; the guide URL provides the exact postal route, not an online portal. Publication date 1 December 2026 plus 即日起 supports opening that date, without a specific hour. General September/autumn intake, exact registration date unknown. All material, nationality, age, HSK alternative, CSCA AND/OR and post-admission funding scope notes remain visible in application materials. Specific four-year standard duration is supported by each listed programme page, with the international academic rule used only as a scope bridge. English programme names are manually reviewed editorial translations; only the Chinese official names are identity-approved.",
        ""
      ]
    }
  },
  {
    "s": "fzu-civil-engineering-bachelor-chinese",
    "u": "fuzhou-university",
    "ne": "Civil Engineering",
    "nz": "土木工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-12-03",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-12-03",
      "op": "2026-12-01",
      "cl": "2027-05-10",
      "tu": [
        16000,
        "academic-year",
        "confirmed"
      ],
      "fee": 0,
      "note": [
        "Official 2027 general undergraduate guide, Chinese track. Paper-postal application only; the guide URL provides the exact postal route, not an online portal. Publication date 1 December 2026 plus 即日起 supports opening that date, without a specific hour. General September/autumn intake, exact registration date unknown. All material, nationality, age, HSK alternative, CSCA AND/OR and post-admission funding scope notes remain visible in application materials. Specific four-year standard duration is supported by each listed programme page, with the international academic rule used only as a scope bridge. English programme names are manually reviewed editorial translations; only the Chinese official names are identity-approved.",
        ""
      ]
    }
  },
  {
    "s": "fzu-electrical-engineering-and-automation-bachelor-chinese",
    "u": "fuzhou-university",
    "ne": "Electrical Engineering and Automation",
    "nz": "电气工程及其自动化",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-12-03",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-12-03",
      "op": "2026-12-01",
      "cl": "2027-05-10",
      "tu": [
        16000,
        "academic-year",
        "confirmed"
      ],
      "fee": 0,
      "note": [
        "Official 2027 general undergraduate guide, Chinese track. Paper-postal application only; the guide URL provides the exact postal route, not an online portal. Publication date 1 December 2026 plus 即日起 supports opening that date, without a specific hour. General September/autumn intake, exact registration date unknown. All material, nationality, age, HSK alternative, CSCA AND/OR and post-admission funding scope notes remain visible in application materials. Specific four-year standard duration is supported by each listed programme page, with the international academic rule used only as a scope bridge. English programme names are manually reviewed editorial translations; only the Chinese official names are identity-approved.",
        ""
      ]
    }
  },
  {
    "s": "fzu-mathematics-and-applied-mathematics-bachelor-chinese",
    "u": "fuzhou-university",
    "ne": "Mathematics and Applied Mathematics",
    "nz": "数学与应用数学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-12-03",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-12-03",
      "op": "2026-12-01",
      "cl": "2027-05-10",
      "tu": [
        16000,
        "academic-year",
        "confirmed"
      ],
      "fee": 0,
      "note": [
        "Official 2027 general undergraduate guide, Chinese track. Paper-postal application only; the guide URL provides the exact postal route, not an online portal. Publication date 1 December 2026 plus 即日起 supports opening that date, without a specific hour. General September/autumn intake, exact registration date unknown. All material, nationality, age, HSK alternative, CSCA AND/OR and post-admission funding scope notes remain visible in application materials. Specific four-year standard duration is supported by each listed programme page, with the international academic rule used only as a scope bridge. English programme names are manually reviewed editorial translations; only the Chinese official names are identity-approved.",
        ""
      ]
    }
  },
  {
    "s": "fzu-mechanical-design-manufacturing-and-automation-bachelor-chinese",
    "u": "fuzhou-university",
    "ne": "Mechanical Design, Manufacturing and Automation",
    "nz": "机械设计制造及其自动化",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-12-03",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-12-03",
      "op": "2026-12-01",
      "cl": "2027-05-10",
      "tu": [
        16000,
        "academic-year",
        "confirmed"
      ],
      "fee": 0,
      "note": [
        "Official 2027 general undergraduate guide, Chinese track. Paper-postal application only; the guide URL provides the exact postal route, not an online portal. Publication date 1 December 2026 plus 即日起 supports opening that date, without a specific hour. General September/autumn intake, exact registration date unknown. All material, nationality, age, HSK alternative, CSCA AND/OR and post-admission funding scope notes remain visible in application materials. Specific four-year standard duration is supported by each listed programme page, with the international academic rule used only as a scope bridge. English programme names are manually reviewed editorial translations; only the Chinese official names are identity-approved.",
        ""
      ]
    }
  },
  {
    "s": "gap-bnu-2026-bachelor-tcsol-bachelor",
    "u": "beijing-normal-university",
    "ne": "Bachelor of Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育本科",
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
        "A four-year undergraduate TCSOL route offered at BNU's Zhuhai campus for international applicants.",
        "北京师范大学珠海校区面向国际申请人的四年制汉语国际教育本科项目。"
      ]
    }
  },
  {
    "s": "gap-bnu-2026-master-icle-master",
    "u": "beijing-normal-university",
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
        "BNU's two-year master's program in international Chinese-language education for international scholarship applicants.",
        "北京师范大学面向国际奖学金申请人的两年制国际中文教育硕士项目。"
      ]
    }
  },
  {
    "s": "gap-breadth-ahmu-d-clinical-pharmacy-doctorate",
    "u": "anhui-medical-university",
    "ne": "Clinical Pharmacy",
    "nz": "临床药学",
    "d": "doctorate",
    "c": "medicine",
    "l": "U",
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
      "note": [
        "The official international postgraduate notice lists Clinical Pharmacy as a three-year doctoral route; unsupported language and fee facts remain unannounced.",
        "安徽医科大学国际研究生官方通知列明临床药学三年制博士项目；未核实的语言与费用保留为未公布。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-bfsu-international-chinese-education-bachelor-bachelor",
    "u": "beijing-foreign-studies-university",
    "ne": "International Chinese Language Education (Bachelor)",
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
      "cl": "2026-05-30",
      "note": [
        "The official source explicitly offers International Chinese Language Education (Bachelor) to international applicants. The 2026 application deadline of 2026-05-30 is closed; no later cycle is inferred.",
        "官方来源明确面向国际申请人开设国际中文教育本科。2026年截止日为2026-05-30，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-bfsu-international-chinese-education-master-master",
    "u": "beijing-foreign-studies-university",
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
      "cl": "2026-05-30",
      "note": [
        "The official source explicitly offers International Chinese Language Education (Master) to international applicants. The 2026 application deadline of 2026-05-30 is closed; no later cycle is inferred.",
        "官方来源明确面向国际申请人开设国际中文教育硕士。2026年截止日为2026-05-30，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-blcu-international-chinese-education-doctorate-doctorate",
    "u": "beijing-language-and-culture-university",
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
    "s": "gap-chinese-degree-blcu-international-chinese-education-master-master",
    "u": "beijing-language-and-culture-university",
    "ne": "International Chinese Language Education (Master)",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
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
      "note": [
        "The official source explicitly offers International Chinese Language Education (Master) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred. Official-source review 2026-08-26. Historical cycle only: the deadline has passed and no later deadline is inferred. Official route requirements: Bachelor's degree; HSK 5 score 210; HSKK Intermediate score 60.",
        "官方来源明确面向国际申请人开设国际中文教育硕士。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-ecnu-business-chinese-bachelor-bachelor",
    "u": "east-china-normal-university",
    "ne": "Chinese Language (Business Chinese, Bachelor)",
    "nz": "汉语言（商务汉语方向）本科",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-26",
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
      "va": "2026-08-26",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly offers Chinese Language (Business Chinese, Bachelor) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred. Official-source review 2026-08-26. Reference record only: no unambiguous current application window is asserted. Official route requirements: high school qualification; valid foreign passport; HSK 4 score 180.",
        "官方来源明确面向国际申请人开设汉语言（商务汉语方向）本科。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-ecnu-chinese-language-culture-bachelor-bachelor",
    "u": "east-china-normal-university",
    "ne": "Chinese Language (China Language and Culture, Bachelor)",
    "nz": "汉语言（中国语言与文化方向）本科",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-26",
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
      "va": "2026-08-26",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly offers Chinese Language (China Language and Culture, Bachelor) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred. Official-source review 2026-08-26. Reference record only: no unambiguous current application window is asserted. Official route requirements: high school qualification; valid foreign passport; HSK 4 score 180.",
        "官方来源明确面向国际申请人开设汉语言（中国语言与文化方向）本科。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-ecnu-chinese-language-literature-bachelor-bachelor",
    "u": "east-china-normal-university",
    "ne": "Chinese Language and Literature (Bachelor)",
    "nz": "汉语言文学本科",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-26",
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
      "va": "2026-08-26",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly offers Chinese Language and Literature (Bachelor) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred. Official-source review 2026-08-26. Reference record only: no unambiguous current application window is asserted. Official route requirements: high school qualification; valid foreign passport; HSK 4 score 180.",
        "官方来源明确面向国际申请人开设汉语言文学本科。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-ecnu-international-chinese-education-bachelor-bachelor",
    "u": "east-china-normal-university",
    "ne": "Teaching Chinese to Speakers of Other Languages (Bachelor)",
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
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly offers Teaching Chinese to Speakers of Other Languages (Bachelor) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred.",
        "官方来源明确面向国际申请人开设汉语国际教育本科。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_18: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
