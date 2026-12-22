import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 10 (61 programmes): remaining official, not-yet-covered
 * English-taught and bilingual programmes at universities whose slug starts with
 * h–n (Nanjing University of Information Science and Technology, Nanjing University
 * of Posts and Telecommunications, Nanjing University of Science and Technology,
 * North China Electric Power University, Northeast Agricultural University,
 * Northeast Forestry University, Northeastern University, Northwest A&F University,
 * and Northwestern Polytechnical University).
 *
 * Every statement is derived from content/data/programs.json, universities.json and
 * admission-cycles.json. Facts (teaching language, duration, language thresholds,
 * cycle status, batch deadlines, tuition, fees, deposit, accommodation, health
 * insurance, and CSC marker status) are carried in the FACTS table and verified
 * NPU builder constants below exactly as recorded. Course lists, faculty names,
 * deadlines and fees that the verified records do not contain are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })

type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type NpuKind = 'doc-csc' | 'doc' | 'mas-csc' | 'mas'
type Cycle = {
  ay: string
  st: string
  ds: string
  it: string
  va: string
  op?: string
  cl?: string
  tu?: [number, string, string]
  fee?: number
}
type Fact = {
  s: string
  u: string
  ne: string
  nz?: string
  d: Degree
  c: string
  l: string
  m?: number
  a?: boolean
  v: string
  npu?: NpuKind
  cy?: Cycle
}

