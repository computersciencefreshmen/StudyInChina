import type { LaunchLocale } from './config'

type QuickStartCard = {
  href: string
  title: string
  description: string
  cta: string
}

export const COLLECTIONS_QUICK_STARTS: Record<LaunchLocale, {
  eyebrow: string
  title: string
  intro: string
  cards: QuickStartCard[]
}> = {
  en: {
    eyebrow: '2027 Applicant Quick-Starts',
    title: 'Decision hubs built for high-stakes questions',
    intro: 'Jump straight into source-backed comparisons engineered around real 2027 deadlines, home-country licensing, and total RMB net cost.',
    cards: [
      {
        href: 'collections/csc-2027-deadlines',
        title: 'CSC 2027 Deadlines, Type A/B & CSCA',
        description: 'Official Type A vs Type B rules, Agency Number verification, CSCA undergrad exam rules, and live 2027 countdowns.',
        cta: 'Open CSC 2027 guide',
      },
      {
        href: 'collections/mbbs-in-china',
        title: 'MBBS in China 2027 & Licensing Check',
        description: 'Verified English-taught medical programs alongside India NMC, Pakistan PMDC & Bangladesh BMDC reality checks.',
        cta: 'Compare MBBS options',
      },
      {
        href: 'collections/pakistan-csc-mbbs-2027',
        title: 'Pakistan Applicants: HEC, Type B & Self-Funded',
        description: 'Navigate the 61–75 HEC Type A quota, Type B university tracks, MBBS compliance, and avoid $2,500+ scam guarantees.',
        cta: 'Open Pakistan 2027 hub',
      },
      {
        href: 'collections/direct-application-vs-agencies',
        title: 'Direct Application vs. Agencies ($1,390+)',
        description: 'Why paying agency "scholarship taxes" of up to $2,585 is unnecessary when official portals cost $0.',
        cta: 'Compare routes',
      },
    ],
  },
  zh: {
    eyebrow: '2027 申请高频决策专题',
    title: '直击真实留学痛点的数据对比中心',
    intro: '按 2027 实时截止节点、本国执业认证风险与人民币净成本直接做决策，每一项均附带官方源网址。',
    cards: [
      {
        href: 'collections/csc-2027-deadlines',
        title: 'CSC 2027 截止日、Type A/B 与 CSCA 全解析',
        description: '讲清 Type A（大使馆）与 Type B（高校自主）限报规则、机构代码、本科 CSCA 必考与人民币生活费实测。',
        cta: '查看 CSC 2027 专题',
      },
      {
        href: 'collections/mbbs-in-china',
        title: '来华临床医学 MBBS 2027 与回国认证核查',
        description: '汇集核验医学项目，并明确列出印度 NMC、巴基斯坦 PMDC 与孟加拉 BMDC 执业资质核查清单。',
        cta: '查看 MBBS 对比',
      },
      {
        href: 'collections/pakistan-csc-mbbs-2027',
        title: '巴基斯坦申请者专页：HEC、Type B 与自费',
        description: '梳理 HEC 有限配额外的 Type B 院校奖学金、全英文工科/医学自费路径及黑中介防骗拆解。',
        cta: '打开巴基斯坦专页',
      },
      {
        href: 'collections/direct-application-vs-agencies',
        title: '官网直申 vs 高价商业中介（最高 $2,585）',
        description: '拆解中介“奖学金抽成/保证录取”话术与高校官网免费直申的真实差异。',
        cta: '对比申请渠道',
      },
    ],
  },
  ru: {
    eyebrow: 'Быстрый старт на 2027 год',
    title: 'Специальные гиды для принятия решений',
    intro: 'Проверенные сравнения сроков CSC 2027, медицинских программ MBBS и реальных расходов в юанях.',
    cards: [
      {
        href: 'collections/csc-2027-deadlines',
        title: 'CSC 2027: дедлайны, Type A/B и CSCA',
        description: 'Правила выбора между Type A и Type B, коды агентств, новый экзамен CSCA и календарь сроков.',
        cta: 'Открыть гид CSC 2027',
      },
      {
        href: 'collections/mbbs-in-china',
        title: 'MBBS в Китае 2027 и признание диплома',
        description: 'Медицинские программы на английском и проверка лицензирования NMC/PMDC/BMDC.',
        cta: 'Сравнить MBBS',
      },
      {
        href: 'collections/pakistan-csc-mbbs-2027',
        title: 'Для абитуриентов из Пакистана (2027)',
        description: 'Квоты HEC Type A, подача Type B и защита от агентств с гарантией поступления за $2,500+.',
        cta: 'Открыть гид для Пакистана',
      },
      {
        href: 'collections/direct-application-vs-agencies',
        title: 'Прямая подача или коммерческие агентства',
        description: 'Сравнение прямой подачи ($0) и платных агентств с комиссией до $2,585.',
        cta: 'Сравнить варианты',
      },
    ],
  },
  de: {
    eyebrow: 'Schnellstart 2027',
    title: 'Entscheidungshilfen mit geprüften Quellen',
    intro: 'Direkte Übersichten zu CSC-Fristen 2027, englischsprachigen Studiengängen und realen RMB-Kosten.',
    cards: [
      {
        href: 'collections/csc-2027-deadlines',
        title: 'CSC 2027 Fristen, Typ A/B & CSCA',
        description: 'Unterschiede zwischen Typ A und Typ B, Agency Numbers, CSCA-Prüfung und Stipendiensätze.',
        cta: 'Zum CSC-2027-Guide',
      },
      {
        href: 'collections/mbbs-in-china',
        title: 'MBBS in China 2027 & Anerkennung',
        description: 'Medizin-Programme auf Englisch inkl. Zulassungsregeln für Indien, Pakistan und Bangladesch.',
        cta: 'MBBS vergleichen',
      },
      {
        href: 'collections/pakistan-csc-mbbs-2027',
        title: 'Pakistan: HEC, Typ B & Selbstzahler 2027',
        description: 'Strategie jenseits knapper HEC-Quoten und Schutz vor überteuerten Garantie-Agenturen.',
        cta: 'Pakistan-Guide öffnen',
      },
      {
        href: 'collections/direct-application-vs-agencies',
        title: 'Direktbewerbung vs. Agenturen',
        description: 'Kostenlose Universitätsportale im Vergleich zu kommerziellen Vermittlern ($1,390–$2,585).',
        cta: 'Optionen vergleichen',
      },
    ],
  },
  fr: {
    eyebrow: 'Démarrage rapide 2027',
    title: 'Guides comparatifs pour décider vite',
    intro: 'Comparez les échéances CSC 2027, programmes MBBS et coûts nets en RMB avec sources officielles.',
    cards: [
      {
        href: 'collections/csc-2027-deadlines',
        title: 'CSC 2027 : Échéances, Type A/B & CSCA',
        description: 'Règles Type A vs Type B, codes d’agence, examen CSCA et calendrier officiel 2027.',
        cta: 'Ouvrir le guide CSC 2027',
      },
      {
        href: 'collections/mbbs-in-china',
        title: 'MBBS en Chine 2027 & reconnaissance',
        description: 'Programmes médicaux en anglais et vérifications réglementaires NMC / PMDC / BMDC.',
        cta: 'Comparer MBBS',
      },
      {
        href: 'collections/pakistan-csc-mbbs-2027',
        title: 'Candidats du Pakistan : CSC & MBBS 2027',
        description: 'Quota HEC Type A, piste Type B et protection contre les agences à $2,500+.',
        cta: 'Ouvrir le guide Pakistan',
      },
      {
        href: 'collections/direct-application-vs-agencies',
        title: 'Candidature directe vs agences',
        description: 'Pourquoi passer par les portails officiels ($0) plutôt que payer jusqu’à $2,585 en agence.',
        cta: 'Voir le comparatif',
      },
    ],
  },
  es: {
    eyebrow: 'Accesos rápidos 2027',
    title: 'Guías clave basadas en fuentes oficiales',
    intro: 'Compara plazos reales CSC 2027, medicina MBBS y costes netos en RMB antes de solicitar.',
    cards: [
      {
        href: 'collections/csc-2027-deadlines',
        title: 'CSC 2027: Plazos, Tipo A/B y CSCA',
        description: 'Reglas Tipo A vs Tipo B, códigos de agencia, examen CSCA y calendario verificado 2027.',
        cta: 'Abrir guía CSC 2027',
      },
      {
        href: 'collections/mbbs-in-china',
        title: 'MBBS en China 2027 y homologación',
        description: 'Programas de medicina en inglés y requisitos de licencia en destino (NMC/PMDC/BMDC).',
        cta: 'Comparar MBBS',
      },
      {
        href: 'collections/pakistan-csc-mbbs-2027',
        title: 'Estudiantes de Pakistán: CSC y MBBS 2027',
        description: 'Cupo HEC Tipo A, ruta Tipo B universitaria y prevención de fraudes de agencias.',
        cta: 'Ver guía Pakistán',
      },
      {
        href: 'collections/direct-application-vs-agencies',
        title: 'Solicitud directa vs agencias',
        description: 'Portales oficiales a $0 frente a paquetes comerciales de $1,390–$2,585.',
        cta: 'Comparar rutas',
      },
    ],
  },
}

