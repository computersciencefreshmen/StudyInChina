import type { LaunchLocale } from './config'

export type HomeExperienceCopy = {
  catalogEyebrow: string
  catalogTitle: string
  catalogIntro: string
  officialSources: string
  latestSourceCheck: string
  policyLink: string
  noGuessing: string
  pathwayEyebrow: string
  pathwayTitle: string
  pathwayIntro: string
  steps: Array<{
    title: string
    description: string
  }>
}

const copy = {
  en: {
    catalogEyebrow: 'Live catalogue',
    catalogTitle: 'A national catalogue you can audit.',
    catalogIntro: 'Every public record keeps its official route visible. Unknown, conflicting or outdated fields stay empty instead of being guessed.',
    officialSources: 'official source records',
    latestSourceCheck: 'Latest source check',
    policyLink: 'Read the data policy',
    noGuessing: 'Unknown means unknown — never an invented deadline, fee or requirement.',
    pathwayEyebrow: 'Applicant pathway',
    pathwayTitle: 'From eligibility check to direct official application.',
    pathwayIntro: 'Match your CV safely in your browser, compare verified tuition & deadlines, track CSC/CSCA rules, and apply direct with $0 commission.',
    steps: [
      { title: 'Check eligibility with Atlas AI Match', description: 'Run a private browser-local CV check to shortlist eligible programs and surface missing documents.' },
      { title: 'Compare verified programs & net cost', description: 'Filter by teaching language, tuition caps, live deadline countdowns, and linked scholarships.' },
      { title: 'Master CSC 2027, CSCA & deadlines', description: 'Verify Type A/B rules, Agency Numbers, HSK/CSCA thresholds, and subscribe to free official deadline alerts.' },
      { title: 'Apply direct — 0% agency tax', description: 'Use official portals for $0, or unlock deep prep packs ($9.90 / $29 one-time) instead of $1,390+ agencies.' },
    ],
  },
  zh: {
    catalogEyebrow: '实时公开目录',
    catalogTitle: '一份可以逐条追溯的全国留学目录。',
    catalogIntro: '每条公开记录都保留官方入口；尚未公布、相互冲突或已经过期的字段保持为空，不用猜测值填补。',
    officialSources: '条官方来源记录',
    latestSourceCheck: '最近来源检查',
    policyLink: '查看数据政策',
    noGuessing: '未知就是未知——绝不编造截止日期、费用或申请条件。',
    pathwayEyebrow: '申请者决策路径',
    pathwayTitle: '从条件自检，到零佣金官方直申。',
    pathwayIntro: '本机浏览器安全解析简历匹配项目、横向对比学费与奖学金截止倒计时、查清 CSC/CSCA 规则，拒绝高价黑中介套路。',
    steps: [
      { title: '用 Atlas AI 评估资格匹配度', description: '在浏览器本地安全读取简历，免费初筛匹配院校并排查材料短板。' },
      { title: '对比核验项目与真实净花费', description: '按授课语言、学费上限、实时截止倒计时与关联奖学金快速筛选。' },
      { title: '摸清 CSC 2027 与 CSCA 规则', description: '理清 Type A/B 区别、机构代码、新考纲要求，并开启免费官方截止日邮件提醒。' },
      { title: '官方直申：零佣金、零奖学金抽成', description: '直达学校官方网申通道（免费），或按需使用 $9.90 / $29 深度工具包替代上万元商业中介。' },
    ],
  },
  ru: {
    catalogEyebrow: 'Актуальный каталог',
    catalogTitle: 'Национальный каталог, который можно проверить.',
    catalogIntro: 'У каждой опубликованной записи виден официальный источник. Неизвестные, спорные или устаревшие поля остаются пустыми — без догадок.',
    officialSources: 'официальных источников',
    latestSourceCheck: 'Последняя проверка источников',
    policyLink: 'Политика данных',
    noGuessing: 'Неизвестное остаётся неизвестным — без вымышленных сроков, цен и требований.',
    pathwayEyebrow: 'Путь абитуриента',
    pathwayTitle: 'От проверки шансов до прямой подачи в вуз.',
    pathwayIntro: 'Проверьте резюме локально в браузере, сравните реальную стоимость и дедлайны CSC и подавайте документы напрямую без комиссий.',
    steps: [
      { title: 'Проверьте шансы с Atlas AI', description: 'Безопасный анализ резюме в браузере и подбор подходящих программ.' },
      { title: 'Сравните программы и стоимость', description: 'Фильтры по языку, бюджету в юанях, срокам подачи и стипендиям.' },
      { title: 'Изучите CSC 2027 и экзамен CSCA', description: 'Разберитесь в Type A/B, Agency Number и включите бесплатные напоминания о дедлайнах.' },
      { title: 'Подавайте напрямую без наценок', description: 'Официальные порталы за $0 или пакет глубокой подготовки за $9.90 / $29.' },
    ],
  },
  de: {
    catalogEyebrow: 'Live-Katalog',
    catalogTitle: 'Ein landesweiter Katalog, den Sie prüfen können.',
    catalogIntro: 'Jeder öffentliche Eintrag zeigt den offiziellen Weg. Unbekannte, widersprüchliche oder veraltete Felder bleiben leer, statt geschätzt zu werden.',
    officialSources: 'offizielle Quelldatensätze',
    latestSourceCheck: 'Letzte Quellenprüfung',
    policyLink: 'Datenrichtlinie lesen',
    noGuessing: 'Unbekannt bleibt unbekannt — keine erfundenen Fristen, Gebühren oder Voraussetzungen.',
    pathwayEyebrow: 'Bewerbungsweg',
    pathwayTitle: 'Vom Eignungscheck zur direkten Bewerbung.',
    pathwayIntro: 'Prüfen Sie Ihren Lebenslauf lokal im Browser, vergleichen Sie reale Kosten und Fristen und bewerben Sie sich ohne Agenturgebühren.',
    steps: [
      { title: 'Eignung mit Atlas AI prüfen', description: 'Datenschutzfreundlicher Lebenslauf-Abgleich direkt in Ihrem Browser.' },
      { title: 'Programme & Kosten vergleichen', description: 'Nach Unterrichtssprache, Budgetobergrenze, Frist-Countdown und Stipendien filtern.' },
      { title: 'CSC 2027 & Fristen verfolgen', description: 'Typ A/B, Agency Numbers, CSCA-Regeln prüfen und kostenlose Frist-Alerts aktivieren.' },
      { title: 'Direkt bewerben — 0 % Provision', description: 'Offizielle Portale kostenlos nutzen oder optionales Vorbereitungspaket ($9.90 / $29) wählen.' },
    ],
  },
  fr: {
    catalogEyebrow: 'Catalogue en ligne',
    catalogTitle: 'Un catalogue national que vous pouvez vérifier.',
    catalogIntro: 'Chaque fiche publique conserve son accès officiel. Les champs inconnus, contradictoires ou périmés restent vides au lieu d’être devinés.',
    officialSources: 'sources officielles',
    latestSourceCheck: 'Dernière vérification des sources',
    policyLink: 'Lire la politique des données',
    noGuessing: 'Inconnu signifie inconnu — aucun délai, tarif ou critère n’est inventé.',
    pathwayEyebrow: 'Parcours de candidature',
    pathwayTitle: 'Du test d’éligibilité à la candidature directe.',
    pathwayIntro: 'Évaluez votre CV en local dans le navigateur, comparez coûts et échéances CSC 2027 et postulez sans commission d’agence.',
    steps: [
      { title: 'Tester votre profil avec Atlas AI', description: 'Analyse privée de CV dans votre navigateur pour cibler les formations adaptées.' },
      { title: 'Comparer programmes et budget', description: 'Filtrez par langue, plafond de frais de scolarité, compte à rebours et bourses.' },
      { title: 'Maîtriser CSC 2027 et CSCA', description: 'Comprenez Type A/B, Agency Number et activez nos alertes gratuites par e-mail.' },
      { title: 'Candidater directement à 0 % de frais', description: 'Accès direct aux portails officiels ou packs optionnels à $9.90 / $29 au lieu de $1,390+.' },
    ],
  },
  es: {
    catalogEyebrow: 'Catálogo activo',
    catalogTitle: 'Un catálogo nacional que puedes auditar.',
    catalogIntro: 'Cada registro público mantiene visible su vía oficial. Los campos desconocidos, contradictorios o caducados quedan vacíos en lugar de estimarse.',
    officialSources: 'fuentes oficiales',
    latestSourceCheck: 'Última revisión de fuentes',
    policyLink: 'Leer la política de datos',
    noGuessing: 'Desconocido significa desconocido: nunca inventamos plazos, tasas ni requisitos.',
    pathwayEyebrow: 'Ruta del solicitante',
    pathwayTitle: 'De la evaluación inicial a la solicitud directa.',
    pathwayIntro: 'Evalúa tu CV de forma privada en tu navegador, compara costes y plazos CSC 2027 y solicita directamente sin comisiones.',
    steps: [
      { title: 'Comprueba tu perfil con Atlas AI', description: 'Lectura privada de CV en tu navegador para detectar programas elegibles y requisitos.' },
      { title: 'Compara programas y coste real', description: 'Filtra por idioma, límite de matrícula, cuenta regresiva de plazos y becas.' },
      { title: 'Domina CSC 2027 y CSCA', description: 'Aclara las rutas Tipo A/B, códigos de agencia y activa alertas gratuitas por correo.' },
      { title: 'Solicita directo con 0 % comisión', description: 'Usa portales oficiales gratis o desbloquea guías profundas desde $9.90 / $29.' },
    ],
  },
} satisfies Record<LaunchLocale, HomeExperienceCopy>

export function getHomeExperienceCopy(locale: LaunchLocale): HomeExperienceCopy {
  return copy[locale]
}

export function formatStudentCityTitle(count: number, locale: LaunchLocale): string {
  const formatted = count.toLocaleString(locale)
  const templates: Record<LaunchLocale, string> = {
    en: `${formatted} student cities, one connected journey`,
    zh: `${formatted} 座留学城市，一条贯通中国的旅程`,
    ru: `${formatted} городов для учёбы — один маршрут по Китаю`,
    de: `${formatted} Studienstädte, eine gemeinsame Reise`,
    fr: `${formatted} villes étudiantes, un même parcours`,
    es: `${formatted} ciudades estudiantiles, un viaje conectado`,
  }
  return templates[locale]
}
