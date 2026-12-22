import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 20 (60 programmes): uncovered official programmes at
 * universities whose slug starts with m-r, sorted ascending by programme slug.
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines
 * and fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: string; m?: number; mx?: number; a?: boolean; v: string; ps: string; va: string; fac?: [string, string]; lr?: [string, string][]; cy?: Cycle }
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
  'HSK::Level 3, at least 180 points': t('HSK Level 3, at least 180 points', 'HSK三级180分及以上'),
  'other::An HSKK score report is required; no minimum score is published for the one-semester route': t('An HSKK score report is required; no minimum score is published for the one-semester route', '须提供HSKK成绩报告；一学期方向未公布最低分数线'),
  'HSK::Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK.': t('HSK Level 5, total 180 or above (each subscore at least 60); Malaysian independent Chinese high school UEC may replace HSK', 'HSK五级总分180分及以上（各单项不低于60分）；马来西亚华文独立中学UEC可替代HSK'),
}
const NOTE_EN: Record<string, string> = {
  '2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。': 'Autumn 2027 self-funded undergraduate intake; application window 1 March to 15 May per the official 2027 guide, with CSCA scores due by 15 May. Annual tuition follows the official arts or science/business schedule by catalogue subject/school; registration dates are set in the admission notice. Non-refundable application fee is paid after initial review; insurance is CNY 400/semester; on-campus housing is limited (first come, first served).',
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
  const both = f.l === 'EC'; const lang = both ? t('English and Chinese', '英文和中文') : f.l === 'E' ? t('English', '英文') : f.l === 'C' ? t('Chinese', '中文') : t('not stated in the catalogue', '目录未载明')
  const durAdj = f.m != null ? (f.mx && f.mx > f.m ? durNoun(f.m, f.mx) : f.m % 12 === 0 ? t(f.m + '-month (' + f.m / 12 + '-year)', f.m + '个月（' + f.m / 12 + '年）') : t(f.m + '-month', f.m + '个月')) : null
  const dur = f.m != null ? durNoun(f.m, f.mx) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = f.ne + ' is a ' + (durAdj ? durAdj.en + ' ' : '') + deg.tag.en + ' programme offered by ' + locEn + '. Catalogue teaching language: ' + lang.en + '; discipline: ' + disc.en + '. ' + (durAdj ? '' : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (durAdj ? durAdj.zh : '') + deg.tag.zh + '项目。目录标注授课语言：' + lang.zh + '，学科归类为' + disc.zh + '。' + (durAdj ? '' : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lpPrefix = both ? t('Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.', '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。') : f.l === 'E' ? t('Catalogue teaching language: English.', '目录标注授课语言：英文。') : f.l === 'C' ? t('Catalogue teaching language: Chinese.', '目录标注授课语言：中文。') : t('Catalogue teaching language is not stated in the verified record.', '已核实目录未载明授课语言。')
  const lrItems = f.lr?.length ? f.lr.map(([k, v]) => LR_TEXT[k + '::' + v] ?? t(k + ' ' + v, k + ' ' + v)) : null
  const lrEn = lrItems ? ' Language benchmark(s) on record: ' + lrItems.map((i) => i.en).join('; ') + '.' + (lrItems.length > 1 ? ' Listed together without stating whether they are alternatives; the university’s notice decides.' : '') : ' No ' + (both ? 'language-test' : f.l === 'E' ? 'English-proficiency' : f.l === 'C' ? 'HSK' : 'language-test') + ' threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = lrItems ? '记录中的语言要求：' + lrItems.map((i) => i.zh).join('；') + '。' + (lrItems.length > 1 ? '记录并列列出，未说明是否为任选其一，以学校招生简章为准。' : '') : '本项目记录中未载明' + (both ? '语言考试' : f.l === 'E' ? '英语水平' : f.l === 'C' ? 'HSK' : '语言考试') + '门槛；认可的考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme and avoid unofficial agents or look-alike sites.', '请通过本项目记录的官方申请链接提交申请，避免使用非官方中介或仿冒网站。') : t('No dedicated application link is recorded for this programme; use the university’s official international admissions page.', '本项目未记录专属申请链接；请使用学校官方国际学生招生页面。'), t('The verified record does not list required documents; use the official programme page linked from this listing for the full checklist.', '已核实记录未列明所需材料；完整清单请以本页链接的官方专业页面为准。')]
  if (f.cy?.note) { const [ne, nz] = f.cy.note; const noteEn = ne || NOTE_EN[nz] || nz; if (noteEn || nz) mats.push(t('Note from the admission-cycle record: ' + noteEn, '招生批次记录中的说明：' + (nz || ne))) }
  return {
    faculty: f.fac ? t(f.fac[0], f.fac[1]) : t(u.en + ' (the specific school or department is not named in the verified record)', u.zh + '（已核实记录未注明具体学院或系所）'),
    overview: t(ovEn, ovZh), qualification: deg.qual, studyMode: 'full-time',
    languagePolicy: t(lpPrefix.en + lrEn, lpPrefix.zh + lrZh),
    curriculumHighlights: [t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'), dur ? t('Standard duration on record: ' + dur.en + '.', '记录的标准学制：' + dur.zh + '。') : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'), VERIFY[f.v] ?? VERIFY.none, t('The verified catalogue sources do not list individual courses or modules; confirm the syllabus, research directions and supervisor options on the official programme page.', '已核实的目录资料未逐门列出课程或模块；课程大纲、研究方向及导师安排请以学校官方专业页面为准。')],
    eligibility: [...(deg.prior ? [deg.prior] : []), t('Nationality, age, health, financial and prior-qualification rules are set by the university’s own notice; none of them are reproduced in the verified record for this programme.', '国籍、年龄、健康、经济能力及前置学历等具体规则由学校招生简章规定；已核实记录未转载本项目的这些条件。'), ...(f.d === 'master' || f.d === 'doctorate' ? [t('Research-degree applications commonly involve a study plan and referee letters, but this programme’s exact list is not in the record.', '研究型学位申请通常涉及学习/研究计划和推荐信，但本项目的具体清单未载入记录。')] : [])],
    applicationMaterials: mats,
  }
}

const UNIS: Record<string, { en: string; zh: string; ce: string; cz: string }> = {
  "minnan-normal-university": {
    "en": "Minnan Normal University",
    "zh": "闽南师范大学",
    "ce": "Zhangzhou",
    "cz": "漳州"
  },
  "nanjing-university-of-finance-and-economics": {
    "en": "Nanjing University of Finance and Economics",
    "zh": "南京财经大学",
    "ce": "Nanjing",
    "cz": "南京"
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
  "minzu-university-of-china": {
    "en": "Minzu University of China",
    "zh": "中央民族大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4111010012": {
    "en": "Beijing Institute of Fashion Technology",
    "zh": "北京服装学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4111010015": {
    "en": "Beijing Institute of Graphic Communication",
    "zh": "北京印刷学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4111010020": {
    "en": "Beijing University of Agriculture",
    "zh": "北京农学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4111010025": {
    "en": "首都医科大学",
    "zh": "首都医科大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4111010029": {
    "en": "首都体育学院",
    "zh": "首都体育学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4111010049": {
    "en": "The National Academy of Chinese Theatre Arts",
    "zh": "中国戏曲学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4111010051": {
    "en": "Beijing Dance Academy",
    "zh": "北京舞蹈学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4111011417": {
    "en": "北京联合大学",
    "zh": "北京联合大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4131010262": {
    "en": "上海健康医学院",
    "zh": "上海健康医学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "moe-4131010856": {
    "en": "Shanghai University of Engineering Science",
    "zh": "上海工程技术大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "moe-4131011458": {
    "en": "Shanghai DianJi University",
    "zh": "上海电机学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "moe-4131012044": {
    "en": "Shanghai Polytechnic University",
    "zh": "上海第二工业大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "moe-4131012050": {
    "en": "Shanghai Business School",
    "zh": "上海商学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "moe-4131012799": {
    "en": "Shanghai Jian Qiao University",
    "zh": "上海建桥学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "moe-4131016404": {
    "en": "NYU Shanghai",
    "zh": "上海纽约大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "moe-4132010331": {
    "en": "Nanjing University of the Arts",
    "zh": "南京艺术学院",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "moe-4132010332": {
    "en": "Suzhou University of Science and Technology",
    "zh": "苏州科技大学",
    "ce": "Suzhou",
    "cz": "苏州"
  },
  "moe-4132011276": {
    "en": "Nanjing Institute of Technology",
    "zh": "南京工程学院",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "moe-4132013573": {
    "en": "Jinling Institute of Technology",
    "zh": "金陵科技学院",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "moe-4133010876": {
    "en": "Zhejiang Wanli University",
    "zh": "浙江万里学院",
    "ce": "Ningbo",
    "cz": "宁波"
  },
  "moe-4133011842": {
    "en": "Zhejiang Shuren University",
    "zh": "浙江树人学院",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "moe-4133013021": {
    "en": "Hangzhou City University",
    "zh": "浙大城市学院",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "moe-4133013022": {
    "en": "NingboTech University",
    "zh": "浙大宁波理工学院",
    "ce": "Ningbo",
    "cz": "宁波"
  },
  "nanchang-university": {
    "en": "Nanchang University",
    "zh": "南昌大学",
    "ce": "Nanchang",
    "cz": "南昌"
  },
  "nanjing-agricultural-university": {
    "en": "Nanjing Agricultural University",
    "zh": "南京农业大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-audit-university": {
    "en": "Nanjing Audit University",
    "zh": "南京审计大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-forestry-university": {
    "en": "Nanjing Forestry University",
    "zh": "南京林业大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-medical-university": {
    "en": "Nanjing Medical University",
    "zh": "南京医科大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-university": {
    "en": "Nanjing University",
    "zh": "南京大学",
    "ce": "Nanjing",
    "cz": "南京"
  }
}

const FACTS: Fact[] = [
  {
    "s": "gap-wave8-mnnu-general-chinese-language-language",
    "u": "minnan-normal-university",
    "ne": "General Chinese Language Study Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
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
        15000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-mnnu-iclt-year-chinese-language-literature-language",
    "u": "minnan-normal-university",
    "ne": "Chinese Language and Literature — One-Academic-Year Study Program",
    "nz": "汉语言文学一学年研修项目",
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
        "The current official scholarship guide separately lists an 11-month Chinese Language and Literature one-academic-year study track for international applicants starting September 2026. The personal-application deadline of 15 May 2026 is closed.",
        "当前官方奖学金简章单独列出面向国际申请人的汉语言文学一学年研修方向，2026年9月入学、学制11个月；个人申请截止日2026年5月15日已关闭。"
      ]
    }
  },
  {
    "s": "gap-wave8-mnnu-iclt-year-international-chinese-education-language",
    "u": "minnan-normal-university",
    "ne": "International Chinese Education — One-Academic-Year Study Program",
    "nz": "国际中文教育一学年研修项目",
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
        "MNNU's 2026 official guide offers an 11-month one-academic-year International Chinese Education study program beginning in September 2026 and accepts individual scholarship applications. The 15 May 2026 deadline has closed, so only the program identity and closed cycle should be published.",
        "闽南师范大学2026官方简章提供国际中文教育一学年研修项目，2026年9月入学、学制11个月，并接受奖学金个人申请；2026年5月15日截止，当前仅发布项目身份和已关闭周期。"
      ]
    }
  },
  {
    "s": "gap-wave8-nufe-applied-economics-master-master",
    "u": "nanjing-university-of-finance-and-economics",
    "ne": "Applied Economics (Master's Program)",
    "nz": "应用经济学硕士项目",
    "d": "master",
    "c": "business",
    "l": "C",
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
        23000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave8-nxu-grass-science-doctorate-doctorate",
    "u": "ningxia-university",
    "ne": "Grass Science (Doctoral Program)",
    "nz": "草学博士项目",
    "d": "doctorate",
    "c": "science",
    "l": "U",
    "m": 36,
    "mx": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-nxu-jurisprudence-bachelor-bachelor",
    "u": "ningxia-university",
    "ne": "Jurisprudence (Bachelor's Program)",
    "nz": "法学本科项目",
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
    "s": "gap-wave8-nxu-political-economy-master-master",
    "u": "ningxia-university",
    "ne": "Political Economy (Master's Program)",
    "nz": "政治经济学硕士项目",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-nxu-tourism-management-bachelor-bachelor",
    "u": "ningxia-university",
    "ne": "Tourism Management (Bachelor's Program)",
    "nz": "旅游管理本科项目",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-qhu-general-advanced-study-other",
    "u": "qinghai-university",
    "ne": "General Advanced Study Program",
    "nz": "普通进修生项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-qhu-research-scholar-other",
    "u": "qinghai-university",
    "ne": "Research Scholar Program",
    "nz": "研究学者项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "gap-wave8-qhu-senior-advanced-study-other",
    "u": "qinghai-university",
    "ne": "Senior Advanced Study Program",
    "nz": "高级进修生项目",
    "d": "other",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02"
  },
  {
    "s": "minnan-normal-university-master-e592ba97902cf4f568ad59a3",
    "u": "minnan-normal-university",
    "ne": "Analytical Chemistry",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-01"
  },
  {
    "s": "minzu-university-of-china-bachelor-661a6354a0e7bfd3802ccb41",
    "u": "minzu-university-of-china",
    "ne": "汉语国际教育",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "minzu-university-of-china-chinese-language-study-program-language",
    "u": "minzu-university-of-china",
    "ne": "Chinese Language Study Program",
    "nz": "中文进修项目",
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
      "ds": "published",
      "it": "other",
      "va": "2026-07-27",
      "op": "2026-01-15",
      "cl": "2026-07-15",
      "tu": [
        8800,
        "semester",
        "confirmed"
      ],
      "fee": 400
    }
  },
  {
    "s": "minzu-university-of-china-one-semester-study-program-chinese-language-an",
    "u": "minzu-university-of-china",
    "ne": "One-Semester Study Program — Chinese Language and Literature",
    "nz": "一学期研修生（汉语言文学方向）",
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
      "ds": "published",
      "it": "spring",
      "va": "2026-07-26",
      "op": "2026-03-01",
      "cl": "2026-10-31"
    }
  },
  {
    "s": "minzu-university-of-china-one-semester-study-program-international-chine",
    "u": "minzu-university-of-china",
    "ne": "One-Semester Study Program — International Chinese Language Education",
    "nz": "一学期研修生（国际中文教育方向）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "v": "facts",
    "ps": "stale",
    "va": "2026-10-13",
    "lr": [
      [
        "HSK",
        "Level 3, at least 180 points"
      ],
      [
        "other",
        "An HSKK score report is required; no minimum score is published for the one-semester route"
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
        "Scholarship-funded one-semester International Chinese Language Education route, March 2027 intake. The published support period is five months. Applications open 1 March 2026 and close 31 October 2026 (Beijing time). Require HSK Level 3 at least 180 and an HSKK score report, both valid for two years. Applicants are non-Chinese nationals, normally aged 18–35 as of 1 September 2026 (in-service Chinese teachers up to 45), healthy, law-abiding, and intending to work in Chinese education. Similar scholarship recipients within the previous three years are normally ineligible. Apply through the scholarship section of chinese.cn and simultaneously through lxs.muc.edu.cn; select Minzu University of China as first choice. A university interview may be requested; monitor email and the application systems. Scholarship coverage includes tuition, free university accommodation, CNY 2,500 per month living allowance and comprehensive medical insurance (CNY 400 for a semester). Off-campus accommodation requires application and university approval; the approved allowance is CNY 700/month. This is award coverage, not a published self-funded tuition or application fee. All applicants submit a passport information-page scan, HSK/HSKK reports and a recommendation signed by the recommending institution head. In-service teachers supply employment proof and a recommendation. The notice separately places academic certificates/transcripts, medical examination and police-clearance material under a degree-student heading; their applicability to this nondegree route requires confirmation. Winners follow the admission notice for registration; inability to register must be explained in writing at least 15 days before registration. Contact: schlr@muc.edu.cn; +86 10 68933263; Student Affairs Office, Room 202, second floor of student residence No. 8, 27 Zhongguancun South Street, Haidian, Beijing 100081. Teaching language, class schedule and self-funded charges are not published in this notice.",
        "国际中文教师奖学金资助的一学期国际中文教育研修项目，2027年3月入学，官网明确资助期限为5个月。2026年3月1日起申请，截止日期为2026年10月31日（北京时间）。要求HSK三级至少180分，并提供HSKK成绩；成绩报告有效期为两年。申请者须为非中国籍，通常以2026年9月1日计18—35周岁，在职中文教师可放宽至45周岁，身心健康、遵纪守法且有志于中文教育工作；原则上不录取三年内享受过同类奖学金者。须在chinese.cn奖学金板块和lxs.muc.edu.cn学校系统同时申请，中央民族大学应为第一志愿；学校可能要求面试，请持续关注系统和邮箱。奖学金包括学费、免费校内宿舍、每月2500元生活费及综合医疗保险，一学期保险标准为400元/人。申请并经学校批准的校外住宿补助为每月700元。以上为奖学金资助，不代表公布了自费学费或申请费。所有申请者提交护照信息页、HSK及HSKK报告和推荐机构负责人签发的推荐信；在职中文教师另提供在职证明和推荐信。官网将学历证明、成绩单、体检及无犯罪记录列在学历生材料标题下，非学历研修生是否需提交这些材料应向学校确认。按录取通知书报到；无法注册者须至少提前15日书面说明。联系schlr@muc.edu.cn、+86 10 68933263；北京市海淀区中关村南大街27号（100081），8号学生公寓二层202学生事务办公室。该简章未明确教学语言、课表或自费收费。"
      ]
    }
  },
  {
    "s": "moe-4111010012-bachelor-40719f36298a2fa96d0a",
    "u": "moe-4111010012",
    "ne": "Fashion Design",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4111010015-bachelor-a6b3a3d2d752b27bb958",
    "u": "moe-4111010015",
    "ne": "Mechanical Engineering",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4111010020-bachelor-628af2865abeb4434f77",
    "u": "moe-4111010020",
    "ne": "园艺",
    "nz": "园艺",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4111010025-bachelor-ea9e4faacca63b7c4b3e",
    "u": "moe-4111010025",
    "ne": "Clinical Medicine",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4111010029-language-738e4daa6eb4e7d0b6b9",
    "u": "moe-4111010029",
    "ne": "Chinese language",
    "nz": "汉语",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4111010049-master-c3b8666ede089041fa91",
    "u": "moe-4111010049",
    "ne": "Chinese Opera Performance Studies (Research Program)",
    "nz": "戏曲表演研究",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4111010051-bachelor-9ed3764e35dab487f029",
    "u": "moe-4111010051",
    "ne": "Dance Performance",
    "nz": "舞蹈表演",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4111011417-bachelor-af427ecdfdaf20bcb7ff",
    "u": "moe-4111011417",
    "ne": "Tourism Management",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4131010262-bachelor-089e9d61da4f7cb7c684",
    "u": "moe-4131010262",
    "ne": "Nursing",
    "nz": "护理学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4131010262-bachelor-08daf24f3608f69841a7fd32",
    "u": "moe-4131010262",
    "ne": "数据科学与大数据技术专业",
    "nz": "数据科学与大数据技术专业",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-16"
  },
  {
    "s": "moe-4131010262-bachelor-927ad314f9f6afab27115d12",
    "u": "moe-4131010262",
    "ne": "公共事业管理专业",
    "nz": "公共事业管理专业",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-16"
  },
  {
    "s": "moe-4131010856-bachelor-69719a006cffb4723324",
    "u": "moe-4131010856",
    "ne": "Artificial Intelligence",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "m": 48,
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4131011458-master-7ce71833b17253fe49eb",
    "u": "moe-4131011458",
    "ne": "国际中文教育",
    "nz": "国际中文教育",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4131012044-bachelor-a868920158666b81ea87",
    "u": "moe-4131012044",
    "ne": "International Business",
    "nz": "国际商务",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "m": 30,
    "a": true,
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4131012050-bachelor-73b5d59987f40eee2ab2",
    "u": "moe-4131012050",
    "ne": "工商管理",
    "nz": "工商管理",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4131012799-bachelor-4df8cf4e6b92a6150b87",
    "u": "moe-4131012799",
    "ne": "视觉传达设计",
    "nz": "视觉传达设计",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4131016404-bachelor-f0064a8371bc26a24e26",
    "u": "moe-4131016404",
    "ne": "Computer Science",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4132010331-bachelor-e174d3d81d8913d711c1",
    "u": "moe-4132010331",
    "ne": "Painting",
    "nz": "绘画",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4132010332-doctorate-5b40a3846024fc6e21d7",
    "u": "moe-4132010332",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "m": 48,
    "a": true,
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4132011276-bachelor-f922c400c73e27090c55",
    "u": "moe-4132011276",
    "ne": "Mechanical Engineering",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4132013573-bachelor-d269af4257e792d68ac3",
    "u": "moe-4132013573",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4133010876-language-ed92040d9370c23bbd6d",
    "u": "moe-4133010876",
    "ne": "Chinese Language Program",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4133011842-bachelor-65390e8d89b8545deece",
    "u": "moe-4133011842",
    "ne": "Chinese Language and Literature",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4133013021-bachelor-08eb0062791aaa09f0ee",
    "u": "moe-4133013021",
    "ne": "Architecture",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "m": 60,
    "a": true,
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "moe-4133013022-bachelor-acc459cb60e96b475378",
    "u": "moe-4133013022",
    "ne": "国际经济与贸易",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "nanchang-university-chinese-language-bachelor",
    "u": "nanchang-university",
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
    "s": "nanchang-university-language-65d6122b8e1b251f40aae64e",
    "u": "nanchang-university",
    "ne": "Program on Chinese Language and Culture for Foreign Youth at Nanchang University",
    "nz": "Program on Chinese Language and Culture for Foreign Youth at Nanchang University",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "nanjing-agricultural-university-agronomy-bachelor",
    "u": "nanjing-agricultural-university",
    "ne": "Agronomy",
    "nz": "农学",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "nanjing-agricultural-university-plant-protection-bachelor",
    "u": "nanjing-agricultural-university",
    "ne": "Plant Protection",
    "nz": "植物保护",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "nanjing-audit-university-master-of-auditing",
    "u": "nanjing-audit-university",
    "ne": "Master of Auditing",
    "nz": "审计硕士",
    "d": "master",
    "c": "business",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-28"
  },
  {
    "s": "nanjing-forestry-applied-economics-master-chinese",
    "u": "nanjing-forestry-university",
    "ne": "Applied Economics",
    "nz": "应用经济学",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "fac": [
      "College of Economics and Management",
      "经济管理学院"
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2027-03-01",
      "cl": "2027-05-31",
      "tu": [
        27000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Confirmed scope: the Chinese-taught route in the 2027 general master guide, not a scholarship application deadline. Complete both online submission and application-fee payment by the stated deadline. Duration remains 3–4 years. September 2027 is stated, with the exact registration date in the admission notice. The Chinese guide says generally no older than 35; the English guide says generally under 35. Age-35 eligibility remains unresolved and is not encoded as a hard matching threshold. The Chinese guide specifies a bachelor’s degree while the English guide also mentions equivalent qualifications; applicants without an exact bachelor’s degree must confirm their eligibility. The Chinese guide’s Chinese-parent identity paragraph mentions undergraduate/college study; no separate master’s eligibility rule is inferred from that phrase. Its material-list conditions are retained. The English guide specifies professors for its two recommendations and a study plan above 2,000 words; the Chinese guide says two letters and “2000字以上”. These source wording differences are not silently unified. HSK 5 is a graduation condition, not the admission minimum. The official landing page returned HTTP 200 without redirect; no login or application was attempted.",
        "已确认范围：2027一般硕士简章的中文授课轨道，不作为奖学金申请截止期。须在所列截止期前完成网申材料提交及申请费缴纳。学制保持3–4年；明确2027年9月入学，具体报到日以录取通知书为准。年龄中文写原则上“不超过35周岁”，英文写一般“under35”，35岁边界尚未统一，不编码为硬性匹配门槛。中文明确本科学士学位，英文另提同等学历；无确切学士学位者须向学校确认。中文关于中国籍父母的身份段落出现“本专科阶段”表述，不将其推断成独立硕士资格规则，但保留材料清单所列身份条件文件。英文两封推荐信注明教授出具，学习计划写above2000words；中文写两封和“2000字以上”，不静默合并措辞差异。HSK五级为毕业条件，不当作入学最低门槛。官方入口普通GET返回200且无跳转，未登录或提交申请。"
      ]
    }
  },
  {
    "s": "nanjing-forestry-chemistry-master-chinese",
    "u": "nanjing-forestry-university",
    "ne": "Chemistry",
    "nz": "化学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "fac": [
      "College of Science",
      "理学院"
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2027-03-01",
      "cl": "2027-05-31",
      "tu": [
        27000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Confirmed scope: the Chinese-taught route in the 2027 general master guide, not a scholarship application deadline. Complete both online submission and application-fee payment by the stated deadline. Duration remains 3–4 years. September 2027 is stated, with the exact registration date in the admission notice. The Chinese guide says generally no older than 35; the English guide says generally under 35. Age-35 eligibility remains unresolved and is not encoded as a hard matching threshold. The Chinese guide specifies a bachelor’s degree while the English guide also mentions equivalent qualifications; applicants without an exact bachelor’s degree must confirm their eligibility. The Chinese guide’s Chinese-parent identity paragraph mentions undergraduate/college study; no separate master’s eligibility rule is inferred from that phrase. Its material-list conditions are retained. The English guide specifies professors for its two recommendations and a study plan above 2,000 words; the Chinese guide says two letters and “2000字以上”. These source wording differences are not silently unified. HSK 5 is a graduation condition, not the admission minimum. The official landing page returned HTTP 200 without redirect; no login or application was attempted.",
        "已确认范围：2027一般硕士简章的中文授课轨道，不作为奖学金申请截止期。须在所列截止期前完成网申材料提交及申请费缴纳。学制保持3–4年；明确2027年9月入学，具体报到日以录取通知书为准。年龄中文写原则上“不超过35周岁”，英文写一般“under35”，35岁边界尚未统一，不编码为硬性匹配门槛。中文明确本科学士学位，英文另提同等学历；无确切学士学位者须向学校确认。中文关于中国籍父母的身份段落出现“本专科阶段”表述，不将其推断成独立硕士资格规则，但保留材料清单所列身份条件文件。英文两封推荐信注明教授出具，学习计划写above2000words；中文写两封和“2000字以上”，不静默合并措辞差异。HSK五级为毕业条件，不当作入学最低门槛。官方入口普通GET返回200且无跳转，未登录或提交申请。"
      ]
    }
  },
  {
    "s": "nanjing-forestry-computer-science-and-technology-master-chinese",
    "u": "nanjing-forestry-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "mx": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "fac": [
      "College of Information Science andTechnology，College of Artificial Intelligence",
      "信息科学技术学院、人工智能学院"
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2027-03-01",
      "cl": "2027-05-31",
      "tu": [
        27000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Confirmed scope: the Chinese-taught route in the 2027 general master guide, not a scholarship application deadline. Complete both online submission and application-fee payment by the stated deadline. Duration remains 3–4 years. September 2027 is stated, with the exact registration date in the admission notice. The Chinese guide says generally no older than 35; the English guide says generally under 35. Age-35 eligibility remains unresolved and is not encoded as a hard matching threshold. The Chinese guide specifies a bachelor’s degree while the English guide also mentions equivalent qualifications; applicants without an exact bachelor’s degree must confirm their eligibility. The Chinese guide’s Chinese-parent identity paragraph mentions undergraduate/college study; no separate master’s eligibility rule is inferred from that phrase. Its material-list conditions are retained. The English guide specifies professors for its two recommendations and a study plan above 2,000 words; the Chinese guide says two letters and “2000字以上”. These source wording differences are not silently unified. HSK 5 is a graduation condition, not the admission minimum. The official landing page returned HTTP 200 without redirect; no login or application was attempted.",
        "已确认范围：2027一般硕士简章的中文授课轨道，不作为奖学金申请截止期。须在所列截止期前完成网申材料提交及申请费缴纳。学制保持3–4年；明确2027年9月入学，具体报到日以录取通知书为准。年龄中文写原则上“不超过35周岁”，英文写一般“under35”，35岁边界尚未统一，不编码为硬性匹配门槛。中文明确本科学士学位，英文另提同等学历；无确切学士学位者须向学校确认。中文关于中国籍父母的身份段落出现“本专科阶段”表述，不将其推断成独立硕士资格规则，但保留材料清单所列身份条件文件。英文两封推荐信注明教授出具，学习计划写above2000words；中文写两封和“2000字以上”，不静默合并措辞差异。HSK五级为毕业条件，不当作入学最低门槛。官方入口普通GET返回200且无跳转，未登录或提交申请。"
      ]
    }
  },
  {
    "s": "nanjing-forestry-materials-science-and-engineering-master-chinese",
    "u": "nanjing-forestry-university",
    "ne": "Materials Science and Engineering",
    "nz": "材料科学与工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "mx": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "fac": [
      "College of Materials Science and Engineering",
      "材料科学与工程学院"
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2027-03-01",
      "cl": "2027-05-31",
      "tu": [
        27000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Confirmed scope: the Chinese-taught route in the 2027 general master guide, not a scholarship application deadline. Complete both online submission and application-fee payment by the stated deadline. Duration remains 3–4 years. September 2027 is stated, with the exact registration date in the admission notice. The Chinese guide says generally no older than 35; the English guide says generally under 35. Age-35 eligibility remains unresolved and is not encoded as a hard matching threshold. The Chinese guide specifies a bachelor’s degree while the English guide also mentions equivalent qualifications; applicants without an exact bachelor’s degree must confirm their eligibility. The Chinese guide’s Chinese-parent identity paragraph mentions undergraduate/college study; no separate master’s eligibility rule is inferred from that phrase. Its material-list conditions are retained. The English guide specifies professors for its two recommendations and a study plan above 2,000 words; the Chinese guide says two letters and “2000字以上”. These source wording differences are not silently unified. HSK 5 is a graduation condition, not the admission minimum. The official landing page returned HTTP 200 without redirect; no login or application was attempted.",
        "已确认范围：2027一般硕士简章的中文授课轨道，不作为奖学金申请截止期。须在所列截止期前完成网申材料提交及申请费缴纳。学制保持3–4年；明确2027年9月入学，具体报到日以录取通知书为准。年龄中文写原则上“不超过35周岁”，英文写一般“under35”，35岁边界尚未统一，不编码为硬性匹配门槛。中文明确本科学士学位，英文另提同等学历；无确切学士学位者须向学校确认。中文关于中国籍父母的身份段落出现“本专科阶段”表述，不将其推断成独立硕士资格规则，但保留材料清单所列身份条件文件。英文两封推荐信注明教授出具，学习计划写above2000words；中文写两封和“2000字以上”，不静默合并措辞差异。HSK五级为毕业条件，不当作入学最低门槛。官方入口普通GET返回200且无跳转，未登录或提交申请。"
      ]
    }
  },
  {
    "s": "nanjing-forestry-mechanical-engineering-master-chinese",
    "u": "nanjing-forestry-university",
    "ne": "Mechanical Engineering",
    "nz": "机械工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "mx": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "fac": [
      "College of Mechanical and Electronic Engineering",
      "机械电子工程学院"
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2027-03-01",
      "cl": "2027-05-31",
      "tu": [
        27000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Confirmed scope: the Chinese-taught route in the 2027 general master guide, not a scholarship application deadline. Complete both online submission and application-fee payment by the stated deadline. Duration remains 3–4 years. September 2027 is stated, with the exact registration date in the admission notice. The Chinese guide says generally no older than 35; the English guide says generally under 35. Age-35 eligibility remains unresolved and is not encoded as a hard matching threshold. The Chinese guide specifies a bachelor’s degree while the English guide also mentions equivalent qualifications; applicants without an exact bachelor’s degree must confirm their eligibility. The Chinese guide’s Chinese-parent identity paragraph mentions undergraduate/college study; no separate master’s eligibility rule is inferred from that phrase. Its material-list conditions are retained. The English guide specifies professors for its two recommendations and a study plan above 2,000 words; the Chinese guide says two letters and “2000字以上”. These source wording differences are not silently unified. HSK 5 is a graduation condition, not the admission minimum. The official landing page returned HTTP 200 without redirect; no login or application was attempted.",
        "已确认范围：2027一般硕士简章的中文授课轨道，不作为奖学金申请截止期。须在所列截止期前完成网申材料提交及申请费缴纳。学制保持3–4年；明确2027年9月入学，具体报到日以录取通知书为准。年龄中文写原则上“不超过35周岁”，英文写一般“under35”，35岁边界尚未统一，不编码为硬性匹配门槛。中文明确本科学士学位，英文另提同等学历；无确切学士学位者须向学校确认。中文关于中国籍父母的身份段落出现“本专科阶段”表述，不将其推断成独立硕士资格规则，但保留材料清单所列身份条件文件。英文两封推荐信注明教授出具，学习计划写above2000words；中文写两封和“2000字以上”，不静默合并措辞差异。HSK五级为毕业条件，不当作入学最低门槛。官方入口普通GET返回200且无跳转，未登录或提交申请。"
      ]
    }
  },
  {
    "s": "nanjing-forestry-university-forestry-bachelor",
    "u": "nanjing-forestry-university",
    "ne": "Forestry",
    "nz": "林学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-27",
      "fee": 400
    }
  },
  {
    "s": "nanjing-forestry-university-landscape-architecture-bachelor",
    "u": "nanjing-forestry-university",
    "ne": "Landscape Architecture",
    "nz": "风景园林",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-27",
      "fee": 400
    }
  },
  {
    "s": "nanjing-medical-university-bachelor-dadea218a8094e1038b5330a",
    "u": "nanjing-medical-university",
    "ne": "Bachelor Program in Clinical Medicine",
    "nz": "临床医学(中文授课)专业",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "m": 60,
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "nanjing-university-advertising-bachelor",
    "u": "nanjing-university",
    "ne": "Advertising",
    "nz": "广告学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Journalism and Communication",
      "新闻传播学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-applied-chemistry-bachelor",
    "u": "nanjing-university",
    "ne": "Applied Chemistry",
    "nz": "应用化学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Chemistry and Chemical Engineering",
      "化学化工学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-applied-psychology-bachelor",
    "u": "nanjing-university",
    "ne": "Applied Psychology",
    "nz": "应用心理学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "draft",
    "va": "2026-10-13",
    "fac": [
      "School of Social and Behavioral Sciences",
      "社会学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-archaeology-bachelor",
    "u": "nanjing-university",
    "ne": "Archaeology",
    "nz": "考古学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of History",
      "历史学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-architecture-bachelor",
    "u": "nanjing-university",
    "ne": "Architecture",
    "nz": "建筑学",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Architecture and Urban Planning",
      "建筑与城市规划学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-biological-science-bachelor",
    "u": "nanjing-university",
    "ne": "Biological Science",
    "nz": "生物科学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Life Sciences",
      "生命科学学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_20: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
