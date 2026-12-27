import type { PolicySection } from '@/components/features/PolicyPage'
import { getBillingPlaybookCopy } from './billing-playbook'
import type { LaunchLocale } from './config'

export interface PricingPageCopy {
  eyebrow: string
  title: string
  intro: string
  freeTier: {
    badge: string
    title: string
    price: string
    period: string
    features: string[]
    cta: string
  }
  featuredBadge: string
  billingFactsTitle: string
  billingFacts: Array<{ title: string; body: string }>
  waveOneNote: string
  policyLinksLabel: string
  termsLabel: string
  privacyLabel: string
  refundLabel: string
  disclaimerLabel: string
  contactLabel: string
}

export interface TermsPageCopy {
  eyebrow: string
  title: string
  intro: string
  sections: PolicySection[]
}

export interface RefundPageCopy {
  eyebrow: string
  title: string
  intro: string
  sections: PolicySection[]
}

const pricingBase: Record<LaunchLocale, PricingPageCopy> = {
  en: {
    eyebrow: 'Transparent Pricing · No Auto-Renewal',
    title: 'Free directory, optional AI application packs',
    intro: 'Browse every university, program, city, and scholarship free forever. Upgrade only if you want deeper Atlas AI evaluations, structured eligibility checklists, and Student Reality Check playbooks.',
    freeTier: {
      badge: 'Free forever',
      title: 'Open Directory & Starter Match',
      price: '$0',
      period: 'No card required',
      features: [
        'Full access to {schools} Chinese universities, official links, deadlines, and scholarships',
        'Local browser CV reading (on-device OCR) and baseline program matching',
        '1 anonymous AI Agent evaluation + 2 additional free evaluations after email sign-in',
        'No ads, no university commission kickbacks, and 1-click account export or deletion',
      ],
      cta: 'Start free matching',
    },
    featuredBadge: '180 days · Upgrade credit available',
    billingFactsTitle: 'How billing, taxes, and refunds work',
    billingFacts: [
      {
        title: 'One-time payment only',
        body: 'All packs are single-payment 180-day passes with zero automatic renewals or surprise subscriptions.',
      },
      {
        title: 'Authorized Merchant of Record',
        body: 'Checkout, card/wallet/local payments, VAT/sales tax calculation, and official buyer receipts are processed by Paddle.com Market Limited (Paddle.com), our authorized Merchant of Record.',
      },
      {
        title: '14-day refund guarantee',
        body: 'Request a refund within 14 days of purchase via support@studyinchinaatlas.com or your Paddle receipt; approved refunds revoke paid credits.',
      },
      {
        title: 'Transparent regional pricing',
        body: 'Eligible regions may receive localized purchasing-power pricing ($14.90–$19.00) or multi-currency settlement automatically at checkout.',
      },
    ],
    waveOneNote: 'Study in China Atlas is 100% self-serve SaaS and official admissions data software—no admissions brokerage, no manual writing services, and zero admission guarantees. Questions or refund requests: support@studyinchinaatlas.com.',
    policyLinksLabel: 'Billing & legal policies',
    termsLabel: 'Terms of Service',
    privacyLabel: 'Privacy Policy',
    refundLabel: 'Refund Policy',
    disclaimerLabel: 'Disclaimer',
    contactLabel: 'Contact Support',
  },
  zh: {
    eyebrow: '透明一次性定价 · 无自动续费',
    title: '目录永久免费，按需解锁深度 AI 申请工具包',
    intro: '全部中国高校目录、招生项目、奖学金与官网链接永久免费查询。仅当你需要更多 Atlas AI 深度评估、官方条件核查清单与校内真实体验手册时再按需升级。',
    freeTier: {
      badge: '永久免费',
      title: '公开目录 + 基础 AI 匹配',
      price: '$0 / ¥0',
      period: '无需绑定银行卡',
      features: [
        '免费查询 {schools} 所中国高校、官方招生入口、截止窗口与奖学金目录',
        '本机浏览器简历解析（内置本地 OCR，原始简历文件不上传第三方）',
        '免登录体验 1 次 + 邮箱验证码登录后再免费解锁 2 次 Atlas AI 深度评估',
        '零广告、零院校返佣，支持一键导出或彻底注销同步账户',
      ],
      cta: '免费开始匹配',
    },
    featuredBadge: '180 天 · 可使用升级抵扣',
    billingFactsTitle: '结算方式、税费与 14 天退款说明',
    billingFacts: [
      {
        title: '一次性买断，无自动续费',
        body: '所有付费方案均为 180 天单次买断权限，不包含任何自动扣款或隐藏订阅。',
      },
      {
        title: 'Paddle 官方交易主体（Merchant of Record）结算',
        body: '线上支付、多币种/本地税费计算与正式电子收据由授权交易主体 Paddle.com Market Limited（Paddle.com）统一处理。',
      },
      {
        title: '14 天退款保障',
        body: '购买后 14 天内可通过 support@studyinchinaatlas.com 或 Paddle 付款收据申请退款；退款完成后对应付费权限将自动回收。',
      },
      {
        title: '透明地区购买力定价',
        body: '符合条件的国家/地区在结账页可自动应用本地 Season Pass 价格（$14.90–$19.00）或对应多币种结算。',
      },
    ],
    waveOneNote: 'Study in China Atlas 属于 100% 自助式数字工具与官源信息平台，不提供商业留学中介、不代写申请文书、不作出任何“保录取”承诺。支持与退款邮箱：support@studyinchinaatlas.com。',
    policyLinksLabel: '支付条款与相关声明',
    termsLabel: '服务条款',
    privacyLabel: '隐私政策',
    refundLabel: '退款政策',
    disclaimerLabel: '免责声明',
    contactLabel: '联系支持',
  },
  ru: {
    eyebrow: 'Прозрачные тарифы · Без автопродления',
    title: 'Бесплатный каталог и опциональные AI-наборы для поступления',
    intro: 'Доступ ко всем вузам, программам, городам и стипендиям всегда бесплатный. Оплачивайте только при необходимости углублённой AI-оценки и чек-листов готовности.',
    freeTier: {
      badge: 'Всегда бесплатно',
      title: 'Открытый каталог и базовый подбор',
      price: '$0',
      period: 'Без карты',
      features: [
        'Полный доступ к {schools} вузам Китая, официальным ссылкам, срокам и стипендиям',
        'Локальное чтение резюме и OCR прямо в браузере без загрузки исходного файла',
        '1 оценка AI-агента без входа + ещё 2 бесплатные оценки после входа по коду email',
        'Без рекламы и комиссий вузов; удаление аккаунта и данных в один клик',
      ],
      cta: 'Начать бесплатно',
    },
    featuredBadge: '180 дней · Зачёт при переходе',
    billingFactsTitle: 'Оплата, налоги и возврат средств',
    billingFacts: [
      {
        title: 'Только разовая оплата',
        body: 'Все пакеты — это разовый доступ на 180 дней без автопродления и подписок.',
      },
      {
        title: 'Официальный оператор расчётов Paddle (MoR)',
        body: 'Оплата, расчёт налогов (НДС) и квитанции обрабатываются авторизованным оператором Paddle.com Market Limited (Paddle.com).',
      },
      {
        title: 'Гарантия возврата 14 дней',
        body: 'Запросите возврат в течение 14 дней на support@studyinchinaatlas.com или через квитанцию Paddle; после возврата платный доступ отзывается.',
      },
      {
        title: 'Региональные цены',
        body: 'Для поддерживаемых стран на этапе оплаты может автоматически применяться льготная цена ($14.90–$19.00).',
      },
    ],
    waveOneNote: 'Study in China Atlas — полностью самостоятельный SaaS-сервис без агентских услуг, написания эссе на заказ и гарантий зачисления. Почта поддержки: support@studyinchinaatlas.com.',
    policyLinksLabel: 'Условия и правовая информация',
    termsLabel: 'Условия использования',
    privacyLabel: 'Политика конфиденциальности',
    refundLabel: 'Политика возврата',
    disclaimerLabel: 'Отказ от ответственности',
    contactLabel: 'Поддержка',
  },
  de: {
    eyebrow: 'Transparente Preise · Kein Abo',
    title: 'Kostenloses Verzeichnis, optionale AI-Bewerbungspakete',
    intro: 'Alle Universitäten, Studiengänge, Städte und Stipendien sind dauerhaft kostenlos nutzbar. Zahlen Sie nur bei Bedarf für vertiefte AI-Analysen und Checklisten.',
    freeTier: {
      badge: 'Dauerhaft kostenlos',
      title: 'Offenes Verzeichnis & Basis-Match',
      price: '$0',
      period: 'Keine Karte nötig',
      features: [
        'Voller Zugriff auf {schools} chinesische Hochschulen, offizielle Links, Fristen und Stipendien',
        'Lokale Lebenslauf-Erkennung (OCR im Browser), Ihre Originaldatei bleibt auf Ihrem Gerät',
        '1 anonyme AI-Auswertung + 2 weitere kostenlose Auswertungen nach E-Mail-Code',
        'Keine Werbung, keine Hochschulprovisionen, jederzeit löschbares Konto',
      ],
      cta: 'Kostenlos starten',
    },
    featuredBadge: '180 Tage · Gutschrift beim Upgrade',
    billingFactsTitle: 'Abrechnung, Steuern und 14-Tage-Erstattung',
    billingFacts: [
      {
        title: 'Einmalzahlung ohne automatische Verlängerung',
        body: 'Alle Pakete bieten 180 Tage Zugang gegen Einmalzahlung – keine laufenden Abos.',
      },
      {
        title: 'Autorisierter Merchant of Record: Paddle',
        body: 'Zahlungsabwicklung, lokale Steuern (MwSt.) und Belege erfolgen über Paddle.com Market Limited (Paddle.com) als autorisierten Merchant of Record.',
      },
      {
        title: '14-Tage-Erstattungsrichtlinie',
        body: 'Erstattungen können innerhalb von 14 Tagen über support@studyinchinaatlas.com oder Ihren Paddle-Beleg beantragt werden; danach erlöschen die Credits.',
      },
      {
        title: 'Regionale Kaufkraftpreise',
        body: 'In berechtigten Ländern kann der angepasste Season-Pass-Preis ($14.90–$19.00) automatisch im Checkout angezeigt werden.',
      },
    ],
    waveOneNote: 'Study in China Atlas ist eine reine Self-Service-SaaS-Plattform ohne Agenturvermittlung, Schreibservice oder Zulassungsgarantien. Support: support@studyinchinaatlas.com.',
    policyLinksLabel: 'Richtlinien & Bedingungen',
    termsLabel: 'Nutzungsbedingungen',
    privacyLabel: 'Datenschutz',
    refundLabel: 'Rückerstattungsrichtlinie',
    disclaimerLabel: 'Haftungsausschluss',
    contactLabel: 'Kontakt & Support',
  },
  fr: {
    eyebrow: 'Tarifs transparents · Sans renouvellement auto',
    title: 'Catalogue gratuit, packs IA facultatifs',
    intro: 'Consultez gratuitement l’ensemble des universités, programmes, villes et bourses. Payez uniquement si vous souhaitez des évaluations approfondies et listes de contrôle officielles.',
    freeTier: {
      badge: 'Toujours gratuit',
      title: 'Annuaire ouvert & Match initial',
      price: '$0',
      period: 'Sans carte bancaire',
      features: [
        'Accès complet à {schools} universités chinoises, liens officiels, dates et bourses',
        'Lecture locale du CV (OCR sur appareil) : votre fichier reste sur votre navigateur',
        '1 évaluation IA sans compte + 2 évaluations gratuites après vérification par e-mail',
        'Zéro publicité, zéro commission universitaire, suppression du compte en un clic',
      ],
      cta: 'Commencer gratuitement',
    },
    featuredBadge: '180 jours · Crédit de mise à niveau',
    billingFactsTitle: 'Paiement, taxes et remboursement sous 14 jours',
    billingFacts: [
      {
        title: 'Paiement unique, sans abonnement',
        body: 'Chaque pass dure 180 jours avec un paiement unique, sans renouvellement automatique.',
      },
      {
        title: 'Merchant of Record officiel : Paddle',
        body: 'Le paiement, le calcul des taxes locales et les reçus officiels sont gérés par Paddle.com Market Limited (Paddle.com) en tant que Merchant of Record.',
      },
      {
        title: 'Remboursement sous 14 jours',
        body: 'Demandez un remboursement dans les 14 jours via support@studyinchinaatlas.com ou votre reçu Paddle ; les accès associés sont alors révoqués.',
      },
      {
        title: 'Tarification adaptée au pouvoir d’achat',
        body: 'Les pays éligibles peuvent bénéficier automatiquement du tarif local ($14.90–$19.00) lors du paiement.',
      },
    ],
    waveOneNote: 'Study in China Atlas est un outil logiciel SaaS en libre-service sans services d’agence, ni rédaction de devoirs, ni garantie d’admission. Support : support@studyinchinaatlas.com.',
    policyLinksLabel: 'Conditions et politiques',
    termsLabel: 'Conditions d’utilisation',
    privacyLabel: 'Confidentialité',
    refundLabel: 'Politique de remboursement',
    disclaimerLabel: 'Avertissement',
    contactLabel: 'Contacter le support',
  },
  es: {
    eyebrow: 'Precios transparentes · Sin renovación automática',
    title: 'Directorio gratuito y paquetes opcionales de IA',
    intro: 'Consulta gratis todas las universidades, programas, ciudades y becas. Paga solo si necesitas evaluaciones profundas y listas estructuradas de requisitos.',
    freeTier: {
      badge: 'Gratis siempre',
      title: 'Catálogo abierto y selección inicial',
      price: '$0',
      period: 'Sin tarjeta',
      features: [
        'Acceso total a {schools} universidades chinas, enlaces oficiales, plazos y becas',
        'Lectura local de CV (OCR en tu dispositivo) sin subir tu archivo original',
        '1 evaluación con Agente IA sin registro + 2 evaluaciones gratis tras verificar tu correo',
        'Sin anuncios ni comisiones universitarias; elimina tu cuenta con un clic',
      ],
      cta: 'Empezar gratis',
    },
    featuredBadge: '180 días · Crédito al cambiar de plan',
    billingFactsTitle: 'Pagos, impuestos y garantía de 14 días',
    billingFacts: [
      {
        title: 'Pago único sin suscripción',
        body: 'Todos los pases duran 180 días con un único cobro transparente y sin renovaciones automáticas.',
      },
      {
        title: 'Merchant of Record autorizado: Paddle',
        body: 'El cobro, los impuestos locales y las facturas oficiales son gestionados por Paddle.com Market Limited (Paddle.com) como Merchant of Record.',
      },
      {
        title: 'Reembolso en 14 días',
        body: 'Solicita el reembolso dentro de los 14 días posteriores a la compra en support@studyinchinaatlas.com o desde tu recibo de Paddle.',
      },
      {
        title: 'Precios locales por paridad',
        body: 'En países elegibles puede aplicarse automáticamente el precio local ($14.90–$19.00) en la pasarela de pago.',
      },
    ],
    waveOneNote: 'Study in China Atlas es una plataforma SaaS 100 % autogestionada sin servicios de agencia, redacción de ensayos ni garantía de admisión. Soporte: support@studyinchinaatlas.com.',
    policyLinksLabel: 'Políticas y condiciones',
    termsLabel: 'Términos de servicio',
    privacyLabel: 'Privacidad',
    refundLabel: 'Política de reembolso',
    disclaimerLabel: 'Aviso legal',
    contactLabel: 'Soporte',
  },
}

