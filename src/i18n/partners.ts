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
    metaDescription: 'Партнёрство со Study in China Atlas: верифицированные профили вузов (¥29,800–¥79,800), материалы для зарубежных школ и лицензирование каталога по SLA.',
    eyebrow: 'Партнёрский раздел · 100 % редакционная независимость',
    title: 'Привлекайте мотивированных абитуриентов из Европы и мира прозрачно',
    formTitle: 'Отправить партнёрский запрос',
  },
  de: {
    ...enCopy,
    metaTitle: 'Für Hochschulen, Bildungsbüros, Studienberater & Datenpartner',
    metaDescription: 'Kooperationen mit Study in China Atlas: geprüfte Hochschulprofile (¥29,800–¥79,800), kostenlose Materialien für europäische Schulen und SLA-Datenlizenzen.',
    eyebrow: 'Hochschulen & Partner · 100 % Redaktionelle Unabhängigkeit',
    title: 'Internationale & europäische Studieninteressierte transparent erreichen',
    formTitle: 'Partneranfrage senden',
  },
  fr: {
    ...enCopy,
    metaTitle: 'Pour les universités, conseillers scolaires et partenaires institutionnels',
    metaDescription: 'Partenariats Study in China Atlas : profils universitaires vérifiés (¥29,800–¥79,800), fiches gratuites pour lycées et licences de données sous SLA.',
    eyebrow: 'Espace Partenaires · Indépendance éditoriale totale',
    title: 'Touchez directement des candidats européens et internationaux motivés',
    formTitle: 'Envoyer une demande de partenariat',
  },
  es: {
    ...enCopy,
    metaTitle: 'Para universidades, orientadores escolares y socios institucionales',
    metaDescription: 'Alianzas con Study in China Atlas: perfiles universitarios verificados (¥29,800–¥79,800), guías gratuitas para orientadores y datos bajo SLA.',
    eyebrow: 'Hub Institucional · 100 % Independencia Editorial',
    title: 'Conecta de forma transparente con postulantes de Europa y todo el mundo',
    formTitle: 'Enviar consulta institucional',
  },
}
