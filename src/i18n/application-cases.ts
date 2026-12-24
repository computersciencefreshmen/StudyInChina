import type { IndexedLocale, LaunchLocale } from './config'

export const caseNav = {
  en: 'Application cases', zh: '申请案例库', ru: 'Примеры поступления',
  de: 'Bewerbungsbeispiele (EN)', fr: 'Exemples de candidature (EN)', es: 'Casos de solicitud (EN)',
} as const

export function casesHref(locale: LaunchLocale) {
  return `/${locale === 'zh' || locale === 'ru' ? locale : 'en'}/cases`
}

export const caseCopy = {
  en: {
    heading: 'Application cases', meta: 'Study in China application cases by university',
    subtitle: 'Find a question like yours. Compare the university notices, then use the same criteria to find programs in AI Match.',
    category: 'Browse by topic', all: 'All cases',
    topics: { deadlines: 'Deadlines', funding: 'Scholarships', tuition: 'Costs', language: 'Language' },
    degrees: { bachelor: 'Bachelor’s', master: 'Master’s', doctorate: 'Doctorate' },
    languages: { English: 'Taught in English', Chinese: 'Taught in Chinese' },
    note: 'These examples use fictional applicant profiles and published university requirements. They illustrate how to make a decision and do not predict admission.',
    sample: 'Example applicant', checked: 'Sources checked', facts: 'What the notices say',
    plan: 'What to do next', sources: 'University sources', explore: 'Explore further',
    verify: 'Before you apply', match: 'Open AI Match', custom: 'Try these criteria',
    adjust: 'We’ll prefill only these filters. You can change them before running the match.',
    related: 'More cases', archive: 'Past examples', old: 'This case is due for review. Check the latest university notice before using these figures or dates.',
    references: 'Sources', read: 'Read case', passed: 'The deadline for this route has passed.',
  },
  zh: {
    heading: '申请案例库', meta: '来华留学申请案例库 · 学费、奖学金与申请时间',
    subtitle: '从与你相似的问题出发，对照高校官方简章，再把案例条件带入 AI 匹配，查找适合自己的项目。',
    category: '按主题浏览', all: '全部案例',
    topics: { deadlines: '申请时间', funding: '奖学金', tuition: '费用预算', language: '语言要求' },
    degrees: { bachelor: '本科', master: '硕士', doctorate: '博士' },
    languages: { English: '英语授课', Chinese: '中文授课' },
    note: '案例中的申请人背景为虚构示例，申请条件来自公开的高校简章。案例仅演示决策过程，不代表真实录取结果。',
    sample: '示例申请人', checked: '来源核验于', facts: '逐项核对官方简章',
    plan: '接下来怎么做', sources: '高校官方来源', explore: '相关资料',
    verify: '申请前请确认', match: '进入 AI 匹配', custom: '用这些条件试一试',
    adjust: '只预填下列筛选条件。开始匹配前，你可以按自己的情况修改。',
    related: '更多案例', archive: '往期案例', old: '此案例已到复核时间。使用这些金额或日期前，请核对最新的高校公告。',
    references: '官方来源', read: '查看案例', passed: '该通道的申请时间已截止。',
  },
  ru: {
    heading: 'Примеры поступления', meta: 'Поступление в Китай на примерах вузов',
    subtitle: 'Найдите похожий вопрос, сравните требования вузов и подберите программы по тем же критериям в AI Match.',
    category: 'Выбрать тему', all: 'Все примеры',
    topics: { deadlines: 'Сроки', funding: 'Стипендии', tuition: 'Расходы', language: 'Язык' },
    degrees: { bachelor: 'Бакалавриат', master: 'Магистратура', doctorate: 'Докторантура' },
    languages: { English: 'На английском', Chinese: 'На китайском' },
    note: 'Ситуации абитуриентов вымышлены. Требования взяты из публикаций вузов. Примеры показывают ход выбора и не гарантируют зачисления.',
    sample: 'Пример ситуации', checked: 'Источники проверены', facts: 'Что указано в правилах вузов',
    plan: 'Следующие шаги', sources: 'Официальные источники', explore: 'По теме',
    verify: 'Что уточнить перед подачей', match: 'Открыть AI Match', custom: 'Подбор по этим критериям',
    adjust: 'Мы заполним только эти фильтры. Их можно изменить до начала подбора.',
    related: 'Другие примеры', archive: 'Архив', old: 'Пора перепроверить этот пример. Уточните суммы и сроки в последнем объявлении вуза.',
    references: 'Источники', read: 'Читать', passed: 'Срок подачи по этому направлению истёк.',
  },
} as const satisfies Record<IndexedLocale, object>
