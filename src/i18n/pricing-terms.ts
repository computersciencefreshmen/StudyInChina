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
  disclaimerLabel: string
  contactLabel: string
}

export interface TermsPageCopy {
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
        'Full access to 285+ Chinese universities, official links, deadlines, and scholarships',
        'Local browser CV reading (on-device OCR) and baseline program matching',
        '1 anonymous AI Agent evaluation + 2 additional free evaluations after email code sign-in',
        'No ads, no university commission kickbacks, and 1-click account export or deletion',
      ],
      cta: 'Start free matching',
    },
    featuredBadge: 'Most popular · 100% upgrade credit',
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
    disclaimerLabel: 'Disclaimer & Refund Policy',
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
        '免费查询 285+ 所中国高校、官方招生入口、截止窗口与奖学金目录',
        '本机浏览器简历解析（内置本地 OCR，原始简历文件不上传第三方）',
        '免登录体验 1 次 + 邮箱验证码登录后再免费解锁 2 次 Atlas AI 深度评估',
        '零广告、零院校返佣，支持一键导出或彻底注销同步账户',
      ],
      cta: '免费开始匹配',
    },
    featuredBadge: '最受欢迎 · 首单 100% 抵扣升级',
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
    disclaimerLabel: '免责声明与退款政策',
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
        'Полный доступ к 285+ вузам Китая, официальным ссылкам, срокам и стипендиям',
        'Локальное чтение резюме и OCR прямо в браузере без загрузки исходного файла',
        '1 оценка AI-агента без входа + ещё 2 бесплатные оценки после входа по коду email',
        'Без рекламы и комиссий вузов; удаление аккаунта и данных в один клик',
      ],
      cta: 'Начать бесплатно',
    },
    featuredBadge: 'Популярный выбор · Зачёт 100% оплаты',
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
    disclaimerLabel: 'Отказ от ответственности и возврат',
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
        'Voller Zugriff auf 285+ chinesische Hochschulen, offizielle Links, Fristen und Stipendien',
        'Lokale Lebenslauf-Erkennung (OCR im Browser), Ihre Originaldatei bleibt auf Ihrem Gerät',
        '1 anonyme AI-Auswertung + 2 weitere kostenlose Auswertungen nach E-Mail-Code',
        'Keine Werbung, keine Hochschulprovisionen, jederzeit löschbares Konto',
      ],
      cta: 'Kostenlos starten',
    },
    featuredBadge: 'Beliebteste Wahl · 100 % Anrechnung',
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
    disclaimerLabel: 'Haftungsausschluss & Erstattung',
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
        'Accès complet à 285+ universités chinoises, liens officiels, dates et bourses',
        'Lecture locale du CV (OCR sur appareil) : votre fichier reste sur votre navigateur',
        '1 évaluation IA sans compte + 2 évaluations gratuites après vérification par e-mail',
        'Zéro publicité, zéro commission universitaire, suppression du compte en un clic',
      ],
      cta: 'Commencer gratuitement',
    },
    featuredBadge: 'Le plus choisi · Crédit 100 % déduit',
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
    disclaimerLabel: 'Avertissement et remboursement',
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
        'Acceso total a 285+ universidades chinas, enlaces oficiales, plazos y becas',
        'Lectura local de CV (OCR en tu dispositivo) sin subir tu archivo original',
        '1 evaluación con Agente IA sin registro + 2 evaluaciones gratis tras verificar tu correo',
        'Sin anuncios ni comisiones universitarias; elimina tu cuenta con un clic',
      ],
      cta: 'Empezar gratis',
    },
    featuredBadge: 'Más elegido · 100 % acumulable',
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
    disclaimerLabel: 'Aviso legal y reembolsos',
    contactLabel: 'Soporte',
  },
}

const termsBase: Record<LaunchLocale, TermsPageCopy> = {
  en: {
    eyebrow: 'Last updated: 7 December 2026',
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
    eyebrow: '最后更新：2026-12-07',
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
    eyebrow: 'Обновлено: 07.12.2026',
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
    eyebrow: 'Stand: 7. Dezember 2026',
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
    eyebrow: 'Mise à jour : 7 décembre 2026',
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
    eyebrow: 'Última actualización: 7 de diciembre de 2026',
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

/** Return localized public Pricing page copy merged with canonical paywall prices/features. */
export function getPricingPageCopy(locale: LaunchLocale) {
  return {
    ...pricingBase[locale],
    paywall: getBillingPlaybookCopy(locale).paywall,
  }
}

/** Return localized public Terms of Service page copy. */
export function getTermsPageCopy(locale: LaunchLocale): TermsPageCopy {
  return termsBase[locale]
}
