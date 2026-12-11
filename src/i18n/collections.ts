import type { LaunchLocale } from './config'
import {
  extraHubCardsByLocale,
  extraPageCopiesByLocale,
} from './collections-extra'

export const COLLECTION_SLUGS = [
  'english-taught-masters',
  'csc-scholarship-universities',
  'direct-application-vs-agencies',
  'top-study-cities',
  'csc-2027-deadlines',
  'mbbs-in-china',
  'pakistan-csc-mbbs-2027',
] as const

export type CollectionSlug = (typeof COLLECTION_SLUGS)[number]

export type CollectionFaqItem = {
  question: string
  answer: string
}

export type CollectionHighlight = {
  title: string
  body: string
}

export type CollectionCardCopy = {
  slug: CollectionSlug
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
}

export type CollectionsHubCopy = {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  description: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
  methodologyNotice: string
  statLabels: [string, string, string, string]
  cardsTitle: string
  cardsDescription: string
  cards: Record<string, CollectionCardCopy>
  specialCollectionsTitle: string
  specialCollectionsDescription: string
  doubleFirstClassCard: {
    eyebrow: string
    title: string
    description: string
    ctaLabel: string
  }
  visualMediaCard: {
    eyebrow: string
    title: string
    description: string
    ctaLabel: string
  }
}

export type DirectComparisonRow = {
  dimension: string
  agency: string
  direct: string
  atlas: string
}

export type CollectionUiLabels = {
  home: string
  collections: string
  verified: string
  verifiedOn: string
  notAnnounced: string
  officialSource: string
  officialApplicationRoute: string
  officialUniversityPortal: string
  admissionsPortal: string
  viewDetails: string
  reviewedOfficial: string
  collectedLead: string
  seeCityGuide: string
  universitiesInCity: string
  openNow: string
  rolling: string
  upcoming: string
  closed: string
  datesPublished: string
  previousCycle: string
  deadlineAhead: string
  deadlineClosed: string
  fullCoverage: string
  partialCoverage: string
  notCovered: string
  included: string
  notIncluded: string
  perMonth: string
  outOfFive: string
  offCampusRiskYes: string
  offCampusRiskNo: string
  indexableBadge: string
  routableOnlyBadge: string
  sourceAttribution: string
  collectedOn: string
  releasePrefix: string
  faqTitle: string
  tableScrollHint: string
  tuitionConfirmedBadge: string
  dormLabel: string
  englishLabel: string
  stipendLabel: string
  tuitionCoverageLabel: string
  accommodationCoverageLabel: string
  insuranceCoverageLabel: string
  allParticipatingUniversities: string
  universitiesCountLabel: (count: number) => string
}

export type CollectionPageCopy = {
  slug: CollectionSlug
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  description: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
  methodologyNotice: string
  statLabels: [string, string, string, string]
  primaryTableTitle: string
  primaryTableDescription: string
  primaryTableHeadings: string[]
  secondaryTableTitle: string
  secondaryTableDescription: string
  secondaryTableHeadings: string[]
  highlightsTitle: string
  highlights: CollectionHighlight[]
  faqs: CollectionFaqItem[]
  bottomCta: {
    title: string
    body: string
    ctaLabel: string
  }
}

const navLabels: Record<LaunchLocale, string> = {
  en: 'Collections',
  zh: '精选对比专题',
  ru: 'Подборки и сравнения',
  de: 'Sammlungen',
  fr: 'Collections',
  es: 'Colecciones',
}

export function collectionsNavLabel(locale: LaunchLocale): string {
  return navLabels[locale]
}

export function isCollectionSlug(value: string): value is CollectionSlug {
  return (COLLECTION_SLUGS as readonly string[]).includes(value)
}

