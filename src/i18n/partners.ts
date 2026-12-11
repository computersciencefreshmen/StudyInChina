import type { LaunchLocale } from './config'

export type PartnerTier = {
  badge: string
  title: string
  price: string
  period: string
  features: string[]
}

export type PartnerSegment = {
  eyebrow: string
  title: string
  body: string
}

export type B2bMatrixRow = {
  packageTitle: string
  price: string
  scope: string
}

export type B2bPackagesMatrixCopy = {
  eyebrow: string
  title: string
  description: string
  agencyCardTitle: string
  agencyCardBadge: string
  agencyRows: B2bMatrixRow[]
  agencyFootnote: string
  slaCardTitle: string
  slaCardBadge: string
  slaRows: B2bMatrixRow[]
  slaFootnote: string
  ctaInquiry: string
  ctaSampleCsv: string
}

export type PartnersPageCopy = {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  description: string
  heroCta: string
  heroSecondaryCta: string
  segmentsTitle: string
  segmentsDescription: string
  segments: PartnerSegment[]
  tiersTitle: string
  tiersDescription: string
  tiers: PartnerTier[]
  b2bMatrix: B2bPackagesMatrixCopy
  charterTitle: string
  charterItems: string[]
  formTitle: string
  formDescription: string
  faqTitle: string
  faqs: Array<{ question: string; answer: string }>
}

