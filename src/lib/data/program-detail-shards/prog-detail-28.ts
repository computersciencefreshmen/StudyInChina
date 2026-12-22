import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 28 (139 programmes): slice [278, 417) of the 556
 * uncovered official programmes sorted ascending by programme slug.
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
  'HSK::Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK.': t('Chinese-medium: HSK level 4 with 210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK', '中文授课：HSK4级210分及以上；前置学历中文授课者可提供学校授课语言证明代替HSK'),
  'HSK::Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK.': t('Chinese-medium: HSK level 5 with 210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK', '中文授课：HSK5级210分及以上；前置学历中文授课者可提供学校授课语言证明代替HSK'),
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
  "xiamen-university": {
    "en": "Xiamen University",
    "zh": "厦门大学",
    "ce": "Xiamen",
    "cz": "厦门"
  }
}

const FACTS: Fact[] = [
  {
    "s": "xiamen-university-doctorate-chinese-070303-d7c6369c",
    "u": "xiamen-university",
    "ne": "Organic Chemistry",
    "nz": "有机化学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-070304-d7c6369c",
    "u": "xiamen-university",
    "ne": "Physical Chemistry",
    "nz": "物理化学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-070305-d7c6369c",
    "u": "xiamen-university",
    "ne": "Chemistry and Physics of Polymers",
    "nz": "高分子化学与物理",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0703z1-d7c6369c",
    "u": "xiamen-university",
    "ne": "Nano-materials Chemistry",
    "nz": "纳米材料化学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0703z2-d7c6369c",
    "u": "xiamen-university",
    "ne": "Chemical Biology",
    "nz": "化学生物学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0703z3-d7c6369c",
    "u": "xiamen-university",
    "ne": "Energy Chemistry",
    "nz": "能源化学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-070701-e74ff989",
    "u": "xiamen-university",
    "ne": "Physical Oceanography",
    "nz": "物理海洋学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-070702-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Chemistry",
    "nz": "海洋化学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-070703-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Biology",
    "nz": "海洋生物学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-070704-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Geology",
    "nz": "海洋地质",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0707z1-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Physics",
    "nz": "海洋物理",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0707z2-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Biotechnology",
    "nz": "海洋生物技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0707z3-e74ff989",
    "u": "xiamen-university",
    "ne": "Response to climate change",
    "nz": "气候变化应对",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071001-775ff991",
    "u": "xiamen-university",
    "ne": "Botany",
    "nz": "植物学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071002-775ff991",
    "u": "xiamen-university",
    "ne": "Zoology",
    "nz": "动物学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071005-775ff991",
    "u": "xiamen-university",
    "ne": "Microbiology",
    "nz": "微生物学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071007-775ff991",
    "u": "xiamen-university",
    "ne": "Genetics",
    "nz": "遗传学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071008-775ff991",
    "u": "xiamen-university",
    "ne": "Developmental Biology",
    "nz": "发育生物学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071009-775ff991",
    "u": "xiamen-university",
    "ne": "Cell Biology",
    "nz": "细胞生物学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071010-5b3e6023",
    "u": "xiamen-university",
    "ne": "Biochemistry and Molecular Biology",
    "nz": "生物化学与分子生物学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071010-775ff991",
    "u": "xiamen-university",
    "ne": "Biochemistry and Molecular Biology",
    "nz": "生物化学与分子生物学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0710j4-195b85e3",
    "u": "xiamen-university",
    "ne": "Data Science in Health and Intellectual Medicine",
    "nz": "健康大数据与智能医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0710j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071300-d8f50765",
    "u": "xiamen-university",
    "ne": "Ecology",
    "nz": "生态学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-071400-98643ef9",
    "u": "xiamen-university",
    "ne": "Statistics",
    "nz": "统计学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-080201-1dbe3982",
    "u": "xiamen-university",
    "ne": "Mechanical Manufacture and Automation",
    "nz": "机械制造及其自动化",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-080202-1dbe3982",
    "u": "xiamen-university",
    "ne": "Mechatronic Engineering",
    "nz": "机械电子工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-080203-1dbe3982",
    "u": "xiamen-university",
    "ne": "Mechanical Design and Theory",
    "nz": "机械设计及理论",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-080204-1dbe3982",
    "u": "xiamen-university",
    "ne": "Vehicle Engineering",
    "nz": "车辆工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0802j1-5b3e6023",
    "u": "xiamen-university",
    "ne": "Intelligent Instrument and Equipment",
    "nz": "智能仪器与装备",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0802j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-080500-91c39c88",
    "u": "xiamen-university",
    "ne": "Materials Science and Engineering",
    "nz": "材料科学与工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-080900-b18304a1",
    "u": "xiamen-university",
    "ne": "Electronics Science and Technology",
    "nz": "电子科学与技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-080903-4a154e07",
    "u": "xiamen-university",
    "ne": "Microelectronics and Solid Electronics",
    "nz": "微电子学与固体电子学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0809z2-e042487f",
    "u": "xiamen-university",
    "ne": "Opto-Electronic Engineering",
    "nz": "光电工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-081000-518a4ff4",
    "u": "xiamen-university",
    "ne": "Informatics and Communication Engineering",
    "nz": "信息与通信工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-081200-11c18372",
    "u": "xiamen-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-081200-24f0c660",
    "u": "xiamen-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-081200-3cae0adc",
    "u": "xiamen-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0812j4-195b85e3",
    "u": "xiamen-university",
    "ne": "Data Science in Health and Intellectual Medicine",
    "nz": "健康大数据与智能医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0812j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-081300-de4c7a8b",
    "u": "xiamen-university",
    "ne": "Architecture",
    "nz": "建筑学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-0813z2-26c19747",
    "u": "xiamen-university",
    "ne": "Structural Engineering and Disaster Mitigation",
    "nz": "建筑工程及防灾减灾",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-081704-e042487f",
    "u": "xiamen-university",
    "ne": "Applied Chemistry",
    "nz": "应用化学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-082500-c64d7289",
    "u": "xiamen-university",
    "ne": "Aeronautical and Astronautical Science and Technology",
    "nz": "航空宇航科学与技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-083001-d8f50765",
    "u": "xiamen-university",
    "ne": "Environmental Science",
    "nz": "环境科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-083002-d8f50765",
    "u": "xiamen-university",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085402-518a4ff4",
    "u": "xiamen-university",
    "ne": "Communication Engineering",
    "nz": "通信工程（含宽带网络、移动通信等）",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085403-3a702864",
    "u": "xiamen-university",
    "ne": "Integrated Circuit Engineering",
    "nz": "集成电路工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085404-11c18372",
    "u": "xiamen-university",
    "ne": "Computer Technology",
    "nz": "计算机技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085406-1dbe3982",
    "u": "xiamen-university",
    "ne": "Control Engineering",
    "nz": "控制工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085408-4a154e07",
    "u": "xiamen-university",
    "ne": "Opto-Electronic Information Engineering",
    "nz": "光电信息工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085408-b18304a1",
    "u": "xiamen-university",
    "ne": "Opto-Electronic Information Engineering",
    "nz": "光电信息工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085410-3cae0adc",
    "u": "xiamen-university",
    "ne": "Artificial Intelligent",
    "nz": "人工智能",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085410-ecd87717",
    "u": "xiamen-university",
    "ne": "Artificial Intelligent",
    "nz": "人工智能",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085601-e042487f",
    "u": "xiamen-university",
    "ne": "Material Engineering",
    "nz": "材料工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085601-f0596f53",
    "u": "xiamen-university",
    "ne": "Material Engineering",
    "nz": "材料工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085602-f0596f53",
    "u": "xiamen-university",
    "ne": "Chemical Engineering",
    "nz": "化学工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085803-175b099f",
    "u": "xiamen-university",
    "ne": "Nuclear Engineering",
    "nz": "核能工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085807-175b099f",
    "u": "xiamen-university",
    "ne": "Clean Energy Technology",
    "nz": "清洁能源技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-085808-175b099f",
    "u": "xiamen-university",
    "ne": "Energy Storage",
    "nz": "储能技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-086000-5b3e6023",
    "u": "xiamen-university",
    "ne": "Biological and Pharmaceutical Engineering",
    "nz": "生物与医药",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-089901-175b099f",
    "u": "xiamen-university",
    "ne": "Advanced Energy",
    "nz": "先进能源",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-089902-1dbe3982",
    "u": "xiamen-university",
    "ne": "Intelligent Instrument",
    "nz": "智能仪器",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100100-195b85e3",
    "u": "xiamen-university",
    "ne": "Basic Medicine",
    "nz": "基础医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100201-195b85e3",
    "u": "xiamen-university",
    "ne": "Internal Medicine",
    "nz": "内科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100204-195b85e3",
    "u": "xiamen-university",
    "ne": "Neurology",
    "nz": "神经病学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100207-195b85e3",
    "u": "xiamen-university",
    "ne": "Imagining and Nuclear Medicine",
    "nz": "影像医学与核医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100208-195b85e3",
    "u": "xiamen-university",
    "ne": "Clinical Laboratory Diagnostics",
    "nz": "临床检验诊断学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100208-5b3e6023",
    "u": "xiamen-university",
    "ne": "Clinical Laboratory Diagnostics",
    "nz": "临床检验诊断学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100210-195b85e3",
    "u": "xiamen-university",
    "ne": "Surgery",
    "nz": "外科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100211-195b85e3",
    "u": "xiamen-university",
    "ne": "Gynecology",
    "nz": "妇产科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100212-195b85e3",
    "u": "xiamen-university",
    "ne": "Ophthalmology",
    "nz": "眼科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100213-195b85e3",
    "u": "xiamen-university",
    "ne": "Otorhinolaryngology",
    "nz": "耳鼻咽喉科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100214-195b85e3",
    "u": "xiamen-university",
    "ne": "Oncology",
    "nz": "肿瘤学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100215-195b85e3",
    "u": "xiamen-university",
    "ne": "Rehabilitation Medicine and Physical Therapy",
    "nz": "康复医学与理疗学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100216-195b85e3",
    "u": "xiamen-university",
    "ne": "Sports Medicine",
    "nz": "运动医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-1002j4-195b85e3",
    "u": "xiamen-university",
    "ne": "Data Science in Health and Intellectual Medicine",
    "nz": "健康大数据与智能医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-1002j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100401-5b3e6023",
    "u": "xiamen-university",
    "ne": "Epidemiology and Health Statistics",
    "nz": "流行病与卫生统计学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100402-5b3e6023",
    "u": "xiamen-university",
    "ne": "Occupational and Environmental Health",
    "nz": "劳动卫生与环境卫生学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100404-5b3e6023",
    "u": "xiamen-university",
    "ne": "Maternal,Child and Adolescent Health",
    "nz": "儿少卫生与妇幼保健学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100405-5b3e6023",
    "u": "xiamen-university",
    "ne": "Hygiene Toxicology",
    "nz": "卫生毒理学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-1004j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-100700-083d44fc",
    "u": "xiamen-university",
    "ne": "Pharmacy",
    "nz": "药学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105101-195b85e3",
    "u": "xiamen-university",
    "ne": "Internal Medicine",
    "nz": "内科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105102-195b85e3",
    "u": "xiamen-university",
    "ne": "Pediatrics",
    "nz": "儿科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105104-195b85e3",
    "u": "xiamen-university",
    "ne": "Neurology",
    "nz": "神经病学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105107-195b85e3",
    "u": "xiamen-university",
    "ne": "Emergency Medicine",
    "nz": "急诊医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105108-195b85e3",
    "u": "xiamen-university",
    "ne": "Critical Care Medicine",
    "nz": "重症医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105109-195b85e3",
    "u": "xiamen-university",
    "ne": "General Practice",
    "nz": "全科医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105110-195b85e3",
    "u": "xiamen-university",
    "ne": "Rehabilitation Medicine and Physical Therapy",
    "nz": "康复医学与理疗学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105111-195b85e3",
    "u": "xiamen-university",
    "ne": "Surgery",
    "nz": "外科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105115-195b85e3",
    "u": "xiamen-university",
    "ne": "Gynecology",
    "nz": "妇产科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105116-195b85e3",
    "u": "xiamen-university",
    "ne": "Ophthalmology",
    "nz": "眼科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105117-195b85e3",
    "u": "xiamen-university",
    "ne": "Otorhinolaryngology",
    "nz": "耳鼻咽喉科学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105118-195b85e3",
    "u": "xiamen-university",
    "ne": "Anesthesiology",
    "nz": "麻醉学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105120-195b85e3",
    "u": "xiamen-university",
    "ne": "Clinical Laboratory Diagnostics",
    "nz": "临床检验诊断学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105121-195b85e3",
    "u": "xiamen-university",
    "ne": "Oncology",
    "nz": "肿瘤学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105122-195b85e3",
    "u": "xiamen-university",
    "ne": "Radiation Oncology",
    "nz": "放射肿瘤学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105123-195b85e3",
    "u": "xiamen-university",
    "ne": "Radiological Imaging",
    "nz": "放射影像学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105125-195b85e3",
    "u": "xiamen-university",
    "ne": "Nuclear Medicine",
    "nz": "核医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-105300-5b3e6023",
    "u": "xiamen-university",
    "ne": "Public Health",
    "nz": "公共卫生",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-120100-fd56087a",
    "u": "xiamen-university",
    "ne": "Management Science and Engineering",
    "nz": "管理科学与工程",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-120201-ea5ab388",
    "u": "xiamen-university",
    "ne": "Accounting",
    "nz": "会计学",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-120202-d554fcd2",
    "u": "xiamen-university",
    "ne": "Corporate Management",
    "nz": "企业管理",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-120203-f9edb6a9",
    "u": "xiamen-university",
    "ne": "Tourism Management",
    "nz": "旅游管理",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-120204-fd56087a",
    "u": "xiamen-university",
    "ne": "Technology Economics and Management",
    "nz": "技术经济及管理",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-1202z1-26cbe2b8",
    "u": "xiamen-university",
    "ne": "Finance (Degree of Management)",
    "nz": "财务学",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-1202z2-a6252552",
    "u": "xiamen-university",
    "ne": "Marketing",
    "nz": "市场营销学",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-1202z3-d554fcd2",
    "u": "xiamen-university",
    "ne": "Entrepreneurship",
    "nz": "创业学",
    "d": "doctorate",
    "c": "business",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-130100-736bac9b",
    "u": "xiamen-university",
    "ne": "Art Studies",
    "nz": "艺术学",
    "d": "doctorate",
    "c": "art-design",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-140100-3a702864",
    "u": "xiamen-university",
    "ne": "Integrated Circuit Science and Engineering",
    "nz": "集成电路科学与工程",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-140500-3cae0adc",
    "u": "xiamen-university",
    "ne": "Cognitive Science and Technology",
    "nz": "智能科学与技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-010100-1d212891",
    "u": "xiamen-university",
    "ne": "Philosophy",
    "nz": "哲学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-030101-4d40fd13",
    "u": "xiamen-university",
    "ne": "Jurisprudence",
    "nz": "法学理论",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-030102-4d40fd13",
    "u": "xiamen-university",
    "ne": "Legal History",
    "nz": "法律史",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-030103-4d40fd13",
    "u": "xiamen-university",
    "ne": "Constitutional Law and Administrative Law",
    "nz": "宪法学与行政法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-030104-4d40fd13",
    "u": "xiamen-university",
    "ne": "Criminal Law",
    "nz": "刑法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-030105-4d40fd13",
    "u": "xiamen-university",
    "ne": "Civil and Commercial Law",
    "nz": "民商法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-030106-4d40fd13",
    "u": "xiamen-university",
    "ne": "Procedural Law",
    "nz": "诉讼法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-030107-4d40fd13",
    "u": "xiamen-university",
    "ne": "Economic Law",
    "nz": "经济法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-030108-4d40fd13",
    "u": "xiamen-university",
    "ne": "Environment and Resources Protection Law",
    "nz": "环境与资源保护法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-030109-4d40fd13",
    "u": "xiamen-university",
    "ne": "International Law",
    "nz": "国际法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0301z1-d25f127b",
    "u": "xiamen-university",
    "ne": "Intellectual Property Law",
    "nz": "知识产权法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0301z2-4d40fd13",
    "u": "xiamen-university",
    "ne": "Fiscal and Tax Law",
    "nz": "财税法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0301z3-4d40fd13",
    "u": "xiamen-university",
    "ne": "Law of the Sea",
    "nz": "海洋法学",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-035400-d25f127b",
    "u": "xiamen-university",
    "ne": "Intellectual Property",
    "nz": "知识产权",
    "d": "master",
    "c": "law-ir",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-045200-84ebd6ab",
    "u": "xiamen-university",
    "ne": "Physical Education",
    "nz": "体育",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-045300-f79312e5",
    "u": "xiamen-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 24,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-050101-ae21eadd",
    "u": "xiamen-university",
    "ne": "Theory of Literature and Art",
    "nz": "文艺学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-050102-ae21eadd",
    "u": "xiamen-university",
    "ne": "Linguistics and Applied Linguistics",
    "nz": "语言学及应用语言学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-050102-f79312e5",
    "u": "xiamen-university",
    "ne": "Linguistics and Applied Linguistics",
    "nz": "语言学及应用语言学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-050103-ae21eadd",
    "u": "xiamen-university",
    "ne": "Chinese Philology",
    "nz": "汉语言文字学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-050104-ae21eadd",
    "u": "xiamen-university",
    "ne": "Study of Chinese Classical Text",
    "nz": "中国古典文献学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-050105-ae21eadd",
    "u": "xiamen-university",
    "ne": "Ancient Chinese Literature",
    "nz": "中国古代文学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-050106-ae21eadd",
    "u": "xiamen-university",
    "ne": "Chinese Modern Contemporary Literature",
    "nz": "中国现当代文学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-050108-ae21eadd",
    "u": "xiamen-university",
    "ne": "Comparative Literature and World Literature",
    "nz": "比较文学与世界文学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-050200-2c70df4e",
    "u": "xiamen-university",
    "ne": "Foreign Languages and Literatures",
    "nz": "外国语言文学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_28: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