const termsBase: Record<LaunchLocale, TermsPageCopy> = {
  en: {
    eyebrow: 'Last updated: 24 December 2026',
    title: 'Terms of Service',
    intro: 'These Terms govern your access to Study in China Atlas (studyinchinaatlas.com), including the free directory, optional AI application tools, and one-time paid digital passes operated by Hanyu Yang (Henry Yang), sole proprietor of Study in China Atlas.',
    sections: [
      {
        title: '1. Independent information service',
        paragraphs: [
          'Study in China Atlas is an independent information directory and self-application toolkit for international students. It is not affiliated with any university, government body, CSC, or scholarship agency.',
          'You remain responsible for verifying final deadlines, fees, eligibility, and visa requirements directly on the linked official university portals before applying or making payments.',
        ],
      },
      {
        title: '2. Accounts and acceptable use',
        paragraphs: [
          'Browsing universities, programs, scholarships, and cities does not require registration. Optional email code verification creates a workspace session strictly to sync your saved shortlist, reminder opt-ins, and purchased entitlements.',
          'Do not submit sensitive identity documents (passports, medical records, or financial statements) into feedback forms or unprotected text fields. Automated scraping, abuse of rate limits, or circumvention of security checks is prohibited.',
        ],
      },
      {
        title: '3. Paid digital passes & Merchant of Record',
        paragraphs: [
          'Single-School Pack ($9.90 / ¥69) and 180-Day Season Pass ($29.00 / ¥199, with automatic regional pricing where applicable) are one-time digital purchases valid for 180 days from activation, with no automatic recurring billing.',
          'All online payments, applicable taxes/VAT, and official buyer receipts are handled by Paddle.com Market Limited (Paddle.com) as authorized Merchant of Record. If you purchase a Single-School Pack first, its unused net amount is credited 100% toward a Season Pass upgrade.',
        ],
      },
      {
        title: '4. 14-day refund policy & credit revocation',
        paragraphs: [
          'If a paid pass does not meet expectations or was purchased in error, you may request a full refund within 14 days of purchase via support@studyinchinaatlas.com, the Contact page (referencing your transaction receipt), or directly through your Paddle receipt.',
          'When a refund or chargeback is processed by Paddle.com, the associated Single-School or Season Pass entitlements—and any Season Pass upgrade that relied on a refunded credit—are automatically revoked.',
        ],
      },
      {
        title: '5. No admission or scholarship guarantee',
        paragraphs: [
          'AI evaluations, eligibility checklists, and Student Reality Check digests are decision-support software aids. Neither the free tools nor any paid pass guarantees university admission, scholarship awards, dormitory allocation, or visa approval.',
        ],
      },
      {
        title: '6. Changes and contact',
        paragraphs: [
          'We may update these Terms as features or payment policies evolve. For billing, refund, privacy, or correction inquiries, email support@studyinchinaatlas.com or use the Contact page at /en/contact.',
        ],
      },
    ],
  },
  zh: {
    eyebrow: '最后更新：2026-12-24',
    title: '服务条款',
    intro: '本服务条款适用于由 Hanyu Yang（Henry Yang）个人独立运营的「中国留学指南 / Study in China Atlas」(studyinchinaatlas.com)，涵盖免费目录查询、可选 AI 匹配工具及一次性付费数字方案。',
    sections: [
      {
        title: '一、独立信息平台定位',
        paragraphs: [
          '本站为面向国际申请者的独立留学信息工具，不隶属任何高校、政府部门或奖学金评审机构，也不收取任何学校返佣。',
          '所有招生周期、学费、语言要求及签证规定均以链接所指向的大学官方公告为准，请在正式提交申请或缴费前再次核实。',
        ],
      },
      {
        title: '二、账户与合理使用',
        paragraphs: [
          '浏览院校、项目、城市与奖学金目录无需注册。仅当你使用邮箱验证码登录时，系统才会创建用于同步收藏清单、截止提醒与付费权益的工作区会话。',
          '请勿在反馈表单中上传护照、成绩单原件、体检记录等高敏感文件；禁止恶意刷取接口、绕过安全校验或批量抓取服务。',
        ],
      },
      {
        title: '三、一次性付费数字服务与收款方',
        paragraphs: [
          '「单校深度解锁包」（$9.90 / ¥69）与「180 天申请季通行证」（$29.00 / ¥199，适用地区自动匹配购买力优惠价）均为自购买起 180 天有效的一次性买断权限，不含自动续费。',
          '全部线上收款、税费计算与正式电子收据均由授权交易主体 Paddle.com Market Limited（Paddle.com）作为 Merchant of Record 负责处理。购买单校解锁包后再升级通行证时，原单校订单净实付金额可 100% 自动抵扣差价。',
        ],
      },
      {
        title: '四、14 天退款政策与权益回收',
        paragraphs: [
          '自购买之日起 14 天内，若体验未达预期或误购，你可通过 support@studyinchinaatlas.com、本站「联系与纠错」页面（附交易收据编号）或 Paddle 付款回执入口申请全额退款。',
          '经 Paddle.com 退款或拒付生效后，对应订单解锁的付费权益及基于该笔抵扣产生的升级权限将自动同步回收。',
        ],
      },
      {
        title: '五、不保证录取与资助结果',
        paragraphs: [
          'AI 顾问评估、官方条件核查清单与校内真实体验摘要仅用于辅助自主申请。无论免费功能还是任何付费工具包，均不保证院校录取、奖学金获批、宿舍分配或签证结果。',
        ],
      },
      {
        title: '六、条款变更与联系方式',
        paragraphs: [
          '随着产品与支付合规需求调整，我们可能更新本条款。如有账单、退款或数据删除问题，请发邮件至 support@studyinchinaatlas.com 或通过 /zh/contact 页面联系我们。',
        ],
      },
    ],
  },
  ru: {
    eyebrow: 'Обновлено: 24.12.2026',
    title: 'Условия использования',
    intro: 'Настоящие Условия регулируют использование независимого сервиса Study in China Atlas (studyinchinaatlas.com), принадлежащего индивидуальному предпринимателю Hanyu Yang (Henry Yang), включая бесплатный каталог и платные цифровые пакеты.',
    sections: [
      {
        title: '1. Независимый сервис',
        paragraphs: [
          'Сервис не представляет вузы, государственные органы, CSC или стипендиальные фонды.',
          'Вы обязаны самостоятельно перепроверять окончательные сроки, стоимость, требования и визовые правила на официальных порталах университетов перед подачей заявки или оплатой.',
        ],
      },
      {
        title: '2. Аккаунты и правила использования',
        paragraphs: [
          'Просмотр каталога не требует регистрации. Вход по коду email используется только для синхронизации списка, напоминаний и оплаченных доступов.',
          'Не загружайте конфиденциальные документы (паспорта, медсправки, выписки) в формы обратной связи. Автоматический парсинг, злоупотребление лимитами и обход проверок безопасности запрещены.',
        ],
      },
      {
        title: '3. Платные пакеты и оператор расчётов Paddle (MoR)',
        paragraphs: [
          'Пакет для одного вуза ($9.90) и Сезонный пропуск на 180 дней ($29.00) оплачиваются разово на 180 дней без автопродления.',
          'Все онлайн-платежи, налоги и квитанции обрабатываются авторизованным Merchant of Record Paddle.com Market Limited (Paddle.com). При переходе на Сезонный пропуск неиспользованная стоимость первого пакета засчитывается на 100%.',
        ],
      },
      {
        title: '4. Возврат в течение 14 дней',
        paragraphs: [
          'Вы можете запросить полный возврат в течение 14 дней с момента покупки по адресу support@studyinchinaatlas.com, через страницу контактов или квитанцию Paddle.',
          'При оформлении возврата или чарджбэка через Paddle.com соответствующие права доступа по пакету и апгрейду автоматически отзываются.',
        ],
      },
      {
        title: '5. Отсутствие гарантии зачисления',
        paragraphs: [
          'Ни бесплатные, ни платные инструменты не гарантируют зачисление, стипендию, общежитие или получение визы.',
        ],
      },
      {
        title: '6. Контакты',
        paragraphs: [
          'По вопросам оплаты, возвратов и данных пишите на support@studyinchinaatlas.com или обращайтесь через страницу /ru/contact.',
        ],
      },
    ],
  },
  de: {
    eyebrow: 'Stand: 24. Dezember 2026',
    title: 'Nutzungsbedingungen',
    intro: 'Diese Bedingungen regeln die Nutzung von Study in China Atlas (studyinchinaatlas.com), betrieben von Hanyu Yang (Henry Yang) als Einzelunternehmer, einschließlich des kostenlosen Verzeichnisses und optionaler kostenpflichtiger Einmalpakete.',
    sections: [
      {
        title: '1. Unabhängiges Informationsangebot',
        paragraphs: [
          'Das Projekt vertritt keine Universität, Regierung, CSC-Stelle oder Stipendienstiftung.',
          'Sie bleiben dafür verantwortlich, endgültige Fristen, Gebühren, Zulassungskriterien und Visaregeln vor einer Bewerbung oder Zahlung direkt auf den verlinkten offiziellen Hochschulseiten zu prüfen.',
        ],
      },
      {
        title: '2. Konten und zulässige Nutzung',
        paragraphs: [
          'Das Durchsuchen des Verzeichnisses erfordert kein Konto. Die optionale Anmeldung per E-Mail-Code dient ausschließlich der Synchronisierung von Merklisten, Erinnerungen und gekauften Paketen.',
          'Übermitteln Sie keine sensiblen Ausweis-, Gesundheits- oder Finanzdokumente über Feedback-Formulare. Automatisiertes Scraping, Missbrauch von Rate-Limits oder Umgehung von Sicherheitsprüfungen ist untersagt.',
        ],
      },
      {
        title: '3. Kostenpflichtige Pakete & Paddle (Merchant of Record)',
        paragraphs: [
          'Das Einzelhochschul-Paket ($9.90) und der 180-Tage-Saisonpass ($29.00) sind einmalige Käufe mit 180 Tagen Laufzeit ohne automatische Verlängerung.',
          'Alle Zahlungen, Steuern/MwSt. und Belege werden über Paddle.com Market Limited (Paddle.com) als autorisierten Merchant of Record abgewickelt; ein Einzelhochschul-Paket wird beim Upgrade zu 100 % angerechnet.',
        ],
      },
      {
        title: '4. 14-Tage-Erstattungsrichtlinie',
        paragraphs: [
          'Innerhalb von 14 Tagen nach dem Kauf können Sie über support@studyinchinaatlas.com, die Kontaktseite oder Ihren Paddle-Beleg eine volle Erstattung anfordern.',
          'Bei Erstattung oder Rückbuchung über Paddle.com erlöschen die zugehörigen Paket- und Upgrade-Freischaltungen automatisch.',
        ],
      },
      {
        title: '5. Keine Zulassungsgarantie',
        paragraphs: [
          'Weder kostenlose Funktionen noch kostenpflichtige Software-Analysen garantieren Zulassung, Stipendium oder Visum.',
        ],
      },
      {
        title: '6. Kontakt',
        paragraphs: [
          'Bei Fragen zu Abrechnung, Erstattung oder Datenschutz schreiben Sie an support@studyinchinaatlas.com oder nutzen Sie /de/contact.',
        ],
      },
    ],
  },
  fr: {
    eyebrow: 'Mise à jour : 24 décembre 2026',
    title: 'Conditions d’utilisation',
    intro: 'Les présentes Conditions régissent l’accès à Study in China Atlas (studyinchinaatlas.com), exploité à titre individuel par Hanyu Yang (Henry Yang), y compris l’annuaire gratuit et les packs numériques payants à paiement unique.',
    sections: [
      {
        title: '1. Service d’information indépendant',
        paragraphs: [
          'Ce site ne représente aucune université, aucun organisme gouvernemental, ni le CSC ou un fonds de bourses.',
          'Il vous appartient de revérifier les dates limites, frais, critères d’éligibilité et règles de visa directement sur les portails officiels des universités avant toute candidature ou paiement.',
        ],
      },
      {
        title: '2. Comptes et usage acceptable',
        paragraphs: [
          'Aucun compte n’est requis pour consulter le catalogue. La connexion facultative par code e-mail sert uniquement à synchroniser vos favoris, rappels et droits achetés.',
          'N’envoyez aucun document sensible (passeport, dossier médical ou relevé financier) dans les formulaires de contact. Le scraping automatisé, l’abus de débit ou le contournement des contrôles de sécurité est interdit.',
        ],
      },
      {
        title: '3. Packs payants et Paddle (Merchant of Record)',
        paragraphs: [
          'Le Pack 1 École ($9.90) et le Pass Saison 180 jours ($29.00) sont des achats uniques valables 180 jours sans renouvellement automatique.',
          'Paddle.com Market Limited (Paddle.com) gère les paiements, taxes applicables et reçus en qualité de Merchant of Record ; un Pack 1 École est crédité à 100 % lors du passage au Pass Saison.',
        ],
      },
      {
        title: '4. Remboursement sous 14 jours',
        paragraphs: [
          'Un remboursement intégral peut être demandé sous 14 jours via support@studyinchinaatlas.com, la page Contact ou votre reçu Paddle.',
          'Tout remboursement ou rejet de débit traité par Paddle.com entraîne la révocation automatique des accès et crédits de mise à niveau associés.',
        ],
      },
      {
        title: '5. Aucune garantie d’admission',
        paragraphs: [
          'Aucun outil gratuit ou payant ne garantit une admission, une bourse, un logement ou un visa.',
        ],
      },
      {
        title: '6. Contact',
        paragraphs: [
          'Pour toute question liée au paiement ou aux remboursements, écrivez à support@studyinchinaatlas.com ou rendez-vous sur /fr/contact.',
        ],
      },
    ],
  },
  es: {
    eyebrow: 'Última actualización: 24 de diciembre de 2026',
    title: 'Términos de servicio',
    intro: 'Estos Términos regulan el uso de Study in China Atlas (studyinchinaatlas.com), operado a título individual por Hanyu Yang (Henry Yang), incluyendo el directorio gratuito y los pases digitales opcionales de pago único.',
    sections: [
      {
        title: '1. Servicio independiente',
        paragraphs: [
          'Esta plataforma no representa a ninguna universidad, gobierno, CSC ni organismo de becas.',
          'Sigues siendo responsable de verificar plazos finales, tasas, requisitos y normas de visado directamente en los portales universitarios oficiales antes de postular o pagar.',
        ],
      },
      {
        title: '2. Cuentas y uso permitido',
        paragraphs: [
          'Explorar el directorio no requiere cuenta. El inicio de sesión opcional por código de correo sirve únicamente para sincronizar favoritos, recordatorios y pases adquiridos.',
          'No envíes documentos sensibles (pasaportes, historiales médicos o extractos financieros) en formularios de contacto. Queda prohibido el scraping automatizado, el abuso de límites o eludir controles de seguridad.',
        ],
      },
      {
        title: '3. Pases de pago único y Paddle (Merchant of Record)',
        paragraphs: [
          'El Pack 1 Universidad ($9.90) y el Pase de Temporada de 180 días ($29.00) son compras únicas válidas por 180 días sin renovación automática.',
          'Todos los pagos, impuestos aplicables y recibos son procesados por Paddle.com Market Limited (Paddle.com) como Merchant of Record; el importe neto del Pack 1 Universidad se descuenta al 100 % al mejorar al Pase de Temporada.',
        ],
      },
      {
        title: '4. Política de reembolso de 14 días',
        paragraphs: [
          'Puedes solicitar un reembolso completo dentro de los 14 días posteriores a la compra en support@studyinchinaatlas.com, en Contacto o desde tu recibo de Paddle.',
          'Los reembolsos o contracargos procesados por Paddle.com revocan automáticamente los accesos y créditos de mejora asociados.',
        ],
      },
      {
        title: '5. Sin garantía de admisión',
        paragraphs: [
          'Ni las herramientas gratuitas ni los servicios de pago garantizan admisión, beca, alojamiento ni visado.',
        ],
      },
      {
        title: '6. Contacto',
        paragraphs: [
          'Para consultas sobre cobros o reembolsos, escribe a support@studyinchinaatlas.com o visita /es/contact.',
        ],
      },
    ],
  },
}