const enCopy: PartnersPageCopy = {
  metaTitle: 'For Universities, Education Bureaus, Counselors & Institutional Partners',
  metaDescription: 'Partner with Study in China Atlas: verified Chinese university profiles, compliant European & Southeast Asian outreach pilots, free overseas high-school counselor toolkits, and SLA-backed admissions data.',
  eyebrow: 'Institutional & Partner Hub · 100% Editorial Independence',
  title: 'Reach high-intent international & European applicants transparently',
  description: 'Chinese universities, provincial education associations, overseas high-school counselors, licensed recruitment teams, and researchers use Study in China Atlas to connect verified official admissions data with self-motivated students—with zero ranking bias.',
  heroCta: 'Request partner briefing',
  heroSecondaryCta: 'Review editorial neutrality charter',
  segmentsTitle: 'Four transparent collaboration tracks',
  segmentsDescription: 'Designed around strict Chinese university procurement compliance, MOE neutrality rules, and global search/AI visibility.',
  segments: [
    {
      eyebrow: 'To U · Chinese Universities (高校国际教育学院)',
      title: 'Verified Partner & European / Global Visibility Pilots',
      body: 'Fixed-price annual institutional publicity & structured AI-search visibility pilots positioned below public tender thresholds—no illegal per-head brokerage, 100% admissions authority stays at the university.',
    },
    {
      eyebrow: 'To G / Associations · Provincial & Regional Bureaus',
      title: 'Study-in-Province Showcase & Demand Intelligence',
      body: 'Co-host multilingual European or "Belt & Road" digital open days, regional Study-in-[Province] comparisons, and anonymized international applicant search/intent insights.',
    },
    {
      eyebrow: 'Overseas To B · High-School Counselors & Global IROs',
      title: 'Free Verified China Fact Sheets for Counselors',
      body: 'Equip high-school counselors and university international offices in Europe, ASEAN, and South Asia with 0% ad, official-source reference sheets and free browser-safe student fit checks.',
    },
    {
      eyebrow: 'Data & Recruitment · Agencies & API Buyers',
      title: 'Consent-Recorded Leads & SLA Catalog Data',
      body: 'Access SLA-backed university/program/scholarship JSON feeds with verified source URLs and timestamps, or opt-in self-funded student inquiries explicitly consented by applicants.',
    },
  ],
  tiersTitle: 'Chinese University Verified Partner Pilot Packages (Fixed Annual Fee)',
  tiersDescription: 'Compliant publicity & digital recruitment infrastructure billed as transparent annual information services—zero ranking manipulation.',
  tiers: [
    {
      badge: 'Pilot Tier 1 · Compliance-Fast',
      title: 'Verified Institution Profile',
      price: '¥29,800',
      period: 'per year · Standard publicity service invoice',
      features: [
        'Official "Verified Institution Data" badge after direct admissions-office confirmation',
        'Multi-language fact-checked profile across English, Chinese, Russian, German, French & Spanish',
        'Structured Schema.org & AI answer-engine indexing optimization for Google, Bing & ChatGPT Search',
        'Zero ranking boosts, zero fabricated claims, direct `.edu.cn` application links',
      ],
    },
    {
      badge: 'Pilot Tier 2 · Most Popular',
      title: 'Growth & Consent-Based Leads',
      price: '¥49,800',
      period: 'per year · All Tier 1 deliverables plus:',
      features: [
        'Verified bilingual program detail pages (degree, HSK/CSCA, confirmed RMB tuition & live deadline countdown)',
        'Opt-in, explicit-consent prospective applicant inquiry routing directly to your admissions inbox',
        'One live online information session featured on matching program and country guides',
        'Quarterly traffic, student origin region & major demand insights report',
      ],
    },
    {
      badge: 'Pilot Tier 3 · Regional Expansion',
      title: 'Flagship Europe & SEA Campaign',
      price: '¥79,800',
      period: 'per year · All Tier 2 deliverables plus:',
      features: [
        'Dedicated English-taught & CSC Type B spotlight pages targeting European or ASEAN high-intent tracks',
        'Custom multilingual study-track landing brief distributed to partner overseas counselors',
        'Priority semi-annual data audit synchronization ahead of Winter CSC & Spring intakes',
        'Sub-threshold fixed-fee structure compatible with institutional department procurement',
      ],
    },
  ],
  b2bMatrix: {
    eyebrow: 'Agency Lead Packages & Data SLA Licensing',
    title: 'Source-country agency leads & auditable admissions data feeds',
    description:
      'Transparent pricing for licensed recruitment agencies (country-exclusive opt-in leads) and EdTech/counselor buyers needing field-level SLA provenance (source_url, verified_at, changelog).',
    agencyCardTitle: 'Source-Country Agency Lead Packages',
    agencyCardBadge: '30-agency free pilot open',
    agencyRows: [
      {
        packageTitle: 'Qualified opt-in lead',
        price: '$15–$40 / lead',
        scope: 'Verified contact, target degree, intake, budget band & explicit applicant consent (TH/VN/ID/PK/BD/NG)',
      },
      {
        packageTitle: 'Application-ready lead',
        price: '$50–$120 / lead',
        scope: 'Completed 5-question eligibility check, language readiness & confirmed self-funded budget',
      },
      {
        packageTitle: 'Enrolled settlement',
        price: '$200–$400 / student',
        scope: 'Confirmed enrollment milestone with opt-in consent audit trail',
      },
      {
        packageTitle: 'CSC advisory lead',
        price: '$5–$20 / lead',
        scope: 'Priced separately (no university tuition commissions); zero "guaranteed CSC" claims',
      },
      {
        packageTitle: 'Agency portal & feed subscription',
        price: '$49–$199 / mo',
        scope: 'Verified deadline alerts, CSV/JSON snapshots & country-exclusive track allocation',
      },
    ],
    agencyFootnote:
      'Country exclusivity available after 30-day pilot validation (5–10 free qualified pilot leads for 30 agencies).',
    slaCardTitle: 'Deadline & Program Data Subscription / API SLA',
    slaCardBadge: '23,324+ listed · 135 deeply verified',
    slaRows: [
      {
        packageTitle: 'Internal research & advisory feed',
        price: '$49–$199 / mo',
        scope: 'Internal use for agencies, counselors & analysts; weekly CSV/JSON + changelog digest',
      },
      {
        packageTitle: 'Redistribution & platform API license',
        price: '$5,000–$20,000+ / yr',
        scope: 'Commercial redistribution rights with source attribution & custom webhook/delta exports',
      },
      {
        packageTitle: 'Field-level SLA provenance',
        price: 'Included in all SLA tiers',
        scope: 'Every record carries source_url, verified_at, changelog diff & 48h peak-window correction SLA',
      },
    ],
    slaFootnote:
      'Dataset separation guarantee: collected third-party listings are never mislabeled as university-verified official cycles.',
    ctaInquiry: 'Request pilot or SLA quote',
    ctaSampleCsv: 'Download sample CSC 2027 CSV',
  },
  charterTitle: 'Non-Negotiable Neutrality & Compliance Charter',
  charterItems: [
    'No Paid Rankings: Paying partners never buy higher placement in university, ranking, or AI match results.',
    'No Per-Head Admission Fees: All university engagements are billed as transparent digital publicity, verification, or data services; universities retain 100% of admissions decisions.',
    'No "Guaranteed CSC" Claims: Commercial guarantees or paid CSC charges are strictly prohibited across the entire platform.',
    'Explicit Sponsor Disclosure: Any verified partner badge or open-day showcase carries clear disclosure separated from editorial comparisons.',
  ],
  formTitle: 'Send a partner or university pilot inquiry',
  formDescription: 'Reach us directly for a tailored university pilot deck, overseas counselor PDF pack, SLA API licensing sample, or regional bureau inquiry.',
  faqTitle: 'Partner & Procurement FAQ',
  faqs: [
    {
      question: 'Does becoming a Verified Partner improve a university’s ranking or AI matching score?',
      answer: 'Never. Ranking filters rely strictly on published third-party league tables, and AI CV match scores depend strictly on verified program criteria and the student profile.',
    },
    {
      question: 'Are the ¥29,800–¥79,800 university pilot packages structured to comply with Chinese public university procurement rules?',
      answer: 'Yes. They are scoped as fixed-fee annual information verification and overseas digital publicity services with formal deliverables and clear SLA reports, avoiding illegal per-student brokerage.',
    },
    {
      question: 'What is included free for overseas high-school and university counselors?',
      answer: 'Verified 2027 English-taught & CSC fact sheets, anti-scam checklists for families, and unlimited access to our open directory and privacy-preserving browser CV fit checker.',
    },
    {
      question: 'How does opt-in lead routing work while respecting student privacy?',
      answer: 'Applicant data is never sold without consent. Only prospective self-applicants who explicitly check consent to hear from a specific institution or licensed partner are routed.',
    },
  ],
}

