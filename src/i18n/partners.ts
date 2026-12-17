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
  description: 'Chinese universities, provincial education associations, overseas high-school counselors, and education researchers use Study in China Atlas to connect verified official admissions data with self-motivated students—with zero ranking bias.',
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
      eyebrow: 'Data & Research · Institutional API Buyers',
      title: 'Structured Catalog Feeds & Deadline Data SLA',
      body: 'Access SLA-backed public university, program, and scholarship JSON/CSV feeds with verified official source URLs and update timestamps—strictly institutional data, zero personal student data.',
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
      title: 'Multilingual Program Verification & Showcase',
      price: '¥49,800',
      period: 'per year · All Tier 1 deliverables plus:',
      features: [
        'Verified bilingual program detail pages (degree, HSK/CSCA, confirmed RMB tuition & live deadline countdown)',
        'Official `.edu.cn` application portal links with structured FAQ and prerequisite tables',
        'One live online information session featured on matching program and country guides',
        'Quarterly anonymized aggregate search traffic & subject-demand insights report',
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
    eyebrow: 'Counselor Kits & Institutional Data SLA Licensing',
    title: 'Free counselor reference kits & auditable admissions data feeds',
    description:
      'Free official-source toolkits for overseas high-school counselors and transparent SLA catalog licensing (source_url, verified_at, changelog) for EdTech and research platforms—zero personal data.',
    agencyCardTitle: 'Free Overseas Counselor & School Reference Kits',
    agencyCardBadge: '$0 · Always free for educators',
    agencyRows: [
      {
        packageTitle: 'Country CSC & tuition fact sheets',
        price: '$0 / Free',
        scope: 'Official-source comparison briefs covering CSC Type A/B, CSCA, and verified RMB tuition bands',
      },
      {
        packageTitle: 'Browser-safe fit check tools',
        price: '$0 / Free',
        scope: 'Privacy-preserving on-device CV & threshold check tools for students and school advisors',
      },
      {
        packageTitle: 'Anti-scam & portal verification guide',
        price: '$0 / Free',
        scope: 'Direct `.edu.cn` / campuschina.org link verification checklist to prevent middleman fraud',
      },
      {
        packageTitle: 'Deadline calendar & CSV snapshots',
        price: '$0 / Free',
        scope: 'Public CSC 2027 deadline CSV and `.ics` calendar exports for counselor advising offices',
      },
    ],
    agencyFootnote:
      '100% free for high-school counselors, international offices, and public education partners; Study in China Atlas never sells student contact lists.',
    slaCardTitle: 'Deadline & Program Data Subscription / API SLA',
    slaCardBadge: '24,900+ listed · verified official tier',
    slaRows: [
      {
        packageTitle: 'Internal research & advisory feed',
        price: '$49–$199 / mo',
        scope: 'Internal institutional catalog lookup for counselors & researchers; weekly CSV/JSON + changelog digest',
      },
      {
        packageTitle: 'Redistribution & platform API license',
        price: '$5,000–$20,000+ / yr',
        scope: 'Commercial catalog redistribution rights with source attribution & custom webhook/delta exports',
      },
      {
        packageTitle: 'Field-level SLA provenance',
        price: 'Included in all SLA tiers',
        scope: 'Every institutional record carries source_url, verified_at, changelog diff & 48h peak-window correction SLA',
      },
    ],
    slaFootnote:
      'Dataset separation guarantee: collected third-party listings are never mislabeled as university-verified official cycles, and no personal data is sold.',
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
      question: 'Do you sell personal student data, contact lists, or recruitment leads?',
      answer: 'Never. Study in China Atlas never sells personal student data, contact lists, or recruitment leads. Institutional partnerships cover verified public catalog data, multilingual university profiles, and aggregate non-personal research analytics only.',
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
      eyebrow: '数据与研究 · 公开目录 API SLA 订阅',
      title: '可追溯官方 URL 与时间戳的结构化招生数据接口',
      body: '向教育研究团队与院校平台提供带 source_url 与最近核验日期的公开院校、项目与奖学金 JSON/CSV 数据许可——仅限公开机构目录数据，绝不含任何个人隐私信息。',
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
      title: '多语种项目深度核验 + 专场宣介展示',
      price: '¥49,800',
      period: '每年 · 包含基础版全部权益，外加：',
      features: [
        '全英文授课硕士/博士项目页深度核验与人民币学费、CSC/CSCA 门槛及倒计时维护',
        '直达大学 `.edu.cn` 官方网申系统的结构化材料核查与常见问题说明',
        '全年 1 场面向目标区域（欧洲或东南亚）的线上专场宣介专题置顶曝光',
        '季度匿名汇总检索热度、专业偏好与区域关注度分析简报（不含个人数据）',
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
    eyebrow: '免费海外顾问资料包与 SLA 目录数据矩阵',
    title: '海外升学顾问免费核查包 & 带官方溯源 SLA 数据许可',
    description:
      '面向海外中学/大学升学顾问免费开放官方核验资料包，并向研究机构与平台提供带 source_url、verified_at 与 changelog 的公开招生目录 SLA 数据订阅（零个人数据）。',
    agencyCardTitle: '免费海外升学顾问与学校参考资料包',
    agencyCardBadge: '$0 · 对教育机构永久免费',
    agencyRows: [
      {
        packageTitle: '分国别 CSC 与人民币学费核查简报',
        price: '$0 / 免费',
        scope: '涵盖 CSC Type A/B、CSCA 要求与已核验官方学费区间的多语种参考简报',
      },
      {
        packageTitle: '本地隐私安全匹配工具入口',
        price: '$0 / 免费',
        scope: '向海外高中与大学顾问免费开放浏览器本地解析的专业条件核对工具',
      },
      {
        packageTitle: '防诈骗与官网入口核对清单',
        price: '$0 / 免费',
        scope: '直达 `.edu.cn` 与 campuschina.org 的官方核对步骤，降低虚假渠道风险',
      },
      {
        packageTitle: '截止日历与开放 CSV 快照',
        price: '$0 / 免费',
        scope: '向升学指导办公室免费提供公开 CSC 2027 截止日 CSV 与 `.ics` 日历导出',
      },
    ],
    agencyFootnote:
      '向海外中学升学顾问、国际教育办公室及教育合作机构永久免费；本站绝不售卖任何学生个人联系方式或名单。',
    slaCardTitle: '截止日与项目数据订阅 / API SLA',
    slaCardBadge: '24,900+ 收录 · 官方深核层独立隔离',
    slaRows: [
      {
        packageTitle: '研究机构与顾问内部检索订阅',
        price: '$49–$199 / 月',
        scope: '适合教育研究团队与升学顾问内部检索，提供周度公开目录 CSV/JSON 与变更日志',
      },
      {
        packageTitle: '商业平台公开目录再分发许可',
        price: '$5,000–$20,000+ / 年',
        scope: '授予教育平台合法展示公开招生目录的再分发权，附带出处署名规范与增量接口',
      },
      {
        packageTitle: '字段级 SLA 溯源保障',
        price: '全部订阅均包含',
        scope: '每条公开目录记录提供 source_url、verified_at、changelog 变更记录与旺季 48 小时纠错响应',
      },
    ],
    slaFootnote:
      '口径与隐私双保障：第三方采集条目与高校官网核验条目永不混标，绝不包含个人学生数据。',
    ctaInquiry: '申请合作试点或 SLA 报价',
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
      question: '你们会出售学生个人信息、联系名单或生源线索吗？',
      answer: '绝不出售。Study in China Atlas 永不出售任何学生个人信息、联系名单或招聘线索。机构合作仅涵盖公开核验的高校招生目录数据、多语种院校信息展示及匿名汇总检索趋势分析。',
    },
  ],
}