const refundBase: Record<LaunchLocale, RefundPageCopy> = {
  en: {
    eyebrow: 'Last updated: 24 December 2026',
    title: 'Refund Policy',
    intro: 'This Refund Policy applies to all one-time digital passes sold on Study in China Atlas (studyinchinaatlas.com), operated by Hanyu Yang (Henry Yang) as sole proprietor.',
    sections: [
      {
        title: '1. 14-day refund window',
        paragraphs: [
          'You may request a full refund within 14 calendar days of purchase for any one-time digital pass, including the Single-School Pack ($9.90 USD) and the 180-Day Season Pass ($29.00 USD, or the applicable localized regional price shown at checkout).',
          'All purchases are one-time 180-day software passes with zero automatic renewals and zero recurring subscriptions.',
        ],
      },
      {
        title: '2. Authorized Merchant of Record',
        paragraphs: [
          'All online payments, applicable taxes/VAT, buyer receipts, and refunds are processed by Paddle.com Market Limited (Paddle.com), our authorized Merchant of Record.',
        ],
      },
      {
        title: '3. How to request a refund',
        paragraphs: [
          'To request a refund within 14 days, email support@studyinchinaatlas.com with your Paddle receipt or transaction ID, submit a request via /en/contact, or use the buyer support link on your Paddle receipt (paddle.net).',
          'Approved refunds are returned to your original payment method according to Paddle.com and your card issuer or bank processing timelines.',
        ],
      },
      {
        title: '4. Upgrade credit & entitlement revocation',
        paragraphs: [
          'When a refund or chargeback is processed by Paddle.com, all paid pass entitlements linked to that order are automatically revoked.',
          'If you purchased a Single-School Pack and later applied its 100% credit toward a Season Pass upgrade, refunding the original pack also revokes the upgrade entitlement that depended on that credit.',
        ],
      },
      {
        title: '5. Self-serve software scope',
        paragraphs: [
          'Study in China Atlas provides strictly self-serve admissions directory data, automated eligibility checklists, deadline alerts, and export tools. We do not offer admissions brokerage, manual writing services, or admission guarantees.',
        ],
      },
    ],
  },
  zh: {
    eyebrow: '最后更新：2026-12-24',
    title: '退款政策',
    intro: '本退款政策适用于由 Hanyu Yang（Henry Yang）个人独立运营的「中国留学指南 / Study in China Atlas」(studyinchinaatlas.com) 上的全部一次性付费数字通行证。',
    sections: [
      {
        title: '一、14 天全额退款期限',
        paragraphs: [
          '自购买之日起 14 个自然日内，你可就任意一次性数字方案申请全额退款，包括「单校深度解锁包」（$9.90 USD）与「180 天申请季通行证」（$29.00 USD，或结账时展示的对应地区购买力优惠价）。',
          '本站所有付费方案均为 180 天一次性买断数字工具，不包含自动续费或周期性订阅扣款。',
        ],
      },
      {
        title: '二、授权交易主体（Merchant of Record）',
        paragraphs: [
          '全部线上付款、适用税费/VAT 计算、正式电子收据及退款处理均由授权交易主体 Paddle.com Market Limited（Paddle.com）统一负责。',
        ],
      },
      {
        title: '三、如何申请退款',
        paragraphs: [
          '请在购买后 14 天内发送邮件至 support@studyinchinaatlas.com（附 Paddle 付款收据或交易编号）、通过 /zh/contact 提交请求，或直接通过 Paddle 付款收据上的买家支持入口（paddle.net）申请退款。',
          '退款审核通过后，款项将由 Paddle.com 按原支付渠道退回，具体到账时间取决于银行或发卡机构处理进度。',
        ],
      },
      {
        title: '四、抵扣升级与权益自动回收',
        paragraphs: [
          '经 Paddle.com 处理完成退款或发生拒付后，对应订单解锁的全部付费权益将自动回收。',
          '若你曾购买单校解锁包并将实付净额 100% 抵扣升级为申请季通行证，原单校订单退款后，依赖该笔抵扣生成的升级权益也将同步回收。',
        ],
      },
      {
        title: '五、自助软件服务定位',
        paragraphs: [
          'Study in China Atlas 仅提供 100% 自助式官源目录、自动化申请条件核查清单、截止提醒与导出工具，不提供留学中介撮合、人工代写服务或任何录取保证。',
        ],
      },
    ],
  },
  ru: {
    eyebrow: 'Обновлено: 24.12.2026',
    title: 'Политика возврата средств',
    intro: 'Настоящая Политика возврата распространяется на все разовые цифровые пакеты Study in China Atlas (studyinchinaatlas.com), принадлежащего Hanyu Yang (Henry Yang).',
    sections: [
      {
        title: '1. Срок возврата 14 дней',
        paragraphs: [
          'Вы можете запросить полный возврат в течение 14 календарных дней с даты покупки любого разового пакета: Single-School Pack ($9.90 USD) или 180-Day Season Pass ($29.00 USD либо региональная цена, указанная при оплате).',
          'Все покупки являются разовым доступом на 180 дней без автопродления и регулярных подписок.',
        ],
      },
      {
        title: '2. Авторизованный оператор расчётов (Merchant of Record)',
        paragraphs: [
          'Все онлайн-платежи, налоги/НДС, квитанции и возвраты обрабатываются Paddle.com Market Limited (Paddle.com) в качестве авторизованного Merchant of Record.',
        ],
      },
      {
        title: '3. Как запросить возврат',
        paragraphs: [
          'Напишите на support@studyinchinaatlas.com с номером квитанции или транзакции Paddle, воспользуйтесь страницей /ru/contact или ссылкой поддержки покупателей в квитанции Paddle (paddle.net).',
          'Одобренные возвраты поступают на исходный способ оплаты в сроки, установленные Paddle.com и вашим банком.',
        ],
      },
      {
        title: '4. Зачёт апгрейда и отзыв доступа',
        paragraphs: [
          'При обработке возврата или чарджбэка через Paddle.com все платные права доступа по соответствующему заказу автоматически отзываются.',
          'Если стоимость Single-School Pack была зачтена на 100% при переходе на Season Pass, возврат исходного заказа также отзывает апгрейд.',
        ],
      },
      {
        title: '5. Формат self-serve программного обеспечения',
        paragraphs: [
          'Study in China Atlas — исключительно самостоятельный SaaS-каталог и инструмент автоматической проверки требований без агентских услуг, написания текстов на заказ и гарантий зачисления.',
        ],
      },
    ],
  },
  de: {
    eyebrow: 'Stand: 24. Dezember 2026',
    title: 'Rückerstattungsrichtlinie',
    intro: 'Diese Rückerstattungsrichtlinie gilt für alle einmaligen digitalen Pakete von Study in China Atlas (studyinchinaatlas.com), betrieben von Hanyu Yang (Henry Yang).',
    sections: [
      {
        title: '1. 14-Tage-Erstattungsfrist',
        paragraphs: [
          'Sie können innerhalb von 14 Kalendertagen nach dem Kauf eine volle Erstattung für jedes Einmalpaket beantragen, einschließlich des Single-School Pack ($9.90 USD) und des 180-Day Season Pass ($29.00 USD oder des im Checkout angezeigten regionalen Preises).',
          'Alle Käufe sind einmalige 180-Tage-Zugänge ohne automatische Verlängerung oder Abonnement.',
        ],
      },
      {
        title: '2. Autorisierter Merchant of Record',
        paragraphs: [
          'Alle Online-Zahlungen, anfallenden Steuern/MwSt., Belege und Erstattungen werden von Paddle.com Market Limited (Paddle.com) als autorisiertem Merchant of Record abgewickelt.',
        ],
      },
      {
        title: '3. So beantragen Sie eine Erstattung',
        paragraphs: [
          'Senden Sie innerhalb von 14 Tagen eine E-Mail an support@studyinchinaatlas.com mit Ihrer Paddle-Beleg- oder Transaktionsnummer, nutzen Sie /de/contact oder den Support-Link auf Ihrem Paddle-Beleg (paddle.net).',
          'Genehmigte Erstattungen werden über Paddle.com gemäß den Bearbeitungszeiten Ihrer Bank auf die ursprüngliche Zahlungsmethode zurückgebucht.',
        ],
      },
      {
        title: '4. Anrechnung beim Upgrade & Widerruf von Rechten',
        paragraphs: [
          'Sobald Paddle.com eine Erstattung oder Rückbuchung verarbeitet, werden alle zugehörigen kostenpflichtigen Zugriffsrechte automatisch widerrufen.',
          'Wurde ein Single-School Pack zu 100 % auf ein Season-Pass-Upgrade angerechnet, widerruft die Erstattung des ursprünglichen Pakets auch das darauf basierende Upgrade.',
        ],
      },
      {
        title: '5. Reiner Self-Service-Softwareumfang',
        paragraphs: [
          'Study in China Atlas bietet ausschließlich Self-Service-Verzeichnisdaten, automatisierte Checklisten, Frist-Erinnerungen und Exporte – keine Vermittlungsagentur, keinen Schreibservice und keine Zulassungsgarantien.',
        ],
      },
    ],
  },
  fr: {
    eyebrow: 'Mise à jour : 24 décembre 2026',
    title: 'Politique de remboursement',
    intro: 'La présente Politique de remboursement s’applique à tous les pass numériques à paiement unique proposés sur Study in China Atlas (studyinchinaatlas.com), exploité par Hanyu Yang (Henry Yang).',
    sections: [
      {
        title: '1. Délai de remboursement de 14 jours',
        paragraphs: [
          'Vous pouvez demander un remboursement intégral dans les 14 jours calendaires suivant l’achat de tout pass unique, y compris le Single-School Pack ($9.90 USD) et le 180-Day Season Pass ($29.00 USD ou le tarif régional affiché au paiement).',
          'Tous les achats sont des accès logiciels uniques de 180 jours sans renouvellement automatique ni abonnement récurrent.',
        ],
      },
      {
        title: '2. Merchant of Record autorisé',
        paragraphs: [
          'Tous les paiements en ligne, taxes/TVA applicables, reçus acheteurs et remboursements sont traités par Paddle.com Market Limited (Paddle.com) en tant que Merchant of Record autorisé.',
        ],
      },
      {
        title: '3. Comment demander un remboursement',
        paragraphs: [
          'Envoyez un e-mail à support@studyinchinaatlas.com avec votre reçu ou identifiant de transaction Paddle, passez par /fr/contact ou utilisez le lien d’assistance figurant sur votre reçu Paddle (paddle.net).',
          'Les remboursements approuvés sont reversés sur le moyen de paiement initial selon les délais de traitement de Paddle.com et de votre banque.',
        ],
      },
      {
        title: '4. Crédit de mise à niveau et révocation des droits',
        paragraphs: [
          'Lorsqu’un remboursement ou une rétrofacturation est traité par Paddle.com, tous les droits liés à la commande sont automatiquement révoqués.',
          'Si un Single-School Pack a été crédité à 100 % vers un Season Pass, le remboursement du pack initial révoque également la mise à niveau associée.',
        ],
      },
      {
        title: '5. Périmètre logiciel en libre-service',
        paragraphs: [
          'Study in China Atlas fournit uniquement un annuaire en libre-service, des listes de contrôle automatisées, des alertes d’échéances et des exports : aucune agence d’admission, aucun service de rédaction et aucune garantie d’admission.',
        ],
      },
    ],
  },
  es: {
    eyebrow: 'Última actualización: 24 de diciembre de 2026',
    title: 'Política de reembolso',
    intro: 'Esta Política de reembolso se aplica a todos los pases digitales de pago único vendidos en Study in China Atlas (studyinchinaatlas.com), operado por Hanyu Yang (Henry Yang).',
    sections: [
      {
        title: '1. Plazo de reembolso de 14 días',
        paragraphs: [
          'Puedes solicitar un reembolso completo dentro de los 14 días naturales posteriores a la compra de cualquier pase único, incluidos Single-School Pack ($9.90 USD) y 180-Day Season Pass ($29.00 USD o el precio regional mostrado al pagar).',
          'Todas las compras son accesos únicos de 180 días sin renovaciones automáticas ni suscripciones recurrentes.',
        ],
      },
      {
        title: '2. Merchant of Record autorizado',
        paragraphs: [
          'Todos los pagos en línea, impuestos/IVA aplicables, recibos y reembolsos son procesados por Paddle.com Market Limited (Paddle.com) como Merchant of Record autorizado.',
        ],
      },
      {
        title: '3. Cómo solicitar un reembolso',
        paragraphs: [
          'Escribe a support@studyinchinaatlas.com indicando tu recibo o ID de transacción de Paddle, envía tu solicitud en /es/contact o usa el enlace de soporte al comprador en tu recibo de Paddle (paddle.net).',
          'Los reembolsos aprobados se devuelven al método de pago original según los plazos de procesamiento de Paddle.com y tu banco.',
        ],
      },
      {
        title: '4. Crédito de mejora y revocación de accesos',
        paragraphs: [
          'Cuando Paddle.com procesa un reembolso o contracargo, los derechos del pase asociados a esa orden se revocan automáticamente.',
          'Si compraste un Single-School Pack y aplicaste su crédito del 100 % para mejorar al Season Pass, el reembolso del paquete original también revoca la mejora dependiente de ese crédito.',
        ],
      },
      {
        title: '5. Alcance de software autogestionado',
        paragraphs: [
          'Study in China Atlas ofrece exclusivamente un directorio autogestionado, listas automatizadas de requisitos, alertas de plazos y exportaciones; sin servicios de agencia, redacción de ensayos ni garantías de admisión.',
        ],
      },
    ],
  },
}

