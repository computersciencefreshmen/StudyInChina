import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 9 (62 programmes): first 62 uncovered English-taught and
 * bilingual official programmes (ascending by slug) at universities whose slug
 * starts with h–n (Hainan, Harbin, Hebei, Hefei, Hohai, Huazhong, Hunan,
 * Jiangsu, Jiangxi, Jilin, Kunming, Liaoning, Nanchang, Nanjing, Ningxia,
 * North China, Northeast Forestry, Northwest).
 *
 * Every statement is derived from content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json. Facts (teaching languages, duration,
 * requirement strings, cycle status, tuition and fee figures) are carried in the
 * FACTS table below exactly as recorded; prose is generated from them. Course
 * lists, unconfirmed deadlines and unconfirmed fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })

type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Cycle = {
  ay: string
  st: string
  ds: string
  it: string
  va: string
  cl?: string
  tu?: [number, string, string]
  fee?: number
  note?: LocalizedText
}
type Fact = {
  s: string
  u: string
  ne: string
  nz: string
  d: Degree
  c: string
  l: string
  m?: number
  mx?: number
  a?: boolean
  v: string
  ps: string
  lr?: [string, string][]
  cy?: Cycle
}

const UNIS: Record<string, { en: string; zh: string; cityEn: string; cityZh: string }> = {
  "hainan-university": { en: "Hainan University", zh: "海南大学", cityEn: "Haikou", cityZh: "海口" },
  "harbin-engineering-university": { en: "Harbin Engineering University", zh: "哈尔滨工程大学", cityEn: "Harbin", cityZh: "哈尔滨" },
  "harbin-institute-of-technology": { en: "Harbin Institute of Technology", zh: "哈尔滨工业大学", cityEn: "Harbin", cityZh: "哈尔滨" },
  "hebei-medical-university": { en: "Hebei Medical University", zh: "河北医科大学", cityEn: "Shijiazhuang", cityZh: "石家庄" },
  "hebei-university-of-technology": { en: "Hebei University of Technology", zh: "河北工业大学", cityEn: "Tianjin", cityZh: "天津" },
  "hefei-university-of-technology": { en: "Hefei University of Technology", zh: "合肥工业大学", cityEn: "Hefei", cityZh: "合肥" },
  "hohai-university": { en: "Hohai University", zh: "河海大学", cityEn: "Nanjing", cityZh: "南京" },
  "huazhong-agricultural-university": { en: "Huazhong Agricultural University", zh: "华中农业大学", cityEn: "Wuhan", cityZh: "武汉" },
  "huazhong-university-of-science-and-technology": { en: "Huazhong University of Science and Technology", zh: "华中科技大学", cityEn: "Wuhan", cityZh: "武汉" },
  "hunan-university-of-technology-and-business": { en: "Hunan University of Technology and Business", zh: "湖南工商大学", cityEn: "Changsha", cityZh: "长沙" },
  "jiangsu-university": { en: "Jiangsu University", zh: "江苏大学", cityEn: "Zhenjiang", cityZh: "镇江" },
  "jiangsu-university-of-science-and-technology": { en: "Jiangsu University of Science and Technology", zh: "江苏科技大学", cityEn: "Zhenjiang", cityZh: "镇江" },
  "jiangxi-normal-university": { en: "Jiangxi Normal University", zh: "江西师范大学", cityEn: "Nanchang", cityZh: "南昌" },
  "jiangxi-university-of-finance-and-economics": { en: "Jiangxi University of Finance and Economics", zh: "江西财经大学", cityEn: "Nanchang", cityZh: "南昌" },
  "jilin-university": { en: "Jilin University", zh: "吉林大学", cityEn: "Changchun", cityZh: "长春市" },
  "kunming-university-of-science-and-technology": { en: "Kunming University of Science and Technology", zh: "昆明理工大学", cityEn: "Kunming", cityZh: "昆明" },
  "liaoning-normal-university": { en: "Liaoning Normal University", zh: "辽宁师范大学", cityEn: "Dalian", cityZh: "大连市" },
  "nanchang-university": { en: "Nanchang University", zh: "南昌大学", cityEn: "Nanchang", cityZh: "南昌" },
  "nanjing-audit-university": { en: "Nanjing Audit University", zh: "南京审计大学", cityEn: "Nanjing", cityZh: "南京" },
  "nanjing-normal-university": { en: "Nanjing Normal University", zh: "南京师范大学", cityEn: "Nanjing", cityZh: "南京" },
  "nanjing-university-of-aeronautics-and-astronautics": { en: "Nanjing University of Aeronautics and Astronautics", zh: "南京航空航天大学", cityEn: "Nanjing", cityZh: "南京" },
  "nanjing-university-of-science-and-technology": { en: "Nanjing University of Science and Technology", zh: "南京理工大学", cityEn: "Nanjing", cityZh: "南京" },
  "ningxia-medical-university": { en: "Ningxia Medical University", zh: "宁夏医科大学", cityEn: "Yinchuan", cityZh: "银川" },
  "north-china-university-of-technology": { en: "North China University of Technology", zh: "北方工业大学", cityEn: "Beijing", cityZh: "北京" },
  "northeast-forestry-university": { en: "Northeast Forestry University", zh: "东北林业大学", cityEn: "Harbin", cityZh: "哈尔滨" },
  "northwest-university": { en: "Northwest University", zh: "西北大学", cityEn: "Xi'an", cityZh: "西安" },
}

