import type { LaunchLocale } from './config'
import type {
  ProgramFitEvaluation,
  ProgramFitFactCategory,
  ProgramFitGroundSource,
} from '@/lib/cv-insights-types'

export type RankingSystem = 'qs' | 'the' | 'usnews' | 'arwu'
export type PoolBannerCounts = {
  activeCycles: number
  activePrograms: number
  activeUniversities: number
  fullCatalogTotal: number
  evaluatedTotal?: number
}
import type { RequirementGroup } from '@/lib/match-requirements'
import type { MatchReasonKey } from '@/lib/student-matching'

export type MatchSortMode = 'best' | 'rank' | 'deadline' | 'tuition'

type State = 'met' | 'unknown' | 'conflict'
type Copy = {
  viewDetails: string; close: string; assessment: string; requirements: string; requirementsNote: string
  noRequirements: string; languageProof: string; nextSteps: string; fullPage: string; round: string
  educationHint: string; expectedGradHint: string; perYear: string; degreePrompt: string; degreePromptDetail: string
  confirmedHeading: (count: number) => string
  verifyHeading: (count: number) => string
  verifyHint: string
  noConfirmedHint: string
  showAll: (count: number) => string
  showFirstFive: string
  sortLabel: string
  sortModes: Record<MatchSortMode, string>
  qsTag: (rank: number) => string
  bestRankTag: (rank: number, system?: RankingSystem) => string
  poolBannerTitle: string
  poolBannerBody: (counts: PoolBannerCounts) => string
  poolBannerCatalogCta: string
  verificationBadges: {
    verified: string
    collected: string
    partial: string
  }
  unverifiedAiNote: string
  externalSourceLink: string
  evaluateWithAtlasAi: string
  addNoteHeading: string
  addNotePlaceholder: string
  addNoteButton: string
  addNoteLimitReached: string
  noteCategories: Record<ProgramFitFactCategory, string>
  checklistHint: string
  m4InsightsTitle: string
  m4FocusLabel: string
  m4StrengthsLabel: string
  m4GapsLabel: string
  m4FitHeading: string
  m4FitButton: string
  m4FitLoading: string
  m4FitEta: string
  m4FitCancel: string
  m4FitNote: string
  m4FitError: string
  m4FitRateLimited: string
  m4FitRetry: string
  m4FitEvaluatingBadge: string
  m4FitUpdatedTag: (version: number) => string
  m4FitReevaluate: string
  m4FitReevaluatedNote: string
  m4FactsHeading: string
  m4FactsRemove: string
  m4ChatHeading: string
  m4ChatIntro: string
  m4ChatPlaceholder: string
  m4ChatSend: string
  m4ChatSending: string
  m4ChatPrivacy: string
  m4ChatError: string
  m4ChatRateLimited: string
  m4ChatGrounded: string
  m4ChatSaveFact: string
  m4ChatSources: Record<ProgramFitGroundSource, string>
  m4QuickPrompts: {
    passport: { label: string; template: string }
    scores: { label: string; template: string }
    budget: { label: string; template: string }
    deadline: { label: string; question: string }
  }
  m4Advantages: string
  m4Risks: string
  m4ActionPlan: string
  m4Questions: string
  m4Disclaimer: string
  m4Verdicts: Record<ProgramFitEvaluation['fitVerdict'], string>
  groups: Record<RequirementGroup, string>
  short: Record<MatchReasonKey, string>
  states: Record<State, string>
  taught: (language: string) => string
  chip: (label: string, state: string) => string
  summary: (counts: Record<State, number>) => string
}

const join = (parts: Array<string | false>) => parts.filter(Boolean).join(' · ')

const formatBestRank = (fallbackPrefix: string, rank: number, system?: RankingSystem) => {
  if (system === 'qs') return `QS #${rank}`
  if (system === 'the') return `THE #${rank}`
  if (system === 'arwu') return `ARWU #${rank}`
  if (system === 'usnews') return `U.S. News #${rank}`
  return `${fallbackPrefix} #${rank}`
}