const zhCopy: PartnersPageCopy = {
  metaTitle: '高校国际教育学院、教育交流机构、海外升学顾问与数据合作入口',
  metaDescription: 'Study in China Atlas 机构合作方案：面向国内高校的合规海外数字宣传试点（¥29,800起）、地方教育推广合作、海外高中免费升学资料包与带来源 SLA 数据许可。',
  eyebrow: '机构合作与数据服务 · 坚持中立无排名干预',
  title: '把核验后的中国招生项目，精准送达欧洲与全球自主申请者',
  description: '我们帮助国内高校国际教育学院、省市教育交流机构、海外中学/大学升学顾问以及合规数据采购方，在 Google、Bing/ChatGPT 与多语种官网入口建立高可信的来华留学获客与信息底座。',
  heroCta: '提交合作意向与索取方案',
  heroSecondaryCta: '查看合规与中立宪章',
  segmentsTitle: '四大机构合作通道',
  segmentsDescription: '围绕国内高校财务合规要求、零“买人头费”红线与海外搜索引擎/AI 答案引擎可见度设计。',
  segments: [
    {
      eyebrow: 'To U · 高校国际教育学院 / 招生办',
      title: '官方核验档案 + 欧洲与全球海外推广试点',
      body: '面向期望提升欧洲及“一带一路”自费与高质量学历生源占比的高校：采用合规年度数字宣传与信息托管定价（¥29,800 起，避开复杂大额招投标门槛），录取权 100% 归高校所有。',
    },
    {
      eyebrow: 'To G / 省市高教学会与交流协会',
      title: '区域来华品牌（留学XX）海外专题与生源需求洞察',
      body: '联合举办面向欧洲、东南亚及中亚的线上专场宣介会，联合发布省市英文项目对比专题，并基于真实搜索/评估趋势输出区域海外生源偏好简报。',
    },
    {
      eyebrow: '海外 To B · 欧洲/东盟高中升学顾问与大学国际处',
      title: '免费获取无广告《2027 来华英文项目与奖学金核查手册》',
      body: '向海外中学升学指导（Counselor）、汉语言系与大学国际处免费开放官源简报与工具入口，解决学生“根本没收到中国留学靠谱信息”的盲区。',
    },
    {
      eyebrow: '机构线索与 SLA 数据 API',
      title: '经学生明确授权的意向线索 + 带来源时间戳数据许可',
      body: '提供可追溯官方 URL 与最近核验日期的结构化院校/项目/奖学金 JSON 数据订阅，以及经申请者本人勾选授权的合规自费生源咨询路由。',
    },
  ],
  tiersTitle: '高校国际教育学院「Verified Partner」年度试点方案',
  tiersDescription: '以标准化数字宣传与核验托管服务开票结算，严守高校财务规定与教育部质量规范，绝不出售排名或保录取。',
  tiers: [
    {
      badge: '试点基础版 · 合规快速启动',
      title: '官方核验档案托管',
      price: '¥29,800',
      period: '每年 · 标准信息服务/海外数字宣传合同',
      features: [
        '高校国际招生办核对后授予「Verified Institution Data」官方数据核验徽章',
        '英/中/俄/德/法/西 6 语种机构档案与官方报名通道结构化展示',
        '针对 Google、Bing/ChatGPT Search 的 Schema.org 与 AI 检索可见度专项优化',
        '严守中立原则：不干预自然排名、全部导流直达学校 `.edu.cn` 官网',
      ],
    },
    {
      badge: '试点成长版 · 最受欢迎',
      title: '多语种项目增强 + 授权线索路由',
      price: '¥49,800',
      period: '每年 · 包含基础版全部权益，外加：',
      features: [
        '全英文授课硕士/博士项目页深度核验与人民币学费、CSC/CSCA 门槛及倒计时维护',
        '经学生本人勾选授权后的高意向咨询表单直达招生办工作邮箱',
        '全年 1 场面向目标区域（欧洲或东南亚）的线上专场宣介专题置顶曝光',
        '季度国际学生搜索热度、生源国分布与专业匹配趋势数据简报',
      ],
    },
    {
      badge: '试点旗舰版 · 面向“欧洲翻番”与重点区域拓展',
      title: '区域精准生源拓展专项',
      price: '¥79,800',
      period: '每年 · 包含成长版全部权益，外加：',
      features: [
        '面向欧洲与东盟重点高意向申请者的全英文项目与 Type B 联合推荐专题位（明确标注合作披露）',
        '定制化双语院校申请简报包，随海外中学与合作高校外联渠道定向触达',
        '冬季 CSC 与春季入学季前各 1 次全量字段官方源码同步复核',
        '固定年度打包报价低于集中公开招标门槛，支持部门/学院快速审批试水',
      ],
    },
  ],
  b2bMatrix: {
    eyebrow: '生源国机构线索包与 SLA 数据订阅矩阵',
    title: '合规海外留学机构线索包 & 带官方溯源 SLA 数据许可',
    description:
      '面向泰国、越南、印尼、巴基斯坦、孟加拉、尼日利亚等生源国合规机构的授权自费线索方案，以及向教育平台/升学顾问开放的带 source_url 与 verified_at 溯源数据订阅。',
    agencyCardTitle: '生源国机构线索与月度订阅包',
    agencyCardBadge: '开放 30 家机构免费试点',
    agencyRows: [
      {
        packageTitle: '合格意向线索（Qualified）',
        price: '$15–$40 / 条',
        scope: '含有效联系方式、目标学历、入学季、预算区间及申请人明确勾选授权',
      },
      {
        packageTitle: '申请就绪线索（Application-Ready）',
        price: '$50–$120 / 条',
        scope: '已完成 5 问资格自检、语言成绩核对与明确自费预算确认',
      },
      {
        packageTitle: '按入学结算（Enrolled）',
        price: '$200–$400 / 人',
        scope: '双方核对确认实际注册入学，全程保留学生授权记录',
      },
      {
        packageTitle: 'CSC 咨询线索（单独定价）',
        price: '$5–$20 / 条',
        scope: '因高校不对奖学金生支付返佣故独立计价；严禁任何“保证 CSC”宣传',
      },
      {
        packageTitle: '机构数据与入口月度订阅',
        price: '$49–$199 / 月',
        scope: '持续获取核验截止日 CSV/JSON 数据与按国家独家赛道配额',
      },
    ],
    agencyFootnote:
      '首批 30 家合规机构可申请 30 天免费试点（5–10 条经授权合格线索），验证转化后可签按国家独家协议。',
    slaCardTitle: '截止日与项目数据订阅 / API SLA',
    slaCardBadge: '23,324+ 收录 · 135 深度核验',
    slaRows: [
      {
        packageTitle: '机构/顾问内部使用订阅',
        price: '$49–$199 / 月',
        scope: '适合留学机构、海外高中顾问与研究团队内部检索与月度变更日志（不可对外再分发）',
      },
      {
        packageTitle: '商业平台再分发许可',
        price: '$5,000–$20,000+ / 年',
        scope: '授予商业平台合法再分发权，附带出处署名规范与定制化增量同步接口',
      },
      {
        packageTitle: '字段级 SLA 溯源保障',
        price: '全部订阅均包含',
        scope: '每条记录提供 source_url、verified_at、changelog 变更记录与旺季 48 小时纠错响应',
      },
    ],
    slaFootnote:
      '口径严格隔离：第三方采集条目与高校官网深度核验条目永不混标。',
    ctaInquiry: '申请机构试点或 SLA 报价',
    ctaSampleCsv: '下载 CSC 2027 样本 CSV',
  },
  charterTitle: '不可逾越的中立与合规四项原则',
  charterItems: [
    '绝不售卖排名：付费合作不改变学校排名筛选结果，也不影响 AI 简历匹配客观评分。',
    '严禁“买卖生源”与按人头返佣：所有高校合作均界定为海外数字宣传、数据核验或平台技术服务费，100% 尊重高校自主招生与评审权。',
    '严禁“保录取/保证 CSC”宣传：全面禁止任何违背我国《广告法》和 CSC 官方规范的保录话术。',
    '合作披露清晰透明：凡经核验的官方合作徽章或线上开放日均做明确身份标识，与客观数据评测严格隔离。',
  ],
  formTitle: '提交高校合作 / 海外推广 / 数据试用申请',
  formDescription: '留下您的单位、联系邮箱与意向合作方式，我们将根据高校、协会或海外顾问需求回传对应 1-Pager 方案与试点细则。',
  faqTitle: '机构与招采常见问题',
  faqs: [
    {
      question: '成为 Verified Partner 会提高学校在搜索或 AI 匹配中的排名权重吗？',
      answer: '不会。任何排名筛选器严格依据公开第三方榜单，AI 匹配严格依据项目核验门槛与学生背景，确保用户信任度。',
    },
    {
      question: '高校以“海外数字宣传费/信息服务费”签试点合同符合财务规范吗？',
      answer: '符合。我们不以“按录取人数返佣”结算，而是提供结构化多语种页面维护、官方源同步核验、合规宣介活动与季度分析报告，并控制在常见校内自采门槛之内。',
    },
    {
      question: '海外高中升学指导老师或大学国际处合作需要付费吗？',
      answer: '完全免费。我们免费为海外中学/大学升学顾问提供干净、带官方出处的中国留学与奖学金核查资料，帮助打破欧洲等地对中国留学的信息真空。',
    },
    {
      question: '学生咨询线索如何保证隐私合规？',
      answer: '我们严格遵循最小收集原则，仅当自费或合规申请者明确阅读并勾选同意向特定合作高校发送咨询意向时，才会进行授权路由。',
    },
  ],
}

