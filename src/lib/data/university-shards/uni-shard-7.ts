import type { LaunchLocale } from '@/i18n/config'
import type { LocalizedText, RealityCheckSummary } from '../types'

type Locale6 = Record<LaunchLocale, string>

interface UniShardSeed {
  slug: string
  livingMin: number
  livingMax: number
  dormRating: 1 | 2 | 3 | 4 | 5
  offCampusRisk: boolean
  englishScore: 1 | 2 | 3 | 4 | 5
  sources: number
  breakdown: Locale6
  dormSummary: Locale6
  watchOut: Locale6
  dormWindow: Locale6
  supervisorOutreachNorms: Locale6
  scholarshipTrap: Locale6
  adminBottlenecks: Locale6
}

function text6(values: Locale6): LocalizedText {
  return values
}
const SHARD_SEEDS: UniShardSeed[] = [
  {
    "slug": "nanjing-audit-university",
    "livingMin": 2200,
    "livingMax": 3800,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 23,
    "breakdown": {
      "en": "Approx. 2200–3800 RMB/mo for housing, meals, and transit in Nanjing; an estimate, not an official fee.",
      "zh": "南京住宿、餐饮与市内通勤月均约 2200–3800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3800 юаней/мес на жильё, питание и транспорт (Нанкин); оценка, не официальный тариф.",
      "de": "Ca. 2200–3800 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Nanjing (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3800 RMB/mois pour logement, repas et transport à Nankin (estimation indicative).",
      "es": "Aprox. 2200–3800 RMB/mes para alojamiento, comida y transporte en Nankín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Nanjing Audit University coordinates international housing in Nanjing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "南京审计大学在南京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Нанкинский университет аудита (Нанкин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Nanjing Audit University vergibt internationale Wohnheimplätze in Nanjing je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Nanjing Audit University gère le logement international à Nankin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Nanjing Audit University gestiona alojamiento internacional en Nankín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Core accounting, finance, and trade fieldwork frequently uses Chinese cases and local enterprise internships, and suburban university-town campuses add metro commute time.",
      "zh": "经管、财会与国贸专业实务案例和本地实习多以中文开展，且部分大学城校区距离主城区较远，需留足地铁通勤时间。",
      "ru": "Практические кейсы по финансам и торговле часто ведутся на китайском, а пригородные кампусы требуют времени на дорогу на метро.",
      "de": "Praxisfälle in Finanzen und Handel laufen oft auf Chinesisch; Vorstadt-Campi erfordern zusätzliche U-Bahn-Pendelzeit.",
      "fr": "Les études de cas en finance et commerce recourent souvent au chinois, et les campus périphériques impliquent un trajet en métro.",
      "es": "Los casos prácticos de finanzas y comercio suelen ser en chino, y los campus universitarios periféricos añaden tiempo de metro."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and audit faculty value quantitative math/statistics coursework and concise CV summaries.",
      "zh": "财经、审计与商科导师青睐数理统计基础扎实、简历结构清晰的申请人。",
      "ru": "Преподаватели экономики и финансов ценят сильную подготовку по математике/статистике и чёткое резюме.",
      "de": "Wirtschafts- und Finanzfakultäten schätzen solide Mathe-/Statistiknoten und einen knappen Lebenslauf.",
      "fr": "Les facultés d’économie et gestion valorisent les bases quantitatives et un CV concis.",
      "es": "Las facultades de economía y finanzas valoran base cuantitativa en estadística y un CV conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "qinghai-university",
    "livingMin": 1600,
    "livingMax": 2700,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 8,
    "breakdown": {
      "en": "Approx. 1600–2700 RMB/mo for housing, meals, and transit in Xining; an estimate, not an official fee.",
      "zh": "西宁住宿、餐饮与市内通勤月均约 1600–2700 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1600–2700 юаней/мес на жильё, питание и транспорт (Синин); оценка, не официальный тариф.",
      "de": "Ca. 1600–2700 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Xining (Richtwert, keine Gebühr).",
      "fr": "Env. 1600–2700 RMB/mois pour logement, repas et transport à Xining (estimation indicative).",
      "es": "Aprox. 1600–2700 RMB/mes para alojamiento, comida y transporte en Xining (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Qinghai University coordinates international housing in Xining, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "青海大学在西宁为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Цинхайский университет (Синин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Qinghai University vergibt internationale Wohnheimplätze in Xining je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Qinghai University gère le logement international à Xining selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Qinghai University gestiona alojamiento internacional en Xining según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Comprehensive, normal, and Chinese-language programs run across Chinese-medium campuses where non-degree vs degree tracks follow distinct visa and dorm rules.",
      "zh": "综合、师范及汉语言进修项目校园生活以中文为主，非学历进修与学历项目在签证类型、校区分配及宿位安排上存在差异。",
      "ru": "На педагогических и языковых программах кампусная среда почти полностью китаеязычная; визовые и жилые правила зависят от типа курса.",
      "de": "Auf Sprach- und Lehramts-Campi dominiert Chinesisch; Visums- und Wohnheimregeln unterscheiden sich je nach Abschluss- oder Sprachkurs.",
      "fr": "Sur les campus de langue et de formation générale, la vie courante est en chinois et les règles de visa ou logement varient selon le cursus.",
      "es": "En programas generales, normales y de idioma predomina el chino; el tipo de visado y residencia varía según sea curso de idioma o grado."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Language, humanities, and normal-university tracks focus on transcripts, study plans, and prior Chinese-language credentials.",
      "zh": "语言、人文与师范类项目主要审核过往成绩单、学习计划及现有汉语水平证明。",
      "ru": "Гуманитарные и языковые программы оценивают аттестат/диплом, учебный план и текущие сертификаты китайского.",
      "de": "Sprach- und geisteswissenschaftliche Fächer prüfen Zeugnisse, Studienplan und vorhandene Chinesisch-Nachweise.",
      "fr": "Les filières de lettres et langues évaluent relevés, projet d’études et justificatifs de chinois.",
      "es": "Las carreras de humanidades e idioma evalúan expediente, plan de estudios y certificados previos de chino."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "peoples-public-security-university-of-china",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 1,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "People's Public Security University of China coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "中国人民公安大学在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Китайский университет общественной безопасности (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "People's Public Security University of China vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "People's Public Security University of China gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "People's Public Security University of China gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Specialized public-security institution with strict campus-access controls and narrow international program eligibility; confirm seat availability before preparing documents.",
      "zh": "公安政法院校实行较严格的校园门禁管理，国际学生项目开放范围相对有限，准备材料前务必先向校方确认当期招生资格。",
      "ru": "Профильный вуз общественной безопасности со строгим пропускным режимом и ограниченным набором иностранцев; уточните допуск заранее.",
      "de": "Spezialhochschule für öffentliche Sicherheit mit strengem Campus-Zugang und begrenzten internationalen Plätzen; Zulassungsberechtigung vorab klären.",
      "fr": "Établissement spécialisé avec contrôle d’accès strict et offre internationale restreinte ; confirmez votre éligibilité avant toute démarche.",
      "es": "Institución especializada con control estricto de acceso al campus y cupos internacionales acotados; confirma elegibilidad antes de postular."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Admissions route through official institutional channels; contact the international office directly rather than individual faculty.",
      "zh": "申请须通过官方招生渠道统一受理，行前建议直接联系国际学生管理部门核实项目开放情况。",
      "ru": "Подача идёт строго через официальный международный отдел; обращайтесь напрямую в приёмную комиссию.",
      "de": "Bewerbungen laufen über offizielle Hochschulkanäle; wenden Sie sich direkt an das International Office.",
      "fr": "Les candidatures passent uniquement par la voie officielle ; contactez directement le bureau international.",
      "es": "Las postulaciones se gestionan por canales oficiales; consulta directamente con la oficina internacional."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "minnan-normal-university",
    "livingMin": 1500,
    "livingMax": 2500,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 7,
    "breakdown": {
      "en": "Approx. 1500–2500 RMB/mo for housing, meals, and transit in Zhangzhou; an estimate, not an official fee.",
      "zh": "漳州住宿、餐饮与市内通勤月均约 1500–2500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1500–2500 юаней/мес на жильё, питание и транспорт (Чжанчжоу); оценка, не официальный тариф.",
      "de": "Ca. 1500–2500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Zhangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 1500–2500 RMB/mois pour logement, repas et transport à Zhangzhou (estimation indicative).",
      "es": "Aprox. 1500–2500 RMB/mes para alojamiento, comida y transporte en Zhangzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Minnan Normal University coordinates international housing in Zhangzhou, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "闽南师范大学在漳州为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Миньнаньский педагогический университет (Чжанчжоу) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Minnan Normal University vergibt internationale Wohnheimplätze in Zhangzhou je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Minnan Normal University gère le logement international à Zhangzhou selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Minnan Normal University gestiona alojamiento internacional en Zhangzhou según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Comprehensive, normal, and Chinese-language programs run across Chinese-medium campuses where non-degree vs degree tracks follow distinct visa and dorm rules.",
      "zh": "综合、师范及汉语言进修项目校园生活以中文为主，非学历进修与学历项目在签证类型、校区分配及宿位安排上存在差异。",
      "ru": "На педагогических и языковых программах кампусная среда почти полностью китаеязычная; визовые и жилые правила зависят от типа курса.",
      "de": "Auf Sprach- und Lehramts-Campi dominiert Chinesisch; Visums- und Wohnheimregeln unterscheiden sich je nach Abschluss- oder Sprachkurs.",
      "fr": "Sur les campus de langue et de formation générale, la vie courante est en chinois et les règles de visa ou logement varient selon le cursus.",
      "es": "En programas generales, normales y de idioma predomina el chino; el tipo de visado y residencia varía según sea curso de idioma o grado."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Language, humanities, and normal-university tracks focus on transcripts, study plans, and prior Chinese-language credentials.",
      "zh": "语言、人文与师范类项目主要审核过往成绩单、学习计划及现有汉语水平证明。",
      "ru": "Гуманитарные и языковые программы оценивают аттестат/диплом, учебный план и текущие сертификаты китайского.",
      "de": "Sprach- und geisteswissenschaftliche Fächer prüfen Zeugnisse, Studienplan und vorhandene Chinesisch-Nachweise.",
      "fr": "Les filières de lettres et langues évaluent relevés, projet d’études et justificatifs de chinois.",
      "es": "Las carreras de humanidades e idioma evalúan expediente, plan de estudios y certificados previos de chino."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "north-china-university-of-technology",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "North China University of Technology coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "北方工业大学在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Северо-Китайский технологический университет (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "North China University of Technology vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "North China University of Technology gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "North China University of Technology gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Applied engineering and lab-based programs may sit on outer-district industrial or university-town campuses; check lab safety rules and winter or commute conditions.",
      "zh": "理工与实验类院系多位于大学城或近郊园区，通勤距离较长；部分北方或高新园区需留意实验规范与季节气候条件。",
      "ru": "Инженерные факультеты нередко расположены в пригородных техногородках; уточните расположение лабораторий, транспорт и сезонный климат.",
      "de": "Ingenieur- und Laborfakultäten liegen oft in Vorort-Campi; Pendelwege, Laborregeln und Klima vorab einplanen.",
      "fr": "Les facultés d’ingénierie se trouvent souvent en périphérie ; vérifiez l’accès aux laboratoires, les trajets et le climat local.",
      "es": "Las facultades de ingeniería suelen ubicarse en parques periféricos; verifica traslados, normas de laboratorio y clima."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and environmental-science advisors review math, physics, or programming transcripts plus concise lab/project experience.",
      "zh": "工科与环境科学导师重点关注数学、物理或编程基础成绩以及简明的实验或项目经历。",
      "ru": "Инженерные научруки смотрят оценки по математике, физике или программированию и краткий опыт в лаборатории.",
      "de": "Ingenieur-Betreuende prüfen Mathe-, Physik- oder Programmiernoten sowie knappe Labor- und Projekterfahrung.",
      "fr": "Les encadrants en ingénierie examinent les notes en maths/physique/code et l’expérience en laboratoire.",
      "es": "Los tutores de ingeniería revisan notas de matemáticas, física o programación y experiencia práctica breve."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "qingdao-university-of-science-and-technology",
    "livingMin": 2300,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 10,
    "breakdown": {
      "en": "Approx. 2300–4000 RMB/mo for housing, meals, and transit in Qingdao; an estimate, not an official fee.",
      "zh": "青岛住宿、餐饮与市内通勤月均约 2300–4000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2300–4000 юаней/мес на жильё, питание и транспорт (Циндао); оценка, не официальный тариф.",
      "de": "Ca. 2300–4000 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Qingdao (Richtwert, keine Gebühr).",
      "fr": "Env. 2300–4000 RMB/mois pour logement, repas et transport à Qingdao (estimation indicative).",
      "es": "Aprox. 2300–4000 RMB/mes para alojamiento, comida y transporte en Qingdao (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Qingdao University of Science and Technology coordinates international housing in Qingdao, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "青岛科技大学在青岛为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Циндаоский университет науки и технологий (Циндао) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Qingdao University of Science and Technology vergibt internationale Wohnheimplätze in Qingdao je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Qingdao University of Science and Technology gère le logement international à Qingdao selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Qingdao University of Science and Technology gestiona alojamiento internacional en Qingdao según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Applied engineering and lab-based programs may sit on outer-district industrial or university-town campuses; check lab safety rules and winter or commute conditions.",
      "zh": "理工与实验类院系多位于大学城或近郊园区，通勤距离较长；部分北方或高新园区需留意实验规范与季节气候条件。",
      "ru": "Инженерные факультеты нередко расположены в пригородных техногородках; уточните расположение лабораторий, транспорт и сезонный климат.",
      "de": "Ingenieur- und Laborfakultäten liegen oft in Vorort-Campi; Pendelwege, Laborregeln und Klima vorab einplanen.",
      "fr": "Les facultés d’ingénierie se trouvent souvent en périphérie ; vérifiez l’accès aux laboratoires, les trajets et le climat local.",
      "es": "Las facultades de ingeniería suelen ubicarse en parques periféricos; verifica traslados, normas de laboratorio y clima."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and environmental-science advisors review math, physics, or programming transcripts plus concise lab/project experience.",
      "zh": "工科与环境科学导师重点关注数学、物理或编程基础成绩以及简明的实验或项目经历。",
      "ru": "Инженерные научруки смотрят оценки по математике, физике или программированию и краткий опыт в лаборатории.",
      "de": "Ingenieur-Betreuende prüfen Mathe-, Physik- oder Programmiernoten sowie knappe Labor- und Projekterfahrung.",
      "fr": "Les encadrants en ingénierie examinent les notes en maths/physique/code et l’expérience en laboratoire.",
      "es": "Los tutores de ingeniería revisan notas de matemáticas, física o programación y experiencia práctica breve."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "nanjing-university-of-finance-and-economics",
    "livingMin": 2200,
    "livingMax": 3800,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 23,
    "breakdown": {
      "en": "Approx. 2200–3800 RMB/mo for housing, meals, and transit in Nanjing; an estimate, not an official fee.",
      "zh": "南京住宿、餐饮与市内通勤月均约 2200–3800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3800 юаней/мес на жильё, питание и транспорт (Нанкин); оценка, не официальный тариф.",
      "de": "Ca. 2200–3800 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Nanjing (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3800 RMB/mois pour logement, repas et transport à Nankin (estimation indicative).",
      "es": "Aprox. 2200–3800 RMB/mes para alojamiento, comida y transporte en Nankín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Nanjing University of Finance and Economics coordinates international housing in Nanjing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "南京财经大学在南京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Нанкинский университет финансов и экономики (Нанкин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Nanjing University of Finance and Economics vergibt internationale Wohnheimplätze in Nanjing je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Nanjing University of Finance and Economics gère le logement international à Nankin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Nanjing University of Finance and Economics gestiona alojamiento internacional en Nankín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Core accounting, finance, and trade fieldwork frequently uses Chinese cases and local enterprise internships, and suburban university-town campuses add metro commute time.",
      "zh": "经管、财会与国贸专业实务案例和本地实习多以中文开展，且部分大学城校区距离主城区较远，需留足地铁通勤时间。",
      "ru": "Практические кейсы по финансам и торговле часто ведутся на китайском, а пригородные кампусы требуют времени на дорогу на метро.",
      "de": "Praxisfälle in Finanzen und Handel laufen oft auf Chinesisch; Vorstadt-Campi erfordern zusätzliche U-Bahn-Pendelzeit.",
      "fr": "Les études de cas en finance et commerce recourent souvent au chinois, et les campus périphériques impliquent un trajet en métro.",
      "es": "Los casos prácticos de finanzas y comercio suelen ser en chino, y los campus universitarios periféricos añaden tiempo de metro."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and audit faculty value quantitative math/statistics coursework and concise CV summaries.",
      "zh": "财经、审计与商科导师青睐数理统计基础扎实、简历结构清晰的申请人。",
      "ru": "Преподаватели экономики и финансов ценят сильную подготовку по математике/статистике и чёткое резюме.",
      "de": "Wirtschafts- und Finanzfakultäten schätzen solide Mathe-/Statistiknoten und einen knappen Lebenslauf.",
      "fr": "Les facultés d’économie et gestion valorisent les bases quantitatives et un CV concis.",
      "es": "Las facultades de economía y finanzas valoran base cuantitativa en estadística y un CV conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "northwest-university-of-political-science-and-law",
    "livingMin": 1800,
    "livingMax": 3100,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 25,
    "breakdown": {
      "en": "Approx. 1800–3100 RMB/mo for housing, meals, and transit in Xi'an; an estimate, not an official fee.",
      "zh": "西安住宿、餐饮与市内通勤月均约 1800–3100 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3100 юаней/мес на жильё, питание и транспорт (Сиань); оценка, не официальный тариф.",
      "de": "Ca. 1800–3100 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Xi'an (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3100 RMB/mois pour logement, repas et transport à Xi'an (estimation indicative).",
      "es": "Aprox. 1800–3100 RMB/mes para alojamiento, comida y transporte en Xi'an (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Northwest University of Political Science and Law coordinates international housing in Xi'an, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "西北政法大学在西安为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Северо-Западный университет политических наук и права (Сиань) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Northwest University of Political Science and Law vergibt internationale Wohnheimplätze in Xi'an je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Northwest University of Political Science and Law gère le logement international à Xi'an selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Northwest University of Political Science and Law gestiona alojamiento internacional en Xi'an según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Chinese law and political-science modules rely heavily on statutory Chinese terminology, and campuses may span urban and suburban Xi’an—verify your school site first.",
      "zh": "法学与政法类课程涉及大量中文法律条文与案例训练，且校区分设长安与雁塔片区，报到前需确认所在学院校区。",
      "ru": "Курсы права и политологии требуют уверенного владения китайской юридической терминологией; уточните кампус (Чанъань или Яньта) заранее.",
      "de": "Rechts- und Politikmodule stützen sich stark auf chinesische Fachterminologie; prüfen Sie vorab den zuständigen Campus in Xi’an.",
      "fr": "Les cours de droit reposent sur une terminologie juridique chinoise exigeante ; vérifiez votre campus à Xi’an avant d’arriver.",
      "es": "Los módulos jurídicos exigen terminología legal en chino; confirma previamente tu campus asignado en Xi’an."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Law and social-science supervisors expect strong academic writing samples, legal research questions, and relevant transcripts.",
      "zh": "法学与政法导师看重学术写作样本、清晰的研究问题及法学或经管成绩背景。",
      "ru": "Научные руководители по праву ждут примеры академических текстов, чёткую тему исследования и выписку оценок.",
      "de": "Betreuende in Jura erwarten schriftliche Arbeitsproben, präzise Forschungsfragen und solide Noten.",
      "fr": "Les encadrants en droit attendent des travaux écrits, une problématique claire et de bons relevés.",
      "es": "Los tutores de derecho esperan muestras de escritura académica, pregunta de investigación y expediente sólido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "northwest-normal-university",
    "livingMin": 1500,
    "livingMax": 2600,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 1500–2600 RMB/mo for housing, meals, and transit in Lanzhou; an estimate, not an official fee.",
      "zh": "兰州住宿、餐饮与市内通勤月均约 1500–2600 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1500–2600 юаней/мес на жильё, питание и транспорт (Ланьчжоу); оценка, не официальный тариф.",
      "de": "Ca. 1500–2600 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Lanzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 1500–2600 RMB/mois pour logement, repas et transport à Lanzhou (estimation indicative).",
      "es": "Aprox. 1500–2600 RMB/mes para alojamiento, comida y transporte en Lanzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Northwest Normal University coordinates international housing in Lanzhou, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "西北师范大学在兰州为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Северо-Западный педагогический университет (Ланьчжоу) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Northwest Normal University vergibt internationale Wohnheimplätze in Lanzhou je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Northwest Normal University gère le logement international à Lanzhou selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Northwest Normal University gestiona alojamiento internacional en Lanzhou según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Comprehensive, normal, and Chinese-language programs run across Chinese-medium campuses where non-degree vs degree tracks follow distinct visa and dorm rules.",
      "zh": "综合、师范及汉语言进修项目校园生活以中文为主，非学历进修与学历项目在签证类型、校区分配及宿位安排上存在差异。",
      "ru": "На педагогических и языковых программах кампусная среда почти полностью китаеязычная; визовые и жилые правила зависят от типа курса.",
      "de": "Auf Sprach- und Lehramts-Campi dominiert Chinesisch; Visums- und Wohnheimregeln unterscheiden sich je nach Abschluss- oder Sprachkurs.",
      "fr": "Sur les campus de langue et de formation générale, la vie courante est en chinois et les règles de visa ou logement varient selon le cursus.",
      "es": "En programas generales, normales y de idioma predomina el chino; el tipo de visado y residencia varía según sea curso de idioma o grado."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Language, humanities, and normal-university tracks focus on transcripts, study plans, and prior Chinese-language credentials.",
      "zh": "语言、人文与师范类项目主要审核过往成绩单、学习计划及现有汉语水平证明。",
      "ru": "Гуманитарные и языковые программы оценивают аттестат/диплом, учебный план и текущие сертификаты китайского.",
      "de": "Sprach- und geisteswissenschaftliche Fächer prüfen Zeugnisse, Studienplan und vorhandene Chinesisch-Nachweise.",
      "fr": "Les filières de lettres et langues évaluent relevés, projet d’études et justificatifs de chinois.",
      "es": "Las carreras de humanidades e idioma evalúan expediente, plan de estudios y certificados previos de chino."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "northeast-electric-power-university",
    "livingMin": 1700,
    "livingMax": 2800,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 1700–2800 RMB/mo for housing, meals, and transit in Jilin; an estimate, not an official fee.",
      "zh": "吉林市住宿、餐饮与市内通勤月均约 1700–2800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1700–2800 юаней/мес на жильё, питание и транспорт (Цзилинь); оценка, не официальный тариф.",
      "de": "Ca. 1700–2800 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Jilin (Richtwert, keine Gebühr).",
      "fr": "Env. 1700–2800 RMB/mois pour logement, repas et transport à Jilin (estimation indicative).",
      "es": "Aprox. 1700–2800 RMB/mes para alojamiento, comida y transporte en Jilin (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Northeast Electric Power University coordinates international housing in Jilin, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "东北电力大学在吉林市为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Северо-Восточный электроэнергетический университет (Цзилинь) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Northeast Electric Power University vergibt internationale Wohnheimplätze in Jilin je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Northeast Electric Power University gère le logement international à Jilin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Northeast Electric Power University gestiona alojamiento internacional en Jilin según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Applied engineering and lab-based programs may sit on outer-district industrial or university-town campuses; check lab safety rules and winter or commute conditions.",
      "zh": "理工与实验类院系多位于大学城或近郊园区，通勤距离较长；部分北方或高新园区需留意实验规范与季节气候条件。",
      "ru": "Инженерные факультеты нередко расположены в пригородных техногородках; уточните расположение лабораторий, транспорт и сезонный климат.",
      "de": "Ingenieur- und Laborfakultäten liegen oft in Vorort-Campi; Pendelwege, Laborregeln und Klima vorab einplanen.",
      "fr": "Les facultés d’ingénierie se trouvent souvent en périphérie ; vérifiez l’accès aux laboratoires, les trajets et le climat local.",
      "es": "Las facultades de ingeniería suelen ubicarse en parques periféricos; verifica traslados, normas de laboratorio y clima."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and environmental-science advisors review math, physics, or programming transcripts plus concise lab/project experience.",
      "zh": "工科与环境科学导师重点关注数学、物理或编程基础成绩以及简明的实验或项目经历。",
      "ru": "Инженерные научруки смотрят оценки по математике, физике или программированию и краткий опыт в лаборатории.",
      "de": "Ingenieur-Betreuende prüfen Mathe-, Physik- oder Programmiernoten sowie knappe Labor- und Projekterfahrung.",
      "fr": "Les encadrants en ingénierie examinent les notes en maths/physique/code et l’expérience en laboratoire.",
      "es": "Los tutores de ingeniería revisan notas de matemáticas, física o programación y experiencia práctica breve."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4111010012",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 1,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Beijing Institute of Fashion Technology coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "北京服装学院在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Beijing Institute of Fashion Technology (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Beijing Institute of Fashion Technology vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Beijing Institute of Fashion Technology gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Beijing Institute of Fashion Technology gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Art, fashion, dance, and theatre tracks carry extra out-of-pocket costs for studio materials, portfolios, or stage gear, and studio critiques run primarily in Chinese.",
      "zh": "艺术、设计与表演类专业需自备画材、面料或演出装备等耗材，且专业课点评与排练沟通高度依赖中文。",
      "ru": "Творческие направления требуют допрасходов на материалы, портфолио или реквизит; студийная критика и репетиции обычно идут на китайском.",
      "de": "Kunst-, Mode-, Tanz- und Theaterfächer verursachen Zusatzkosten für Material oder Ausrüstung; Atelier-Kritiken laufen meist auf Chinesisch.",
      "fr": "Les filières artistiques entraînent des frais de fournitures ou d’équipement scénique, et les critiques d’atelier se font surtout en chinois.",
      "es": "Las carreras artísticas implican gastos extra en materiales o vestuario, y las críticas de taller se realizan principalmente en chino."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Fine-arts and performance departments prioritize portfolios, audition recordings, and artistic statements.",
      "zh": "美术、戏曲与舞蹈院系优先考察专业作品集、视听试演录像及创作陈述。",
      "ru": "Творческие кафедры в первую очередь рассматривают портфолио, видеозаписи прослушиваний и творческое эссе.",
      "de": "Kunst- und Bühnenfächer priorisieren Portfolios, Vorspiel-Videos und künstlerische Exposés.",
      "fr": "Les départements artistiques privilégient le portfolio, les vidéos d’audition et la note d’intention.",
      "es": "Los departamentos artísticos priorizan portafolio, grabaciones de audición y declaración artística."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4111010015",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Beijing Institute of Graphic Communication coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "北京印刷学院在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Beijing Institute of Graphic Communication (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Beijing Institute of Graphic Communication vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Beijing Institute of Graphic Communication gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Beijing Institute of Graphic Communication gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Applied engineering and lab-based programs may sit on outer-district industrial or university-town campuses; check lab safety rules and winter or commute conditions.",
      "zh": "理工与实验类院系多位于大学城或近郊园区，通勤距离较长；部分北方或高新园区需留意实验规范与季节气候条件。",
      "ru": "Инженерные факультеты нередко расположены в пригородных техногородках; уточните расположение лабораторий, транспорт и сезонный климат.",
      "de": "Ingenieur- und Laborfakultäten liegen oft in Vorort-Campi; Pendelwege, Laborregeln und Klima vorab einplanen.",
      "fr": "Les facultés d’ingénierie se trouvent souvent en périphérie ; vérifiez l’accès aux laboratoires, les trajets et le climat local.",
      "es": "Las facultades de ingeniería suelen ubicarse en parques periféricos; verifica traslados, normas de laboratorio y clima."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and environmental-science advisors review math, physics, or programming transcripts plus concise lab/project experience.",
      "zh": "工科与环境科学导师重点关注数学、物理或编程基础成绩以及简明的实验或项目经历。",
      "ru": "Инженерные научруки смотрят оценки по математике, физике или программированию и краткий опыт в лаборатории.",
      "de": "Ingenieur-Betreuende prüfen Mathe-, Physik- oder Programmiernoten sowie knappe Labor- und Projekterfahrung.",
      "fr": "Les encadrants en ingénierie examinent les notes en maths/physique/code et l’expérience en laboratoire.",
      "es": "Los tutores de ingeniería revisan notas de matemáticas, física o programación y experiencia práctica breve."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4111010020",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Beijing University of Agriculture coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "北京农学院在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Beijing University of Agriculture (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Beijing University of Agriculture vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Beijing University of Agriculture gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Beijing University of Agriculture gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Applied engineering and lab-based programs may sit on outer-district industrial or university-town campuses; check lab safety rules and winter or commute conditions.",
      "zh": "理工与实验类院系多位于大学城或近郊园区，通勤距离较长；部分北方或高新园区需留意实验规范与季节气候条件。",
      "ru": "Инженерные факультеты нередко расположены в пригородных техногородках; уточните расположение лабораторий, транспорт и сезонный климат.",
      "de": "Ingenieur- und Laborfakultäten liegen oft in Vorort-Campi; Pendelwege, Laborregeln und Klima vorab einplanen.",
      "fr": "Les facultés d’ingénierie se trouvent souvent en périphérie ; vérifiez l’accès aux laboratoires, les trajets et le climat local.",
      "es": "Las facultades de ingeniería suelen ubicarse en parques periféricos; verifica traslados, normas de laboratorio y clima."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and environmental-science advisors review math, physics, or programming transcripts plus concise lab/project experience.",
      "zh": "工科与环境科学导师重点关注数学、物理或编程基础成绩以及简明的实验或项目经历。",
      "ru": "Инженерные научруки смотрят оценки по математике, физике или программированию и краткий опыт в лаборатории.",
      "de": "Ingenieur-Betreuende prüfen Mathe-, Physik- oder Programmiernoten sowie knappe Labor- und Projekterfahrung.",
      "fr": "Les encadrants en ingénierie examinent les notes en maths/physique/code et l’expérience en laboratoire.",
      "es": "Los tutores de ingeniería revisan notas de matemáticas, física o programación y experiencia práctica breve."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4111010025",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Capital Medical University coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "首都医科大学在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Capital Medical University (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Capital Medical University vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Capital Medical University gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Capital Medical University gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Clinical rotations and affiliated teaching hospitals often sit across different city districts from preclinical classrooms—confirm your training site and medical Chinese requirements early.",
      "zh": "临床见习与附属教学医院常分布于市区不同片区，且临床沟通依赖中文医学术语，行前需核实教学医院位置与汉语要求。",
      "ru": "Клинические базы и больницы часто расположены отдельно от учебного корпуса; заранее уточните площадку практики и требования к медицинскому китайскому.",
      "de": "Lehrkrankenhäuser liegen oft getrennt vom Vorklinik-Campus; Praxisstandort und medizinische Chinesisch-Anforderungen früh prüfen.",
      "fr": "Les hôpitaux d’application sont souvent distincts du campus préclinique ; vérifiez votre site de stage et le niveau de chinois médical.",
      "es": "Los hospitales docentes suelen ubicarse lejos del campus preclínico; confirma sede de rotación y requisitos de chino médico."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Medical and health-science faculties check biology/chemistry transcripts, language readiness, and clinical internship prerequisites.",
      "zh": "医学与健康学院重视生物、化学基础成绩、语言水平及临床实习前置要求。",
      "ru": "Медицинские факультеты проверяют оценки по биологии и химии, языковой уровень и допуск к практике.",
      "de": "Medizin- und Gesundheitsfakultäten prüfen Bio-/Chemienoten, Sprachnachweis und Praxisvoraussetzungen.",
      "fr": "Les facultés de santé vérifient les notes en biologie/chimie, la langue et les prérequis cliniques.",
      "es": "Las facultades de salud revisan notas en biología/química, idioma y requisitos previos clínicos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4111010029",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Capital University of Physical Education and Sports coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "首都体育学院在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Capital University of Physical Education and Sports (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Capital University of Physical Education and Sports vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Capital University of Physical Education and Sports gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Capital University of Physical Education and Sports gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Comprehensive, normal, and Chinese-language programs run across Chinese-medium campuses where non-degree vs degree tracks follow distinct visa and dorm rules.",
      "zh": "综合、师范及汉语言进修项目校园生活以中文为主，非学历进修与学历项目在签证类型、校区分配及宿位安排上存在差异。",
      "ru": "На педагогических и языковых программах кампусная среда почти полностью китаеязычная; визовые и жилые правила зависят от типа курса.",
      "de": "Auf Sprach- und Lehramts-Campi dominiert Chinesisch; Visums- und Wohnheimregeln unterscheiden sich je nach Abschluss- oder Sprachkurs.",
      "fr": "Sur les campus de langue et de formation générale, la vie courante est en chinois et les règles de visa ou logement varient selon le cursus.",
      "es": "En programas generales, normales y de idioma predomina el chino; el tipo de visado y residencia varía según sea curso de idioma o grado."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Language, humanities, and normal-university tracks focus on transcripts, study plans, and prior Chinese-language credentials.",
      "zh": "语言、人文与师范类项目主要审核过往成绩单、学习计划及现有汉语水平证明。",
      "ru": "Гуманитарные и языковые программы оценивают аттестат/диплом, учебный план и текущие сертификаты китайского.",
      "de": "Sprach- und geisteswissenschaftliche Fächer prüfen Zeugnisse, Studienplan und vorhandene Chinesisch-Nachweise.",
      "fr": "Les filières de lettres et langues évaluent relevés, projet d’études et justificatifs de chinois.",
      "es": "Las carreras de humanidades e idioma evalúan expediente, plan de estudios y certificados previos de chino."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4111010049",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 1,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "The National Academy of Chinese Theatre Arts coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "中国戏曲学院在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "The National Academy of Chinese Theatre Arts (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "The National Academy of Chinese Theatre Arts vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "The National Academy of Chinese Theatre Arts gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "The National Academy of Chinese Theatre Arts gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Art, fashion, dance, and theatre tracks carry extra out-of-pocket costs for studio materials, portfolios, or stage gear, and studio critiques run primarily in Chinese.",
      "zh": "艺术、设计与表演类专业需自备画材、面料或演出装备等耗材，且专业课点评与排练沟通高度依赖中文。",
      "ru": "Творческие направления требуют допрасходов на материалы, портфолио или реквизит; студийная критика и репетиции обычно идут на китайском.",
      "de": "Kunst-, Mode-, Tanz- und Theaterfächer verursachen Zusatzkosten für Material oder Ausrüstung; Atelier-Kritiken laufen meist auf Chinesisch.",
      "fr": "Les filières artistiques entraînent des frais de fournitures ou d’équipement scénique, et les critiques d’atelier se font surtout en chinois.",
      "es": "Las carreras artísticas implican gastos extra en materiales o vestuario, y las críticas de taller se realizan principalmente en chino."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Fine-arts and performance departments prioritize portfolios, audition recordings, and artistic statements.",
      "zh": "美术、戏曲与舞蹈院系优先考察专业作品集、视听试演录像及创作陈述。",
      "ru": "Творческие кафедры в первую очередь рассматривают портфолио, видеозаписи прослушиваний и творческое эссе.",
      "de": "Kunst- und Bühnenfächer priorisieren Portfolios, Vorspiel-Videos und künstlerische Exposés.",
      "fr": "Les départements artistiques privilégient le portfolio, les vidéos d’audition et la note d’intention.",
      "es": "Los departamentos artísticos priorizan portafolio, grabaciones de audición y declaración artística."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4111010051",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 1,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Beijing Dance Academy coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "北京舞蹈学院在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Beijing Dance Academy (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Beijing Dance Academy vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Beijing Dance Academy gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Beijing Dance Academy gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Art, fashion, dance, and theatre tracks carry extra out-of-pocket costs for studio materials, portfolios, or stage gear, and studio critiques run primarily in Chinese.",
      "zh": "艺术、设计与表演类专业需自备画材、面料或演出装备等耗材，且专业课点评与排练沟通高度依赖中文。",
      "ru": "Творческие направления требуют допрасходов на материалы, портфолио или реквизит; студийная критика и репетиции обычно идут на китайском.",
      "de": "Kunst-, Mode-, Tanz- und Theaterfächer verursachen Zusatzkosten für Material oder Ausrüstung; Atelier-Kritiken laufen meist auf Chinesisch.",
      "fr": "Les filières artistiques entraînent des frais de fournitures ou d’équipement scénique, et les critiques d’atelier se font surtout en chinois.",
      "es": "Las carreras artísticas implican gastos extra en materiales o vestuario, y las críticas de taller se realizan principalmente en chino."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Fine-arts and performance departments prioritize portfolios, audition recordings, and artistic statements.",
      "zh": "美术、戏曲与舞蹈院系优先考察专业作品集、视听试演录像及创作陈述。",
      "ru": "Творческие кафедры в первую очередь рассматривают портфолио, видеозаписи прослушиваний и творческое эссе.",
      "de": "Kunst- und Bühnenfächer priorisieren Portfolios, Vorspiel-Videos und künstlerische Exposés.",
      "fr": "Les départements artistiques privilégient le portfolio, les vidéos d’audition et la note d’intention.",
      "es": "Los departamentos artísticos priorizan portafolio, grabaciones de audición y declaración artística."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4111011417",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 42,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for housing, meals, and transit in Beijing; an estimate, not an official fee.",
      "zh": "北京住宿、餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на жильё, питание и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, repas et transport à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para alojamiento, comida y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Beijing Union University coordinates international housing in Beijing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "北京联合大学在北京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Beijing Union University (Пекин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Beijing Union University vergibt internationale Wohnheimplätze in Peking je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Beijing Union University gère le logement international à Pékin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Beijing Union University gestiona alojamiento internacional en Pekín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Comprehensive, normal, and Chinese-language programs run across Chinese-medium campuses where non-degree vs degree tracks follow distinct visa and dorm rules.",
      "zh": "综合、师范及汉语言进修项目校园生活以中文为主，非学历进修与学历项目在签证类型、校区分配及宿位安排上存在差异。",
      "ru": "На педагогических и языковых программах кампусная среда почти полностью китаеязычная; визовые и жилые правила зависят от типа курса.",
      "de": "Auf Sprach- und Lehramts-Campi dominiert Chinesisch; Visums- und Wohnheimregeln unterscheiden sich je nach Abschluss- oder Sprachkurs.",
      "fr": "Sur les campus de langue et de formation générale, la vie courante est en chinois et les règles de visa ou logement varient selon le cursus.",
      "es": "En programas generales, normales y de idioma predomina el chino; el tipo de visado y residencia varía según sea curso de idioma o grado."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Language, humanities, and normal-university tracks focus on transcripts, study plans, and prior Chinese-language credentials.",
      "zh": "语言、人文与师范类项目主要审核过往成绩单、学习计划及现有汉语水平证明。",
      "ru": "Гуманитарные и языковые программы оценивают аттестат/диплом, учебный план и текущие сертификаты китайского.",
      "de": "Sprach- und geisteswissenschaftliche Fächer prüfen Zeugnisse, Studienplan und vorhandene Chinesisch-Nachweise.",
      "fr": "Les filières de lettres et langues évaluent relevés, projet d’études et justificatifs de chinois.",
      "es": "Las carreras de humanidades e idioma evalúan expediente, plan de estudios y certificados previos de chino."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4131010262",
    "livingMin": 3600,
    "livingMax": 6500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 39,
    "breakdown": {
      "en": "Approx. 3600–6500 RMB/mo for housing, meals, and transit in Shanghai; an estimate, not an official fee.",
      "zh": "上海住宿、餐饮与市内通勤月均约 3600–6500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3600–6500 юаней/мес на жильё, питание и транспорт (Шанхай); оценка, не официальный тариф.",
      "de": "Ca. 3600–6500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Schanghai (Richtwert, keine Gebühr).",
      "fr": "Env. 3600–6500 RMB/mois pour logement, repas et transport à Shanghai (estimation indicative).",
      "es": "Aprox. 3600–6500 RMB/mes para alojamiento, comida y transporte en Shanghái (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanghai University of Medicine & Health Sciences coordinates international housing in Shanghai, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "上海健康医学院在上海为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Shanghai University of Medicine & Health Sciences (Шанхай) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Shanghai University of Medicine & Health Sciences vergibt internationale Wohnheimplätze in Schanghai je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Shanghai University of Medicine & Health Sciences gère le logement international à Shanghai selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Shanghai University of Medicine & Health Sciences gestiona alojamiento internacional en Shanghái según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Clinical rotations and affiliated teaching hospitals often sit across different city districts from preclinical classrooms—confirm your training site and medical Chinese requirements early.",
      "zh": "临床见习与附属教学医院常分布于市区不同片区，且临床沟通依赖中文医学术语，行前需核实教学医院位置与汉语要求。",
      "ru": "Клинические базы и больницы часто расположены отдельно от учебного корпуса; заранее уточните площадку практики и требования к медицинскому китайскому.",
      "de": "Lehrkrankenhäuser liegen oft getrennt vom Vorklinik-Campus; Praxisstandort und medizinische Chinesisch-Anforderungen früh prüfen.",
      "fr": "Les hôpitaux d’application sont souvent distincts du campus préclinique ; vérifiez votre site de stage et le niveau de chinois médical.",
      "es": "Los hospitales docentes suelen ubicarse lejos del campus preclínico; confirma sede de rotación y requisitos de chino médico."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Medical and health-science faculties check biology/chemistry transcripts, language readiness, and clinical internship prerequisites.",
      "zh": "医学与健康学院重视生物、化学基础成绩、语言水平及临床实习前置要求。",
      "ru": "Медицинские факультеты проверяют оценки по биологии и химии, языковой уровень и допуск к практике.",
      "de": "Medizin- und Gesundheitsfakultäten prüfen Bio-/Chemienoten, Sprachnachweis und Praxisvoraussetzungen.",
      "fr": "Les facultés de santé vérifient les notes en biologie/chimie, la langue et les prérequis cliniques.",
      "es": "Las facultades de salud revisan notas en biología/química, idioma y requisitos previos clínicos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4131010856",
    "livingMin": 3600,
    "livingMax": 6500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 39,
    "breakdown": {
      "en": "Approx. 3600–6500 RMB/mo for housing, meals, and transit in Shanghai; an estimate, not an official fee.",
      "zh": "上海住宿、餐饮与市内通勤月均约 3600–6500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3600–6500 юаней/мес на жильё, питание и транспорт (Шанхай); оценка, не официальный тариф.",
      "de": "Ca. 3600–6500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Schanghai (Richtwert, keine Gebühr).",
      "fr": "Env. 3600–6500 RMB/mois pour logement, repas et transport à Shanghai (estimation indicative).",
      "es": "Aprox. 3600–6500 RMB/mes para alojamiento, comida y transporte en Shanghái (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanghai University of Engineering Science coordinates international housing in Shanghai, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "上海工程技术大学在上海为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Shanghai University of Engineering Science (Шанхай) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Shanghai University of Engineering Science vergibt internationale Wohnheimplätze in Schanghai je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Shanghai University of Engineering Science gère le logement international à Shanghai selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Shanghai University of Engineering Science gestiona alojamiento internacional en Shanghái según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Applied engineering and lab-based programs may sit on outer-district industrial or university-town campuses; check lab safety rules and winter or commute conditions.",
      "zh": "理工与实验类院系多位于大学城或近郊园区，通勤距离较长；部分北方或高新园区需留意实验规范与季节气候条件。",
      "ru": "Инженерные факультеты нередко расположены в пригородных техногородках; уточните расположение лабораторий, транспорт и сезонный климат.",
      "de": "Ingenieur- und Laborfakultäten liegen oft in Vorort-Campi; Pendelwege, Laborregeln und Klima vorab einplanen.",
      "fr": "Les facultés d’ingénierie se trouvent souvent en périphérie ; vérifiez l’accès aux laboratoires, les trajets et le climat local.",
      "es": "Las facultades de ingeniería suelen ubicarse en parques periféricos; verifica traslados, normas de laboratorio y clima."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and environmental-science advisors review math, physics, or programming transcripts plus concise lab/project experience.",
      "zh": "工科与环境科学导师重点关注数学、物理或编程基础成绩以及简明的实验或项目经历。",
      "ru": "Инженерные научруки смотрят оценки по математике, физике или программированию и краткий опыт в лаборатории.",
      "de": "Ingenieur-Betreuende prüfen Mathe-, Physik- oder Programmiernoten sowie knappe Labor- und Projekterfahrung.",
      "fr": "Les encadrants en ingénierie examinent les notes en maths/physique/code et l’expérience en laboratoire.",
      "es": "Los tutores de ingeniería revisan notas de matemáticas, física o programación y experiencia práctica breve."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4131011458",
    "livingMin": 3600,
    "livingMax": 6500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 39,
    "breakdown": {
      "en": "Approx. 3600–6500 RMB/mo for housing, meals, and transit in Shanghai; an estimate, not an official fee.",
      "zh": "上海住宿、餐饮与市内通勤月均约 3600–6500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3600–6500 юаней/мес на жильё, питание и транспорт (Шанхай); оценка, не официальный тариф.",
      "de": "Ca. 3600–6500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Schanghai (Richtwert, keine Gebühr).",
      "fr": "Env. 3600–6500 RMB/mois pour logement, repas et transport à Shanghai (estimation indicative).",
      "es": "Aprox. 3600–6500 RMB/mes para alojamiento, comida y transporte en Shanghái (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanghai DianJi University coordinates international housing in Shanghai, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "上海电机学院在上海为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Shanghai DianJi University (Шанхай) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Shanghai DianJi University vergibt internationale Wohnheimplätze in Schanghai je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Shanghai DianJi University gère le logement international à Shanghai selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Shanghai DianJi University gestiona alojamiento internacional en Shanghái según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Comprehensive, normal, and Chinese-language programs run across Chinese-medium campuses where non-degree vs degree tracks follow distinct visa and dorm rules.",
      "zh": "综合、师范及汉语言进修项目校园生活以中文为主，非学历进修与学历项目在签证类型、校区分配及宿位安排上存在差异。",
      "ru": "На педагогических и языковых программах кампусная среда почти полностью китаеязычная; визовые и жилые правила зависят от типа курса.",
      "de": "Auf Sprach- und Lehramts-Campi dominiert Chinesisch; Visums- und Wohnheimregeln unterscheiden sich je nach Abschluss- oder Sprachkurs.",
      "fr": "Sur les campus de langue et de formation générale, la vie courante est en chinois et les règles de visa ou logement varient selon le cursus.",
      "es": "En programas generales, normales y de idioma predomina el chino; el tipo de visado y residencia varía según sea curso de idioma o grado."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Language, humanities, and normal-university tracks focus on transcripts, study plans, and prior Chinese-language credentials.",
      "zh": "语言、人文与师范类项目主要审核过往成绩单、学习计划及现有汉语水平证明。",
      "ru": "Гуманитарные и языковые программы оценивают аттестат/диплом, учебный план и текущие сертификаты китайского.",
      "de": "Sprach- und geisteswissenschaftliche Fächer prüfen Zeugnisse, Studienplan und vorhandene Chinesisch-Nachweise.",
      "fr": "Les filières de lettres et langues évaluent relevés, projet d’études et justificatifs de chinois.",
      "es": "Las carreras de humanidades e idioma evalúan expediente, plan de estudios y certificados previos de chino."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4131012044",
    "livingMin": 3600,
    "livingMax": 6500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 39,
    "breakdown": {
      "en": "Approx. 3600–6500 RMB/mo for housing, meals, and transit in Shanghai; an estimate, not an official fee.",
      "zh": "上海住宿、餐饮与市内通勤月均约 3600–6500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3600–6500 юаней/мес на жильё, питание и транспорт (Шанхай); оценка, не официальный тариф.",
      "de": "Ca. 3600–6500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Schanghai (Richtwert, keine Gebühr).",
      "fr": "Env. 3600–6500 RMB/mois pour logement, repas et transport à Shanghai (estimation indicative).",
      "es": "Aprox. 3600–6500 RMB/mes para alojamiento, comida y transporte en Shanghái (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanghai Polytechnic University coordinates international housing in Shanghai, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "上海第二工业大学在上海为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Shanghai Polytechnic University (Шанхай) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Shanghai Polytechnic University vergibt internationale Wohnheimplätze in Schanghai je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Shanghai Polytechnic University gère le logement international à Shanghai selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Shanghai Polytechnic University gestiona alojamiento internacional en Shanghái según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Core accounting, finance, and trade fieldwork frequently uses Chinese cases and local enterprise internships, and suburban university-town campuses add metro commute time.",
      "zh": "经管、财会与国贸专业实务案例和本地实习多以中文开展，且部分大学城校区距离主城区较远，需留足地铁通勤时间。",
      "ru": "Практические кейсы по финансам и торговле часто ведутся на китайском, а пригородные кампусы требуют времени на дорогу на метро.",
      "de": "Praxisfälle in Finanzen und Handel laufen oft auf Chinesisch; Vorstadt-Campi erfordern zusätzliche U-Bahn-Pendelzeit.",
      "fr": "Les études de cas en finance et commerce recourent souvent au chinois, et les campus périphériques impliquent un trajet en métro.",
      "es": "Los casos prácticos de finanzas y comercio suelen ser en chino, y los campus universitarios periféricos añaden tiempo de metro."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and audit faculty value quantitative math/statistics coursework and concise CV summaries.",
      "zh": "财经、审计与商科导师青睐数理统计基础扎实、简历结构清晰的申请人。",
      "ru": "Преподаватели экономики и финансов ценят сильную подготовку по математике/статистике и чёткое резюме.",
      "de": "Wirtschafts- und Finanzfakultäten schätzen solide Mathe-/Statistiknoten und einen knappen Lebenslauf.",
      "fr": "Les facultés d’économie et gestion valorisent les bases quantitatives et un CV concis.",
      "es": "Las facultades de economía y finanzas valoran base cuantitativa en estadística y un CV conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4131012050",
    "livingMin": 3600,
    "livingMax": 6500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 39,
    "breakdown": {
      "en": "Approx. 3600–6500 RMB/mo for housing, meals, and transit in Shanghai; an estimate, not an official fee.",
      "zh": "上海住宿、餐饮与市内通勤月均约 3600–6500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3600–6500 юаней/мес на жильё, питание и транспорт (Шанхай); оценка, не официальный тариф.",
      "de": "Ca. 3600–6500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Schanghai (Richtwert, keine Gebühr).",
      "fr": "Env. 3600–6500 RMB/mois pour logement, repas et transport à Shanghai (estimation indicative).",
      "es": "Aprox. 3600–6500 RMB/mes para alojamiento, comida y transporte en Shanghái (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanghai Business School coordinates international housing in Shanghai, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "上海商学院在上海为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Shanghai Business School (Шанхай) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Shanghai Business School vergibt internationale Wohnheimplätze in Schanghai je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Shanghai Business School gère le logement international à Shanghai selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Shanghai Business School gestiona alojamiento internacional en Shanghái según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Core accounting, finance, and trade fieldwork frequently uses Chinese cases and local enterprise internships, and suburban university-town campuses add metro commute time.",
      "zh": "经管、财会与国贸专业实务案例和本地实习多以中文开展，且部分大学城校区距离主城区较远，需留足地铁通勤时间。",
      "ru": "Практические кейсы по финансам и торговле часто ведутся на китайском, а пригородные кампусы требуют времени на дорогу на метро.",
      "de": "Praxisfälle in Finanzen und Handel laufen oft auf Chinesisch; Vorstadt-Campi erfordern zusätzliche U-Bahn-Pendelzeit.",
      "fr": "Les études de cas en finance et commerce recourent souvent au chinois, et les campus périphériques impliquent un trajet en métro.",
      "es": "Los casos prácticos de finanzas y comercio suelen ser en chino, y los campus universitarios periféricos añaden tiempo de metro."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and audit faculty value quantitative math/statistics coursework and concise CV summaries.",
      "zh": "财经、审计与商科导师青睐数理统计基础扎实、简历结构清晰的申请人。",
      "ru": "Преподаватели экономики и финансов ценят сильную подготовку по математике/статистике и чёткое резюме.",
      "de": "Wirtschafts- und Finanzfakultäten schätzen solide Mathe-/Statistiknoten und einen knappen Lebenslauf.",
      "fr": "Les facultés d’économie et gestion valorisent les bases quantitatives et un CV concis.",
      "es": "Las facultades de economía y finanzas valoran base cuantitativa en estadística y un CV conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4131012799",
    "livingMin": 3600,
    "livingMax": 6500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 1,
    "sources": 39,
    "breakdown": {
      "en": "Approx. 3600–6500 RMB/mo for housing, meals, and transit in Shanghai; an estimate, not an official fee.",
      "zh": "上海住宿、餐饮与市内通勤月均约 3600–6500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3600–6500 юаней/мес на жильё, питание и транспорт (Шанхай); оценка, не официальный тариф.",
      "de": "Ca. 3600–6500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Schanghai (Richtwert, keine Gebühr).",
      "fr": "Env. 3600–6500 RMB/mois pour logement, repas et transport à Shanghai (estimation indicative).",
      "es": "Aprox. 3600–6500 RMB/mes para alojamiento, comida y transporte en Shanghái (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanghai Jian Qiao University coordinates international housing in Shanghai, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "上海建桥学院在上海为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Shanghai Jian Qiao University (Шанхай) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Shanghai Jian Qiao University vergibt internationale Wohnheimplätze in Schanghai je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Shanghai Jian Qiao University gère le logement international à Shanghai selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Shanghai Jian Qiao University gestiona alojamiento internacional en Shanghái según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Art, fashion, dance, and theatre tracks carry extra out-of-pocket costs for studio materials, portfolios, or stage gear, and studio critiques run primarily in Chinese.",
      "zh": "艺术、设计与表演类专业需自备画材、面料或演出装备等耗材，且专业课点评与排练沟通高度依赖中文。",
      "ru": "Творческие направления требуют допрасходов на материалы, портфолио или реквизит; студийная критика и репетиции обычно идут на китайском.",
      "de": "Kunst-, Mode-, Tanz- und Theaterfächer verursachen Zusatzkosten für Material oder Ausrüstung; Atelier-Kritiken laufen meist auf Chinesisch.",
      "fr": "Les filières artistiques entraînent des frais de fournitures ou d’équipement scénique, et les critiques d’atelier se font surtout en chinois.",
      "es": "Las carreras artísticas implican gastos extra en materiales o vestuario, y las críticas de taller se realizan principalmente en chino."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Fine-arts and performance departments prioritize portfolios, audition recordings, and artistic statements.",
      "zh": "美术、戏曲与舞蹈院系优先考察专业作品集、视听试演录像及创作陈述。",
      "ru": "Творческие кафедры в первую очередь рассматривают портфолио, видеозаписи прослушиваний и творческое эссе.",
      "de": "Kunst- und Bühnenfächer priorisieren Portfolios, Vorspiel-Videos und künstlerische Exposés.",
      "fr": "Les départements artistiques privilégient le portfolio, les vidéos d’audition et la note d’intention.",
      "es": "Los departamentos artísticos priorizan portafolio, grabaciones de audición y declaración artística."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4131016404",
    "livingMin": 3600,
    "livingMax": 6500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 5,
    "sources": 39,
    "breakdown": {
      "en": "Approx. 3600–6500 RMB/mo for housing, meals, and transit in Shanghai; an estimate, not an official fee.",
      "zh": "上海住宿、餐饮与市内通勤月均约 3600–6500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3600–6500 юаней/мес на жильё, питание и транспорт (Шанхай); оценка, не официальный тариф.",
      "de": "Ca. 3600–6500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Schanghai (Richtwert, keine Gebühr).",
      "fr": "Env. 3600–6500 RMB/mois pour logement, repas et transport à Shanghai (estimation indicative).",
      "es": "Aprox. 3600–6500 RMB/mes para alojamiento, comida y transporte en Shanghái (estimación orientativa)."
    },
    "dormSummary": {
      "en": "NYU Shanghai coordinates international housing in Shanghai, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "上海纽约大学在上海为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "NYU Shanghai (Шанхай) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "NYU Shanghai vergibt internationale Wohnheimplätze in Schanghai je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "NYU Shanghai gère le logement international à Shanghai selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "NYU Shanghai gestiona alojamiento internacional en Shanghái según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Classes follow an English-medium Sino-US curriculum on the Pudong Qiantan campus with distinct university aid; living costs in Pudong run above outer-suburb campuses.",
      "zh": "学校采用全英文中美合办课程体系，主校区位于浦东前滩；资助评定独立于传统 CSC 渠道，且浦东生活与住房成本明显高于远郊校区。",
      "ru": "Обучение ведётся на английском по американо-китайской модели в кампусе Цяньтань (Пудун) со своей системой грантов; расходы в Пудуне выше окраинных кампусов.",
      "de": "Englischsprachiges Sino-US-Curriculum am Campus Qiantan (Pudong) mit eigenem Stipendiensystem; Lebenshaltungskosten liegen über denen äußerer Vororte.",
      "fr": "Cursus sino-américain en anglais sur le campus de Qiantan (Pudong) avec aides propres ; le coût de vie à Pudong dépasse celui des campus périphériques.",
      "es": "Plan sino-estadounidense en inglés en Qiantan (Pudong) con ayudas propias; el costo de vida en Pudong supera al de campus periféricos."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Undergraduate selection uses holistic English-medium review (transcripts, essays, recommendations) rather than direct professor pre-acceptance.",
      "zh": "本科录取采取全英文综合评审（成绩单、文书与推荐信），通常无需先行套磁导师。",
      "ru": "Отбор в бакалавриат идёт через целостную англоязычную оценку (оценки, эссе, рекомендации) без поиска научрука.",
      "de": "Die Auswahl erfolgt ganzheitlich auf Englisch (Zeugnisse, Essays, Gutachten) statt über vorherige Betreuerzusage.",
      "fr": "La sélection suit une évaluation globale en anglais (relevés, essais, lettres) sans accord préalable de tuteur.",
      "es": "La admisión evalúa de forma integral en inglés (notas, ensayos, recomendaciones) sin contacto previo con tutor."
    },
    "scholarshipTrap": {
      "en": "University financial aid follows institutional review rules rather than standard CSC tracks; check renewal GPA and credit rules carefully.",
      "zh": "学校资助体系独立于常规 CSC 渠道，续发需满足校方绩点与学分修读要求，入学前请核对细则。",
      "ru": "Финансовая помощь вуза работает по собственным правилам, отдельно от CSC; заранее проверьте условия продления по GPA.",
      "de": "Hochschulstipendien folgen eigenen Regeln statt Standard-CSC; GPA- und Kreditvorgaben für Verlängerung prüfen.",
      "fr": "Les aides de l’établissement suivent un barème propre hors CSC ; vérifiez les seuils annuels de moyenne et crédits.",
      "es": "Las ayudas financieras siguen reglas propias fuera del sistema CSC; revisa los requisitos anuales de GPA y créditos."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4132010332",
    "livingMin": 2600,
    "livingMax": 4600,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 2600–4600 RMB/mo for housing, meals, and transit in Suzhou; an estimate, not an official fee.",
      "zh": "苏州住宿、餐饮与市内通勤月均约 2600–4600 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2600–4600 юаней/мес на жильё, питание и транспорт (Сучжоу); оценка, не официальный тариф.",
      "de": "Ca. 2600–4600 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Suzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2600–4600 RMB/mois pour logement, repas et transport à Suzhou (estimation indicative).",
      "es": "Aprox. 2600–4600 RMB/mes para alojamiento, comida y transporte en Suzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Suzhou University of Science and Technology coordinates international housing in Suzhou, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "苏州科技大学在苏州为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Suzhou University of Science and Technology (Сучжоу) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Suzhou University of Science and Technology vergibt internationale Wohnheimplätze in Suzhou je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Suzhou University of Science and Technology gère le logement international à Suzhou selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Suzhou University of Science and Technology gestiona alojamiento internacional en Suzhou según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Applied engineering and lab-based programs may sit on outer-district industrial or university-town campuses; check lab safety rules and winter or commute conditions.",
      "zh": "理工与实验类院系多位于大学城或近郊园区，通勤距离较长；部分北方或高新园区需留意实验规范与季节气候条件。",
      "ru": "Инженерные факультеты нередко расположены в пригородных техногородках; уточните расположение лабораторий, транспорт и сезонный климат.",
      "de": "Ingenieur- und Laborfakultäten liegen oft in Vorort-Campi; Pendelwege, Laborregeln und Klima vorab einplanen.",
      "fr": "Les facultés d’ingénierie se trouvent souvent en périphérie ; vérifiez l’accès aux laboratoires, les trajets et le climat local.",
      "es": "Las facultades de ingeniería suelen ubicarse en parques periféricos; verifica traslados, normas de laboratorio y clima."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and environmental-science advisors review math, physics, or programming transcripts plus concise lab/project experience.",
      "zh": "工科与环境科学导师重点关注数学、物理或编程基础成绩以及简明的实验或项目经历。",
      "ru": "Инженерные научруки смотрят оценки по математике, физике или программированию и краткий опыт в лаборатории.",
      "de": "Ingenieur-Betreuende prüfen Mathe-, Physik- oder Programmiernoten sowie knappe Labor- und Projekterfahrung.",
      "fr": "Les encadrants en ingénierie examinent les notes en maths/physique/code et l’expérience en laboratoire.",
      "es": "Los tutores de ingeniería revisan notas de matemáticas, física o programación y experiencia práctica breve."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4132010331",
    "livingMin": 2200,
    "livingMax": 3800,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 1,
    "sources": 23,
    "breakdown": {
      "en": "Approx. 2200–3800 RMB/mo for housing, meals, and transit in Nanjing; an estimate, not an official fee.",
      "zh": "南京住宿、餐饮与市内通勤月均约 2200–3800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3800 юаней/мес на жильё, питание и транспорт (Нанкин); оценка, не официальный тариф.",
      "de": "Ca. 2200–3800 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Nanjing (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3800 RMB/mois pour logement, repas et transport à Nankin (estimation indicative).",
      "es": "Aprox. 2200–3800 RMB/mes para alojamiento, comida y transporte en Nankín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Nanjing University of the Arts coordinates international housing in Nanjing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "南京艺术学院在南京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Nanjing University of the Arts (Нанкин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Nanjing University of the Arts vergibt internationale Wohnheimplätze in Nanjing je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Nanjing University of the Arts gère le logement international à Nankin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Nanjing University of the Arts gestiona alojamiento internacional en Nankín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Art, fashion, dance, and theatre tracks carry extra out-of-pocket costs for studio materials, portfolios, or stage gear, and studio critiques run primarily in Chinese.",
      "zh": "艺术、设计与表演类专业需自备画材、面料或演出装备等耗材，且专业课点评与排练沟通高度依赖中文。",
      "ru": "Творческие направления требуют допрасходов на материалы, портфолио или реквизит; студийная критика и репетиции обычно идут на китайском.",
      "de": "Kunst-, Mode-, Tanz- und Theaterfächer verursachen Zusatzkosten für Material oder Ausrüstung; Atelier-Kritiken laufen meist auf Chinesisch.",
      "fr": "Les filières artistiques entraînent des frais de fournitures ou d’équipement scénique, et les critiques d’atelier se font surtout en chinois.",
      "es": "Las carreras artísticas implican gastos extra en materiales o vestuario, y las críticas de taller se realizan principalmente en chino."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Fine-arts and performance departments prioritize portfolios, audition recordings, and artistic statements.",
      "zh": "美术、戏曲与舞蹈院系优先考察专业作品集、视听试演录像及创作陈述。",
      "ru": "Творческие кафедры в первую очередь рассматривают портфолио, видеозаписи прослушиваний и творческое эссе.",
      "de": "Kunst- und Bühnenfächer priorisieren Portfolios, Vorspiel-Videos und künstlerische Exposés.",
      "fr": "Les départements artistiques privilégient le portfolio, les vidéos d’audition et la note d’intention.",
      "es": "Los departamentos artísticos priorizan portafolio, grabaciones de audición y declaración artística."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4132011276",
    "livingMin": 2200,
    "livingMax": 3800,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 23,
    "breakdown": {
      "en": "Approx. 2200–3800 RMB/mo for housing, meals, and transit in Nanjing; an estimate, not an official fee.",
      "zh": "南京住宿、餐饮与市内通勤月均约 2200–3800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3800 юаней/мес на жильё, питание и транспорт (Нанкин); оценка, не официальный тариф.",
      "de": "Ca. 2200–3800 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Nanjing (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3800 RMB/mois pour logement, repas et transport à Nankin (estimation indicative).",
      "es": "Aprox. 2200–3800 RMB/mes para alojamiento, comida y transporte en Nankín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Nanjing Institute of Technology coordinates international housing in Nanjing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "南京工程学院在南京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Nanjing Institute of Technology (Нанкин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Nanjing Institute of Technology vergibt internationale Wohnheimplätze in Nanjing je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Nanjing Institute of Technology gère le logement international à Nankin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Nanjing Institute of Technology gestiona alojamiento internacional en Nankín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Applied engineering and lab-based programs may sit on outer-district industrial or university-town campuses; check lab safety rules and winter or commute conditions.",
      "zh": "理工与实验类院系多位于大学城或近郊园区，通勤距离较长；部分北方或高新园区需留意实验规范与季节气候条件。",
      "ru": "Инженерные факультеты нередко расположены в пригородных техногородках; уточните расположение лабораторий, транспорт и сезонный климат.",
      "de": "Ingenieur- und Laborfakultäten liegen oft in Vorort-Campi; Pendelwege, Laborregeln und Klima vorab einplanen.",
      "fr": "Les facultés d’ingénierie se trouvent souvent en périphérie ; vérifiez l’accès aux laboratoires, les trajets et le climat local.",
      "es": "Las facultades de ingeniería suelen ubicarse en parques periféricos; verifica traslados, normas de laboratorio y clima."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and environmental-science advisors review math, physics, or programming transcripts plus concise lab/project experience.",
      "zh": "工科与环境科学导师重点关注数学、物理或编程基础成绩以及简明的实验或项目经历。",
      "ru": "Инженерные научруки смотрят оценки по математике, физике или программированию и краткий опыт в лаборатории.",
      "de": "Ingenieur-Betreuende prüfen Mathe-, Physik- oder Programmiernoten sowie knappe Labor- und Projekterfahrung.",
      "fr": "Les encadrants en ingénierie examinent les notes en maths/physique/code et l’expérience en laboratoire.",
      "es": "Los tutores de ingeniería revisan notas de matemáticas, física o programación y experiencia práctica breve."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4133013021",
    "livingMin": 2600,
    "livingMax": 4500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 24,
    "breakdown": {
      "en": "Approx. 2600–4500 RMB/mo for housing, meals, and transit in Hangzhou; an estimate, not an official fee.",
      "zh": "杭州住宿、餐饮与市内通勤月均约 2600–4500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2600–4500 юаней/мес на жильё, питание и транспорт (Ханчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2600–4500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Hangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2600–4500 RMB/mois pour logement, repas et transport à Hangzhou (estimation indicative).",
      "es": "Aprox. 2600–4500 RMB/mes para alojamiento, comida y transporte en Hangzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Hangzhou City University coordinates international housing in Hangzhou, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "浙大城市学院在杭州为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Hangzhou City University (Ханчжоу) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Hangzhou City University vergibt internationale Wohnheimplätze in Hangzhou je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Hangzhou City University gère le logement international à Hangzhou selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Hangzhou City University gestiona alojamiento internacional en Hangzhou según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Applied engineering and lab-based programs may sit on outer-district industrial or university-town campuses; check lab safety rules and winter or commute conditions.",
      "zh": "理工与实验类院系多位于大学城或近郊园区，通勤距离较长；部分北方或高新园区需留意实验规范与季节气候条件。",
      "ru": "Инженерные факультеты нередко расположены в пригородных техногородках; уточните расположение лабораторий, транспорт и сезонный климат.",
      "de": "Ingenieur- und Laborfakultäten liegen oft in Vorort-Campi; Pendelwege, Laborregeln und Klima vorab einplanen.",
      "fr": "Les facultés d’ingénierie se trouvent souvent en périphérie ; vérifiez l’accès aux laboratoires, les trajets et le climat local.",
      "es": "Las facultades de ingeniería suelen ubicarse en parques periféricos; verifica traslados, normas de laboratorio y clima."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and environmental-science advisors review math, physics, or programming transcripts plus concise lab/project experience.",
      "zh": "工科与环境科学导师重点关注数学、物理或编程基础成绩以及简明的实验或项目经历。",
      "ru": "Инженерные научруки смотрят оценки по математике, физике или программированию и краткий опыт в лаборатории.",
      "de": "Ingenieur-Betreuende prüfen Mathe-, Physik- oder Programmiernoten sowie knappe Labor- und Projekterfahrung.",
      "fr": "Les encadrants en ingénierie examinent les notes en maths/physique/code et l’expérience en laboratoire.",
      "es": "Los tutores de ingeniería revisan notas de matemáticas, física o programación y experiencia práctica breve."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4133013022",
    "livingMin": 2400,
    "livingMax": 4200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 11,
    "breakdown": {
      "en": "Approx. 2400–4200 RMB/mo for housing, meals, and transit in Ningbo; an estimate, not an official fee.",
      "zh": "宁波住宿、餐饮与市内通勤月均约 2400–4200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2400–4200 юаней/мес на жильё, питание и транспорт (Нинбо); оценка, не официальный тариф.",
      "de": "Ca. 2400–4200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Ningbo (Richtwert, keine Gebühr).",
      "fr": "Env. 2400–4200 RMB/mois pour logement, repas et transport à Ningbo (estimation indicative).",
      "es": "Aprox. 2400–4200 RMB/mes para alojamiento, comida y transporte en Ningbo (estimación orientativa)."
    },
    "dormSummary": {
      "en": "NingboTech University coordinates international housing in Ningbo, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "浙大宁波理工学院在宁波为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "NingboTech University (Нинбо) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "NingboTech University vergibt internationale Wohnheimplätze in Ningbo je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "NingboTech University gère le logement international à Ningbo selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "NingboTech University gestiona alojamiento internacional en Ningbo según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Core accounting, finance, and trade fieldwork frequently uses Chinese cases and local enterprise internships, and suburban university-town campuses add metro commute time.",
      "zh": "经管、财会与国贸专业实务案例和本地实习多以中文开展，且部分大学城校区距离主城区较远，需留足地铁通勤时间。",
      "ru": "Практические кейсы по финансам и торговле часто ведутся на китайском, а пригородные кампусы требуют времени на дорогу на метро.",
      "de": "Praxisfälle in Finanzen und Handel laufen oft auf Chinesisch; Vorstadt-Campi erfordern zusätzliche U-Bahn-Pendelzeit.",
      "fr": "Les études de cas en finance et commerce recourent souvent au chinois, et les campus périphériques impliquent un trajet en métro.",
      "es": "Los casos prácticos de finanzas y comercio suelen ser en chino, y los campus universitarios periféricos añaden tiempo de metro."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and audit faculty value quantitative math/statistics coursework and concise CV summaries.",
      "zh": "财经、审计与商科导师青睐数理统计基础扎实、简历结构清晰的申请人。",
      "ru": "Преподаватели экономики и финансов ценят сильную подготовку по математике/статистике и чёткое резюме.",
      "de": "Wirtschafts- und Finanzfakultäten schätzen solide Mathe-/Statistiknoten und einen knappen Lebenslauf.",
      "fr": "Les facultés d’économie et gestion valorisent les bases quantitatives et un CV concis.",
      "es": "Las facultades de economía y finanzas valoran base cuantitativa en estadística y un CV conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4132013573",
    "livingMin": 2200,
    "livingMax": 3800,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 23,
    "breakdown": {
      "en": "Approx. 2200–3800 RMB/mo for housing, meals, and transit in Nanjing; an estimate, not an official fee.",
      "zh": "南京住宿、餐饮与市内通勤月均约 2200–3800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3800 юаней/мес на жильё, питание и транспорт (Нанкин); оценка, не официальный тариф.",
      "de": "Ca. 2200–3800 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Nanjing (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3800 RMB/mois pour logement, repas et transport à Nankin (estimation indicative).",
      "es": "Aprox. 2200–3800 RMB/mes para alojamiento, comida y transporte en Nankín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Jinling Institute of Technology coordinates international housing in Nanjing, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "金陵科技学院在南京为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Jinling Institute of Technology (Нанкин) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Jinling Institute of Technology vergibt internationale Wohnheimplätze in Nanjing je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Jinling Institute of Technology gère le logement international à Nankin selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Jinling Institute of Technology gestiona alojamiento internacional en Nankín según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Core accounting, finance, and trade fieldwork frequently uses Chinese cases and local enterprise internships, and suburban university-town campuses add metro commute time.",
      "zh": "经管、财会与国贸专业实务案例和本地实习多以中文开展，且部分大学城校区距离主城区较远，需留足地铁通勤时间。",
      "ru": "Практические кейсы по финансам и торговле часто ведутся на китайском, а пригородные кампусы требуют времени на дорогу на метро.",
      "de": "Praxisfälle in Finanzen und Handel laufen oft auf Chinesisch; Vorstadt-Campi erfordern zusätzliche U-Bahn-Pendelzeit.",
      "fr": "Les études de cas en finance et commerce recourent souvent au chinois, et les campus périphériques impliquent un trajet en métro.",
      "es": "Los casos prácticos de finanzas y comercio suelen ser en chino, y los campus universitarios periféricos añaden tiempo de metro."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and audit faculty value quantitative math/statistics coursework and concise CV summaries.",
      "zh": "财经、审计与商科导师青睐数理统计基础扎实、简历结构清晰的申请人。",
      "ru": "Преподаватели экономики и финансов ценят сильную подготовку по математике/статистике и чёткое резюме.",
      "de": "Wirtschafts- und Finanzfakultäten schätzen solide Mathe-/Statistiknoten und einen knappen Lebenslauf.",
      "fr": "Les facultés d’économie et gestion valorisent les bases quantitatives et un CV concis.",
      "es": "Las facultades de economía y finanzas valoran base cuantitativa en estadística y un CV conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4133011842",
    "livingMin": 2600,
    "livingMax": 4500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 24,
    "breakdown": {
      "en": "Approx. 2600–4500 RMB/mo for housing, meals, and transit in Hangzhou; an estimate, not an official fee.",
      "zh": "杭州住宿、餐饮与市内通勤月均约 2600–4500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2600–4500 юаней/мес на жильё, питание и транспорт (Ханчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2600–4500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Hangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2600–4500 RMB/mois pour logement, repas et transport à Hangzhou (estimation indicative).",
      "es": "Aprox. 2600–4500 RMB/mes para alojamiento, comida y transporte en Hangzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Zhejiang Shuren University coordinates international housing in Hangzhou, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "浙江树人学院在杭州为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Zhejiang Shuren University (Ханчжоу) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Zhejiang Shuren University vergibt internationale Wohnheimplätze in Hangzhou je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Zhejiang Shuren University gère le logement international à Hangzhou selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Zhejiang Shuren University gestiona alojamiento internacional en Hangzhou según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Comprehensive, normal, and Chinese-language programs run across Chinese-medium campuses where non-degree vs degree tracks follow distinct visa and dorm rules.",
      "zh": "综合、师范及汉语言进修项目校园生活以中文为主，非学历进修与学历项目在签证类型、校区分配及宿位安排上存在差异。",
      "ru": "На педагогических и языковых программах кампусная среда почти полностью китаеязычная; визовые и жилые правила зависят от типа курса.",
      "de": "Auf Sprach- und Lehramts-Campi dominiert Chinesisch; Visums- und Wohnheimregeln unterscheiden sich je nach Abschluss- oder Sprachkurs.",
      "fr": "Sur les campus de langue et de formation générale, la vie courante est en chinois et les règles de visa ou logement varient selon le cursus.",
      "es": "En programas generales, normales y de idioma predomina el chino; el tipo de visado y residencia varía según sea curso de idioma o grado."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Language, humanities, and normal-university tracks focus on transcripts, study plans, and prior Chinese-language credentials.",
      "zh": "语言、人文与师范类项目主要审核过往成绩单、学习计划及现有汉语水平证明。",
      "ru": "Гуманитарные и языковые программы оценивают аттестат/диплом, учебный план и текущие сертификаты китайского.",
      "de": "Sprach- und geisteswissenschaftliche Fächer prüfen Zeugnisse, Studienplan und vorhandene Chinesisch-Nachweise.",
      "fr": "Les filières de lettres et langues évaluent relevés, projet d’études et justificatifs de chinois.",
      "es": "Las carreras de humanidades e idioma evalúan expediente, plan de estudios y certificados previos de chino."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "moe-4133010876",
    "livingMin": 2400,
    "livingMax": 4200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 11,
    "breakdown": {
      "en": "Approx. 2400–4200 RMB/mo for housing, meals, and transit in Ningbo; an estimate, not an official fee.",
      "zh": "宁波住宿、餐饮与市内通勤月均约 2400–4200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2400–4200 юаней/мес на жильё, питание и транспорт (Нинбо); оценка, не официальный тариф.",
      "de": "Ca. 2400–4200 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Ningbo (Richtwert, keine Gebühr).",
      "fr": "Env. 2400–4200 RMB/mois pour logement, repas et transport à Ningbo (estimation indicative).",
      "es": "Aprox. 2400–4200 RMB/mes para alojamiento, comida y transporte en Ningbo (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Zhejiang Wanli University coordinates international housing in Ningbo, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "浙江万里学院在宁波为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Zhejiang Wanli University (Нинбо) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Zhejiang Wanli University vergibt internationale Wohnheimplätze in Ningbo je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Zhejiang Wanli University gère le logement international à Ningbo selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Zhejiang Wanli University gestiona alojamiento internacional en Ningbo según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Comprehensive, normal, and Chinese-language programs run across Chinese-medium campuses where non-degree vs degree tracks follow distinct visa and dorm rules.",
      "zh": "综合、师范及汉语言进修项目校园生活以中文为主，非学历进修与学历项目在签证类型、校区分配及宿位安排上存在差异。",
      "ru": "На педагогических и языковых программах кампусная среда почти полностью китаеязычная; визовые и жилые правила зависят от типа курса.",
      "de": "Auf Sprach- und Lehramts-Campi dominiert Chinesisch; Visums- und Wohnheimregeln unterscheiden sich je nach Abschluss- oder Sprachkurs.",
      "fr": "Sur les campus de langue et de formation générale, la vie courante est en chinois et les règles de visa ou logement varient selon le cursus.",
      "es": "En programas generales, normales y de idioma predomina el chino; el tipo de visado y residencia varía según sea curso de idioma o grado."
    },
    "dormWindow": {
      "en": "Dorm reservation windows usually open after admission notices are issued; confirm bed allocation before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Language, humanities, and normal-university tracks focus on transcripts, study plans, and prior Chinese-language credentials.",
      "zh": "语言、人文与师范类项目主要审核过往成绩单、学习计划及现有汉语水平证明。",
      "ru": "Гуманитарные и языковые программы оценивают аттестат/диплом, учебный план и текущие сертификаты китайского.",
      "de": "Sprach- und geisteswissenschaftliche Fächer prüfen Zeugnisse, Studienplan und vorhandene Chinesisch-Nachweise.",
      "fr": "Les filières de lettres et langues évaluent relevés, projet d’études et justificatifs de chinois.",
      "es": "Las carreras de humanidades e idioma evalúan expediente, plan de estudios y certificados previos de chino."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor or college sign-off; confirm teaching language and HSK conditions early.",
      "zh": "奖学金年审关注学业成绩、出勤及院系评议；行前务必核实授课语言与汉语水平考核要求。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва факультета; заранее уточните языковые требования.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Fakultätsvotum; Sprach- und HSK-Vorgaben früh klären.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; vérifiez tôt les exigences linguistiques.",
      "es": "La renovación de becas evalúa notas, asistencia y aval académico; confirma con tiempo los requisitos de idioma."
    },
    "adminBottlenecks": {
      "en": "Orientation weeks concentrate registration, physical-exam clearance, police registration, and residence-permit filings; carry passport and JW201/JW202 originals.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "macau-university-of-science-and-technology",
    "livingMin": 5500,
    "livingMax": 9500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 4,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 5500–9500 MOP/RMB-equiv./mo for housing, meals, and transit in Macao; an estimate, not an official fee.",
      "zh": "澳门住宿、餐饮与市内通勤月均约 5500–9500 元（人民币等值），仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 5500–9500 юаней/мес на жильё, питание и транспорт (Макао); оценка, не официальный тариф.",
      "de": "Ca. 5500–9500 RMB/Monat für Unterkunft, Verpflegung und Nahverkehr in Macau (Richtwert, keine Gebühr).",
      "fr": "Env. 5500–9500 RMB/mois pour logement, repas et transport à Macao (estimation indicative).",
      "es": "Aprox. 5500–9500 RMB/mes para alojamiento, comida y transporte en Macao (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Macau University of Science and Technology coordinates international housing in Macao, though room types and campus allocation depend on your faculty and track; confirm with the international office.",
      "zh": "澳门科技大学在澳门为国际学生协调校内外住宿，具体房型与所在校区随录取学院及项目而定，报到前需向国际处核实。",
      "ru": "Macau University of Science and Technology (Макао) распределяет места в общежитии для иностранцев по факультетам и программам; уточните корпус и тип комнаты заранее.",
      "de": "Macau University of Science and Technology vergibt internationale Wohnheimplätze in Macau je nach Fakultät und Studiengang; Zimmertyp und Campus vorab bestätigen.",
      "fr": "Macau University of Science and Technology gère le logement international à Macao selon la faculté et le cursus ; confirmez le campus auprès du bureau international.",
      "es": "Macau University of Science and Technology gestiona alojamiento internacional en Macao según facultad y programa; confirma sede y tipo de habitación antes de viajar."
    },
    "watchOut": {
      "en": "Macao is a Special Administrative Region with separate immigration, MOP currency, and tight private housing near Taipa; mainland China visa and CSC rules do not apply automatically.",
      "zh": "澳门实行独立出入境管理与澳门元结算，氹仔周边校外租房成本高；内地签证与 CSC 奖学金流程并不自动适用。",
      "ru": "Макао — особый административный район со своей визовой системой, валютой MOP и дорогим жильём в Тайпе; правила материкового Китая и CSC здесь не действуют.",
      "de": "Macau hat eigene Einreisebestimmungen, MOP-Währung und knappen Wohnraum auf Taipa; Festland-Visa und CSC-Regeln gelten nicht automatisch.",
      "fr": "Macao possède son propre régime migratoire, la monnaie MOP et un marché locatif tendu à Taipa ; les règles continentales et bourses CSC ne s’y appliquent pas.",
      "es": "Macao tiene régimen migratorio propio, moneda MOP y alquiler limitado en Taipa; no aplican automáticamente los visados ni becas CSC del continente."
    },
    "dormWindow": {
      "en": "Hall applications follow the university admission calendar in Macao; apply immediately upon receiving an offer.",
      "zh": "澳门高校宿位随录取通知书分批开放申请，收到录取后应尽快登记。",
      "ru": "Заявки на общежитие в Макао открываются по календарю приёма вуза — подавайте сразу после оффера.",
      "de": "Wohnheimanträge folgen dem Macau-Zulassungskalender; direkt nach Erhalt der Zusage bewerben.",
      "fr": "Les demandes de résidence à Macao suivent le calendrier d’admission ; postulez dès réception de l’offre.",
      "es": "Las solicitudes de residencia en Macao siguen el calendario de admisión; postula apenas recibas la oferta."
    },
    "supervisorOutreachNorms": {
      "en": "Art, design, and media advisors evaluate portfolios, creative reels, and English or bilingual readiness.",
      "zh": "影视、设计与互动媒体导师重点审阅作品集、创作样本及双语沟通能力。",
      "ru": "Преподаватели дизайна и медиа оценивают портфолио, шоурилы и знание английского/китайского.",
      "de": "Betreuende in Film und Design prüfen Portfolio, Arbeitsproben sowie Englisch- oder Zweisprachigkeit.",
      "fr": "Les encadrants en art et médias évaluent le portfolio, les réalisations et la maîtrise bilingue.",
      "es": "Los tutores de diseño y medios evalúan portafolio, muestras creativas y dominio bilingüe."
    },
    "scholarshipTrap": {
      "en": "Mainland CSC scholarships generally do not apply in Macao; university or SAR awards tie renewal to strict GPA and progress checks.",
      "zh": "内地 CSC 奖学金一般不适用于澳门；校内或特区资助续发通常与每学年绩点及修读进度严格挂钩。",
      "ru": "Стипендии CSC материкового Китая в Макао обычно не действуют; вузовские гранты требуют строгого соблюдения GPA.",
      "de": "Festland-CSC-Stipendien gelten in Macau meist nicht; lokale Förderungen knüpfen die Verlängerung strikt an den GPA.",
      "fr": "Les bourses CSC continentales ne s’appliquent généralement pas à Macao ; le renouvellement dépend strictement du GPA.",
      "es": "Las becas CSC del continente no suelen aplicar en Macao; las ayudas locales exigen mantener el GPA cada año."
    },
    "adminBottlenecks": {
      "en": "Arrivals in Macao must complete Macao student stay-permit steps, health declarations, and document verification; check authentication rules before departure.",
      "zh": "抵澳后须办理澳门学生逗留许可、健康申报及校内注册，出发前请核对学历与无犯罪等公证认证要求。",
      "ru": "По прибытии в Макао оформляются учебное разрешение на пребывание, медсправка и регистрация; заранее проверьте легализацию документов.",
      "de": "Bei Ankunft in Macau stehen Studienaufenthaltserlaubnis, Gesundheitsmeldung und Immatrikulation an; Beglaubigungen vorab prüfen.",
      "fr": "À l’arrivée à Macao, il faut finaliser le permis de séjour étudiant, les formalités médicales et l’inscription ; vérifiez la légalisation avant le départ.",
      "es": "Al llegar a Macao debes tramitar el permiso de estancia por estudios, control médico y matrícula; verifica la legalización antes de viajar."
    }
  }
]

export const UNI_SHARD_REALITY_CHECKS: Record<string, RealityCheckSummary> = Object.fromEntries(
  SHARD_SEEDS.map((seed) => [
    seed.slug,
    {
      entityType: 'university',
      slug: seed.slug,
      monthlyLivingCostCny: {
        min: seed.livingMin,
        max: seed.livingMax,
        breakdown: text6(seed.breakdown),
      },
      dormReality: {
        rating: seed.dormRating,
        offCampusRisk: seed.offCampusRisk,
        summary: text6(seed.dormSummary),
      },
      englishClassroomScore: seed.englishScore,
      headlineWatchOut: text6(seed.watchOut),
      tier2Insights: {
        dormBookingWindow: text6(seed.dormWindow),
        supervisorOutreachNorms: text6(seed.supervisorOutreachNorms),
        scholarshipRenewalTrap: text6(seed.scholarshipTrap),
        adminBottlenecks: text6(seed.adminBottlenecks),
      },
      communitySourcesCount: seed.sources,
      updatedAt: '2026-12-22',
    } satisfies RealityCheckSummary,
  ]),
)
