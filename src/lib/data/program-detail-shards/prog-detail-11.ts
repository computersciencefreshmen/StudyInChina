import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 11 (62 programmes): official, not-yet-covered English-taught
 * (and bilingual English/Chinese) programmes at universities whose slug starts with
 * t-w, first 62 entries sorted ascending by programme slug (Taiyuan University of
 * Technology, Tiangong University, Tianjin Foreign Studies University, Tianjin
 * University, Tianjin University of Traditional Chinese Medicine, University of
 * Chinese Academy of Sciences, University of Jinan, University of Science and
 * Technology of China, University of Shanghai for Science and Technology, and
 * Wuhan University of Technology).
 *
 * Every statement is derived strictly from content/data/programs.json,
 * universities.json and admission-cycles.json (including Tianjin University
 * 2027-2028 doctoral supplementaryDetails recorded directly in programs.json).
 * Course lists, unconfirmed deadlines and fees absent from the verified records
 * are never invented; the bilingual copy states clearly what is and is not on record.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })

type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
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
  nk?: string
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
  ps: string
  pv?: string
  fi?: number
  cy?: Cycle
}

const UNIS: Record<string, LocalizedText> = {
  'taiyuan-university-of-technology': t('Taiyuan University of Technology', '太原理工大学'),
  'tiangong-university': t('Tiangong University', '天津工业大学'),
  'tianjin-foreign-studies-university': t('Tianjin Foreign Studies University', '天津外国语大学'),
  'tianjin-university': t('Tianjin University', '天津大学'),
  'tianjin-university-of-traditional-chinese-medicine': t('Tianjin University of Traditional Chinese Medicine', '天津中医药大学'),
  'university-of-chinese-academy-of-sciences': t('University of Chinese Academy of Sciences', '中国科学院大学'),
  'university-of-jinan': t('University of Jinan', '济南大学'),
  'university-of-science-and-technology-of-china': t('University of Science and Technology of China', '中国科学技术大学'),
  'university-of-shanghai-for-science-and-technology': t('University of Shanghai for Science and Technology', '上海理工大学'),
  'wuhan-university-of-technology': t('Wuhan University of Technology', '武汉理工大学'),
}

