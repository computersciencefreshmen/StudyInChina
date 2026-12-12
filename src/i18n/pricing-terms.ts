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
    intro: 'Browse every university, program, city, and scholarship free forever. Upgrade only if you want deeper Atlas AI evaluations, CV-grounded drafts, and Student Reality Check playbooks.',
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
        body: 'Checkout, card/PayPal/local payments, VAT/sales tax calculation, and official invoices are processed by Paddle.com.',
      },
      {
        title: '14-day refund guarantee',
        body: 'Request a refund within 14 days of purchase via the Contact page or your Paddle receipt; approved refunds revoke paid credits.',
      },
      {
        title: 'Local purchasing-power pricing',
        body: 'Eligible regions automatically receive local Season Pass pricing ($14.90–$19.00) inside Paddle checkout.',
      },
    ],
    waveOneNote: 'Optional human review tiers ($49 Shortlist Audit, $79 Eligibility Map, $99 CSC Document Audit, and $699–$999 Done-With-You Sprint) are listed transparently above with zero admission guarantees.',
    policyLinksLabel: 'Billing & legal policies',
    termsLabel: 'Terms of Service',
    privacyLabel: 'Privacy Policy',
    disclaimerLabel: 'Disclaimer & Refund Policy',
    contactLabel: 'Contact Support',
  },
  zh: {
    eyebrow: '透明一次性定价 · 无自动续费',
    title: '目录永久免费，按需解锁深度 AI 申请工具包',
    intro: '全部中国高校目录、招生项目、奖学金与官网链接永久免费查询。仅当你需要更多 Atlas AI 深度评估、简历定制文书草稿与校内真实体验手册时再按需升级。',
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
        title: 'Paddle 官方结算与发票',
        body: '线上支付、多币种/税费计算与正式电子收据由授权支付服务商 Paddle.com 统一处理。',
      },
      {
        title: '14 天退款保障',
        body: '购买后 14 天内可通过联系页面或 Paddle 收据申请退款；退款完成后对应付费权限将自动回收。',
      },
      {
        title: '地区购买力优惠',
        body: '符合条件的国家/地区在 Paddle 结账页将自动应用本地 Season Pass 价格（$14.90–$19.00）。',
      },
    ],
    waveOneNote: '可选的人工深度复核服务（$49 选校报告、$79 资格诊断、$99 CSC 文书核查与 $699–$999 全程陪跑）均在上方公开标价，完全不涉及任何“保录取”或暗箱承诺。',
    policyLinksLabel: '支付条款与相关声明',
    termsLabel: '服务条款',
    privacyLabel: '隐私政策',
    disclaimerLabel: '免责声明与退款政策',
    contactLabel: '联系支持',
  },
  ru: {
    eyebrow: 'Прозрачные тарифы · Без автопродления',
    title: 'Бесплатный каталог и опциональные AI-наборы для поступления',
    intro: 'Доступ ко всем вузам, программам, городам и стипендиям всегда бесплатный. Оплачивайте только при необходимости углублённой AI-оценки и руководств.',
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
        title: 'Официальный оператор Paddle',
        body: 'Оплата, расчёт налогов (НДС) и квитанции обрабатываются авторизованным провайдером Paddle.com.',
      },
      {
        title: 'Гарантия возврата 14 дней',
        body: 'Запросите возврат в течение 14 дней через страницу контактов или квитанцию Paddle; после возврата платный доступ отзывается.',
      },
      {
        title: 'Региональные цены',
        body: 'Для поддерживаемых стран на этапе оплаты Paddle автоматически применяется льготная цена ($14.90–$19.00).',
      },
    ],
    waveOneNote: 'Опциональная ручная проверка и сопровождение ($49–$99 и $699–$999) открыты в разделе выше по фиксированной цене и без гарантий зачисления.',
    policyLinksLabel: 'Условия и правовая информация',
    termsLabel: 'Условия использования',
    privacyLabel: 'Политика конфиденциальности',
    disclaimerLabel: 'Отказ от ответственности и возврат',
    contactLabel: 'Поддержка',
  },
  de: {
    eyebrow: 'Transparente Preise · Kein Abo',
    title: 'Kostenloses Verzeichnis, optionale AI-Bewerbungspakete',
    intro: 'Alle Universitäten, Studiengänge, Städte und Stipendien sind dauerhaft kostenlos nutzbar. Zahlen Sie nur bei Bedarf für vertiefte AI-Analysen und Leitfäden.',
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
        title: 'Autorisierter Zahlungsabwickler Paddle',
        body: 'Zahlungsabwicklung, lokale Steuern (MwSt.) und Belege erfolgen über Paddle.com als Merchant of Record.',
      },
      {
        title: '14-Tage-Erstattungsrichtlinie',
        body: 'Erstattungen können innerhalb von 14 Tagen über die Kontaktseite oder den Paddle-Beleg beantragt werden; danach erlöschen die Credits.',
      },
      {
        title: 'Regionale Kaufkraftpreise',
        body: 'In berechtigten Ländern wird der reduzierte Season-Pass-Preis ($14.90–$19.00) automatisch im Paddle-Checkout angezeigt.',
      },
    ],
    waveOneNote: 'Optionale manuelle Prüf- und Begleitpakete ($49–$99 und $699–$999) stehen oben transparent und ohne Zulassungsgarantie zur Verfügung.',
    policyLinksLabel: 'Richtlinien & Bedingungen',
    termsLabel: 'Nutzungsbedingungen',
    privacyLabel: 'Datenschutz',
    disclaimerLabel: 'Haftungsausschluss & Erstattung',
    contactLabel: 'Kontakt & Support',
  },
  fr: {
    eyebrow: 'Tarifs transparents · Sans renouvellement auto',
    title: 'Catalogue gratuit, packs IA facultatifs',
    intro: 'Consultez gratuitement l’ensemble des universités, programmes, villes et bourses. Payez uniquement si vous souhaitez des évaluations approfondies et des dossiers guidés.',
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
        title: 'Prestataire officiel Paddle',
        body: 'Le paiement, le calcul des taxes locales et les reçus officiels sont gérés par Paddle.com.',
      },
      {
        title: 'Remboursement sous 14 jours',
        body: 'Demandez un remboursement dans les 14 jours via la page Contact ou votre reçu Paddle ; les accès associés sont alors révoqués.',
      },
      {
        title: 'Tarification adaptée au pouvoir d’achat',
        body: 'Les pays éligibles bénéficient automatiquement du tarif local ($14.90–$19.00) lors du paiement Paddle.',
      },
    ],
    waveOneNote: 'Les services d’accompagnement humain ($49–$99 et $699–$999) sont présentés ci-dessus en toute transparence et sans garantie d’admission.',
    policyLinksLabel: 'Conditions et politiques',
    termsLabel: 'Conditions d’utilisation',
    privacyLabel: 'Confidentialité',
    disclaimerLabel: 'Avertissement et remboursement',
    contactLabel: 'Contacter le support',
  },
  es: {
    eyebrow: 'Precios transparentes · Sin renovación automática',
    title: 'Directorio gratuito y paquetes opcionales de IA',
    intro: 'Consulta gratis todas las universidades, programas, ciudades y becas. Paga solo si necesitas evaluaciones profundas y guías personalizadas de solicitud.',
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
        title: 'Procesamiento oficial con Paddle',
        body: 'El cobro, los impuestos locales y las facturas oficiales son gestionados por Paddle.com.',
      },
      {
        title: 'Reembolso en 14 días',
        body: 'Solicita el reembolso dentro de los 14 días posteriores a la compra en Contacto o desde tu recibo de Paddle.',
      },
      {
        title: 'Precios locales por paridad',
        body: 'En países elegibles se aplica automáticamente el precio local ($14.90–$19.00) en la pasarela de Paddle.',
      },
    ],
    waveOneNote: 'Los servicios opcionales de revisión humana ($49–$99 y $699–$999) se solicitan arriba de forma transparente y sin garantía de admisión.',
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
    intro: 'These Terms govern your access to Study in China Atlas (studyinchinaatlas.com), including the free directory, optional AI application tools, and one-time paid digital passes operated by Henry Yang.',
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
          'All online payments, applicable taxes/VAT, and official buyer receipts are handled by Paddle.com Market Limited (Merchant of Record). If you purchase a Single-School Pack first, its unused net amount is credited 100% toward a Season Pass upgrade.',
        ],
      },
      {
        title: '4. 14-day refund policy & credit revocation',
        paragraphs: [
          'If a paid pass does not meet expectations or was purchased in error, you may request a full refund within 14 days of purchase via the Contact page (referencing your transaction receipt) or directly through Paddle support.',
          'When a refund or chargeback is processed by Paddle, the associated Single-School or Season Pass entitlements—and any Season Pass upgrade that relied on a refunded credit—are automatically revoked.',
        ],
      },
      {
        title: '5. No admission or scholarship guarantee',
        paragraphs: [
          'AI evaluations, document draft outlines, and Student Reality Check digests are decision-support aids. Neither the free tools nor any paid pass or optional human review service guarantees university admission, scholarship awards, dormitory allocation, or visa approval.',
        ],
      },
      {
        title: '6. Changes and contact',
        paragraphs: [
          'We may update these Terms as features or payment policies evolve. For billing, refund, privacy, or correction inquiries, use the Contact page at /en/contact.',
        ],
      },
    ],
  },
  zh: {
    eyebrow: '最后更新：2026-12-07',
    title: '服务条款',
    intro: '本服务条款适用于由 Henry Yang 独立维护的「中国留学指南 / Study in China Atlas」(studyinchinaatlas.com)，涵盖免费目录查询、可选 AI 匹配工具及一次性付费数字方案。',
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
          '全部线上收款、税费计算与正式电子收据均由授权交易方 Paddle.com 负责处理。购买单校解锁包后再升级通行证时，原单校订单净实付金额可 100% 自动抵扣差价。',
        ],
      },
      {
        title: '四、14 天退款政策与权益回收',
        paragraphs: [
          '自购买之日起 14 天内，若体验未达预期或误购，你可通过本站「联系与纠错」页面（附交易收据编号）或 Paddle 付款回执中的入口申请全额退款。',
          '退款或拒付生效后，对应订单解锁的付费权益及基于该笔抵扣产生的升级权限将自动同步回收。',
        ],
      },
      {
        title: '五、不保证录取与资助结果',
        paragraphs: [
          'AI 顾问评估、文书草稿与校内真实体验摘要仅用于辅助自主申请。无论免费功能还是任何付费服务，均不保证院校录取、奖学金获批、宿舍分配或签证结果。',
        ],
      },
      {
        title: '六、条款变更与联系方式',
        paragraphs: [
          '随着产品与支付合规需求调整，我们可能更新本条款。如有账单、退款或数据删除问题，请通过 /zh/contact 页面联系我们。',
        ],
      },
    ],
  },
  ru: {
    eyebrow: 'Обновлено: 07.12.2026',
    title: 'Условия использования',
    intro: 'Настоящие Условия регулируют использование независимого сервиса Study in China Atlas (studyinchinaatlas.com), включая бесплатный каталог и платные цифровые пакеты.',
    sections: [
      {
        title: '1. Независимый сервис',
        paragraphs: [
          'Сервис не представляет вузы, государственные органы или стипендиальные фонды. Официальные объявления университетов всегда имеют приоритет.',
        ],
      },
      {
        title: '2. Аккаунты и правила использования',
        paragraphs: [
          'Просмотр каталога не требует регистрации. Вход по коду email используется только для синхронизации списка, напоминаний и оплаченных доступов.',
        ],
      },
      {
        title: '3. Платные пакеты и оператор Paddle',
        paragraphs: [
          'Пакет для одного вуза ($9.90) и Сезонный пропуск на 180 дней ($29.00) оплачиваются разово без автопродления через Paddle.com (Merchant of Record). При апгрейде стоимость первого пакета засчитывается на 100%.',
        ],
      },
      {
        title: '4. Возврат в течение 14 дней',
        paragraphs: [
          'Вы можете запросить возврат в течение 14 дней с момента покупки через страницу контактов или квитанцию Paddle. При возврате или чарджбэке соответствующие платные права доступа автоматически отзываются.',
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
          'По вопросам оплаты, возвратов и данных обращайтесь через страницу /ru/contact.',
        ],
      },
    ],
  },
  de: {
    eyebrow: 'Stand: 7. Dezember 2026',
    title: 'Nutzungsbedingungen',
    intro: 'Diese Bedingungen regeln die Nutzung von Study in China Atlas (studyinchinaatlas.com) einschließlich des kostenlosen Verzeichnisses und optionaler kostenpflichtiger Einmalpakete.',
    sections: [
      {
        title: '1. Unabhängiges Informationsangebot',
        paragraphs: [
          'Das Projekt vertritt keine Universität, Regierung oder Stipendienstelle. Offizielle Hochschulseiten haben stets Vorrang.',
        ],
      },
      {
        title: '2. Konten und zulässige Nutzung',
        paragraphs: [
          'Das Durchsuchen des Verzeichnisses erfordert kein Konto. Die optionale Anmeldung per E-Mail-Code dient ausschließlich der Synchronisierung von Merklisten, Erinnerungen und gekauften Paketen.',
        ],
      },
      {
        title: '3. Kostenpflichtige Pakete & Paddle',
        paragraphs: [
          'Das Einzelhochschul-Paket ($9.90) und der 180-Tage-Saisonpass ($29.00) sind einmalige Käufe mit 180 Tagen Laufzeit ohne automatische Verlängerung. Die Abwicklung als Merchant of Record übernimmt Paddle.com; ein Einzelhochschul-Paket wird beim Upgrade zu 100 % angerechnet.',
        ],
      },
      {
        title: '4. 14-Tage-Erstattungsrichtlinie',
        paragraphs: [
          'Innerhalb von 14 Tagen nach dem Kauf können Sie über die Kontaktseite oder den Paddle-Beleg eine Erstattung anfordern. Bei Erstattung oder Rückbuchung erlöschen die zugehörigen Freischaltungen automatisch.',
        ],
      },
      {
        title: '5. Keine Zulassungsgarantie',
        paragraphs: [
          'Weder kostenlose Funktionen noch kostenpflichtige Analysen oder Wartelisten garantieren Zulassung, Stipendium oder Visum.',
        ],
      },
      {
        title: '6. Kontakt',
        paragraphs: [
          'Bei Fragen zu Abrechnung, Erstattung oder Datenschutz nutzen Sie bitte /de/contact.',
        ],
      },
    ],
  },
  fr: {
    eyebrow: 'Mise à jour : 7 décembre 2026',
    title: 'Conditions d’utilisation',
    intro: 'Les présentes Conditions régissent l’accès à Study in China Atlas (studyinchinaatlas.com), y compris l’annuaire gratuit et les packs numériques payants à paiement unique.',
    sections: [
      {
        title: '1. Service d’information indépendant',
        paragraphs: [
          'Ce site ne représente aucune université ni aucun organisme gouvernemental. Les avis officiels des établissements priment toujours.',
        ],
      },
      {
        title: '2. Comptes et usage acceptable',
        paragraphs: [
          'Aucun compte n’est requis pour consulter le catalogue. La connexion facultative par code e-mail sert uniquement à synchroniser vos favoris, rappels et droits achetés.',
        ],
      },
      {
        title: '3. Packs payants et Paddle',
        paragraphs: [
          'Le Pack 1 École ($9.90) et le Pass Saison 180 jours ($29.00) sont des achats uniques valables 180 jours sans renouvellement automatique. Paddle.com intervient en qualité de Merchant of Record ; un Pack 1 École est crédité à 100 % lors du passage au Pass Saison.',
        ],
      },
      {
        title: '4. Remboursement sous 14 jours',
        paragraphs: [
          'Un remboursement peut être demandé sous 14 jours via la page Contact ou votre reçu Paddle. Tout remboursement ou rejet de débit entraîne la révocation automatique des accès associés.',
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
          'Pour toute question liée au paiement ou aux remboursements, rendez-vous sur /fr/contact.',
        ],
      },
    ],
  },
  es: {
    eyebrow: 'Última actualización: 7 de diciembre de 2026',
    title: 'Términos de servicio',
    intro: 'Estos Términos regulan el uso de Study in China Atlas (studyinchinaatlas.com), incluyendo el directorio gratuito y los pases digitales opcionales de pago único.',
    sections: [
      {
        title: '1. Servicio independiente',
        paragraphs: [
          'Esta plataforma no representa a ninguna universidad, gobierno u organismo de becas. La información oficial publicada por cada universidad prevalece siempre.',
        ],
      },
      {
        title: '2. Cuentas y uso permitido',
        paragraphs: [
          'Explorar el directorio no requiere cuenta. El inicio de sesión opcional por código de correo sirve únicamente para sincronizar favoritos, recordatorios y pases adquiridos.',
        ],
      },
      {
        title: '3. Pases de pago único y Paddle',
        paragraphs: [
          'El Pack 1 Universidad ($9.90) y el Pase de Temporada de 180 días ($29.00) son compras únicas sin renovación automática procesadas por Paddle.com como Merchant of Record. El importe neto del Pack 1 Universidad se descuenta al 100 % al mejorar al Pase de Temporada.',
        ],
      },
      {
        title: '4. Política de reembolso de 14 días',
        paragraphs: [
          'Puedes solicitar un reembolso completo dentro de los 14 días posteriores a la compra desde Contacto o tu recibo de Paddle. Los reembolsos o contracargos revocan automáticamente los accesos asociados.',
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
          'Para consultas sobre cobros o reembolsos, visita /es/contact.',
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