export interface PricingCheckoutCopy {
  tier1IncludedInSeason: string
  tier2ActiveBadge: string
  tier2ActiveUntilTemplate: string
  tier2ActiveCta: string
  selectorEyebrow: string
  selectorTitle: string
  selectorSubtitle: string
  selectorClose: string
  searchLabel: string
  searchPlaceholder: string
  verifiedOnlyLabel: string
  universityCountTemplate: string
  verifiedCyclesTemplate: string
  verifiedCycleSingularTemplate: string
  directoryOnlyBadge: string
  cycleSelectLabel: string
  deadlineOpenLabel: string
  deadlinePrefix: string
  noCyclesTitle: string
  noCyclesNotice: string
  filterToActiveAction: string
  switchToSeasonPassAction: string
  openDirectoryAction: string
  confirmCheckoutCta: string
  processingCheckout: string
  cancelLabel: string
  noMatchingUniversities: string
  checkoutSuccessTitle: string
  checkoutSuccessBody: string
  checkoutSuccessInstantBody: string
  checkoutSuccessMatchCta: string
  checkoutSuccessUniversitiesCta: string
  checkoutFallbackLinkLabel: string
  checkoutErrorGeneric: string
  otpCheckoutTitle: string
  otpCheckoutSubtitle: string
}