const DEGREE: Record<Degree, { tag: LocalizedText; qual: LocalizedText; prior: LocalizedText | null }> = {
  bachelor: {
    tag: t('bachelor’s', '本科'),
    qual: t(
      'Bachelor’s degree programme (undergraduate). The exact degree title awarded is not stated in the verified record.',
      '本科层次学历学位项目；已核实记录未载明具体授予的学位名称。',
    ),
    prior: t(
      'Bachelor’s entry under Chinese national rules generally requires completed senior secondary education or an equivalent qualification; the university’s own notice sets the exact standard.',
      '按中国国家规定，本科入学一般须完成高中阶段教育或具同等学历；具体标准以学校招生简章为准。',
    ),
  },
  master: {
    tag: t('master’s', '硕士'),
    qual: t(
      'Master’s degree programme (postgraduate). The exact degree title awarded is not stated in the verified record.',
      '硕士层次学历学位项目；已核实记录未载明具体授予的学位名称。',
    ),
    prior: t(
      'Master’s entry generally requires a bachelor’s degree or an equivalent qualification; the university’s own notice sets the exact standard.',
      '硕士入学一般须具有学士学位或同等学历；具体标准以学校招生简章为准。',
    ),
  },
  doctorate: {
    tag: t('doctoral', '博士'),
    qual: t(
      'Doctoral degree programme. The exact degree title awarded is not stated in the verified record.',
      '博士层次学历学位项目；已核实记录未载明具体授予的学位名称。',
    ),
    prior: t(
      'Doctoral entry generally requires a master’s degree or an equivalent qualification; the university’s own notice sets the exact standard.',
      '博士入学一般须具有硕士学位或同等学历；具体标准以学校招生简章为准。',
    ),
  },
  language: {
    tag: t('non-degree language', '非学历语言'),
    qual: t(
      'Non-degree language study; no degree is awarded according to the catalogue category.',
      '非学历语言学习项目；按目录类别不授予学位。',
    ),
    prior: null,
  },
  foundation: {
    tag: t('non-degree foundation', '非学历预科'),
    qual: t(
      'Non-degree foundation / pre-university study; no degree is awarded according to the catalogue category.',
      '非学历预科/基础阶段项目；按目录类别不授予学位。',
    ),
    prior: null,
  },
  other: {
    tag: t('non-degree', '非学历'),
    qual: t(
      'Non-degree study; the verified record does not state a qualification awarded.',
      '非学历项目；已核实记录未载明授予何种证书。',
    ),
    prior: null,
  },
}

const DISCIPLINE: Record<string, LocalizedText> = {
  engineering: t('engineering', '工学'),
  business: t('business and economics', '商科与经济管理'),
  medicine: t('medicine and health', '医学与健康'),
  'chinese-education': t('Chinese language and education', '汉语与教育'),
  humanities: t('humanities', '人文学科'),
  'law-ir': t('law and international relations', '法学与国际关系'),
  science: t('natural science', '理学'),
  'art-design': t('art and design', '艺术与设计'),
  other: t('general / interdisciplinary studies', '综合/跨学科'),
}

const VERIFY: Record<string, LocalizedText> = {
  complete: t(
    'The programme record is fully verified against the official source; course-level syllabi are still not reproduced.',
    '本项目记录已对照官方来源完整核实；但仍未逐门列出课程大纲。',
  ),
  facts: t(
    'Core facts on record (teaching language, duration where shown, official links) were checked against official sources; module-level course content was not.',
    '记录中的核心事实（授课语言、已列明的学制、官方链接）已对照官方来源核对；具体课程内容未核对。',
  ),
  identity: t(
    'Only the programme’s identity (name, university and official link) is verified so far; treat everything else as unconfirmed until you check the official page.',
    '目前仅核实了项目身份信息（名称、院校和官方链接）；其他信息请以官方页面为准，视为尚未确认。',
  ),
  none: t(
    'Verification scope is not recorded; check the official page for every detail.',
    '未记录核实范围；所有细节请以官方页面为准。',
  ),
}

const NO_COURSE_LIST = t(
  'The verified catalogue sources do not list individual courses or modules; confirm the syllabus, research directions and supervisor options on the official programme page.',
  '已核实的目录资料未逐门列出课程或模块；课程大纲、研究方向及导师安排请以学校官方专业页面为准。',
)

const LR_TEXT: Record<string, LocalizedText> = {
  'other::Applicants must be fluent in English.': t(
    'Applicants must be fluent in English.',
    '申请人须具备流利的英语能力。',
  ),
  'other::Open to undergraduate, master and doctoral students from HIT partner or cooperative institutions; interest in science and engineering is preferred.': t(
    'Open to undergraduate, master and doctoral students from HIT partner or cooperative institutions; interest in science and engineering is preferred.',
    '面向哈尔滨工业大学合作院校的本科、硕士和博士生开放；有理工科背景或兴趣者优先。',
  ),
}

const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