export const VALUE_AND_PARTNER_STRIP: Record<LaunchLocale, {
  title: string
  body: string
  pricingCta: string
  partnersCta: string
}> = {
  en: {
    title: 'Zero Commission · $0 Direct Portals',
    body: 'Commercial agencies charge $1,390–$2,585 in service fees and scholarship taxes. Study in China Atlas gives 100% of verified data free — optional one-time AI prep packs start at $9.90.',
    pricingCta: 'See $0 vs. $9.90 / $29 packs',
    partnersCta: 'For Universities, Counselors & Bureaus',
  },
  zh: {
    title: '零佣金立场 · 官方直申无需缴“奖学金税”',
    body: '传统商业中介常见收费 $1,390–$2,585 甚至对全奖生抽成。Study in China Atlas 全部目录数据永久免费，可选的深度 AI 准备工具包仅 $9.90 / ¥69 起（180 天一次性买断）。',
    pricingCta: '对比透明定价',
    partnersCta: '高校国际学院 / 教育机构与合作入口',
  },
  ru: {
    title: '0 % комиссии · Прямая подача без переплат',
    body: 'Агентства берут $1,390–$2,585 за сопровождение и стипендиальные сборы. Каталог Atlas полностью бесплатный, а опциональные AI-пакеты подготовки стоят от $9.90 единоразово.',
    pricingCta: 'Сравнить тарифы',
    partnersCta: 'Для вузов и партнёров',
  },
  de: {
    title: '0 % Provision · Direktbewerbung ohne Agentursteuer',
    body: 'Kommerzielle Vermittler verlangen $1,390–$2,585. Der Atlas-Katalog ist dauerhaft kostenlos; optionale Einmal-Vorbereitungspakete starten bei $9.90.',
    pricingCta: 'Preise vergleichen',
    partnersCta: 'Für Hochschulen & Partner',
  },
  fr: {
    title: '0 % de commission · Candidature directe gratuite',
    body: 'Les agences facturent souvent $1,390–$2,585. L’annuaire Atlas reste 100 % gratuit, avec des packs IA optionnels à partir de $9.90 en paiement unique.',
    pricingCta: 'Voir les tarifs',
    partnersCta: 'Pour universités et partenaires',
  },
  es: {
    title: '0 % de comisión · Solicitud directa sin tasas ocultas',
    body: 'Muchas agencias cobran $1,390–$2,585. En Atlas todo el directorio es gratuito, y los paquetes opcionales con IA parten de $9.90 en pago único.',
    pricingCta: 'Ver precios transparentes',
    partnersCta: 'Para universidades y socios',
  },
}