const pricingCheckoutByLocale: Record<LaunchLocale, PricingCheckoutCopy> = {
  en: {
    tier1IncludedInSeason: 'Included with your active 180-Day Season Pass',
    tier2ActiveBadge: 'Active Season Pass',
    tier2ActiveUntilTemplate: 'Active until {date}',
    tier2ActiveCta: 'Open AI Match & Playbooks',
    selectorEyebrow: 'Single-School Pack',
    selectorTitle: 'Choose your target university & program cycle',
    selectorSubtitle: 'Select one verified admissions cycle to unlock unlimited Atlas AI evaluations, prerequisite gap checks, and timeline exports for 180 days.',
    selectorClose: 'Close',
    searchLabel: 'Search {schools} Chinese universities',
    searchPlaceholder: 'Search by university or city (e.g. Tsinghua, Beijing)...',
    verifiedOnlyLabel: 'Only show universities with active verified cycles',
    universityCountTemplate: '{count} universities',
    verifiedCyclesTemplate: '{count} verified cycles',
    verifiedCycleSingularTemplate: '{count} verified cycle',
    directoryOnlyBadge: 'Directory only',
    cycleSelectLabel: 'Program & admission cycle',
    deadlineOpenLabel: 'Open / rolling',
    deadlinePrefix: 'Deadline',
    noCyclesTitle: 'Free directory coverage only',
    noCyclesNotice: 'This university currently has free directory coverage only, with no active verified cycle available for the Single-School Pack.',
    filterToActiveAction: 'Show schools with active cycles',
    switchToSeasonPassAction: 'Get 180-Day Season Pass ($29)',
    openDirectoryAction: 'Open free university profile',
    confirmCheckoutCta: 'Continue to checkout',
    processingCheckout: 'Opening secure checkout…',
    cancelLabel: 'Cancel',
    noMatchingUniversities: 'No universities match your search. Try another name or clear the active-cycles filter.',
    checkoutSuccessTitle: 'Your pass is active',
    checkoutSuccessBody: 'Your payment is confirmed and your account access has been updated. You can launch deep evaluations and readiness checklists immediately.',
    checkoutSuccessInstantBody: 'Your Season Pass upgrade is active immediately using your 100% Single-School Pack credit.',
    checkoutSuccessMatchCta: 'Open AI Match',
    checkoutSuccessUniversitiesCta: 'Browse {schools} universities',
    checkoutFallbackLinkLabel: 'Open Paddle checkout',
    checkoutErrorGeneric: 'Could not start checkout right now. Please try again in a moment.',
    otpCheckoutTitle: 'Sign in to complete checkout',
    otpCheckoutSubtitle: 'Verify your email with an 8-digit code so we can link your pass to your account and open checkout automatically.',
  },
  zh: {
    tier1IncludedInSeason: '当前已激活 180 天申请季通行证，无需单独购买',
    tier2ActiveBadge: '通行证已激活',
    tier2ActiveUntilTemplate: '有效期至 {date}',
    tier2ActiveCta: '前往 AI 匹配与核查手册',
    selectorEyebrow: '单校直申精装包',
    selectorTitle: '选择目标大学与招生批次',
    selectorSubtitle: '选定 1 个已核验招生批次，即可解锁 180 天内不限次 Atlas AI 深度评估、门槛差距诊断与申请时间线导出。',
    selectorClose: '关闭',
    searchLabel: '搜索 {schools} 所中国高校',
    searchPlaceholder: '输入学校或城市名称（如：清华、北京）…',
    verifiedOnlyLabel: '仅显示当前有已核验招生批次的高校',
    universityCountTemplate: '共 {count} 所高校',
    verifiedCyclesTemplate: '{count} 个已核验批次',
    verifiedCycleSingularTemplate: '{count} 个已核验批次',
    directoryOnlyBadge: '仅公开目录',
    cycleSelectLabel: '选择具体项目与招生批次',
    deadlineOpenLabel: '滚动申请 / 开放中',
    deadlinePrefix: '截止',
    noCyclesTitle: '当前仅提供免费目录信息',
    noCyclesNotice: '该高校当前仅有免费公开目录数据，暂无可用于单校精装包解锁的已核验活跃招生批次。',
    filterToActiveAction: '筛选有活跃批次的高校',
    switchToSeasonPassAction: '改为开通 180 天通行证（¥199）',
    openDirectoryAction: '查看免费高校详情页',
    confirmCheckoutCta: '确认并前往支付',
    processingCheckout: '正在打开安全支付…',
    cancelLabel: '取消',
    noMatchingUniversities: '没有找到匹配的高校，请更换关键词或取消“仅显示有活跃批次”筛选。',
    checkoutSuccessTitle: '付费权益已生效',
    checkoutSuccessBody: '你的订单已确认，账户权益已同步刷新。现在即可前往进行深度项目评估与申请准备核查。',
    checkoutSuccessInstantBody: '已使用单校包 100% 余额抵扣并立即升级为 180 天申请季通行证。',
    checkoutSuccessMatchCta: '开始 AI 匹配评估',
    checkoutSuccessUniversitiesCta: '浏览 {schools} 所高校',
    checkoutFallbackLinkLabel: '前往 Paddle 安全结账页',
    checkoutErrorGeneric: '暂时无法拉起结账，请稍后重试。',
    otpCheckoutTitle: '验证邮箱以完成购买',
    otpCheckoutSubtitle: '输入你的邮箱获取 8 位一次性验证码，验证成功后将自动为你关联账户并打开支付页面。',
  },
  ru: {
    tier1IncludedInSeason: 'Уже включено в ваш активный Сезонный абонемент на 180 дней',
    tier2ActiveBadge: 'Абонемент активен',
    tier2ActiveUntilTemplate: 'Активен до {date}',
    tier2ActiveCta: 'Перейти к AI-подбору и плейбукам',
    selectorEyebrow: 'Пакет на 1 вуз',
    selectorTitle: 'Выберите целевой вуз и набор программы',
    selectorSubtitle: 'Выберите 1 проверенный цикл поступления, чтобы открыть безлимитные оценки Atlas AI, проверку требований и экспорт сроков на 180 дней.',
    selectorClose: 'Закрыть',
    searchLabel: 'Поиск среди {schools} вузов Китая',
    searchPlaceholder: 'Название вуза или город (напр. Цинхуа, Пекин)…',
    verifiedOnlyLabel: 'Показывать только вузы с активными проверенными наборами',
    universityCountTemplate: 'Вузов: {count}',
    verifiedCyclesTemplate: 'Проверено наборов: {count}',
    verifiedCycleSingularTemplate: 'Проверен набор: {count}',
    directoryOnlyBadge: 'Только каталог',
    cycleSelectLabel: 'Программа и цикл приёма',
    deadlineOpenLabel: 'Открытый / непрерывный набор',
    deadlinePrefix: 'Дедлайн',
    noCyclesTitle: 'Только бесплатный каталог',
    noCyclesNotice: 'Для этого вуза сейчас доступна только бесплатная информация каталога без активных проверенных наборов для Пакета на 1 вуз.',
    filterToActiveAction: 'Показать вузы с активными наборами',
    switchToSeasonPassAction: 'Взять Сезонный абонемент ($29)',
    openDirectoryAction: 'Открыть бесплатный профиль вуза',
    confirmCheckoutCta: 'Перейти к оплате',
    processingCheckout: 'Открытие безопасной оплаты…',
    cancelLabel: 'Отмена',
    noMatchingUniversities: 'Ничего не найдено. Измените запрос или снимите фильтр активных наборов.',
    checkoutSuccessTitle: 'Доступ активирован',
    checkoutSuccessBody: 'Оплата подтверждена, а права доступа обновлены. Вы можете сразу переходить к глубокому AI-разбору и чек-листам.',
    checkoutSuccessInstantBody: 'Переход на Сезонный абонемент выполнен мгновенно с полным зачётом Пакета на 1 вуз.',
    checkoutSuccessMatchCta: 'Открыть AI-подбор',
    checkoutSuccessUniversitiesCta: 'Смотреть {schools} вузов',
    checkoutFallbackLinkLabel: 'Открыть оплату Paddle',
    checkoutErrorGeneric: 'Не удалось открыть оплату. Попробуйте ещё раз через несколько секунд.',
    otpCheckoutTitle: 'Войдите для завершения оплаты',
    otpCheckoutSubtitle: 'Подтвердите email 8-значным кодом, чтобы привязать покупку к вашему профилю и сразу перейти к оплате.',
  },
  de: {
    tier1IncludedInSeason: 'Bereits in Ihrem aktiven 180-Tage Season Pass enthalten',
    tier2ActiveBadge: 'Season Pass aktiv',
    tier2ActiveUntilTemplate: 'Aktiv bis {date}',
    tier2ActiveCta: 'Zu AI-Match & Playbooks',
    selectorEyebrow: 'Einzelhochschul-Paket',
    selectorTitle: 'Zielhochschule & Bewerbungsrunde wählen',
    selectorSubtitle: 'Wählen Sie eine geprüfte Bewerbungsrunde aus, um 180 Tage lang unbegrenzte Atlas-AI-Prüfungen, Anforderungs-Checks und Zeitplan-Exporte freizuschalten.',
    selectorClose: 'Schließen',
    searchLabel: '{schools} chinesische Hochschulen durchsuchen',
    searchPlaceholder: 'Nach Hochschule oder Stadt suchen (z. B. Tsinghua, Peking)…',
    verifiedOnlyLabel: 'Nur Hochschulen mit aktiven geprüften Runden anzeigen',
    universityCountTemplate: '{count} Hochschulen',
    verifiedCyclesTemplate: '{count} geprüfte Runden',
    verifiedCycleSingularTemplate: '{count} geprüfte Runde',
    directoryOnlyBadge: 'Nur Verzeichnis',
    cycleSelectLabel: 'Studiengang & Bewerbungsrunde',
    deadlineOpenLabel: 'Offen / laufend',
    deadlinePrefix: 'Frist',
    noCyclesTitle: 'Nur kostenloses Verzeichnis',
    noCyclesNotice: 'Für diese Hochschule liegt aktuell nur ein kostenloser Verzeichniseintrag vor und keine aktive geprüfte Runde für das Einzelpaket.',
    filterToActiveAction: 'Hochschulen mit aktiven Runden zeigen',
    switchToSeasonPassAction: '180-Tage Season Pass wählen ($29)',
    openDirectoryAction: 'Kostenloses Hochschulprofil öffnen',
    confirmCheckoutCta: 'Weiter zur Kasse',
    processingCheckout: 'Sicherer Checkout wird geöffnet…',
    cancelLabel: 'Abbrechen',
    noMatchingUniversities: 'Keine passenden Hochschulen gefunden. Ändern Sie die Suche oder deaktivieren Sie den Filter.',
    checkoutSuccessTitle: 'Ihr Pass ist aktiv',
    checkoutSuccessBody: 'Ihre Zahlung wurde bestätigt und Ihr Konto aktualisiert. Sie können sofort mit den AI-Auswertungen und Checklisten starten.',
    checkoutSuccessInstantBody: 'Ihr Season-Pass-Upgrade wurde mit 100 % Anrechnung Ihres Einzelpakets sofort aktiviert.',
    checkoutSuccessMatchCta: 'AI-Match öffnen',
    checkoutSuccessUniversitiesCta: '{schools} Hochschulen ansehen',
    checkoutFallbackLinkLabel: 'Paddle-Checkout öffnen',
    checkoutErrorGeneric: 'Der Checkout konnte gerade nicht gestartet werden. Bitte versuchen Sie es gleich noch einmal.',
    otpCheckoutTitle: 'Anmelden, um den Kauf abzuschließen',
    otpCheckoutSubtitle: 'Bestätigen Sie Ihre E-Mail mit einem 8-stelligen Code, damit wir den Pass Ihrem Konto zuordnen und den Checkout direkt öffnen können.',
  },
  fr: {
    tier1IncludedInSeason: 'Déjà inclus dans votre Pass Saison 180 jours actif',
    tier2ActiveBadge: 'Pass Saison actif',
    tier2ActiveUntilTemplate: 'Actif jusqu’au {date}',
    tier2ActiveCta: 'Ouvrir AI Match et Playbooks',
    selectorEyebrow: 'Pack 1 Université',
    selectorTitle: 'Choisissez votre université et session cible',
    selectorSubtitle: 'Sélectionnez une session d’admission vérifiée pour débloquer pendant 180 jours les évaluations Atlas AI illimitées, les contrôles de prérequis et les exports.',
    selectorClose: 'Fermer',
    searchLabel: 'Rechercher parmi {schools} universités chinoises',
    searchPlaceholder: 'Filtrer par université ou ville (ex. Tsinghua, Pékin)…',
    verifiedOnlyLabel: 'Afficher uniquement les universités avec sessions vérifiées actives',
    universityCountTemplate: '{count} universités',
    verifiedCyclesTemplate: '{count} sessions vérifiées',
    verifiedCycleSingularTemplate: '{count} session vérifiée',
    directoryOnlyBadge: 'Annuaire seul',
    cycleSelectLabel: 'Programme et session d’admission',
    deadlineOpenLabel: 'Ouvert / continu',
    deadlinePrefix: 'Échéance',
    noCyclesTitle: 'Couverture annuaire gratuite uniquement',
    noCyclesNotice: 'Cette université dispose actuellement uniquement d’une fiche annuaire gratuite, sans session vérifiée active pour le Pack 1 Université.',
    filterToActiveAction: 'Afficher les écoles avec sessions actives',
    switchToSeasonPassAction: 'Choisir le Pass Saison 180 jours ($29)',
    openDirectoryAction: 'Ouvrir la fiche université gratuite',
    confirmCheckoutCta: 'Continuer vers le paiement',
    processingCheckout: 'Ouverture du paiement sécurisé…',
    cancelLabel: 'Annuler',
    noMatchingUniversities: 'Aucune université ne correspond à votre recherche. Modifiez le filtre ou essayez un autre nom.',
    checkoutSuccessTitle: 'Votre pass est activé',
    checkoutSuccessBody: 'Votre paiement est confirmé et vos accès ont été mis à jour. Vous pouvez démarrer vos évaluations et listes de contrôle dès maintenant.',
    checkoutSuccessInstantBody: 'Votre passage au Pass Saison est actif immédiatement grâce au crédit à 100 % de votre Pack 1 Université.',
    checkoutSuccessMatchCta: 'Ouvrir AI Match',
    checkoutSuccessUniversitiesCta: 'Parcourir les {schools} universités',
    checkoutFallbackLinkLabel: 'Ouvrir le paiement Paddle',
    checkoutErrorGeneric: 'Impossible de lancer le paiement pour le moment. Veuillez réessayer.',
    otpCheckoutTitle: 'Connectez-vous pour finaliser le paiement',
    otpCheckoutSubtitle: 'Vérifiez votre e-mail avec un code à 8 chiffres afin d’associer votre pass à votre compte et d’ouvrir le paiement automatiquement.',
  },
  es: {
    tier1IncludedInSeason: 'Incluido en tu Pase de Temporada de 180 días activo',
    tier2ActiveBadge: 'Pase de Temporada activo',
    tier2ActiveUntilTemplate: 'Activo hasta {date}',
    tier2ActiveCta: 'Ir a AI Match y Playbooks',
    selectorEyebrow: 'Pack 1 Universidad',
    selectorTitle: 'Elige tu universidad y convocatoria objetivo',
    selectorSubtitle: 'Selecciona una convocatoria verificada para desbloquear durante 180 días evaluaciones ilimitadas con Atlas AI, análisis de requisitos y exportación de plazos.',
    selectorClose: 'Cerrar',
    searchLabel: 'Buscar entre {schools} universidades chinas',
    searchPlaceholder: 'Filtrar por universidad o ciudad (ej. Tsinghua, Pekín)…',
    verifiedOnlyLabel: 'Mostrar solo universidades con convocatorias verificadas activas',
    universityCountTemplate: '{count} universidades',
    verifiedCyclesTemplate: '{count} convocatorias verificadas',
    verifiedCycleSingularTemplate: '{count} convocatoria verificada',
    directoryOnlyBadge: 'Solo directorio',
    cycleSelectLabel: 'Programa y convocatoria de admisión',
    deadlineOpenLabel: 'Abierta / continua',
    deadlinePrefix: 'Fecha límite',
    noCyclesTitle: 'Solo cobertura gratuita de directorio',
    noCyclesNotice: 'Esta universidad solo tiene cobertura gratuita de directorio en este momento y no cuenta con una convocatoria verificada activa para el Pack 1 Universidad.',
    filterToActiveAction: 'Ver universidades con convocatorias activas',
    switchToSeasonPassAction: 'Elegir Pase de Temporada 180 días ($29)',
    openDirectoryAction: 'Abrir perfil gratuito de la universidad',
    confirmCheckoutCta: 'Continuar al pago',
    processingCheckout: 'Abriendo pago seguro…',
    cancelLabel: 'Cancelar',
    noMatchingUniversities: 'Ninguna universidad coincide con tu búsqueda. Prueba otro nombre o desactiva el filtro.',
    checkoutSuccessTitle: 'Tu pase está activo',
    checkoutSuccessBody: 'Tu pago se ha confirmado y tus accesos ya están actualizados. Puedes comenzar tus evaluaciones y listas de verificación ahora mismo.',
    checkoutSuccessInstantBody: 'Tu mejora al Pase de Temporada ya está activa de inmediato usando el crédito del 100 % de tu Pack 1 Universidad.',
    checkoutSuccessMatchCta: 'Abrir AI Match',
    checkoutSuccessUniversitiesCta: 'Explorar {schools} universidades',
    checkoutFallbackLinkLabel: 'Abrir pago de Paddle',
    checkoutErrorGeneric: 'No se pudo iniciar el pago en este momento. Inténtalo de nuevo en unos segundos.',
    otpCheckoutTitle: 'Inicia sesión para completar el pago',
    otpCheckoutSubtitle: 'Verifica tu correo con un código de 8 dígitos para vincular el pase a tu cuenta y abrir el pago automáticamente.',
  },
}