const TJU_FACULTIES: LocalizedText[] = [
  t('Institute of Molecular Aggregation Science', '分子聚集态科学研究院'),
  t('School of Architecture', '建筑学院'),
  t('School of Artificial Intelligence', '人工智能学院'),
  t('School of Civil Engineering', '建筑工程学院'),
  t('School of Computer Software', '软件学院'),
  t('School of Cybersecurity', '网络安全学院'),
  t('School of Earth System Science', '地球系统科学学院'),
  t('School of Electrical and Information Engineering', '电气自动化与信息工程学院'),
  t('School of Energy', '能源学院'),
  t('School of Environmental Science and Engineering', '环境科学与工程学院'),
  t('School of Materials Science and Engineering', '材料科学与工程学院'),
  t('School of Mechanical Engineering', '机械工程学院'),
  t('School of Microelectronics', '微电子学院'),
  t('School of Pharmaceutical Science and Technology', '药物科学与技术学院'),
  t('School of Precision Instrument and Opto-electronics Engineering', '精密仪器与光电子工程学院'),
]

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
    qual: t('Non-degree language study; no degree is awarded according to the catalogue category.', '非学历语言学习项目；按目录类别不授予学位。'),
    prior: null,
  },
  foundation: {
    tag: t('non-degree foundation', '非学历预科'),
    qual: t('Non-degree foundation / pre-university study; no degree is awarded according to the catalogue category.', '非学历预科/基础阶段项目；按目录类别不授予学位。'),
    prior: null,
  },
  other: {
    tag: t('non-degree', '非学历'),
    qual: t('Non-degree study; the verified record does not state a qualification awarded.', '非学历项目；已核实记录未载明授予何种证书。'),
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

const CYCLE_NOTES: Record<string, LocalizedText> = {
  TGU_CL: t(
    'The official source explicitly lists Chinese Language for international applicants with teaching language recorded as English, duration of 4 academic years, and a verified deadline of 2026-03-01 (confirm whether a newer cycle has opened).',
    '官方来源明确列出面向国际申请人的汉语言本科项目，授课语言标注为英文（English），学制4学年，已核实截止日期为2026-03-01（请确认最新批次是否已开放）。',
  ),
  USTC_MBA: t(
    'USTC officially offers this English-taught MBA to eligible non-Chinese professionals through a two-year 1+1 model. The recorded university-stage deadline of 2026-02-15 is closed; the cycle note records a full scholarship arrangement.',
    '中国科学技术大学官方面向符合条件的非中国籍职业人士开设该英文MBA，采用两年“1+1”培养模式。记录的校内申请截止日期2026-02-15已关闭；批次说明记载其配套全额奖学金安排。',
  ),
  TJU_PHD: t(
    'Self-funded / general application window: 2026-09-30 to 2027-05-31 (CSC Type B applicants must wait for the 2027 scholarship guide before applying). Application fee: CNY 500, paid after admission (waived for CSC recipients). Recorded tuition is a reference figure; the official admission notice governs. Autumn registration is normally late August or early September, with original degree certificate and official authentication checked at enrolment. Accidental injury and hospitalisation medical insurance: CNY 800 per academic year.',
    '自费/普通申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者须待学校发布2027年奖学金招生简章后再申请）。报名费500元，录取后缴纳（中国政府奖学金获得者免缴）；记录学费仅供参考，具体以正式录取通知书为准。秋季注册通常在8月底或9月初，报到时须复核学位证原件及官方认证件原件。意外伤害及住院医疗保险费：800元/学年。',
  ),
}

const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

const langs = (code: string): LocalizedText =>
  code.includes('E') && code.includes('C')
    ? t('English and Chinese', '英文和中文')
    : code.includes('E')
      ? t('English', '英文')
      : t('Chinese', '中文')

const durationLabel = (m: number): LocalizedText =>
  m % 12 === 0
    ? t(m + '-month (' + m / 12 + '-year)', m + '个月（' + m / 12 + '年）')
    : t(m + '-month', m + '个月')

const durationNoun = (m: number): LocalizedText =>
  m % 12 === 0
    ? t(m + ' months (' + m / 12 + ' years)', m + '个月（' + m / 12 + '年）')
    : t(m + ' months', m + '个月')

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
    if (c.op && c.cl) {
      en = 'The ' + c.ay + ' ' + it.en + ' admission-cycle row records an official application window from ' + c.op + ' to ' + c.cl + '; re-check the official page before applying.'
      zh = '本页' + c.ay + '学年' + it.zh + '批次记录的官方申请窗口为' + c.op + '至' + c.cl + '；申请前请到官方页面再次核对。'
    } else if (c.cl) {
      en = 'The ' + c.ay + ' ' + it.en + ' admission-cycle row records an official application closing date of ' + c.cl + '; it may already have closed, so re-check the official page before applying.'
      zh = '本页' + c.ay + '学年' + it.zh + '批次记录的官方申请截止日期为' + c.cl + '；该窗口可能已截止，申请前请到官方页面再次核对。'
    } else {
      en = 'The ' + c.ay + ' ' + it.en + ' admission-cycle row on this page records an official application window; re-check it on the official page before applying.'
      zh = '本页' + c.ay + '学年' + it.zh + '批次记录了官方申请时间窗口；申请前请到官方页面再次核对。'
    }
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
  const en = both
    ? 'Catalogue teaching languages: English and Chinese; the record does not say which courses use which language. No language-test threshold is recorded for this programme; confirm the accepted tests and scores on the official page.'
    : f.l.includes('E')
      ? 'Catalogue teaching language: English. No English-proficiency threshold is recorded for this programme; confirm the accepted tests and scores on the official page.'
      : 'Catalogue teaching language: Chinese. No HSK threshold is recorded for this programme; confirm the accepted tests and scores on the official page.'
  const zh = both
    ? '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。本项目记录中未载明语言考试门槛；认可的考试及分数请以官方页面为准。'
    : f.l.includes('E')
      ? '目录标注授课语言：英文。本项目记录中未载明英语水平门槛；认可的考试及分数请以官方页面为准。'
      : '目录标注授课语言：中文。本项目记录中未载明HSK门槛；认可的考试及分数请以官方页面为准。'
  return t(en, zh)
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
  const staleNoteEn = f.ps === 'stale' ? ' This programme entry is flagged as needing re-verification (last verified ' + (f.pv ?? 'date not stated') + ').' : ''
  const staleNoteZh = f.ps === 'stale' ? '本项目记录已标记为待重新核实（上次核实日期：' + (f.pv ?? '未载明') + '）。' : ''
  const overview = t(
    f.ne + ' is ' + article + ' ' + (dur ? dur.en + ' ' : '') + deg.tag.en + ' programme offered by ' + uni.en + '. The catalogue lists ' + lang.en + ' as the teaching language and files it under ' + disc.en + '. ' + (dur ? '' : 'The verified record does not state a standard duration; confirm it on the official page. ') + cycle.en + staleNoteEn,
    nameZh + '是' + uni.zh + '开设的' + (dur ? dur.zh : '') + deg.tag.zh + '项目。目录标注授课语言为' + lang.zh + '，学科归类为' + disc.zh + '。' + (dur ? '' : '已核实记录未载明标准学制，请以官方页面为准。') + cycle.zh + staleNoteZh,
  )
  const eligibility: LocalizedText[] = []
  if (deg.prior) eligibility.push(deg.prior)
  eligibility.push(
    t(
      'Nationality, age, health, financial and prior-qualification rules are set by the university’s own notice; none of them are reproduced in the verified record for this programme.',
      '国籍、年龄、健康、经济能力及前置学历等具体规则由学校招生简章规定；已核实记录未转载本项目的这些条件。',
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
  const note = f.cy?.nk ? CYCLE_NOTES[f.cy.nk] : undefined
  if (note) {
    materials.push(
      t('Note from the admission-cycle record: ' + (note.en ?? ''), '招生批次记录中的说明：' + (note.zh ?? '')),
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
        ? t('Standard duration on record: ' + durationNoun(f.m ?? 0).en + '.', '记录的标准学制：' + durationNoun(f.m ?? 0).zh + '。')
        : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'),
      VERIFY[f.v] ?? VERIFY.none,
      NO_COURSE_LIST,
    ],
    eligibility,
    applicationMaterials: materials,
  }
}

const TJU_PHD_QUAL = t(
  'Doctoral graduate degree (awarded upon completing the required curriculum, passing assessments and defending the dissertation).',
  '博士研究生学位（完成规定教学计划、考核合格并通过毕业论文答辩，经学位审查合格后授予）。',
)

const TJU_PHD_LANG = t(
  'English-taught doctoral entry requires IELTS 6.0 or above, or TOEFL 80 or above. Applicants from native English-speaking countries recognised by Tianjin University may apply for an exemption, and applicants whose master’s degree was fully taught in English may submit an official certificate of English-medium instruction instead of IELTS/TOEFL. Graduation requirement from the 2027 guide: all English-taught doctoral students must reach Level 3 of the International Chinese Language Standards before graduation.',
  '申请英文授课博士专业，英语水平须达到雅思6.0（含）或托福80分（含）以上；学校认定的英语母语国家申请者可申请豁免，硕士阶段全英文授课者可提供学校出具的英语授课证明代替雅思/托福。据2027年简章毕业语言要求，所有英文授课博士研究生须于毕业前达到《国际汉语能力标准》三级水平。',
)

const TJU_PHD_ELIG: LocalizedText[] = [
  t(
    'Non-Chinese citizen; applicants who were formerly Chinese citizens and later acquired foreign nationality are assessed under Ministry of Education Document No. 12 (2020).',
    '非中国籍公民；对原为中国公民、后加入外国国籍者，执行教育部教外函〔2020〕12号文件规定。',
  ),
  t(
    'Master’s degree holder, aged 40 or under, in good conduct and physical/mental health, willing to abide by Chinese laws and Tianjin University regulations.',
    '具有硕士学位，年龄不超过40周岁；品行良好、身心健康，愿意遵守中国法律法规及天津大学规章制度。',
  ),
  t(
    'English proficiency of IELTS 6.0+ or TOEFL 80+ (subject to the university’s recognised native-English or English-medium master’s exemptions above).',
    '达到雅思6.0或托福80分及以上（符合学校认定的英语母语或硕士全英文授课证明豁免条件的除外）。',
  ),
]

const TJU_PHD_MATS: LocalizedText[] = [
  t(
    'Original or notarised scans of all degree certificates starting from the bachelor’s level (prospective graduates submit a pre-graduation certificate and supply the final degree certificate/notarised scan after admission; upload in both the CSC and Tianjin University portals if applying for CSC).',
    '自本科阶段起的学历证书原件或公证原件扫描件（应届生提交预毕业证明，录取后补交最高学历证书原件或公证件；CSC申请人须在CSC系统和天大系统同时上传）。',
  ),
  t(
    'Original or notarised scans of complete academic transcripts from the bachelor’s level onward (prospective graduates may submit current transcripts and supply full transcripts after admission; upload in both CSC and Tianjin University portals if applying for CSC).',
    '自本科阶段起的全部课程成绩单原件或公证原件扫描件（应届生可先提交现有成绩单，录取后补交全部成绩单；CSC申请人须在CSC系统和天大系统同时上传）。',
  ),
  t(
    'Passport identity page scan with validity beyond 1 September 2027.',
    '护照首页扫描件（护照有效期须晚于2027年9月1日）。',
  ),
  t(
    'Proof of English (or Chinese, where applicable) proficiency meeting the admission eligibility standard.',
    '符合申请资格要求的英语（或中文）能力证明。',
  ),
  t(
    'Continuous study-history CV from senior secondary school onward (using the university template); applicants must truthfully declare all prior study experience in China or risk unconditional cancellation of admission.',
    '自高中起时间连续的学习经历简历（使用学校模板）；须如实申报既往在华学习经历，隐瞒或虚报将被取消录取资格。',
  ),
  t(
    'Tianjin University Professor Acceptance Intention Form (upload if obtained, using the official template and faculty supervisor directory).',
    '《天津大学教授接收国际学生意向表》（如已获得，须按学校模板上传）。',
  ),
  t(
    'Study and research plan of at least 1,000 words in Chinese or English, signed by the prospective supervisor (using the official template).',
    '《来华学习研究计划》，不少于1,000字，中英文均可，须经导师签字（使用学校模板）。',
  ),
  t(
    'Two recommendation letters in Chinese or English written by associate professors or full professors (using the official template).',
    '两名副教授及以上职称专业教师撰写的推荐信，中英文均可（使用学校模板）。',
  ),
  t(
    'Foreigner Physical Examination Form completed in Chinese or English following every listed item; examinations dated after 30 September 2026 are valid (using the official template).',
    '《外国人体格检查表》，须用中英文按表列项目完整检查，2026年9月30日后的体检结果有效（使用学校模板）。',
  ),
  t(
    'Non-criminal record issued within 6 months before submission (prospective graduates may supply a certificate of good conduct from their current school).',
    '提交申请日前6个月内开具的无犯罪记录证明（应届毕业生可提交在校表现良好证明）。',
  ),
  t(
    'For applicants currently in China: passport visa page and a certificate of good conduct from the current institution.',
    '在华申请者另须提交护照签证页及目前所在学校开具的在校表现良好证明。',
  ),
  t(
    'Other supporting attachments as applicable: signed scholarship form; electronic portfolio and video intro for School of Architecture applicants; bank deposit certificate or financial sponsor income proof for self-funded and Peiyang Future Scholar applicants; published papers or research proof for CSC applicants.',
    '其他附件（按需提交）：含签名的奖学金申请表；建筑学院申请人须附电子作品集和视频介绍；自费及北洋未来学者奖学金申请人须提供存款证明或经济担保人收入证明；CSC申请人须提供已发表论文或科研经历证明。',
  ),
  t(
    'Documents not in Chinese or English must be accompanied by notarised Chinese or English translations. During review, Tianjin University may request paper originals, notarised copies or secondary authentication; false documents result in cancellation of admission and enrolment eligibility.',
    '非中英文证件/证明须同时上传原件及经公证的中英文译文；审核期间学校可能要求提供纸质原件、公证件或进行二次认证；提供虚假材料者将被取消录取和入学资格。',
  ),
  t('Note from the admission-cycle record: ' + (CYCLE_NOTES.TJU_PHD.en ?? ''), '招生批次记录中的说明：' + (CYCLE_NOTES.TJU_PHD.zh ?? '')),
]

function tjuDoctorate(f: Fact, base: ProgramDetails): ProgramDetails {
  const fac = f.fi != null ? TJU_FACULTIES[f.fi] : base.faculty
  return {
    ...base,
    faculty: fac,
    qualification: TJU_PHD_QUAL,
    languagePolicy: TJU_PHD_LANG,
    eligibility: TJU_PHD_ELIG,
    applicationMaterials: TJU_PHD_MATS,
  }
}

const FACTS: Fact[] = [
  { s: 'gap-breadth-tju-b-environmental-engineering-en-bachelor', u: 'tianjin-university', ne: 'Environmental Engineering', nz: '环境工程', d: 'bachelor', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', pv: '2026-07-30', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-breadth-tju-b-pharmacy-en-bachelor', u: 'tianjin-university', ne: 'Pharmacy', nz: '药学', d: 'bachelor', c: 'medicine', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', pv: '2026-07-30', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-local-tjfsu-b-translation-en-bachelor', u: 'tianjin-foreign-studies-university', ne: 'Translation', nz: '翻译', d: 'bachelor', c: 'other', l: 'E', m: 48, v: 'facts', ps: 'stale', pv: '2026-07-30', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [15400, 'academic-year', 'reference'] } },
  { s: 'gap-local-usst-m-biomedical-engineering-en-master', u: 'university-of-shanghai-for-science-and-technology', ne: 'Biomedical Engineering', nz: '生物医学工程', d: 'master', c: 'medicine', l: 'E', m: 36, v: 'facts', ps: 'stale', pv: '2026-07-30', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [35000, 'academic-year', 'reference'] } },
  { s: 'gap-local-usst-m-food-science-engineering-en-master', u: 'university-of-shanghai-for-science-and-technology', ne: 'Food Science and Engineering', nz: '食品科学与工程', d: 'master', c: 'other', l: 'E', m: 36, v: 'facts', ps: 'stale', pv: '2026-07-30', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [35000, 'academic-year', 'reference'] } },
  { s: 'gap-local-usst-m-software-engineering-en-master', u: 'university-of-shanghai-for-science-and-technology', ne: 'Software Engineering', nz: '软件工程', d: 'master', c: 'engineering', l: 'E', m: 36, v: 'facts', ps: 'stale', pv: '2026-07-30', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [35000, 'academic-year', 'reference'] } },
  { s: 'gap-prog-mew-ne-tjutcm-acupuncture-master-en-master', u: 'tianjin-university-of-traditional-chinese-medicine', ne: 'Acupuncture and Tuina', nz: '针灸推拿学', d: 'master', c: 'other', l: 'E', m: 36, a: true, v: 'facts', ps: 'stale', pv: '2026-08-03', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-03', tu: [41000, 'academic-year', 'reference'] } },
  { s: 'gap-prog-mew-ne-tjutcm-chinese-materia-medica-doctorate-doctorate', u: 'tianjin-university-of-traditional-chinese-medicine', ne: 'Chinese Materia Medica', nz: '中药学', d: 'doctorate', c: 'medicine', l: 'EC', m: 36, a: true, v: 'facts', ps: 'stale', pv: '2026-08-03', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-03', tu: [43000, 'academic-year', 'reference'] } },
  { s: 'gap-prog-mew-nss-tgu-chinese-language-bachelor-bachelor', u: 'tiangong-university', ne: 'Chinese Language', nz: '汉语言', d: 'bachelor', c: 'chinese-education', l: 'E', m: 48, v: 'facts', ps: 'stale', pv: '2026-08-04', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-08-04', cl: '2026-03-01', nk: 'TGU_CL' } },
  { s: 'gap-wave4-ujn-b-big-data-management-and-application-bachelor', u: 'university-of-jinan', ne: 'Big Data Management and Application', nz: '大数据管理与应用', d: 'bachelor', c: 'business', l: 'E', m: 48, v: 'facts', ps: 'stale', pv: '2026-07-30', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-wave4-ujn-b-civil-engineering-bachelor', u: 'university-of-jinan', ne: 'Civil Engineering', nz: '土木工程', d: 'bachelor', c: 'engineering', l: 'E', m: 48, v: 'facts', ps: 'stale', pv: '2026-07-30', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-wave4-ujn-m-computer-science-and-technology-master', u: 'university-of-jinan', ne: 'Computer Science and Technology', nz: '计算机科学与技术', d: 'master', c: 'engineering', l: 'E', m: 36, v: 'facts', ps: 'stale', pv: '2026-07-30', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [24000, 'academic-year', 'reference'] } },
  { s: 'gap-wave6-ucas-biology-master-master', u: 'university-of-chinese-academy-of-sciences', ne: 'Biology (Master\'s Program)', nz: '生物学硕士项目', d: 'master', c: 'science', l: 'E', m: 36, a: true, v: 'facts', ps: 'stale', pv: '2026-07-31', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-31', tu: [30000, 'academic-year', 'reference'] } },
  { s: 'gap-wave6-ucas-computer-science-engineering-master-master', u: 'university-of-chinese-academy-of-sciences', ne: 'Computer Science and Engineering (Master\'s Program)', nz: '计算机科学与工程硕士项目', d: 'master', c: 'engineering', l: 'E', m: 36, a: true, v: 'facts', ps: 'stale', pv: '2026-07-31', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-31', tu: [30000, 'academic-year', 'reference'] } },
  { s: 'gap-wave6-ucas-environmental-science-engineering-master-master', u: 'university-of-chinese-academy-of-sciences', ne: 'Environmental Science and Engineering (Master\'s Program)', nz: '环境科学与工程硕士项目', d: 'master', c: 'other', l: 'E', m: 36, a: true, v: 'facts', ps: 'stale', pv: '2026-07-31', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-31', tu: [30000, 'academic-year', 'reference'] } },
  { s: 'gap-wave8-ustc-scientific-management-leaders-mba-master', u: 'university-of-science-and-technology-of-china', ne: 'Scientific Management Leaders MBA (Youth of Excellence Scheme)', nz: '科学管理领军人才MBA（青年卓越计划）', d: 'master', c: 'business', l: 'E', m: 24, a: true, v: 'facts', ps: 'stale', pv: '2026-08-02', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-08-02', cl: '2026-02-15', nk: 'USTC_MBA' } },
  { s: 'gap-wave8-whut-business-administration-bachelor-bachelor', u: 'wuhan-university-of-technology', ne: 'Business Administration (Bachelor\'s Program)', nz: '工商管理本科项目', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', pv: '2026-08-02', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-02', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-wave8-whut-computer-science-technology-bachelor-bachelor', u: 'wuhan-university-of-technology', ne: 'Computer Science and Technology (Bachelor\'s Program)', nz: '计算机科学与技术本科项目', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', pv: '2026-08-02', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-02', tu: [24000, 'academic-year', 'reference'] } },
  { s: 'gap-wave8-whut-logistics-management-bachelor-bachelor', u: 'wuhan-university-of-technology', ne: 'Logistics Management (Bachelor\'s Program)', nz: '物流管理本科项目', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', pv: '2026-08-02', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-02', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-wave8-whut-mechanical-engineering-bachelor-bachelor', u: 'wuhan-university-of-technology', ne: 'Mechanical Engineering (Bachelor\'s Program)', nz: '机械工程本科项目', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', pv: '2026-08-02', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-02', tu: [24000, 'academic-year', 'reference'] } },
  { s: 'gap-wave8-whut-mining-engineering-bachelor-bachelor', u: 'wuhan-university-of-technology', ne: 'Mining Engineering (Bachelor\'s Program)', nz: '采矿工程本科项目', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', pv: '2026-08-02', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-02', tu: [24000, 'academic-year', 'reference'] } },
  { s: 'taiyuan-university-of-technology-computer-science-and-technology-bachelo', u: 'taiyuan-university-of-technology', ne: 'Computer Science and Technology', d: 'bachelor', c: 'engineering', l: 'E', a: true, v: 'identity', ps: 'stale', pv: '2026-07-27' },
  { s: 'taiyuan-university-of-technology-international-economics-and-trade-bache', u: 'taiyuan-university-of-technology', ne: 'International Economics and Trade', d: 'bachelor', c: 'business', l: 'E', a: true, v: 'identity', ps: 'stale', pv: '2026-07-27' },
  { s: 'tiangong-university-materials-science-and-engineering-bachelor', u: 'tiangong-university', ne: 'Materials Science and Engineering', d: 'bachelor', c: 'engineering', l: 'E', a: true, v: 'identity', ps: 'stale', pv: '2026-07-27' },
  { s: 'tiangong-university-textile-engineering-bachelor', u: 'tiangong-university', ne: 'Textile Engineering', d: 'bachelor', c: 'engineering', l: 'E', a: true, v: 'identity', ps: 'stale', pv: '2026-07-27' },
  { s: 'tianjin-university-of-traditional-chinese-medicine-acupuncture-moxibusti', u: 'tianjin-university-of-traditional-chinese-medicine', ne: 'Acupuncture, Moxibustion and Tuina', nz: '针灸推拿学', d: 'master', c: 'other', l: 'E', v: 'identity', ps: 'stale', pv: '2026-07-27', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-27', fee: 500 } },
  { s: 'tju-doctorate-108382', u: 'tianjin-university', ne: 'Chemistry', nz: '化学', d: 'doctorate', c: 'other', l: 'E', m: 36, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 0, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108434', u: 'tianjin-university', ne: 'Hydrodynamics', nz: '流体力学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 11, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108436', u: 'tianjin-university', ne: 'Mechanical Engineering', nz: '工程力学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 11, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108437', u: 'tianjin-university', ne: 'Engineering Thermo-physics', nz: '工程热物理', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 11, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108438', u: 'tianjin-university', ne: 'Industrial Design', nz: '工业设计', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 11, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108439', u: 'tianjin-university', ne: 'Solid Mechanics', nz: '固体力学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 11, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108440', u: 'tianjin-university', ne: 'Biomechanics', nz: '生物力学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 11, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108442', u: 'tianjin-university', ne: 'Power Machinery and Engineering', nz: '动力机械及工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 11, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108444', u: 'tianjin-university', ne: 'Mechanical Engineering', nz: '机械工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 11, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108459', u: 'tianjin-university', ne: 'General Mechanics', nz: '一般力学与力学基础', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 11, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108469', u: 'tianjin-university', ne: 'Instruments Science and Technology', nz: '仪器科学与技术', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 14, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108471', u: 'tianjin-university', ne: 'Optics Engineering', nz: '光学工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 14, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108494', u: 'tianjin-university', ne: 'Circuit and System', nz: '电路与系统', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 12, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108495', u: 'tianjin-university', ne: 'Microelectronics and Solid Electronics', nz: '微电子学与固体电子学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 12, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108496', u: 'tianjin-university', ne: 'Electromagnetic Field and Microwave Technique', nz: '电磁场与微波技术', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 12, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108497', u: 'tianjin-university', ne: 'Integrated Circuit Science and Engineering', nz: '集成电路科学与工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 12, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108515', u: 'tianjin-university', ne: 'Control Science and Engineering', nz: '控制科学与工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 7, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108516', u: 'tianjin-university', ne: 'Information and Communication Engineering', nz: '信息与通信工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 7, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108517', u: 'tianjin-university', ne: 'Electrical Engineering', nz: '电气工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 7, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108527', u: 'tianjin-university', ne: 'Cyberspace Security', nz: '网络空间安全', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 5, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108532', u: 'tianjin-university', ne: 'Intelligent Science and Technology', nz: '智能科学与技术', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 2, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108541', u: 'tianjin-university', ne: 'Software Engineering', nz: '软件工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 4, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108561', u: 'tianjin-university', ne: 'Geography', nz: '地理学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 6, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108567', u: 'tianjin-university', ne: 'Energy Storage Science and Engineering', nz: '储能科学与工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 8, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108576', u: 'tianjin-university', ne: 'Health and Pharmacy Administration', nz: '卫生事业与药事管理', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 13, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108577', u: 'tianjin-university', ne: 'Pharmaceutical Science', nz: '药学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 13, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108590', u: 'tianjin-university', ne: 'Material Process Engineering', nz: '材料加工工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 10, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108591', u: 'tianjin-university', ne: 'Material Science', nz: '材料学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 10, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108592', u: 'tianjin-university', ne: 'Polymer Materials Science and Engineering', nz: '高分子材料科学与工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 10, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108650', u: 'tianjin-university', ne: 'Environmental Science', nz: '环境科学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 9, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108652', u: 'tianjin-university', ne: 'Heat Supply, Gas Supply, Ventilation and Air-conditioner Engineering', nz: '供热、供燃气、通风及空调工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 9, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108654', u: 'tianjin-university', ne: 'Environmental Engineering', nz: '环境工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 9, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108687', u: 'tianjin-university', ne: 'Architecture', nz: '建筑学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 1, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [39000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108689', u: 'tianjin-university', ne: 'Urban and Rural Planning', nz: '城乡规划学', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 1, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [39000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108690', u: 'tianjin-university', ne: 'Landscape Architecture', nz: '风景园林', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 1, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [39000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
  { s: 'tju-doctorate-108720', u: 'tianjin-university', ne: 'Civil Engineering', nz: '土木工程', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'verified', pv: '2026-10-13', fi: 3, cy: { ay: '2027-2028', st: 'verified', ds: 'published', it: 'autumn', va: '2026-10-13', op: '2026-09-30', cl: '2027-05-31', tu: [38000, 'academic-year', 'reference'], fee: 500, nk: 'TJU_PHD' } },
]

export const PROGRAM_DETAIL_SHARD_11: Record<string, ProgramDetails> = Object.fromEntries(
  FACTS.map((f): [string, ProgramDetails] => {
    const base = build(f)
    if (f.s.startsWith('tju-doctorate-')) return [f.s, tjuDoctorate(f, base)]
    return [f.s, base]
  }),
)