function langs(code: string): LocalizedText {
  if (code === 'CE') return t('Chinese and English', '中文和英文')
  if (code.includes('E') && code.includes('C')) return t('English and Chinese', '英文和中文')
  if (code.includes('E')) return t('English', '英文')
  return t('Chinese', '中文')
}

function durationLabel(m: number, mx?: number): LocalizedText {
  if (mx != null && mx !== m) {
    return m % 12 === 0 && mx % 12 === 0
      ? t(m + '–' + mx + '-month (' + m / 12 + '–' + mx / 12 + '-year)', m + '–' + mx + '个月（' + m / 12 + '–' + mx / 12 + '年）')
      : t(m + '–' + mx + '-month', m + '–' + mx + '个月')
  }
  return m % 12 === 0
    ? t(m + '-month (' + m / 12 + '-year)', m + '个月（' + m / 12 + '年）')
    : t(m + '-month', m + '个月')
}

function durationNoun(m: number, mx?: number): LocalizedText {
  if (mx != null && mx !== m) {
    return m % 12 === 0 && mx % 12 === 0
      ? t(m + '–' + mx + ' months (' + m / 12 + '–' + mx / 12 + ' years)', m + '–' + mx + '个月（' + m / 12 + '–' + mx / 12 + '年）')
      : t(m + '–' + mx + ' months', m + '–' + mx + '个月')
  }
  return m % 12 === 0
    ? t(m + ' months (' + m / 12 + ' years)', m + '个月（' + m / 12 + '年）')
    : t(m + ' months', m + '个月')
}

const INTAKE: Record<string, LocalizedText> = {
  autumn: t('autumn', '秋季'),
  spring: t('spring', '春季'),
  other: t('other-intake', '其他批次'),
}

const PERIOD: Record<string, LocalizedText> = {
  program: t('for the whole programme', '全项目合计'),
  semester: t('per semester', '每学期'),
  'academic-year': t('per academic year', '每学年'),
  month: t('per month', '每月'),
  other: t('(billing period not stated)', '（计费周期未载明）'),
}

function cycleText(f: Fact): LocalizedText {
  const c = f.cy
  if (!c) {
    return t(
      'No admission-cycle row exists for this programme in the verified record yet, so no application window, tuition or application fee is shown here.',
      '已核实记录中尚无本项目的招生批次数据，因此本页不显示申请时间、学费或申请费。',
    )
  }
  const it = INTAKE[c.it] ?? INTAKE.other
  let en = ''
  let zh = ''
  if (c.ds === 'published') {
    const winEn = c.cl ? ' (recorded closing date: ' + c.cl + ')' : ''
    const winZh = c.cl ? '（记录截止日期：' + c.cl + '）' : ''
    en = 'The ' + c.ay + ' ' + it.en + ' admission-cycle row on this page records an official application window' + winEn + '; it may already have closed, so re-check it on the official page before applying.'
    zh = '本页' + c.ay + '学年' + it.zh + '批次记录了官方申请时间窗口' + winZh + '；该窗口可能已截止，申请前请到官方页面再次核对。'
  } else if (c.ds === 'previous-cycle-reference') {
    const clEn = c.cl ? ' (recorded closing date: ' + c.cl + ')' : ''
    const clZh = c.cl ? '（记录截止日期：' + c.cl + '）' : ''
    en = 'Only a previous-cycle (' + c.ay + ') reference is on record' + clEn + '; treat it as historical, not as dates for the next intake.'
    zh = '记录中仅有往届（' + c.ay + '学年）参考信息' + clZh + '，应视为历史资料，而非下一届的申请日期。'
  } else if (c.ds === 'rolling') {
    en = 'The ' + c.ay + ' ' + it.en + ' cycle is recorded as rolling admission.'
    zh = c.ay + '学年' + it.zh + '批次记录为滚动录取。'
  } else {
    en = 'The ' + c.ay + ' ' + it.en + ' cycle in the record has no published application dates yet.'
    zh = '记录中' + c.ay + '学年' + it.zh + '批次尚未公布申请日期。'
  }
  if (c.st === 'verified') {
    en += ' That cycle row was verified on ' + c.va + '.'
    zh += '该批次数据核实于' + c.va + '。'
  } else if (c.st === 'stale') {
    en += ' That cycle row was last checked on ' + c.va + ' and is flagged for re-verification.'
    zh += '该批次数据最后核对于' + c.va + '，已标记为待重新核实。'
  } else {
    en += ' That cycle row is a draft placeholder.'
    zh += '该批次数据仍为草稿占位。'
  }
  if (c.tu) {
    const [n, per, ts] = c.tu
    const p = PERIOD[per] ?? PERIOD.other
    const confirmed = ts === 'confirmed'
    en += ' Tuition on record: CNY ' + fmt(n) + ' ' + p.en + ' (' + (confirmed ? 'marked confirmed' : 'a reference figure, not a confirmed quote') + ').'
    zh += '记录学费：' + p.zh + fmt(n) + '元（' + (confirmed ? '已确认' : '仅供参考，非确认报价') + '）。'
  }
  if (c.fee != null) {
    en += ' Application fee on record: CNY ' + fmt(c.fee) + '.'
    zh += '记录申请费：' + fmt(c.fee) + '元。'
  }
  return t(en, zh)
}

