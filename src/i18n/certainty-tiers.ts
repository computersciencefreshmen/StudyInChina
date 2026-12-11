import type { LaunchLocale } from './config'
import type { CertaintyTierId } from '@/lib/billing/certainty-tiers'

export interface CertaintyTierCardCopy {
  badge: string
  title: string
  cadenceLabel: string
  summary: string
  deliverables: string[]
  ctaLabel: string
}

export interface CertaintyTiersCopy {
  eyebrow: string
  title: string
  description: string
  complianceTitle: string
  complianceNoGuarantee: string
  complianceOfficialFree: string
  tiers: Record<CertaintyTierId, CertaintyTierCardCopy>
  form: {
    selectedLabel: string
    emailLabel: string
    emailPlaceholder: string
    targetLabel: string
    targetPlaceholder: string
    notesLabel: string
    notesPlaceholder: string
    consentNoGuaranteeLabel: string
    submitLabel: string
    submittingLabel: string
    closeLabel: string
    successMessage: string
    checkoutLinkLabel: string
    errorMessage: string
    consentRequiredHint: string
  }
}

export const certaintyTiersCopyByLocale: Record<LaunchLocale, CertaintyTiersCopy> = {
  en: {
    eyebrow: 'Decision Certainty Add-Ons · Human Review & Strategy',
    title: 'Productized certainty packages for high-stakes applications',
    description:
      'Optional human-verified planning, 1v1 strategy, and pre-submission document audits built on our official-source directory. Every package is strictly editorial and advisory.',
    complianceTitle: 'Mandatory applicant protection notice',
    complianceNoGuarantee: 'No admission or scholarship guarantee.',
    complianceOfficialFree:
      'Official CSC applications on campuschina.org are 100% free ($0); Atlas provides independent decision verification and editorial review, never paid proxy submission.',
    tiers: {
      certainty_shortlist_report: {
        badge: '48h delivery · Fixed $49',
        title: 'Shortlist Report',
        cadenceLabel: 'Delivered within 48 hours',
        summary: 'Verified program shortlist tailored to your academic background, budget, and language readiness.',
        deliverables: [
          '3–5 verified target programs + 1 safe backup track with direct .edu.cn links',
          'Verified official source URLs, deadlines, and tuition benchmarks',
          'Personal HSK, CSCA subject, and budget gap verification matrix',
        ],
        ctaLabel: 'Request Shortlist Report ($49)',
      },
      certainty_consult_1v1: {
        badge: 'Live session · Fixed $79',
        title: '1v1 Strategy Consult',
        cadenceLabel: '45-minute live video consult',
        summary: 'Focused route planning to avoid wasted Type B slots, wrong Agency Numbers, and budget surprises.',
        deliverables: [
          'CSC Type A vs. Type B decision check and single-slot risk review',
          'Official 5-digit Agency Number verification guide for target schools',
          'City living-cost comparison and personalized application timeline',
        ],
        ctaLabel: 'Book 1v1 Consult ($79)',
      },
      certainty_csc_review: {
        badge: 'Most chosen · Fixed $99',
        title: 'CSC Application Review',
        cadenceLabel: '72h editorial audit before submission',
        summary: 'Comprehensive pre-submission audit before you submit your own $0 application on campuschina.org.',
        deliverables: [
          'Line-by-line audit of your Study Plan / Research Proposal clarity',
          'Targeted professor outreach email drafts aligned to department scope',
          'Agency Number, HSK, and CSCA eligibility compliance checklist',
        ],
        ctaLabel: 'Request CSC Review ($99)',
      },
      certainty_csc_coaching: {
        badge: 'Full cycle · $699–$999',
        title: 'CSC Full-Cycle Coaching',
        cadenceLabel: 'Multi-week guided prep',
        summary: 'Structured multi-week advisory from shortlist confirmation to final direct portal submission.',
        deliverables: [
          'Guided multi-week preparation milestones and deadline tracking',
          'Supervisor outreach strategy and iterative Study Plan feedback',
          'Written contract explicitly states zero admission guarantee and $0 direct portal submission',
        ],
        ctaLabel: 'Inquire for Coaching ($699–$999)',
      },
    },
    form: {
      selectedLabel: 'Selected package',
      emailLabel: 'Your email address',
      emailPlaceholder: 'applicant@example.com',
      targetLabel: 'Target degree, track, or universities (optional)',
      targetPlaceholder: 'e.g. Master CS · CSC Type B · Tsinghua / ZJU',
      notesLabel: 'Timeline or key questions (optional)',
      notesPlaceholder: 'Share your intended intake (e.g. 2027 Autumn), HSK/IELTS status, or questions.',
      consentNoGuaranteeLabel:
        'I understand and agree: this service provides zero admission or scholarship guarantee, and official CSC applications on campuschina.org are 100% free ($0) submitted directly by me.',
      submitLabel: 'Submit request',
      submittingLabel: 'Submitting...',
      closeLabel: 'Cancel',
      successMessage: 'Request recorded! We sent confirmation details and next steps for your selected package.',
      checkoutLinkLabel: 'Continue to Paddle Checkout',
      errorMessage: 'Please enter a valid email address, check the non-guarantee consent box, and try again.',
      consentRequiredHint: 'Check the non-guarantee & $0 official CSC acknowledgment box above to enable submission.',
    },
  },
  zh: {
    eyebrow: '高确定性人工核查与策略包 · 绝非保录代办',
    title: '面向高风险申请季的透明人工确定性服务',
    description:
      '基于 Atlas 官方源码目录提供的独立选校核查、1v1 策略咨询与提交前文书审阅。全部服务均为自主申请辅助与编辑审阅。',
    complianceTitle: '重要合规与申请人保护声明',
    complianceNoGuarantee: '绝不保证院校录取或奖学金获批（No admission or scholarship guarantee）。',
    complianceOfficialFree:
      'CSC 国家留学基金委官方网申（campuschina.org）100% 免费（$0）；Atlas 仅提供独立决策核验与编辑审阅，绝不提供有偿代提交或保录取服务。',
    tiers: {
      certainty_shortlist_report: {
        badge: '48 小时交付 · $49 固定价',
        title: '定制选校核验报告（Shortlist Report）',
        cadenceLabel: '48 小时内书面交付',
        summary: '结合学历背景、预算上限与语言条件，筛选经官方核验的目标院校与保底通道。',
        deliverables: [
          '3–5 所官方核验目标项目 + 1 个稳妥备选通道（附 .edu.cn 直达链接）',
          '逐校官方信息源 URL、真实截止窗口与人民币学费对照',
          '个人 HSK、CSCA 科目与预算缺口核查矩阵',
        ],
        ctaLabel: '申请选校报告 ($49)',
      },
      certainty_consult_1v1: {
        badge: '实时 1v1 · $79 固定价',
        title: '1v1 申请策略咨询',
        cadenceLabel: '45 分钟线上语音/视频会议',
        summary: '避免盲目浪费 Type B 唯一志愿名额、填错机构代码或低估城市真实生活成本。',
        deliverables: [
          'CSC Type A 与 Type B 双轨利弊与单一志愿风险诊断',
          '目标高校 5 位官方机构代码（Agency Number）核查指引',
          '城市生活费现实基准对比与个人申请时间表规划',
        ],
        ctaLabel: '预约 1v1 咨询 ($79)',
      },
      certainty_csc_review: {
        badge: '最受欢迎 · $99 固定价',
        title: 'CSC 申请提交前全面审阅',
        cadenceLabel: '72 小时提交前编辑审阅',
        summary: '在你亲自前往 campuschina.org 免费（$0）提交申请前，完成材料与合规隐患排查。',
        deliverables: [
          'Study Plan / 研究计划书结构清晰度逐段审阅建议',
          '贴合院系导师研究方向的精准套磁邮件修改稿',
          '机构代码、HSK 与 CSCA 本科必考科目合规检查清单',
        ],
        ctaLabel: '预约 CSC 审阅 ($99)',
      },
      certainty_csc_coaching: {
        badge: '全周期陪跑 · $699–$999',
        title: 'CSC 全周期陪伴指导',
        cadenceLabel: '多周阶段化跟进辅导',
        summary: '从定校规划到亲自完成官方网申的全流程透明指导。',
        deliverables: [
          '多周关键节点拆解与官方截止倒计时跟进',
          '导师套磁策略辅导与学习计划书多轮迭代反馈',
          '书面协议明确写明「不保证录取」且由申请人本人 $0 免费直申官方系统',
        ],
        ctaLabel: '咨询全周期指导 ($699–$999)',
      },
    },
    form: {
      selectedLabel: '已选方案',
      emailLabel: '联系邮箱',
      emailPlaceholder: 'applicant@example.com',
      targetLabel: '目标学历、项目或意向高校（选填）',
      targetPlaceholder: '例如：硕士计算机 · CSC Type B · 清华/浙大',
      notesLabel: '申请时间线或核心问题（选填）',
      notesPlaceholder: '可简述计划入学季（如 2027 秋）、现有 HSK/雅思成绩或主要顾虑。',
      consentNoGuaranteeLabel:
        '我已阅读并同意：本服务不提供任何录取或奖学金保证，且 campuschina.org 官方 CSC 申请完全免费（$0），由本人亲自提交。',
      submitLabel: '提交服务登记',
      submittingLabel: '提交中...',
      closeLabel: '取消',
      successMessage: '登记已收到！我们已记录您的意向并会发送后续核对与排期说明。',
      checkoutLinkLabel: '前往 Paddle 付款',
      errorMessage: '请填写有效邮箱并勾选上方“不保证录取及 CSC 免费直申”确认框后再提交。',
      consentRequiredHint: '请先勾选上方“不保证录取及 CSC 官方免费直申”确认框以启用提交按钮。',
    },
  },
  ru: {
    eyebrow: 'Пакеты высокой определённости · Экспертная проверка',
    title: 'Продуктизированные услуги проверки и стратегии для сложных заявок',
    description:
      'Опциональный подбор программ, индивидуальная консультация и аудит документов перед подачей. Все пакеты носят исключительно консультационный и редакционный характер.',
    complianceTitle: 'Обязательное уведомление о защите абитуриентов',
    complianceNoGuarantee: 'Нет гарантии зачисления или получения стипендии.',
    complianceOfficialFree:
      'Официальная подача на грант CSC на campuschina.org абсолютно бесплатна ($0); Atlas предоставляет только независимую проверку данных и редакционный аудит, но никогда платную подачу от вашего лица.',
    tiers: {
      certainty_shortlist_report: {
        badge: '48 часов · Фикс. $49',
        title: 'Отчёт Shortlist Report',
        cadenceLabel: 'Готовность в течение 48 часов',
        summary: 'Проверенный шорт-лист программ под ваш профиль, бюджет и уровень языка.',
        deliverables: [
          '3–5 верифицированных программ + 1 запасной вариант со ссылками .edu.cn',
          'Официальные URL источников, дедлайны и подтверждённая стоимость обучения',
          'Матрица соответствия по HSK, CSCA и бюджету',
        ],
        ctaLabel: 'Заказать Shortlist ($49)',
      },
      certainty_consult_1v1: {
        badge: 'Онлайн 1 на 1 · $79',
        title: 'Стратегическая консультация 1v1',
        cadenceLabel: '45-минутная видеосессия',
        summary: 'Выбор верной стратегии до использования единственного слота CSC Type B.',
        deliverables: [
          'Разбор CSC Type A и Type B и проверка рисков единственной заявки',
          'Инструкция по проверке официального 5-значного Agency Number вузов',
          'Сравнение расходов на жизнь по городам и персональный график',
        ],
        ctaLabel: 'Записаться 1v1 ($79)',
      },
      certainty_csc_review: {
        badge: 'Популярный выбор · $99',
        title: 'Аудит заявки CSC перед подачей',
        cadenceLabel: 'Проверка документов за 72 часа',
        summary: 'Детальная проверка до того, как вы сами бесплатно ($0) подадите заявку на campuschina.org.',
        deliverables: [
          'Построчный разбор структуры Study Plan / Research Proposal',
          'Черновики писем научным руководителям под профиль кафедры',
          'Проверка соответствия Agency Number, HSK и предметов CSCA',
        ],
        ctaLabel: 'Заказать аудит CSC ($99)',
      },
      certainty_csc_coaching: {
        badge: 'Полный цикл · $699–$999',
        title: 'Сопровождение цикла CSC',
        cadenceLabel: 'Многонедельная подготовка',
        summary: 'Пошаговая подготовка от фиксации списка вузов до самостоятельной подачи на портале.',
        deliverables: [
          'Еженедельные этапы подготовки и контроль официальных сроков',
          'Стратегия контакта с профессорами и итеративная правка документов',
          'Договор прямо исключает гарантию гранта и фиксирует $0 самостоятельную подачу',
        ],
        ctaLabel: 'Узнать о сопровождении ($699–$999)',
      },
    },
    form: {
      selectedLabel: 'Выбранный пакет',
      emailLabel: 'Ваш email',
      emailPlaceholder: 'applicant@example.com',
      targetLabel: 'Целевая степень, трек или вузы (необязательно)',
      targetPlaceholder: 'Напр.: Магистратура CS · CSC Type B · Tsinghua',
      notesLabel: 'Сроки или вопросы (необязательно)',
      notesPlaceholder: 'Укажите желаемый набор (напр. осень 2027), уровень HSK/IELTS и вопросы.',
      consentNoGuaranteeLabel:
        'Я подтверждаю и понимаю: услуга не гарантирует зачисление или стипендию, а официальная подача CSC на campuschina.org бесплатна ($0) и выполняется мной самостоятельно.',
      submitLabel: 'Отправить заявку',
      submittingLabel: 'Отправка...',
      closeLabel: 'Отмена',
      successMessage: 'Запрос зарегистрирован! Мы зафиксировали ваши данные и направим дальнейшие шаги.',
      checkoutLinkLabel: 'Перейти к оплате Paddle',
      errorMessage: 'Укажите корректный email и отметьте согласие об отсутствии гарантий.',
      consentRequiredHint: 'Отметьте чекбокс подтверждения об отсутствии гарантий, чтобы отправить форму.',
    },
  },
  de: {
    eyebrow: 'Sicherheitspakete · Redaktionelle Prüfung & Strategie',
    title: 'Strukturierte Beratungspakete für anspruchsvolle Bewerbungen',
    description:
      'Optionale quellenbasierte Programmprüfung, 1:1-Strategiegespräch und Dokumenten-Audit vor der Einreichung. Ausschließlich beratend und redaktionell.',
    complianceTitle: 'Verpflichtender Hinweis zum Bewerberschutz',
    complianceNoGuarantee: 'Keine Zulassungs- oder Stipendiengarantie.',
    complianceOfficialFree:
      'Offizielle CSC-Bewerbungen auf campuschina.org sind zu 100 % kostenlos ($0); Atlas bietet unabhängige Verifizierung und redaktionelle Prüfung, niemals bezahlte Stellvertreter-Einreichung.',
    tiers: {
      certainty_shortlist_report: {
        badge: '48h Lieferung · Festpreis $49',
        title: 'Shortlist-Bericht',
        cadenceLabel: 'Zustellung innerhalb von 48 Stunden',
        summary: 'Geprüfte Programmauswahl passend zu Ihrem Profil, Budget und Sprachstand.',
        deliverables: [
          '3–5 geprüfte Zielprogramme + 1 Sicherheitsoption mit direkten .edu.cn-Links',
          'Offizielle Quellen-URLs, Fristen und bestätigte Studiengebühren',
          'Abgleichmatrix für HSK, CSCA-Fächer und Budget',
        ],
        ctaLabel: 'Shortlist anfragen ($49)',
      },
      certainty_consult_1v1: {
        badge: 'Live-Gespräch · Festpreis $79',
        title: '1:1-Strategieberatung',
        cadenceLabel: '45-minütige Live-Videositzung',
        summary: 'Klare Pfadwahl, um Fehler beim einzigen CSC-Typ-B-Slot und falsche Agency Numbers zu vermeiden.',
        deliverables: [
          'Entscheidungsprüfung CSC Typ A vs. Typ B und Slot-Risikocheck',
          'Leitfaden zur Prüfung offizieller 5-stelliger Agency Numbers',
          'Lebenshaltungskosten-Vergleich nach Stadt und persönlicher Zeitplan',
        ],
        ctaLabel: '1:1-Beratung buchen ($79)',
      },
      certainty_csc_review: {
        badge: 'Am häufigsten gewählt · $99',
        title: 'CSC-Bewerbungsprüfung',
        cadenceLabel: '72h Prüfung vor Eigenabgabe',
        summary: 'Gründliches Audit vor Ihrer kostenlosen ($0) Direkteinreichung auf campuschina.org.',
        deliverables: [
          'Strukturprüfung von Study Plan / Research Proposal',
          'Passgenaue Professoren-Anschreiben nach Fachbereich',
          'Compliance-Checkliste für Agency Number, HSK und CSCA',
        ],
        ctaLabel: 'CSC-Prüfung anfragen ($99)',
      },
      certainty_csc_coaching: {
        badge: 'Vollzyklus · $699–$999',
        title: 'CSC-Vollzyklus-Coaching',
        cadenceLabel: 'Mehrwöchige Begleitung',
        summary: 'Strukturierte Begleitung von der Programmwahl bis zur eigenen Portaleinreichung.',
        deliverables: [
          'Mehrwöchige Meilensteine und Fristenverfolgung',
          'Strategie für Betreuerkontakt und iteratives Dokumenten-Feedback',
          'Vertrag schließt Zulassungsgarantien ausdrücklich aus und wahrt $0 Direktbewerbung',
        ],
        ctaLabel: 'Coaching anfragen ($699–$999)',
      },
    },
    form: {
      selectedLabel: 'Ausgewähltes Paket',
      emailLabel: 'Ihre E-Mail-Adresse',
      emailPlaceholder: 'applicant@example.com',
      targetLabel: 'Zielabschluss, Track oder Hochschulen (optional)',
      targetPlaceholder: 'z. B. Master Informatik · CSC Typ B · Tsinghua',
      notesLabel: 'Zeitplan oder Fragen (optional)',
      notesPlaceholder: 'Nennen Sie Ihren Wunschstart (z. B. Herbst 2027) und vorhandene Sprachnachweise.',
      consentNoGuaranteeLabel:
        'Ich verstehe und stimme zu: Dieser Service bietet keine Zulassungs- oder Stipendiengarantie, und offizielle CSC-Bewerbungen auf campuschina.org sind 100 % kostenlos ($0).',
      submitLabel: 'Anfrage absenden',
      submittingLabel: 'Wird gesendet...',
      closeLabel: 'Abbrechen',
      successMessage: 'Anfrage gespeichert! Sie erhalten in Kürze die nächsten Schritte für Ihr Paket.',
      checkoutLinkLabel: 'Weiter zum Paddle-Checkout',
      errorMessage: 'Bitte geben Sie eine gültige E-Mail ein und bestätigen Sie den Hinweis ohne Garantie.',
      consentRequiredHint: 'Bitte bestätigen Sie zuerst das Kontrollkästchen ohne Zulassungsgarantie.',
    },
  },
  fr: {
    eyebrow: 'Options de certitude · Relecture humaine & stratégie',
    title: 'Forfaits structurés pour sécuriser vos candidatures exigeantes',
    description:
      'Vérification humaine, session stratégique 1:1 et audit de dossier avant soumission directe. Tous les forfaits sont strictement éditoriaux et consultatifs.',
    complianceTitle: 'Avis obligatoire de protection des candidats',
    complianceNoGuarantee: 'Aucune garantie d’admission ni de bourse.',
    complianceOfficialFree:
      'La candidature officielle CSC sur campuschina.org est 100 % gratuite ($0) ; Atlas fournit uniquement une vérification indépendante et une relecture éditoriale, jamais un dépôt payant par procuration.',
    tiers: {
      certainty_shortlist_report: {
        badge: 'Livraison 48h · Tarif fixe $49',
        title: 'Rapport Shortlist',
        cadenceLabel: 'Remise sous 48 heures',
        summary: 'Sélection vérifiée de programmes adaptée à votre profil, budget et niveau linguistique.',
        deliverables: [
          '3 à 5 programmes vérifiés + 1 option de repli avec liens .edu.cn directs',
          'Sources officielles vérifiées, échéances et frais de scolarité confirmés',
          'Matrice de vérification HSK, matières CSCA et budget',
        ],
        ctaLabel: 'Demander la Shortlist ($49)',
      },
      certainty_consult_1v1: {
        badge: 'Session en direct · Tarif fixe $79',
        title: 'Consultation Stratégie 1v1',
        cadenceLabel: 'Visioconférence de 45 minutes',
        summary: 'Évitez de gaspiller votre unique créneau Type B ou de saisir un mauvais Agency Number.',
        deliverables: [
          'Arbitrage CSC Type A vs Type B et contrôle du risque de candidature unique',
          'Guide de vérification du code officiel à 5 chiffres (Agency Number)',
          'Comparatif du coût de la vie par ville et rétroplanning personnalisé',
        ],
        ctaLabel: 'Réserver 1v1 ($79)',
      },
      certainty_csc_review: {
        badge: 'Le plus choisi · Tarif fixe $99',
        title: 'Audit Dossier CSC',
        cadenceLabel: 'Relecture sous 72h avant dépôt',
        summary: 'Audit complet avant de déposer vous-même votre dossier gratuit ($0) sur campuschina.org.',
        deliverables: [
          'Relecture structurée de votre Study Plan / projet de recherche',
          'Modèles de prise de contact professeur adaptés au département ciblé',
          'Liste de contrôle Agency Number, HSK et conformité CSCA',
        ],
        ctaLabel: 'Demander l’audit CSC ($99)',
      },
      certainty_csc_coaching: {
        badge: 'Cycle complet · $699–$999',
        title: 'Accompagnement Cycle CSC',
        cadenceLabel: 'Préparation guidée sur plusieurs semaines',
        summary: 'Suivi structuré de la sélection finale jusqu’au dépôt direct sur le portail officiel.',
        deliverables: [
          'Jalons hebdomadaires de préparation et suivi des échéances',
          'Stratégie de contact encadrant et retours itératifs sur les documents',
          'Contrat stipulant zéro garantie d’admission et dépôt direct à $0 sur le portail officiel',
        ],
        ctaLabel: 'Renseignements Coaching ($699–$999)',
      },
    },
    form: {
      selectedLabel: 'Forfait choisi',
      emailLabel: 'Votre adresse e-mail',
      emailPlaceholder: 'applicant@example.com',
      targetLabel: 'Diplôme, voie ou universités ciblées (facultatif)',
      targetPlaceholder: 'ex. Master Informatique · CSC Type B · Tsinghua',
      notesLabel: 'Calendrier ou questions clés (facultatif)',
      notesPlaceholder: 'Précisez la rentrée visée (ex. automne 2027) et vos scores HSK/IELTS.',
      consentNoGuaranteeLabel:
        'Je comprends et j’accepte : ce service n’offre aucune garantie d’admission ou de bourse, et la candidature officielle CSC sur campuschina.org est 100 % gratuite ($0).',
      submitLabel: 'Envoyer la demande',
      submittingLabel: 'Envoi...',
      closeLabel: 'Annuler',
      successMessage: 'Demande enregistrée ! Nous avons bien reçu votre sélection et vous enverrons la suite.',
      checkoutLinkLabel: 'Continuer vers Paddle Checkout',
      errorMessage: 'Veuillez saisir un e-mail valide et cocher la case d’absence de garantie.',
      consentRequiredHint: 'Cochez la case confirmant l’absence de garantie pour activer l’envoi.',
    },
  },
  es: {
    eyebrow: 'Capas de certeza · Revisión humana y estrategia',
    title: 'Paquetes de verificación y estrategia para solicitudes exigentes',
    description:
      'Selección verificada de programas, consultoría 1 a 1 y auditoría previa al envío directo. Cada paquete es estrictamente editorial y de asesoría.',
    complianceTitle: 'Aviso obligatorio de protección al solicitante',
    complianceNoGuarantee: 'Sin garantía de admisión ni de beca.',
    complianceOfficialFree:
      'Las solicitudes oficiales CSC en campuschina.org son 100 % gratuitas ($0); Atlas ofrece verificación independiente y revisión editorial, nunca envío pago por intermediarios.',
    tiers: {
      certainty_shortlist_report: {
        badge: 'Entrega en 48h · $49 fijo',
        title: 'Informe Shortlist',
        cadenceLabel: 'Entrega en 48 horas',
        summary: 'Lista verificada de programas ajustada a tu perfil académico, presupuesto e idioma.',
        deliverables: [
          '3–5 programas verificados + 1 opción de respaldo con enlaces directos .edu.cn',
          'URLs oficiales verificadas, plazos y referencias de matrícula',
          'Matriz personal de brechas HSK, materias CSCA y presupuesto',
        ],
        ctaLabel: 'Solicitar Shortlist ($49)',
      },
      certainty_consult_1v1: {
        badge: 'Sesión en vivo · $79 fijo',
        title: 'Consultoría Estratégica 1v1',
        cadenceLabel: 'Videollamada de 45 minutos',
        summary: 'Define la ruta correcta para no desperdiciar tu única plaza Type B ni usar un código erróneo.',
        deliverables: [
          'Evaluación CSC Tipo A vs. Tipo B y control de riesgo de plaza única',
          'Guía para verificar el código oficial de 5 dígitos (Agency Number)',
          'Comparativa de coste de vida por ciudad y cronograma personal',
        ],
        ctaLabel: 'Reservar 1v1 ($79)',
      },
      certainty_csc_review: {
        badge: 'Más elegido · $99 fijo',
        title: 'Revisión de Solicitud CSC',
        cadenceLabel: 'Auditoría editorial en 72h',
        summary: 'Auditoría previa antes de enviar tu propia solicitud gratuita ($0) en campuschina.org.',
        deliverables: [
          'Revisión detallada de claridad del Study Plan / propuesta de investigación',
          'Borradores de contacto a profesores alineados con el departamento',
          'Lista de cumplimiento de Agency Number, HSK y materias CSCA',
        ],
        ctaLabel: 'Solicitar revisión CSC ($99)',
      },
      certainty_csc_coaching: {
        badge: 'Ciclo completo · $699–$999',
        title: 'Acompañamiento Ciclo CSC',
        cadenceLabel: 'Preparación guiada multietapa',
        summary: 'Acompañamiento estructurado desde la selección final hasta el envío directo en el portal.',
        deliverables: [
          'Hitos semanales de preparación y seguimiento de fechas límite',
          'Estrategia de contacto académico y retroalimentación iterativa',
          'Contrato escrito que prohíbe garantías de admisión y mantiene envío directo a $0',
        ],
        ctaLabel: 'Consultar Acompañamiento ($699–$999)',
      },
    },
    form: {
      selectedLabel: 'Paquete seleccionado',
      emailLabel: 'Tu correo electrónico',
      emailPlaceholder: 'applicant@example.com',
      targetLabel: 'Grado, vía o universidades objetivo (opcional)',
      targetPlaceholder: 'ej. Máster Informática · CSC Tipo B · Tsinghua',
      notesLabel: 'Plazos o dudas principales (opcional)',
      notesPlaceholder: 'Indica tu convocatoria prevista (ej. otoño 2027) y nivel HSK/IELTS.',
      consentNoGuaranteeLabel:
        'Entiendo y acepto: este servicio no ofrece garantía de admisión ni beca, y la solicitud oficial CSC en campuschina.org es 100 % gratuita ($0) enviada directamente por mí.',
      submitLabel: 'Enviar solicitud',
      submittingLabel: 'Enviando...',
      closeLabel: 'Cancelar',
      successMessage: '¡Solicitud registrada! Hemos guardado tu petición y te enviaremos los próximos pasos.',
      checkoutLinkLabel: 'Continuar al pago en Paddle',
      errorMessage: 'Ingresa un correo válido y marca la casilla de aceptación sin garantía.',
      consentRequiredHint: 'Marca la casilla de confirmación sin garantía para habilitar el envío.',
    },
  },
}