export const partnersCopyByLocale: Record<LaunchLocale, PartnersPageCopy> = {
  en: enCopy,
  zh: zhCopy,
  ru: {
    ...enCopy,
    metaTitle: 'Для университетов Китая, школ и институциональных партнёров',
    metaDescription: 'Партнёрство со Study in China Atlas: верифицированные профили вузов (¥29,800–¥79,800), пакеты лидов для агентств ($15–$120) и лицензирование каталога по SLA ($49–$199/мес).',
    eyebrow: 'Партнёрский раздел · 100 % редакционная независимость',
    title: 'Привлекайте мотивированных абитуриентов из Европы и мира прозрачно',
    formTitle: 'Отправить партнёрский запрос',
    b2bMatrix: {
      eyebrow: 'Пакеты лидов и лицензирование данных по SLA',
      title: 'Лиды для зарубежных агентств и проверяемые каналы данных о сроках',
      description:
        'Прозрачные условия для лицензированных агентств (эксклюзив по стране с согласия абитуриента) и покупателей SLA-данных с полями source_url, verified_at и changelog.',
      agencyCardTitle: 'Пакеты лидов для агентств',
      agencyCardBadge: 'Открыт бесплатный пилот для 30 агентств',
      agencyRows: [
        {
          packageTitle: 'Квалифицированный лид',
          price: '$15–$40 / лид',
          scope: 'Проверенный контакт, целевая степень, бюджет и явное согласие абитуриента',
        },
        {
          packageTitle: 'Готовый к подаче лид',
          price: '$50–$120 / лид',
          scope: 'Пройдена проверка права на подачу, готовность по языку и самофинансирование',
        },
        {
          packageTitle: 'Оплата за зачисление',
          price: '$200–$400 / студент',
          scope: 'Подтверждённое зачисление с аудируемым согласием кандидата',
        },
        {
          packageTitle: 'Консультационный лид CSC',
          price: '$5–$20 / лид',
          scope: 'Отдельный тариф без комиссий вузов; запрещены обещания гарантированного гранта',
        },
        {
          packageTitle: 'Подписка на портал и фиды',
          price: '$49–$199 / мес',
          scope: 'Обновляемый трекер дедлайнов и выделенная квота по стране',
        },
      ],
      agencyFootnote:
        'Страновой эксклюзив доступен после 30-дневного пилота (5–10 бесплатных квалифицированных лидов).',
      slaCardTitle: 'Подписка на данные и API по SLA',
      slaCardBadge: '23,324+ в каталоге · 135 глубоко проверено',
      slaRows: [
        {
          packageTitle: 'Внутренний доступ (агентства и аналитики)',
          price: '$49–$199 / мес',
          scope: 'Внутренняя работа с CSV/JSON-снимками и ежемесячным журналом изменений',
        },
        {
          packageTitle: 'Коммерческая лицензия на редистрибуцию',
          price: '$5,000–$20,000+ / год',
          scope: 'Право публикации на платформах с указанием источника и SLA-синхронизацией',
        },
        {
          packageTitle: 'Полевая трассировка SLA',
          price: 'Во всех SLA-тарифах',
          scope: 'Каждая запись содержит source_url, verified_at и историю изменений changelog',
        },
      ],
      slaFootnote:
        'Строгое разделение данных: сторонние листинги никогда не выдаются за официальные циклы вузов.',
      ctaInquiry: 'Запросить пилот или SLA',
      ctaSampleCsv: 'Скачать пример CSV CSC 2027',
    },
  },
  de: {
    ...enCopy,
    metaTitle: 'Für Hochschulen, Bildungsbüros, Studienberater & Datenpartner',
    metaDescription: 'Kooperationen mit Study in China Atlas: geprüfte Hochschulprofile (¥29,800–¥79,800), Agentur-Lead-Pakete ($15–$120) und SLA-Datenlizenzen ($49–$199/Monat).',
    eyebrow: 'Hochschulen & Partner · 100 % Redaktionelle Unabhängigkeit',
    title: 'Internationale & europäische Studieninteressierte transparent erreichen',
    formTitle: 'Partneranfrage senden',
    b2bMatrix: {
      eyebrow: 'Agentur-Lead-Pakete & SLA-Datenlizenzen',
      title: 'Einwilligungsbasierte Bewerber-Leads & nachweisbare Fristendaten',
      description:
        'Klare Konditionen für lizenzierte Bildungsagenturen (Länder-Exklusivität) sowie Datenkunden mit Feldebene source_url, verified_at und changelog.',
      agencyCardTitle: 'Agentur-Lead-Pakete',
      agencyCardBadge: 'Kostenloser Pilot für 30 Agenturen',
      agencyRows: [
        {
          packageTitle: 'Qualifizierter Lead',
          price: '$15–$40 / Lead',
          scope: 'Verifizierter Kontakt, Zielabschluss, Budgetband und ausdrückliche Einwilligung',
        },
        {
          packageTitle: 'Bewerbungsbereiter Lead',
          price: '$50–$120 / Lead',
          scope: 'Abgeschlossener 5-Fragen-Check, Sprachstatus und Selbstzahler-Budget',
        },
        {
          packageTitle: 'Immatrikulations-Abrechnung',
          price: '$200–$400 / Student',
          scope: 'Bestätigte Einschreibung mit dokumentierter Bewerber-Zustimmung',
        },
        {
          packageTitle: 'CSC-Beratungs-Lead',
          price: '$5–$20 / Lead',
          scope: 'Separater Tarif ohne Hochschulprovision; keine CSC-Garantieversprechen',
        },
        {
          packageTitle: 'Monatliches Agentur-Abo',
          price: '$49–$199 / Mon.',
          scope: 'Laufende Fristen-Feeds und regionale Exklusiv-Zuteilung',
        },
      ],
      agencyFootnote:
        'Länder-Exklusivität nach erfolgreichem 30-Tage-Piloten (5–10 kostenlose Pilot-Leads).',
      slaCardTitle: 'Fristen- & Programmdaten-Abo / API SLA',
      slaCardBadge: '23,324+ gelistet · 135 tiefengeprüft',
      slaRows: [
        {
          packageTitle: 'Interne Nutzung & Beratung',
          price: '$49–$199 / Mon.',
          scope: 'Interne Recherche mit CSV/JSON-Snapshots und monatlichem Changelog',
        },
        {
          packageTitle: 'Kommerzielle Weiterverbreitung',
          price: '$5,000–$20,000+ / Jahr',
          scope: 'Rechte zur Plattform-Einbindung mit Quellenangabe und SLA-Exporten',
        },
        {
          packageTitle: 'SLA-Nachweisfelder',
          price: 'In allen SLA-Tarifen',
          scope: 'Jeder Datensatz enthält source_url, verified_at und Changelog-Protokoll',
        },
      ],
      slaFootnote:
        'Klare Datentrennung: Gesammelte Drittanbieter-Einträge bleiben sichtbar von offiziellen Prüfdaten getrennt.',
      ctaInquiry: 'Pilot oder SLA anfragen',
      ctaSampleCsv: 'CSC-2027-Beispiel-CSV laden',
    },
  },
  fr: {
    ...enCopy,
    metaTitle: 'Pour les universités, conseillers scolaires et partenaires institutionnels',
    metaDescription: 'Partenariats Study in China Atlas : profils vérifiés (¥29,800–¥79,800), packs de prospects pour agences ($15–$120) et licences de données SLA ($49–$199/mois).',
    eyebrow: 'Espace Partenaires · Indépendance éditoriale totale',
    title: 'Touchez directement des candidats européens et internationaux motivés',
    formTitle: 'Envoyer une demande de partenariat',
    b2bMatrix: {
      eyebrow: 'Packs Agences & Licences de Données SLA',
      title: 'Prospects qualifiés sur consentement et flux vérifiés sous SLA',
      description:
        'Tarification transparente pour agences agréées (exclusivité pays) et acheteurs de données exigeant source_url, verified_at et changelog.',
      agencyCardTitle: 'Packs Prospects Agences',
      agencyCardBadge: 'Pilote gratuit pour 30 agences',
      agencyRows: [
        {
          packageTitle: 'Prospect qualifié',
          price: '$15–$40 / prospect',
          scope: 'Contact vérifié, diplôme visé, budget et consentement explicite du candidat',
        },
        {
          packageTitle: 'Prospect prêt à candidater',
          price: '$50–$120 / prospect',
          scope: 'Test d’éligibilité complété, niveau linguistique et budget autofinancé confirmé',
        },
        {
          packageTitle: 'Règlement à l’inscription',
          price: '$200–$400 / étudiant',
          scope: 'Inscription confirmée avec preuve de consentement traçable',
        },
        {
          packageTitle: 'Prospect conseil CSC',
          price: '$5–$20 / prospect',
          scope: 'Tarif distinct sans commission universitaire ; zéro promesse de bourse garantie',
        },
        {
          packageTitle: 'Abonnement portail & flux',
          price: '$49–$199 / mois',
          scope: 'Suivi d’échéances vérifiées et allocation exclusive par pays',
        },
      ],
      agencyFootnote:
        'Exclusivité nationale accessible après pilote gratuit de 30 jours (5 à 10 prospects offerts).',
      slaCardTitle: 'Abonnement Données & API sous SLA',
      slaCardBadge: '23,324+ listés · 135 vérifiés en profondeur',
      slaRows: [
        {
          packageTitle: 'Usage interne & conseil',
          price: '$49–$199 / mois',
          scope: 'Consultation interne CSV/JSON et journal mensuel des mises à jour',
        },
        {
          packageTitle: 'Licence de redistribution',
          price: '$5,000–$20,000+ / an',
          scope: 'Redistribution commerciale avec attribution des sources et flux delta',
        },
        {
          packageTitle: 'Traçabilité SLA par champ',
          price: 'Inclus dans tous les SLA',
          scope: 'Chaque fiche inclut source_url, verified_at et historique changelog',
        },
      ],
      slaFootnote:
        'Séparation stricte : les annonces collectées ne sont jamais présentées comme vérifiées par l’université.',
      ctaInquiry: 'Demander un pilote ou devis SLA',
      ctaSampleCsv: 'Télécharger l’exemple CSV CSC 2027',
    },
  },
  es: {
    ...enCopy,
    metaTitle: 'Para universidades, orientadores escolares y socios institucionales',
    metaDescription: 'Alianzas con Study in China Atlas: perfiles verificados (¥29,800–¥79,800), paquetes de leads para agencias ($15–$120) y datos bajo SLA ($49–$199/mes).',
    eyebrow: 'Hub Institucional · 100 % Independencia Editorial',
    title: 'Conecta de forma transparente con postulantes de Europa y todo el mundo',
    formTitle: 'Enviar consulta institucional',
    b2bMatrix: {
      eyebrow: 'Paquetes para Agencias y Licencias de Datos SLA',
      title: 'Leads con consentimiento explícito y feeds auditables bajo SLA',
      description:
        'Precios transparentes para agencias autorizadas (exclusividad por país) y compradores de datos con trazabilidad source_url, verified_at y changelog.',
      agencyCardTitle: 'Paquetes de Leads para Agencias',
      agencyCardBadge: 'Piloto gratuito para 30 agencias',
      agencyRows: [
        {
          packageTitle: 'Lead calificado',
          price: '$15–$40 / lead',
          scope: 'Contacto verificado, grado objetivo, presupuesto y consentimiento explícito',
        },
        {
          packageTitle: 'Lead listo para postular',
          price: '$50–$120 / lead',
          scope: 'Autoevaluación de 5 preguntas completada, idioma y presupuesto autofinanciado',
        },
        {
          packageTitle: 'Liquidación por matrícula',
          price: '$200–$400 / estudiante',
          scope: 'Matrícula confirmada con registro auditable de consentimiento',
        },
        {
          packageTitle: 'Lead de asesoría CSC',
          price: '$5–$20 / lead',
          scope: 'Tarifa separada sin comisión universitaria; prohibida toda promesa de beca garantizada',
        },
        {
          packageTitle: 'Suscripción mensual',
          price: '$49–$199 / mes',
          scope: 'Rastreador verificado de plazos y cupo exclusivo por país',
        },
      ],
      agencyFootnote:
        'Exclusividad por país tras piloto gratuito de 30 días (5–10 leads calificados sin coste).',
      slaCardTitle: 'Suscripción de Datos y API SLA',
      slaCardBadge: '23,324+ listados · 135 verificados a fondo',
      slaRows: [
        {
          packageTitle: 'Uso interno y asesoría',
          price: '$49–$199 / mes',
          scope: 'Uso operativo interno con CSV/JSON y resumen mensual de cambios',
        },
        {
          packageTitle: 'Licencia de redistribución',
          price: '$5,000–$20,000+ / año',
          scope: 'Redistribución comercial con atribución de fuentes y exportaciones SLA',
        },
        {
          packageTitle: 'Trazabilidad SLA por campo',
          price: 'Incluido en todo SLA',
          scope: 'Cada registro incluye source_url, verified_at y registro changelog',
        },
      ],
      slaFootnote:
        'Separación estricta de datos: los listados recopilados nunca se etiquetan como verificados oficialmente.',
      ctaInquiry: 'Solicitar piloto o cotización SLA',
      ctaSampleCsv: 'Descargar CSV de muestra CSC 2027',
    },
  },
}