function langPolicy(f: Fact): LocalizedText {
  const both = f.l.includes('E') && f.l.includes('C')
  const langLabel = langs(f.l)
  let en = both
    ? 'Catalogue teaching languages: ' + langLabel.en + '; the record does not say which courses use which language.'
    : 'Catalogue teaching language: ' + langLabel.en + '.'
  let zh = both
    ? '目录标注授课语言：' + langLabel.zh + '；记录未说明哪些课程使用哪种语言。'
    : '目录标注授课语言：' + langLabel.zh + '。'
  if (f.lr?.length) {
    const items = f.lr.map(([test, min]) => LR_TEXT[test + '::' + min] ?? t(test + ' ' + min, test + ' ' + min))
    en += ' Language/eligibility note(s) on record: ' + items.map((i) => i.en).join('; ')
    zh += '记录中的语言及条件说明：' + items.map((i) => i.zh).join('；')
  } else {
    const what = both ? t('language-test', '语言考试') : f.l.includes('E') ? t('English-proficiency', '英语水平') : t('HSK', 'HSK')
    en += ' No ' + what.en + ' threshold is recorded for this programme; confirm the accepted tests and scores on the official page.'
    zh += '本项目记录中未载明' + what.zh + '门槛；认可的考试及分数请以官方页面为准。'
  }
  return t(en, zh)
}

function build(f: Fact): ProgramDetails {
  const uni = UNIS[f.u]
  const deg = DEGREE[f.d]
  const disc = DISCIPLINE[f.c] ?? DISCIPLINE.other
  const lang = langs(f.l)
  const dur = f.m != null ? durationLabel(f.m, f.mx) : null
  const article = dur && /^(8|11|18)/.test(dur.en ?? '') ? 'an' : 'a'
  const cityEn = uni.cityEn ? ' in ' + uni.cityEn : ''
  const cityZh = uni.cityZh ? '（位于' + uni.cityZh + '）' : ''
  const cycle = cycleText(f)
  const staleEn = f.ps === 'stale' ? ' The catalogue entry is flagged stale for periodic re-verification.' : ''
  const staleZh = f.ps === 'stale' ? '该目录条目已标记为待定期复核。' : ''
  const overview = t(
    f.ne +
      ' is ' +
      article +
      ' ' +
      (dur ? dur.en + ' ' : '') +
      deg.tag.en +
      ' programme offered by ' +
      uni.en +
      cityEn +
      '. The catalogue lists ' +
      lang.en +
      ' as the teaching language and files it under ' +
      disc.en +
      '. ' +
      (dur ? '' : 'The verified record does not state a standard duration; confirm it on the official page. ') +
      cycle.en +
      staleEn,
    f.nz +
      '是' +
      uni.zh +
      cityZh +
      '开设的' +
      (dur ? dur.zh : '') +
      deg.tag.zh +
      '项目。目录标注授课语言为' +
      lang.zh +
      '，学科归类为' +
      disc.zh +
      '。' +
      (dur ? '' : '已核实记录未载明标准学制，请以官方页面为准。') +
      cycle.zh +
      staleZh,
  )
  const eligibility: LocalizedText[] = []
  if (deg.prior) eligibility.push(deg.prior)
  if (f.lr?.length) {
    for (const [test, min] of f.lr) {
      const item = LR_TEXT[test + '::' + min] ?? t(test + ' ' + min, test + ' ' + min)
      eligibility.push(item)
    }
  }
  eligibility.push(
    t(
      'Nationality, age, health, financial and prior-qualification rules are set by the university’s own notice; confirm all current criteria on the official admissions page.',
      '国籍、年龄、健康、经济能力及前置学历等具体规则由学校招生简章规定；申请前请在官方招生页面核对最新条件。',
    ),
  )
  if (f.d === 'master' || f.d === 'doctorate') {
    eligibility.push(
      t(
        'Research-degree applications commonly involve a study plan and referee letters, but this programme’s exact list is not in the record.',
        '研究型学位申请通常涉及学习/研究计划和推荐信，但本项目的具体清单未载入记录。',
      ),
    )
  }
  const materials: LocalizedText[] = [
    f.a
      ? t(
          'Apply through the official application link recorded for this programme and avoid unofficial agents or look-alike sites.',
          '请通过本项目记录的官方申请链接提交申请，避免使用非官方中介或仿冒网站。',
        )
      : t(
          'No dedicated application link is recorded for this programme; use the university’s official international admissions page.',
          '本项目未记录专属申请链接；请使用学校官方国际学生招生页面。',
        ),
    t(
      'The verified record does not list required documents; use the official programme page linked from this listing for the full checklist.',
      '已核实记录未列明所需材料；完整清单请以本页链接的官方专业页面为准。',
    ),
  ]
  if (f.cy?.note) {
    materials.push(
      t(
        'Note from the admission-cycle record: ' + (f.cy.note.en ?? ''),
        '招生批次记录中的说明：' + (f.cy.note.zh ?? ''),
      ),
    )
  }
  return {
    faculty: t(
      uni.en + ' (the specific school or department is not named in the verified record)',
      uni.zh + '（已核实记录未注明具体学院或系所）',
    ),
    overview,
    qualification: deg.qual,
    studyMode: 'full-time',
    languagePolicy: langPolicy(f),
    curriculumHighlights: [
      t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'),
      dur
        ? t(
            'Standard duration on record: ' + durationNoun(f.m ?? 0, f.mx).en + '.',
            '记录的标准学制：' + durationNoun(f.m ?? 0, f.mx).zh + '。',
          )
        : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'),
      VERIFY[f.v] ?? VERIFY.none,
      NO_COURSE_LIST,
    ],
    eligibility,
    applicationMaterials: materials,
  }
}