const UNIS: Record<string, LocalizedText> = {
  nuisat: t("Nanjing University of Information Science and Technology", "南京信息工程大学"),
  nupat: t("Nanjing University of Posts and Telecommunications", "南京邮电大学"),
  nusat: t("Nanjing University of Science and Technology", "南京理工大学"),
  ncepu: t("North China Electric Power University", "华北电力大学"),
  nau: t("Northeast Agricultural University", "东北农业大学"),
  nfu: t("Northeast Forestry University", "东北林业大学"),
  nuc: t("Northeastern University", "东北大学"),
  naafu: t("Northwest A&F University", "西北农林科技大学"),
  npu: t("Northwestern Polytechnical University", "西北工业大学"),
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

const INTAKE: Record<string, LocalizedText> = {
  autumn: t('autumn', '秋季'),
  spring: t('spring', '春季'),
  other: t('other-intake', '其他'),
}

const PERIOD: Record<string, LocalizedText> = {
  program: t('for the whole programme', '全项目合计'),
  semester: t('per semester', '每学期'),
  'academic-year': t('per academic year', '每学年'),
  month: t('per month', '每月'),
  other: t('(billing period not stated)', '（计费周期未载明）'),
}

const NPU_LANG_POLICY = t(
  'Catalogue teaching language: English. Official 2027–2028 language benchmarks recorded for this programme: IELTS Academic overall 6.5 or above (no less than 5.5 in each element); TOEFL 85 or above (MyBest Scores, iBT Home Edition, Essentials and DI code C317 accepted); Duolingo English Test 120 or above; or PTE Academic 58 or above. Exemptions apply to English native speakers applying for English-medium majors and Chinese native speakers applying for Chinese-medium majors; certificates and exemptions are tied to the selected teaching medium.',
  '目录标注授课语言：英文。本项目2027—2028学年官方记录的语言要求：雅思学术类总分6.5及以上（单项不低于5.5）；托福85分及以上（接受MyBest拼分、iBT居家版、Essentials及DI代码C317）；多邻国英语测试120分及以上；或PTE学术类58分及以上。英语母语申请英文授课专业、中文母语申请中文授课专业者可按规定豁免；语言证书与豁免资格均与所选授课语言绑定。',
)

const NPU_BATCH_NOTE = t(
  'Application batches (all times GMT+8): Batch 1 runs 1 November to 31 December 2026 (17:00); Batch 2 runs 1 January to 28 February 2027 (17:00); Batch 3 runs 1 March to 31 March 2027 (17:00); Batch 4 runs 1 April to 30 April 2027 (17:00). Submissions after each batch cutoff roll into the next batch; submissions after 30 April 2027 (17:00) are treated as withdrawn. The CSC Type B scholarship deadline is 28 February 2027 (17:00).',
  '申请批次（均为GMT+8北京时间）：第一批2026年11月1日至12月31日17:00；第二批2027年1月1日至2月28日17:00；第三批2027年3月1日至3月31日17:00；第四批2027年4月1日至4月30日17:00。逾期自动顺延至下一批次，2027年4月30日17:00后提交视为放弃。CSC B类奖学金截止时间为2027年2月28日17:00。',
)

const NPU_PORTAL_NOTE = t(
  'The NPU online application portal is the only acceptable application gate. A non-refundable application fee of CNY 600 (about USD 90) must be paid after completing the online application to validate it.',
  '西北工业大学网上申请系统为唯一受理渠道。完成线上申请后须缴纳不予退还的申请费600元（约90美元），申请方可生效。',
)

const NPU_DEPOSIT_NOTE = t(
  'Pre-admitted candidates must pay a CNY 3,000 initial fee / registration deposit. It is refunded in a lump sum after completing registration (expected in December of the same year), provided the student maintains active student status at the time of refund.',
  '预录取申请者须缴纳3,000元初始费/报到押金。完成报到注册后（预计当年12月）在保持在校学籍的前提下一次性退还。',
)

const NPU_REG_NOTE = t(
  'Fall semester intake only. Online registration is expected in early August 2027 and on-site registration around late August 2027 (exact dates are given in the admission notice and official email); failing to register on time without a valid reason cancels admission and any scholarship.',
  '仅限秋季学期入学。线上注册预计在2027年8月上旬，现场报到预计在2027年8月下旬（具体日期以录取通知书和官方邮件为准）；无正当理由未按时注册者将取消录取及奖学金资格。',
)

const NPU_FEES_DOC = t(
  'Fee structure recorded for PhD programmes (for non-full-scholarship students, tuition and accommodation are payable annually): English-medium tuition CNY 42,000/year (Chinese-medium reference: CNY 38,000/year); health insurance CNY 800–1,800/year; accommodation CNY 7,200/year (double room) or CNY 10,800/year (single room).',
  '博士项目记录的费用标准（非全额奖学金学生学费与住宿费按年缴纳）：英文授课学费42,000元/年（中文授课参考：38,000元/年）；医疗保险800—1,800元/年；住宿费7,200元/年（双人间）或10,800元/年（单人间）。',
)

const NPU_FEES_MAS = t(
  'Fee structure recorded for master’s programmes (for non-full-scholarship students, tuition and accommodation are payable annually): English-medium tuition CNY 33,000/year (Chinese-medium reference: CNY 30,000/year); health insurance CNY 800–1,800/year; accommodation CNY 7,200/year (double room).',
  '硕士项目记录的费用标准（非全额奖学金学生学费与住宿费按年缴纳）：英文授课学费33,000元/年（中文授课参考：30,000元/年）；医疗保险800—1,800元/年；住宿费7,200元/年（双人间）。',
)

const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

const langs = (code: string): LocalizedText =>
  code.includes('E') && code.includes('C')
    ? t('English and Chinese', '英文和中文')
    : code.includes('E')
      ? t('English', '英文')
      : t('Chinese', '中文')

const yearsText = (m: number): string => String(m / 12)

const durationLabel = (m: number): LocalizedText =>
  m % 6 === 0
    ? t(m + '-month (' + yearsText(m) + '-year)', m + '个月（' + yearsText(m) + '年）')
    : t(m + '-month', m + '个月')

const durationNoun = (m: number): LocalizedText =>
  m % 6 === 0
    ? t(m + ' months (' + yearsText(m) + ' years)', m + '个月（' + yearsText(m) + '年）')
    : t(m + ' months', m + '个月')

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
  if (c.ds === 'published' && c.op && c.cl) {
    en =
      'The ' +
      c.ay +
      ' ' +
      it.en +
      ' admission-cycle row records an official application window from ' +
      c.op +
      ' to ' +
      c.cl +
      '; confirm active status and batch cutoffs on the official page before applying.'
    zh =
      '本页' +
      c.ay +
      '学年' +
      it.zh +
      '批次记录了官方申请时间窗口（' +
      c.op +
      '至' +
      c.cl +
      '）；申请前请到官方页面核对批次与开放状态。'
  } else if (c.ds === 'published') {
    en =
      'The ' +
      c.ay +
      ' ' +
      it.en +
      ' admission-cycle row records an official application window; re-check it on the official page before applying.'
    zh = '本页' + c.ay + '学年' + it.zh + '批次记录了官方申请时间窗口；申请前请到官方页面再次核对。'
  } else if (c.ds === 'previous-cycle-reference') {
    en = 'Only a previous-cycle (' + c.ay + ') reference is on record; treat it as historical, not as dates for the next intake.'
    zh = '记录中仅有往届（' + c.ay + '学年）参考信息，应视为历史资料，而非下一届的申请日期。'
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
    en +=
      ' Tuition on record: CNY ' +
      fmt(n) +
      ' ' +
      p.en +
      ' (' +
      (confirmed ? 'marked confirmed' : 'a reference figure, not a confirmed quote') +
      ').'
    zh += '记录学费：' + p.zh + fmt(n) + '元（' + (confirmed ? '已确认' : '仅供参考，非确认报价') + '）。'
  }
  if (c.fee != null) {
    en += ' Application fee on record: CNY ' + fmt(c.fee) + '.'
    zh += '记录申请费：' + fmt(c.fee) + '元。'
  }
  return t(en, zh)
}