export const partnersCopyByLocale: Record<LaunchLocale, PartnersPageCopy> = {
  en: enCopy,
  zh: zhCopy,
  ru: {
    ...enCopy,
    metaTitle: 'Для университетов Китая, школ и институциональных партнёров',
    metaDescription: 'Партнёрство со Study in China Atlas: верифицированные профили вузов (¥29,800–¥79,800), бесплатные материалы для консультантов ($0) и лицензирование каталога по SLA ($49–$199/мес).',
    eyebrow: 'Партнёрский раздел · 100 % редакционная независимость',
    title: 'Привлекайте мотивированных абитуриентов из Европы и мира прозрачно',
    formTitle: 'Отправить партнёрский запрос',
    b2bMatrix: {
      eyebrow: 'Материалы для консультантов и лицензирование данных SLA',
      title: 'Бесплатные справочные пакеты и проверяемые фиды каталога по SLA',
      description:
        'Бесплатные справочники с официальными источниками для школьных консультантов и публичные фиды каталога под SLA (source_url, verified_at, changelog) без персональных данных.',
      agencyCardTitle: 'Бесплатные пакеты для зарубежных консультантов',
      agencyCardBadge: '$0 · Всегда бесплатно для школ',
      agencyRows: [
        {
          packageTitle: 'Справки по CSC и стоимости обучения',
          price: '$0 / Бесплатно',
          scope: 'Официальные сводки по CSC Type A/B, требованиям CSCA и подтверждённой оплате в юанях',
        },
        {
          packageTitle: 'Безопасная проверка соответствия в браузере',
          price: '$0 / Бесплатно',
          scope: 'Локальная проверка требований без передачи исходных резюме учащихся',
        },
        {
          packageTitle: 'Памятка по проверке официальных порталов',
          price: '$0 / Бесплатно',
          scope: 'Чек-лист прямых ссылок на домены `.edu.cn` и campuschina.org против мошенников',
        },
        {
          packageTitle: 'Календарь сроков и CSV-выгрузки',
          price: '$0 / Бесплатно',
          scope: 'Публичный CSV сроков CSC 2027 и экспорт `.ics` для офисов профориентации',
        },
      ],
      agencyFootnote:
        'Полностью бесплатно для школьных консультантов и международных офисов; мы никогда не продаём контакты студентов.',
      slaCardTitle: 'Подписка на данные и API по SLA',
      slaCardBadge: '24,900+ в каталоге · проверенный слой вузов',
      slaRows: [
        {
          packageTitle: 'Внутренний доступ для исследователей и школ',
          price: '$49–$199 / мес',
          scope: 'Внутренняя работа с публичным каталогом CSV/JSON и еженедельным журналом изменений',
        },
        {
          packageTitle: 'Коммерческая лицензия на редистрибуцию',
          price: '$5,000–$20,000+ / год',
          scope: 'Право публикации публичного каталога с указанием источника и SLA-синхронизацией',
        },
        {
          packageTitle: 'Полевая трассировка SLA',
          price: 'Во всех SLA-тарифах',
          scope: 'Каждая запись каталога содержит source_url, verified_at и историю changelog без личных данных',
        },
      ],
      slaFootnote:
        'Строгое разделение данных и приватность: сторонние листинги отделены от официальных циклов, персональные данные не продаются.',
      ctaInquiry: 'Запросить пилот или SLA',
      ctaSampleCsv: 'Скачать пример CSV CSC 2027',
    },
  },
  de: {
    ...enCopy,
    metaTitle: 'Für Hochschulen, Bildungsbüros, Studienberater & Datenpartner',
    metaDescription: 'Kooperationen mit Study in China Atlas: geprüfte Hochschulprofile (¥29,800–¥79,800), kostenlose Berater-Handbücher ($0) und SLA-Kataloglizenzen ($49–$199/Monat).',
    eyebrow: 'Hochschulen & Partner · 100 % Redaktionelle Unabhängigkeit',
    title: 'Internationale & europäische Studieninteressierte transparent erreichen',
    formTitle: 'Partneranfrage senden',
    b2bMatrix: {
      eyebrow: 'Berater-Pakete & SLA-Datenlizenzen',
      title: 'Kostenlose Berater-Leitfäden & nachweisbare Fristendaten unter SLA',
      description:
        'Kostenlose offizielle Faktenblätter für internationale Schulberater sowie strukturierte Katalog-Feeds mit source_url, verified_at und changelog – ohne personenbezogene Daten.',
      agencyCardTitle: 'Kostenlose Berater- & Schul-Referenzpakete',
      agencyCardBadge: '$0 · Dauerhaft kostenlos für Schulen',
      agencyRows: [
        {
          packageTitle: 'CSC- & Studiengebühren-Faktenblätter',
          price: '$0 / Kostenlos',
          scope: 'Offizielle Länderbriefs zu CSC Typ A/B, CSCA-Vorgaben und verifizierten RMB-Gebühren',
        },
        {
          packageTitle: 'Datenschutzfreundliche Browser-Prüftools',
          price: '$0 / Kostenlos',
          scope: 'Lokale Eignungs- und Sprachprüfung ohne Hochladen sensibler Schülerdaten',
        },
        {
          packageTitle: 'Leitfaden zur Portal-Echtheitsprüfung',
          price: '$0 / Kostenlos',
          scope: 'Direkte `.edu.cn`- und campuschina.org-Checkliste zum Schutz vor unseriösen Vermittlern',
        },
        {
          packageTitle: 'Fristenkalender & offene CSV-Snapshots',
          price: '$0 / Kostenlos',
          scope: 'Öffentliche CSC-2027-CSV und `.ics`-Kalender für Studienberatungsbüros',
        },
      ],
      agencyFootnote:
        '100 % kostenlos für Schulberater und Hochschul-International-Offices; Study in China Atlas verkauft niemals Schülerkontakte.',
      slaCardTitle: 'Fristen- & Programmdaten-Abo / API SLA',
      slaCardBadge: '24,900+ gelistet · geprüfte Hochschuldaten',
      slaRows: [
        {
          packageTitle: 'Interne Nutzung & Bildungsforschung',
          price: '$49–$199 / Mon.',
          scope: 'Interne Katalogrecherche mit CSV/JSON-Snapshots und wöchentlichem Changelog',
        },
        {
          packageTitle: 'Kommerzielle Katalog-Weiterverbreitung',
          price: '$5,000–$20,000+ / Jahr',
          scope: 'Rechte zur Einbindung öffentlicher Hochschuldaten mit Quellenangabe und SLA-Exporten',
        },
        {
          packageTitle: 'SLA-Nachweisfelder',
          price: 'In allen SLA-Tarifen',
          scope: 'Jeder Datensatz enthält source_url, verified_at und Changelog-Protokoll ohne Personendaten',
        },
      ],
      slaFootnote:
        'Klare Datentrennung: Gesammelte Drittanbieter-Einträge bleiben getrennt; keinerlei Verkauf personenbezogener Daten.',
      ctaInquiry: 'Pilot oder SLA anfragen',
      ctaSampleCsv: 'CSC-2027-Beispiel-CSV laden',
    },
  },
  fr: {
    ...enCopy,
    metaTitle: 'Pour les universités, conseillers scolaires et partenaires institutionnels',
    metaDescription: 'Partenariats Study in China Atlas : profils vérifiés (¥29,800–¥79,800), kits gratuits pour conseillers scolaires ($0) et licences de catalogue SLA ($49–$199/mois).',
    eyebrow: 'Espace Partenaires · Indépendance éditoriale totale',
    title: 'Touchez directement des candidats européens et internationaux motivés',
    formTitle: 'Envoyer une demande de partenariat',
    b2bMatrix: {
      eyebrow: 'Kits Conseillers & Licences de Données SLA',
      title: 'Fiches gratuites pour conseillers et flux officiels sous SLA',
      description:
        'Ressources officielles gratuites pour les conseillers d’orientation et licences publiques sous SLA (source_url, verified_at, changelog) sans aucune donnée personnelle.',
      agencyCardTitle: 'Kits Gratuits pour Conseillers & Lycées',
      agencyCardBadge: '$0 · Toujours gratuit pour les écoles',
      agencyRows: [
        {
          packageTitle: 'Fiches pays CSC & frais en RMB',
          price: '$0 / Gratuit',
          scope: 'Synthèses sourcées sur CSC Type A/B, exigences CSCA et fourchettes officielles de frais',
        },
        {
          packageTitle: 'Outils locaux de vérification',
          price: '$0 / Gratuit',
          scope: 'Vérification d’éligibilité côté navigateur respectant la vie privée des élèves',
        },
        {
          packageTitle: 'Guide anti-fraude & portails officiels',
          price: '$0 / Gratuit',
          scope: 'Liste de contrôle des liens directs `.edu.cn` et campuschina.org sans intermédiaires',
        },
        {
          packageTitle: 'Calendrier des échéances & CSV ouverts',
          price: '$0 / Gratuit',
          scope: 'Exports CSV CSC 2027 et fichiers `.ics` pour les bureaux d’orientation scolaire',
        },
      ],
      agencyFootnote:
        '100 % gratuit pour les conseillers et universités partenaires ; Study in China Atlas ne vend jamais de listes de contacts étudiants.',
      slaCardTitle: 'Abonnement Données & API sous SLA',
      slaCardBadge: '24,900+ listés · couche officielle vérifiée',
      slaRows: [
        {
          packageTitle: 'Usage interne & recherche académique',
          price: '$49–$199 / mois',
          scope: 'Consultation interne du catalogue public CSV/JSON et journal hebdomadaire des changements',
        },
        {
          packageTitle: 'Licence de redistribution catalogue',
          price: '$5,000–$20,000+ / an',
          scope: 'Redistribution commerciale de données publiques avec attribution des sources et flux delta',
        },
        {
          packageTitle: 'Traçabilité SLA par champ',
          price: 'Inclus dans tous les SLA',
          scope: 'Chaque fiche catalogue inclut source_url, verified_at et changelog, sans données personnelles',
        },
      ],
      slaFootnote:
        'Séparation stricte et confidentialité : aucune donnée personnelle n’est collectée pour revente ni mélangée au catalogue officiel.',
      ctaInquiry: 'Demander un pilote ou devis SLA',
      ctaSampleCsv: 'Télécharger l’exemple CSV CSC 2027',
    },
  },
  es: {
    ...enCopy,
    metaTitle: 'Para universidades, orientadores escolares y socios institucionales',
    metaDescription: 'Alianzas con Study in China Atlas: perfiles verificados (¥29,800–¥79,800), guías gratuitas para orientadores ($0) y datos públicos bajo SLA ($49–$199/mes).',
    eyebrow: 'Hub Institucional · 100 % Independencia Editorial',
    title: 'Conecta de forma transparente con postulantes de Europa y todo el mundo',
    formTitle: 'Enviar consulta institucional',
    b2bMatrix: {
      eyebrow: 'Kits para Orientadores y Licencias de Datos SLA',
      title: 'Guías gratuitas para centros educativos y feeds auditables bajo SLA',
      description:
        'Recursos oficiales gratuitos para orientadores escolares y licencias de catálogo público con trazabilidad source_url, verified_at y changelog, sin datos personales.',
      agencyCardTitle: 'Kits Gratuitos para Orientadores y Centros',
      agencyCardBadge: '$0 · Siempre gratis para educadores',
      agencyRows: [
        {
          packageTitle: 'Fichas por país CSC y tasas en RMB',
          price: '$0 / Gratis',
          scope: 'Guías con fuentes oficiales sobre CSC Tipo A/B, requisitos CSCA y matrículas verificadas',
        },
        {
          packageTitle: 'Verificación local segura en navegador',
          price: '$0 / Gratis',
          scope: 'Herramientas privadas de compatibilidad académica sin subir documentos personales',
        },
        {
          packageTitle: 'Guía antifraude y portales oficiales',
          price: '$0 / Gratis',
          scope: 'Lista de verificación directa de enlaces `.edu.cn` y campuschina.org sin intermediarios',
        },
        {
          packageTitle: 'Calendario de plazos y CSV abiertos',
          price: '$0 / Gratis',
          scope: 'Descarga gratuita del CSV CSC 2027 y exportaciones `.ics` para oficinas de orientación',
        },
      ],
      agencyFootnote:
        '100 % gratuito para orientadores escolares y oficinas internacionales; nunca vendemos datos ni contactos de estudiantes.',
      slaCardTitle: 'Suscripción de Datos y API SLA',
      slaCardBadge: '24,900+ listados · capa oficial verificada',
      slaRows: [
        {
          packageTitle: 'Uso interno e investigación académica',
          price: '$49–$199 / mes',
          scope: 'Consulta interna del catálogo público CSV/JSON y resumen semanal de cambios',
        },
        {
          packageTitle: 'Licencia de redistribución de catálogo',
          price: '$5,000–$20,000+ / año',
          scope: 'Redistribución comercial de datos institucionales públicos con atribución de fuentes',
        },
        {
          packageTitle: 'Trazabilidad SLA por campo',
          price: 'Incluido en todo SLA',
          scope: 'Cada ficha pública incluye source_url, verified_at y registro changelog, sin datos personales',
        },
      ],
      slaFootnote:
        'Separación estricta y privacidad: sin venta de datos personales; listados de terceros separados del ciclo oficial.',
      ctaInquiry: 'Solicitar piloto o cotización SLA',
      ctaSampleCsv: 'Descargar CSV de muestra CSC 2027',
    },
  },
}