const uiLabelsByLocale: Record<LaunchLocale, CollectionUiLabels> = {
  en: {
    home: 'Home',
    collections: 'Collections',
    verified: 'Verified',
    verifiedOn: 'Verified on',
    notAnnounced: 'Not announced',
    officialSource: 'Official source',
    officialApplicationRoute: 'Official application route',
    officialUniversityPortal: 'University website',
    admissionsPortal: 'Admissions portal',
    viewDetails: 'View details',
    reviewedOfficial: 'Reviewed official',
    collectedLead: 'Collected lead',
    seeCityGuide: 'See city guide',
    universitiesInCity: 'View universities',
    openNow: 'Open now',
    rolling: 'Rolling admissions',
    upcoming: 'Opening soon',
    closed: 'Applications closed',
    datesPublished: 'Dates published',
    previousCycle: 'Previous-cycle reference',
    deadlineAhead: 'Deadline ahead',
    deadlineClosed: 'Deadline passed',
    fullCoverage: 'Full',
    partialCoverage: 'Partial',
    notCovered: 'Not covered',
    included: 'Included',
    notIncluded: 'Not included',
    perMonth: '/ month',
    outOfFive: '/ 5',
    offCampusRiskYes: 'Off-campus housing often needed',
    offCampusRiskNo: 'Strong on-campus dorm supply',
    indexableBadge: 'Full city guide',
    routableOnlyBadge: 'Directory profile',
    sourceAttribution: 'Source attribution',
    collectedOn: 'Collected',
    releasePrefix: 'Verified release',
    faqTitle: 'Frequently asked questions',
    tableScrollHint: 'Scroll horizontally to view all verified columns.',
    tuitionConfirmedBadge: 'Confirmed',
    dormLabel: 'Dorm',
    englishLabel: 'English',
    stipendLabel: 'Stipend',
    tuitionCoverageLabel: 'Tuition',
    accommodationCoverageLabel: 'Dorm',
    insuranceCoverageLabel: 'Insurance',
    allParticipatingUniversities: 'Multiple / participating universities',
    universitiesCountLabel: (count) => `${count} ${count === 1 ? 'university' : 'universities'}`,
  },
  zh: {
    home: '首页',
    collections: '精选对比专题',
    verified: '已核验',
    verifiedOn: '核验日期',
    notAnnounced: '尚未公布',
    officialSource: '官方来源',
    officialApplicationRoute: '官方申请入口',
    officialUniversityPortal: '大学官网',
    admissionsPortal: '国际招生入口',
    viewDetails: '查看详情',
    reviewedOfficial: '官方核验记录',
    collectedLead: '第三方采集线索',
    seeCityGuide: '查看城市指南',
    universitiesInCity: '查看本市高校',
    openNow: '开放申请',
    rolling: '滚动录取',
    upcoming: '即将开放',
    closed: '申请已截止',
    datesPublished: '日期已公布',
    previousCycle: '上一周期参考',
    deadlineAhead: '截止日期未到',
    deadlineClosed: '截止日期已过',
    fullCoverage: '全额',
    partialCoverage: '部分',
    notCovered: '不覆盖',
    included: '包含',
    notIncluded: '不包含',
    perMonth: '/ 月',
    outOfFive: '/ 5',
    offCampusRiskYes: '部分新生需校外租房过渡',
    offCampusRiskNo: '校内宿舍供应较充足',
    indexableBadge: '完整城市指南',
    routableOnlyBadge: '目录档案',
    sourceAttribution: '来源标注',
    collectedOn: '采集时间',
    releasePrefix: '数据核验版本',
    faqTitle: '常见问题解答',
    tableScrollHint: '左右滑动表格可查看全部已核验字段。',
    tuitionConfirmedBadge: '当期已确认',
    dormLabel: '宿舍',
    englishLabel: '英语授课',
    stipendLabel: '生活津贴',
    tuitionCoverageLabel: '学费',
    accommodationCoverageLabel: '住宿',
    insuranceCoverageLabel: '医保',
    allParticipatingUniversities: '多所适用高校',
    universitiesCountLabel: (count) => `${count} 所高校`,
  },
  ru: {
    home: 'Главная',
    collections: 'Подборки',
    verified: 'Проверено',
    verifiedOn: 'Проверено',
    notAnnounced: 'Не объявлено',
    officialSource: 'Официальный источник',
    officialApplicationRoute: 'Официальный канал подачи',
    officialUniversityPortal: 'Сайт университета',
    admissionsPortal: 'Портал приёма',
    viewDetails: 'Подробнее',
    reviewedOfficial: 'Проверено по вузу',
    collectedLead: 'Собранная запись',
    seeCityGuide: 'Гид по городу',
    universitiesInCity: 'Вузы города',
    openNow: 'Приём открыт',
    rolling: 'Непрерывный приём',
    upcoming: 'Скоро откроется',
    closed: 'Приём завершён',
    datesPublished: 'Даты опубликованы',
    previousCycle: 'Прошлый цикл',
    deadlineAhead: 'Срок ещё открыт',
    deadlineClosed: 'Срок истёк',
    fullCoverage: 'Полностью',
    partialCoverage: 'Частично',
    notCovered: 'Не покрывается',
    included: 'Включено',
    notIncluded: 'Не включено',
    perMonth: '/ мес.',
    outOfFive: '/ 5',
    offCampusRiskYes: 'Возможен поиск жилья вне кампуса',
    offCampusRiskNo: 'Хорошая обеспеченность общежитием',
    indexableBadge: 'Полный гид города',
    routableOnlyBadge: 'Профиль в каталоге',
    sourceAttribution: 'Источник данных',
    collectedOn: 'Собрано',
    releasePrefix: 'Релиз данных',
    faqTitle: 'Частые вопросы',
    tableScrollHint: 'Прокрутите таблицу по горизонтали, чтобы увидеть все столбцы.',
    tuitionConfirmedBadge: 'Подтверждено',
    dormLabel: 'Общежитие',
    englishLabel: 'Англ. среда',
    stipendLabel: 'Стипендия',
    tuitionCoverageLabel: 'Обучение',
    accommodationCoverageLabel: 'Жильё',
    insuranceCoverageLabel: 'Страховка',
    allParticipatingUniversities: 'Несколько вузов-участников',
    universitiesCountLabel: (count) => {
      const mod10 = count % 10
      const mod100 = count % 100
      if (mod10 === 1 && mod100 !== 11) return `${count} вуз`
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} вуза`
      return `${count} вузов`
    },
  },
  de: {
    home: 'Startseite',
    collections: 'Sammlungen',
    verified: 'Geprüft',
    verifiedOn: 'Geprüft am',
    notAnnounced: 'Nicht bekannt gegeben',
    officialSource: 'Offizielle Quelle',
    officialApplicationRoute: 'Offizieller Bewerbungsweg',
    officialUniversityPortal: 'Hochschulwebsite',
    admissionsPortal: 'Zulassungsportal',
    viewDetails: 'Details ansehen',
    reviewedOfficial: 'Offiziell geprüft',
    collectedLead: 'Erfasster Hinweis',
    seeCityGuide: 'Stadtguide öffnen',
    universitiesInCity: 'Hochschulen ansehen',
    openNow: 'Jetzt offen',
    rolling: 'Laufende Bewerbung',
    upcoming: 'Öffnet bald',
    closed: 'Frist abgelaufen',
    datesPublished: 'Termine veröffentlicht',
    previousCycle: 'Vorjahresreferenz',
    deadlineAhead: 'Frist noch offen',
    deadlineClosed: 'Frist abgelaufen',
    fullCoverage: 'Vollständig',
    partialCoverage: 'Teilweise',
    notCovered: 'Nicht abgedeckt',
    included: 'Inklusive',
    notIncluded: 'Nicht enthalten',
    perMonth: '/ Monat',
    outOfFive: '/ 5',
    offCampusRiskYes: 'Oft private Wohnungssuche nötig',
    offCampusRiskNo: 'Gute Wohnheimkapazität',
    indexableBadge: 'Vollständiger Stadtguide',
    routableOnlyBadge: 'Verzeichnisprofil',
    sourceAttribution: 'Quellenangabe',
    collectedOn: 'Erfasst am',
    releasePrefix: 'Datenstand',
    faqTitle: 'Häufige Fragen',
    tableScrollHint: 'Horizontal scrollen, um alle geprüften Spalten zu sehen.',
    tuitionConfirmedBadge: 'Bestätigt',
    dormLabel: 'Wohnheim',
    englishLabel: 'Englisch',
    stipendLabel: 'Stipendium',
    tuitionCoverageLabel: 'Studiengebühr',
    accommodationCoverageLabel: 'Unterkunft',
    insuranceCoverageLabel: 'Versicherung',
    allParticipatingUniversities: 'Mehrere teilnehmende Hochschulen',
    universitiesCountLabel: (count) => `${count} ${count === 1 ? 'Hochschule' : 'Hochschulen'}`,
  },
  fr: {
    home: 'Accueil',
    collections: 'Collections',
    verified: 'Vérifié',
    verifiedOn: 'Vérifié le',
    notAnnounced: 'Non annoncé',
    officialSource: 'Source officielle',
    officialApplicationRoute: 'Voie officielle de candidature',
    officialUniversityPortal: 'Site de l’université',
    admissionsPortal: 'Portail d’admission',
    viewDetails: 'Voir les détails',
    reviewedOfficial: 'Vérifié officiellement',
    collectedLead: 'Piste collectée',
    seeCityGuide: 'Voir le guide ville',
    universitiesInCity: 'Voir les universités',
    openNow: 'Ouvert',
    rolling: 'Admission continue',
    upcoming: 'Ouverture prochaine',
    closed: 'Clôturé',
    datesPublished: 'Dates publiées',
    previousCycle: 'Cycle précédent',
    deadlineAhead: 'Échéance à venir',
    deadlineClosed: 'Échéance dépassée',
    fullCoverage: 'Intégrale',
    partialCoverage: 'Partielle',
    notCovered: 'Non couverte',
    included: 'Incluse',
    notIncluded: 'Non incluse',
    perMonth: '/ mois',
    outOfFive: '/ 5',
    offCampusRiskYes: 'Logement hors campus souvent nécessaire',
    offCampusRiskNo: 'Bonne capacité en résidence',
    indexableBadge: 'Guide ville complet',
    routableOnlyBadge: 'Fiche annuaire',
    sourceAttribution: 'Attribution source',
    collectedOn: 'Collecté le',
    releasePrefix: 'Version des données',
    faqTitle: 'Questions fréquentes',
    tableScrollHint: 'Faites défiler horizontalement pour afficher toutes les colonnes vérifiées.',
    tuitionConfirmedBadge: 'Confirmé',
    dormLabel: 'Dortoir',
    englishLabel: 'Anglais',
    stipendLabel: 'Allocation',
    tuitionCoverageLabel: 'Frais',
    accommodationCoverageLabel: 'Logement',
    insuranceCoverageLabel: 'Assurance',
    allParticipatingUniversities: 'Plusieurs universités participantes',
    universitiesCountLabel: (count) => `${count} ${count === 1 ? 'université' : 'universités'}`,
  },
  es: {
    home: 'Inicio',
    collections: 'Colecciones',
    verified: 'Verificado',
    verifiedOn: 'Verificado el',
    notAnnounced: 'No anunciado',
    officialSource: 'Fuente oficial',
    officialApplicationRoute: 'Vía oficial de solicitud',
    officialUniversityPortal: 'Sitio de la universidad',
    admissionsPortal: 'Portal de admisión',
    viewDetails: 'Ver detalles',
    reviewedOfficial: 'Verificado oficial',
    collectedLead: 'Registro recopilado',
    seeCityGuide: 'Ver guía de ciudad',
    universitiesInCity: 'Ver universidades',
    openNow: 'Abierto ahora',
    rolling: 'Admisión continua',
    upcoming: 'Abre pronto',
    closed: 'Plazo cerrado',
    datesPublished: 'Fechas publicadas',
    previousCycle: 'Ciclo anterior',
    deadlineAhead: 'Plazo vigente',
    deadlineClosed: 'Plazo vencido',
    fullCoverage: 'Completa',
    partialCoverage: 'Parcial',
    notCovered: 'No cubierta',
    included: 'Incluida',
    notIncluded: 'No incluida',
    perMonth: '/ mes',
    outOfFive: '/ 5',
    offCampusRiskYes: 'Suele requerir alojamiento externo',
    offCampusRiskNo: 'Buena oferta de residencia',
    indexableBadge: 'Guía completa de ciudad',
    routableOnlyBadge: 'Ficha de directorio',
    sourceAttribution: 'Fuente atribuida',
    collectedOn: 'Recopilado el',
    releasePrefix: 'Edición de datos',
    faqTitle: 'Preguntas frecuentes',
    tableScrollHint: 'Desplaza horizontalmente para consultar todas las columnas verificadas.',
    tuitionConfirmedBadge: 'Confirmado',
    dormLabel: 'Residencia',
    englishLabel: 'Inglés',
    stipendLabel: 'Estipendio',
    tuitionCoverageLabel: 'Matrícula',
    accommodationCoverageLabel: 'Alojamiento',
    insuranceCoverageLabel: 'Seguro',
    allParticipatingUniversities: 'Varias universidades participantes',
    universitiesCountLabel: (count) => `${count} ${count === 1 ? 'universidad' : 'universidades'}`,
  },
}

export function getCollectionUiLabels(locale: LaunchLocale): CollectionUiLabels {
  return uiLabelsByLocale[locale]
}

const hubCopyByLocale: Record<LaunchLocale, CollectionsHubCopy> = {
  en: {
    metaTitle: 'Curated Study in China Comparison Collections',
    metaDescription: 'Source-backed comparisons of English-taught Master’s programs, CSC scholarships, direct university applications vs. commercial agencies, and top Chinese study cities.',
    eyebrow: 'Source-Backed Comparison Hub · 0% Commission',
    title: 'Curated Study in China Comparison Collections',
    description: 'Compare Chinese universities, English-taught Master’s programs, CSC and provincial scholarships, direct admissions portals, and student city living costs using strictly verified official records with zero agency markups.',
    primaryCtaLabel: 'Start free AI CV match',
    secondaryCtaLabel: 'Browse universities',
    methodologyNotice: 'Every comparison below is compiled directly from the live Study in China Atlas catalog. Unannounced fees, deadlines, or city costs remain marked "Not announced", and collected third-party leads stay visually separated from reviewed official university records.',
    statLabels: ['Universities in catalog', 'Indexed programs', 'Verified scholarships', 'Official sources checked'],
    cardsTitle: 'Four decision comparisons for self-applicants',
    cardsDescription: 'Choose a structured comparison table built for transparent verification and direct official application.',
    cards: {
      'english-taught-masters': {
        slug: 'english-taught-masters',
        eyebrow: 'Degree & Tuition Comparison',
        title: 'English-Taught Master’s in China',
        description: 'Compare reviewed CS, AI, engineering, media, and business Master’s programs alongside separated third-party leads, strict tuition freshness, and 2027 deadlines.',
        ctaLabel: 'Compare English Master’s',
      },
      'csc-scholarship-universities': {
        slug: 'csc-scholarship-universities',
        eyebrow: 'Funding & Route Comparison',
        title: 'CSC Scholarship Universities & Routes',
        description: 'Inspect Chinese Government Scholarship tracks side-by-side with provincial, city, and university awards, separating official application routes from source pages.',
        ctaLabel: 'Compare CSC & awards',
      },
      'direct-application-vs-agencies': {
        slug: 'direct-application-vs-agencies',
        eyebrow: '0% Commission Breakdown',
        title: 'Direct Application vs. Commercial Agencies',
        description: 'See how applying directly on official university portals compares with commission agencies and Study in China Atlas’s open directory and optional AI CV matcher.',
        ctaLabel: 'Compare routes & portals',
      },
      'top-study-cities': {
        slug: 'top-study-cities',
        eyebrow: 'Living Cost & Dorm Reality',
        title: 'Top Study Cities in China',
        description: 'Compare monthly CNY living costs, dorm ratings, English classroom scores, and university counts across reality-checked student hubs and national catalog cities.',
        ctaLabel: 'Compare study cities',
      },
    },
    specialCollectionsTitle: 'Additional specialized directories',
    specialCollectionsDescription: 'Explore dedicated source reconciliations and subject-specific briefs maintained in the Atlas.',
    doubleFirstClassCard: {
      eyebrow: 'Ministry Registry Audit',
      title: '144 Public Double First-Class Universities',
      description: 'First-pass official-source reconciliation table for non-military Double First-Class institutions with direct HTTPS university and admissions links.',
      ctaLabel: 'Open Double First-Class table',
    },
    visualMediaCard: {
      eyebrow: 'Subject Collection',
      title: 'Visual Media Master’s Brief',
      description: 'Focused research brief covering English-first visual media, digital media, design, and film Master’s pathways in Mainland China, Hong Kong, and Macao.',
      ctaLabel: 'Open Visual Media brief',
    },
  },
  zh: {
    metaTitle: '中国留学核心对比专题合集',
    metaDescription: '基于官方来源对比中国英语授课硕士项目、CSC 与地方奖学金、大学官网直申与商业中介差异，以及热门留学城市生活成本与宿舍实况。',
    eyebrow: '官方来源对比专题 · 零院校返佣',
    title: '中国留学精选对比专题',
    description: '基于中国留学指南实时核验数据库，系统对比英语授课硕士学费与截止日期、CSC 中国政府奖学金及替代资助、大学官网直申与中介模式，以及主要留学城市月度生活成本与宿舍条件。',
    primaryCtaLabel: '免费开始简历匹配',
    secondaryCtaLabel: '浏览高校目录',
    methodologyNotice: '本页全部数据均直接读取中国留学指南实时目录。官方尚未公布的项目学费、截止时间或城市开销均明确保留「尚未公布」标记；第三方平台采集线索与官方核验记录严格分区呈现。',
    statLabels: ['收录中国高校', '在库收录项目', '已核验奖学金', '已核验官方来源'],
    cardsTitle: '面向自主申请者的四组核心对比',
    cardsDescription: '按申请决策场景整理的对比数据表，每条记录均保留核验日期与官方源链接。',
    cards: {
      'english-taught-masters': {
        slug: 'english-taught-masters',
        eyebrow: '学位与学费对比',
        title: '中国英语授课硕士项目',
        description: '汇总计算机、人工智能、工程、媒体与商科英语授课硕士官方核验项目及独立标注的第三方线索，严格区分当期确认学费与官方参考学费。',
        ctaLabel: '对比英语授课硕士',
      },
      'csc-scholarship-universities': {
        slug: 'csc-scholarship-universities',
        eyebrow: '资助与路径对比',
        title: 'CSC 中国政府奖学金高校与替代资助',
        description: '完整呈现 CSC 奖学金及省级、市级、校级与其他奖学金的资助覆盖范围，严格区分官方申请入口与官方政策来源页。',
        ctaLabel: '对比奖学金路径',
      },
      'direct-application-vs-agencies': {
        slug: 'direct-application-vs-agencies',
        eyebrow: '零返佣透明度对比',
        title: '高校官网直申 vs. 商业留学中介',
        description: '拆解高校官网自主申请、传统返佣中介与「中国留学指南」公开目录及可选 AI 简历匹配工具在费用、透明度与控制权上的差异。',
        ctaLabel: '对比直申与中介',
      },
      'top-study-cities': {
        slug: 'top-study-cities',
        eyebrow: '生活成本与宿舍实况',
        title: '中国热门留学城市对比',
        description: '结合实地核查的月度人民币生活费区间、校内宿舍评分、英语授课友好度与各城市高校数量，理性评估目标城市。',
        ctaLabel: '对比留学城市',
      },
    },
    specialCollectionsTitle: '延伸专项数据表',
    specialCollectionsDescription: '查看本站持续维护的教育部双一流核对表与学科专题简报。',
    doubleFirstClassCard: {
      eyebrow: '双一流公开对账',
      title: '144 所双一流高校公开数据表',
      description: '展示已完成首轮官方来源对账的 144 所非军事双一流建设高校，附官网与国际招生官方 HTTPS 链接。',
      ctaLabel: '查看双一流数据表',
    },
    visualMediaCard: {
      eyebrow: '学科专题',
      title: '视觉媒体硕士英文申请简报',
      description: '聚焦中国内地、香港与澳门开设的视觉媒体、数字媒体、设计与影视硕士项目及作品集申请要点。',
      ctaLabel: '查看视觉媒体专题',
    },
  },
  ru: {
    metaTitle: 'Подборки и сравнения для учёбы в Китае',
    metaDescription: 'Сравнение англоязычных программ магистратуры, стипендий CSC, самостоятельной подачи напрямую в вуз и через агентства, а также городов Китая по стоимости жизни.',
    eyebrow: 'Проверенные сравнения · 0% комиссии',
    title: 'Подборки и сравнения для поступления в Китай',
    description: 'Сравнивайте англоязычную магистратуру, стипендии CSC и гранты провинций, прямую подачу через порталы вузов и стоимость жизни в студенческих городах Китая на основе проверенных официальных данных.',
    primaryCtaLabel: 'Подобрать программу по CV',
    secondaryCtaLabel: 'Смотреть вузы',
    methodologyNotice: 'Все таблицы формируются напрямую из актуального каталога Атласа. Необъявленные сборы, дедлайны и расходы отмечены как «Не объявлено», а сторонние записи отделены от официально проверенных.',
    statLabels: ['Вузов в каталоге', 'Программ в каталоге', 'Проверенных стипендий', 'Официальных источников'],
    cardsTitle: 'Четыре ключевых сравнения для самостоятельных абитуриентов',
    cardsDescription: 'Структурированные таблицы с датами проверки и прямыми ссылками на сайты университетов.',
    cards: {
      'english-taught-masters': {
        slug: 'english-taught-masters',
        eyebrow: 'Программы и стоимость',
        title: 'Англоязычная магистратура в Китае',
        description: 'Проверенные программы по ИТ, ИИ, инженерии, медиа и бизнесу на английском языке, актуальные цены, ориентиры прошлых лет и отдельные сторонние записи.',
        ctaLabel: 'Сравнить магистратуру',
      },
      'csc-scholarship-universities': {
        slug: 'csc-scholarship-universities',
        eyebrow: 'Гранты и маршруты',
        title: 'Стипендии CSC и альтернативные гранты',
        description: 'Стипендии Правительства Китая (CSC) и региональные или университетские гранты с разделением порталов подачи и официальных источников.',
        ctaLabel: 'Сравнить стипендии',
      },
      'direct-application-vs-agencies': {
        slug: 'direct-application-vs-agencies',
        eyebrow: 'Без скрытых комиссий',
        title: 'Прямая подача в вуз vs. агентства',
        description: 'Честное сравнение коммерческих агентств, самостоятельной подачи в приёмные комиссии вузов и открытого каталога Атласа с опциональным AI-подбором по резюме.',
        ctaLabel: 'Сравнить подходы',
      },
      'top-study-cities': {
        slug: 'top-study-cities',
        eyebrow: 'Бюджет и общежития',
        title: 'Лучшие студенческие города Китая',
        description: 'Ежемесячные расходы в юанях, оценка общежитий, индекс англоязычной среды и число вузов по городам с полевой проверкой и полному каталогу.',
        ctaLabel: 'Сравнить города',
      },
    },
    specialCollectionsTitle: 'Дополнительные тематические разделы',
    specialCollectionsDescription: 'Специализированные реестры и предметные обзоры Атласа.',
    doubleFirstClassCard: {
      eyebrow: 'Сверка реестра',
      title: '144 открытых вуза Double First-Class',
      description: 'Таблица первичной сверки официальных HTTPS-сайтов и приёмных порталов 144 невоенных университетов Double First-Class.',
      ctaLabel: 'Открыть таблицу вузов',
    },
    visualMediaCard: {
      eyebrow: 'Предметный обзор',
      title: 'Магистратура по Visual Media',
      description: 'Обзор англоязычных магистерских программ по визуальным и цифровым медиа, дизайну и кино в материковом Китае, Гонконге и Макао.',
      ctaLabel: 'Открыть обзор Visual Media',
    },
  },
  de: {
    metaTitle: 'Kuratierte Vergleiche für das Studium in China',
    metaDescription: 'Quellenbasierte Vergleiche englischsprachiger Masterstudiengänge, CSC-Stipendien, direkter Hochschulbewerbung vs. Agenturen sowie führender chinesischer Studienstädte.',
    eyebrow: 'Quellenbasierte Vergleiche · 0 % Provision',
    title: 'Kuratierte Vergleiche für das Studium in China',
    description: 'Vergleichen Sie englischsprachige Masterprogramme, CSC- und Provinzstipendien, offizielle Bewerbungsportale sowie Lebenshaltungskosten in chinesischen Studienstädten anhand geprüfter Hochschuldaten.',
    primaryCtaLabel: 'Kostenlosen KI-CV-Match starten',
    secondaryCtaLabel: 'Hochschulen durchsuchen',
    methodologyNotice: 'Jede Übersicht stammt direkt aus dem aktuellen Verzeichnis von Study in China Atlas. Nicht veröffentlichte Gebühren oder Fristen bleiben als „Nicht bekannt gegeben“ markiert; Drittanbieter-Hinweise sind klar getrennt.',
    statLabels: ['Hochschulen im Katalog', 'Erfasste Studiengänge', 'Geprüfte Stipendien', 'Offizielle Quellen'],
    cardsTitle: 'Vier Entscheidungshilfen für Selbstbewerber',
    cardsDescription: 'Strukturierte Vergleichstabellen mit Prüfdatum und direktem Link zu offiziellen Hochschulportalen.',
    cards: {
      'english-taught-masters': {
        slug: 'english-taught-masters',
        eyebrow: 'Master & Studiengebühren',
        title: 'Englischsprachige Master in China',
        description: 'Geprüfte Masterprogramme in Informatik, KI, Ingenieurwesen, Medien und Wirtschaft samt strenger Gebührenaktualität und getrennt geführten Drittquellen.',
        ctaLabel: 'Master vergleichen',
      },
      'csc-scholarship-universities': {
        slug: 'csc-scholarship-universities',
        eyebrow: 'Förderung & Bewerbungswege',
        title: 'CSC-Stipendien & Alternativen',
        description: 'Programme des Chinese Government Scholarship neben Provinz-, Stadt- und Hochschulstipendien mit klarer Trennung von Bewerbungsportal und Quellseite.',
        ctaLabel: 'Stipendien vergleichen',
      },
      'direct-application-vs-agencies': {
        slug: 'direct-application-vs-agencies',
        eyebrow: 'Ohne Vermittlungsprovision',
        title: 'Direktbewerbung vs. Agenturen',
        description: 'Vergleich zwischen provisionsbasierten Agenturen, direkter Bewerbung über Hochschulportale und dem offenen Atlas-Verzeichnis mit optionaler CV-Analyse.',
        ctaLabel: 'Wege vergleichen',
      },
      'top-study-cities': {
        slug: 'top-study-cities',
        eyebrow: 'Lebenshaltung & Wohnheime',
        title: 'Top-Studienstädte in China',
        description: 'Monatliche Lebenshaltungskosten in CNY, Wohnheim-Bewertungen, Englisch-Score und Hochschulanzahl für geprüfte und weitere Universitätsstädte.',
        ctaLabel: 'Städte vergleichen',
      },
    },
    specialCollectionsTitle: 'Weitere Fach- und Registerübersichten',
    specialCollectionsDescription: 'Spezielle Quellenabgleiche und Themenbriefings im Atlas.',
    doubleFirstClassCard: {
      eyebrow: 'Ministeriums-Abgleich',
      title: '144 öffentliche Double-First-Class-Hochschulen',
      description: 'Abgeglichene Übersichtstabelle von 144 nichtmilitärischen Double-First-Class-Universitäten mit offiziellen HTTPS-Links.',
      ctaLabel: 'Zur Double-First-Class-Tabelle',
    },
    visualMediaCard: {
      eyebrow: 'Themenbriefing',
      title: 'Visual-Media-Masterprogramme',
      description: 'Fokussierte Übersicht englischsprachiger Masterstudiengänge für Visual Media, Digital Media, Design und Film.',
      ctaLabel: 'Zum Visual-Media-Briefing',
    },
  },
  fr: {
    metaTitle: 'Collections comparatives pour étudier en Chine',
    metaDescription: 'Comparatifs vérifiés des masters en anglais, des bourses CSC, de la candidature directe face aux agences et des principales villes universitaires chinoises.',
    eyebrow: 'Comparatifs sourcés · 0 % de commission',
    title: 'Collections comparatives pour étudier en Chine',
    description: 'Comparez les masters enseignés en anglais, les bourses CSC et régionales, la candidature directe sur les portails officiels et le coût de la vie étudiante en Chine à partir de données vérifiées.',
    primaryCtaLabel: 'Lancer le match CV gratuit',
    secondaryCtaLabel: 'Explorer les universités',
    methodologyNotice: 'Chaque comparatif est généré directement depuis le catalogue actif de Study in China Atlas. Les frais ou dates non publiés restent marqués « Non annoncé » et les pistes tierces sont séparées des fiches officielles.',
    statLabels: ['Universités au catalogue', 'Programmes indexés', 'Bourses vérifiées', 'Sources officielles'],
    cardsTitle: 'Quatre comparatifs pour candidater en autonomie',
    cardsDescription: 'Des tableaux structurés avec dates de vérification et liens directs vers les sites officiels.',
    cards: {
      'english-taught-masters': {
        slug: 'english-taught-masters',
        eyebrow: 'Diplômes et frais',
        title: 'Masters en anglais en Chine',
        description: 'Comparez les masters vérifiés en informatique, IA, ingénierie, médias et commerce avec distinction stricte des tarifs confirmés, indicatifs et pistes tierces.',
        ctaLabel: 'Comparer les masters',
      },
      'csc-scholarship-universities': {
        slug: 'csc-scholarship-universities',
        eyebrow: 'Bourses et voies d’accès',
        title: 'Universités et bourses CSC',
        description: 'Visualisez les bourses du gouvernement chinois (CSC) et les aides provinciales ou universitaires avec séparation nette entre portail de candidature et source.',
        ctaLabel: 'Comparer les bourses',
      },
      'direct-application-vs-agencies': {
        slug: 'direct-application-vs-agencies',
        eyebrow: 'Zéro commission cachée',
        title: 'Candidature directe vs agences',
        description: 'Comparez les agences commerciales à commission, la candidature directe auprès des universités et l’annuaire ouvert Study in China Atlas.',
        ctaLabel: 'Comparer les options',
      },
      'top-study-cities': {
        slug: 'top-study-cities',
        eyebrow: 'Budget et logements',
        title: 'Principales villes étudiantes en Chine',
        description: 'Coût de la vie mensuel en CNY, réalité des dortoirs, score d’enseignement en anglais et nombre d’universités par ville.',
        ctaLabel: 'Comparer les villes',
      },
    },
    specialCollectionsTitle: 'Répertoires spécialisés complémentaires',
    specialCollectionsDescription: 'Consultez nos réconciliations ministérielles et dossiers thématiques.',
    doubleFirstClassCard: {
      eyebrow: 'Audit du registre officiel',
      title: '144 universités publiques Double First-Class',
      description: 'Tableau officiel de 144 établissements civils Double First-Class avec liens HTTPS directs vers les admissions.',
      ctaLabel: 'Voir le tableau Double First-Class',
    },
    visualMediaCard: {
      eyebrow: 'Dossier thématique',
      title: 'Masters Visual Media',
      description: 'Sélection ciblée de masters en médias visuels, médias numériques, design et cinéma en Chine continentale, à Hong Kong et à Macao.',
      ctaLabel: 'Voir le dossier Visual Media',
    },
  },
  es: {
    metaTitle: 'Colecciones comparativas para estudiar en China',
    metaDescription: 'Comparativas verificadas de másteres en inglés, becas CSC, solicitud directa frente a agencias comerciales y mejores ciudades universitarias de China.',
    eyebrow: 'Comparativas con fuentes · 0 % comisión',
    title: 'Colecciones comparativas para estudiar en China',
    description: 'Compara másteres impartidos en inglés, becas CSC y provinciales, admisión directa en portales universitarios y costo de vida estudiantil en China con registros oficiales verificados.',
    primaryCtaLabel: 'Iniciar ajuste gratuito de CV',
    secondaryCtaLabel: 'Explorar universidades',
    methodologyNotice: 'Cada comparativa se genera directamente desde el catálogo vivo de Study in China Atlas. Los importes o plazos sin publicar permanecen como «No anunciado» y los registros de terceros se muestran por separado.',
    statLabels: ['Universidades en catálogo', 'Programas indexados', 'Becas verificadas', 'Fuentes oficiales'],
    cardsTitle: 'Cuatro comparativas clave para postular por tu cuenta',
    cardsDescription: 'Tablas estructuradas con fecha de verificación y enlace directo a portales oficiales.',
    cards: {
      'english-taught-masters': {
        slug: 'english-taught-masters',
        eyebrow: 'Posgrados y matrícula',
        title: 'Másteres en inglés en China',
        description: 'Compara másteres revisados en informática, IA, ingeniería, medios y negocios con control estricto de matrícula vigente, referencia oficial y pistas de terceros.',
        ctaLabel: 'Comparar másteres',
      },
      'csc-scholarship-universities': {
        slug: 'csc-scholarship-universities',
        eyebrow: 'Becas y vías oficiales',
        title: 'Universidades y becas CSC',
        description: 'Revisa becas del Gobierno Chino (CSC) junto a becas provinciales, municipales y universitarias separando rutas de solicitud y fuentes oficiales.',
        ctaLabel: 'Comparar becas',
      },
      'direct-application-vs-agencies': {
        slug: 'direct-application-vs-agencies',
        eyebrow: 'Sin comisiones ocultas',
        title: 'Solicitud directa vs. agencias',
        description: 'Analiza las agencias comerciales frente a la solicitud directa en universidades y el directorio abierto de Study in China Atlas con ajuste opcional por CV.',
        ctaLabel: 'Comparar opciones',
      },
      'top-study-cities': {
        slug: 'top-study-cities',
        eyebrow: 'Costo de vida y residencias',
        title: 'Principales ciudades para estudiar en China',
        description: 'Presupuesto mensual en CNY, valoración de residencias, entorno en inglés y número de universidades por ciudad.',
        ctaLabel: 'Comparar ciudades',
      },
    },
    specialCollectionsTitle: 'Directorios especializados adicionales',
    specialCollectionsDescription: 'Explora nuestras auditorías de registro oficial y dosieres por disciplina.',
    doubleFirstClassCard: {
      eyebrow: 'Auditoría ministerial',
      title: '144 universidades públicas Double First-Class',
      description: 'Tabla conciliada de 144 universidades civiles Double First-Class con enlaces HTTPS oficiales de admisión.',
      ctaLabel: 'Abrir tabla Double First-Class',
    },
    visualMediaCard: {
      eyebrow: 'Dosier temático',
      title: 'Másteres en Visual Media',
      description: 'Guía enfocada en másteres en inglés de medios visuales, medios digitales, diseño y cine en China continental, Hong Kong y Macao.',
      ctaLabel: 'Abrir guía Visual Media',
    },
  },
}

export function getCollectionsHubCopy(locale: LaunchLocale): CollectionsHubCopy {
  const base = hubCopyByLocale[locale]
  return {
    ...base,
    cards: {
      ...base.cards,
      ...extraHubCardsByLocale[locale],
    },
  }
}

const englishTaughtMastersCopy: Record<LaunchLocale, CollectionPageCopy> = {
  en: {
    slug: 'english-taught-masters',
    metaTitle: 'English-Taught Master’s in China: Tuition, Deadlines & Verified Programs',
    metaDescription: 'Compare reviewed English-taught Master’s degrees in China across CS, AI, engineering, media, and business with verified tuition, official sources, and separated CUCAS/SICAS leads.',
    eyebrow: 'English-Taught Master’s · Official Comparison',
    title: 'English-Taught Master’s Programs in China',
    description: 'Explore reviewed official English-taught Master’s programs in China alongside clearly separated third-party discovery leads. Every program row verifies teaching language, current or official-reference tuition, active application windows, and direct university links—with 0% agency commission.',
    primaryCtaLabel: 'Match my CV to English Master’s',
    secondaryCtaLabel: 'Open full Master’s filter',
    methodologyNotice: 'Strict freshness rule: confirmed tuition is displayed only when current-cycle tuition is verified for the active calendar year; prior or reference schedules are explicitly labeled as Official reference tuition with their academic year, and unconfirmed figures remain "Not announced". Third-party CUCAS/SICAS leads are listed in a separate table below.',
    statLabels: ['Reviewed official Master’s', 'Collected third-party leads', 'Computing & engineering tracks', 'Official sources checked'],
    primaryTableTitle: 'Reviewed official English-taught Master’s programs',
    primaryTableDescription: 'Directly verified against university admissions pages and program portals. Click any program for full eligibility, documents, and cycle history.',
    primaryTableHeadings: ['Program & Degree', 'University & City', 'Field', 'Tuition / Official Reference', 'Application Status & Deadline', 'Official Link & Verified'],
    secondaryTableTitle: 'Collected third-party English Master’s leads (CUCAS / SICAS)',
    secondaryTableDescription: 'Discovery leads captured from third-party directories and deduplicated against Atlas reviewed records. Tuition and dates retain source wording and require confirmation on the university website.',
    secondaryTableHeadings: ['Program Lead', 'Institution', 'Source Platform', 'Tuition / Duration (Source)', 'Collected Date & Link'],
    highlightsTitle: 'How to evaluate English-taught Master’s in China',
    highlights: [
      {
        title: 'Separate university-reviewed tuition from third-party quotes',
        body: 'Commercial portals frequently display outdated tuition or bundle platform service fees. Atlas keeps university-verified fees separate from CUCAS/SICAS leads and labels reference years explicitly.',
      },
      {
        title: 'Check teaching-language track scope before applying',
        body: 'Universities often run separate English-medium and Chinese-medium rounds with different deadlines and portals. Always confirm the exact English-track cycle on the linked official page.',
      },
      {
        title: 'Pair program deadlines with CSC and provincial scholarship windows',
        body: 'Many English-taught Master’s intakes close between March and June, while CSC Type B university nominations frequently close earlier in January–April.',
      },
    ],
    faqs: [
      {
        question: 'Are English-taught Master’s degrees in China taught 100% in English without HSK?',
        answer: 'Most English-medium Master’s tracks accept IELTS, TOEFL, or prior English-medium degree proof instead of HSK at admission, though several universities still require basic Chinese credits before graduation. Always check each program’s Language Policy section.',
      },
      {
        question: 'Why do some programs show "Official reference tuition" instead of a confirmed fee?',
        answer: 'When a university has not yet published confirmed tuition for the current cycle, Atlas displays the newest verified official reference rate with its academic year rather than presenting last year’s fee as guaranteed.',
      },
      {
        question: 'What is the difference between "Reviewed official" and "Collected lead" rows?',
        answer: 'Reviewed official rows are verified directly against university `.edu.cn` or Hong Kong/Macao `.edu.hk`/`.edu.mo` sources. Collected leads come from CUCAS or SICAS feeds to help discovery and are visibly tagged with their source platform.',
      },
      {
        question: 'Can I apply directly without paying an agency service fee?',
        answer: 'Yes. Every reviewed program links straight to the university’s official program page or active application portal. You pay only the university’s stated application fee (if any).',
      },
      {
        question: 'How long are English-taught Master’s programs in China?',
        answer: 'Taught Master’s programs in Hong Kong and several specialized Mainland tracks commonly run 1–2 years, while research-oriented Mainland engineering Master’s programs typically run 2–3 years.',
      },
    ],
    bottomCta: {
      title: 'Check your GPA, IELTS, and research fit in 60 seconds',
      body: 'Read your CV locally in your browser and see which English-taught Master’s programs and scholarships match your background.',
      ctaLabel: 'Launch English Master’s CV match',
    },
  },
  zh: {
    slug: 'english-taught-masters',
    metaTitle: '中国英语授课硕士项目对比：学费、截止时间与官方入口',
    metaDescription: '对比中国高校计算机、人工智能、工程、媒体与商科英语授课硕士官方核验项目，查看当期确认学费、官方参考学费、申请截止日期与独立分区展示的第三方线索。',
    eyebrow: '英语授课硕士专题 · 官方来源对比',
    title: '中国英语授课硕士项目全景对比',
    description: '集中对比中国内地及港澳高校经官方核验的英语授课硕士项目，并与第三方平台采集线索严格分区。每个项目均核对授课语言、当期确认学费或带年份的官方参考学费、申请开放窗口与大学官方链接，全程零中介返佣。',
    primaryCtaLabel: '匹配适合我的英语硕士',
    secondaryCtaLabel: '前往项目库筛选硕士',
    methodologyNotice: '严格时效规范：仅当期学费与状态均通过当前招生年核验时展示为已确认学费；沿用上一学年标准时明确标注「官方参考学费」及适用学年；未公布信息统一保留「尚未公布」。第三方采集线索单独列于下方附表。',
    statLabels: ['官方核验英语硕士', '第三方采集线索', '计算机与工程方向', '已核验官方来源'],
    primaryTableTitle: '官方核验英语授课硕士项目表',
    primaryTableDescription: '直接依据大学研究生院或国际招生官网核验，点击项目名称可查看申请条件、材料清单与完整周期记录。',
    primaryTableHeadings: ['项目名称与学位', '学校与城市', '学科领域', '学费 / 官方参考', '申请状态与截止日', '官方入口与核验时间'],
    secondaryTableTitle: '第三方平台英语硕士线索（CUCAS / SICAS）',
    secondaryTableDescription: '来自第三方平台并已与本站官方核验记录去重的补充线索。学费与时间保留来源原话，提交前请在大学官网复核。',
    secondaryTableHeadings: ['项目线索名称', '院校名称', '来源平台', '来源所列学费 / 学制', '采集时间与来源页'],
    highlightsTitle: '筛选中国英语授课硕士的关键维度',
    highlights: [
      {
        title: '区分高校当期确认学费与历史参考标准',
        body: '商业机构常直接复用往年学费或混入平台服务费。本站严格区分当期确认学费与标注年份的官方参考标准，避免预算误判。',
      },
      {
        title: '核对英语授课独立批次的申请通道',
        body: '许多高校的中英文授课项目或不同轮次使用独立的网申入口与截止日期，务必确认英语项目所属批次。',
      },
      {
        title: '协调项目截止时间与 CSC 奖学金截点',
        body: '英语硕士常规招生常在 3–6 月截止，但 CSC 高水平研究生等校内提名窗口往往在 1–4 月提前关闭，需提前联动规划。',
      },
    ],
    faqs: [
      {
        question: '申请中国英语授课硕士必须有 HSK 成绩吗？',
        answer: '绝大多数全英文授课硕士入学时不要求 HSK，接受雅思、托福或全英文授课本科学位证明；部分院校毕业前仍要求修读基础汉语学分，具体以项目页语言政策为准。',
      },
      {
        question: '为什么部分项目显示「官方参考学费」而非已确认学费？',
        answer: '当院校尚未正式公布新一学年招生简章的确认学费时，本站仅展示最近一次经官方核验的参考学费并注明学年，不把旧数据当成当期承诺。',
      },
      {
        question: '「官方核验记录」与「第三方采集线索」有什么区别？',
        answer: '官方核验记录直接对照大学官网核查；第三方线索来自 CUCAS 或 SICAS 自动采集流，仅用于扩大选校视野，页面会保留来源标注。',
      },
      {
        question: '通过对比表申请需要向平台支付中介费吗？',
        answer: '不需要。所有官方核验项目均直接链接学校官网或官方申请系统，你只需按学校官网规定缴纳院校申请费（如有）。',
      },
      {
        question: '中国英语授课硕士一般学制是几年？',
        answer: '香港高校授课型硕士及部分内地专业学位多为 1–2 年；内地多数研究型及理工科硕士项目学制通常为 2–3 年。',
      },
    ],
    bottomCta: {
      title: '60 秒评估你的 GPA、语言成绩与英语硕士匹配度',
      body: '简历在本地浏览器解析，快速查看契合你背景的英语授课硕士项目与可用奖学金路径。',
      ctaLabel: '立即匹配英语授课硕士',
    },
  },
  ru: {
    slug: 'english-taught-masters',
    metaTitle: 'Англоязычная магистратура в Китае: стоимость, сроки и программы',
    metaDescription: 'Сравнение проверенных англоязычных магистерских программ в Китае (ИТ, ИИ, инженерия, медиа, бизнес) с актуальной стоимостью и отдельными записями CUCAS/SICAS.',
    eyebrow: 'Магистратура на английском · Официальное сравнение',
    title: 'Англоязычная магистратура в Китае',
    description: 'Сравнивайте официально проверенные магистерские программы Китая с преподаванием на английском языке и отдельно отмеченные записи из сторонних каталогов. Для каждой строки указаны стоимость, статус приёма и прямые ссылки на сайты вузов без комиссий.',
    primaryCtaLabel: 'Подобрать магистратуру по CV',
    secondaryCtaLabel: 'Открыть фильтр магистратуры',
    methodologyNotice: 'Подтверждённая стоимость показывается только при актуальной проверке на текущий цикл. Прошлогодние официальные тарифы явно помечены как «Официальная ориентировочная стоимость», а неподтверждённые данные — «Не объявлено».',
    statLabels: ['Проверенных программ', 'Сторонних записей', 'ИТ и инженерия', 'Официальных источников'],
    primaryTableTitle: 'Проверенные англоязычные магистерские программы',
    primaryTableDescription: 'Сверены напрямую с официальными страницами университетов. Откройте карточку программы для просмотра требований и документов.',
    primaryTableHeadings: ['Программа и степень', 'Вуз и город', 'Направление', 'Стоимость / ориентир', 'Статус и срок подачи', 'Официальная ссылка'],
    secondaryTableTitle: 'Сторонние записи англоязычной магистратуры (CUCAS / SICAS)',
    secondaryTableDescription: 'Дополнительные записи из внешних каталогов после дедупликации с проверенными программами Атласа. Стоимость и даты требуют сверки с вузом.',
    secondaryTableHeadings: ['Программа', 'Университет', 'Источник', 'Стоимость / срок (по источнику)', 'Дата сбора и ссылка'],
    highlightsTitle: 'На что обратить внимание при выборе магистратуры',
    highlights: [
      {
        title: 'Разделяйте официальные тарифы и данные агрегаторов',
        body: 'Сторонние порталы нередко показывают устаревшие цены или добавляют сервисные сборы. В Атласе данные вузов и сторонние записи разделены.',
      },
      {
        title: 'Проверяйте отдельный цикл англоязычного набора',
        body: 'У англоязычных и китаеязычных потоков одного вуза часто разные сроки и порталы подачи заявок.',
      },
      {
        title: 'Сверяйте сроки программы с грантами CSC',
        body: 'Обычный приём в магистратуру длится до весны–лета, но вузовские номинации на CSC часто закрываются уже в январе–апреле.',
      },
    ],
    faqs: [
      {
        question: 'Нужен ли сертификат HSK для англоязычной магистратуры в Китае?',
        answer: 'Как правило, для поступления достаточно IELTS, TOEFL или диплома на английском языке, но многие вузы требуют базовый курс китайского до выпуска.',
      },
      {
        question: 'Почему у части программ указана ориентировочная стоимость?',
        answer: 'Если вуз ещё не опубликовал подтверждённую цену на текущий год, Атлас показывает последний проверенный официальный ориентир с указанием учебного года.',
      },
      {
        question: 'Чем проверенные записи отличаются от сторонних (CUCAS/SICAS)?',
        answer: 'Проверенные записи сверены с сайтами самих вузов; сторонние записи загружены как ориентир для поиска и помечены отдельно.',
      },
      {
        question: 'Нужно ли платить комиссию платформе при подаче?',
        answer: 'Нет. Ссылки ведут напрямую на официальные страницы вузов и приёмных комиссий.',
      },
      {
        question: 'Какова длительность англоязычной магистратуры?',
        answer: 'В Гонконге программы обычно длятся 1–2 года, а в материковом Китае — 2–3 года.',
      },
    ],
    bottomCta: {
      title: 'Проверьте шансы по резюме за 60 секунд',
      body: 'Загрузите CV локально в браузере и получите список подходящих англоязычных магистерских программ и стипендий.',
      ctaLabel: 'Подобрать программы',
    },
  },
  de: {
    slug: 'english-taught-masters',
    metaTitle: 'Englischsprachige Masterstudiengänge in China: Gebühren & Fristen',
    metaDescription: 'Vergleich geprüfter englischsprachiger Masterprogramme in China für Informatik, KI, Ingenieurwesen, Medien und Wirtschaft inklusive separater CUCAS/SICAS-Hinweise.',
    eyebrow: 'Englischsprachige Master · Offizieller Vergleich',
    title: 'Englischsprachige Masterprogramme in China',
    description: 'Vergleichen Sie offiziell geprüfte englischsprachige Masterstudiengänge in China sowie getrennt geführte Drittanbieter-Hinweise. Jede Zeile zeigt Unterrichtssprache, bestätigte oder Referenz-Studiengebühren, Bewerbungsfenster und direkte Hochschullinks ohne Agenturprovision.',
    primaryCtaLabel: 'CV mit englischen Mastern abgleichen',
    secondaryCtaLabel: 'Master-Filter im Katalog öffnen',
    methodologyNotice: 'Bestätigte Studiengebühren erscheinen nur bei aktiver Zyklusprüfung. Vorjahreswerte tragen ausdrücklich das Label „Offizieller Richtwert“ samt Studienjahr; fehlende Angaben bleiben „Nicht bekannt gegeben“.',
    statLabels: ['Offiziell geprüfte Master', 'Erfasste Drittquellen-Hinweise', 'Informatik & Ingenieurwesen', 'Geprüfte offizielle Quellen'],
    primaryTableTitle: 'Offiziell geprüfte englischsprachige Masterstudiengänge',
    primaryTableDescription: 'Direkt anhand von Hochschulportalen geprüft. Klicken Sie auf einen Studiengang für Details zu Zulassung und Unterlagen.',
    primaryTableHeadings: ['Studiengang & Abschluss', 'Hochschule & Stadt', 'Fachbereich', 'Gebühren / Richtwert', 'Status & Frist', 'Offizieller Link & Stand'],
    secondaryTableTitle: 'Erfasste Drittquellen-Hinweise (CUCAS / SICAS)',
    secondaryTableDescription: 'Deduplizierte Hinweise aus externen Verzeichnissen. Gebühren und Termine stammen aus der jeweiligen Quelle und müssen direkt bei der Hochschule bestätigt werden.',
    secondaryTableHeadings: ['Programmhinweis', 'Hochschule', 'Quellplattform', 'Gebühren / Dauer (Quelle)', 'Erfassungsdatum & Link'],
    highlightsTitle: 'Worauf bei englischen Masterprogrammen achten?',
    highlights: [
      {
        title: 'Bestätigte Hochschulgebühren von Drittangaben trennen',
        body: 'Kommerzielle Portale nennen oft veraltete Beträge oder Servicepauschalen. Atlas trennt geprüfte Hochschuldaten strikt von Drittquellen.',
      },
      {
        title: 'Unterrichtssprachen-Track genau prüfen',
        body: 'Englisch- und chinesischsprachige Kohorten haben häufig unterschiedliche Fristen und Bewerbungsportale.',
      },
      {
        title: 'Masterfristen mit CSC-Stipendien abstimmen',
        body: 'Reguläre Masterfristen laufen oft bis Frühjahr oder Frühsommer, während CSC-Nominierungen häufig schon zwischen Januar und April schließen.',
      },
    ],
    faqs: [
      {
        question: 'Benötige ich für einen englischsprachigen Master in China HSK?',
        answer: 'Für die Zulassung genügen meist IELTS, TOEFL oder ein englischsprachiger Bachelorabschluss; teils sind vor dem Abschluss Basiskurse in Chinesisch vorgeschrieben.',
      },
      {
        question: 'Warum zeigen manche Programme einen offiziellen Richtwert bei den Gebühren?',
        answer: 'Wenn der aktuelle Jahrgang noch keine neue Gebühr veröffentlicht hat, nennt Atlas den jüngsten geprüften Richtwert samt Studienjahr.',
      },
      {
        question: 'Worin unterscheiden sich „Offiziell geprüft“ und „Erfasster Hinweis“?',
        answer: 'Offiziell geprüfte Einträge stammen direkt von Hochschulwebsites; Hinweise aus CUCAS/SICAS dienen nur der Orientierung.',
      },
      {
        question: 'Fallen bei einer Direktbewerbung Plattformgebühren an?',
        answer: 'Nein. Alle geprüften Zeilen verlinken direkt auf die Hochschulseiten ohne Vermittlungsprovision.',
      },
      {
        question: 'Wie lange dauert ein englischsprachiger Master in China?',
        answer: 'In Hongkong meist 1–2 Jahre, auf dem chinesischen Festland überwiegend 2–3 Jahre.',
      },
    ],
    bottomCta: {
      title: 'Lebenslauf in 60 Sekunden abgleichen',
      body: 'Analysieren Sie Ihren Lebenslauf lokal im Browser und entdecken Sie passende englischsprachige Master und Stipendien.',
      ctaLabel: 'Master-Match starten',
    },
  },
  fr: {
    slug: 'english-taught-masters',
    metaTitle: 'Masters enseignés en anglais en Chine : frais et dates limites',
    metaDescription: 'Comparez les masters vérifiés enseignés en anglais en Chine (informatique, IA, ingénierie, médias, gestion) avec tarifs officiels et pistes CUCAS/SICAS séparées.',
    eyebrow: 'Masters en anglais · Comparatif officiel',
    title: 'Programmes de master en anglais en Chine',
    description: 'Comparez les masters officiellement vérifiés en anglais en Chine et les pistes tierces clairement séparées. Chaque ligne indique la langue d’enseignement, les frais confirmés ou indicatifs officiels, les fenêtres de candidature et les liens directs vers les universités.',
    primaryCtaLabel: 'Adapter mon CV aux masters en anglais',
    secondaryCtaLabel: 'Ouvrir le filtre Master complet',
    methodologyNotice: 'Les frais confirmés n’apparaissent que lorsqu’ils sont vérifiés pour le cycle actif. Les montants antérieurs portent la mention « Frais indicatifs officiels » avec l’année universitaire ; les valeurs absentes restent « Non annoncé ».',
    statLabels: ['Masters officiels vérifiés', 'Pistes tierces collectées', 'Filières tech & ingénierie', 'Sources officielles vérifiées'],
    primaryTableTitle: 'Masters en anglais vérifiés auprès des universités',
    primaryTableDescription: 'Vérifiés directement sur les portails officiels d’admission. Cliquez sur un programme pour voir les conditions et pièces requises.',
    primaryTableHeadings: ['Programme et diplôme', 'Université et ville', 'Domaine', 'Frais / Référence officielle', 'Statut et échéance', 'Lien officiel et date'],
    secondaryTableTitle: 'Pistes tierces collectées (CUCAS / SICAS)',
    secondaryTableDescription: 'Pistes issues d’annuaires tiers et dédoublonnées. Les frais et dates conservent la formulation d’origine et doivent être confirmés auprès de l’université.',
    secondaryTableHeadings: ['Formation', 'Établissement', 'Plateforme source', 'Frais / Durée (source)', 'Date de collecte et lien'],
    highlightsTitle: 'Comment évaluer un master en anglais en Chine',
    highlights: [
      {
        title: 'Distinguer les tarifs universitaires des annonces commerciales',
        body: 'Les plateformes commerciales affichent parfois d’anciens montants ou des frais de service. Atlas sépare nettement les sources officielles des pistes CUCAS/SICAS.',
      },
      {
        title: 'Vérifier le calendrier propre au parcours anglophone',
        body: 'Les sessions en anglais et en chinois ont souvent des dates limites et des portails distincts.',
      },
      {
        title: 'Aligner la candidature avec les bourses CSC',
        body: 'Les admissions classiques ferment souvent entre mars et juin, tandis que les sélections CSC ferment fréquemment entre janvier et avril.',
      },
    ],
    faqs: [
      {
        question: 'Faut-il le HSK pour intégrer un master en anglais en Chine ?',
        answer: 'La plupart des parcours en anglais acceptent l’IELTS, le TOEFL ou un diplôme antérieur en anglais à l’admission, avec parfois des crédits de chinois obligatoires avant le diplôme.',
      },
      {
        question: 'Pourquoi certains masters indiquent-ils des frais indicatifs officiels ?',
        answer: 'Lorsque l’université n’a pas encore confirmé les frais de la session en cours, Atlas affiche le dernier tarif officiel vérifié avec son année.',
      },
      {
        question: 'Quelle différence entre fiche vérifiée et piste collectée ?',
        answer: 'Les fiches vérifiées sont contrôlées sur les sites universitaires ; les pistes proviennent de CUCAS ou SICAS pour élargir la découverte.',
      },
      {
        question: 'Y a-t-il des frais d’agence pour candidater via ce comparatif ?',
        answer: 'Non. Chaque fiche officielle renvoie directement vers le portail de l’université.',
      },
      {
        question: 'Quelle est la durée habituelle d’un master en anglais en Chine ?',
        answer: 'Comptez 1 à 2 ans à Hong Kong et généralement 2 à 3 ans en Chine continentale.',
      },
    ],
    bottomCta: {
      title: 'Évaluez votre profil en 60 secondes',
      body: 'Analysez votre CV localement dans votre navigateur et découvrez les masters en anglais compatibles avec votre parcours.',
      ctaLabel: 'Lancer le match Master',
    },
  },
  es: {
    slug: 'english-taught-masters',
    metaTitle: 'Másteres en inglés en China: matrícula, plazos y programas',
    metaDescription: 'Compara másteres revisados impartidos en inglés en China en informática, IA, ingeniería, medios y negocios, con matrícula verificada y pistas CUCAS/SICAS separadas.',
    eyebrow: 'Másteres en inglés · Comparativa oficial',
    title: 'Programas de máster en inglés en China',
    description: 'Explora másteres oficiales revisados impartidos en inglés en China junto con pistas recopiladas de terceros mostradas aparte. Cada fila verifica idioma, matrícula confirmada o referencia oficial, plazos vigentes y enlace directo universitario sin comisiones.',
    primaryCtaLabel: 'Ajustar mi CV a másteres en inglés',
    secondaryCtaLabel: 'Abrir filtro completo de másteres',
    methodologyNotice: 'La matrícula confirmada solo se muestra cuando corresponde al ciclo vigente. Las tarifas anteriores se etiquetan como «Matrícula de referencia oficial» con su año académico y los datos sin confirmar permanecen como «No anunciado».',
    statLabels: ['Másteres oficiales revisados', 'Pistas de terceros', 'Áreas tecnológicas e ingeniería', 'Fuentes oficiales revisadas'],
    primaryTableTitle: 'Másteres en inglés revisados en fuentes oficiales',
    primaryTableDescription: 'Verificados directamente en portales universitarios. Pulsa en cualquier programa para consultar requisitos y documentación.',
    primaryTableHeadings: ['Programa y título', 'Universidad y ciudad', 'Área', 'Matrícula / Referencia oficial', 'Estado y plazo', 'Enlace oficial y fecha'],
    secondaryTableTitle: 'Pistas de terceros recopiladas (CUCAS / SICAS)',
    secondaryTableDescription: 'Registros externos deduplicados frente al catálogo revisado. Las tarifas y fechas mantienen el texto de origen y deben confirmarse en la web universitaria.',
    secondaryTableHeadings: ['Programa', 'Institución', 'Plataforma', 'Matrícula / Duración (fuente)', 'Fecha y enlace'],
    highlightsTitle: 'Claves para elegir un máster en inglés en China',
    highlights: [
      {
        title: 'Separa tarifas universitarias de anuncios de intermediarios',
        body: 'Los portales comerciales suelen mezclar tarifas pasadas o recargos propios. Atlas distingue claramente los datos universitarios de las pistas CUCAS/SICAS.',
      },
      {
        title: 'Revisa el calendario específico de la vía en inglés',
        body: 'Los grupos en inglés y en chino suelen tener plazos y formularios separados dentro de la misma universidad.',
      },
      {
        title: 'Coordina la admisión con las becas CSC',
        body: 'Muchos másteres cierran entre marzo y junio, mientras que las nominaciones CSC suelen cerrar entre enero y abril.',
      },
    ],
    faqs: [
      {
        question: '¿Necesito certificado HSK para un máster en inglés en China?',
        answer: 'Por lo general se acepta IELTS, TOEFL o estudios previos en inglés para el ingreso, aunque algunas universidades exigen créditos básicos de chino antes de graduarse.',
      },
      {
        question: '¿Por qué algunos programas muestran matrícula de referencia oficial?',
        answer: 'Cuando la universidad aún no ha publicado la tarifa confirmada del ciclo actual, Atlas muestra la última tarifa oficial verificada indicando su año académico.',
      },
      {
        question: '¿Qué diferencia hay entre registro oficial revisado y pista recopilada?',
        answer: 'Los registros revisados proceden directamente de webs universitarias; las pistas recopiladas vienen de CUCAS o SICAS para ampliar opciones.',
      },
      {
        question: '¿Se paga comisión al postular desde esta tabla?',
        answer: 'No. Los enlaces llevan directamente a los portales oficiales de cada universidad.',
      },
      {
        question: '¿Cuánto dura un máster en inglés en China?',
        answer: 'En Hong Kong suelen durar 1–2 años y en China continental normalmente 2–3 años.',
      },
    ],
    bottomCta: {
      title: 'Comprueba tu encaje en 60 segundos',
      body: 'Lee tu CV en tu navegador y descubre qué másteres en inglés y becas se ajustan a tu perfil.',
      ctaLabel: 'Iniciar ajuste de máster',
    },
  },
}

const cscScholarshipCopy: Record<LaunchLocale, CollectionPageCopy> = {
  en: {
    slug: 'csc-scholarship-universities',
    metaTitle: 'CSC Scholarship Universities, Coverage & Application Routes in China',
    metaDescription: 'Compare verified Chinese Government Scholarship (CSC) tracks alongside provincial, municipal, and university scholarships with strict official application vs. source separation.',
    eyebrow: 'Scholarships & CSC Routes · Official Verification',
    title: 'CSC Scholarship Universities & Funding Comparison',
    description: 'Compare verified Chinese Government Scholarship (CSC) awards alongside provincial, municipal, university, and partner scholarships across China. Every listing separates the official application route from official source documentation and marks unverified coverage fields honestly as Not announced.',
    primaryCtaLabel: 'Match my profile to scholarships',
    secondaryCtaLabel: 'Browse all verified scholarships',
    methodologyNotice: 'Strict evidence policy: scholarship tuition, accommodation, insurance, monthly stipend, and deadlines are shown only when verified for the active directory state. Unconfirmed fields remain "Not announced", and "Official application route" links are kept strictly separate from "Official source" reference pages.',
    statLabels: ['Verified scholarships total', 'CSC scholarship tracks', 'Provincial & city awards', 'University & other awards'],
    primaryTableTitle: 'Verified CSC (Chinese Government Scholarship) tracks',
    primaryTableDescription: 'Active CSC awards in the Atlas catalog, including Youth of Excellence and university-nominated tracks, with participating institutions and coverage status.',
    primaryTableHeadings: ['CSC Award', 'Universities & Track', 'Tuition / Dorm / Insurance', 'Monthly Stipend', 'Deadline & Status', 'Official Route & Source'],
    secondaryTableTitle: 'Alternative verified scholarships (Provincial, City, University & Other)',
    secondaryTableDescription: 'Non-CSC verified funding routes to pair with self-funded or dual-track applications across China.',
    secondaryTableHeadings: ['Scholarship', 'Provider & Universities', 'Funding Coverage', 'Deadline & Status', 'Official Route & Source'],
    highlightsTitle: 'How CSC and alternative scholarship routes work together',
    highlights: [
      {
        title: 'CSC Type A vs. Type B university nomination',
        body: 'Type A routes run through Chinese embassies or bilateral dispatching agencies, whereas Type B (High-Level Postgraduate and Youth of Excellence tracks) run directly through designated Chinese universities.',
      },
      {
        title: 'Pair CSC applications with provincial and university backups',
        body: 'Because CSC quotas are competitive and often prohibit holding two Chinese government awards simultaneously, provincial, municipal, and university entrance scholarships provide crucial backup options.',
      },
      {
        title: 'Verify official application portals before trusting deadlines',
        body: 'Universities publish internal CSC pre-admission deadlines weeks ahead of national portals. Always confirm both the Official application route and Official source notice.',
      },
    ],
    faqs: [
      {
        question: 'What does a full CSC scholarship typically cover?',
        answer: 'Full CSC tracks cover tuition, on-campus accommodation (or housing subsidy), comprehensive medical insurance, and a monthly living stipend—though exact fields on each Atlas card appear only when explicitly confirmed for the current record.',
      },
      {
        question: 'Why are some CSC coverage fields marked "Not announced"?',
        answer: 'Atlas follows a zero-guessing policy. If a scholarship notice or active verification receipt has not yet confirmed a specific stipend amount, insurance clause, or deadline date, it remains "Not announced" until verified.',
      },
      {
        question: 'What is the difference between "Official application route" and "Official source"?',
        answer: 'Official application route points to the verified online portal where you submit your application, while Official source points to the university or government announcement confirming the rules.',
      },
      {
        question: 'Can I apply to provincial or university scholarships alongside CSC?',
        answer: 'Yes, you can prepare applications for provincial, municipal, or university scholarships as backup tracks, though if awarded multiple full public scholarships you must normally choose one.',
      },
      {
        question: 'Do I pay an agency to get a CSC scholarship?',
        answer: 'No. Neither CSC nor Chinese universities authorize paid agents to guarantee CSC seats. Applying directly via official portals is free of agency commissions.',
      },
    ],
    bottomCta: {
      title: 'See which programs and scholarships fit your background',
      body: 'Use your CV in the browser to shortlist realistic degree programs and matching funding routes across China.',
      ctaLabel: 'Start free scholarship & program match',
    },
  },
  zh: {
    slug: 'csc-scholarship-universities',
    metaTitle: '中国政府奖学金（CSC）高校与替代资助路径对比',
    metaDescription: '基于官方核验记录对比 CSC 中国政府奖学金、省级、市级、校级与其他奖学金的资助范围与截止日期，严格区分官方申请入口与政策来源页。',
    eyebrow: '奖学金与 CSC 路径 · 官方核验',
    title: 'CSC 中国政府奖学金高校与替代资助对比',
    description: '对比中国留学指南收录的 CSC 中国政府奖学金项目及省级、市级、高校与专项替代奖学金。每条记录均严格区分「官方申请入口」与「官方来源」页面，对尚未完成当期字段核验的津贴、住宿或截止日期保持「尚未公布」。',
    primaryCtaLabel: '匹配我的奖学金与项目',
    secondaryCtaLabel: '浏览全部已核验奖学金',
    methodologyNotice: '严谨字段原则：仅当期核验有效时展示学费、住宿、医保、月度生活津贴与截止时间，否则明确显示「尚未公布」；官方申请入口（Application Route）与政策说明页（Official Source）严格分开展示。',
    statLabels: ['已核验奖学金总数', 'CSC 政府奖学金项目', '省市级政府奖学金', '高校及其他专项奖学金'],
    primaryTableTitle: '已核验 CSC（中国政府奖学金）项目表',
    primaryTableDescription: '包含卓越青年、高校高水平研究生等 CSC 通道，展示适用高校与当前字段核验状态。',
    primaryTableHeadings: ['奖学金项目', '适用高校与类别', '学费 / 住宿 / 医保', '每月生活津贴', '截止日期与状态', '官方申请与来源'],
    secondaryTableTitle: '替代资助方案（省级、市级、校级及其他奖学金）',
    secondaryTableDescription: '除 CSC 之外的已核验省市及高校奖学金，适合作为双通道申请或备选资助方案。',
    secondaryTableHeadings: ['奖学金名称', '资助层级与高校', '资助范围', '截止日期与状态', '官方申请与来源'],
    highlightsTitle: 'CSC 与地方/高校奖学金申请策略',
    highlights: [
      {
        title: '分清 CSC A 类使馆通道与 B 类高校直申通道',
        body: 'A 类通常通过本国派遣机构或中国使领馆申请；B 类（含高水平研究生与卓越青年项目）由指定中国高校直接受理并提名。',
      },
      {
        title: '用省市与校级奖学金做多轨备份',
        body: 'CSC 竞争激烈且一般不可兼得多项中国政府全奖，但同期准备省政府奖学金或高校入学奖学金能显著提高稳妥度。',
      },
      {
        title: '留意高校内部预审截点早于国家系统',
        body: '不少高校会先于国家留学基金委系统数周关闭材料初审，务必同时核对「官方申请入口」与「官方来源」通知。',
      },
    ],
    faqs: [
      {
        question: 'CSC 全额奖学金通常包含哪些费用？',
        answer: '标准 CSC 全奖一般覆盖学费、校内住宿（或住宿补贴）、综合医疗保险及按月发放的生活费；本站仅展示当前记录已明确核验的资助字段。',
      },
      {
        question: '为什么部分 CSC 奖学金字段显示「尚未公布」？',
        answer: '本站坚持不猜测原则：若当期尚未取得对应字段的官方确认凭据，则保持「尚未公布」，待核验通过后自动更新。',
      },
      {
        question: '「官方申请入口」和「官方来源」有什么区别？',
        answer: '官方申请入口是提交网申或预录取材料的操作网址；官方来源是指向高校招生网或官方简章的依据链接。',
      },
      {
        question: '可以同时申请 CSC 和省市政府/校级奖学金吗？',
        answer: '可以作为并行备选通道分别投递；若同时获批多项全额政府资助，通常需按规定择一保留。',
      },
      {
        question: '申请 CSC 奖学金需要找付费中介包过吗？',
        answer: '不需要且切勿轻信“保录”。CSC 与各高校从未授权任何商业中介分配奖学金名额，通过官方入口自主申请即可。',
      },
    ],
    bottomCta: {
      title: '看看你的背景适合哪些奖学金与院校组合',
      body: '在浏览器本地读取简历，一键查看匹配的高校项目与可申报资助渠道。',
      ctaLabel: '免费开始背景匹配',
    },
  },
  ru: {
    slug: 'csc-scholarship-universities',
    metaTitle: 'Стипендии CSC в Китае: вузы, покрытие и официальные каналы',
    metaDescription: 'Сравнение проверенных программ стипендии Правительства Китая (CSC) и грантов провинций, городов и вузов с разделением порталов подачи и источников.',
    eyebrow: 'Стипендии и гранты CSC · Проверка по источникам',
    title: 'Вузы со стипендиями CSC и альтернативные гранты',
    description: 'Сравнивайте проверенные гранты CSC (Правительство Китая), а также стипендии провинций, городов и университетов. Каждая строка разделяет официальный портал подачи заявки и официальный источник правил.',
    primaryCtaLabel: 'Подобрать стипендию и программу',
    secondaryCtaLabel: 'Все проверенные стипендии',
    methodologyNotice: 'Покрытие обучения, проживания, страховки, размер выплат и дедлайны отображаются только при подтверждённой проверке. Необъявленные поля отмечены как «Не объявлено», а ссылки подачи отделены от страниц источников.',
    statLabels: ['Всего проверенных стипендий', 'Программ CSC', 'Грантов провинций и городов', 'Грантов вузов и прочих'],
    primaryTableTitle: 'Проверенные программы стипендии CSC',
    primaryTableDescription: 'Актуальные треки CSC в каталоге Атласа, включая университетские номинации и программы Youth of Excellence.',
    primaryTableHeadings: ['Стипендия CSC', 'Вузы и тип', 'Обучение / Жильё / Страховка', 'Выплата в месяц', 'Срок и статус', 'Подача и источник'],
    secondaryTableTitle: 'Альтернативные проверенные стипендии (провинции, города, вузы)',
    secondaryTableDescription: 'Дополнительные проверенные источники финансирования помимо CSC для параллельной подачи.',
    secondaryTableHeadings: ['Стипендия', 'Провайдер и вузы', 'Покрытие', 'Срок и статус', 'Подача и источник'],
    highlightsTitle: 'Как сочетать CSC и альтернативные гранты',
    highlights: [
      {
        title: 'Различие между треками CSC Type A и Type B',
        body: 'Type A подаётся через посольство или направляющие органы, а Type B — напрямую через номинирующие китайские вузы.',
      },
      {
        title: 'Страхуйтесь стипендиями провинций и университетов',
        body: 'Параллельная подача на региональные и вузовские гранты создаёт надёжный запасной план при высокой конкуренции на CSC.',
      },
      {
        title: 'Сверяйте внутренние дедлайны университетов',
        body: 'Вузы часто закрывают предварительный приём на CSC за несколько недель до общенационального срока.',
      },
    ],
    faqs: [
      {
        question: 'Что обычно покрывает полная стипендия CSC?',
        answer: 'Обучение, проживание в кампусе или субсидию, медицинскую страховку и ежемесячную выплату, при условии подтверждения каждого поля в текущей записи.',
      },
      {
        question: 'Почему у части стипендий указано «Не объявлено»?',
        answer: 'Если размер выплаты, покрытие или дедлайн ещё не подтверждены для текущего цикла, Атлас оставляет поле «Не объявлено» без догадок.',
      },
      {
        question: 'В чём разница между «Официальный канал подачи» и «Официальный источник»?',
        answer: 'Канал подачи ведёт в систему приёма заявок, а официальный источник — на публикацию правил и условий.',
      },
      {
        question: 'Можно ли подаваться на CSC и грант провинции одновременно?',
        answer: 'Да, как на параллельные варианты; при получении двух полных госстипендий обычно выбирают одну.',
      },
      {
        question: 'Нужен ли платный посредник для получения CSC?',
        answer: 'Нет. Ни CSC, ни вузы не выделяют квоты через платных агентов.',
      },
    ],
    bottomCta: {
      title: 'Подберите вузы и стипендии под ваш профиль',
      body: 'Оцените резюме прямо в браузере и посмотрите подходящие программы с финансированием.',
      ctaLabel: 'Запустить бесплатный подбор',
    },
  },
  de: {
    slug: 'csc-scholarship-universities',
    metaTitle: 'CSC-Stipendien in China: Hochschulen, Leistungen & Bewerbungswege',
    metaDescription: 'Vergleich geprüfter CSC-Programme (Chinese Government Scholarship) sowie Provinz-, Stadt- und Hochschulstipendien mit strikter Trennung von Bewerbungsweg und Quelle.',
    eyebrow: 'CSC- & Fördervergleich · Offiziell geprüft',
    title: 'CSC-Stipendien & Förderprogramme in China',
    description: 'Vergleichen Sie geprüfte Programme des Chinese Government Scholarship (CSC) sowie Provinz-, Stadt-, Hochschul- und weitere Stipendien in China. Bewerbungsportal und offizielle Informationsquelle werden konsequent getrennt dargestellt.',
    primaryCtaLabel: 'Passende Programme & Stipendien finden',
    secondaryCtaLabel: 'Alle geprüften Stipendien ansehen',
    methodologyNotice: 'Leistungen wie Studiengebührenbefreiung, Wohnheim, Versicherung, Monatsstipendium und Fristen erscheinen nur bei aktueller Verifizierung; sonst steht dort „Nicht bekannt gegeben“.',
    statLabels: ['Geprüfte Stipendien gesamt', 'CSC-Programme', 'Provinz- & Stadtstipendien', 'Hochschul- & sonstige Förderungen'],
    primaryTableTitle: 'Geprüfte CSC-Stipendienprogramme',
    primaryTableDescription: 'Aktive CSC-Tracks im Katalog einschließlich Youth of Excellence und Hochschulnominierungen.',
    primaryTableHeadings: ['CSC-Stipendium', 'Hochschulen & Track', 'Gebühr / Wohnheim / Schutz', 'Monatliche Förderung', 'Frist & Status', 'Bewerbung & Quelle'],
    secondaryTableTitle: 'Alternative geprüfte Stipendien (Provinz, Stadt, Hochschule & Sonstige)',
    secondaryTableDescription: 'Weitere geprüfte Förderwege zur Kombination oder Absicherung neben einer CSC-Bewerbung.',
    secondaryTableHeadings: ['Stipendium', 'Träger & Hochschulen', 'Leistungen', 'Frist & Status', 'Bewerbung & Quelle'],
    highlightsTitle: 'CSC und Alternativen strategisch kombinieren',
    highlights: [
      {
        title: 'CSC Type A über Botschaften vs. Type B über Hochschulen',
        body: 'Type A läuft über bilaterale Stellen, während Type B direkt über teilnehmende chinesische Universitäten beantragt wird.',
      },
      {
        title: 'Provinz- und Hochschulstipendien als Zweitweg nutzen',
        body: 'Regionale und hochschuleigene Programme erhöhen Ihre Förderchancen deutlich, wenn CSC-Quoten ausgeschöpft sind.',
      },
      {
        title: 'Interne Vorab-Fristen der Hochschulen beachten',
        body: 'Viele Universitäten schließen ihre CSC-Vorauswahl Wochen vor dem zentralen Stichtag.',
      },
    ],
    faqs: [
      {
        question: 'Was deckt ein Vollstipendium des CSC typischerweise ab?',
        answer: 'Studiengebühren, Wohnheim oder Zuschuss, Krankenversicherung und ein monatliches Stipendium – jeweils nur dort angezeigt, wo die Felder aktuell bestätigt sind.',
      },
      {
        question: 'Warum steht bei manchen Werten „Nicht bekannt gegeben“?',
        answer: 'Unbestätigte Beträge oder Fristen werden im Atlas niemals geschätzt, sondern ausdrücklich als nicht bekannt gegeben markiert.',
      },
      {
        question: 'Warum sind „Offizieller Bewerbungsweg“ und „Offizielle Quelle“ getrennt?',
        answer: 'Der Bewerbungsweg führt zum Online-Portal, die offizielle Quelle zur Ausschreibung mit den verbindlichen Regeln.',
      },
      {
        question: 'Darf man sich parallel auf Provinz- und Hochschulstipendien bewerben?',
        answer: 'Ja, als parallele Bewerbung; bei mehrfacher Zusage öffentlicher Vollstipendien ist in der Regel eine Auswahl erforderlich.',
      },
      {
        question: 'Erhöhen bezahlte Agenturen die Chancen auf ein CSC-Stipendium?',
        answer: 'Nein. Weder CSC noch Hochschulen vergeben Plätze über kommerzielle Vermittler.',
      },
    ],
    bottomCta: {
      title: 'Passende Programme und Stipendien ermitteln',
      body: 'Prüfen Sie Ihren Lebenslauf lokal im Browser und vergleichen Sie passende Studiengänge mit Förderoptionen.',
      ctaLabel: 'Kostenlosen Match starten',
    },
  },
  fr: {
    slug: 'csc-scholarship-universities',
    metaTitle: 'Bourses CSC et universités en Chine : couverture et voies officielles',
    metaDescription: 'Comparez les bourses vérifiées du gouvernement chinois (CSC) et les bourses provinciales, municipales et universitaires avec distinction stricte entre portail et source.',
    eyebrow: 'Bourses & CSC · Vérification officielle',
    title: 'Universités à bourse CSC et financements vérifiés',
    description: 'Comparez les programmes vérifiés de la bourse du gouvernement chinois (CSC) avec les bourses provinciales, municipales et universitaires. Chaque fiche distingue la voie officielle de candidature de la source officielle de référence.',
    primaryCtaLabel: 'Associer mon profil aux bourses',
    secondaryCtaLabel: 'Voir toutes les bourses vérifiées',
    methodologyNotice: 'La prise en charge (scolarité, logement, assurance, allocation mensuelle) et les dates limites ne s’affichent que si elles sont vérifiées pour le dossier actif ; sinon, elles restent « Non annoncé ».',
    statLabels: ['Total des bourses vérifiées', 'Parcours CSC', 'Bourses provinciales & municipales', 'Bourses d’université & autres'],
    primaryTableTitle: 'Parcours CSC vérifiés (Bourse du gouvernement chinois)',
    primaryTableDescription: 'Programmes CSC présents au catalogue, y compris les voies portées par les universités.',
    primaryTableHeadings: ['Bourse CSC', 'Universités et voie', 'Frais / Dortoir / Assurance', 'Allocation mensuelle', 'Échéance et statut', 'Candidature et source'],
    secondaryTableTitle: 'Autres bourses vérifiées (province, ville, université et autres)',
    secondaryTableDescription: 'Financements vérifiés complémentaires à combiner avec une candidature directe ou CSC.',
    secondaryTableHeadings: ['Bourse', 'Organisme et universités', 'Couverture', 'Échéance et statut', 'Candidature et source'],
    highlightsTitle: 'Articuler la bourse CSC et les bourses locales',
    highlights: [
      {
        title: 'Distinguer CSC Type A et Type B',
        body: 'Le Type A passe par les ambassades ou agences nationales ; le Type B passe directement par les universités chinoises habilitées.',
      },
      {
        title: 'Sécuriser avec les bourses provinciales et d’université',
        body: 'Les aides municipales, provinciales et propres aux campus offrent d’excellentes alternatives en parallèle du CSC.',
      },
      {
        title: 'Anticiper les dates internes des universités',
        body: 'Les commissions universitaires clôturent souvent les pré-sélections CSC plusieurs semaines avant les plateformes centrales.',
      },
    ],
    faqs: [
      {
        question: 'Que couvre généralement une bourse complète CSC ?',
        answer: 'Les frais de scolarité, le logement ou une indemnité, l’assurance médicale et une allocation mensuelle, affichés uniquement lorsqu’ils sont confirmés.',
      },
      {
        question: 'Pourquoi certains champs indiquent-ils « Non annoncé » ?',
        answer: 'Atlas n’invente aucune donnée : tout montant ou date sans preuve active reste explicitement non annoncé.',
      },
      {
        question: 'Quelle différence entre voie officielle de candidature et source officielle ?',
        answer: 'La voie de candidature mène au portail de dépôt, tandis que la source officielle renvoie au règlement publié.',
      },
      {
        question: 'Peut-on postuler à la fois au CSC et à une bourse provinciale ?',
        answer: 'Oui en parallèle ; en cas de double attribution publique complète, une seule bourse est généralement conservée.',
      },
      {
        question: 'Faut-il passer par une agence payante pour obtenir le CSC ?',
        answer: 'Non. Aucun quota CSC n’est attribué via des agences commerciales.',
      },
    ],
    bottomCta: {
      title: 'Identifiez les bourses adaptées à votre dossier',
      body: 'Analysez votre CV localement dans votre navigateur et découvrez les programmes et aides correspondants.',
      ctaLabel: 'Lancer le match gratuit',
    },
  },
  es: {
    slug: 'csc-scholarship-universities',
    metaTitle: 'Becas CSC en China: universidades, cobertura y vías oficiales',
    metaDescription: 'Compara programas verificados de la Beca del Gobierno Chino (CSC) junto a becas provinciales, municipales y universitarias separando ruta de solicitud y fuente oficial.',
    eyebrow: 'Becas y rutas CSC · Verificación oficial',
    title: 'Universidades con beca CSC y ayudas alternativas',
    description: 'Compara convocatorias verificadas de la Beca del Gobierno Chino (CSC) junto a becas provinciales, municipales, universitarias y otras ayudas. Cada registro separa la vía oficial de solicitud de la fuente oficial normativa.',
    primaryCtaLabel: 'Ajustar mi perfil a becas',
    secondaryCtaLabel: 'Ver todas las becas verificadas',
    methodologyNotice: 'La cobertura de matrícula, alojamiento, seguro, estipendio mensual y plazos solo aparece cuando está verificada; los campos pendientes figuran como «No anunciado».',
    statLabels: ['Becas verificadas totales', 'Vías CSC', 'Becas provinciales y locales', 'Becas universitarias y otras'],
    primaryTableTitle: 'Programas CSC verificados (Beca del Gobierno Chino)',
    primaryTableDescription: 'Convocatorias CSC activas en el catálogo, incluidas vías nominadas directamente por universidades.',
    primaryTableHeadings: ['Beca CSC', 'Universidades y vía', 'Matrícula / Residencia / Seguro', 'Estipendio mensual', 'Plazo y estado', 'Solicitud y fuente'],
    secondaryTableTitle: 'Becas verificadas alternativas (provincial, municipal, universitaria y otras)',
    secondaryTableDescription: 'Opciones adicionales verificadas para respaldar tu solicitud en China.',
    secondaryTableHeadings: ['Beca', 'Entidad y universidades', 'Cobertura', 'Plazo y estado', 'Solicitud y fuente'],
    highlightsTitle: 'Cómo combinar becas CSC y ayudas regionales',
    highlights: [
      {
        title: 'Diferencia entre CSC Tipo A y Tipo B',
        body: 'El Tipo A se tramita vía embajadas o agencias nacionales; el Tipo B se solicita directamente ante universidades chinas designadas.',
      },
      {
        title: 'Refuerza tu candidatura con becas provinciales y universitarias',
        body: 'Las becas municipales y propias de cada campus ofrecen una alternativa sólida frente a la alta competencia del CSC.',
      },
      {
        title: 'Revisa los cierres internos de cada universidad',
        body: 'Las oficinas internacionales suelen cerrar la preselección CSC semanas antes del portal nacional.',
      },
    ],
    faqs: [
      {
        question: '¿Qué suele cubrir una beca completa CSC?',
        answer: 'Matrícula, alojamiento o subsidio, seguro médico y estipendio mensual, mostrados únicamente cuando están confirmados en el registro actual.',
      },
      {
        question: '¿Por qué algunos datos aparecen como «No anunciado»?',
        answer: 'Atlas nunca estima importes ni fechas sin respaldo vigente; todo dato sin confirmar permanece marcado como no anunciado.',
      },
      {
        question: '¿En qué se diferencian «Vía oficial de solicitud» y «Fuente oficial»?',
        answer: 'La vía oficial dirige al portal de envío de solicitud y la fuente oficial a la convocatoria o normativa publicada.',
      },
      {
        question: '¿Puedo postular en paralelo a becas CSC y provinciales?',
        answer: 'Sí, como respaldo paralelo; si resultas seleccionado en varias becas públicas completas, normalmente debes elegir una.',
      },
      {
        question: '¿Necesito pagar a una agencia para conseguir una beca CSC?',
        answer: 'No. Ninguna agencia comercial gestiona cupos garantizados del CSC.',
      },
    ],
    bottomCta: {
      title: 'Descubre qué programas y becas encajan contigo',
      body: 'Analiza tu CV de forma local en el navegador y compara universidades con opciones reales de financiación.',
      ctaLabel: 'Comenzar ajuste gratuito',
    },
  },
}

const directVsAgenciesCopy: Record<LaunchLocale, CollectionPageCopy> = {
  en: {
    slug: 'direct-application-vs-agencies',
    metaTitle: 'Direct University Application in China vs. Agencies (0% Commission)',
    metaDescription: 'Compare applying directly on official Chinese university admissions portals against commercial agencies and Study in China Atlas’s free directory and optional AI CV match.',
    eyebrow: '0% Commission Comparison · Official Portals',
    title: 'Direct University Application vs. Commercial Agencies',
    description: 'Applying directly to Chinese universities through official admissions portals requires zero agency commission and preserves full control of your documents, scholarship nominations, and status updates. Compare commercial agencies, solo direct applications, and Study in China Atlas’s free directory plus optional transparent one-time AI tools.',
    primaryCtaLabel: 'Start free CV match',
    secondaryCtaLabel: 'View transparent pricing',
    methodologyNotice: 'Independence disclosure: Study in China Atlas takes 0% university or agency commissions and never sells sponsored rankings. All pricing figures below come directly from our Pricing & Billing Terms, backed by official university portals verified in the catalog.',
    statLabels: ['Universities with official links', 'Official sources checked', 'Reviewed official programs', 'Verified scholarships'],
    primaryTableTitle: 'Side-by-side comparison: Agencies vs. Direct vs. Atlas',
    primaryTableDescription: 'Compare total cost, source traceability, privacy, and control across the three application paths.',
    primaryTableHeadings: ['Comparison Dimension', 'Commercial Agencies', 'Direct University Portal Only', 'Study in China Atlas (Self-Apply)'],
    secondaryTableTitle: '12 flagship direct official university admissions portals',
    secondaryTableDescription: 'Examples of verified direct university portals in the Atlas catalog—apply straight to the institution with zero middleman markup.',
    secondaryTableHeadings: ['University', 'City', 'Direct Official Portal', 'Verified Date', 'Atlas Profile'],
    highlightsTitle: 'Why self-applicants choose direct portals over commission agencies',
    highlights: [
      {
        title: 'Agency steering follows commission agreements, not your CV',
        body: 'Many "free" agencies earn 10–30% tuition commissions from partner schools and steer applicants away from top public universities or direct CSC tracks.',
      },
      {
        title: 'Own your admissions portal account and official correspondence',
        body: 'Applying directly means interview invites, pre-admission notices, JW201/JW202 visa forms, and scholarship updates come straight to your own email and portal login.',
      },
      {
        title: 'Optional decision tools without subscriptions or document lock-in',
        body: 'Browse all universities, programs, scholarships, and official links free forever. Optional AI CV evaluations use local browser OCR and carry transparent one-time pricing with a 14-day refund guarantee.',
      },
    ],
    faqs: [
      {
        question: 'Is it legal and normal for international students to apply directly to Chinese universities?',
        answer: 'Yes. Every public Chinese university operates its own official International Students Office portal (or Hong Kong/Macao graduate admissions system) specifically designed for direct self-applications.',
      },
      {
        question: 'Why do some agencies advertise "$0 application service" for China?',
        answer: 'Commission-based agencies are often compensated by a subset of partner institutions for each enrolled self-funded student. That incentive can narrow your shortlist away from non-commission programs.',
      },
      {
        question: 'What does Study in China Atlas cost compared to an agency?',
        answer: 'The entire university, program, city, and scholarship directory—plus local browser CV OCR and starter AI evaluations—is $0 free forever. Optional deep packs are transparent one-time purchases with no auto-renewal and a 14-day refund policy.',
      },
      {
        question: 'Does applying directly affect CSC or university scholarship eligibility?',
        answer: 'Direct applicants are eligible for CSC Type B, provincial, municipal, and university entrance scholarships through the university’s official admissions portal without needing any third-party intermediary.',
      },
      {
        question: 'How does Atlas keep university portals verified?',
        answer: 'Each university record stores verified official and admissions URLs, source metadata, and review dates checked against institutional `.edu.cn`, `.edu.hk`, and `.edu.mo` domains.',
      },
    ],
    bottomCta: {
      title: 'Apply directly with an organized shortlist',
      body: 'Match your CV locally in your browser and jump straight to verified official university portals with 0% agency commission.',
      ctaLabel: 'Try free CV matching now',
    },
  },
  zh: {
    slug: 'direct-application-vs-agencies',
    metaTitle: '中国大学官网直申 vs. 留学中介对比（零返佣透明路径）',
    metaDescription: '对比商业留学中介、纯个人检索大学官网直申，以及「中国留学指南」免费官方目录与可选一次性 AI 匹配工具在费用、返佣立场与控制权上的真实差异。',
    eyebrow: '零返佣透明度对比 · 大学官网直申',
    title: '高校官网直申 vs. 商业留学中介对比',
    description: '直接通过中国高校国际招生官网申请无需任何中介服务费或返佣差价，并能亲自掌控申请账号、面试通知、奖学金提名与 JW202 签证表进度。以下对比传统中介、纯官网检索与「中国留学指南」免费目录及可选透明工具包的差异。',
    primaryCtaLabel: '免费开始 CV 智能匹配',
    secondaryCtaLabel: '查看透明定价说明',
    methodologyNotice: '独立性声明：本站不收取任何大学或中介返佣，也不售卖竞价排名。下表定价条款均与本站定价页保持一致，全部高校直申入口均源自公开目录中核验过的官方网址。',
    statLabels: ['含官网入口高校数', '已核验官方来源', '官方核验项目数', '已核验奖学金数'],
    primaryTableTitle: '三类申请方式核心维度对比',
    primaryTableDescription: '从收费机制、选校独立性、材料隐私与账号所有权对比不同申请路径。',
    primaryTableHeadings: ['对比维度', '商业留学中介', '纯个人检索大学官网', '中国留学指南（自主直申）'],
    secondaryTableTitle: '12 所重点高校直申官方招生入口示例',
    secondaryTableDescription: '直接点击即可前往学校官网或国际学生招生门户，零中间环节提交申请。',
    secondaryTableHeadings: ['大学名称', '所在城市', '官方招生 / 大学入口', '核验日期', '站内档案'],
    highlightsTitle: '为什么越来越多国际生选择官网直申',
    highlights: [
      {
        title: '警惕“零中介费”背后的院校返佣导向',
        body: '许多号称免费的商业机构依靠合作院校的学费返佣盈利，往往优先推荐有返佣的院校或自费项目，而非最匹配你背景的公办名校或奖学金通道。',
      },
      {
        title: '亲自掌握网申邮箱、预录取与奖学金沟通权',
        body: '官网直申意味着学校招办的补件通知、面试邀约与奖学金结果直接送达你的个人邮箱与网申系统，避免账号受制于第三方。',
      },
      {
        title: '免费目录永久开放，按需透明付费无订阅捆绑',
        body: '全站 285+ 高校、项目、城市与奖学金目录永久免费；可选 AI 深度评估采用浏览器本地简历 OCR，支持一次性明码标价与 14 天退款保障。',
      },
    ],
    faqs: [
      {
        question: '国际学生不找中介直接去中国大学官网申请常见吗？',
        answer: '非常常见且完全规范。所有招收国际学生的中国公办及港澳高校都设有专门的留学生网上申请系统供学生本人直接注册投递。',
      },
      {
        question: '为什么有些机构声称“0 元免费申请中国大学”？',
        answer: '部分机构主要从特定合作院校抽取第一年学费分成，因此往往倾向于把学生引导至有商业合作的项目，而忽略非返佣类优质项目。',
      },
      {
        question: '中国留学指南的收费和商业中介有什么不同？',
        answer: '本站院校、项目、城市与奖学金目录及基础匹配永久 $0 免费；仅可选的高级 AI 评估工具包实行一次性买断定价，无自动续费并支持 14 天退款。',
      },
      {
        question: '官网直申会影响申请 CSC 或校级奖学金吗？',
        answer: '不会。CSC B 类高水平项目、省市政府奖学金及高校新生奖学金本就通过大学官方招生系统直接受理自主申请。',
      },
      {
        question: '如何确认本站收录的官网直申链接真实可靠？',
        answer: '每所高校档案均核对 `.edu.cn`、`.edu.hk`、`.edu.mo` 等官方域名并标注来源与最近核验日期。',
      },
    ],
    bottomCta: {
      title: '用透明工具直接对接大学官方招生门户',
      body: '在浏览器本地完成简历解析，锁定目标院校后直接点击官网入口提交申请。',
      ctaLabel: '立即免费开始匹配',
    },
  },
  ru: {
    slug: 'direct-application-vs-agencies',
    metaTitle: 'Прямое поступление в вузы Китая vs. агентства (0% комиссии)',
    metaDescription: 'Сравнение коммерческих агентств, самостоятельной подачи через сайты вузов и открытого каталога Атласа с прозрачными разовыми AI-инструментами.',
    eyebrow: '0% комиссии · Прямая подача в вузы',
    title: 'Прямая подача в вуз vs. коммерческие агентства',
    description: 'Самостоятельная подача напрямую через официальные порталы китайских вузов избавляет от агентских наценок и сохраняет полный контроль над документами и перепиской с приёмной комиссией. Сравните агентства, ручной поиск и открытый Атлас.',
    primaryCtaLabel: 'Начать бесплатный подбор по CV',
    secondaryCtaLabel: 'Посмотреть прозрачные тарифы',
    methodologyNotice: 'Атлас не получает комиссий от вузов и агентств и не продаёт позиции в выдаче. Цены в таблице соответствуют официальной странице тарифов, а ссылки ведут на проверенные сайты университетов.',
    statLabels: ['Вузов с официальными сайтами', 'Проверенных источников', 'Проверенных программ', 'Проверенных стипендий'],
    primaryTableTitle: 'Сравнение трёх путей поступления',
    primaryTableDescription: 'Оцените расходы, прозрачность источников, приватность и контроль над заявкой.',
    primaryTableHeadings: ['Критерий сравнения', 'Коммерческие агентства', 'Только ручной поиск по сайтам', 'Атлас учёбы в Китае (самостоятельно)'],
    secondaryTableTitle: '12 примеров прямых официальных порталов ведущих вузов',
    secondaryTableDescription: 'Прямые ссылки на приёмные порталы и официальные сайты университетов без посредников.',
    secondaryTableHeadings: ['Университет', 'Город', 'Прямой официальный портал', 'Дата проверки', 'Профиль в Атласе'],
    highlightsTitle: 'Почему абитуриенты выбирают прямую подачу',
    highlights: [
      {
        title: 'Комиссия агентств влияет на подборку вузов',
        body: 'Агентства с «бесплатным сопровождением» часто зарабатывают процент от контрактных программ партнёрских вузов, уводя от сильных грантовых вариантов.',
      },
      {
        title: 'Полный контроль над аккаунтом и письмами из вуза',
        body: 'При прямой подаче приглашения на интервью, формы JW201/JW202 и ответы по стипендии приходят напрямую на вашу почту.',
      },
      {
        title: 'Бесплатный каталог и опциональные разовые инструменты',
        body: 'Весь каталог открыт за $0 навсегда; опциональный AI-разбор работает на базе локального OCR в браузере с разовой оплатой и возвратом 14 дней.',
      },
    ],
    faqs: [
      {
        question: 'Можно ли поступить в китайский вуз полностью самостоятельно без агентства?',
        answer: 'Да. Практически каждый вуз Китая имеет собственный портал для иностранных абитуриентов и принимает прямые заявки.',
      },
      {
        question: 'Почему некоторые агентства обещают бесплатное поступление?',
        answer: 'Часть агентств получает вознаграждение от конкретных вузов за платных студентов и поэтому ограничивает выбор.',
      },
      {
        question: 'Сколько стоит Атлас по сравнению с агентством?',
        answer: 'Каталог вузов, программ, стипендий и городов бесплатен всегда ($0). Дополнительные пакеты AI-оценки оплачиваются разово без подписок с гарантией возврата 14 дней.',
      },
      {
        question: 'Влияет ли прямая подача на получение стипендии CSC?',
        answer: 'Нет, прямые заявки участвуют в конкурсах CSC Type B, провинциальных и вузовских грантов на общих основаниях.',
      },
      {
        question: 'Как проверяются ссылки на порталы вузов?',
        answer: 'Каждая запись сверяется с официальными доменами университетов (`.edu.cn`, `.edu.hk`, `.edu.mo`) и снабжается датой проверки.',
      },
    ],
    bottomCta: {
      title: 'Поступайте напрямую по проверенным ссылкам',
      body: 'Подберите программы по резюме в браузере и переходите сразу на официальные порталы приёмных комиссий.',
      ctaLabel: 'Попробовать подбор бесплатно',
    },
  },
  de: {
    slug: 'direct-application-vs-agencies',
    metaTitle: 'Direkte Hochschulbewerbung in China vs. Agenturen (0 % Provision)',
    metaDescription: 'Vergleichen Sie die direkte Bewerbung über offizielle chinesische Universitätsportale mit kommerziellen Agenturen und dem kostenlosen Atlas-Verzeichnis.',
    eyebrow: '0 % Provision · Offizielle Portale',
    title: 'Direktbewerbung an der Hochschule vs. Agenturen',
    description: 'Wer sich direkt über offizielle Hochschulportale in China bewirbt, spart Agenturgebühren und behält volle Kontrolle über Unterlagen, Stipendiennominierungen und Rückmeldungen. Vergleichen Sie Agenturen, Eigenrecherche und den offenen Atlas.',
    primaryCtaLabel: 'Kostenlosen CV-Match starten',
    secondaryCtaLabel: 'Transparente Preise ansehen',
    methodologyNotice: 'Unabhängigkeitshinweis: Study in China Atlas erhält 0 % Provision von Hochschulen oder Agenturen. Alle Preisangaben stammen direkt aus unserer Preisseite, alle Portale aus geprüften Hochschuldatensätzen.',
    statLabels: ['Hochschulen mit offiziellen Links', 'Geprüfte offizielle Quellen', 'Geprüfte Studiengänge', 'Geprüfte Stipendien'],
    primaryTableTitle: 'Direktvergleich: Agenturen vs. Eigenrecherche vs. Atlas',
    primaryTableDescription: 'Kosten, Transparenz, Datenschutz und Kontrolle im direkten Überblick.',
    primaryTableHeadings: ['Vergleichspunkt', 'Kommerzielle Agenturen', 'Nur eigene Websuche', 'Study in China Atlas (Selbstbewerbung)'],
    secondaryTableTitle: '12 führende direkte Hochschulportale im Überblick',
    secondaryTableDescription: 'Verifizierte offizielle Zulassungsportale für Ihre direkte Bewerbung ohne Vermittler.',
    secondaryTableHeadings: ['Hochschule', 'Stadt', 'Direktes offizielles Portal', 'Prüfdatum', 'Atlas-Profil'],
    highlightsTitle: 'Warum Direktbewerbung meist die bessere Wahl ist',
    highlights: [
      {
        title: 'Agenturberatung folgt oft Provisionsverträgen',
        body: 'Viele „kostenlose“ Agenturen werden über Partnerhochschulen vergütet und lenken Bewerber weg von provisionsfreien Spitzenuniversitäten.',
      },
      {
        title: 'Eigener Zugang zu Portal, Interviews und Visadokumenten',
        body: 'Bei direkter Bewerbung gehen Einladungen, JW201/JW202-Formulare und Stipendienbescheide unmittelbar an Sie.',
      },
      {
        title: 'Dauerhaft kostenloses Verzeichnis plus optionale Einmalpakete',
        body: 'Das komplette Verzeichnis bleibt $0 kostenlos; optionale KI-Analysen laufen mit lokalem Browser-OCR, Einmalzahlung und 14-Tage-Erstattung.',
      },
    ],
    faqs: [
      {
        question: 'Ist die Direktbewerbung ohne Agentur in China üblich?',
        answer: 'Ja. Chinesische Hochschulen betreiben eigene Online-Portale für internationale Studierende, die ausdrücklich für Direktbewerbungen gedacht sind.',
      },
      {
        question: 'Warum bieten manche Agenturen scheinbar kostenlose Bewerbungen an?',
        answer: 'Sie erhalten häufig Provisionen von ausgewählten Partnerhochschulen, was die Auswahl verzerren kann.',
      },
      {
        question: 'Was kostet Study in China Atlas im Vergleich zu Agenturen?',
        answer: 'Das Verzeichnis und der Basis-Match sind dauerhaft $0 kostenlos; optionale Vertiefungspakete sind einmalig zahlbar mit 14 Tagen Erstattungsrecht.',
      },
      {
        question: 'Schadet eine Direktbewerbung den Chancen auf ein CSC-Stipendium?',
        answer: 'Nein, CSC Type B sowie Provinz- und Hochschulstipendien werden direkt über die Hochschulportale vergeben.',
      },
      {
        question: 'Wie stellt Atlas die Echtheit der Portale sicher?',
        answer: 'Alle Links werden gegen offizielle `.edu.cn`-, `.edu.hk`- oder `.edu.mo`-Domains geprüft und mit Prüfdatum dokumentiert.',
      },
    ],
    bottomCta: {
      title: 'Direkt und ohne Umwege bewerben',
      body: 'Gleichen Sie Ihren Lebenslauf lokal im Browser ab und wechseln Sie direkt auf die geprüften Hochschulportale.',
      ctaLabel: 'Jetzt kostenlos testen',
    },
  },
  fr: {
    slug: 'direct-application-vs-agencies',
    metaTitle: 'Candidature directe en Chine vs agences commerciales (0 % commission)',
    metaDescription: 'Comparez la candidature directe sur les portails officiels des universités chinoises avec les agences commerciales et l’annuaire gratuit Study in China Atlas.',
    eyebrow: '0 % de commission · Portails officiels',
    title: 'Candidature directe à l’université vs agences commerciales',
    description: 'Postuler directement sur les portails d’admission des universités chinoises évite toute commission d’agence et vous laisse maître de votre dossier, des échanges avec le jury et des démarches de visa. Comparez les trois approches.',
    primaryCtaLabel: 'Démarrer le match CV gratuit',
    secondaryCtaLabel: 'Voir les tarifs transparents',
    methodologyNotice: 'Indépendance : Study in China Atlas ne perçoit aucune commission des universités ou agences. Les tarifs proviennent directement de notre page Tarifs et les liens sont vérifiés au catalogue.',
    statLabels: ['Universités avec liens officiels', 'Sources officielles vérifiées', 'Programmes vérifiés', 'Bourses vérifiées'],
    primaryTableTitle: 'Comparatif : Agences vs Recherche manuelle vs Atlas',
    primaryTableDescription: 'Coût, indépendance, confidentialité et contrôle de votre candidature.',
    primaryTableHeadings: ['Critère', 'Agences commerciales', 'Recherche manuelle seule', 'Study in China Atlas (Autonome)'],
    secondaryTableTitle: '12 portails officiels directs d’universités de premier plan',
    secondaryTableDescription: 'Accédez directement aux portails d’admission vérifiés sans intermédiaire.',
    secondaryTableHeadings: ['Université', 'Ville', 'Portail officiel direct', 'Date vérifiée', 'Fiche Atlas'],
    highlightsTitle: 'Pourquoi privilégier la candidature directe',
    highlights: [
      {
        title: 'Les agences suivent souvent leurs accords commerciaux',
        body: 'Les agences dites gratuites sont fréquemment rémunérées par des établissements partenaires, au détriment des universités publiques sans commission.',
      },
      {
        title: 'Maîtrise totale de votre compte et des courriels officiels',
        body: 'En candidatant directement, les convocations d’entretien, formulaires JW201/JW202 et décisions de bourse vous parviennent directement.',
      },
      {
        title: 'Annuaire gratuit à vie et outils optionnels transparents',
        body: 'Tout le catalogue reste à $0 ; les packs IA facultatifs reposent sur une lecture OCR locale, un paiement unique et un remboursement sous 14 jours.',
      },
    ],
    faqs: [
      {
        question: 'Est-il courant de candidater directement sans agence en Chine ?',
        answer: 'Oui. Chaque université chinoise dispose de son propre portail d’admission international prévu pour les candidatures directes.',
      },
      {
        question: 'Pourquoi certaines agences affichent-elles des frais nuls ?',
        answer: 'Elles sont souvent commissionnées par un groupe restreint d’écoles partenaires pour les étudiants autofinancés.',
      },
      {
        question: 'Quel est le coût d’Atlas par rapport à une agence ?',
        answer: 'Le répertoire complet est à $0 pour toujours ; les options avancées sont des achats uniques sans abonnement avec garantie 14 jours.',
      },
      {
        question: 'La candidature directe permet-elle d’obtenir une bourse CSC ?',
        answer: 'Oui, les bourses CSC Type B, provinciales et universitaires sont accessibles directement via les portails officiels.',
      },
      {
        question: 'Comment Atlas vérifie-t-il les portails universitaires ?',
        answer: 'Chaque lien est contrôlé sur les domaines institutionnels (`.edu.cn`, `.edu.hk`, `.edu.mo`) avec une date de vérification explicite.',
      },
    ],
    bottomCta: {
      title: 'Candidatez directement avec une liste claire',
      body: 'Analysez votre CV localement et accédez sans intermédiaire aux portails officiels des universités.',
      ctaLabel: 'Essayer le match CV gratuit',
    },
  },
  es: {
    slug: 'direct-application-vs-agencies',
    metaTitle: 'Solicitud directa en universidades de China vs. agencias (0 % comisión)',
    metaDescription: 'Compara postular directamente en los portales oficiales de universidades chinas frente a agencias comerciales y el directorio gratuito de Study in China Atlas.',
    eyebrow: '0 % comisión · Portales oficiales',
    title: 'Solicitud universitaria directa vs. agencias comerciales',
    description: 'Postular directamente en los portales oficiales de las universidades chinas evita comisiones de intermediación y te da control total sobre tus documentos, entrevistas y becas. Compara agencias, búsqueda manual y el directorio abierto de Atlas.',
    primaryCtaLabel: 'Iniciar ajuste gratuito de CV',
    secondaryCtaLabel: 'Ver precios transparentes',
    methodologyNotice: 'Independencia: Study in China Atlas no cobra comisiones a universidades ni agencias. Los precios proceden directamente de nuestra página de Precios y los portales están verificados en el catálogo.',
    statLabels: ['Universidades con enlace oficial', 'Fuentes oficiales revisadas', 'Programas revisados', 'Becas verificadas'],
    primaryTableTitle: 'Comparativa directa: Agencias vs. Búsqueda propia vs. Atlas',
    primaryTableDescription: 'Evalúa costes, independencia, privacidad y control del proceso.',
    primaryTableHeadings: ['Dimensión', 'Agencias comerciales', 'Solo búsqueda manual', 'Study in China Atlas (Autónomo)'],
    secondaryTableTitle: '12 portales oficiales directos de universidades destacadas',
    secondaryTableDescription: 'Accede directamente a los portales verificados de admisión internacional sin intermediarios.',
    secondaryTableHeadings: ['Universidad', 'Ciudad', 'Portal oficial directo', 'Fecha verificada', 'Perfil en Atlas'],
    highlightsTitle: 'Por qué elegir la vía directa frente a agencias',
    highlights: [
      {
        title: 'Muchas agencias priorizan acuerdos de comisión',
        body: 'Las agencias «gratuitas» suelen cobrar comisiones de universidades asociadas y orientan las listas lejos de programas públicos sin comisión.',
      },
      {
        title: 'Control directo de tu usuario, entrevistas y visado',
        body: 'Al solicitar por tu cuenta, las citas de entrevista, formularios JW201/JW202 y resoluciones de beca llegan directamente a tu correo.',
      },
      {
        title: 'Directorio gratis para siempre y herramientas opcionales claras',
        body: 'Todo el catálogo es de acceso gratuito ($0); los paquetes opcionales de IA usan OCR local en el navegador con pago único y reembolso en 14 días.',
      },
    ],
    faqs: [
      {
        question: '¿Es habitual postular directamente sin agencia a universidades chinas?',
        answer: 'Sí. Todas las universidades chinas cuentan con portales oficiales de admisión internacional pensados para solicitudes directas.',
      },
      {
        question: '¿Cómo ganan dinero las agencias que dicen no cobrar al estudiante?',
        answer: 'Habitualmente reciben comisiones de universidades privadas o asociadas cuando matriculan estudiantes de pago propio.',
      },
      {
        question: '¿Cuánto cuesta Study in China Atlas frente a una agencia?',
        answer: 'El directorio y el ajuste inicial son $0 gratis siempre; los paquetes opcionales son compras únicas sin suscripción con garantía de 14 días.',
      },
      {
        question: '¿Puedo optar a becas CSC postulando directamente?',
        answer: 'Sí, tanto CSC Tipo B como becas provinciales y universitarias se solicitan directamente desde los portales oficiales.',
      },
      {
        question: '¿Cómo verifica Atlas los portales universitarios?',
        answer: 'Cada enlace se contrasta con dominios institucionales oficiales (`.edu.cn`, `.edu.hk`, `.edu.mo`) y registra su fecha de verificación.',
      },
    ],
    bottomCta: {
      title: 'Postula directamente con información verificada',
      body: 'Analiza tu CV localmente en el navegador y salta sin intermediarios a los portales oficiales universitarios.',
      ctaLabel: 'Probar ajuste gratuito ahora',
    },
  },
}

const topStudyCitiesCopy: Record<LaunchLocale, CollectionPageCopy> = {
  en: {
    slug: 'top-study-cities',
    metaTitle: 'Top Study Cities in China: Living Costs, Dorm Reality & Universities',
    metaDescription: 'Compare monthly CNY living costs, campus dorm ratings, English classroom readiness, and university counts across China’s reality-checked student hubs and national directory cities.',
    eyebrow: 'City Budget & Campus Reality · Verified',
    title: 'Top Study Cities in China: Living Cost & Dorm Comparison',
    description: 'Compare China’s major student cities by verified monthly living cost ranges in CNY, dorm availability ratings, off-campus rental risk, English classroom readiness, and university counts. Reality-checked cities are joined with the full national catalog without fabricating cost figures for uncovered cities.',
    primaryCtaLabel: 'Match my budget & city preferences',
    secondaryCtaLabel: 'Open interactive city map',
    methodologyNotice: 'Non-fabrication policy: monthly living cost ranges, dorm scores, and watch-outs are shown only for the 10 cities with completed Student Reality Checks. Additional high-university cities show live university counts and mark living cost estimates as "See city guide / Not announced" until audited.',
    statLabels: ['Reality-checked cities', 'Full city guides indexed', 'Total cities in catalog', 'Universities mapped'],
    primaryTableTitle: '10 reality-checked student cities (Living cost, dorms & English readiness)',
    primaryTableDescription: 'Includes monthly CNY budgets, campus dorm reliability scores (1–5), English classroom scores (1–5), and key arrival watch-outs.',
    primaryTableHeadings: ['City & Universities', 'Monthly Living Cost (CNY)', 'Dorm Reality (1–5)', 'English Classroom (1–5)', 'Key Watch-Out & Updated', 'City Guide & Filter'],
    secondaryTableTitle: 'Top additional university hubs across China',
    secondaryTableDescription: 'Major university cities sorted by catalog institution count. Living-cost ranges are not estimated until their Reality Check audit completes.',
    secondaryTableHeadings: ['City', 'Region', 'Universities', 'Living Cost Estimate', 'Verified & Guide'],
    highlightsTitle: 'Choosing the right Chinese city for your degree budget',
    highlights: [
      {
        title: 'Tier-1 vs. regional university hubs can cut living costs by 40–55%',
        body: 'Beijing, Shanghai, and Hong Kong offer dense research ecosystems with higher off-campus rent, whereas Tianjin, Nanjing, Hangzhou, Xi’an, and Fuzhou combine top Double First-Class campuses with far lower monthly expenses.',
      },
      {
        title: 'Check teaching-campus location before signing any off-campus lease',
        body: 'In Beijing, Shanghai, Tianjin, and Xi’an, graduate engineering tracks frequently sit on suburban science campuses 45–60 minutes from downtown halls.',
      },
      {
        title: 'Understand indexable city guides vs. directory profiles',
        body: 'Some reality-checked cities (such as Hong Kong, Xiamen, and Fuzhou) remain fully accessible on Atlas city routes while awaiting full coordinate and overview indexing metadata.',
      },
    ],
    faqs: [
      {
        question: 'How much money per month does an international student need in China?',
        answer: 'Across our 10 reality-checked hubs, Mainland regional cities such as Xi’an and Tianjin typically range around 1,800–3,500 CNY/month, Beijing and Shanghai around 3,500–6,500 CNY/month, and Hong Kong higher due to private housing.',
      },
      {
        question: 'Is on-campus dormitory housing always guaranteed?',
        answer: 'No. While cities like Tianjin, Nanjing, and Xi’an have strong dorm supply, taught Master’s entrants in Hong Kong and self-funded autumn entrants in downtown Beijing or Shanghai often face tight single-room quotas.',
      },
      {
        question: 'Why do additional hub cities show "Not announced" for living costs?',
        answer: 'Atlas never guesses or copies regional cost averages. Only cities that have completed a dedicated Student Reality Check publish monthly CNY living cost ranges.',
      },
      {
        question: 'Can I still visit city pages for Hong Kong, Xiamen, and Fuzhou?',
        answer: 'Yes. All three remain routable city pages with live university links and completed Reality Checks while full map coordinates and editorial overviews are finalized for search indexing.',
      },
      {
        question: 'Does a CSC stipend cover monthly living expenses?',
        answer: 'Where a CSC stipend applies (commonly 2,500–3,500 CNY/month depending on degree level, paired with subsidized or covered dorms), it covers basic costs well in cities like Xi’an, Tianjin, and Nanjing, though Beijing, Shanghai, and Shenzhen require tighter budgeting.',
      },
    ],
    bottomCta: {
      title: 'Filter universities by city, budget, and program fit',
      body: 'Combine city living-cost expectations with degree language and scholarship criteria in the free CV matcher.',
      ctaLabel: 'Start city-aware CV match',
    },
  },
  zh: {
    slug: 'top-study-cities',
    metaTitle: '中国热门留学城市对比：每月生活费、宿舍实况与高校数量',
    metaDescription: '基于实地核查数据对比北京、上海、香港、天津、杭州、南京、西安、厦门、深圳与福州的月度人民币生活费、宿舍评分、英语课堂友好度及全国高校城市分布。',
    eyebrow: '城市生活成本与宿舍实况 · 实地核查',
    title: '中国热门留学城市：生活费、宿舍与高校分布对比',
    description: '按实地核查的月度人民币生活费区间、校内宿舍评分、校外租房风险、英语授课友好度与高校数量，横向对比中国主要留学城市。已核查城市与全国 65 座城市目录对齐展示，未完成核查的城市绝不编造开销区间。',
    primaryCtaLabel: '按预算与城市匹配院校',
    secondaryCtaLabel: '打开交互式城市地图',
    methodologyNotice: '零编造承诺：仅已完成「学生真实体验核查」的 10 座城市展示月度生活费、宿舍评分与避坑提醒；其余高高校数量城市展示实时院校数量，其生活费标注为「尚未公布」，可点击查看城市档案。',
    statLabels: ['已完成实况核查城市', '完整索引城市指南', '目录覆盖总城市数', '已映射中国高校'],
    primaryTableTitle: '10 座已核查留学城市对比（生活费、宿舍与英语环境）',
    primaryTableDescription: '包含月度人民币生活费区间、宿舍可靠度评分（1–5）、英语课堂友好度（1–5）及报到关键注意事项。',
    primaryTableHeadings: ['城市与高校数', '月度生活费 (CNY)', '宿舍实况 (1–5)', '英语环境 (1–5)', '核心提醒与更新时间', '城市指南与筛选'],
    secondaryTableTitle: '其他重点高校聚集城市（按院校数量排序）',
    secondaryTableDescription: '目录中高校数量居前的补充留学城市；在完成专项实况核查前不估算生活费区间。',
    secondaryTableHeadings: ['城市', '所在大区', '收录高校数', '生活费估算', '核验日期与入口'],
    highlightsTitle: '结合城市预算选择中国留学目的地',
    highlights: [
      {
        title: '新一线与区域高校重镇生活成本可比一线低 40%–55%',
        body: '北京、上海与香港科研和实习密度高但租房支出显著；天津、南京、杭州、西安与福州同样集聚大量双一流高校，而月度生活费低得多。',
      },
      {
        title: '签校外租房合同前务必核实实际授课校区',
        body: '北京、上海、天津、西安多所高校的研究生院或工科基地设在郊区新校区，跨校区通勤常需 45–60 分钟。',
      },
      {
        title: '区分完整索引指南与目录城市档案',
        body: '香港、厦门与福州均已具备完整实况核查并在站内城市页可访问，正补充完整坐标与概览以满足搜索引擎收录标准。',
      },
    ],
    faqs: [
      {
        question: '国际学生在中国留学每月大概需要多少生活费？',
        answer: '根据已核查的 10 座城市实况：西安、天津等区域重镇通常在 1,800–3,500 元/月，北京、上海约 3,500–6,500 元/月，香港因校外租房成本较高通常明显高于内地城市。',
      },
      {
        question: '所有中国大学都能保证提供校内宿舍吗？',
        answer: '并非如此。天津、南京、西安等城市校内宿舍保障率高；香港授课型硕士及北京、上海部分市区校区自费生常需自行校外合租。',
      },
      {
        question: '为什么附表里的广州、武汉、成都等城市生活费显示「尚未公布」？',
        answer: '本站坚持不套用统一均值猜测数据，仅对已完成独立实况核查的城市发布人民币生活费区间。',
      },
      {
        question: '香港、厦门和福州的城市详情页现在可以正常查看吗？',
        answer: '可以。三座城市的详情页均已可访问，并关联高校列表与 10 城实况核查卡片。',
      },
      {
        question: 'CSC 奖学金生活津贴够覆盖这些城市的日常开销吗？',
        answer: '配合校内免费或补贴宿舍，常见 CSC 生活费在西安、天津、南京通常较宽裕；但在北京、上海、深圳仍建议额外准备一定应急预算。',
      },
    ],
    bottomCta: {
      title: '结合城市预算、授课语言与专业方向精准选校',
      body: '在免费简历匹配工具中查看不同城市院校组合与奖学金匹配结果。',
      ctaLabel: '立即开始城市预算匹配',
    },
  },
  ru: {
    slug: 'top-study-cities',
    metaTitle: 'Лучшие студенческие города Китая: бюджет, общежития и вузы',
    metaDescription: 'Сравнение расходов в юанях, качества общежитий, англоязычной среды и числа вузов по городам Китая с полевой проверкой и полному каталогу.',
    eyebrow: 'Бюджет городов и кампусов · Проверено',
    title: 'Студенческие города Китая: расходы и общежития',
    description: 'Сравнивайте студенческие города Китая по проверенному ежемесячному бюджету в юанях, надёжности общежитий, риску аренды вне кампуса, англоязычной среде и числу университетов без выдуманных оценок.',
    primaryCtaLabel: 'Подобрать город и вуз по бюджету',
    secondaryCtaLabel: 'Открыть карту городов',
    methodologyNotice: 'Ежемесячные расходы и оценки общежитий публикуются только для 10 городов с завершённой проверкой Student Reality Check. Для остальных центров указано число вузов, а бюджет отмечен как «Не объявлено».',
    statLabels: ['Городов с Reality Check', 'Полных гидов в индексе', 'Всего городов в каталоге', 'Университетов на карте'],
    primaryTableTitle: '10 городов с проверенной стоимостью жизни и общежитиями',
    primaryTableDescription: 'Ежемесячный бюджет в CNY, оценка общежитий (1–5), уровень английской среды (1–5) и ключевые предупреждения.',
    primaryTableHeadings: ['Город и вузы', 'Бюджет в месяц (CNY)', 'Общежития (1–5)', 'Англ. среда (1–5)', 'Важный нюанс и дата', 'Гид и фильтр'],
    secondaryTableTitle: 'Крупные дополнительные университетские центры Китая',
    secondaryTableDescription: 'Ведущие города по числу вузов в каталоге. Расходы не оцениваются до проведения отдельного аудита.',
    secondaryTableHeadings: ['Город', 'Регион', 'Вузов', 'Оценка бюджета', 'Проверка и гид'],
    highlightsTitle: 'Как выбрать город по бюджету и условиям',
    highlights: [
      {
        title: 'Региональные центры на 40–55% дешевле мегаполисов',
        body: 'Тяньцзинь, Нанкин, Ханчжоу, Сиань и Фучжоу предлагают сильные вузы Double First-Class при заметно меньших расходах, чем Пекин, Шанхай или Гонконг.',
      },
      {
        title: 'Уточняйте кампус до аренды квартиры',
        body: 'В Пекине, Шанхае, Тяньцзине и Сиане многие инженерные программы находятся в пригородных кампусах в часе езды от центра.',
      },
      {
        title: 'Полные индексируемые гиды и профили каталога',
        body: 'Страницы Гонконга, Сямэня и Фучжоу доступны пользователям с Reality Check, пока завершается подготовка метаданных карты.',
      },
    ],
    faqs: [
      {
        question: 'Сколько денег в месяц нужно студенту в Китае?',
        answer: 'По данным 10 проверенных городов: в Сиане и Тяньцзине обычно 1 800–3 500 CNY, в Пекине и Шанхае — 3 500–6 500 CNY, а в Гонконге выше из-за аренды.',
      },
      {
        question: 'Гарантировано ли место в общежитии?',
        answer: 'Не всегда. В Тяньцзине, Нанкине и Сиане мест достаточно, тогда как в Гонконге магистрам и в центре Пекина/Шанхая самофинансируемым студентам часто приходится снимать жильё.',
      },
      {
        question: 'Почему для других городов указано «Не объявлено» по бюджету?',
        answer: 'Атлас не подставляет усреднённые цифры до завершения отдельной проверки реальной стоимости жизни в городе.',
      },
      {
        question: 'Доступны ли страницы Гонконга, Сямэня и Фучжоу?',
        answer: 'Да, все три города открываются по прямым ссылкам и содержат списки вузов и данные Reality Check.',
      },
      {
        question: 'Хватает ли стипендии CSC на жизнь?',
        answer: 'При наличии бесплатного общежития выплат CSC обычно хватает в Сиане, Тяньцзине и Нанкине, а в Пекине, Шанхае и Шэньчжэне нужен дополнительный резерв.',
      },
    ],
    bottomCta: {
      title: 'Подберите города и вузы под свой бюджет',
      body: 'Сравните программы по языку обучения, стоимости жизни и стипендиям в бесплатном подборе по резюме.',
      ctaLabel: 'Начать подбор с учётом города',
    },
  },
  de: {
    slug: 'top-study-cities',
    metaTitle: 'Top-Studienstädte in China: Lebenshaltungskosten & Wohnheime',
    metaDescription: 'Vergleich monatlicher Lebenshaltungskosten in CNY, Wohnheim-Bewertungen, Englisch-Score und Hochschulanzahl in geprüften und weiteren chinesischen Universitätsstädten.',
    eyebrow: 'Stadtbudget & Campus-Realität · Geprüft',
    title: 'Top-Studienstädte in China: Kosten & Wohnheime im Vergleich',
    description: 'Vergleichen Sie chinesische Studienstädte nach geprüften monatlichen CNY-Budgets, Wohnheimverfügbarkeit, privatem Mietrisiko, englischsprachiger Lernumgebung und Hochschulanzahl. Zusätzliche Städte zeigen reale Hochschulzahlen ohne erfundene Kosten.',
    primaryCtaLabel: 'Studienort & Budget im Match prüfen',
    secondaryCtaLabel: 'Interaktive Stadtkarte öffnen',
    methodologyNotice: 'Keine Schätzwerte: Monatsbudgets, Wohnheimnoten und Hinweise werden nur für die 10 Städte mit abgeschlossenem Student Reality Check angezeigt. Weitere Hochschulzentren weisen „Nicht bekannt gegeben“ aus.',
    statLabels: ['Städte mit Reality Check', 'Vollständige Stadtguides', 'Städte im Gesamtkatalog', 'Erfasste Hochschulen'],
    primaryTableTitle: '10 geprüfte Studienstädte (Lebenshaltung, Wohnheime & Englisch)',
    primaryTableDescription: 'Monatliche Kostenrahmen in CNY, Wohnheim-Ratings (1–5), Englisch-Score (1–5) und wichtige Praxishinweise.',
    primaryTableHeadings: ['Stadt & Hochschulen', 'Monatliche Kosten (CNY)', 'Wohnheim (1–5)', 'Englisch-Score (1–5)', 'Wichtiger Hinweis & Stand', 'Stadtguide & Filter'],
    secondaryTableTitle: 'Weitere große Hochschulstädte in China',
    secondaryTableDescription: 'Nach Hochschulanzahl sortierte Städte; Budgets bleiben bis zur eigenen Prüfung unangekündigt.',
    secondaryTableHeadings: ['Stadt', 'Region', 'Hochschulen', 'Kostenschätzung', 'Stand & Guide'],
    highlightsTitle: 'Die passende chinesische Universitätsstadt wählen',
    highlights: [
      {
        title: 'Regionale Zentren senken das Monatsbudget oft um 40–55 %',
        body: 'Tianjin, Nanjing, Hangzhou, Xi’an und Fuzhou bieten Spitzenuniversitäten bei deutlich niedrigeren Mieten als Peking, Shanghai oder Hongkong.',
      },
      {
        title: 'Lehrstandort vor jeder Wohnungsmiete prüfen',
        body: 'In Peking, Shanghai, Tianjin und Xi’an liegen viele Master- und Ingenieurfakultäten an Vorort-Campi.',
      },
      {
        title: 'Indexierte Stadtguides vs. Verzeichnisprofile',
        body: 'Hongkong, Xiamen und Fuzhou sind samt Reality Check regulär aufrufbar, während vollständige Karten-Metadaten ergänzt werden.',
      },
    ],
    faqs: [
      {
        question: 'Wie hoch sind die monatlichen Lebenshaltungskosten in China?',
        answer: 'In regionalen Zentren wie Xi’an oder Tianjin meist 1.800–3.500 CNY, in Peking und Shanghai 3.500–6.500 CNY und in Hongkong durch höhere Mieten darüber.',
      },
      {
        question: 'Ist ein Wohnheimplatz auf dem Campus immer garantiert?',
        answer: 'Nein. Städte wie Tianjin oder Nanjing bieten gute Kapazitäten, während Taught-Master in Hongkong oder Selbstzahler in Peking/Shanghai oft privat mieten müssen.',
      },
      {
        question: 'Warum zeigen weitere Städte „Nicht bekannt gegeben“ bei den Kosten?',
        answer: 'Atlas übernimmt keine pauschalen Schätzungen, sondern veröffentlicht Budgets erst nach abgeschlossenem Reality Check.',
      },
      {
        question: 'Sind die Stadtseiten für Hongkong, Xiamen und Fuzhou abrufbar?',
        answer: 'Ja, alle drei Seiten sind direkt erreichbar und zeigen Hochschulen sowie den Reality Check.',
      },
      {
        question: 'Reicht ein CSC-Stipendium für den Alltag aus?',
        answer: 'Bei gestelltem Wohnheim decken die üblichen Stipendien den Bedarf in Xi’an, Tianjin oder Nanjing gut ab; in Peking oder Shanghai ist ein Puffer ratsam.',
      },
    ],
    bottomCta: {
      title: 'Städte, Budgets und Studiengänge kombinieren',
      body: 'Nutzen Sie den kostenlosen CV-Matcher, um passende Hochschulstädte und Finanzierungswege zu vergleichen.',
      ctaLabel: 'Stadtbewussten Match starten',
    },
  },
  fr: {
    slug: 'top-study-cities',
    metaTitle: 'Principales villes étudiantes en Chine : coût de la vie et dortoirs',
    metaDescription: 'Comparez le budget mensuel en CNY, la qualité des dortoirs, le score anglophone et le nombre d’universités dans les villes étudiantes chinoises vérifiées.',
    eyebrow: 'Budget urbain et campus · Vérifié',
    title: 'Principales villes étudiantes en Chine : coûts et dortoirs',
    description: 'Comparez les grandes villes universitaires de Chine selon le coût de la vie mensuel vérifié en CNY, la disponibilité des résidences, le risque locatif hors campus, le niveau d’anglais et le nombre d’universités, sans aucune estimation inventée.',
    primaryCtaLabel: 'Adapter mon budget et ma ville',
    secondaryCtaLabel: 'Ouvrir la carte interactive',
    methodologyNotice: 'Zéro estimation fictive : les fourchettes de budget et notes de dortoir ne sont publiées que pour les 10 villes ayant fait l’objet d’un audit Student Reality Check. Les autres pôles affichent « Non annoncé » pour le budget.',
    statLabels: ['Villes avec Reality Check', 'Guides complets indexés', 'Villes au catalogue', 'Universités cartographiées'],
    primaryTableTitle: '10 villes étudiantes vérifiées (coût de la vie, dortoirs et anglais)',
    primaryTableDescription: 'Budgets mensuels en CNY, note de dortoir (1–5), environnement anglophone (1–5) et points de vigilance.',
    primaryTableHeadings: ['Ville et universités', 'Coût mensuel (CNY)', 'Dortoir (1–5)', 'Anglais (1–5)', 'Point clé et mise à jour', 'Guide et filtre'],
    secondaryTableTitle: 'Autres grands pôles universitaires chinois',
    secondaryTableDescription: 'Villes classées par nombre d’universités ; aucun budget n’est estimé avant audit dédié.',
    secondaryTableHeadings: ['Ville', 'Région', 'Universités', 'Estimation du coût', 'Vérification et guide'],
    highlightsTitle: 'Choisir sa ville selon son budget d’études',
    highlights: [
      {
        title: 'Les pôles régionaux réduisent souvent les dépenses de 40 à 55 %',
        body: 'Tianjin, Nankin, Hangzhou, Xi’an et Fuzhou réunissent de grandes universités à un coût bien inférieur à Pékin, Shanghai ou Hong Kong.',
      },
      {
        title: 'Vérifier le campus réel avant de louer un appartement',
        body: 'À Pékin, Shanghai, Tianjin et Xi’an, de nombreuses facultés d’ingénierie se situent sur des campus périphériques.',
      },
      {
        title: 'Guides complets et fiches annuaire accessibles',
        body: 'Hong Kong, Xiamen et Fuzhou restent accessibles avec leur Reality Check complet pendant la finalisation de leur indexation.',
      },
    ],
    faqs: [
      {
        question: 'Quel budget mensuel prévoir pour étudier en Chine ?',
        answer: 'Dans les 10 villes auditées, comptez généralement 1 800–3 500 CNY à Xi’an ou Tianjin, 3 500–6 500 CNY à Pékin ou Shanghai, et davantage à Hong Kong.',
      },
      {
        question: 'Une place en dortoir universitaire est-elle toujours garantie ?',
        answer: 'Non. Tianjin, Nankin et Xi’an offrent une bonne capacité, tandis que les masters taught à Hong Kong ou les autofinancés à Pékin/Shanghai louent souvent hors campus.',
      },
      {
        question: 'Pourquoi d’autres villes indiquent-elles « Non annoncé » pour le budget ?',
        answer: 'Atlas refuse d’extrapoler des moyennes et attend un audit Reality Check complet pour publier des chiffres.',
      },
      {
        question: 'Les pages de Hong Kong, Xiamen et Fuzhou sont-elles consultables ?',
        answer: 'Oui, toutes trois sont accessibles directement avec la liste des universités et le Reality Check.',
      },
      {
        question: 'L’allocation CSC couvre-t-elle la vie courante ?',
        answer: 'Avec un dortoir inclus, elle suffit bien à Xi’an, Tianjin ou Nankin ; à Pékin, Shanghai ou Shenzhen, une réserve personnelle est recommandée.',
      },
    ],
    bottomCta: {
      title: 'Croisez budget urbain, langue et bourses',
      body: 'Utilisez l’outil de match CV pour sélectionner les villes et universités adaptées à vos moyens.',
      ctaLabel: 'Lancer le match par ville',
    },
  },
  es: {
    slug: 'top-study-cities',
    metaTitle: 'Principales ciudades para estudiar en China: costo de vida y residencias',
    metaDescription: 'Compara el presupuesto mensual en CNY, residencias universitarias, entorno en inglés y número de universidades en ciudades estudiantiles de China verificadas.',
    eyebrow: 'Costo urbano y campus · Verificado',
    title: 'Principales ciudades universitarias de China: costos y residencias',
    description: 'Compara ciudades universitarias chinas según presupuesto mensual verificado en CNY, disponibilidad de residencias, riesgo de alquiler externo, preparación en inglés y número de universidades, sin inventar cifras de costo para ciudades sin auditar.',
    primaryCtaLabel: 'Ajustar mi presupuesto y ciudad',
    secondaryCtaLabel: 'Abrir mapa interactivo',
    methodologyNotice: 'Cero cifras inventadas: solo las 10 ciudades con auditoría Student Reality Check publicada muestran presupuesto mensual y puntuaciones. El resto muestra universidades reales y marca el costo como «No anunciado».',
    statLabels: ['Ciudades con Reality Check', 'Guías completas indexadas', 'Ciudades en catálogo', 'Universidades mapeadas'],
    primaryTableTitle: '10 ciudades estudiantiles verificadas (costo, residencias e inglés)',
    primaryTableDescription: 'Presupuesto mensual en CNY, puntuación de residencia (1–5), entorno en inglés (1–5) y advertencias clave.',
    primaryTableHeadings: ['Ciudad y universidades', 'Costo mensual (CNY)', 'Residencia (1–5)', 'Inglés (1–5)', 'Aviso clave y fecha', 'Guía y filtro'],
    secondaryTableTitle: 'Otros grandes polos universitarios de China',
    secondaryTableDescription: 'Ciudades ordenadas por número de universidades en catálogo; el presupuesto no se estima hasta completar su auditoría.',
    secondaryTableHeadings: ['Ciudad', 'Región', 'Universidades', 'Costo estimado', 'Verificación y guía'],
    highlightsTitle: 'Cómo elegir ciudad según tu presupuesto universitario',
    highlights: [
      {
        title: 'Los polos regionales reducen el gasto mensual un 40–55 %',
        body: 'Tianjin, Nanjing, Hangzhou, Xi’an y Fuzhou reúnen grandes universidades con alquileres mucho más bajos que Pekín, Shanghái o Hong Kong.',
      },
      {
        title: 'Confirma tu campus antes de alquilar fuera',
        body: 'En Pekín, Shanghái, Tianjin y Xi’an muchas facultades de ingeniería operan en campus periféricos.',
      },
      {
        title: 'Guías completas y perfiles de directorio',
        body: 'Hong Kong, Xiamen y Fuzhou son plenamente accesibles con su Reality Check mientras se completan coordenadas para buscadores.',
      },
    ],
    faqs: [
      {
        question: '¿Cuánto dinero mensual necesita un estudiante internacional en China?',
        answer: 'En las 10 ciudades auditadas, polos como Xi’an o Tianjin rondan 1.800–3.500 CNY/mes, Pekín y Shanghái 3.500–6.500 CNY/mes, y Hong Kong resulta más caro por la vivienda privada.',
      },
      {
        question: '¿Siempre está garantizada la residencia dentro del campus?',
        answer: 'No. Tianjin, Nanjing y Xi’an tienen buena oferta, pero en másteres de pago propio en Pekín, Shanghái o Hong Kong suele requerirse alquiler externo.',
      },
      {
        question: '¿Por qué otras ciudades muestran «No anunciado» en costo de vida?',
        answer: 'Atlas no inventa promedios regionales y solo publica rangos tras completar un Student Reality Check.',
      },
      {
        question: '¿Se pueden consultar las páginas de Hong Kong, Xiamen y Fuzhou?',
        answer: 'Sí, las tres siguen disponibles con sus universidades y datos Reality Check.',
      },
      {
        question: '¿Alcanza el estipendio CSC para vivir?',
        answer: 'Con residencia cubierta suele bastar cómodamente en Xi’an, Tianjin o Nanjing; en Pekín, Shanghái y Shenzhen conviene contar con margen adicional.',
      },
    ],
    bottomCta: {
      title: 'Combina presupuesto urbano, idioma y becas',
      body: 'Usa el ajuste gratuito de CV para filtrar universidades acordes con la ciudad que puedes costear.',
      ctaLabel: 'Iniciar ajuste por ciudad',
    },
  },
}

const pageCopies: Record<CollectionSlug, Record<LaunchLocale, CollectionPageCopy>> = {
  'english-taught-masters': englishTaughtMastersCopy,
  'csc-scholarship-universities': cscScholarshipCopy,
  'direct-application-vs-agencies': directVsAgenciesCopy,
  'top-study-cities': topStudyCitiesCopy,
  ...extraPageCopiesByLocale,
}

export function getCollectionPageCopy(
  slug: CollectionSlug,
  locale: LaunchLocale,
): CollectionPageCopy {
  return pageCopies[slug][locale]
}

export function getDirectComparisonRows(
  locale: LaunchLocale,
  pricing: {
    freePrice: string
    tier1Price: string
    tier2Price: string
  },
): DirectComparisonRow[] {
  const rows: Record<LaunchLocale, DirectComparisonRow[]> = {
    en: [
      {
        dimension: 'University commission & sponsorship',
        agency: 'Often 10–30% tuition commission from partner schools',
        direct: '0% commission; institution receives application directly',
        atlas: '0% commission; independent directory with no sponsored rankings',
      },
      {
        dimension: 'Directory & portal access cost',
        agency: 'Service fees or bundled deposits; partner-only lists',
        direct: `${pricing.freePrice} (requires manual search across dozens of university sites)`,
        atlas: `${pricing.freePrice} free forever for all universities, programs, scholarships & official links`,
      },
      {
        dimension: 'CV matching & application toolkit',
        agency: 'Manual agent shortlist; limited transparency into fit criteria',
        direct: 'DIY spreadsheets without unified eligibility comparison',
        atlas: `${pricing.freePrice} starter browser-OCR CV match; optional ${pricing.tier1Price} single-school / ${pricing.tier2Price} 180-day pass (14-day refund)`,
      },
      {
        dimension: 'Source traceability & freshness',
        agency: 'Screenshots or verbal quotes; rarely distinguishes historical cycles',
        direct: 'Authoritative, though spread across Chinese & English pages',
        atlas: 'Direct official portal links, verified dates, and strict "Not announced" marking',
      },
      {
        dimension: 'Applicant account & document control',
        agency: 'Agents often register portals with their own email',
        direct: 'Full ownership of portal login, interviews, and JW201/JW202 updates',
        atlas: 'Full self-application ownership; raw CV files stay in your browser',
      },
    ],
    zh: [
      {
        dimension: '院校返佣与商业立场',
        agency: '常见抽取合作院校 10%–30% 学费返佣，存在选校倾向',
        direct: '零返佣，材料直接提交给学校官方招办',
        atlas: '零返佣、零广告、不售卖竞价排名的独立公开目录',
      },
      {
        dimension: '院校与项目目录查询费用',
        agency: '收取数千至数万元服务费，或仅开放合作院校清单',
        direct: `${pricing.freePrice}（需自行在数十所大学网站间逐个检索）`,
        atlas: `${pricing.freePrice} 永久免费开放全部高校、项目、奖学金与官网直链`,
      },
      {
        dimension: '简历匹配与申请辅助工具',
        agency: '人工口头推荐，筛选标准不透明',
        direct: '需自行手工整理表格对比资格条件',
        atlas: `${pricing.freePrice} 含本地浏览器 OCR 基础匹配；可选 ${pricing.tier1Price} 单校包 / ${pricing.tier2Price} 180 天通行证（14 天退款保障）`,
      },
      {
        dimension: '来源溯源与信息时效性',
        agency: '常使用往年数据或混入附加费报价',
        direct: '最权威，但信息分散在中英文多个子页面中',
        atlas: '每条事实保留官方来源链接、核验日期，未公布项严守「尚未公布」',
      },
      {
        dimension: '网申账号与隐私控制权',
        agency: '部分中介代管注册邮箱，申请进度不透明',
        direct: '个人完全掌控网申账号、面试通知与 JW202 进度',
        atlas: '100% 自主直申掌控权，原始简历文件不离开本机浏览器',
      },
    ],
    ru: [
      {
        dimension: 'Комиссии от вузов и независимость',
        agency: 'Часто 10–30% комиссии от вузов-партнёров',
        direct: '0% комиссии; заявка идёт напрямую в приёмную комиссию',
        atlas: '0% комиссии; независимый каталог без платного продвижения',
      },
      {
        dimension: 'Доступ к базе вузов и программ',
        agency: 'Пакеты услуг или ограниченные списки партнёров',
        direct: `${pricing.freePrice} (требуется ручной поиск по десяткам сайтов)`,
        atlas: `${pricing.freePrice} навсегда для всех вузов, программ, стипендий и официальных ссылок`,
      },
      {
        dimension: 'Подбор по резюме и инструменты',
        agency: 'Субъективный подбор менеджером без прозрачной логики',
        direct: 'Собственные таблицы и ручная проверка требований',
        atlas: `${pricing.freePrice} стартовый AI-подбор с OCR в браузере; опционально ${pricing.tier1Price} / ${pricing.tier2Price} (возврат 14 дней)`,
      },
      {
        dimension: 'Проверяемость источников и актуальность',
        agency: 'Устные оценки или устаревшие цены прошлых лет',
        direct: 'Первоисточник, но данные разбросаны по разным страницам',
        atlas: 'Прямые ссылки на сайты вузов, даты проверки и честная пометка «Не объявлено»',
      },
      {
        dimension: 'Контроль над аккаунтом и файлами',
        agency: 'Агенты нередко регистрируют порталы на свою почту',
        direct: 'Полный контроль над личным кабинетом и письмами из вуза',
        atlas: 'Полная самостоятельность подачи; исходный файл CV остаётся в браузере',
      },
    ],
    de: [
      {
        dimension: 'Hochschulprovision & Neutralität',
        agency: 'Häufig 10–30 % Studiengebühren-Provision von Partnerhochschulen',
        direct: '0 % Provision; direkte Einreichung bei der Universität',
        atlas: '0 % Provision; unabhängiges Verzeichnis ohne bezahlte Platzierungen',
      },
      {
        dimension: 'Kosten für Verzeichnis & Links',
        agency: 'Servicegebühren oder vorselektierte Partnerlisten',
        direct: `${pricing.freePrice} (erfordert manuelle Suche auf vielen Einzelseiten)`,
        atlas: `${pricing.freePrice} dauerhaft kostenlos für alle Hochschulen, Studiengänge & Stipendien`,
      },
      {
        dimension: 'CV-Abgleich & Bewerbungshilfe',
        agency: 'Intransparente Vorauswahl durch Berater',
        direct: 'Eigene Tabellenpflege ohne einheitlichen Vergleich',
        atlas: `${pricing.freePrice} Basis-Match per Browser-OCR; optional ${pricing.tier1Price} / ${pricing.tier2Price} (14 Tage Erstattung)`,
      },
      {
        dimension: 'Quellentreue & Aktualität',
        agency: 'Oft veraltete Gebührenangaben ohne Zyklus-Trennung',
        direct: 'Verbindlich, aber verstreut über chinesische/englische Unterseiten',
        atlas: 'Direkte Hochschullinks, Prüfdatum und klares „Nicht bekannt gegeben“',
      },
      {
        dimension: 'Kontrolle über Konto & Dokumente',
        agency: 'Konten werden teils über Agentur-E-Mails geführt',
        direct: 'Volle Hoheit über Portal-Zugang, Interviews und Visadokumente',
        atlas: 'Volle Selbstbewerbung; Original-CV verbleibt im lokalen Browser',
      },
    ],
    fr: [
      {
        dimension: 'Commission et indépendance',
        agency: 'Souvent 10–30 % de commission sur les universités partenaires',
        direct: '0 % de commission ; dépôt direct auprès de l’université',
        atlas: '0 % de commission ; annuaire indépendant sans classement sponsorisé',
      },
      {
        dimension: 'Coût d’accès au répertoire',
        agency: 'Frais de dossier ou listes limitées aux partenaires',
        direct: `${pricing.freePrice} (recherche manuelle sur des dizaines de sites)`,
        atlas: `${pricing.freePrice} gratuit à vie pour toutes les universités, bourses et liens officiels`,
      },
      {
        dimension: 'Analyse du CV et outils',
        agency: 'Sélection opaque réalisée par un intermédiaire',
        direct: 'Suivi manuel sans comparateur unifié',
        atlas: `${pricing.freePrice} match initial avec OCR local ; options ${pricing.tier1Price} / ${pricing.tier2Price} (remboursement 14 j)`,
      },
      {
        dimension: 'Traçabilité et fraîcheur',
        agency: 'Tarifs parfois datés sans distinction de session',
        direct: 'Source officielle, mais dispersée entre pages anglaises et chinoises',
        atlas: 'Liens officiels directs, date vérifiée et mention stricte « Non annoncé »',
      },
      {
        dimension: 'Contrôle du compte et des pièces',
        agency: 'Portails parfois créés avec l’adresse de l’agence',
        direct: 'Contrôle total des identifiants, entretiens et formulaires visa',
        atlas: 'Autonomie complète ; votre fichier CV reste dans votre navigateur',
      },
    ],
    es: [
      {
        dimension: 'Comisiones e independencia',
        agency: 'A menudo 10–30 % de comisión de universidades asociadas',
        direct: '0 % de comisión; envío directo a la universidad',
        atlas: '0 % de comisión; directorio independiente sin puestos patrocinados',
      },
      {
        dimension: 'Costo del directorio y portales',
        agency: 'Tarifas de gestión o listas limitadas a socios',
        direct: `${pricing.freePrice} (búsqueda manual en decenas de webs)`,
        atlas: `${pricing.freePrice} gratis siempre para todas las universidades, becas y enlaces oficiales`,
      },
      {
        dimension: 'Ajuste de CV y herramientas',
        agency: 'Selección poco transparente por parte de agentes',
        direct: 'Hojas manuales sin comparativa homogénea',
        atlas: `${pricing.freePrice} ajuste inicial con OCR local; opcional ${pricing.tier1Price} / ${pricing.tier2Price} (reembolso 14 días)`,
      },
      {
        dimension: 'Trazabilidad y vigencia',
        agency: 'A veces mezcla tarifas antiguas o cargos propios',
        direct: 'Fuente oficial, aunque dispersa en múltiples subpáginas',
        atlas: 'Enlaces oficiales directos, fecha verificada y «No anunciado» estricto',
      },
      {
        dimension: 'Control de cuenta y documentos',
        agency: 'Muchas agencias gestionan el portal con su propio correo',
        direct: 'Control total de usuario, entrevistas y visado JW201/JW202',
        atlas: 'Autonomía total; tu CV original permanece en tu navegador',
      },
    ],
  }
  return rows[locale]
}
