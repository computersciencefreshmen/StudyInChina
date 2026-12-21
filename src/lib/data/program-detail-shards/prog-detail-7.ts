import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 7 (80 programmes): official, not-yet-covered programmes at
 * universities whose slug starts with o–s (Peking, Qingdao, Shaanxi Normal, Shandong,
 * Shanghai, Shantou, Shenzhen, Sichuan, South China, Southern, Southwest ... ),
 * prioritising English-taught and bilingual entries.
 *
 * Every statement is derived from content/data/programs.json, universities.json and
 * admission-cycles.json. Facts (teaching language, duration, requirement strings,
 * cycle status, tuition and fee figures) are carried in the FACTS table below exactly as
 * recorded; prose is generated from them. Course lists, deadlines and fees that the
 * verified records do not contain are never invented — the copy says so instead.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })

type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Cycle = {
  ay: string
  st: string
  ds: string
  it: string
  va: string
  tu?: [number, string, string]
  fee?: number
  note?: LocalizedText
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
  lr?: [string, string][]
  cy?: Cycle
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

const LR_TEXT: Record<string, LocalizedText> = {
  'IELTS::5.5': t('IELTS 5.5', '雅思5.5'),
  'TOEFL::80 (iBT)': t('TOEFL iBT 80', '托福iBT 80'),
  'other::Duolingo English Test 100': t('Duolingo English Test 100', '多邻国英语测试100分'),
  'other::Official English-proficiency proof for applicants whose native or prior degree language is not English': t(
    'Official English-proficiency proof for applicants whose native or prior-degree language is not English',
    '母语或前置学位授课语言非英语的申请者须提供官方英语水平证明',
  ),
  'TOEFL::2026 guide: iBT 90 or above (Home/Paper editions included); Essentials 10 or above. Non-native English applicants; exemptions apply. 2027 requirements remain unconfirmed.': t(
    '2026 guide: TOEFL iBT 90 or above (Home/Paper editions included) or Essentials 10 or above, for non-native English applicants; exemptions apply. 2027 requirements remain unconfirmed.',
    '2026年简章：托福iBT 90分及以上（含居家版/纸笔版）或Essentials 10分及以上，适用于非英语母语申请者，另有豁免；2027年要求尚未确认。',
  ),
  'IELTS::2026 guide: 6 or above for non-native English applicants; source-specific SAT/ACT and qualifying schooling exemptions apply. 2027 requirements remain unconfirmed.': t(
    '2026 guide: IELTS 6 or above for non-native English applicants; source-specific SAT/ACT and qualifying-schooling exemptions apply. 2027 requirements remain unconfirmed.',
    '2026年简章：雅思6分及以上，适用于非英语母语申请者；按来源另有SAT/ACT及符合条件的就读经历豁免；2027年要求尚未确认。',
  ),
}


const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

const langs = (code: string): LocalizedText =>
  code.includes('E') && code.includes('C') ? t('English and Chinese', '英文和中文') : code.includes('E') ? t('English', '英文') : t('Chinese', '中文')

const durationLabel = (m: number): LocalizedText =>
  m % 12 === 0 ? t(`${m}-month (${m / 12}-year)`, `${m}个月（${m / 12}年）`) : t(`${m}-month`, `${m}个月`)

const durationNoun = (m: number): LocalizedText =>
  m % 12 === 0 ? t(`\ months (\ years)`, `\个月（\年）`) : t(`\ months`, `\个月`)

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
    en = `The ${c.ay} ${it.en} admission-cycle row on this page records an official application window; it may already have closed, so re-check it on the official page before applying.`
    zh = `本页${c.ay}学年${it.zh}批次记录了官方申请时间窗口；该窗口可能已截止，申请前请到官方页面再次核对。`
  } else if (c.ds === 'previous-cycle-reference') {
    en = `Only a previous-cycle (${c.ay}) reference is on record; treat it as historical, not as dates for the next intake.`
    zh = `记录中仅有往届（${c.ay}学年）参考信息，应视为历史资料，而非下一届的申请日期。`
  } else if (c.ds === 'rolling') {
    en = `The ${c.ay} ${it.en} cycle is recorded as rolling admission.`
    zh = `${c.ay}学年${it.zh}批次记录为滚动录取。`
  } else {
    en = `The ${c.ay} ${it.en} cycle in the record has no published application dates yet.`
    zh = `记录中${c.ay}学年${it.zh}批次尚未公布申请日期。`
  }
  if (c.st === 'verified') {
    en += ` That cycle row was verified on ${c.va}.`
    zh += `该批次数据核实于${c.va}。`
  } else if (c.st === 'stale') {
    en += ` That cycle row was last checked on ${c.va} and is flagged for re-verification.`
    zh += `该批次数据最后核对于${c.va}，已标记为待重新核实。`
  } else {
    en += ' That cycle row is a draft placeholder.'
    zh += '该批次数据仍为草稿占位。'
  }
  if (c.tu) {
    const [n, per, ts] = c.tu
    const p = PERIOD[per] ?? PERIOD.other
    const confirmed = ts === 'confirmed'
    en += ` Tuition on record: CNY ${fmt(n)} ${p.en} (${confirmed ? 'marked confirmed' : 'a reference figure, not a confirmed quote'}).`
    zh += `记录学费：${p.zh}${fmt(n)}元（${confirmed ? '已确认' : '仅供参考，非确认报价'}）。`
  }
  if (c.fee != null) {
    en += ` Application fee on record: CNY ${fmt(c.fee)}.`
    zh += `记录申请费：${fmt(c.fee)}元。`
  }
  return t(en, zh)
}