const NOTE_1 = t(
  "The official KUST international education page lists International Economics and Trade as an English-taught option.",
  "昆明理工大学国际教育官网列明国际经济与贸易英文授课项目。",
)

const NOTE_2 = t(
  "The official 2026 guide lists Business Administration as a four-year bachelor's program available in English.",
  "官方2026年指南列出工商管理四年制本科项目，可选择英文授课。",
)

const NOTE_3 = t(
  "The official admissions page lists Architecture as a five-year English-taught bachelor's program.",
  "官方招生页面列出建筑学五年制英文授课本科项目。",
)

const NOTE_4 = t(
  "The official 2026 guide explicitly includes undergraduate international admissions. The linked 50 MB catalogue could not be safely parsed in this pass, so individual majors, duration and fees remain unasserted.",
  "2026年官方简章明确包含国际学生本科招生；其约50MB附件本轮未能安全解析，因此不推断具体专业、学制和费用。",
)

const NOTE_5 = t(
  "The official 2026 guide explicitly includes doctoral international admissions; no unsupported major, duration, fee or deadline has been inferred.",
  "2026年官方简章明确包含国际博士招生；未推断任何缺乏证据的具体专业、学制、费用或截止日期。",
)

const NOTE_6 = t(
  "The official guide explicitly names academic master's study as a 2026 international admission category; programme-level details remain blank until the large attachment is parsed.",
  "官方简章明确将学术型硕士列为2026年国际学生招生类别；大型附件解析前不填写具体专业级动态字段。",
)

const NOTE_7 = t(
  "The official CNY 500 charge is a registration fee, not an application fee; application fee therefore remains unknown.",
  "官网500元费用为注册费，并非申请费，因此申请费保持未知。",
)

const NOTE_8 = t(
  "The 2026 HIT Global Summer School deadline is closed. Registration, tuition and accommodation fees were waived; participants paid transportation, meals and personal expenses. Eligibility was limited to undergraduate, master or doctoral students from partner/cooperative institutions, with fluent English required. Theme dates varied, so exact duration in months remains unspecified. Evidence: About HITGSS; Application Deadline; Registration Information; Costs.",
  "2026年哈工大全球暑期学校申请已截止。项目免注册费、学费和住宿费，交通、餐食及个人费用自理；仅面向合作院校本科、硕士和博士生，要求英语流利。各主题日期不同，因此具体学制月数保持未填。证据定位：项目介绍、申请截止、注册信息、费用。",
)