function langPolicy(f: Fact): LocalizedText {
  if (f.npu) return NPU_LANG_POLICY
  const both = f.l.includes('E') && f.l.includes('C')
  const enBase = both
    ? 'Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.'
    : f.l.includes('E')
      ? 'Catalogue teaching language: English.'
      : 'Catalogue teaching language: Chinese.'
  const zhBase = both
    ? '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。'
    : f.l.includes('E')
      ? '目录标注授课语言：英文。'
      : '目录标注授课语言：中文。'
  const what = both ? t('language-test', '语言考试') : f.l.includes('E') ? t('English-proficiency', '英语水平') : t('HSK', 'HSK')
  return t(
    enBase + ' No ' + what.en + ' threshold is recorded for this programme; confirm the accepted tests and scores on the official page.',
    zhBase + '本项目记录中未载明' + what.zh + '门槛；认可的考试及分数请以官方页面为准。',
  )
}

function build(f: Fact): ProgramDetails {
  const uni = UNIS[f.u]
  const deg = DEGREE[f.d]
  const disc = DISCIPLINE[f.c] ?? DISCIPLINE.other
  const lang = langs(f.l)
  const nameZh = f.nz ?? f.ne
  const dur = f.m != null ? durationLabel(f.m) : null
  const article = dur && /^(8|11|18)/.test(dur.en ?? '') ? 'an' : 'a'
  const cycle = cycleText(f)

  let cscEn = ''
  let cscZh = ''
  let isDoc = false
  if (f.npu) {
    isDoc = f.npu === 'doc-csc' || f.npu === 'doc'
    const hasCsc = f.npu === 'doc-csc' || f.npu === 'mas-csc'
    cscEn = hasCsc
      ? ' This official major row carries the CSC-Chinese University Program marker; self-supported, NPU President Scholarship and Xi’an Belt and Road International Student Scholarship applicants may also apply.'
      : ' This official major row does not carry the CSC-Chinese University Program marker; self-supported, NPU President Scholarship and Xi’an Belt and Road International Student Scholarship applicants may apply.'
    cscZh = hasCsc
      ? '该官方专业条目带有CSC中国政府奖学金高校研究生项目标识；自费、西北工业大学校长奖学金及西安“一带一路”留学生奖学金申请者亦可申请。'
      : '该官方专业条目未标注CSC中国政府奖学金高校研究生项目标识；自费、西北工业大学校长奖学金及西安“一带一路”留学生奖学金申请者仍可申请。'
  }

  const overview = t(
    f.ne +
      ' is ' +
      article +
      ' ' +
      (dur ? dur.en + ' ' : '') +
      deg.tag.en +
      ' programme offered by ' +
      uni.en +
      '. The catalogue lists ' +
      lang.en +
      ' as the teaching language and files it under ' +
      disc.en +
      '. ' +
      (dur ? '' : 'The verified record does not state a standard duration; confirm it on the official page. ') +
      cycle.en +
      cscEn,
    nameZh +
      '是' +
      uni.zh +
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
      cscZh,
  )

  const eligibility: LocalizedText[] = []
  if (deg.prior) eligibility.push(deg.prior)
  eligibility.push(
    t(
      'Nationality, age, health, financial and prior-qualification rules are set by the university’s own notice; none of them are reproduced in full in the verified record for this programme.',
      '国籍、年龄、健康、经济能力及前置学历等具体规则由学校招生简章规定；已核实记录未完整转载本项目的这些条件。',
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
  if (f.npu) {
    eligibility.push(
      t(
        'Language certificates and exemptions are tied strictly to the selected teaching medium. The CSC Type B scholarship cutoff is 28 February 2027 (17:00 GMT+8), and overall applications close 30 April 2027 (17:00 GMT+8).',
        '语言证书与豁免条件均与所选授课语言绑定。CSC B类奖学金截止时间为2027年2月28日17:00（GMT+8），整体申请截止时间为2027年4月30日17:00（GMT+8）。',
      ),
    )
  }

  const materials: LocalizedText[] = f.npu
    ? [
        NPU_PORTAL_NOTE,
        NPU_BATCH_NOTE,
        NPU_DEPOSIT_NOTE,
        isDoc ? NPU_FEES_DOC : NPU_FEES_MAS,
        t(
          'The verified record does not list every required upload document; consult the linked official NPU programme page and admission guide for the full checklist.',
          '已核实记录未逐项列出所需上传材料；完整清单请以本页链接的西北工业大学官方专业页面及招生简章为准。',
        ),
      ]
    : [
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

  const highlights: LocalizedText[] = [
    t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'),
    dur
      ? t('Standard duration on record: ' + durationNoun(f.m ?? 0).en + '.', '记录的标准学制：' + durationNoun(f.m ?? 0).zh + '。')
      : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'),
  ]
  if (f.npu) {
    highlights.push(NPU_REG_NOTE)
    highlights.push(
      f.npu === 'doc-csc' || f.npu === 'mas-csc'
        ? t(
            'Official catalogue funding scope: carries the CSC-Chinese University Program marker; also open to self-supported, NPU President Scholarship and Xi’an Belt and Road International Student Scholarship applicants.',
            '官方目录资助范围：标注CSC中国政府奖学金高校研究生项目标识；同时面向自费、西北工业大学校长奖学金及西安“一带一路”留学生奖学金申请者开放。',
          )
        : t(
            'Official catalogue funding scope: does not carry the CSC-Chinese University Program marker; open to self-supported, NPU President Scholarship and Xi’an Belt and Road International Student Scholarship applicants.',
            '官方目录资助范围：未标注CSC中国政府奖学金高校研究生项目标识；面向自费、西北工业大学校长奖学金及西安“一带一路”留学生奖学金申请者开放。',
          ),
    )
  }
  highlights.push(VERIFY[f.v] ?? VERIFY.none, NO_COURSE_LIST)

  return {
    faculty: t(
      uni.en + ' (the specific school or department is not named in the verified record)',
      uni.zh + '（已核实记录未注明具体学院或系所）',
    ),
    overview,
    qualification: deg.qual,
    studyMode: 'full-time',
    languagePolicy: langPolicy(f),
    curriculumHighlights: highlights,
    eligibility,
    applicationMaterials: materials,
  }
}

const FACTS: Fact[] = [
  { s: "nanjing-university-of-information-science-and-technology-atmospheric-sci", u: "nuisat", ne: "Atmospheric Science", nz: "大气科学", d: "bachelor", c: "science", l: "E", a: true, v: "identity" },
  { s: "nanjing-university-of-information-science-and-technology-computer-scienc", u: "nuisat", ne: "Computer Science and Technology", nz: "计算机科学与技术", d: "bachelor", c: "engineering", l: "E", m: 48, a: true, v: "facts" },
  { s: "nanjing-university-of-posts-and-telecommunications-computer-science-and-", u: "nupat", ne: "Computer Science and Technology", nz: "计算机科学与技术", d: "master", c: "engineering", l: "E", a: true, v: "identity" },
  { s: "nanjing-university-of-posts-and-telecommunications-information-and-commu", u: "nupat", ne: "Information and Communication Engineering", nz: "信息与通信工程", d: "master", c: "engineering", l: "E", a: true, v: "identity" },
  { s: "nanjing-university-of-science-and-technology-computer-science-and-techno", u: "nusat", ne: "Computer Science and Technology", nz: "计算机科学与技术", d: "master", c: "engineering", l: "E", a: true, v: "identity" },
  { s: "nanjing-university-of-science-and-technology-mechanical-engineering-mast", u: "nusat", ne: "Mechanical Engineering", nz: "机械工程", d: "master", c: "engineering", l: "E", a: true, v: "identity" },
  { s: "north-china-electric-power-university-electrical-engineering-and-its-aut", u: "ncepu", ne: "Electrical Engineering and Its Automation", d: "bachelor", c: "engineering", l: "E", v: "identity" },
  { s: "north-china-electric-power-university-energy-and-power-engineering-bache", u: "ncepu", ne: "Energy and Power Engineering", d: "bachelor", c: "engineering", l: "E", v: "identity" },
  { s: "northeast-agricultural-university-clinical-veterinary-medicine-doctorate", u: "nau", ne: "Clinical Veterinary Medicine", d: "doctorate", c: "medicine", l: "E", v: "identity" },
  { s: "northeast-forestry-university-international-economics-and-trade-bachelor", u: "nfu", ne: "International Economics and Trade", nz: "国际经济与贸易", d: "bachelor", c: "business", l: "EC", v: "identity", cy: { ay: "2026-2027", st: "stale", ds: "not-announced", it: "other", va: "2026-07-27", fee: 400 } },
  { s: "northeastern-university-china-software-engineering-bachelor", u: "nuc", ne: "Software Engineering", d: "bachelor", c: "engineering", l: "E", v: "identity" },
  { s: "northwest-a-and-f-university-crop-cultivation-and-farming-system-master", u: "naafu", ne: "Crop Cultivation and Farming System", nz: "作物栽培学与耕作学", d: "master", c: "science", l: "E", a: true, v: "identity" },
  { s: "northwest-a-and-f-university-fruit-science-master", u: "naafu", ne: "Fruit Science", nz: "果树学", d: "master", c: "science", l: "E", a: true, v: "identity" },
  { s: "northwest-a-and-f-university-plant-genetics-breeding-master", u: "naafu", ne: "Plant Genetics Breeding", nz: "作物遗传育种", d: "master", c: "other", l: "E", a: true, v: "identity" },
  { s: "northwestern-polytechnical-university-aerospace-engineering-bachelor", u: "npu", ne: "Aerospace Engineering", d: "bachelor", c: "engineering", l: "E", a: true, v: "identity" },
  { s: "northwestern-polytechnical-university-computer-science-and-technology-ba", u: "npu", ne: "Computer Science and Technology", d: "bachelor", c: "engineering", l: "E", a: true, v: "identity" },
  { s: "northwestern-polytechnical-university-mechanical-engineering-bachelor", u: "npu", ne: "Mechanical Engineering", d: "bachelor", c: "engineering", l: "E", a: true, v: "identity" },
  { s: "npu-doctorate-102b6daa5e0b", u: "npu", ne: "Business Administration", nz: "工商管理", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-161e4720f4cc", u: "npu", ne: "Fluid Mechanics", nz: "流体力学", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-2e1bd47edbe5", u: "npu", ne: "Mathematics", nz: "数学", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-3843bb16b7d0", u: "npu", ne: "Materials Science", nz: "材料学", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-3f1596d09503", u: "npu", ne: "Design Science", nz: "设计学", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-5308addbced1", u: "npu", ne: "Biomedical Engineering", nz: "生物医学工程", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-5554b2eb06d0", u: "npu", ne: "Software Engineering", nz: "软件工程", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-7505e9f2fb9b", u: "npu", ne: "Control Science and Engineering", nz: "控制科学与工程", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-9787a8aa799f", u: "npu", ne: "Optical Engineering", nz: "光学工程", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-9c88bf8a0271", u: "npu", ne: "Materials Science", nz: "材料学", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-adff96b88088", u: "npu", ne: "Aircraft Structures and Airworthiness Technology", nz: "航空器结构与适航技术", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-b064f39868ee", u: "npu", ne: "Electronics Science and Technology", nz: "电子科学与技术", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-d00e6870a6ef", u: "npu", ne: "Chemistry", nz: "化学", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-d75fe18de811", u: "npu", ne: "Biomedical Engineering", nz: "生物医学工程", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-dc3ad7ab497a", u: "npu", ne: "Electrical Engineering", nz: "电气工程", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-decc4650b1e9", u: "npu", ne: "Mechanics", nz: "力学", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-e6423b633842", u: "npu", ne: "Aeronautical and Astronautical Science and Technology", nz: "航空宇航科学与技术", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-doctorate-f6fb656b35d3", u: "npu", ne: "Naval Architecture and Ocean Engineering", nz: "船舶与海洋工程", d: "doctorate", c: "other", l: "E", m: 48, a: true, v: "facts", npu: "doc-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [42000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-0089114c5de8", u: "npu", ne: "Condensed Matter Physics", nz: "凝聚态物理", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-01bf5c88bbaa", u: "npu", ne: "Applied Economics", nz: "应用经济学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-0872ba9671c5", u: "npu", ne: "Applied Chemistry", nz: "应用化学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-32839edf6310", u: "npu", ne: "Optics", nz: "光学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-3da7783abd6c", u: "npu", ne: "Design Science", nz: "设计学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-437112c7cf51", u: "npu", ne: "Optical Engineering", nz: "光学工程", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-4c67fe25f39c", u: "npu", ne: "Materials Science", nz: "材料学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-5077e283acc5", u: "npu", ne: "Aircraft Structures and Airworthiness Technology", nz: "航空器结构与适航技术", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-674af1ddfa80", u: "npu", ne: "Materials Physics and Chemistry", nz: "材料物理与化学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-6e7289c7b79d", u: "npu", ne: "English Language and Literature", nz: "英语语言文学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-719e81797074", u: "npu", ne: "Chemical Technology", nz: "化学工艺", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-75309885d57e", u: "npu", ne: "Electrical Engineering", nz: "电气工程", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-8b66febf8a1c", u: "npu", ne: "Polymer chemistry and physics", nz: "高分子化学与物理", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-91efa35c0149", u: "npu", ne: "Biomedical Engineering", nz: "生物医学工程", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-9529de8861c8", u: "npu", ne: "Biomedical Engineering", nz: "生物医学工程", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-9c580102f771", u: "npu", ne: "Mechanical Engineering", nz: "机械工程", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-9f0295adce92", u: "npu", ne: "Aeronautical and Astronautical Science and Technology", nz: "航空宇航科学与技术", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-b5a2225dc293", u: "npu", ne: "Foreign Linguistics and Applied Linguistics", nz: "外国语言学及应用语言学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-cdf086101ddb", u: "npu", ne: "Organic chemistry", nz: "有机化学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-d1056cd69027", u: "npu", ne: "Public Administration", nz: "公共管理", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-d5574391b510", u: "npu", ne: "Information and Communication Engineering", nz: "信息与通信工程", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-d717036ce1f6", u: "npu", ne: "Electronics Science and Technology", nz: "电子科学与技术", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-d798df00699a", u: "npu", ne: "Management Science and Engineering", nz: "管理科学与工程", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-e42bee352deb", u: "npu", ne: "Business Administration", nz: "工商管理", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-e621aef02494", u: "npu", ne: "Materials Science", nz: "材料学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
  { s: "npu-master-ee1acf2bc288", u: "npu", ne: "Fluid Mechanics", nz: "流体力学", d: "master", c: "other", l: "E", m: 30, a: true, v: "facts", npu: "mas-csc", cy: { ay: "2027-2028", st: "verified", ds: "published", it: "autumn", va: "2026-10-13", op: "2026-11-01", cl: "2027-04-30", tu: [33000, "academic-year", "confirmed"], fee: 600 } },
]

export const PROGRAM_DETAIL_SHARD_10: Record<string, ProgramDetails> = Object.fromEntries(
  FACTS.map((f): [string, ProgramDetails] => [f.s, build(f)]),
)