const copy: Record<LaunchLocale, Copy> = {
  en: {
    viewDetails: 'View details', close: 'Close', assessment: 'How it fits your profile', requirements: 'Admission requirements',
    requirementsNote: 'Quoted from the university’s official page. Check the original before applying.',
    noRequirements: 'The official page does not list requirements we can check yet.', languageProof: 'Language scores',
    nextSteps: 'Sources and next steps', fullPage: 'Open full program page', round: 'Admission round',
    educationHint: 'Compare with the education requirements below.',
    expectedGradHint: 'Final-year students may apply with an expected graduation certificate; confirm the formal diploma deadline below.',
    perYear: '/ year',
    degreePrompt: 'Choose a target degree for sharper recommendations',
    degreePromptDetail: 'Your results currently mix degree levels.',
    confirmedHeading: n => `Confirmed matches (${n})`,
    verifyHeading: n => `Worth verifying (${n})`,
    verifyHint: 'No conflicts with your choices, but one or more requested details are not yet confirmed on the official page.',
    noConfirmedHint: 'No current program confirms every selected filter yet. Review the programs worth verifying below.',
    showAll: n => `Show all ${n} programs`,
    showFirstFive: 'Show first 5',
    sortLabel: 'Sort by',
    sortModes: { best: 'Best overall', rank: 'University rank', deadline: 'Earliest deadline', tuition: 'Lowest tuition' },
    qsTag: rank => `QS #${rank}`,
    bestRankTag: (rank, system) => formatBestRank('Best', rank, system),
    poolBannerTitle: 'Expanded AI matching pool with verification separation',
    poolBannerBody: counts => `Instant AI eligibility matching screens ${counts.activeCycles.toLocaleString('en')} deeply verified active cycles (${counts.activePrograms.toLocaleString('en')} reviewed programs across ${counts.activeUniversities.toLocaleString('en')} universities) plus ${(counts.evaluatedTotal ?? counts.fullCatalogTotal).toLocaleString('en')} additional indexed listings (${counts.fullCatalogTotal.toLocaleString('en')} total programs in directory, separately labeled for official check).`,
    poolBannerCatalogCta: 'Browse full catalog',
    verificationBadges: {
      verified: 'Verified official',
      collected: 'Source collected · Unverified',
      partial: 'Official · Partial evidence',
    },
    unverifiedAiNote: 'Needs official check: AI deep fit evaluation is restricted to verified official cycles. Review the full program page or external source below before applying.',
    externalSourceLink: 'Open source listing',
    evaluateWithAtlasAi: 'Evaluate with Atlas AI',
    addNoteHeading: '+ Add profile note',
    addNotePlaceholder: 'e.g. GPA 3.7/4.0, non-Chinese passport, target CSC track',
    addNoteButton: 'Add note',
    addNoteLimitReached: 'Limit of 6 shared notes reached. Remove one to add another.',
    noteCategories: {
      other: 'General note',
      passport: 'Nationality / passport',
      scores: 'Scores / GPA',
      budget: 'Budget / funding',
      timeline: 'Timeline / intake',
    },
    checklistHint: 'Tip: Click “+ Checklist” on 2–4 programs to generate a free side-by-side material & deadline checklist.',
    m4InsightsTitle: 'AI Agent academic summary',
    m4FocusLabel: 'Focus keywords',
    m4StrengthsLabel: 'Academic highlights',
    m4GapsLabel: 'Key checks before applying',
    m4FitHeading: 'AI Agent deep fit & gap advisor',
    m4FitButton: 'Evaluate fit with AI Agent',
    m4FitLoading: 'Atlas AI Agent is reviewing this cycle’s official rules…',
    m4FitEta: 'Usually takes 15–25s while checking official eligibility, language rules, and deadlines.',
    m4FitCancel: 'Cancel evaluation',
    m4FitNote: 'Uses only your confirmed study filters (plus your consented academic excerpt and added details, if shared) and this cycle’s official catalog facts.',
    m4FitError: 'Could not generate an AI Agent evaluation right now. Try again shortly.',
    m4FitRateLimited: 'AI evaluations are busy right now. Please wait a moment and try again.',
    m4FitRetry: 'Retry evaluation',
    m4FitEvaluatingBadge: 'AI evaluating…',
    m4FitUpdatedTag: v => `Updated with your details (v${v})`,
    m4FitReevaluate: 'Re-evaluate with updated details',
    m4FitReevaluatedNote: 'Fit evaluation refreshed with your added details.',
    m4FactsHeading: 'Added context (shared across programs in this session)',
    m4FactsRemove: 'Remove',
    m4ChatHeading: 'Follow-up chat & add details',
    m4ChatIntro: 'Ask follow-up questions about this cycle or add nationality, GPA, test scores, or budget details for grounded answers.',
    m4ChatPlaceholder: 'e.g. I hold a German passport, budget 120k CNY, HSK 5 (215) — what gaps remain?',
    m4ChatSend: 'Send',
    m4ChatSending: 'Replying…',
    m4ChatPrivacy: 'Do not enter passport numbers, IDs, phone numbers, or email addresses.',
    m4ChatError: 'Could not reply right now. Please try again.',
    m4ChatRateLimited: 'Too many follow-up questions right now. Please wait a moment and try again.',
    m4ChatGrounded: 'Grounded in',
    m4ChatSaveFact: 'Save & re-evaluate',
    m4ChatSources: {
      eligibility: 'Eligibility',
      language: 'Language rules',
      deadline: 'Deadline',
      tuition: 'Tuition & funds',
      materials: 'Materials',
      profile: 'Your profile',
    },
    m4QuickPrompts: {
      passport: { label: '+ Nationality / passport', template: 'I hold a [Country] passport (no Chinese citizenship) and want to confirm my eligibility for this cycle.' },
      scores: { label: '+ Language score / GPA', template: 'My GPA is [__] and my IELTS/TOEFL/HSK score is [__]. Do I meet this cycle’s academic and language thresholds?' },
      budget: { label: '+ Budget / financial proof', template: 'My annual budget is around [__] CNY and I can prepare bank/financial guarantee proof. Does that cover tuition and living rules?' },
      deadline: { label: 'Ask deadlines & documents', question: 'What is the exact deadline for this cycle, and what core application materials must be prepared first?' },
    },
    m4Advantages: 'Where your profile fits',
    m4Risks: 'Risks and gaps to check',
    m4ActionPlan: 'Suggested next steps',
    m4Questions: 'Questions to ask admissions',
    m4Disclaimer: 'Generated by Atlas AI Agent from verified official clauses. Not an admission guarantee.',
    m4Verdicts: { strong: 'Strong fit', moderate: 'Good fit · verify details', stretch: 'Stretch · notable gaps', verify: 'Key rules unconfirmed' },
    groups: { education: 'Education', exam: 'Entrance exams', language: 'Language', identity: 'Nationality and documents',
      finance: 'Financial proof', process: 'Selection', personal: 'Age, health and conduct', other: 'Other requirements' },
    short: { education: 'Education', field: 'Field', degree: 'Degree', language: 'Language', intake: 'Intake', budget: 'Budget', languageProof: 'Language score' },
    states: { met: 'matches', unknown: 'to check', conflict: 'differs' },
    taught: language => `Taught in ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `${c.met} match`, c.unknown > 0 && `${c.unknown} to check`, c.conflict > 0 && `${c.conflict} differ`]),
  },
  zh: {
    viewDetails: '查看详情', close: '关闭', assessment: '与你的条件对照', requirements: '申请条件',
    requirementsNote: '以下内容摘自学校官网，申请前请以原文为准。', noRequirements: '官网暂未列出可核对的申请条件。',
    languageProof: '语言成绩要求', nextSteps: '官方来源与下一步', fullPage: '查看完整项目页', round: '招生批次',
    educationHint: '请对照下方「学历」条件核对。',
    expectedGradHint: '官网注明应届生可先交预毕业证明，请核对正式毕业证补交时间。',
    perYear: '/ 年',
    degreePrompt: '选择目标学位，推荐会更精准', degreePromptDetail: '当前结果包含不同学位层次的项目。',
    confirmedHeading: n => `已确认满足（共 ${n} 个）`,
    verifyHeading: n => `值得核实（共 ${n} 个）`,
    verifyHint: '以下项目未与你的条件冲突，但部分你明确要求的条件官网暂未确认，建议点开详情核实。',
    noConfirmedHint: '目前没有项目在官网上确认满足你的全部条件，可先查看下方「值得核实」的项目。',
    showAll: n => `查看全部 ${n} 个`,
    showFirstFive: '只显示前 5 个',
    sortLabel: '排序方式',
    sortModes: { best: '综合推荐', rank: '学校排名优先', deadline: '截止日期最近', tuition: '学费最低' },
    qsTag: rank => `QS #${rank}`,
    bestRankTag: (rank, system) => formatBestRank('最佳', rank, system),
    poolBannerTitle: '扩展 AI 匹配池与官方核验分层说明',
    poolBannerBody: counts => `即时 AI 条件匹配现已覆盖 ${counts.activeCycles.toLocaleString('zh')} 个深度核验当期招生批次（涉及 ${counts.activeUniversities.toLocaleString('zh')} 所高校的 ${counts.activePrograms.toLocaleString('zh')} 个核验项目），并同步筛查其余 ${(counts.evaluatedTotal ?? counts.fullCatalogTotal).toLocaleString('zh')} 个已采集索引项目（目录合计 ${counts.fullCatalogTotal.toLocaleString('zh')} 个，与官方核验项目严格分层展示）。`,
    poolBannerCatalogCta: '浏览完整项目库',
    verificationBadges: {
      verified: '官方已核验',
      collected: '第三方来源采集 · 待核验',
      partial: '官方部分信息',
    },
    unverifiedAiNote: '需官网核实：AI 深度适配评估仅针对官方已核验当期批次开放。请查看完整项目页或下方原始来源链接确认条件。',
    externalSourceLink: '查看来源页面',
    evaluateWithAtlasAi: 'Atlas AI 评估',
    addNoteHeading: '+ 添加补充背景',
    addNotePlaceholder: '例如：GPA 3.7/4.0、持非中国籍护照、计划申请奖学金',
    addNoteButton: '添加备注',
    addNoteLimitReached: '最多保留 6 条共享备注，请先移除一条再添加。',
    noteCategories: {
      other: '综合备注',
      passport: '国籍 / 护照',
      scores: '成绩 / GPA',
      budget: '预算 / 资金',
      timeline: '时间线 / 入学季',
    },
    checklistHint: '提示：勾选 2–4 个项目「+ 加入清单」，可免费生成跨校材料对比与截止时间表。',
    m4InsightsTitle: 'AI 顾问学业背景深度解读',
    m4FocusLabel: '细分方向关键词',
    m4StrengthsLabel: '学业亮点',
    m4GapsLabel: '申请前重点核对',
    m4FitHeading: 'AI Agent 深度匹配与顾问追问',
    m4FitButton: '启动 AI Agent 深度评估此项目',
    m4FitLoading: 'Atlas AI 顾问正在对照该批次官网条件深度评估…',
    m4FitEta: '通常需要 15–25 秒，正在逐条核对官网学历门槛、语言标准与截止时间。',
    m4FitCancel: '取消评估',
    m4FitNote: '仅使用你确认的选校条件（及已同意分享的脱敏摘录与补充信息）与本批次官网核验条款，不含联系方式。',
    m4FitError: '暂时无法生成 AI 深度评估，请稍后重试。',
    m4FitRateLimited: '当前 AI 评估请求较密集，请稍等片刻后再试。',
    m4FitRetry: '重新评估',
    m4FitEvaluatingBadge: 'AI 评估中…',
    m4FitUpdatedTag: v => `已结合补充信息更新 (v${v})`,
    m4FitReevaluate: '用补充信息重新评估',
    m4FitReevaluatedNote: '已根据你补充的背景信息重新生成匹配结论。',
    m4FactsHeading: '已补充的背景信息（本次会话跨项目共享）',
    m4FactsRemove: '移除',
    m4ChatHeading: '继续追问或补充信息',
    m4ChatIntro: '可继续追问该项目细节，或补充护照/国籍、GPA、语言成绩、预算等情况，AI 顾问会严格依据官网条款作答。',
    m4ChatPlaceholder: '例如：我持德国护照，年预算 12 万人民币，HSK 5 级 215 分，还有哪些硬性缺口？',
    m4ChatSend: '发送',
    m4ChatSending: '回复中…',
    m4ChatPrivacy: '请勿输入护照号、身份证号、手机号或邮箱。',
    m4ChatError: '暂时无法回复，请稍后重试。',
    m4ChatRateLimited: '当前追问较频繁，请稍等片刻再发送。',
    m4ChatGrounded: '依据',
    m4ChatSaveFact: '保存并重新评估',
    m4ChatSources: {
      eligibility: '学历/资格条款',
      language: '语言条款',
      deadline: '截止日期',
      tuition: '学费/资金要求',
      materials: '申请材料',
      profile: '你的背景资料',
    },
    m4QuickPrompts: {
      passport: { label: '补充护照/国籍', template: '我持有[国家]普通护照（非中国籍），想确认是否符合该项目的国籍与申请资格条款。' },
      scores: { label: '补充语言成绩/GPA', template: '我的 GPA 为[__]，语言成绩为[雅思/托福/HSK __]，请问是否满足本项目硬性要求？' },
      budget: { label: '调整预算/资金证明', template: '我的年预算约[__]万元人民币，可提供对应银行存款证明，请问学费与担保条款是否够用？' },
      deadline: { label: '问截止时间/材料', question: '这个批次最晚什么时候截止？我最先需要重点准备哪几项核心申请材料？' },
    },
    m4Advantages: '匹配优势',
    m4Risks: '风险与待核缺口',
    m4ActionPlan: '截止前行动建议',
    m4Questions: '建议向招生办确认的问题',
    m4Disclaimer: '由本站独立 AI Agent 基于当前官网核验条款生成，仅作决策参考，不构成录取保证。',
    m4Verdicts: { strong: '高度匹配', moderate: '较为匹配 · 需核实细节', stretch: '存在明显差距', verify: '关键条款待确认' },
    groups: { education: '学历', exam: '入学考试', language: '语言', identity: '国籍与证件', finance: '经济证明',
      process: '选拔流程', personal: '年龄、健康与品行', other: '其他要求' },
    short: { education: '学历', field: '专业', degree: '学位', language: '授课语言', intake: '入学季', budget: '预算', languageProof: '语言成绩' },
    states: { met: '符合', unknown: '待核', conflict: '不符' },
    taught: language => `${language}授课`,
    chip: (label, state) => `${label}${state}`,
    summary: c => join([c.met > 0 && `${c.met} 项符合`, c.unknown > 0 && `${c.unknown} 项待核`, c.conflict > 0 && `${c.conflict} 项不符`]),
  },
  ru: {
    viewDetails: 'Подробнее', close: 'Закрыть', assessment: 'Соответствие вашему профилю', requirements: 'Условия поступления',
    requirementsNote: 'Текст с официальной страницы вуза. Перед подачей сверьтесь с оригиналом.',
    noRequirements: 'На официальной странице пока нет условий для проверки.', languageProof: 'Языковые требования',
    nextSteps: 'Источники и следующие шаги', fullPage: 'Открыть страницу программы', round: 'Набор',
    educationHint: 'Сверьте с требованиями к образованию ниже.',
    expectedGradHint: 'Выпускники последнего курса могут подать справку об ожидаемом выпуске; проверьте срок подачи диплома.',
    perYear: '/ год',
    degreePrompt: 'Выберите степень, чтобы уточнить подбор', degreePromptDetail: 'Сейчас в списке программы разных уровней.',
    confirmedHeading: n => `Подтверждённые совпадения (${n})`,
    verifyHeading: n => `Стоит уточнить (${n})`,
    verifyHint: 'Конфликтов нет, но часть выбранных условий пока не подтверждена в официальном источнике.',
    noConfirmedHint: 'Нет программ с подтверждением всех фильтров. Посмотрите варианты для проверки ниже.',
    showAll: n => `Показать все (${n})`,
    showFirstFive: 'Показать первые 5',
    sortLabel: 'Сортировка',
    sortModes: { best: 'Лучшее совпадение', rank: 'Рейтинг вуза', deadline: 'Ближайший срок', tuition: 'Ниже стоимость' },
    qsTag: rank => `QS #${rank}`,
    bestRankTag: (rank, system) => formatBestRank('Топ', rank, system),
    poolBannerTitle: 'Расширенный пул AI-подбора с разделением по уровню проверки',
    poolBannerBody: counts => `Мгновенный AI-подбор охватывает ${counts.activeCycles.toLocaleString('ru')} тщательно проверенных наборов (${counts.activePrograms.toLocaleString('ru')} программ в ${counts.activeUniversities.toLocaleString('ru')} вузах), а также ${(counts.evaluatedTotal ?? counts.fullCatalogTotal).toLocaleString('ru')} доп. программ каталога (всего ${counts.fullCatalogTotal.toLocaleString('ru')}, отмечены отдельно для проверки).`,
    poolBannerCatalogCta: 'Открыть весь каталог',
    verificationBadges: {
      verified: 'Официально проверено',
      collected: 'Из внешнего источника · не проверено',
      partial: 'Официально · неполные данные',
    },
    unverifiedAiNote: 'Требуется официальная проверка: глубокая AI-оценка доступна только для проверенных официальных наборов. Откройте страницу программы или внешний источник ниже.',
    externalSourceLink: 'Открыть источник',
    evaluateWithAtlasAi: 'Оценка Atlas AI',
    addNoteHeading: '+ Добавить заметку о профиле',
    addNotePlaceholder: 'Например: GPA 3.7/4.0, паспорт не КНР, нужен грант',
    addNoteButton: 'Добавить',
    addNoteLimitReached: 'Достигнут лимит в 6 заметок. Удалите одну, чтобы добавить новую.',
    noteCategories: {
      other: 'Общее',
      passport: 'Гражданство / паспорт',
      scores: 'Баллы / GPA',
      budget: 'Бюджет',
      timeline: 'Сроки / набор',
    },
    checklistHint: 'Совет: отметьте 2–4 программы («+ Чек-лист»), чтобы бесплатно сравнить документы и сроки.',
    m4InsightsTitle: 'Анализ профиля AI-агентом',
    m4FocusLabel: 'Ключевые направления',
    m4StrengthsLabel: 'Сильные стороны',
    m4GapsLabel: 'Что проверить до подачи',
    m4FitHeading: 'Глубокая оценка и диалог с AI-агентом',
    m4FitButton: 'Оценить шансы с AI-агентом',
    m4FitLoading: 'AI-агент Atlas проверяет официальные условия этого набора…',
    m4FitEta: 'Обычно занимает 15–25 сек.: проверяем требования, языковые баллы и сроки.',
    m4FitCancel: 'Отменить оценку',
    m4FitNote: 'Используются только ваши подтверждённые фильтры, добавленные сведения и официальные данные без контактов.',
    m4FitError: 'Не удалось выполнить оценку AI-агентом. Попробуйте позже.',
    m4FitRateLimited: 'Сейчас много запросов к AI-оценке. Подождите немного и повторите.',
    m4FitRetry: 'Повторить оценку',
    m4FitEvaluatingBadge: 'AI оценивает…',
    m4FitUpdatedTag: v => `Обновлено с вашими данными (v${v})`,
    m4FitReevaluate: 'Пересчитать с новыми данными',
    m4FitReevaluatedNote: 'Оценка обновлена с учётом добавленных вами сведений.',
    m4FactsHeading: 'Добавленный контекст (общий для текущей сессии)',
    m4FactsRemove: 'Удалить',
    m4ChatHeading: 'Уточняющие вопросы и дополнительные данные',
    m4ChatIntro: 'Задайте вопрос об условиях набора или добавьте гражданство, GPA, баллы и бюджет для точного ответа.',
    m4ChatPlaceholder: 'Например: паспорт Германии, бюджет 120 000 CNY, HSK 5 (215) — что ещё нужно?',
    m4ChatSend: 'Отправить',
    m4ChatSending: 'Ответ…',
    m4ChatPrivacy: 'Не указывайте номер паспорта, ID, телефон или email.',
    m4ChatError: 'Не удалось получить ответ. Попробуйте позже.',
    m4ChatRateLimited: 'Слишком много вопросов подряд. Подождите немного.',
    m4ChatGrounded: 'Источник',
    m4ChatSaveFact: 'Сохранить и пересчитать',
    m4ChatSources: {
      eligibility: 'Квалификация',
      language: 'Язык',
      deadline: 'Сроки',
      tuition: 'Стоимость',
      materials: 'Документы',
      profile: 'Ваш профиль',
    },
    m4QuickPrompts: {
      passport: { label: '+ Гражданство / паспорт', template: 'У меня паспорт [Страна] (не гражданин КНР). Подскажите, подхожу ли я по требованиям?' },
      scores: { label: '+ Языковой балл / GPA', template: 'Мой GPA — [__], сертификат IELTS/TOEFL/HSK — [__]. Достаточно ли этих баллов?' },
      budget: { label: '+ Бюджет / гарантии', template: 'Мой годовой бюджет около [__] CNY, есть банковская выписка. Хватит ли этого?' },
      deadline: { label: 'Сроки и документы', question: 'Какой точный дедлайн у этого набора и какие главные документы нужно подготовить в первую очередь?' },
    },
    m4Advantages: 'Преимущества профиля',
    m4Risks: 'Риски и пробелы',
    m4ActionPlan: 'План действий',
    m4Questions: 'Вопросы в приёмную комиссию',
    m4Disclaimer: 'Сформировано независимым AI-агентом Atlas по официальным правилам. Не является гарантией поступления.',
    m4Verdicts: { strong: 'Высокое совпадение', moderate: 'Хорошее · уточните детали', stretch: 'Сложный вариант', verify: 'Нужно проверить условия' },
    groups: { education: 'Образование', exam: 'Вступительные экзамены', language: 'Язык', identity: 'Гражданство и документы',
      finance: 'Финансовые гарантии', process: 'Отбор', personal: 'Возраст и здоровье', other: 'Прочие условия' },
    short: { education: 'Образование', field: 'Направление', degree: 'Степень', language: 'Язык', intake: 'Набор', budget: 'Бюджет', languageProof: 'Баллы языка' },
    states: { met: 'да', unknown: 'проверить', conflict: 'нет' },
    taught: language => `Обучение: ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `совпадает: ${c.met}`, c.unknown > 0 && `проверить: ${c.unknown}`, c.conflict > 0 && `расхождений: ${c.conflict}`]),
  },
  de: {
    viewDetails: 'Details ansehen', close: 'Schließen', assessment: 'Abgleich mit Ihrem Profil', requirements: 'Zulassungsvoraussetzungen',
    requirementsNote: 'Zitiert von der offiziellen Seite der Hochschule. Prüfen Sie vor der Bewerbung das Original.',
    noRequirements: 'Die offizielle Seite nennt noch keine prüfbaren Voraussetzungen.', languageProof: 'Sprachnachweise',
    nextSteps: 'Quellen und nächste Schritte', fullPage: 'Vollständige Programmseite', round: 'Bewerbungsrunde',
    educationHint: 'Mit den Bildungsvoraussetzungen unten abgleichen.',
    expectedGradHint: 'Abschlussjahrgänge können eine vorläufige Bescheinigung einreichen; Frist für das Zeugnis prüfen.',
    perYear: '/ Jahr',
    degreePrompt: 'Wählen Sie einen Abschluss für genauere Empfehlungen', degreePromptDetail: 'Die Ergebnisse enthalten derzeit verschiedene Abschlussarten.',
    confirmedHeading: n => `Bestätigte Treffer (${n})`,
    verifyHeading: n => `Prüfenswerte Optionen (${n})`,
    verifyHint: 'Keine Widersprüche, aber einzelne gewählte Kriterien sind offiziell noch nicht bestätigt.',
    noConfirmedHint: 'Kein Programm bestätigt alle gewählten Kriterien. Prüfen Sie die Optionen unten.',
    showAll: n => `Alle ${n} anzeigen`,
    showFirstFive: 'Nur erste 5 anzeigen',
    sortLabel: 'Sortieren',
    sortModes: { best: 'Beste Empfehlung', rank: 'Hochschulranking', deadline: 'Nächste Frist', tuition: 'Niedrigste Gebühr' },
    qsTag: rank => `QS #${rank}`,
    bestRankTag: (rank, system) => formatBestRank('Top', rank, system),
    poolBannerTitle: 'Erweiterter Matching-Pool mit Prüfstatus-Trennung',
    poolBannerBody: counts => `Das sofortige AI-Matching prüft ${counts.activeCycles.toLocaleString('de')} tiefgeprüfte aktive Runden (${counts.activePrograms.toLocaleString('de')} Programme an ${counts.activeUniversities.toLocaleString('de')} Hochschulen) sowie ${(counts.evaluatedTotal ?? counts.fullCatalogTotal).toLocaleString('de')} weitere Katalogprogramme (insgesamt ${counts.fullCatalogTotal.toLocaleString('de')}, getrennt zur Prüfung markiert).`,
    poolBannerCatalogCta: 'Gesamtkatalog öffnen',
    verificationBadges: {
      verified: 'Offiziell geprüft',
      collected: 'Aus Quelle erfasst · Ungeprüft',
      partial: 'Offiziell · Teilnachweis',
    },
    unverifiedAiNote: 'Offizielle Prüfung nötig: Die AI-Detailbewertung ist nur für offiziell geprüfte Runden verfügbar. Prüfen Sie die Programmseite oder den Quelllink unten.',
    externalSourceLink: 'Quelle öffnen',
    evaluateWithAtlasAi: 'Mit Atlas AI prüfen',
    addNoteHeading: '+ Profilhinweis hinzufügen',
    addNotePlaceholder: 'z. B. GPA 3,7/4,0, nicht-chinesischer Pass, Stipendienziel',
    addNoteButton: 'Hinzufügen',
    addNoteLimitReached: 'Maximal 6 Hinweise erreicht. Entfernen Sie einen, um fortzufahren.',
    noteCategories: {
      other: 'Allgemein',
      passport: 'Staatsangehörigkeit / Pass',
      scores: 'Noten / GPA',
      budget: 'Budget',
      timeline: 'Zeitplan',
    },
    checklistHint: 'Tipp: Wählen Sie 2–4 Studiengänge („+ Checkliste“), um Unterlagen und Fristen kostenlos zu vergleichen.',
    m4InsightsTitle: 'AI-Berater-Profilanalyse',
    m4FocusLabel: 'Schwerpunkte',
    m4StrengthsLabel: 'Stärken',
    m4GapsLabel: 'Vorab prüfen',
    m4FitHeading: 'AI-Berater: Detailbewertung & Rückfragen',
    m4FitButton: 'Passung mit AI-Berater bewerten',
    m4FitLoading: 'Der Atlas AI-Berater prüft die offiziellen Vorgaben dieser Runde…',
    m4FitEta: 'Dauert meist 15–25 Sek.: Prüfung von Abschluss, Sprachnachweis und Fristen.',
    m4FitCancel: 'Abbrechen',
    m4FitNote: 'Nutzt nur Ihre bestätigten Filter, ergänzten Angaben und offiziellen Katalogdaten ohne Kontaktdaten.',
    m4FitError: 'AI-Bewertung derzeit nicht verfügbar. Bitte erneut versuchen.',
    m4FitRateLimited: 'Derzeit viele AI-Anfragen. Bitte kurz warten und erneut versuchen.',
    m4FitRetry: 'Erneut bewerten',
    m4FitEvaluatingBadge: 'AI prüft…',
    m4FitUpdatedTag: v => `Mit Ihren Angaben aktualisiert (v${v})`,
    m4FitReevaluate: 'Mit ergänzten Angaben neu bewerten',
    m4FitReevaluatedNote: 'Bewertung mit Ihren ergänzten Angaben aktualisiert.',
    m4FactsHeading: 'Ergänzte Angaben (in dieser Sitzung geteilt)',
    m4FactsRemove: 'Entfernen',
    m4ChatHeading: 'Rückfragen stellen oder Angaben ergänzen',
    m4ChatIntro: 'Stellen Sie Rückfragen zu dieser Runde oder ergänzen Sie Staatsangehörigkeit, GPA, Sprachtest oder Budget.',
    m4ChatPlaceholder: 'z. B. Deutscher Pass, Budget 120.000 CNY, HSK 5 (215) – welche Lücken bleiben?',
    m4ChatSend: 'Senden',
    m4ChatSending: 'Antwortet…',
    m4ChatPrivacy: 'Keine Passnummern, Ausweisnummern, Telefonnummern oder E-Mails eingeben.',
    m4ChatError: 'Antwort derzeit nicht möglich. Bitte erneut versuchen.',
    m4ChatRateLimited: 'Zu viele Rückfragen in kurzer Zeit. Bitte kurz warten.',
    m4ChatGrounded: 'Basis',
    m4ChatSaveFact: 'Speichern & neu bewerten',
    m4ChatSources: {
      eligibility: 'Zulassung',
      language: 'Sprachvorgaben',
      deadline: 'Frist',
      tuition: 'Gebühren & Mittel',
      materials: 'Unterlagen',
      profile: 'Ihr Profil',
    },
    m4QuickPrompts: {
      passport: { label: '+ Staatsangehörigkeit', template: 'Ich habe einen [Land]-Pass (keine chinesische Staatsangehörigkeit) und möchte meine Berechtigung prüfen.' },
      scores: { label: '+ Sprachtest / GPA', template: 'Mein GPA beträgt [__] und mein IELTS/TOEFL/HSK-Ergebnis ist [__]. Reicht das für diese Runde?' },
      budget: { label: '+ Budget / Nachweis', template: 'Mein Jahresbudget liegt bei ca. [__] CNY inkl. Banknachweis. Reicht das für Gebühren und Vorgaben?' },
      deadline: { label: 'Fristen & Unterlagen fragen', question: 'Wann endet diese Bewerbungsrunde genau und welche Unterlagen muss ich zuerst vorbereiten?' },
    },
    m4Advantages: 'Passende Stärken',
    m4Risks: 'Risiken und Lücken',
    m4ActionPlan: 'Nächste Schritte',
    m4Questions: 'Fragen an die Zulassungsstelle',
    m4Disclaimer: 'Erstellt von unserem unabhängigen Atlas AI-Berater anhand offizieller Vorgaben. Keine Zulassungsgarantie.',
    m4Verdicts: { strong: 'Starke Passung', moderate: 'Gut · Details prüfen', stretch: 'Anspruchsvoll', verify: 'Offene Bedingungen' },
    groups: { education: 'Bildung', exam: 'Aufnahmeprüfungen', language: 'Sprache', identity: 'Staatsangehörigkeit und Dokumente',
      finance: 'Finanzierungsnachweis', process: 'Auswahlverfahren', personal: 'Alter und Gesundheit', other: 'Weitere Voraussetzungen' },
    short: { education: 'Bildung', field: 'Fach', degree: 'Abschluss', language: 'Sprache', intake: 'Beginn', budget: 'Budget', languageProof: 'Sprachtest' },
    states: { met: 'passt', unknown: 'prüfen', conflict: 'abweichend' },
    taught: language => `Unterricht: ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `${c.met} passend`, c.unknown > 0 && `${c.unknown} zu prüfen`, c.conflict > 0 && `${c.conflict} abweichend`]),
  },
  fr: {
    viewDetails: 'Voir le détail', close: 'Fermer', assessment: 'Adéquation avec votre profil', requirements: 'Conditions d’admission',
    requirementsNote: 'Extrait de la page officielle de l’université. Vérifiez l’original avant de candidater.',
    noRequirements: 'La page officielle ne précise pas encore de conditions vérifiables.', languageProof: 'Niveau de langue',
    nextSteps: 'Sources et prochaines étapes', fullPage: 'Ouvrir la fiche complète', round: 'Session',
    educationHint: 'Comparez avec les conditions de diplôme ci-dessous.',
    expectedGradHint: 'Une attestation de fin d’études peut être acceptée ; vérifiez la date limite de remise du diplôme.',
    perYear: '/ an',
    degreePrompt: 'Choisissez un diplôme visé pour affiner les suggestions', degreePromptDetail: 'Les résultats mélangent actuellement plusieurs niveaux.',
    confirmedHeading: n => `Correspondances confirmées (${n})`,
    verifyHeading: n => `À vérifier (${n})`,
    verifyHint: 'Aucun conflit avec vos choix, mais certains critères demandés ne sont pas encore confirmés sur la page officielle.',
    noConfirmedHint: 'Aucun programme ne confirme encore tous vos critères. Consultez les options à vérifier ci-dessous.',
    showAll: n => `Afficher les ${n} programmes`,
    showFirstFive: 'Afficher les 5 premiers',
    sortLabel: 'Trier par',
    sortModes: { best: 'Meilleur choix', rank: 'Classement', deadline: 'Échéance proche', tuition: 'Frais les plus bas' },
    qsTag: rank => `QS #${rank}`,
    bestRankTag: (rank, system) => formatBestRank('Top', rank, system),
    poolBannerTitle: 'Base de matching élargie avec séparation de vérification',
    poolBannerBody: counts => `Le matching IA instantané couvre ${counts.activeCycles.toLocaleString('fr')} sessions actives vérifiées (${counts.activePrograms.toLocaleString('fr')} programmes dans ${counts.activeUniversities.toLocaleString('fr')} universités) ainsi que ${(counts.evaluatedTotal ?? counts.fullCatalogTotal).toLocaleString('fr')} autres programmes collectés (${counts.fullCatalogTotal.toLocaleString('fr')} au total dans le catalogue, distingués pour vérification).`,
    poolBannerCatalogCta: 'Voir tout le catalogue',
    verificationBadges: {
      verified: 'Vérifié officiel',
      collected: 'Collecté · Non vérifié',
      partial: 'Officiel · Partiel',
    },
    unverifiedAiNote: 'Vérification officielle requise : l’évaluation approfondie par l’Agent IA est réservée aux sessions officielles vérifiées. Consultez la fiche du programme ou la source ci-dessous.',
    externalSourceLink: 'Voir la source',
    evaluateWithAtlasAi: 'Évaluer (Atlas AI)',
    addNoteHeading: '+ Ajouter une note de profil',
    addNotePlaceholder: 'ex. GPA 3,7/4,0, passeport non chinois, objectif bourse',
    addNoteButton: 'Ajouter',
    addNoteLimitReached: 'Limite de 6 notes atteinte. Retirez-en une pour en ajouter.',
    noteCategories: {
      other: 'Général',
      passport: 'Nationalité / passeport',
      scores: 'Notes / GPA',
      budget: 'Budget',
      timeline: 'Calendrier',
    },
    checklistHint: 'Astuce : cochez 2 à 4 programmes (« + Check-list ») pour comparer gratuitement pièces et échéances.',
    m4InsightsTitle: 'Analyse académique par l’Agent IA',
    m4FocusLabel: 'Mots-clés académiques',
    m4StrengthsLabel: 'Atouts identifiés',
    m4GapsLabel: 'Points à vérifier',
    m4FitHeading: 'Évaluation approfondie et échange avec l’Agent IA',
    m4FitButton: 'Évaluer l’adéquation avec l’Agent IA',
    m4FitLoading: 'L’Agent IA Atlas compare votre profil aux règles officielles…',
    m4FitEta: 'Prend généralement 15 à 25 s : vérification des diplômes, tests de langue et dates limites.',
    m4FitCancel: 'Annuler l’évaluation',
    m4FitNote: 'Utilise uniquement vos critères confirmés, informations ajoutées et données officielles de cette session, sans coordonnées.',
    m4FitError: 'Impossible de générer l’évaluation de l’Agent IA pour le moment.',
    m4FitRateLimited: 'Les évaluations IA sont très sollicitées. Patientez un instant avant de réessayer.',
    m4FitRetry: 'Relancer l’évaluation',
    m4FitEvaluatingBadge: 'Analyse IA…',
    m4FitUpdatedTag: v => `Mis à jour avec vos précisions (v${v})`,
    m4FitReevaluate: 'Réévaluer avec vos précisions',
    m4FitReevaluatedNote: 'Évaluation actualisée avec vos informations complémentaires.',
    m4FactsHeading: 'Précisions ajoutées (partagées durant cette session)',
    m4FactsRemove: 'Retirer',
    m4ChatHeading: 'Poser une question ou préciser votre profil',
    m4ChatIntro: 'Posez vos questions sur cette session ou précisez nationalité, moyenne, score linguistique ou budget.',
    m4ChatPlaceholder: 'ex. Passeport français, budget 120 000 CNY, HSK 5 (215) — que manque-t-il ?',
    m4ChatSend: 'Envoyer',
    m4ChatSending: 'Réponse…',
    m4ChatPrivacy: 'N’indiquez ni numéro de passeport, ni pièce d’identité, téléphone ou e-mail.',
    m4ChatError: 'Impossible de répondre pour le moment. Réessayez.',
    m4ChatRateLimited: 'Trop de questions en peu de temps. Patientez un instant.',
    m4ChatGrounded: 'Fondé sur',
    m4ChatSaveFact: 'Enregistrer et réévaluer',
    m4ChatSources: {
      eligibility: 'Éligibilité',
      language: 'Langue',
      deadline: 'Date limite',
      tuition: 'Frais et fonds',
      materials: 'Pièces',
      profile: 'Votre profil',
    },
    m4QuickPrompts: {
      passport: { label: '+ Nationalité / passeport', template: 'J’ai un passeport [Pays] (non chinois) et je souhaite vérifier mon éligibilité pour cette session.' },
      scores: { label: '+ Score langue / GPA', template: 'Ma moyenne est [__] et mon score IELTS/TOEFL/HSK est [__]. Est-ce suffisant pour ce programme ?' },
      budget: { label: '+ Budget / justificatif', template: 'Mon budget annuel est d’environ [__] CNY avec relevé bancaire. Cela couvre-t-il les exigences ?' },
      deadline: { label: 'Échéances et pièces', question: 'Quelle est la date limite exacte et quelles pièces essentielles dois-je préparer en priorité ?' },
    },
    m4Advantages: 'Points forts',
    m4Risks: 'Risques et écarts',
    m4ActionPlan: 'Plan d’action',
    m4Questions: 'Questions aux admissions',
    m4Disclaimer: 'Généré par notre Agent IA Atlas indépendant à partir des clauses officielles. Sans garantie d’admission.',
    m4Verdicts: { strong: 'Forte adéquation', moderate: 'Bonne · vérifier détails', stretch: 'Exigeant', verify: 'Règles à confirmer' },
    groups: { education: 'Diplôme', exam: 'Examens d’entrée', language: 'Langue', identity: 'Nationalité et documents',
      finance: 'Justificatifs financiers', process: 'Sélection', personal: 'Âge, santé et conduite', other: 'Autres conditions' },
    short: { education: 'Diplôme', field: 'Domaine', degree: 'Niveau', language: 'Langue', intake: 'Rentrée', budget: 'Budget', languageProof: 'Test de langue' },
    states: { met: 'oui', unknown: 'à vérifier', conflict: 'différent' },
    taught: language => `Enseigné en ${language}`,
    chip: (label, state) => `${label} : ${state}`,
    summary: c => join([c.met > 0 && `${c.met} correspondance(s)`, c.unknown > 0 && `${c.unknown} à vérifier`, c.conflict > 0 && `${c.conflict} écart(s)`]),
  },
  es: {
    viewDetails: 'Ver detalles', close: 'Cerrar', assessment: 'Cómo encaja con tu perfil', requirements: 'Requisitos de admisión',
    requirementsNote: 'Texto de la página oficial de la universidad. Compruébalo en el original antes de solicitar.',
    noRequirements: 'La página oficial aún no indica requisitos que podamos comprobar.', languageProof: 'Requisitos de idioma',
    nextSteps: 'Fuentes y próximos pasos', fullPage: 'Abrir la ficha completa', round: 'Convocatoria',
    educationHint: 'Compáralo con los requisitos de formación de abajo.',
    expectedGradHint: 'Se acepta certificado de graduación prevista; confirma la fecha límite para entregar el título.',
    perYear: '/ año',
    degreePrompt: 'Elige un título objetivo para afinar las recomendaciones', degreePromptDetail: 'Ahora los resultados mezclan distintos niveles.',
    confirmedHeading: n => `Coincidencias confirmadas (${n})`,
    verifyHeading: n => `Vale la pena verificar (${n})`,
    verifyHint: 'Sin conflictos con tus filtros, pero algún requisito solicitado aún no está confirmado en la fuente oficial.',
    noConfirmedHint: 'Ningún programa confirma aún todos tus filtros. Revisa abajo las opciones por verificar.',
    showAll: n => `Ver los ${n} programas`,
    showFirstFive: 'Mostrar los primeros 5',
    sortLabel: 'Ordenar por',
    sortModes: { best: 'Mejor encaje', rank: 'Ranking universitario', deadline: 'Plazo más próximo', tuition: 'Menor matrícula' },
    qsTag: rank => `QS #${rank}`,
    bestRankTag: (rank, system) => formatBestRank('Top', rank, system),
    poolBannerTitle: 'Base ampliada de coincidencia con separación por verificación',
    poolBannerBody: counts => `La evaluación instantánea con IA analiza ${counts.activeCycles.toLocaleString('es')} convocatorias activas verificadas (${counts.activePrograms.toLocaleString('es')} programas en ${counts.activeUniversities.toLocaleString('es')} universidades) junto con ${(counts.evaluatedTotal ?? counts.fullCatalogTotal).toLocaleString('es')} programas adicionales recopilados (${counts.fullCatalogTotal.toLocaleString('es')} en el catálogo, separados para verificación oficial).`,
    poolBannerCatalogCta: 'Explorar catálogo completo',
    verificationBadges: {
      verified: 'Verificado oficial',
      collected: 'Fuente recopilada · Sin verificar',
      partial: 'Oficial · Evidencia parcial',
    },
    unverifiedAiNote: 'Requiere revisión oficial: la evaluación profunda con IA solo está disponible para convocatorias oficiales verificadas. Consulta la ficha del programa o la fuente externa abajo.',
    externalSourceLink: 'Abrir fuente',
    evaluateWithAtlasAi: 'Evaluar con Atlas AI',
    addNoteHeading: '+ Añadir nota de perfil',
    addNotePlaceholder: 'ej. GPA 3.7/4.0, pasaporte extranjero, objetivo beca',
    addNoteButton: 'Añadir',
    addNoteLimitReached: 'Se alcanzó el límite de 6 notas. Quita una para añadir otra.',
    noteCategories: {
      other: 'General',
      passport: 'Nacionalidad / pasaporte',
      scores: 'Notas / GPA',
      budget: 'Presupuesto',
      timeline: 'Calendario',
    },
    checklistHint: 'Consejo: marca 2–4 programas («+ Lista») para comparar documentos y plazos gratis.',
    m4InsightsTitle: 'Resumen académico del Agente IA',
    m4FocusLabel: 'Áreas clave',
    m4StrengthsLabel: 'Puntos fuertes',
    m4GapsLabel: 'Puntos a verificar',
    m4FitHeading: 'Evaluación detallada y chat con el Agente IA',
    m4FitButton: 'Evaluar encaje con el Agente IA',
    m4FitLoading: 'El Agente IA Atlas está analizando las reglas oficiales de esta convocatoria…',
    m4FitEta: 'Suele tardar 15–25 s mientras revisa requisitos, idiomas y plazos.',
    m4FitCancel: 'Cancelar evaluación',
    m4FitNote: 'Usa solo tus criterios confirmados, datos añadidos y el catálogo oficial, sin datos de contacto.',
    m4FitError: 'No se pudo generar la evaluación del Agente IA ahora mismo.',
    m4FitRateLimited: 'Hay muchas evaluaciones en este momento. Espera un momento e inténtalo de nuevo.',
    m4FitRetry: 'Reintentar evaluación',
    m4FitEvaluatingBadge: 'Evaluando IA…',
    m4FitUpdatedTag: v => `Actualizado con tus datos (v${v})`,
    m4FitReevaluate: 'Reevaluar con datos actualizados',
    m4FitReevaluatedNote: 'Evaluación actualizada con tus datos adicionales.',
    m4FactsHeading: 'Contexto añadido (compartido en esta sesión)',
    m4FactsRemove: 'Quitar',
    m4ChatHeading: 'Preguntar más o añadir datos',
    m4ChatIntro: 'Haz preguntas sobre esta convocatoria o añade nacionalidad, promedio, nota de idioma o presupuesto.',
    m4ChatPlaceholder: 'ej. Pasaporte español, presupuesto 120.000 CNY, HSK 5 (215) — ¿qué falta?',
    m4ChatSend: 'Enviar',
    m4ChatSending: 'Respondiendo…',
    m4ChatPrivacy: 'No introduzcas número de pasaporte, documento de identidad, teléfono ni correo.',
    m4ChatError: 'No se pudo responder ahora mismo. Inténtalo de nuevo.',
    m4ChatRateLimited: 'Demasiadas preguntas seguidas. Espera un momento.',
    m4ChatGrounded: 'Basado en',
    m4ChatSaveFact: 'Guardar y reevaluar',
    m4ChatSources: {
      eligibility: 'Requisitos',
      language: 'Idioma',
      deadline: 'Plazo',
      tuition: 'Matrícula y fondos',
      materials: 'Documentos',
      profile: 'Tu perfil',
    },
    m4QuickPrompts: {
      passport: { label: '+ Nacionalidad / pasaporte', template: 'Tengo pasaporte de [País] (sin nacionalidad china) y quiero confirmar si cumplo el requisito.' },
      scores: { label: '+ Idioma / promedio', template: 'Mi promedio es [__] y mi nota de IELTS/TOEFL/HSK es [__]. ¿Cumplo el mínimo oficial?' },
      budget: { label: '+ Presupuesto / solvencia', template: 'Mi presupuesto anual es de [__] CNY y puedo aportar certificado bancario. ¿Cubre matrícula y fondos?' },
      deadline: { label: 'Plazos y documentos', question: '¿Cuál es el plazo exacto de esta convocatoria y qué documentos debo preparar primero?' },
    },
    m4Advantages: 'Ventajas de tu perfil',
    m4Risks: 'Riesgos y brechas',
    m4ActionPlan: 'Próximos pasos',
    m4Questions: 'Preguntas para admisiones',
    m4Disclaimer: 'Generado por nuestro Agente IA Atlas independiente según reglas oficiales. No garantiza admisión.',
    m4Verdicts: { strong: 'Muy buen encaje', moderate: 'Buen encaje · revisar', stretch: 'Reto exigente', verify: 'Reglas por confirmar' },
    groups: { education: 'Formación', exam: 'Exámenes de acceso', language: 'Idioma', identity: 'Nacionalidad y documentos',
      finance: 'Solvencia económica', process: 'Selección', personal: 'Edad, salud y conducta', other: 'Otros requisitos' },
    short: { education: 'Formación', field: 'Área', degree: 'Título', language: 'Idioma', intake: 'Inicio', budget: 'Presupuesto', languageProof: 'Idioma (nota)' },
    states: { met: 'sí', unknown: 'por revisar', conflict: 'no coincide' },
    taught: language => `Impartido en ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `${c.met} coinciden`, c.unknown > 0 && `${c.unknown} por revisar`, c.conflict > 0 && `${c.conflict} no coinciden`]),
  },
}

export function matchResultsCopy(locale: LaunchLocale) {
  return copy[locale]
}
