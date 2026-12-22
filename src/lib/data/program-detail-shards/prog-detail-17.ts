import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 17 (60 programmes): uncovered flagship official programmes
 * at featured universities whose slug starts with s-z (Sichuan, Shenzhen, Sun Yat-sen,
 * Tianjin, Zhejiang). Derived strictly from content/data/programs.json, universities.json,
 * cities.json, and admission-cycles.json without fabricating courses, deadlines, or fees.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: string; m?: number; a?: boolean; v: string; ps: string; va: string; fac?: [string, string]; lr?: [string, string][]; cy?: Cycle }
const UNIS: Record<string, { en: string; zh: string; ce: string; cz: string }> = {
  "tianjin-university": {
    "en": "Tianjin University",
    "zh": "天津大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "sichuan-university": {
    "en": "Sichuan University",
    "zh": "四川大学",
    "ce": "Chengdu",
    "cz": "成都"
  },
  "sun-yat-sen-university": {
    "en": "Sun Yat-sen University",
    "zh": "中山大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "shenzhen-university": {
    "en": "Shenzhen University",
    "zh": "深圳大学",
    "ce": "Shenzhen",
    "cz": "深圳"
  },
  "zhejiang-university": {
    "en": "Zhejiang University",
    "zh": "浙江大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  }
}
const DEGREE: Record<Degree, { tag: LocalizedText; qual: LocalizedText; prior: LocalizedText | null }> = {
  bachelor: { tag: t('bachelor degree', '本科'), qual: t('Bachelor degree programme (undergraduate). The exact degree title awarded is not stated in the verified record.', '本科层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Bachelor entry under Chinese national rules generally requires completed senior secondary education or an equivalent qualification; confirm the university notice for exact standards.', '按中国国家规定，本科入学一般须完成高中阶段教育或具同等学历；具体标准以学校招生简章为准。') },
  master: { tag: t('master degree', '硕士'), qual: t('Master degree programme (postgraduate). The exact degree title awarded is not stated in the verified record.', '硕士层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Master entry generally requires a bachelor degree or an equivalent qualification; confirm the university notice for exact standards.', '硕士入学一般须具有学士学位或同等学历；具体标准以学校招生简章为准。') },
  doctorate: { tag: t('doctoral', '博士'), qual: t('Doctoral degree programme. The exact degree title awarded is not stated in the verified record.', '博士层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Doctoral entry generally requires a master degree or an equivalent qualification; confirm the university notice for exact standards.', '博士入学一般须具有硕士学位或同等学历；具体标准以学校招生简章为准。') },
  language: { tag: t('non-degree language', '非学历语言'), qual: t('Non-degree language study; no degree is awarded according to the catalogue category.', '非学历语言学习项目；按目录类别不授予学位。'), prior: null },
  foundation: { tag: t('non-degree foundation', '非学历预科'), qual: t('Non-degree foundation / pre-university study; no degree is awarded according to the catalogue category.', '非学历预科/基础阶段项目；按目录类别不授予学位。'), prior: null },
  other: { tag: t('non-degree', '非学历'), qual: t('Non-degree study; the verified record does not state a qualification awarded.', '非学历项目；已核实记录未载明授予何种证书。'), prior: null },
}
const DISC: Record<string, LocalizedText> = { engineering: t('engineering', '工学'), business: t('business and economics', '商科与经济管理'), medicine: t('medicine and health', '医学与健康'), 'chinese-education': t('Chinese language and education', '汉语与教育'), humanities: t('humanities', '人文学科'), 'law-ir': t('law and international relations', '法学与国际关系'), science: t('natural science', '理学'), 'art-design': t('art and design', '艺术与设计'), other: t('general / interdisciplinary studies', '综合/跨学科') }
const VERIFY: Record<string, LocalizedText> = { complete: t('The programme record is fully verified against the official source; course-level syllabi are still not reproduced.', '本项目记录已对照官方来源完整核实；但仍未逐门列出课程大纲。'), facts: t('Core facts on record (teaching language, duration where shown, official links) were checked against official sources; module-level course content was not.', '记录中的核心事实（授课语言、已列明的学制、官方链接）已对照官方来源核对；具体课程内容未核对。'), identity: t('Only the programme identity (name, university, and official link) is verified so far; treat other details as unconfirmed until you check the official page.', '目前仅核实了项目身份信息（名称、院校和官方链接）；其他信息请以官方页面为准，视为尚未确认。'), none: t('Verification scope is not recorded; check the official page for every detail.', '未记录核实范围；所有细节请以官方页面为准。') }
const LR_ZH: Record<string, string> = {
  'other::HSK Level 3 or above, or a certificate of at least one year of Chinese learning, for the one-year foundation route.': '一年制预科方向须达到HSK三级及以上，或提供至少一年汉语学习证明。',
  'HSK::Level 5, score 180': 'HSK五级180分及以上',
  'other::No HSK certificate required for this major under the 2026 international bachelor guide': '按2026年国际本科招生简章，本专业申请无需提供HSK证书',
  'other::Foreign passport holder, age 18–60, in good health and good conduct': '持外国护照，年龄18—60周岁，身心健康、品行良好',
  'HSK::Level 4, score 180': 'HSK四级180分及以上',
  'HSK::Level 3, score 180': 'HSK三级180分及以上',
  'other::HSKK score report required': '须提供HSKK成绩报告',
  'HSK::Level 3, 180 for International Chinese Language Education and Chinese Language and Literature; score required for Taiji': '国际中文教育及汉语言文学方向须达到HSK三级180分；太极文化方向须提供HSK成绩',
  'other::HSKK required for two language directions; preferred for Taiji Culture': '两个语言方向须提供HSKK成绩；太极文化方向优先提供',
}
const LR_EN: Record<string, string> = {
  'other::①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；': 'Chinese-taught doctoral majors require HSK Level 5 (180 or above); native Chinese speakers or applicants whose master programme was taught in Chinese may be exempted upon university review.',
}
const NOTE_EN_ZH_MAP: Record<string, string> = {
  '申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；': 'Application period: 30 September 2026 to 31 May 2027 (CSC Type B applicants should wait for the 2027 scholarship guide before applying). Application fee: CNY 500 payable after admission (waived for CSC recipients); tuition figures are for reference pending the official admission notice. Autumn registration is usually late August or early September with original degree certificate and verification required; medical insurance is CNY 800 per academic year.',
}
const INTAKE: Record<string, LocalizedText> = { autumn: t('autumn', '秋季'), spring: t('spring', '春季'), other: t('other-intake', '其他批次') }
const PERIOD: Record<string, LocalizedText> = { program: t('for the whole programme', '全项目合计'), semester: t('per semester', '每学期'), 'academic-year': t('per academic year', '每学年'), month: t('per month', '每月'), other: t('(billing period not stated)', '（计费周期未载明）') }
const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const durTxt = (m: number): LocalizedText => m % 12 === 0 ? t(m + '-month (' + m / 12 + '-year)', m + '个月（' + m / 12 + '年）') : t(m + '-month', m + '个月')
function cycleText(c?: Cycle): LocalizedText {
  if (!c) return t('No admission-cycle row exists for this programme in the verified record yet, so no application window, tuition, or application fee is shown here.', '已核实记录中尚无本项目的招生批次数据，因此本页不显示申请时间、学费或申请费。')
  const it = INTAKE[c.it] ?? INTAKE.other
  let en = c.ds === 'published' ? (c.op && c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official window from ' + c.op + ' to ' + c.cl + '.' : c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official application deadline of ' + c.cl + '.' : 'The ' + c.ay + ' ' + it.en + ' cycle records a published official intake.') : c.ds === 'previous-cycle-reference' ? 'Only a previous-cycle (' + c.ay + ') reference is on record; treat it as historical rather than dates for the next intake.' : c.ds === 'rolling' ? 'The ' + c.ay + ' ' + it.en + ' cycle is recorded as rolling admission.' : 'The ' + c.ay + ' ' + it.en + ' cycle in the record has no published application dates yet.'
  let zh = c.ds === 'published' ? (c.op && c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录了官方申请窗口：' + c.op + '至' + c.cl + '。' : c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录的官方申请截止日期为' + c.cl + '。' : '本页' + c.ay + '学年' + it.zh + '批次为已公布官方招生批次。') : c.ds === 'previous-cycle-reference' ? '记录中仅有往届（' + c.ay + '学年）参考信息，应视为历史资料，而非下一届的申请日期。' : c.ds === 'rolling' ? c.ay + '学年' + it.zh + '批次记录为滚动录取。' : '记录中' + c.ay + '学年' + it.zh + '批次尚未公布申请日期。'
  en += c.st === 'verified' ? ' Cycle verified on ' + c.va + '.' : c.st === 'stale' ? ' Cycle last checked on ' + c.va + ' (flagged for re-verification).' : ' Cycle row is a draft placeholder.'
  zh += c.st === 'verified' ? '该批次数据核实于' + c.va + '。' : c.st === 'stale' ? '该批次数据最后核对于' + c.va + '（已标记待复核）。' : '该批次数据为草稿占位。'
  if (c.tu) { const [n, per, ts] = c.tu; const p = PERIOD[per] ?? PERIOD.other; en += ' Tuition on record: CNY ' + fmt(n) + ' ' + p.en + ' (' + (ts === 'confirmed' ? 'confirmed' : 'reference figure') + ').'; zh += '记录学费：' + p.zh + fmt(n) + '元（' + (ts === 'confirmed' ? '已确认' : '参考标准') + '）。' }
  if (c.fee != null) { en += ' Application fee on record: CNY ' + fmt(c.fee) + '.'; zh += '记录申请费：' + fmt(c.fee) + '元。' }
  return t(en, zh)
}
function build(f: Fact): ProgramDetails {
  const u = UNIS[f.u]; const deg = DEGREE[f.d]; const disc = DISC[f.c] ?? DISC.other; const both = f.l === 'EC'; const isEn = f.l === 'E'
  const lang = both ? t('English and Chinese', '英文和中文') : isEn ? t('English', '英文') : t('Chinese', '中文')
  const dur = f.m != null ? durTxt(f.m) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = f.ne + ' is a ' + (dur ? dur.en + ' ' : '') + deg.tag.en + ' programme at ' + locEn + '. Catalogue teaching language: ' + lang.en + '; discipline: ' + disc.en + '. ' + (dur ? '' : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (dur ? dur.zh : '') + deg.tag.zh + '项目。目录标注授课语言为' + lang.zh + '，学科归类为' + disc.zh + '。' + (dur ? '' : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lrEn = f.lr?.length ? ' Recorded benchmarks: ' + f.lr.map(([k, v]) => (LR_EN[k + '::' + v] ?? (k === 'other' ? v : k + ': ' + v)).replace(/\.$/, '')).join('; ') + '.' : ' No language-proficiency test threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = f.lr?.length ? '记录语言要求：' + f.lr.map(([k, v]) => (LR_ZH[k + '::' + v] ?? (k === 'other' ? v : k + '：' + v)).replace(/[。；]+$/, '')).join('；') + '。' : '记录中未载明语言水平考试分数线；认可考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme.', '请通过本项目记录的官方申请链接提交申请。') : t('No dedicated application link is recorded; use the university official international admissions page.', '本项目未记录专属申请链接，请使用学校官方国际招生页面。'), t('The verified record does not list required documents; confirm the full checklist on the official programme page.', '已核实记录未列明所需申请材料；完整材料清单请以官方专业页面为准。')]
  if (f.cy?.note) { const [ne, nz] = f.cy.note; const nEn = ne || NOTE_EN_ZH_MAP[nz] || nz; const nZh = nz || ne; if (nEn || nZh) mats.push(t('Note from the admission-cycle record: ' + nEn, '招生批次记录说明：' + nZh)) }
  const fac = f.fac ? t(f.fac[0] + ', ' + u.en, u.zh + f.fac[1]) : t(u.en + ' (specific school or department not named in the verified record)', u.zh + '（已核实记录未注明具体学院或系所）')
  return {
    faculty: fac, overview: t(ovEn, ovZh), qualification: deg.qual, studyMode: 'full-time',
    languagePolicy: t('Catalogue teaching language: ' + lang.en + '.' + lrEn, '目录标注授课语言：' + lang.zh + '。' + lrZh),
    curriculumHighlights: [t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'), dur ? t('Standard duration on record: ' + dur.en + '.', '记录的标准学制：' + dur.zh + '。') : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'), VERIFY[f.v] ?? VERIFY.none, t('The verified catalogue sources do not list individual courses or modules; confirm the syllabus on the official programme page.', '已核实目录资料未逐门列出课程或模块；课程大纲请以官方专业页面为准。')],
    eligibility: [...(deg.prior ? [deg.prior] : []), t('Nationality, age, health, financial, and prior-qualification rules are set by the university official notice and are not reproduced in full here.', '国籍、年龄、健康、经济能力及前置学历等具体规则以学校官方简章为准。'), ...(f.d === 'master' || f.d === 'doctorate' ? [t('Postgraduate applications commonly require a study/research plan and recommendation letters; confirm exact requirements on the official page.', '硕博研究生申请通常需提交学习/研究计划及推荐信，具体要求请以官方页面为准。')] : [])],
    applicationMaterials: mats,
  }
}
const FACTS: Fact[] = [
  {
    "s": "gap-breadth-tju-foundation-one-year-foundation",
    "u": "tianjin-university",
    "ne": "International Foundation Program (One Academic Year)",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-09-29",
    "nz": "国际本科预科项目（一学年）",
    "m": 12,
    "a": true,
    "lr": [
      [
        "other",
        "HSK Level 3 or above, or a certificate of at least one year of Chinese learning, for the one-year foundation route."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-09-29",
      "op": "2027-03-15",
      "cl": "2027-07-15",
      "tu": [
        28900,
        "program",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "One-year foundation route (Program 2), entering September 2027. Application and tuition fees are paid after admission. Medical insurance is CNY 400 per semester; accommodation is CNY 15–60 per bed per day. The separate spring one-semester route has different dates, tuition and language requirements.",
        "一学年预科路线（项目2），2027年9月入学。申请费与学费在录取后缴纳。医疗保险每学期400元，住宿每床每天15—60元。春季一学期路线的日期、学费和语言要求不同。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-tju-chinese-cross-border-ecommerce-bachelor-bachelor",
    "u": "tianjin-university",
    "ne": "Chinese Language + Cross-border E-commerce (Bachelor)",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "nz": "中文＋跨境电商本科",
    "m": 48,
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "op": "2026-03-01",
      "cl": "2026-05-15",
      "note": [
        "The official source explicitly offers Chinese Language + Cross-border E-commerce (Bachelor) to international applicants. The 2026 application deadline of 2026-05-15 is closed; no later cycle is inferred.",
        "官方来源明确面向国际申请人开设中文＋跨境电商本科。2026年截止日为2026-05-15，当前已结束；不推定下一周期。"
      ]
    }
  },
  {
    "s": "gap-chinese-degree-tju-international-chinese-education-master-master",
    "u": "tianjin-university",
    "ne": "International Chinese Language Education (Master)",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "nz": "国际中文教育硕士",
    "m": 24,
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
    "s": "gap-clw-sw-scu-chinese-language-bachelor-bachelor",
    "u": "sichuan-university",
    "ne": "Chinese Language",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "nz": "汉语言",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-02",
      "op": "2026-01-01",
      "cl": "2026-05-30",
      "note": [
        "Sichuan University International Undergraduate Requirements confirms Chinese Language as an international-student offering. Only explicitly published facts are structured; unavailable fields are not inferred.",
        "Sichuan University International Undergraduate Requirements确认“汉语言”面向国际学生。仅录入官网明确公布的事实，未公开字段不作推断。"
      ]
    }
  },
  {
    "s": "gap-clw-sw-sysu-chinese-literature-bachelor-bachelor",
    "u": "sun-yat-sen-university",
    "ne": "Chinese Language and Literature",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "nz": "汉语言文学",
    "m": 48,
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-clw-sw-sysu-icl-master-master",
    "u": "sun-yat-sen-university",
    "ne": "Master of International Chinese Language Education",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-02",
    "nz": "国际中文教育硕士",
    "m": 36,
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-02",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-clw-sw-szu-icl-master-master",
    "u": "shenzhen-university",
    "ne": "Master of International Chinese Language Education",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "nz": "国际中文教育硕士",
    "m": 24,
    "a": true,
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
      "op": "2026-01-01",
      "cl": "2026-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 400,
      "note": [
        "The official 2026 application round is closed. Tuition and the application fee are retained only as 2026–2027 historical facts; no 2027 degree dates or fees are inferred.",
        "2026年官方申请轮次已截止。学费和申请费仅作为2026—2027学年历史事实保留，不推定2027年学历项目日期或费用。"
      ]
    }
  },
  {
    "s": "gap-confirmed-zju-chinese-language-language",
    "u": "zhejiang-university",
    "ne": "Chinese Language Program",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-02",
    "nz": "汉语进修项目"
  },
  {
    "s": "gap-prog-szu-chinese-language-literature-bachelor-2026-bachelor",
    "u": "shenzhen-university",
    "ne": "Chinese Language and Literature",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "nz": "汉语言文学",
    "m": 48,
    "a": true,
    "lr": [
      [
        "other",
        "No HSK certificate required for this major under the 2026 international bachelor guide"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "op": "2026-01-01",
      "cl": "2026-05-31",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ],
      "fee": 400,
      "note": [
        "The official 2026 application round is closed. Tuition and the application fee are retained only as 2026–2027 historical facts; no 2027 degree dates or fees are inferred.",
        "2026年官方申请轮次已截止。学费和申请费仅作为2026—2027学年历史事实保留，不推定2027年学历项目日期或费用。"
      ]
    }
  },
  {
    "s": "gap-prog-szu-tcsol-bachelor-2026-bachelor",
    "u": "shenzhen-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "nz": "汉语国际教育",
    "m": 48,
    "a": true,
    "lr": [
      [
        "other",
        "No HSK certificate required for this major under the 2026 international bachelor guide"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "op": "2026-01-01",
      "cl": "2026-05-31",
      "tu": [
        26000,
        "academic-year",
        "reference"
      ],
      "fee": 400,
      "note": [
        "The official 2026 application round is closed. Tuition and the application fee are retained only as 2026–2027 historical facts; no 2027 degree dates or fees are inferred.",
        "2026年官方申请轮次已截止。学费和申请费仅作为2026—2027学年历史事实保留，不推定2027年学历项目日期或费用。"
      ]
    }
  },
  {
    "s": "shenzhen-university-bachelor-4922d98a899c9878910acfd7",
    "u": "shenzhen-university",
    "ne": "Business Administration",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "工商管理"
  },
  {
    "s": "shenzhen-university-bachelor-4eb986b8ca31bac6007c2167",
    "u": "shenzhen-university",
    "ne": "The Internet and New Media",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "网络与新媒体"
  },
  {
    "s": "shenzhen-university-bachelor-808f56b8b9383579ab3bf6fd",
    "u": "shenzhen-university",
    "ne": "Electronic Information Engineering",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "电子信息工程"
  },
  {
    "s": "shenzhen-university-bachelor-af1190d7a0fcf65cac976a05",
    "u": "shenzhen-university",
    "ne": "Law",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "法学"
  },
  {
    "s": "shenzhen-university-bachelor-d322d23114030a223aa762e8",
    "u": "shenzhen-university",
    "ne": "MicroelectronicScience and Engineering",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "微电子科学与工程"
  },
  {
    "s": "shenzhen-university-bachelor-ed55de19ebc7ec8cfbfa4c94",
    "u": "shenzhen-university",
    "ne": "Communications Engineering",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "通信工程"
  },
  {
    "s": "shenzhen-university-chinese-language-program-language",
    "u": "shenzhen-university",
    "ne": "Chinese Language Program",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "nz": "汉语进修项目",
    "m": 5,
    "a": true,
    "lr": [
      [
        "other",
        "Foreign passport holder, age 18–60, in good health and good conduct"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "op": "2026-05-15",
      "cl": "2026-06-30",
      "tu": [
        11000,
        "semester",
        "reference"
      ],
      "fee": 400,
      "note": [
        "The 18-week autumn 2026 course and its supplementary application window are closed. CNY 11,000 per semester and the CNY 400 fee are historical facts only.",
        "2026年秋季18周课程及其补录窗口均已截止。每学期11,000元学费和400元报名费仅作为历史事实保留。"
      ]
    }
  },
  {
    "s": "shenzhen-university-computer-science-bachelor",
    "u": "shenzhen-university",
    "ne": "Computer Science and Technology",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "nz": "计算机科学与技术",
    "m": 48,
    "a": true,
    "lr": [
      [
        "HSK",
        "Level 4, score 180"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-08-25",
      "op": "2026-01-01",
      "cl": "2026-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 400,
      "note": [
        "The official 2026 application round is closed. Tuition and the application fee are retained only as 2026–2027 historical facts; no 2027 degree dates or fees are inferred.",
        "2026年官方申请轮次已截止。学费和申请费仅作为2026—2027学年历史事实保留，不推定2027年学历项目日期或费用。"
      ]
    }
  },
  {
    "s": "shenzhen-university-design-master",
    "u": "shenzhen-university",
    "ne": "Design",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "nz": "设计学",
    "m": 36,
    "a": true,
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
      "op": "2026-01-01",
      "cl": "2026-05-31",
      "tu": [
        45000,
        "academic-year",
        "reference"
      ],
      "fee": 400,
      "note": [
        "The official 2026 application round is closed. Tuition and the application fee are retained only as 2026–2027 historical facts; no 2027 degree dates or fees are inferred.",
        "2026年官方申请轮次已截止。学费和申请费仅作为2026—2027学年历史事实保留，不推定2027年学历项目日期或费用。"
      ]
    }
  },
  {
    "s": "shenzhen-university-doctorate-41bb3e8a3aca31b732d799ab",
    "u": "shenzhen-university",
    "ne": "Theoretical Economics",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "理论经济学"
  },
  {
    "s": "shenzhen-university-doctorate-7929720d94228cc31c723914",
    "u": "shenzhen-university",
    "ne": "Urban Information",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "城市空间信息工程"
  },
  {
    "s": "shenzhen-university-doctorate-7fcedc443913aad13f8e3b74",
    "u": "shenzhen-university",
    "ne": "Management Science and Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "管理科学与工程"
  },
  {
    "s": "shenzhen-university-doctorate-e47c3989295f6e12c05b1115",
    "u": "shenzhen-university",
    "ne": "Municipal Environment and Public Health",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18",
    "nz": "市政环境与公共健康"
  },
  {
    "s": "shenzhen-university-iclt-one-semester-language",
    "u": "shenzhen-university",
    "ne": "International Chinese Language Teachers Scholarship One-Semester Study",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "nz": "国际中文教师奖学金一学期研修",
    "m": 5,
    "a": true,
    "lr": [
      [
        "HSK",
        "Level 3, score 180"
      ],
      [
        "other",
        "HSKK score report required"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-09-28",
      "cl": "2026-10-31",
      "note": [
        "The official guide publishes a 31 October 2026 deadline for March 2027 entry but no opening date. The system therefore exposes a future deadline without claiming applications are open.",
        "官方简章公布2027年3月入学的截止日为2026年10月31日，但未公布开放日期，因此系统展示未来截止日而不声称申请已经开放。"
      ]
    }
  },
  {
    "s": "sichuan-university-bachelor-fb7986a2f6e43e790ac2faf1",
    "u": "sichuan-university",
    "ne": "Business Management",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "sichuan-university-chinese-language-program-language",
    "u": "sichuan-university",
    "ne": "Chinese Language Program",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "nz": "Chinese Language Program",
    "a": true
  },
  {
    "s": "sun-yat-sen-university-2026-one-academic-year-pre-university-program-fou",
    "u": "sun-yat-sen-university",
    "ne": "2026 One-Academic-Year Pre-university Program",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "nz": "中山大学2026年国际学生预科项目（一学年制）",
    "a": true,
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-26",
      "cl": "2026-07-31"
    }
  },
  {
    "s": "sun-yat-sen-university-one-semester-pre-university-program-foundation",
    "u": "sun-yat-sen-university",
    "ne": "One-Semester Pre-university Program",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "nz": "中山大学国际学生预科项目（一学期制）",
    "a": true,
    "cy": {
      "ay": "2027-2028",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-26",
      "cl": "2026-07-31"
    }
  },
  {
    "s": "sun-yat-sen-university-tourism-management-bachelor",
    "u": "sun-yat-sen-university",
    "ne": "Tourism Management",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "nz": "旅游管理",
    "a": true
  },
  {
    "s": "tianjin-university-one-semester-chinese-language-study-spring-language",
    "u": "tianjin-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "m": 5,
    "a": true,
    "lr": [
      [
        "HSK",
        "Level 3, 180 for International Chinese Language Education and Chinese Language and Literature; score required for Taiji"
      ],
      [
        "other",
        "HSKK required for two language directions; preferred for Taiji Culture"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "op": "2026-03-01",
      "cl": "2026-10-31",
      "note": [
        "Directions: International Chinese Language Education, Chinese Language and Literature, and Taiji Culture. Applications opened March 1, 2026 and must be submitted in both the central portal and the TJU system. The official guide does not state the teaching language, list-price tuition or application fee.",
        "方向：国际中文教育、汉语言文学和太极文化。申请于2026年3月1日开放，须同时在中央系统和天津大学系统提交。官方简章未公布授课语言、标价学费和申请费。"
      ]
    }
  },
  {
    "s": "tju-doctorate-108376",
    "u": "tianjin-university",
    "ne": "Higher Pedagogy",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "高等教育学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Education",
      "教育学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108377",
    "u": "tianjin-university",
    "ne": "Learning Sciences",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "学习科学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Education",
      "教育学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108378",
    "u": "tianjin-university",
    "ne": "Graduate Education",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "研究生教育学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Education",
      "教育学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108379",
    "u": "tianjin-university",
    "ne": "Vocational and Technical Education",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "职业技术教育学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Education",
      "教育学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108380",
    "u": "tianjin-university",
    "ne": "Engineering  Education",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "工程教育学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Education",
      "教育学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108429",
    "u": "tianjin-university",
    "ne": "Biomechanics",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "生物力学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Mechanical Engineering",
      "机械工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108430",
    "u": "tianjin-university",
    "ne": "Mechanical Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "工程力学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Mechanical Engineering",
      "机械工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108431",
    "u": "tianjin-university",
    "ne": "Engineering Thermo-physics",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "工程热物理",
    "m": 48,
    "a": true,
    "fac": [
      "School of Mechanical Engineering",
      "机械工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108432",
    "u": "tianjin-university",
    "ne": "Industrial Design",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "工业设计",
    "m": 48,
    "a": true,
    "fac": [
      "School of Mechanical Engineering",
      "机械工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108433",
    "u": "tianjin-university",
    "ne": "Solid Mechanics",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "固体力学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Mechanical Engineering",
      "机械工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108435",
    "u": "tianjin-university",
    "ne": "Hydrodynamics",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "流体力学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Mechanical Engineering",
      "机械工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108441",
    "u": "tianjin-university",
    "ne": "Power Machinery and Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "动力机械及工程",
    "m": 48,
    "a": true,
    "fac": [
      "School of Mechanical Engineering",
      "机械工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108443",
    "u": "tianjin-university",
    "ne": "Mechanical Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "机械工程",
    "m": 48,
    "a": true,
    "fac": [
      "School of Mechanical Engineering",
      "机械工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108458",
    "u": "tianjin-university",
    "ne": "General Mechanics",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "一般力学与力学基础",
    "m": 48,
    "a": true,
    "fac": [
      "School of Mechanical Engineering",
      "机械工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108470",
    "u": "tianjin-university",
    "ne": "Instruments Science and Technology",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "仪器科学与技术",
    "m": 48,
    "a": true,
    "fac": [
      "School of Precision Instrument and Opto-electronics Engineering",
      "精密仪器与光电子工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108472",
    "u": "tianjin-university",
    "ne": "Optics Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "光学工程",
    "m": 48,
    "a": true,
    "fac": [
      "School of Precision Instrument and Opto-electronics Engineering",
      "精密仪器与光电子工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108490",
    "u": "tianjin-university",
    "ne": "Circuit and System",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "电路与系统",
    "m": 48,
    "a": true,
    "fac": [
      "School of Microelectronics",
      "微电子学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108491",
    "u": "tianjin-university",
    "ne": "Microelectronics and Solid Electronics",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "微电子学与固体电子学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Microelectronics",
      "微电子学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108492",
    "u": "tianjin-university",
    "ne": "Electromagnetic Field and Microwave Technique",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "电磁场与微波技术",
    "m": 48,
    "a": true,
    "fac": [
      "School of Microelectronics",
      "微电子学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108493",
    "u": "tianjin-university",
    "ne": "Integrated Circuit Science and Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "集成电路科学与工程",
    "m": 48,
    "a": true,
    "fac": [
      "School of Microelectronics",
      "微电子学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108513",
    "u": "tianjin-university",
    "ne": "Control Science and Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "控制科学与工程",
    "m": 48,
    "a": true,
    "fac": [
      "School of Electrical and Information Engineering",
      "电气自动化与信息工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108514",
    "u": "tianjin-university",
    "ne": "Information and Communication Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "信息与通信工程",
    "m": 48,
    "a": true,
    "fac": [
      "School of Electrical and Information Engineering",
      "电气自动化与信息工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108518",
    "u": "tianjin-university",
    "ne": "Electrical Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "电气工程",
    "m": 48,
    "a": true,
    "fac": [
      "School of Electrical and Information Engineering",
      "电气自动化与信息工程学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108531",
    "u": "tianjin-university",
    "ne": "Intelligent Science and Technology",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "智能科学与技术",
    "m": 48,
    "a": true,
    "fac": [
      "School of Artificial Intelligence",
      "人工智能学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108535",
    "u": "tianjin-university",
    "ne": "Computer Science and Technology",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "计算机科学与技术",
    "m": 48,
    "a": true,
    "fac": [
      "School of Computer Science and Technology",
      "计算机科学与技术学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108549",
    "u": "tianjin-university",
    "ne": "Marine Science",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "海洋科学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Marine Science and Technology",
      "海洋科学与技术学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108550",
    "u": "tianjin-university",
    "ne": "Resources and Environment",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "资源与环境",
    "m": 48,
    "a": true,
    "fac": [
      "School of Marine Science and Technology",
      "海洋科学与技术学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108562",
    "u": "tianjin-university",
    "ne": "Geography",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "地理学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Earth System Science",
      "地球系统科学学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108565",
    "u": "tianjin-university",
    "ne": "Energy Storage Science and Engineering",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "储能科学与工程",
    "m": 48,
    "a": true,
    "fac": [
      "School of Energy",
      "能源学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108570",
    "u": "tianjin-university",
    "ne": "Biology",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "nz": "生物学",
    "m": 48,
    "a": true,
    "fac": [
      "School of Life Sciences",
      "生命科学学院"
    ],
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  }
]
export const PROGRAM_DETAIL_SHARD_17: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