function langPolicy(f: Fact): LocalizedText {
  const both = f.l.includes('E') && f.l.includes('C')
  let en = both
    ? 'Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.'
    : f.l.includes('E')
      ? 'Catalogue teaching language: English.'
      : 'Catalogue teaching language: Chinese.'
  let zh = both ? '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。' : f.l.includes('E') ? '目录标注授课语言：英文。' : '目录标注授课语言：中文。'
  if (f.lr?.length) {
    const items = f.lr.map(([test, min]) => LR_TEXT[`${test}::${min}`] ?? t(`${test} ${min}`, `${test} ${min}`))
    en += ` Language benchmark(s) on record: ${items.map((i) => i.en).join('; ')}.`
    zh += `记录中的语言要求：${items.map((i) => i.zh).join('；')}。`
    if (items.length > 1) {
      en += ' The record lists them together without saying whether they are alternatives; the university’s notice decides.'
      zh += '记录并列列出，未说明是否为任选其一，以学校招生简章为准。'
    }
  } else {
    const what = both ? t('language-test', '语言考试') : f.l.includes('E') ? t('English-proficiency', '英语水平') : t('HSK', 'HSK')
    en += ` No ${what.en} threshold is recorded for this programme; confirm the accepted tests and scores on the official page.`
    zh += `本项目记录中未载明${what.zh}门槛；认可的考试及分数请以官方页面为准。`
  }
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
  const overview = t(
    `${f.ne} is ${article} ${dur ? dur.en + ' ' : ''}${deg.tag.en} programme offered by ${uni.en}. The catalogue lists ${lang.en} as the teaching language and files it under ${disc.en}. ${dur ? '' : 'The verified record does not state a standard duration; confirm it on the official page. '}${cycle.en}`,
    `${nameZh}是${uni.zh}开设的${dur ? dur.zh : ''}${deg.tag.zh}项目。目录标注授课语言为${lang.zh}，学科归类为${disc.zh}。${dur ? '' : '已核实记录未载明标准学制，请以官方页面为准。'}${cycle.zh}`,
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
  if (f.cy?.note) {
    materials.push(
      t(`Note from the admission-cycle record: ${f.cy.note.en ?? ''}`, `招生批次记录中的说明：${f.cy.note.zh ?? ''}`),
    )
  }
  return {
    faculty: t(
      `${uni.en} (the specific school or department is not named in the verified record)`,
      `${uni.zh}（已核实记录未注明具体学院或系所）`,
    ),
    overview,
    qualification: deg.qual,
    studyMode: 'full-time',
    languagePolicy: langPolicy(f),
    curriculumHighlights: [
      t(`Catalogue discipline classification: ${disc.en}.`, `目录学科归类：${disc.zh}。`),
      dur
        ? t(`Standard duration on record: ${durationNoun(f.m ?? 0).en}.`, `记录的标准学制：${durationNoun(f.m ?? 0).zh}。`)
        : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'),
      VERIFY[f.v] ?? VERIFY.none,
      NO_COURSE_LIST,
    ],
    eligibility,
    applicationMaterials: materials,
  }
}

const NOTE_1 = t(
  'Historical 2026 intake reference only. The English IMPA route is two years at CNY 190,000 per year, CNY 380,000 total. No 2027 application date or fee is inferred.',
  '仅作为2026年入学历史参考。The English IMPA route is two years at CNY 190,000 per year, CNY 380,000 total. 未推断任何2027年申请日期或费用。',
)

const NOTE_2 = t(
  'SNNU\'s official 2026-2027 international Silk Road guide lists Curriculum and Instruction as a four-year English-taught PhD open to eligible international applicants from specified Belt and Road countries. The scholarship route closed on 22 May 2026; self-funded tuition is not stated.',
  '陕西师范大学2026—2027学年官方国际“丝绸之路”招生简章将课程与教学论列为四年制英文授课博士项目，面向指定共建“一带一路”国家的符合条件国际申请人。该奖学金路线已于2026年5月22日截止，页面未公布自费学费。',
)

const NOTE_3 = t(
  'SNNU\'s official 2026-2027 Silk Road program page explicitly lists Educational Technology as a four-year English-taught doctoral program for eligible international applicants. The listed scholarship deadline of 22 May 2026 has passed, and no self-funded tuition is inferred.',
  '陕西师范大学2026—2027学年官方“丝绸之路”项目页面明确列出四年制英文授课教育技术学博士项目，面向符合条件的国际申请人。页面所列2026年5月22日奖学金截止日已过，本记录不推断自费学费。',
)

const NOTE_4 = t(
  'SNNU\'s official 2026-2027 international guide lists Theoretical Economics as an English-taught four-year PhD for eligible international applicants under its Silk Road route. Applications closed on 22 May 2026. The page confirms full scholarship coverage but does not establish a self-funded tuition value.',
  '陕西师范大学2026—2027学年官方国际招生简章将理论经济学列为“丝绸之路”路线下的四年制英文授课博士项目，面向符合条件的国际申请人。申请已于2026年5月22日截止；页面确认全额奖学金资助，但不能据此确定自费学费。',
)

const NOTE_5 = t(
  'The official 2026 guide explicitly offers International Economics and Trade to non-Chinese bachelor applicants. The combined scholarship-program fee is not split into a standalone tuition fact.',
  '2026官方指南明确面向非中国籍本科申请人开设国际经济与贸易；项目费用为组合口径，不拆分推断独立学费。',
)

const NOTE_6 = t(
  'SHOU\'s current CSC guide lists Food Science and Engineering as a three-year international master\'s program taught in English or Chinese.',
  '上海海洋大学当期CSC指南列出三年制食品科学与工程国际硕士，可用英文或中文授课。',
)

const NOTE_7 = t(
  'The official 2026 guide lists Marine Science as a four-year English-taught doctorate open to outstanding international applicants.',
  '2026年官方指南列出面向优秀国际申请人的四年制英文海洋科学博士。',
)

const NOTE_8 = t(
  'The official 2026 guide confirms the English-taught MA, a two-year standard duration (maximum four years) and the closed May 15 application deadline; unavailable tuition is withheld.',
  '2026官方简章确认英文授课跨文化交流学硕士，标准学制两年（最长四年）及已截止的5月15日申请日期；无法核实的学费不填。',
)

const NOTE_9 = t(
  'The official 2026 application round is closed. Tuition and the application fee are retained only as 2026–2027 historical facts; no 2027 degree dates or fees are inferred.',
  '2026年官方申请轮次已截止。学费和申请费仅作为2026—2027学年历史事实保留，不推定2027年学历项目日期或费用。',
)

const NOTE_10 = t(
  'Spring 2027: the notice publishes 1 January 2027 as the application end date and also says to complete the online application before that date; apply early and confirm the exact cutoff with the university. An exact opening date is not supplied. The spring term is March–July; elementary study lasts two semesters and intermediate study one semester. Application fee CNY400 is non-refundable and payable after preliminary qualification review. Tuition is CNY7000/semester or CNY14000/academic year; all fees become non-refundable once courses start. Insurance is CNY1000/year; the advertised Xipu double-room accommodation is CNY365/month excluding utilities, subject to availability. The entry test determines placement; the notice does not state a mandatory HSK admission score. The school calls this its 2027 guide; the site groups spring 2027 under the 2026–2027 academic-year filter.',
  '2027年春季简章公布报名截止为2027年1月1日，另要求在该日前完成网上申请；请提前报名并向学校确认精确截止时点，简章未给出明确起报日期。春季学期为3—7月；初级2学期，中级1学期。初审合格后缴400元报名费且不退。学费每学期7000元、每学年14000元；课程开始后所有费用不退。保险1000元/年；犀浦校区双人间标价365元/月，不含水电且以房源为准。班级依入学测试确定，简章未公布必须达到的入学HSK分数。学校称“2027学年”简章，本站按春季入学将该批次归入2026—2027学年筛选。',
)

const NOTE_11 = t(
  'Southwest University\'s official 2026-2027 international scholarship guide explicitly lists Comparative Education as an English-taught doctoral route for eligible Belt and Road international applicants. The page gives English-entry requirements but no route-specific duration or self-funded tuition. Applications closed on 17 May 2026.',
  '西南大学2026—2027学年官方国际奖学金招生办法明确列出英文授课比较教育学博士项目，面向符合国别条件的共建“一带一路”国家国际申请人。页面公布英文能力要求，但未公布该路线的具体学制或自费学费；申请已于2026年5月17日截止。',
)

const NOTE_12 = t(
  'Southwest University\'s official 2026-2027 international scholarship guide lists Educational Technology as an English-taught master\'s route for eligible international applicants from ten Belt and Road countries. The guide does not publish a route-specific duration or self-funded tuition. Its 17 May 2026 deadline has passed.',
  '西南大学2026—2027学年官方国际奖学金招生办法将教育技术学列为面向十个共建“一带一路”国家国际申请人的英文授课硕士项目。页面未公布该路线的具体学制或自费学费；2026年5月17日截止日已过。',
)

const NOTE_13 = t(
  'Southwest University\'s official 2026-2027 Silk Road guide lists Teacher Education at the College of Teacher Education as an English-taught master\'s route for qualified international applicants. A route-specific duration and self-funded tuition are not stated, and the dated 2026 application window is closed.',
  '西南大学2026—2027学年官方“丝绸之路”招生办法将教师教育学院的教师教育学列为面向符合条件国际申请人的英文授课硕士项目。官方页面未说明该路线的具体学制或自费学费，2026年申请期已经结束。',
)

const UNIS: Record<string, LocalizedText> = {
  'peking-university': t('Peking University', '北京大学'),
  'qingdao-university': t('Qingdao University', '青岛大学'),
  'qingdao-university-of-science-and-technology': t('Qingdao University of Science and Technology', '青岛科技大学'),
  'shaanxi-normal-university': t('Shaanxi Normal University', '陕西师范大学'),
  'shandong-jianzhu-university': t('Shandong Jianzhu University', '山东建筑大学'),
  'shandong-university': t('Shandong University', '山东大学'),
  'shandong-university-of-finance-and-economics': t('Shandong University of Finance and Economics', '山东财经大学'),
  'shandong-university-of-traditional-chinese-medicine': t('Shandong University of Traditional Chinese Medicine', '山东中医药大学'),
  'shanghai-jiao-tong-university': t('Shanghai Jiao Tong University', '上海交通大学'),
  'shanghai-lixin-university-of-accounting-and-finance': t('Shanghai Lixin University of Accounting and Finance', '上海立信会计金融学院'),
  'shanghai-maritime-university': t('Shanghai Maritime University', '上海海事大学'),
  'shanghai-normal-university': t('Shanghai Normal University', '上海师范大学'),
  'shanghai-ocean-university': t('Shanghai Ocean University', '上海海洋大学'),
  'shanghai-theatre-academy': t('Shanghai Theatre Academy', '上海戏剧学院'),
  'shanghai-university-of-electric-power': t('Shanghai University of Electric Power', '上海电力大学'),
  'shanghai-university-of-finance-and-economics': t('Shanghai University of Finance and Economics', '上海财经大学'),
  'shanghai-university-of-international-business-and-economics': t('Shanghai University of International Business and Economics', '上海对外经贸大学'),
  'shanghai-university-of-political-science-and-law': t('Shanghai University of Political Science and Law', '上海政法学院'),
  'shantou-university': t('Shantou University', '汕头大学'),
  'shenzhen-technology-university': t('Shenzhen Technology University', '深圳技术大学'),
  'shenzhen-university': t('Shenzhen University', '深圳大学'),
  'south-china-agricultural-university': t('South China Agricultural University', '华南农业大学'),
  'south-china-university-of-technology': t('South China University of Technology', '华南理工大学'),
  'southern-medical-university': t('Southern Medical University', '南方医科大学'),
  'southern-university-of-science-and-technology': t('Southern University of Science and Technology', '南方科技大学'),
  'southwest-jiaotong-university': t('Southwest Jiaotong University', '西南交通大学'),
  'southwest-petroleum-university': t('Southwest Petroleum University', '西南石油大学'),
  'southwest-university': t('Southwest University', '西南大学'),
  'southwestern-university-of-finance-and-economics': t('Southwestern University of Finance and Economics', '西南财经大学'),
}

const FACTS: Fact[] = [
  { s: 'gap-pku-depth-impa-cppic-master-master', u: 'peking-university', ne: 'International Master of Public Administration (Comparative Public Policy and International Cooperation)', nz: '国际公共管理硕士（比较公共政策与国际合作）', d: 'master', c: 'business', l: 'E', m: 24, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'previous-cycle-reference', it: 'autumn', va: '2026-08-26', tu: [190000, 'academic-year', 'reference'], fee: 800, note: NOTE_1 } },
  { s: 'gap-pku-depth-lse-environmental-double-master-master', u: 'peking-university', ne: 'PKU–LSE Double Master\'s in Environmental Policy, Technology and Health', nz: '北大—伦敦政经环境政策、技术与健康双硕士项目', d: 'master', c: 'other', l: 'E', m: 24, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [80000, 'program', 'reference'] } },
  { s: 'gap-wave4-depth-qdu-textile-science-engineering-doctorate-english-doctorate', u: 'qingdao-university', ne: 'Textile Science and Engineering (English-taught Doctorate)', nz: '纺织科学与工程（英文授课博士）', d: 'doctorate', c: 'engineering', l: 'E', a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [28700, 'academic-year', 'reference'] } },
  { s: 'gap-wave4-depth-qdu-textile-science-engineering-master-english-master', u: 'qingdao-university', ne: 'Textile Science and Engineering (English-taught Master)', nz: '纺织科学与工程（英文授课硕士）', d: 'master', c: 'engineering', l: 'E', a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [20500, 'academic-year', 'reference'] } },
  { s: 'gap-local-strong-qust-b-artificial-intelligence-en-bachelor', u: 'qingdao-university-of-science-and-technology', ne: 'Artificial Intelligence', nz: '人工智能', d: 'bachelor', c: 'engineering', l: 'E', v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-wave5-west-snnu-curriculum-instruction-doctorate-english-doctorate', u: 'shaanxi-normal-university', ne: 'Curriculum and Instruction (English-taught PhD)', nz: '课程与教学论（英文授课博士）', d: 'doctorate', c: 'humanities', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-07-31', note: NOTE_2 } },
  { s: 'gap-wave5-west-snnu-educational-technology-doctorate-english-doctorate', u: 'shaanxi-normal-university', ne: 'Educational Technology (English-taught PhD)', nz: '教育技术学（英文授课博士）', d: 'doctorate', c: 'humanities', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-07-31', note: NOTE_3 } },
  { s: 'gap-wave5-west-snnu-theoretical-economics-doctorate-english-doctorate', u: 'shaanxi-normal-university', ne: 'Theoretical Economics (English-taught PhD)', nz: '理论经济学（英文授课博士）', d: 'doctorate', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-07-31', note: NOTE_4 } },
  { s: 'gap-prog-mew-ne-sdjzu-business-administration-bachelor-en-bachelor', u: 'shandong-jianzhu-university', ne: 'Business Administration', nz: '工商管理', d: 'bachelor', c: 'business', l: 'E', a: true, v: 'facts', ps: 'stale' },
  { s: 'shandong-university-clinical-medicine-bachelor', u: 'shandong-university', ne: 'Clinical Medicine', nz: '临床医学', d: 'bachelor', c: 'medicine', l: 'E', m: 72, a: true, v: 'identity', ps: 'stale' },
  { s: 'shandong-university-stomatology-bachelor', u: 'shandong-university', ne: 'Stomatology', nz: '口腔医学', d: 'bachelor', c: 'other', l: 'E', m: 60, a: true, v: 'identity', ps: 'stale' },
  { s: 'gap-wave3-sdufe-international-business-english-master-master', u: 'shandong-university-of-finance-and-economics', ne: 'Master of International Business (English-taught)', nz: '国际商务硕士（英文授课）', d: 'master', c: 'business', l: 'E', v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [28000, 'academic-year', 'reference'] } },
  { s: 'gap-wave3-sdufe-international-economics-trade-english-bachelor-bachelor', u: 'shandong-university-of-finance-and-economics', ne: 'International Economics and Trade (English-taught Bachelor)', nz: '国际经济与贸易（英文授课本科）', d: 'bachelor', c: 'business', l: 'E', v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-07-30', note: NOTE_5 } },
  { s: 'gap-wave3-sdufe-management-science-engineering-english-master-master', u: 'shandong-university-of-finance-and-economics', ne: 'Management Science and Engineering (English-taught Master)', nz: '管理科学与工程（英文授课硕士）', d: 'master', c: 'engineering', l: 'E', v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [28000, 'academic-year', 'reference'] } },
  { s: 'gap-mve-ecma-sdutcm-acupuncture-master-master', u: 'shandong-university-of-traditional-chinese-medicine', ne: 'Acupuncture and Tuina', nz: '针灸推拿学', d: 'master', c: 'other', l: 'E', m: 36, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-05', tu: [30000, 'academic-year', 'reference'] } },
  { s: 'gap-mve-ecma-sdutcm-materia-medica-doctorate-doctorate', u: 'shandong-university-of-traditional-chinese-medicine', ne: 'Chinese Materia Medica', nz: '中药学', d: 'doctorate', c: 'medicine', l: 'E', m: 36, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-05', tu: [38000, 'academic-year', 'reference'] } },
  { s: 'shanghai-jiao-tong-university-aerospace-engineering-bachelor-chinese', u: 'shanghai-jiao-tong-university', ne: 'Aerospace Engineering', nz: '航空航天工程', d: 'bachelor', c: 'engineering', l: 'C', m: 48, v: 'facts', ps: 'verified', cy: { ay: '2027', st: 'verified', ds: 'published', it: 'autumn', va: '2026-11-17', tu: [50000, 'academic-year', 'confirmed'], fee: 800 } },
  { s: 'shanghai-jiao-tong-university-artificial-intelligence-bachelor-chinese', u: 'shanghai-jiao-tong-university', ne: 'Artificial Intelligence', nz: '人工智能', d: 'bachelor', c: 'engineering', l: 'C', m: 48, v: 'facts', ps: 'verified', cy: { ay: '2027', st: 'verified', ds: 'published', it: 'autumn', va: '2026-11-17', tu: [50000, 'academic-year', 'confirmed'], fee: 800 } },
  { s: 'shanghai-jiao-tong-university-biomedical-engineering-bachelor-chinese', u: 'shanghai-jiao-tong-university', ne: 'Biomedical Engineering', nz: '生物医学工程', d: 'bachelor', c: 'engineering', l: 'C', m: 48, v: 'facts', ps: 'verified', cy: { ay: '2027', st: 'verified', ds: 'published', it: 'autumn', va: '2026-11-17', tu: [50000, 'academic-year', 'confirmed'], fee: 800 } },
  { s: 'shanghai-jiao-tong-university-civil-engineering-smart-and-sustainable-co', u: 'shanghai-jiao-tong-university', ne: 'Civil Engineering (Smart and Sustainable Construction)', nz: '土木工程（智慧建造与可持续发展）', d: 'bachelor', c: 'engineering', l: 'E', a: true, v: 'identity', ps: 'stale', lr: [['TOEFL', '2026 guide: iBT 90 or above (Home/Paper editions included); Essentials 10 or above. Non-native English applicants; exemptions apply. 2027 requirements remain unconfirmed.'], ['IELTS', '2026 guide: 6 or above for non-native English applicants; source-specific SAT/ACT and qualifying schooling exemptions apply. 2027 requirements remain unconfirmed.']] },
  { s: 'shanghai-jiao-tong-university-materials-science-and-engineering-bachelor-chinese', u: 'shanghai-jiao-tong-university', ne: 'Materials Science and Engineering', nz: '材料科学与工程', d: 'bachelor', c: 'engineering', l: 'C', m: 48, v: 'facts', ps: 'verified', cy: { ay: '2027', st: 'verified', ds: 'published', it: 'autumn', va: '2026-11-17', tu: [50000, 'academic-year', 'confirmed'], fee: 800 } },
  { s: 'shanghai-jiao-tong-university-smart-energy-engineering-bachelor-chinese', u: 'shanghai-jiao-tong-university', ne: 'Smart Energy', nz: '智慧能源工程', d: 'bachelor', c: 'engineering', l: 'C', m: 48, v: 'facts', ps: 'verified', cy: { ay: '2027', st: 'verified', ds: 'published', it: 'autumn', va: '2026-11-17', tu: [50000, 'academic-year', 'confirmed'], fee: 800 } },
  { s: 'sjtu-pre-university-english-half-year-spring-2027', u: 'shanghai-jiao-tong-university', ne: 'Pre-University English Program (0.5 year)', d: 'foundation', c: 'other', l: 'E', a: true, v: 'complete', ps: 'verified', lr: [['other', 'Provide ONE of: TOEFL total at least 90; IELTS total at least 6.0; proof of being a native English speaker; or a certificate of at least two years of full-time academic study conducted in English. These are alternatives, not cumulative requirements.']], cy: { ay: '2026-2027', st: 'verified', ds: 'published', it: 'spring', va: '2026-10-18', tu: [46800, 'program', 'confirmed'], fee: 800 } },
  { s: 'gap-mve-jzh-lixin-business-administration-bachelor-bachelor', u: 'shanghai-lixin-university-of-accounting-and-finance', ne: 'Business Administration', nz: '工商管理', d: 'bachelor', c: 'business', l: 'E', m: 48, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-08-03', tu: [26000, 'academic-year', 'reference'] } },
  { s: 'gap-mve-jzh-lixin-taxation-bachelor-bachelor', u: 'shanghai-lixin-university-of-accounting-and-finance', ne: 'Taxation', nz: '税收学', d: 'bachelor', c: 'other', l: 'E', m: 48, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-08-03', tu: [26000, 'academic-year', 'reference'] } },
  { s: 'gap-wave8-lixin-finance-bachelor-bachelor', u: 'shanghai-lixin-university-of-accounting-and-finance', ne: 'Finance (English-taught Bachelor\'s Program)', nz: '金融学（英文授课本科）', d: 'bachelor', c: 'business', l: 'E', v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-08-02', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-wave8-lixin-international-economics-trade-bachelor-bachelor', u: 'shanghai-lixin-university-of-accounting-and-finance', ne: 'International Economics and Trade (Bachelor\'s Program)', nz: '国际经济与贸易本科项目', d: 'bachelor', c: 'business', l: 'E', m: 48, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-08-02', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-local-shmtu-b-marine-navigation-bilingual-bachelor', u: 'shanghai-maritime-university', ne: 'Marine Navigation', nz: '航海技术', d: 'bachelor', c: 'engineering', l: 'CE', m: 48, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-local-shmtu-b-mechatronic-engineering-bilingual-bachelor', u: 'shanghai-maritime-university', ne: 'Mechatronic Engineering', nz: '机械电子工程', d: 'bachelor', c: 'engineering', l: 'CE', m: 48, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-local-shmtu-b-transport-management-shipping-bilingual-bachelor', u: 'shanghai-maritime-university', ne: 'Transport Management (Shipping)', nz: '交通管理（航运）', d: 'bachelor', c: 'engineering', l: 'CE', m: 48, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-30', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'shanghai-normal-university-applied-chemistry-bachelor', u: 'shanghai-normal-university', ne: 'Applied Chemistry', nz: '应用化学', d: 'bachelor', c: 'science', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'shanghai-normal-university-finance-master', u: 'shanghai-normal-university', ne: 'Finance', nz: '金融', d: 'master', c: 'business', l: 'E', m: 24, a: true, v: 'facts', ps: 'stale' },
  { s: 'shanghai-normal-university-human-geography-bachelor', u: 'shanghai-normal-university', ne: 'Human Geography and Urban and Rural Planning', nz: '人文地理与城乡规划', d: 'bachelor', c: 'science', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'shanghai-normal-university-mathematics-education-master', u: 'shanghai-normal-university', ne: 'Mathematics Education', nz: '学科教学（数学）', d: 'master', c: 'science', l: 'E', m: 24, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-mve-jzh-shou-food-science-master-master', u: 'shanghai-ocean-university', ne: 'Food Science and Engineering', nz: '食品科学与工程', d: 'master', c: 'other', l: 'EC', m: 36, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-08-03', note: NOTE_6 } },
  { s: 'gap-mve-jzh-shou-marine-science-doctorate-doctorate', u: 'shanghai-ocean-university', ne: 'Marine Science', nz: '海洋科学博士', d: 'doctorate', c: 'other', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-08-03', note: NOTE_7 } },
  { s: 'gap-mve-root-sta-intercultural-communication-master-master', u: 'shanghai-theatre-academy', ne: 'Intercultural Communication Studies', nz: '跨文化交流学', d: 'master', c: 'other', l: 'E', m: 24, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-08-05', note: NOTE_8 } },
  { s: 'gap-wave8-2-suep-international-economy-trade-bachelor-bachelor', u: 'shanghai-university-of-electric-power', ne: 'International Economy and Trade (English-taught Bachelor\'s Program)', nz: '国际经济与贸易（英文授课本科）', d: 'bachelor', c: 'business', l: 'E', m: 48, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-02', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'shanghai-university-of-finance-and-economics-finance-bachelor', u: 'shanghai-university-of-finance-and-economics', ne: 'Finance', nz: '金融学（全英文）', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-07-27', tu: [15000, 'semester', 'confirmed'], fee: 830 } },
  { s: 'gap-wave6-suibe-international-finance-master-master', u: 'shanghai-university-of-international-business-and-economics', ne: 'International Finance (English-taught Master\'s Program)', nz: '国际金融（英文授课硕士）', d: 'master', c: 'business', l: 'E', m: 30, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave6-suibe-international-law-master-master', u: 'shanghai-university-of-international-business-and-economics', ne: 'International Law (English-taught Master\'s Program)', nz: '国际法（英文授课硕士）', d: 'master', c: 'law-ir', l: 'E', m: 30, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-mve-ecma-shupl-international-politics-bachelor-bachelor', u: 'shanghai-university-of-political-science-and-law', ne: 'International Politics', nz: '国际政治', d: 'bachelor', c: 'other', l: 'E', m: 48, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'other', va: '2026-08-05', tu: [32000, 'academic-year', 'reference'] } },
  { s: 'gap-wave8-2-shupl-ecommerce-law-bachelor-bachelor', u: 'shanghai-university-of-political-science-and-law', ne: 'E-Commerce and Law (English-taught Bachelor\'s Program)', nz: '电子商务及法律（英文授课本科）', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'shantou-university-clinical-medicine-chinese-english-taught-bachelor', u: 'shantou-university', ne: 'Clinical Medicine (Chinese/English-taught)', nz: '临床医学（中英双语授课）', d: 'bachelor', c: 'medicine', l: 'CE', m: 60, a: true, v: 'facts', ps: 'stale' },
  { s: 'shantou-university-clinical-medicine-english-taught-bachelor', u: 'shantou-university', ne: 'Clinical Medicine (English-taught)', nz: '临床医学（英文授课）', d: 'bachelor', c: 'medicine', l: 'E', m: 72, a: true, v: 'facts', ps: 'stale' },
  { s: 'shantou-university-optometry-medicine-english-taught-bachelor', u: 'shantou-university', ne: 'Optometry Medicine (English-taught)', nz: '眼视光医学（英文授课）', d: 'bachelor', c: 'medicine', l: 'E', m: 60, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave3-sztu-ai-english-bachelor-bachelor', u: 'shenzhen-technology-university', ne: 'Artificial Intelligence (English-taught Bachelor)', nz: '人工智能（英文授课本科）', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [28000, 'academic-year', 'reference'] } },
  { s: 'gap-wave3-sztu-international-business-english-bachelor-bachelor', u: 'shenzhen-technology-university', ne: 'International Business (English-taught Bachelor)', nz: '国际商务（英文授课本科）', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [24000, 'academic-year', 'reference'] } },
  { s: 'gap-wave3-sztu-pharmacy-english-bachelor-bachelor', u: 'shenzhen-technology-university', ne: 'Pharmacy (English-taught Bachelor)', nz: '药学（英文授课本科）', d: 'bachelor', c: 'medicine', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [28000, 'academic-year', 'reference'] } },
  { s: 'shenzhen-university-area-studies-master', u: 'shenzhen-university', ne: 'Area Studies', nz: '国别和区域研究', d: 'master', c: 'law-ir', l: 'E', m: 24, a: true, v: 'facts', ps: 'stale', lr: [['other', 'Official English-proficiency proof for applicants whose native or prior degree language is not English']], cy: { ay: '2026-2027', st: 'stale', ds: 'previous-cycle-reference', it: 'autumn', va: '2026-08-25', tu: [30000, 'academic-year', 'reference'], fee: 400, note: NOTE_9 } },
  { s: 'shenzhen-university-financial-technology-webank-asean-class-bachelor', u: 'shenzhen-university', ne: 'Financial Technology (WeBank ASEAN Class)', nz: '金融科技（微众东盟班）', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', lr: [['IELTS', '5.5'], ['TOEFL', '80 (iBT)'], ['other', 'Duolingo English Test 100']], cy: { ay: '2026-2027', st: 'stale', ds: 'previous-cycle-reference', it: 'autumn', va: '2026-08-25', tu: [26000, 'academic-year', 'reference'], fee: 400, note: NOTE_9 } },
  { s: 'shenzhen-university-foreign-languages-and-literature-master', u: 'shenzhen-university', ne: 'Foreign Languages and Literature', nz: '外国语言文学', d: 'master', c: 'humanities', l: 'E', m: 24, a: true, v: 'facts', ps: 'stale', lr: [['other', 'Official English-proficiency proof for applicants whose native or prior degree language is not English']], cy: { ay: '2026-2027', st: 'stale', ds: 'previous-cycle-reference', it: 'autumn', va: '2026-08-25', tu: [30000, 'academic-year', 'reference'], fee: 400, note: NOTE_9 } },
  { s: 'shenzhen-university-international-business-administration-bachelor', u: 'shenzhen-university', ne: 'International Business Administration', nz: '工商管理（英文）', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', lr: [['IELTS', '5.5'], ['TOEFL', '80 (iBT)'], ['other', 'Duolingo English Test 100']], cy: { ay: '2026-2027', st: 'stale', ds: 'previous-cycle-reference', it: 'autumn', va: '2026-08-25', tu: [26000, 'academic-year', 'reference'], fee: 400, note: NOTE_9 } },
  { s: 'shenzhen-university-international-economics-and-trade-bachelor', u: 'shenzhen-university', ne: 'International Economics and Trade', nz: '国际经济与贸易（英文）', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', lr: [['IELTS', '5.5'], ['TOEFL', '80 (iBT)'], ['other', 'Duolingo English Test 100']], cy: { ay: '2026-2027', st: 'stale', ds: 'previous-cycle-reference', it: 'autumn', va: '2026-08-25', tu: [26000, 'academic-year', 'reference'], fee: 400, note: NOTE_9 } },
  { s: 'gap-mew-csw-scau-plant-protection-professional-master-master', u: 'south-china-agricultural-university', ne: 'Plant Protection (Professional Master\'s)', nz: '植物保护（专业硕士）', d: 'master', c: 'other', l: 'E', v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-08-03', tu: [26000, 'academic-year', 'reference'] } },
  { s: 'gap-wave8-scut-artificial-intelligence-bachelor-bachelor', u: 'south-china-university-of-technology', ne: 'Artificial Intelligence (Bachelor\'s Program)', nz: '人工智能本科项目', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave8-scut-biomedical-engineering-bachelor-bachelor', u: 'south-china-university-of-technology', ne: 'Biomedical Engineering (Bachelor\'s Program)', nz: '生物医学工程本科项目', d: 'bachelor', c: 'medicine', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave8-scut-computer-science-technology-bachelor-bachelor', u: 'south-china-university-of-technology', ne: 'Computer Science and Technology (Bachelor\'s Program)', nz: '计算机科学与技术本科项目', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave8-scut-international-economics-trade-bachelor-bachelor', u: 'south-china-university-of-technology', ne: 'International Economics and Trade (Bachelor\'s Program)', nz: '国际经济与贸易本科项目', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave8-scut-robot-engineering-bachelor-bachelor', u: 'south-china-university-of-technology', ne: 'Robot Engineering (Bachelor\'s Program)', nz: '机器人工程本科项目', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave6-smu-internal-medicine-master-master', u: 'southern-medical-university', ne: 'Internal Medicine (Professional Master\'s Program)', nz: '内科学（专业型硕士）', d: 'master', c: 'medicine', l: 'CE', a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave6-smu-public-health-master-master', u: 'southern-medical-university', ne: 'Public Health (Professional Master\'s Program)', nz: '公共卫生（专业型硕士）', d: 'master', c: 'medicine', l: 'CE', a: true, v: 'facts', ps: 'stale' },
  { s: 'southern-university-of-science-and-technology-materials-science-master', u: 'southern-university-of-science-and-technology', ne: 'Materials Science and Engineering', nz: '材料科学与工程', d: 'master', c: 'science', l: 'E', m: 36, a: true, v: 'facts', ps: 'stale' },
  { s: 'southern-university-of-science-and-technology-physics-bachelor', u: 'southern-university-of-science-and-technology', ne: 'Physics', nz: '物理学', d: 'bachelor', c: 'science', l: 'EC', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2027-2028', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-28', tu: [30000, 'academic-year', 'reference'] } },
  { s: 'gap-mew-csw-swjtu-computer-science-doctorate-doctorate', u: 'southwest-jiaotong-university', ne: 'Computer Science and Technology', nz: '计算机科学与技术', d: 'doctorate', c: 'engineering', l: 'CE', m: 48, v: 'facts', ps: 'stale' },
  { s: 'gap-mew-csw-swjtu-computer-science-master-master', u: 'southwest-jiaotong-university', ne: 'Computer Science and Technology', nz: '计算机科学与技术', d: 'master', c: 'engineering', l: 'CE', m: 36, v: 'facts', ps: 'stale' },
  { s: 'southwest-jiaotong-university-chinese-language-elementary', u: 'southwest-jiaotong-university', ne: 'Elementary Chinese Language Programme', nz: '汉语进修（初级班）', d: 'language', c: 'chinese-education', l: 'EC', a: true, v: 'facts', ps: 'verified', lr: [['other', 'Class placement follows the university entry test. The published HSK3 / HSK4–5 levels are learning goals; no mandatory HSK entrance score is specified.']], cy: { ay: '2026-2027', st: 'verified', ds: 'published', it: 'spring', va: '2026-10-17', tu: [7000, 'semester', 'confirmed'], fee: 400, note: NOTE_10 } },
  { s: 'southwest-jiaotong-university-chinese-language-intermediate', u: 'southwest-jiaotong-university', ne: 'Intermediate Chinese Language Programme', nz: '汉语进修（中级班）', d: 'language', c: 'chinese-education', l: 'EC', a: true, v: 'facts', ps: 'verified', lr: [['other', 'Class placement follows the university entry test. The published HSK3 / HSK4–5 levels are learning goals; no mandatory HSK entrance score is specified.']], cy: { ay: '2026-2027', st: 'verified', ds: 'published', it: 'spring', va: '2026-10-17', tu: [7000, 'semester', 'confirmed'], fee: 400, note: NOTE_10 } },
  { s: 'gap-confirmed-swpu-petroleum-engineering-bachelor-bachelor', u: 'southwest-petroleum-university', ne: 'Petroleum Engineering', nz: '石油工程', d: 'bachelor', c: 'engineering', l: 'E', m: 48, v: 'facts', ps: 'stale' },
  { s: 'gap-wave4-swpu-b-computer-science-and-technology-bachelor', u: 'southwest-petroleum-university', ne: 'Computer Science and Technology', nz: '计算机科学与技术', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [16000, 'academic-year', 'reference'] } },
  { s: 'gap-wave4-swpu-b-mechanical-engineering-bachelor', u: 'southwest-petroleum-university', ne: 'Mechanical Engineering', nz: '机械工程', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [16000, 'academic-year', 'reference'] } },
  { s: 'gap-wave4-swpu-m-petroleum-and-natural-gas-engineering-master', u: 'southwest-petroleum-university', ne: 'Petroleum and Natural Gas Engineering', nz: '石油与天然气工程', d: 'master', c: 'engineering', l: 'E', m: 36, a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'not-announced', it: 'autumn', va: '2026-07-30', tu: [20000, 'academic-year', 'reference'] } },
  { s: 'gap-wave5-west-swu-comparative-education-doctorate-english-doctorate', u: 'southwest-university', ne: 'Comparative Education (English-taught PhD)', nz: '比较教育学（英文授课博士）', d: 'doctorate', c: 'humanities', l: 'E', a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-07-31', note: NOTE_11 } },
  { s: 'gap-wave5-west-swu-educational-technology-master-english-master', u: 'southwest-university', ne: 'Educational Technology (English-taught Master)', nz: '教育技术学（英文授课硕士）', d: 'master', c: 'humanities', l: 'E', a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-07-31', note: NOTE_12 } },
  { s: 'gap-wave5-west-swu-teacher-education-master-english-master', u: 'southwest-university', ne: 'Teacher Education (English-taught Master)', nz: '教师教育学（英文授课硕士）', d: 'master', c: 'humanities', l: 'E', a: true, v: 'facts', ps: 'stale', cy: { ay: '2026-2027', st: 'stale', ds: 'published', it: 'autumn', va: '2026-07-31', note: NOTE_13 } },
  { s: 'gap-wave8-swufe-accounting-bachelor-bachelor', u: 'southwestern-university-of-finance-and-economics', ne: 'Accounting (Bachelor\'s Program)', nz: '会计学本科项目', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave8-swufe-business-administration-bachelor-bachelor', u: 'southwestern-university-of-finance-and-economics', ne: 'Business Administration (Bachelor\'s Program)', nz: '工商管理本科项目', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave8-swufe-ecommerce-ai-business-bachelor-bachelor', u: 'southwestern-university-of-finance-and-economics', ne: 'E-commerce (AI in Business) (Bachelor\'s Program)', nz: '电子商务（AI商务方向）本科项目', d: 'bachelor', c: 'engineering', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave8-swufe-economics-bachelor-bachelor', u: 'southwestern-university-of-finance-and-economics', ne: 'Economics (Bachelor\'s Program)', nz: '经济学本科项目', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
  { s: 'gap-wave8-swufe-finance-bachelor-bachelor', u: 'southwestern-university-of-finance-and-economics', ne: 'Finance (Bachelor\'s Program)', nz: '金融学本科项目', d: 'bachelor', c: 'business', l: 'E', m: 48, a: true, v: 'facts', ps: 'stale' },
]


// ---------------------------------------------------------------------------
// Hand-written overrides for programmes whose verified admission-cycle records
// carry full requirement lists in a single language (translated faithfully here).
// ---------------------------------------------------------------------------

const SJTU_FACULTY: Record<string, LocalizedText> = {
  'shanghai-jiao-tong-university-aerospace-engineering-bachelor-chinese': t('School of Aeronautics and Astronautics', '航空航天学院'),
  'shanghai-jiao-tong-university-artificial-intelligence-bachelor-chinese': t('School of Artificial Intelligence', '人工智能学院'),
  'shanghai-jiao-tong-university-biomedical-engineering-bachelor-chinese': t('School of Biomedical Engineering', '生物医学工程学院'),
  'shanghai-jiao-tong-university-materials-science-and-engineering-bachelor-chinese': t('School of Materials Science and Engineering', '材料科学与工程学院'),
  'shanghai-jiao-tong-university-smart-energy-engineering-bachelor-chinese': t('Smart Energy Innovation College', '智慧能源创新学院'),
}

const SJTU_BACH_LANG = t(
  'Chinese-taught. Provide at least one Chinese proof: HSK 5 with 200 points or above, HSK 6 with 180 points or above, or other equivalent proof (for example a statement that Chinese is the native language). A one-year preparatory route is open only to conditionally admitted applicants whose Chinese does not yet meet the requirement. Separately provide at least one English proof: TOEFL (code D070), IELTS, Duolingo or other English-proficiency evidence.',
  '中文授课。须至少提供一项汉语证明：HSK5级200分（含）以上、HSK6级180分（含）以上，或其他同等证明（如中文为母语的说明）。一年预科路线仅适用于汉语暂未达标的有条件录取申请人。另须至少提供一项英语证明：托福TOEFL（code：D070）、雅思IELTS、多邻国Duolingo或其他英语水平证明。',
)

const SJTU_BACH_ELIG: LocalizedText[] = [
  t('Completed senior high school or an equivalent qualification; final-year students supply a pre-graduation certificate and must obtain the diploma before enrolment.', '高中毕业或具有同等学历；应届毕业生须提供学校开具的预毕业证明，并于入学前取得高中毕业证书。'),
  t('Non-Chinese citizen with a valid foreign passport that meets the Ministry of Education rules on admitting international students; the passport information page must be valid for more than 12 months.', '持外国有效护照的非中国籍公民，符合教育部关于高校接受国际学生的相关规定；护照信息页有效期须大于12个月。'),
  t('Good physical and mental health, no criminal record, and transcripts for all senior-high-school courses.', '身心健康，无违法犯罪记录，并提交高中阶段全部课程成绩单。'),
  t('CSCA scores are required, with at least science-Chinese and mathematics for the chosen major. Applicants who have not yet taken CSCA may first submit the other international or national exam results listed in the guide; conditionally admitted applicants must supply CSCA scores by 30 June 2027 before a formal admission notice is issued.', '须提交CSCA成绩，所选专业至少提供理科中文和数学。尚未参加CSCA者可先提供简章列明的其他国际或本国统一考试成绩；获有条件预录取者须在2027年6月30日前补交CSCA成绩，通过复核后方可获得正式录取通知。'),
  t('Chinese and English proofs, and the CSCA/test results, must be valid; where no validity period is stated they must have been obtained within two years.', 'CSCA、汉语及英语成绩或证明须在有效期内；未列明有效期的，须为两年内获得。'),
  t('Nationality or household-registration proof for both parents. Cases where one or both parents are Chinese citizens, or the applicant is a former Chinese citizen, need the nationality, household-registration, visa, residence-permit and entry/exit records listed in the guide; the Chinese public-security exit-entry authority decides nationality.', '须提交父母双方的国籍或户籍证明；父母一方或双方为中国公民、或申请人原为中国公民等情形，须按简章提交相应国籍、户籍、签证、居留许可及出入境记录；国籍认定以中国公安机关出入境管理部门结论为准。'),
  t('Applicants under 18 on 1 September 2027 (inclusive) need a guardian guarantee for their guardian in China.', '截至2027年9月1日（含）未满18周岁的申请人，须提供在华监护人保证书。'),
  t('The applicant or financial guarantor must show funds of at least CNY 100,000 or the equivalent in foreign currency.', '申请人或其经济担保人须提供不少于10万元人民币或等额外币的经济证明。'),
  t('Shortlisted applicants attend an interview; SJTU then admits provisionally on a comprehensive assessment, and admitted applicants must confirm within two weeks of the result.', '通过学校遴选的申请人须参加面试，学校综合评估择优预录取；预录取后须在结果公布后2周内确认就读。'),
]

const SJTU_BACH_MATS: LocalizedText[] = [
  t('Passport information page valid for more than 12 months; passport details may not change after admission until registration is complete.', '有效期大于12个月的护照信息页；录取后直至入学报到完成前，护照信息不可更改。'),
  t('Senior-high-school diploma or equivalent (pre-graduation certificate accepted for current students), a school profile covering admission requirements, curriculum and grading system, and the full transcript of all courses.', '高中毕业或同等学历证明（应届生可先提供预毕业证明）、高中简介（学校情况、入学要求、课程体系、评分制度等）及高中全部课程成绩单。'),
  t('Signed personal statement and two signed recommendation letters, at least one from a senior-high-school subject teacher.', '本人签字的自述信，以及两封推荐人签字的推荐信，其中至少一封由高中任课教师提供。'),
  t('CSCA scores (late submission only under the conditions in the guide), plus the Chinese and English proofs, each with at least one item.', 'CSCA成绩（延期提交须符合简章所列条件），以及汉语和英语水平证明（各至少一项）。'),
  t('Nationality or household-registration proof for both parents, with the additional records required in the Chinese-parent or former-citizen cases.', '父母双方的国籍或户籍证明；属父母为中国公民或原中国公民情形者，按简章补交相应材料。'),
  t('Guardian guarantee for applicants under 18, and proof of funds of at least CNY 100,000 or the equivalent.', '未满18周岁者的在华监护人保证书，以及不少于10万元人民币或等额外币的经济保证证明。'),
  t('Award certificates if any and other supporting materials requested by SJTU; documents not in Chinese or English need a notarised Chinese or English translation, and supplementary materials must arrive by the requested date.', '获奖证书（如有）及学校要求的其他支撑材料；非中英文材料须附经公证的中文或英文译文，补充材料须在要求时间内提交。'),
]

function sjtuBachelor(f: Fact, base: ProgramDetails): ProgramDetails {
  const fac = SJTU_FACULTY[f.s]
  const uni = UNIS[f.u]
  return {
    ...base,
    faculty: t(`${fac.en}, ${uni.en}`, `${uni.zh}${fac.zh}`),
    overview: t(
      `${f.ne} is a 48-month bachelor’s programme at ${uni.en}, taught in Chinese and hosted by the ${fac.en}. The verified 2027 autumn bachelor guide for international applicants lists three general-admission rounds (Beijing time): round 1 from 18 November 2026 to 5 January 2027, round 2 from 6 January to 28 February 2027 and round 3 from 1 to 31 March 2027. The record shows tuition of CNY 50,000 per academic year (confirmed) and a non-refundable application fee of CNY 800. Classes start in early September 2027; the admission notice gives the exact date. The cycle rows were verified on 17 November 2026.`,
      `${f.nz}是${uni.zh}开设的学制48个月的本科项目，中文授课，由${fac.zh}承办。已核实的2027年秋季国际本科招生简章列有三轮普通批申请（北京时间）：第一轮2026年11月18日至2027年1月5日，第二轮2027年1月6日至2月28日，第三轮2027年3月1日至3月31日。记录学费为每学年50,000元（已确认），申请费800元，缴纳后不予退还。2027年9月初开学，具体时间以录取通知书为准。各轮次数据核实于2026年11月17日。`,
    ),
    qualification: t('Bachelor’s degree programme (undergraduate), 48 months.', '本科层次学历学位项目，学制48个月。'),
    languagePolicy: SJTU_BACH_LANG,
    eligibility: SJTU_BACH_ELIG,
    applicationMaterials: [
      ...SJTU_BACH_MATS,
      t('Apply online at https://apply.sjtu.edu.cn/ and pay the CNY 800 application fee; scholarship applications follow each scholarship’s own rules.', '通过 https://apply.sjtu.edu.cn/ 在线申请并缴纳800元申请费；奖学金申请依各奖学金规定办理。'),
    ],
  }
}


const SJTU_PRE_LANG = t(
  'English is the primary language of instruction. Provide ONE of: TOEFL total of at least 90; IELTS total of at least 6.0; proof of being a native English speaker; or a certificate of at least two years of full-time academic study conducted in English. These are alternatives, not cumulative requirements.',
  '英语为主要授课语言。须提供以下任一项：托福总分不低于90；雅思总分不低于6.0；英语母语者证明；或至少两年全日制英语授课学习证明。这些条件为并列选项，而非叠加要求。',
)

function sjtuPre(base: ProgramDetails): ProgramDetails {
  return {
    ...base,
    faculty: t('Lifelong Education College, Shanghai Jiao Tong University', '上海交通大学继续教育学院'),
    overview: t(
      'Pre-University English Program (0.5 year) is a non-degree, English-medium preparation programme at Shanghai Jiao Tong University for international students joining the ongoing one-year cohort in February 2027, with three subject-preparation tracks: Science, Engineering & Agriculture; Medicine; and Humanities & Social Sciences. The spring route is one semester and offers limited places for outstanding mid-term transfer students. The record shows a published application closing date in January 2027, tuition of CNY 46,800 for the whole programme (confirmed) and a CNY 800 non-refundable application fee. Registration is in mid-February 2027, and each programme runs only if at least ten students enrol, otherwise it is cancelled with a full tuition refund. The cycle row was verified on 18 October 2026.',
      '预科英语项目（0.5年）是上海交通大学面向国际学生开设的非学历英语授课预科项目，学生于2027年2月插班进入正在进行的一年制班级，设有理工农、医学、人文社科三个学科预备方向。春季路线为一个学期，名额有限，面向优秀的学期中转入学生。记录显示已公布2027年1月的申请截止日期，学费为全项目46,800元（已确认），申请费800元且不予退还。2027年2月中旬报到；每个项目须至少十名学生注册方可开班，否则取消并全额退还学费。该批次数据核实于2026年10月18日。',
    ),
    qualification: t('Non-degree extension programme; not related to a credit or degree.', '非学历继续教育项目；与学分或学位无关。'),
    languagePolicy: SJTU_PRE_LANG,
    curriculumHighlights: [
      t('Mathematics, language and academic-skills development, cultural activities and progression counselling.', '数学、语言与学术技能培养、文化活动及升学指导。'),
      t('Three preparation tracks: Science, Engineering & Agriculture; Medicine; and Humanities & Social Sciences; choose one or two major electives and one general elective each semester.', '设有理工农、医学、人文社科三个预备方向；每学期选择一到两门专业选修课和一门通识选修课。'),
      t('The curriculum table lists the second semester as 10 weeks including examinations; tuition covers CSCA preparation, HSK mock examinations and undergraduate application guidance.', '课程表显示第二学期为10周（含考试）；学费包含CSCA备考、HSK模拟考试和本科申请指导。'),
      t('Admission to a bachelor’s programme needs its own assessment; the notice describes priority after passing the official assessment.', '进入本科项目须另行通过相应评估；简章称通过官方评估后可获优先考虑。'),
    ],
    eligibility: [
      t('High school diploma or above.', '高中毕业及以上学历。'),
      t('Non-Chinese citizen with a valid foreign passport, meeting the Ministry of Education rules including Document No. 12 (2020).', '持有效外国护照的非中国籍公民，符合教育部规定（含教外函〔2020〕12号）。'),
      t('Good physical and mental health and no criminal record; age at least 16 and strictly under 23.', '身心健康，无犯罪记录；年龄须满16周岁且未满23周岁。'),
      t('Spring entry is a limited mid-term transfer opportunity for outstanding students; admission follows a comprehensive review and an integrative test or interview where applicable.', '春季入学为面向优秀学生的有限学期中转入机会；综合审核录取，必要时须参加综合测试或面试。'),
      SJTU_PRE_LANG,
    ],
    applicationMaterials: [
      t('High school diploma or equivalent (prospective graduates may supply an official transcript as proof), a high school profile, and a transcript covering all courses.', '高中毕业证书或同等学历证明（应届生可提供官方成绩单作为证明）、高中简介及覆盖全部课程的成绩单。'),
      t('Passport information page valid for more than six months, a colour hat-free portrait photo, a signed 600–1,000-word personal statement and one signed recommendation letter with the recommender’s email and phone number.', '有效期超过六个月的护照信息页、彩色免冠证件照、本人签字的600–1000词自述信，以及一封附推荐人邮箱和电话的签字推荐信。'),
      t('Standardised international or national school-leaving test results such as SAT, AP, ACT, A-Level, IB or UEC; a written explanation may replace them if unavailable.', 'SAT、AP、ACT、A-Level、IB或UEC等国际标准化或本国毕业/升学考试成绩；无法提供时可提交书面说明。'),
      t('Birth certificate and nationality or household-registration evidence for both parents; where a parent is a Chinese citizen or the applicant formerly held Chinese nationality, the extra nationality, permanent-residence, visa, residence-permit and entry/exit records and a Statement of Integrity listed in the notice.', '出生证明及父母双方的国籍或户籍证明；父母为中国公民或申请人原为中国公民的，须按简章补交国籍、永久居留、签证、居留许可、出入境记录及诚信声明。'),
      t('Guardian Guarantee Form for spring applicants under 18 on 1 February 2027 (inclusive); award certificates and other materials requested by SJTU are optional extras.', '2027年2月1日（含）未满18周岁的春季申请人须提供监护人保证书；获奖证书及学校要求的其他材料按需提交。'),
      t('Proof of English proficiency (one of the alternatives above). Documents not in Chinese or English need notarised translations; paper originals are not required at application, and false or incomplete information can cancel application, enrolment or study eligibility.', '英语水平证明（上述任一选项）。非中英文材料须附经公证的译文；申请时无需纸质材料，信息不真实或不完整可导致申请、入学或学习资格被取消。'),
    ],
    campus: t('Qibao Campus, 2678 Qixin Road, Minhang District, Shanghai.', '上海市闵行区七莘路2678号七宝校区。'),
  }
}

const SWJTU_FACULTY = t('School of International Education, Southwest Jiaotong University', '西南交通大学国际教育学院')

const SWJTU_LANG = t(
  'The official notice explicitly lists English and Chinese as teaching languages. Class placement follows the university entry test; the published HSK 3 and HSK 4–5 levels are learning goals, and no mandatory HSK entrance score is specified.',
  '官方简章明确列为英文及中文授课。学校依入学测试安排班级；公布的HSK3、HSK4–5级为学习目标，简章未规定必须达到的HSK入学分数。',
)

const SWJTU_ELIG: LocalizedText[] = [
  t('Non-Chinese citizen aged 17–50, in good physical and mental health, with no illegal or disciplinary record; comply with Chinese law and university rules.', '非中国籍、17—50周岁，身心健康，无违法违纪记录，并遵守中国法律法规及校规。'),
  t('Able to fund study and living costs in China. The notice requests an academic certificate but does not specify a minimum qualification level.', '能够承担在华学习和生活费用。简章要求学历证明，但未明确最低学历等级。'),
  t('Class level is assigned using an entry test. HSK 3 and HSK 4/5 are the stated learning goals for elementary and intermediate classes, rather than published entrance-score thresholds.', '学校依入学测试安排班级。初级HSK3、中级HSK4/5属于学习目标，并非简章公布的入学分数门槛。'),
]

const SWJTU_MATS: LocalizedText[] = [
  t('Passport identity page; the notice requires validity beyond September 2027. Renew the passport before applying if necessary.', '护照首页；简章要求有效期晚于2027年9月，不符合时先换发护照。'),
  t('Academic transcripts and a notarised academic certificate. If either document is not in Chinese or English, provide a notarised Chinese or English translation.', '成绩单；经公证的学历证明。两类文件如非中英文，须另附经公证的中文或英文译文。'),
  t('Complete Foreigner Physical Examination Form in English, with the doctor’s signature, hospital seal and stamped photo; keep the original. Results are valid for six months.', '英文填写且检查项目完整的外国人体格检查表，须有医生签名、医院公章及盖章照片；保留原件，体检结果有效期6个月。'),
  t('Bank statement, deposit certificate or signed sponsor statement covering tuition and living expenses in China.', '足以承担在华学费和生活费的银行对账单、存款证明或担保人签署的资助证明。'),
  t('Valid non-criminal record from the local public-security authority, normally issued within six months before the application.', '所在地公安机关出具的有效无犯罪记录证明，通常应在申请日前6个月以内开具。'),
  t('Applicants under 18 must provide legal documents for an entrusted guardian in China; applicants already in China must also provide their current visa or residence-permit page.', '未满18周岁须提供在华委托监护法律文件；已在中国者另须提供现持签证或居留许可页。'),
  t('Upload clear, genuine and valid documents through the online system; email and paper applications are not accepted.', '材料须清晰、真实、有效并通过系统上传；不接受邮件或纸质申请。'),
]

function swjtuLanguage(f: Fact, base: ProgramDetails): ProgramDetails {
  const elementary = f.s.endsWith('elementary')
  const note = f.cy?.note
  return {
    ...base,
    faculty: SWJTU_FACULTY,
    overview: t(
      `${f.ne} is a non-degree Chinese-language programme at Southwest Jiaotong University for the spring 2027 term (March–July). ${elementary ? 'Elementary study lasts two semesters.' : 'Intermediate study lasts one semester.'} The record shows a published application end date of 1 January 2027 (apply early and confirm the exact cutoff), tuition of CNY 7,000 per semester or CNY 14,000 per academic year (confirmed), and an application fee of CNY 400 payable after preliminary qualification review. The cycle row was verified on 17 October 2026.`,
      `${f.nz}是西南交通大学2027年春季学期（3—7月）的非学历汉语项目。${elementary ? '初级班学习2个学期。' : '中级班学习1个学期。'}记录显示已公布的报名截止日期为2027年1月1日（请提前报名并向学校确认精确截止时点），学费每学期7,000元或每学年14,000元（已确认），初审合格后须缴申请费400元。该批次数据核实于2026年10月17日。`,
    ),
    languagePolicy: SWJTU_LANG,
    eligibility: SWJTU_ELIG,
    applicationMaterials: note
      ? [...SWJTU_MATS, t(`Note from the admission-cycle record: ${note.en ?? ''}`, `招生批次记录中的说明：${note.zh ?? ''}`)]
      : SWJTU_MATS,
  }
}

export const PROGRAM_DETAIL_SHARD_7: Record<string, ProgramDetails> = Object.fromEntries(
  FACTS.map((f): [string, ProgramDetails] => {
    const base = build(f)
    if (f.s in SJTU_FACULTY) return [f.s, sjtuBachelor(f, base)]
    if (f.s === 'sjtu-pre-university-english-half-year-spring-2027') return [f.s, sjtuPre(base)]
    if (f.s.startsWith('southwest-jiaotong-university-chinese-language-')) return [f.s, swjtuLanguage(f, base)]
    return [f.s, base]
  }),
)