const FACTS: Fact[] = [
  { s: "gap-breadth-kust-b-international-economics-trade-en-bachelor", u: "kunming-university-of-science-and-technology", ne: "International Economics and Trade", nz: "国际经济与贸易", d: "bachelor", c: "business", l: "E", v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "other", va: "2026-07-30", note: NOTE_1 } },
  { s: "gap-local-strong-just-b-business-administration-en-bachelor", u: "jiangsu-university-of-science-and-technology", ne: "Business Administration", nz: "工商管理", d: "bachelor", c: "business", l: "E", m: 48, v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "other", va: "2026-07-30", note: NOTE_2 } },
  { s: "gap-local-strong-ncut-b-architecture-en-bachelor", u: "north-china-university-of-technology", ne: "Architecture", nz: "建筑学", d: "bachelor", c: "other", l: "E", m: 60, v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "other", va: "2026-07-30", note: NOTE_3 } },
  { s: "gap-mew-csw-jufe-computer-science-bachelor-bachelor", u: "jiangxi-university-of-finance-and-economics", ne: "Computer Science and Technology", nz: "计算机科学与技术", d: "bachelor", c: "engineering", l: "E", m: 48, v: "facts", ps: "stale" },
  { s: "gap-mew-csw-jufe-international-trade-doctorate-doctorate", u: "jiangxi-university-of-finance-and-economics", ne: "International Trade", nz: "国际贸易学", d: "doctorate", c: "business", l: "E", m: 48, v: "facts", ps: "stale" },
  { s: "gap-mew-csw-jufe-public-administration-master-master", u: "jiangxi-university-of-finance-and-economics", ne: "Public Administration", nz: "公共管理", d: "master", c: "business", l: "E", m: 24, mx: 36, v: "facts", ps: "stale" },
  { s: "gap-mew-scws-hzau-agricultural-economic-management-doctorate-doctorate", u: "huazhong-agricultural-university", ne: "Agricultural Economic Management", nz: "农业经济管理", d: "doctorate", c: "other", l: "CE", v: "facts", ps: "stale" },
  { s: "gap-mew-scws-hzau-bioinformatics-doctorate-doctorate", u: "huazhong-agricultural-university", ne: "Bioinformatics", nz: "生物信息学", d: "doctorate", c: "science", l: "CE", v: "facts", ps: "stale" },
  { s: "gap-mew-scws-hzau-food-science-engineering-master-master", u: "huazhong-agricultural-university", ne: "Food Science and Engineering", nz: "食品科学与工程", d: "master", c: "other", l: "CE", v: "facts", ps: "stale" },
  { s: "gap-mve-ecma-nau-finance-master-master", u: "nanjing-audit-university", ne: "Finance", nz: "金融学", d: "master", c: "business", l: "CE", m: 24, mx: 36, v: "facts", ps: "stale" },
  { s: "gap-mve-ecs-hhu-computer-science-doctorate-doctorate", u: "hohai-university", ne: "Computer Science and Technology", nz: "计算机科学与技术", d: "doctorate", c: "engineering", l: "E", m: 48, v: "facts", ps: "stale" },
  { s: "gap-mve-ecs-hhu-hydraulics-doctorate-doctorate", u: "hohai-university", ne: "Hydraulics and River Dynamics", nz: "水力学及河流动力学", d: "doctorate", c: "other", l: "E", m: 48, v: "facts", ps: "stale" },
  { s: "gap-mve-ecs-hhu-hydrology-doctorate-doctorate", u: "hohai-university", ne: "Hydrology and Water Resources", nz: "水文学及水资源", d: "doctorate", c: "other", l: "E", m: 48, v: "facts", ps: "stale" },
  { s: "gap-prog-mew-ne-nefu-environmental-engineering-master-master", u: "northeast-forestry-university", ne: "Environmental Engineering", nz: "环境工程", d: "master", c: "other", l: "CE", a: true, v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "autumn", va: "2026-08-03", tu: [25000, "academic-year", "reference"] } },
  { s: "gap-prog-mew-nnw-nxmu-chinese-language-training-language", u: "ningxia-medical-university", ne: "Chinese Language Training", nz: "汉语进修", d: "language", c: "chinese-education", l: "CE", m: 12, v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "other", va: "2026-08-05", tu: [10000, "academic-year", "reference"] } },
  { s: "gap-prog-mew-nss-lnnu-information-management-systems-bachelor-bachelor", u: "liaoning-normal-university", ne: "Information Management and Information Systems", nz: "信息管理与信息系统", d: "bachelor", c: "business", l: "E", v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "autumn", va: "2026-08-04", tu: [50000, "academic-year", "reference"] } },
  { s: "gap-prog-mew-nss-lnnu-international-business-bachelor-bachelor", u: "liaoning-normal-university", ne: "International Business", nz: "国际商务", d: "bachelor", c: "business", l: "E", v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "autumn", va: "2026-08-04", tu: [50000, "academic-year", "reference"] } },
  { s: "gap-sparse-depth-0808-kust-energy-and-power-engineering-bachelor-bachelor", u: "kunming-university-of-science-and-technology", ne: "Energy and Power Engineering", nz: "能源与动力工程", d: "bachelor", c: "engineering", l: "E", a: true, v: "facts", ps: "stale" },
  { s: "gap-sparse-depth-0808-kust-mechanical-engineering-bachelor-bachelor", u: "kunming-university-of-science-and-technology", ne: "Mechanical Engineering", nz: "机械工程", d: "bachelor", c: "engineering", l: "E", a: true, v: "facts", ps: "stale" },
  { s: "gap-sparse-depth-0808-kust-metallurgical-engineering-bachelor-bachelor", u: "kunming-university-of-science-and-technology", ne: "Metallurgical Engineering", nz: "冶金工程", d: "bachelor", c: "engineering", l: "E", a: true, v: "facts", ps: "stale" },
  { s: "gap-wave3-hebmu-b-international-undergraduate-bachelor", u: "hebei-medical-university", ne: "International Undergraduate Medical Programs", nz: "国际学生本科医学项目", d: "bachelor", c: "medicine", l: "CE", v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "autumn", va: "2026-07-30", note: NOTE_4 } },
  { s: "gap-wave3-hebmu-d-doctoral-doctorate", u: "hebei-medical-university", ne: "Doctoral Programs for International Students", nz: "国际学生博士项目", d: "doctorate", c: "other", l: "CE", v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "autumn", va: "2026-07-30", note: NOTE_5 } },
  { s: "gap-wave3-hebmu-m-academic-masters-master", u: "hebei-medical-university", ne: "Academic Master's Programs for International Students", nz: "国际学生学术型硕士项目", d: "master", c: "other", l: "CE", v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "autumn", va: "2026-07-30", note: NOTE_6 } },
  { s: "gap-wave6-nwu-archaeology-doctorate-doctorate", u: "northwest-university", ne: "Archaeology (Doctoral Program)", nz: "考古学博士项目", d: "doctorate", c: "other", l: "CE", m: 36, v: "facts", ps: "stale" },
  { s: "gap-wave6-nwu-international-law-master-master", u: "northwest-university", ne: "International Law (English-taught Master's Program)", nz: "国际法（英文授课硕士）", d: "master", c: "law-ir", l: "E", m: 36, v: "facts", ps: "stale" },
  { s: "gap-wave8-2-hutb-chinese-language-language", u: "hunan-university-of-technology-and-business", ne: "Chinese Language Program", nz: "汉语言进修项目", d: "language", c: "chinese-education", l: "CE", m: 12, a: true, v: "facts", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "published", it: "autumn", va: "2026-08-25", cl: "2026-06-30", tu: [11000, "academic-year", "confirmed"], note: NOTE_7 } },
  { s: "gap-wave8-hit-global-summer-school-other", u: "harbin-institute-of-technology", ne: "HIT Global Summer School", nz: "哈尔滨工业大学全球暑期学校", d: "other", c: "other", l: "E", a: true, v: "facts", ps: "stale", lr: [["other", "Applicants must be fluent in English."], ["other", "Open to undergraduate, master and doctoral students from HIT partner or cooperative institutions; interest in science and engineering is preferred."]], cy: { ay: "2025-2026", st: "stale", ds: "previous-cycle-reference", it: "other", va: "2026-08-25", cl: "2026-06-10", tu: [0, "program", "confirmed"], note: NOTE_8 } },
  { s: "gap-wave8-jufe-finance-master-master", u: "jiangxi-university-of-finance-and-economics", ne: "Finance (Master's Program)", nz: "金融学硕士项目", d: "master", c: "business", l: "E", m: 24, v: "facts", ps: "stale" },
  { s: "gap-wave8-jufe-international-business-master-master", u: "jiangxi-university-of-finance-and-economics", ne: "International Business (Master's Program)", nz: "国际商务硕士项目", d: "master", c: "business", l: "E", m: 24, v: "facts", ps: "stale" },
  { s: "gap-wave8-njust-international-economics-trade-bachelor-bachelor", u: "nanjing-university-of-science-and-technology", ne: "International Economy and Trade (Bachelor's Program)", nz: "国际经济与贸易本科项目", d: "bachelor", c: "business", l: "E", a: true, v: "facts", ps: "stale" },
  { s: "gap-wave8-njust-mechanical-engineering-bachelor-bachelor", u: "nanjing-university-of-science-and-technology", ne: "Mechanical Engineering (Bachelor's Program)", nz: "机械工程本科项目", d: "bachelor", c: "engineering", l: "E", a: true, v: "facts", ps: "stale" },
  { s: "gap-wave8-njust-nanomaterials-nanotechnology-bachelor-bachelor", u: "nanjing-university-of-science-and-technology", ne: "Nanomaterials and Nanotechnology (Bachelor's Program)", nz: "纳米材料与技术本科项目", d: "bachelor", c: "engineering", l: "E", a: true, v: "facts", ps: "stale" },
  { s: "gap-wave8-njust-software-engineering-bachelor-bachelor", u: "nanjing-university-of-science-and-technology", ne: "Software Engineering (Bachelor's Program)", nz: "软件工程本科项目", d: "bachelor", c: "engineering", l: "E", a: true, v: "facts", ps: "stale" },
  { s: "hainan-university-crop-science-master", u: "hainan-university", ne: "Crop Science", nz: "作物学", d: "master", c: "science", l: "E", v: "identity", ps: "stale" },
  { s: "hainan-university-hotel-management-bachelor", u: "hainan-university", ne: "Hotel Management", nz: "酒店管理", d: "bachelor", c: "business", l: "E", v: "identity", ps: "stale" },
  { s: "harbin-engineering-university-artificial-intelligence-bachelor", u: "harbin-engineering-university", ne: "Artificial Intelligence", nz: "人工智能", d: "bachelor", c: "art-design", l: "EC", m: 48, v: "facts", ps: "stale" },
  { s: "harbin-engineering-university-civil-engineering-double-degree-bachelor", u: "harbin-engineering-university", ne: "Civil Engineering (Double Degree)", nz: "土木工程（双学位）", d: "bachelor", c: "engineering", l: "EC", m: 48, v: "facts", ps: "stale" },
  { s: "harbin-engineering-university-computer-science-and-technology-bachelor", u: "harbin-engineering-university", ne: "Computer Science and Technology", nz: "计算机科学与技术", d: "bachelor", c: "engineering", l: "EC", m: 48, v: "facts", ps: "stale" },
  { s: "hebei-university-of-technology-electrical-engineering-master", u: "hebei-university-of-technology", ne: "Electrical Engineering", nz: "Electrical Engineering", d: "master", c: "engineering", l: "E", a: true, v: "identity", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "other", va: "2026-07-27", fee: 600 } },
  { s: "hebei-university-of-technology-information-and-communication-engineering", u: "hebei-university-of-technology", ne: "Information and Communication Engineering", nz: "Information and Communication Engineering", d: "master", c: "engineering", l: "E", a: true, v: "identity", ps: "stale", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "other", va: "2026-07-27", fee: 600 } },
  { s: "hefei-university-of-technology-computer-science-and-technology-master", u: "hefei-university-of-technology", ne: "Computer Science and Technology", nz: "计算机科学与技术", d: "master", c: "engineering", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "hefei-university-of-technology-mechanical-engineering-master", u: "hefei-university-of-technology", ne: "Mechanical Engineering", nz: "机械工程", d: "master", c: "engineering", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "hohai-university-civil-engineering-master", u: "hohai-university", ne: "Civil Engineering", nz: "土木工程", d: "master", c: "engineering", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "hohai-university-hydraulic-engineering-master", u: "hohai-university", ne: "Hydraulic Engineering", nz: "水利工程", d: "master", c: "engineering", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "huazhong-agricultural-university-animal-genetics-and-breeding-master", u: "huazhong-agricultural-university", ne: "Animal Genetics and Breeding", nz: "动物遗传育种与繁殖", d: "master", c: "other", l: "EC", a: true, v: "identity", ps: "stale" },
  { s: "huazhong-agricultural-university-crop-cultivation-and-farming-system-mas", u: "huazhong-agricultural-university", ne: "Crop Cultivation and Farming System", nz: "作物栽培学与耕作学", d: "master", c: "science", l: "EC", a: true, v: "identity", ps: "stale" },
  { s: "huazhong-university-of-science-and-technology-bachelor-of-telecommunicat", u: "huazhong-university-of-science-and-technology", ne: "Bachelor of Telecommunication Engineering", nz: "通信工程（英文授课本科）", d: "bachelor", c: "engineering", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "huazhong-university-of-science-and-technology-master-s-program-in-comput", u: "huazhong-university-of-science-and-technology", ne: "Master's Program in Computer Science and Technology", nz: "计算机科学与技术（英文授课硕士）", d: "master", c: "engineering", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "jiangsu-university-csca-international-english-standard-pre-university-foundation", u: "jiangsu-university", ne: "CSCA International English Standard Pre-university", nz: "CSCA国际英文标准预科", d: "foundation", c: "other", l: "E", a: true, v: "facts", ps: "stale" },
  { s: "jiangsu-university-juris-master-master", u: "jiangsu-university", ne: "Juris Master", nz: "法律硕士", d: "master", c: "law-ir", l: "CE", m: 36, a: true, v: "facts", ps: "stale" },
  { s: "jiangsu-university-pedagogy-master", u: "jiangsu-university", ne: "Pedagogy", nz: "教育学", d: "master", c: "humanities", l: "CE", m: 36, a: true, v: "facts", ps: "stale" },
  { s: "jiangxi-normal-university-business-administration-english-bachelor", u: "jiangxi-normal-university", ne: "Business Administration", nz: "工商管理", d: "bachelor", c: "business", l: "E", m: 48, v: "facts", ps: "stale" },
  { s: "jiangxi-normal-university-computer-science-and-technology-english-bachelor", u: "jiangxi-normal-university", ne: "Computer Science and Technology", nz: "计算机科学与技术", d: "bachelor", c: "engineering", l: "E", m: 48, v: "facts", ps: "stale" },
  { s: "jiangxi-normal-university-international-economics-and-trade-english-bachelor", u: "jiangxi-normal-university", ne: "International Economics and Trade", nz: "国际经济与贸易", d: "bachelor", c: "business", l: "E", m: 48, v: "facts", ps: "stale" },
  { s: "jilin-university-clinical-medicine-mbbs-bachelor", u: "jilin-university", ne: "Clinical Medicine (MBBS)", nz: "Clinical Medicine (MBBS)", d: "bachelor", c: "medicine", l: "E", v: "identity", ps: "stale" },
  { s: "jilin-university-vehicle-engineering-bachelor", u: "jilin-university", ne: "Vehicle Engineering", nz: "Vehicle Engineering", d: "bachelor", c: "engineering", l: "E", v: "identity", ps: "stale" },
  { s: "nanchang-university-clinical-medicine-bachelor", u: "nanchang-university", ne: "Clinical Medicine", nz: "临床医学", d: "bachelor", c: "medicine", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "nanjing-normal-university-international-economics-and-trade-bachelor", u: "nanjing-normal-university", ne: "International Economics and Trade", nz: "国际经济与贸易（英文授课）", d: "bachelor", c: "business", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "nanjing-normal-university-master-s-program-in-chemistry-master", u: "nanjing-normal-university", ne: "Master's Program in Chemistry", nz: "化学（英文授课硕士）", d: "master", c: "science", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "nanjing-normal-university-master-s-program-in-human-geography-master", u: "nanjing-normal-university", ne: "Master's Program in Human Geography", nz: "人文地理学（英文授课硕士）", d: "master", c: "science", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "nanjing-university-of-aeronautics-and-astronautics-aerospace-engineering", u: "nanjing-university-of-aeronautics-and-astronautics", ne: "Aerospace Engineering", nz: "航空航天工程", d: "bachelor", c: "engineering", l: "E", a: true, v: "identity", ps: "stale" },
  { s: "nanjing-university-of-aeronautics-and-astronautics-international-busines", u: "nanjing-university-of-aeronautics-and-astronautics", ne: "International Business", nz: "国际商务", d: "bachelor", c: "business", l: "E", a: true, v: "identity", ps: "stale" },
]

export const PROGRAM_DETAIL_SHARD_9: Record<string, ProgramDetails> = Object.fromEntries(
  FACTS.map((f): [string, ProgramDetails] => [f.s, build(f)]),
)