/** Return localized public Pricing page copy merged with canonical paywall prices/features. */
export function getPricingPageCopy(locale: LaunchLocale, publicCount?: number) {
  const base = pricingBase[locale]
  return {
    ...base,
    freeTier: { ...base.freeTier, features: base.freeTier.features.map(value => schoolCount(value, publicCount)) },
    paywall: getBillingPlaybookCopy(locale).paywall,
  }
}

/** Return localized direct-checkout and school-selector UI copy for /{locale}/pricing. */
export function getPricingCheckoutCopy(locale: LaunchLocale, publicCount?: number): PricingCheckoutCopy {
  const base = pricingCheckoutByLocale[locale]
  return {
    ...base,
    searchLabel: schoolCount(base.searchLabel, publicCount),
    checkoutSuccessUniversitiesCta: schoolCount(base.checkoutSuccessUniversitiesCta, publicCount),
  }
}

function schoolCount(template: string, total?: number) {
  return total === undefined
    ? template.replace(/\{schools\} 所?/g, '').trim()
    : template.replace('{schools}', String(total))
}

/** Return localized public Terms of Service page copy. */
export function getTermsPageCopy(locale: LaunchLocale): TermsPageCopy {
  return termsBase[locale]
}

/** Return localized public Refund Policy page copy. */
export function getRefundPageCopy(locale: LaunchLocale): RefundPageCopy {
  return refundBase[locale]
}
