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
    "slug": "anhui-medical-university",
    "livingMin": 2100,
    "livingMax": 3500,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 2100–3500 RMB/mo for campus housing, canteens, and local transit in Hefei; an estimate, not an official fee.",
      "zh": "合肥校内住宿、食堂餐饮与市内通勤月均约 2100–3500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2100–3500 юаней/мес на общежитие, столовые и транспорт (Хэфэй); оценка, не официальный тариф.",
      "de": "Ca. 2100–3500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Hefei (Richtwert, keine Gebühr).",
      "fr": "Env. 2100–3500 RMB/mois pour logement, cantines et transports à Hefei (estimation indicative).",
      "es": "Aprox. 2100–3500 RMB/mes para residencia, comedor y transporte en Hefei (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Anhui Medical University provides international dorms in Hefei, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "安徽医科大学在合肥设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Аньхойский медицинский университет (Хэфэй) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Anhui Medical University bietet internationale Wohnheime in Hefei; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Anhui Medical University propose des résidences internationales à Hefei selon la faculté et la disponibilité du campus.",
      "es": "Anhui Medical University dispone de residencias internacionales en Hefei; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "beijing-institute-of-petrochemical-technology",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for campus housing, canteens, and local transit in Beijing; an estimate, not an official fee.",
      "zh": "北京校内住宿、食堂餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на общежитие, столовые и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, cantines et transports à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para residencia, comedor y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Beijing Institute of Petrochemical Technology provides international dorms in Beijing, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "北京石油化工学院在北京设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Пекинский институт нефтехимической технологии (Пекин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Beijing Institute of Petrochemical Technology bietet internationale Wohnheime in Peking; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Beijing Institute of Petrochemical Technology propose des résidences internationales à Pékin selon la faculté et la disponibilité du campus.",
      "es": "Beijing Institute of Petrochemical Technology dispone de residencias internacionales en Pekín; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "beijing-wuzi-university",
    "livingMin": 3500,
    "livingMax": 6200,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 16,
    "breakdown": {
      "en": "Approx. 3500–6200 RMB/mo for campus housing, canteens, and local transit in Beijing; an estimate, not an official fee.",
      "zh": "北京校内住宿、食堂餐饮与市内通勤月均约 3500–6200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3500–6200 юаней/мес на общежитие, столовые и транспорт (Пекин); оценка, не официальный тариф.",
      "de": "Ca. 3500–6200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Peking (Richtwert, keine Gebühr).",
      "fr": "Env. 3500–6200 RMB/mois pour logement, cantines et transports à Pékin (estimation indicative).",
      "es": "Aprox. 3500–6200 RMB/mes para residencia, comedor y transporte en Pekín (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Beijing Wuzi University provides international dorms in Beijing, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "北京物资学院在北京设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Пекинский университет логистики (Пекин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Beijing Wuzi University bietet internationale Wohnheime in Peking; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Beijing Wuzi University propose des résidences internationales à Pékin selon la faculté et la disponibilité du campus.",
      "es": "Beijing Wuzi University dispone de residencias internacionales en Pekín; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Core business coursework and local internships mostly run in Chinese; confirm whether your track uses English or bilingual materials.",
      "zh": "多数商科实务课程与本地实习以中文为主，选读前宜确认培养方案的实际授课与考核语言。",
      "ru": "Практические курсы и стажировки обычно проходят на китайском — уточните рабочий язык трека.",
      "de": "Praxiskurse und lokale Praktika laufen meist auf Chinesisch – Unterrichtssprache genau prüfen.",
      "fr": "Cours appliqués et stages locaux se déroulent souvent en chinois : vérifiez la langue réelle.",
      "es": "Las asignaturas prácticas y pasantías suelen impartirse en chino; confirma el idioma real."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and logistics advisors prefer quantitative coursework, clear career goals, and concise CV summaries.",
      "zh": "经管、金融与物流导师看重数理与统计课程基础，联系导师宜简明附上成绩单与研究兴趣。",
      "ru": "Научруки в экономике и логистике ценят количественную подготовку, краткое резюме и ясные цели.",
      "de": "Wirtschafts- und Logistiklehrstühle schätzen quantitative Grundlagen, CV und klare Studienziele.",
      "fr": "Économie, finance et logistique privilégient bases quantitatives, CV synthétique et objectifs précis.",
      "es": "Economía, finanzas y logística valoran base cuantitativa, CV breve y objetivos claros."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "changchun-university-of-science-and-technology",
    "livingMin": 2000,
    "livingMax": 3400,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 2000–3400 RMB/mo for campus housing, canteens, and local transit in Changchun; an estimate, not an official fee.",
      "zh": "长春校内住宿、食堂餐饮与市内通勤月均约 2000–3400 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2000–3400 юаней/мес на общежитие, столовые и транспорт (Чанчунь); оценка, не официальный тариф.",
      "de": "Ca. 2000–3400 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Changchun (Richtwert, keine Gebühr).",
      "fr": "Env. 2000–3400 RMB/mois pour logement, cantines et transports à Changchun (estimation indicative).",
      "es": "Aprox. 2000–3400 RMB/mes para residencia, comedor y transporte en Changchun (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Changchun University of Science and Technology provides international dorms in Changchun, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "长春理工大学在长春设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Чанчуньский университет науки и технологии (Чанчунь) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Changchun University of Science and Technology bietet internationale Wohnheime in Changchun; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Changchun University of Science and Technology propose des résidences internationales à Changchun selon la faculté et la disponibilité du campus.",
      "es": "Changchun University of Science and Technology dispone de residencias internacionales en Changchun; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Specialized engineering labs may sit in suburban science parks; factor metro or shuttle times into daily schedules.",
      "zh": "部分工科重点实验室设于郊区产业或高教园区，通勤需提前预留地铁或校车时间。",
      "ru": "Профильные лаборатории нередко находятся в технопарках на окраине — учитывайте дорогу.",
      "de": "Speziallabore liegen teils in Vorort-Technologieparks – Pendelzeit mit Metro oder Shuttle einplanen.",
      "fr": "Certains labos se situent en technopole périphérique : prévoyez le temps de métro ou navette.",
      "es": "Varios laboratorios están en parques tecnológicos periféricos; calcula tiempo de metro o bus."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and applied-science labs look for relevant coursework, coding or lab skills, and alignment with faculty research.",
      "zh": "工科与应用科学课题组重视专业课程基础、实验或编程能力及课题匹配度，套磁宜直切主题。",
      "ru": "Инженерные лаборатории оценивают профильные оценки, навыки программирования/эксперимента и совпадение тем.",
      "de": "Ingenieur- und Techniklabore achten auf Fachnoten, Labor-/Programmierpraxis und Themenpassung.",
      "fr": "Les labos d’ingénierie recherchent des bases solides, compétences techniques et adéquation thématique.",
      "es": "Los laboratorios de ingeniería valoran notas técnicas, práctica experimental y afinidad temática."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "changsha-university-of-science-and-technology",
    "livingMin": 2200,
    "livingMax": 3800,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 2200–3800 RMB/mo for campus housing, canteens, and local transit in Changsha; an estimate, not an official fee.",
      "zh": "长沙校内住宿、食堂餐饮与市内通勤月均约 2200–3800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3800 юаней/мес на общежитие, столовые и транспорт (Чанша); оценка, не официальный тариф.",
      "de": "Ca. 2200–3800 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Changsha (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3800 RMB/mois pour logement, cantines et transports à Changsha (estimation indicative).",
      "es": "Aprox. 2200–3800 RMB/mes para residencia, comedor y transporte en Changsha (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Changsha University of Science and Technology provides international dorms in Changsha, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "长沙理工大学在长沙设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Чаншаский университет науки и технологий (Чанша) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Changsha University of Science and Technology bietet internationale Wohnheime in Changsha; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Changsha University of Science and Technology propose des résidences internationales à Changsha selon la faculté et la disponibilité du campus.",
      "es": "Changsha University of Science and Technology dispone de residencias internacionales en Changsha; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Specialized engineering labs may sit in suburban science parks; factor metro or shuttle times into daily schedules.",
      "zh": "部分工科重点实验室设于郊区产业或高教园区，通勤需提前预留地铁或校车时间。",
      "ru": "Профильные лаборатории нередко находятся в технопарках на окраине — учитывайте дорогу.",
      "de": "Speziallabore liegen teils in Vorort-Technologieparks – Pendelzeit mit Metro oder Shuttle einplanen.",
      "fr": "Certains labos se situent en technopole périphérique : prévoyez le temps de métro ou navette.",
      "es": "Varios laboratorios están en parques tecnológicos periféricos; calcula tiempo de metro o bus."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and applied-science labs look for relevant coursework, coding or lab skills, and alignment with faculty research.",
      "zh": "工科与应用科学课题组重视专业课程基础、实验或编程能力及课题匹配度，套磁宜直切主题。",
      "ru": "Инженерные лаборатории оценивают профильные оценки, навыки программирования/эксперимента и совпадение тем.",
      "de": "Ingenieur- und Techniklabore achten auf Fachnoten, Labor-/Programmierpraxis und Themenpassung.",
      "fr": "Les labos d’ingénierie recherchent des bases solides, compétences techniques et adéquation thématique.",
      "es": "Los laboratorios de ingeniería valoran notas técnicas, práctica experimental y afinidad temática."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "chengdu-university-of-information-technology",
    "livingMin": 2400,
    "livingMax": 4200,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 2400–4200 RMB/mo for campus housing, canteens, and local transit in Chengdu; an estimate, not an official fee.",
      "zh": "成都校内住宿、食堂餐饮与市内通勤月均约 2400–4200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2400–4200 юаней/мес на общежитие, столовые и транспорт (Чэнду); оценка, не официальный тариф.",
      "de": "Ca. 2400–4200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Chengdu (Richtwert, keine Gebühr).",
      "fr": "Env. 2400–4200 RMB/mois pour logement, cantines et transports à Chengdu (estimation indicative).",
      "es": "Aprox. 2400–4200 RMB/mes para residencia, comedor y transporte en Chengdu (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Chengdu University of Information Technology provides international dorms in Chengdu, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "成都信息工程大学在成都设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Чэндуский университет информационных технологий (Чэнду) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Chengdu University of Information Technology bietet internationale Wohnheime in Chengdu; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Chengdu University of Information Technology propose des résidences internationales à Chengdu selon la faculté et la disponibilité du campus.",
      "es": "Chengdu University of Information Technology dispone de residencias internacionales en Chengdu; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Specialized engineering labs may sit in suburban science parks; factor metro or shuttle times into daily schedules.",
      "zh": "部分工科重点实验室设于郊区产业或高教园区，通勤需提前预留地铁或校车时间。",
      "ru": "Профильные лаборатории нередко находятся в технопарках на окраине — учитывайте дорогу.",
      "de": "Speziallabore liegen teils in Vorort-Technologieparks – Pendelzeit mit Metro oder Shuttle einplanen.",
      "fr": "Certains labos se situent en technopole périphérique : prévoyez le temps de métro ou navette.",
      "es": "Varios laboratorios están en parques tecnológicos periféricos; calcula tiempo de metro o bus."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and applied-science labs look for relevant coursework, coding or lab skills, and alignment with faculty research.",
      "zh": "工科与应用科学课题组重视专业课程基础、实验或编程能力及课题匹配度，套磁宜直切主题。",
      "ru": "Инженерные лаборатории оценивают профильные оценки, навыки программирования/эксперимента и совпадение тем.",
      "de": "Ingenieur- und Techniklabore achten auf Fachnoten, Labor-/Programmierpraxis und Themenpassung.",
      "fr": "Les labos d’ingénierie recherchent des bases solides, compétences techniques et adéquation thématique.",
      "es": "Los laboratorios de ingeniería valoran notas técnicas, práctica experimental y afinidad temática."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "china-jiliang-university",
    "livingMin": 2600,
    "livingMax": 4500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 2600–4500 RMB/mo for campus housing, canteens, and local transit in Hangzhou; an estimate, not an official fee.",
      "zh": "杭州校内住宿、食堂餐饮与市内通勤月均约 2600–4500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2600–4500 юаней/мес на общежитие, столовые и транспорт (Ханчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2600–4500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Hangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2600–4500 RMB/mois pour logement, cantines et transports à Hangzhou (estimation indicative).",
      "es": "Aprox. 2600–4500 RMB/mes para residencia, comedor y transporte en Hangzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "China Jiliang University provides international dorms in Hangzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "中国计量大学在杭州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Китайский университет метрологии (Ханчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "China Jiliang University bietet internationale Wohnheime in Hangzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "China Jiliang University propose des résidences internationales à Hangzhou selon la faculté et la disponibilité du campus.",
      "es": "China Jiliang University dispone de residencias internacionales en Hangzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Specialized engineering labs may sit in suburban science parks; factor metro or shuttle times into daily schedules.",
      "zh": "部分工科重点实验室设于郊区产业或高教园区，通勤需提前预留地铁或校车时间。",
      "ru": "Профильные лаборатории нередко находятся в технопарках на окраине — учитывайте дорогу.",
      "de": "Speziallabore liegen teils in Vorort-Technologieparks – Pendelzeit mit Metro oder Shuttle einplanen.",
      "fr": "Certains labos se situent en technopole périphérique : prévoyez le temps de métro ou navette.",
      "es": "Varios laboratorios están en parques tecnológicos periféricos; calcula tiempo de metro o bus."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and applied-science labs look for relevant coursework, coding or lab skills, and alignment with faculty research.",
      "zh": "工科与应用科学课题组重视专业课程基础、实验或编程能力及课题匹配度，套磁宜直切主题。",
      "ru": "Инженерные лаборатории оценивают профильные оценки, навыки программирования/эксперимента и совпадение тем.",
      "de": "Ingenieur- und Techniklabore achten auf Fachnoten, Labor-/Programmierpraxis und Themenpassung.",
      "fr": "Les labos d’ingénierie recherchent des bases solides, compétences techniques et adéquation thématique.",
      "es": "Los laboratorios de ingeniería valoran notas técnicas, práctica experimental y afinidad temática."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "chongqing-normal-university",
    "livingMin": 2200,
    "livingMax": 3900,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 12,
    "breakdown": {
      "en": "Approx. 2200–3900 RMB/mo for campus housing, canteens, and local transit in Chongqing; an estimate, not an official fee.",
      "zh": "重庆校内住宿、食堂餐饮与市内通勤月均约 2200–3900 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3900 юаней/мес на общежитие, столовые и транспорт (Чунцин); оценка, не официальный тариф.",
      "de": "Ca. 2200–3900 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Chongqing (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3900 RMB/mois pour logement, cantines et transports à Chongqing (estimation indicative).",
      "es": "Aprox. 2200–3900 RMB/mes para residencia, comedor y transporte en Chongqing (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Chongqing Normal University provides international dorms in Chongqing, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "重庆师范大学在重庆设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Чунцинский педагогический университет (Чунцин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Chongqing Normal University bietet internationale Wohnheime in Chongqing; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Chongqing Normal University propose des résidences internationales à Chongqing selon la faculté et la disponibilité du campus.",
      "es": "Chongqing Normal University dispone de residencias internacionales en Chongqing; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "chongqing-technology-and-business-university",
    "livingMin": 2200,
    "livingMax": 3900,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 2200–3900 RMB/mo for campus housing, canteens, and local transit in Chongqing; an estimate, not an official fee.",
      "zh": "重庆校内住宿、食堂餐饮与市内通勤月均约 2200–3900 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3900 юаней/мес на общежитие, столовые и транспорт (Чунцин); оценка, не официальный тариф.",
      "de": "Ca. 2200–3900 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Chongqing (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3900 RMB/mois pour logement, cantines et transports à Chongqing (estimation indicative).",
      "es": "Aprox. 2200–3900 RMB/mes para residencia, comedor y transporte en Chongqing (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Chongqing Technology and Business University provides international dorms in Chongqing, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "重庆工商大学在重庆设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Чунцинский университет технологии и бизнеса (Чунцин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Chongqing Technology and Business University bietet internationale Wohnheime in Chongqing; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Chongqing Technology and Business University propose des résidences internationales à Chongqing selon la faculté et la disponibilité du campus.",
      "es": "Chongqing Technology and Business University dispone de residencias internacionales en Chongqing; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Core business coursework and local internships mostly run in Chinese; confirm whether your track uses English or bilingual materials.",
      "zh": "多数商科实务课程与本地实习以中文为主，选读前宜确认培养方案的实际授课与考核语言。",
      "ru": "Практические курсы и стажировки обычно проходят на китайском — уточните рабочий язык трека.",
      "de": "Praxiskurse und lokale Praktika laufen meist auf Chinesisch – Unterrichtssprache genau prüfen.",
      "fr": "Cours appliqués et stages locaux se déroulent souvent en chinois : vérifiez la langue réelle.",
      "es": "Las asignaturas prácticas y pasantías suelen impartirse en chino; confirma el idioma real."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and logistics advisors prefer quantitative coursework, clear career goals, and concise CV summaries.",
      "zh": "经管、金融与物流导师看重数理与统计课程基础，联系导师宜简明附上成绩单与研究兴趣。",
      "ru": "Научруки в экономике и логистике ценят количественную подготовку, краткое резюме и ясные цели.",
      "de": "Wirtschafts- und Logistiklehrstühle schätzen quantitative Grundlagen, CV und klare Studienziele.",
      "fr": "Économie, finance et logistique privilégient bases quantitatives, CV synthétique et objectifs précis.",
      "es": "Economía, finanzas y logística valoran base cuantitativa, CV breve y objetivos claros."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "fujian-medical-university",
    "livingMin": 1800,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 10,
    "breakdown": {
      "en": "Approx. 1800–3000 RMB/mo for campus housing, canteens, and local transit in Fuzhou; an estimate, not an official fee.",
      "zh": "福州校内住宿、食堂餐饮与市内通勤月均约 1800–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3000 юаней/мес на общежитие, столовые и транспорт (Фучжоу); оценка, не официальный тариф.",
      "de": "Ca. 1800–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Fuzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3000 RMB/mois pour logement, cantines et transports à Fuzhou (estimation indicative).",
      "es": "Aprox. 1800–3000 RMB/mes para residencia, comedor y transporte en Fuzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Fujian Medical University provides international dorms in Fuzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "福建医科大学在福州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Фуцзяньский медицинский университет (Фучжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Fujian Medical University bietet internationale Wohnheime in Fuzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Fujian Medical University propose des résidences internationales à Fuzhou selon la faculté et la disponibilité du campus.",
      "es": "Fujian Medical University dispone de residencias internacionales en Fuzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "fujian-normal-university",
    "livingMin": 1800,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 1800–3000 RMB/mo for campus housing, canteens, and local transit in Fuzhou; an estimate, not an official fee.",
      "zh": "福州校内住宿、食堂餐饮与市内通勤月均约 1800–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3000 юаней/мес на общежитие, столовые и транспорт (Фучжоу); оценка, не официальный тариф.",
      "de": "Ca. 1800–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Fuzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3000 RMB/mois pour logement, cantines et transports à Fuzhou (estimation indicative).",
      "es": "Aprox. 1800–3000 RMB/mes para residencia, comedor y transporte en Fuzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Fujian Normal University provides international dorms in Fuzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "福建师范大学在福州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Фуцзяньский педагогический университет (Фучжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Fujian Normal University bietet internationale Wohnheime in Fuzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Fujian Normal University propose des résidences internationales à Fuzhou selon la faculté et la disponibilité du campus.",
      "es": "Fujian Normal University dispone de residencias internacionales en Fuzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guangdong-medical-university",
    "livingMin": 2400,
    "livingMax": 4100,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 2400–4100 RMB/mo for campus housing, canteens, and local transit in Dongguan; an estimate, not an official fee.",
      "zh": "东莞校内住宿、食堂餐饮与市内通勤月均约 2400–4100 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2400–4100 юаней/мес на общежитие, столовые и транспорт (Дунгуань); оценка, не официальный тариф.",
      "de": "Ca. 2400–4100 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Dongguan (Richtwert, keine Gebühr).",
      "fr": "Env. 2400–4100 RMB/mois pour logement, cantines et transports à Dongguan (estimation indicative).",
      "es": "Aprox. 2400–4100 RMB/mes para residencia, comedor y transporte en Dongguan (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guangdong Medical University provides international dorms in Dongguan, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "广东医科大学在东莞设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуандунский медицинский университет (Дунгуань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guangdong Medical University bietet internationale Wohnheime in Dongguan; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guangdong Medical University propose des résidences internationales à Dongguan selon la faculté et la disponibilité du campus.",
      "es": "Guangdong Medical University dispone de residencias internacionales en Dongguan; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guangdong-ocean-university",
    "livingMin": 1500,
    "livingMax": 2500,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 11,
    "breakdown": {
      "en": "Approx. 1500–2500 RMB/mo for campus housing, canteens, and local transit in Zhanjiang; an estimate, not an official fee.",
      "zh": "湛江校内住宿、食堂餐饮与市内通勤月均约 1500–2500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1500–2500 юаней/мес на общежитие, столовые и транспорт (Чжаньцзян); оценка, не официальный тариф.",
      "de": "Ca. 1500–2500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Zhanjiang (Richtwert, keine Gebühr).",
      "fr": "Env. 1500–2500 RMB/mois pour logement, cantines et transports à Zhanjiang (estimation indicative).",
      "es": "Aprox. 1500–2500 RMB/mes para residencia, comedor y transporte en Zhanjiang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guangdong Ocean University provides international dorms in Zhanjiang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "广东海洋大学在湛江设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуандунский океанический университет (Чжаньцзян) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guangdong Ocean University bietet internationale Wohnheime in Zhanjiang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guangdong Ocean University propose des résidences internationales à Zhanjiang selon la faculté et la disponibilité du campus.",
      "es": "Guangdong Ocean University dispone de residencias internacionales en Zhanjiang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Specialized engineering labs may sit in suburban science parks; factor metro or shuttle times into daily schedules.",
      "zh": "部分工科重点实验室设于郊区产业或高教园区，通勤需提前预留地铁或校车时间。",
      "ru": "Профильные лаборатории нередко находятся в технопарках на окраине — учитывайте дорогу.",
      "de": "Speziallabore liegen teils in Vorort-Technologieparks – Pendelzeit mit Metro oder Shuttle einplanen.",
      "fr": "Certains labos se situent en technopole périphérique : prévoyez le temps de métro ou navette.",
      "es": "Varios laboratorios están en parques tecnológicos periféricos; calcula tiempo de metro o bus."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and applied-science labs look for relevant coursework, coding or lab skills, and alignment with faculty research.",
      "zh": "工科与应用科学课题组重视专业课程基础、实验或编程能力及课题匹配度，套磁宜直切主题。",
      "ru": "Инженерные лаборатории оценивают профильные оценки, навыки программирования/эксперимента и совпадение тем.",
      "de": "Ingenieur- und Techniklabore achten auf Fachnoten, Labor-/Programmierpraxis und Themenpassung.",
      "fr": "Les labos d’ingénierie recherchent des bases solides, compétences techniques et adéquation thématique.",
      "es": "Los laboratorios de ingeniería valoran notas técnicas, práctica experimental y afinidad temática."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guangdong-pharmaceutical-university",
    "livingMin": 2800,
    "livingMax": 5000,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 12,
    "breakdown": {
      "en": "Approx. 2800–5000 RMB/mo for campus housing, canteens, and local transit in Guangzhou; an estimate, not an official fee.",
      "zh": "广州校内住宿、食堂餐饮与市内通勤月均约 2800–5000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2800–5000 юаней/мес на общежитие, столовые и транспорт (Гуанчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2800–5000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Guangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2800–5000 RMB/mois pour logement, cantines et transports à Canton (estimation indicative).",
      "es": "Aprox. 2800–5000 RMB/mes para residencia, comedor y transporte en Cantón (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guangdong Pharmaceutical University provides international dorms in Guangzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "广东药科大学在广州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуандунский фармацевтический университет (Гуанчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guangdong Pharmaceutical University bietet internationale Wohnheime in Guangzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guangdong Pharmaceutical University propose des résidences internationales à Canton selon la faculté et la disponibilité du campus.",
      "es": "Guangdong Pharmaceutical University dispone de residencias internacionales en Cantón; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guangdong-university-of-finance-and-economics",
    "livingMin": 2800,
    "livingMax": 5000,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 2800–5000 RMB/mo for campus housing, canteens, and local transit in Guangzhou; an estimate, not an official fee.",
      "zh": "广州校内住宿、食堂餐饮与市内通勤月均约 2800–5000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2800–5000 юаней/мес на общежитие, столовые и транспорт (Гуанчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2800–5000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Guangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2800–5000 RMB/mois pour logement, cantines et transports à Canton (estimation indicative).",
      "es": "Aprox. 2800–5000 RMB/mes para residencia, comedor y transporte en Cantón (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guangdong University of Finance and Economics provides international dorms in Guangzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "广东财经大学在广州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуандунский университет финансов и экономики (Гуанчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guangdong University of Finance and Economics bietet internationale Wohnheime in Guangzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guangdong University of Finance and Economics propose des résidences internationales à Canton selon la faculté et la disponibilité du campus.",
      "es": "Guangdong University of Finance and Economics dispone de residencias internacionales en Cantón; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Core business coursework and local internships mostly run in Chinese; confirm whether your track uses English or bilingual materials.",
      "zh": "多数商科实务课程与本地实习以中文为主，选读前宜确认培养方案的实际授课与考核语言。",
      "ru": "Практические курсы и стажировки обычно проходят на китайском — уточните рабочий язык трека.",
      "de": "Praxiskurse und lokale Praktika laufen meist auf Chinesisch – Unterrichtssprache genau prüfen.",
      "fr": "Cours appliqués et stages locaux se déroulent souvent en chinois : vérifiez la langue réelle.",
      "es": "Las asignaturas prácticas y pasantías suelen impartirse en chino; confirma el idioma real."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and logistics advisors prefer quantitative coursework, clear career goals, and concise CV summaries.",
      "zh": "经管、金融与物流导师看重数理与统计课程基础，联系导师宜简明附上成绩单与研究兴趣。",
      "ru": "Научруки в экономике и логистике ценят количественную подготовку, краткое резюме и ясные цели.",
      "de": "Wirtschafts- und Logistiklehrstühle schätzen quantitative Grundlagen, CV und klare Studienziele.",
      "fr": "Économie, finance et logistique privilégient bases quantitatives, CV synthétique et objectifs précis.",
      "es": "Economía, finanzas y logística valoran base cuantitativa, CV breve y objetivos claros."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guangxi-medical-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 11,
    "breakdown": {
      "en": "Approx. 1700–3000 RMB/mo for campus housing, canteens, and local transit in Nanning; an estimate, not an official fee.",
      "zh": "南宁校内住宿、食堂餐饮与市内通勤月均约 1700–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1700–3000 юаней/мес на общежитие, столовые и транспорт (Наньнин); оценка, не официальный тариф.",
      "de": "Ca. 1700–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Nanning (Richtwert, keine Gebühr).",
      "fr": "Env. 1700–3000 RMB/mois pour logement, cantines et transports à Nanning (estimation indicative).",
      "es": "Aprox. 1700–3000 RMB/mes para residencia, comedor y transporte en Nanning (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guangxi Medical University provides international dorms in Nanning, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "广西医科大学在南宁设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуансиский медицинский университет (Наньнин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guangxi Medical University bietet internationale Wohnheime in Nanning; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guangxi Medical University propose des résidences internationales à Nanning selon la faculté et la disponibilité du campus.",
      "es": "Guangxi Medical University dispone de residencias internacionales en Nanning; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guangxi-minzu-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 1700–3000 RMB/mo for campus housing, canteens, and local transit in Nanning; an estimate, not an official fee.",
      "zh": "南宁校内住宿、食堂餐饮与市内通勤月均约 1700–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1700–3000 юаней/мес на общежитие, столовые и транспорт (Наньнин); оценка, не официальный тариф.",
      "de": "Ca. 1700–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Nanning (Richtwert, keine Gebühr).",
      "fr": "Env. 1700–3000 RMB/mois pour logement, cantines et transports à Nanning (estimation indicative).",
      "es": "Aprox. 1700–3000 RMB/mes para residencia, comedor y transporte en Nanning (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guangxi Minzu University provides international dorms in Nanning, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "广西民族大学在南宁设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Университет национальностей Гуанси (Наньнин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guangxi Minzu University bietet internationale Wohnheime in Nanning; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guangxi Minzu University propose des résidences internationales à Nanning selon la faculté et la disponibilité du campus.",
      "es": "Guangxi Minzu University dispone de residencias internacionales en Nanning; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guangxi-normal-university",
    "livingMin": 1800,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 10,
    "breakdown": {
      "en": "Approx. 1800–3000 RMB/mo for campus housing, canteens, and local transit in Guilin; an estimate, not an official fee.",
      "zh": "桂林校内住宿、食堂餐饮与市内通勤月均约 1800–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3000 юаней/мес на общежитие, столовые и транспорт (Гуйлинь); оценка, не официальный тариф.",
      "de": "Ca. 1800–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Guilin (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3000 RMB/mois pour logement, cantines et transports à Guilin (estimation indicative).",
      "es": "Aprox. 1800–3000 RMB/mes para residencia, comedor y transporte en Guilin (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guangxi Normal University provides international dorms in Guilin, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "广西师范大学在桂林设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуансийский педагогический университет (Гуйлинь) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guangxi Normal University bietet internationale Wohnheime in Guilin; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guangxi Normal University propose des résidences internationales à Guilin selon la faculté et la disponibilité du campus.",
      "es": "Guangxi Normal University dispone de residencias internacionales en Guilin; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guangxi-university-of-chinese-medicine",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 1700–3000 RMB/mo for campus housing, canteens, and local transit in Nanning; an estimate, not an official fee.",
      "zh": "南宁校内住宿、食堂餐饮与市内通勤月均约 1700–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1700–3000 юаней/мес на общежитие, столовые и транспорт (Наньнин); оценка, не официальный тариф.",
      "de": "Ca. 1700–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Nanning (Richtwert, keine Gebühr).",
      "fr": "Env. 1700–3000 RMB/mois pour logement, cantines et transports à Nanning (estimation indicative).",
      "es": "Aprox. 1700–3000 RMB/mes para residencia, comedor y transporte en Nanning (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guangxi University of Chinese Medicine provides international dorms in Nanning, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "广西中医药大学在南宁设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуансийский университет китайской медицины (Наньнин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guangxi University of Chinese Medicine bietet internationale Wohnheime in Nanning; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guangxi University of Chinese Medicine propose des résidences internationales à Nanning selon la faculté et la disponibilité du campus.",
      "es": "Guangxi University of Chinese Medicine dispone de residencias internacionales en Nanning; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guangzhou-academy-of-fine-arts",
    "livingMin": 3000,
    "livingMax": 5300,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 1,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 3000–5300 RMB/mo for campus housing, canteens, and local transit in Guangzhou; an estimate, not an official fee.",
      "zh": "广州校内住宿、食堂餐饮与市内通勤月均约 3000–5300 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3000–5300 юаней/мес на общежитие, столовые и транспорт (Гуанчжоу); оценка, не официальный тариф.",
      "de": "Ca. 3000–5300 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Guangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 3000–5300 RMB/mois pour logement, cantines et transports à Canton (estimation indicative).",
      "es": "Aprox. 3000–5300 RMB/mes para residencia, comedor y transporte en Cantón (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guangzhou Academy of Fine Arts provides international dorms in Guangzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "广州美术学院在广州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуанчжоуская академия изящных искусств (Гуанчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guangzhou Academy of Fine Arts bietet internationale Wohnheime in Guangzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guangzhou Academy of Fine Arts propose des résidences internationales à Canton selon la faculté et la disponibilité du campus.",
      "es": "Guangzhou Academy of Fine Arts dispone de residencias internacionales en Cantón; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Studio supplies, framing, and exhibition materials add variable out-of-pocket costs beyond standard campus living expenses.",
      "zh": "画材、模型制作与展览输出会产生额外耗材开支，且工作室课程与点评多以中文进行。",
      "ru": "Материалы для мастерских и выставок дают заметные дополнительные расходы; критика идёт на китайском.",
      "de": "Ateliermaterial und Ausstellungsdrucke verursachen Zusatzkosten; Studio-Kritiken laufen meist auf Chinesisch.",
      "fr": "Fournitures d’atelier et tirages ajoutent un budget spécifique ; les critiques se font en chinois.",
      "es": "Los materiales de taller y montaje suman gastos extra; las críticas de estudio suelen ser en chino."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Fine-arts and design studios evaluate portfolios, medium mastery, and studio readiness ahead of formal advisor pairing.",
      "zh": "美术与设计学院导师重点考察作品集完整性、专业技法与创作方向，联系时宜附精简作品集链接。",
      "ru": "Художественные мастерские прежде всего смотрят портфолио, владение техникой и творческий проект.",
      "de": "Kunst- und Designateliers prüfen zuerst Portfolio, Materialpraxis und künstlerische Ausrichtung.",
      "fr": "Les ateliers d’art évaluent avant tout le portfolio, la maîtrise technique et la démarche.",
      "es": "Los talleres de arte evalúan primero el portafolio, el dominio técnico y la propuesta creativa."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guilin-university-of-electronic-technology",
    "livingMin": 1800,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 11,
    "breakdown": {
      "en": "Approx. 1800–3000 RMB/mo for campus housing, canteens, and local transit in Guilin; an estimate, not an official fee.",
      "zh": "桂林校内住宿、食堂餐饮与市内通勤月均约 1800–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3000 юаней/мес на общежитие, столовые и транспорт (Гуйлинь); оценка, не официальный тариф.",
      "de": "Ca. 1800–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Guilin (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3000 RMB/mois pour logement, cantines et transports à Guilin (estimation indicative).",
      "es": "Aprox. 1800–3000 RMB/mes para residencia, comedor y transporte en Guilin (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guilin University of Electronic Technology provides international dorms in Guilin, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "桂林电子科技大学在桂林设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуйлиньский университет электронных технологий (Гуйлинь) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guilin University of Electronic Technology bietet internationale Wohnheime in Guilin; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guilin University of Electronic Technology propose des résidences internationales à Guilin selon la faculté et la disponibilité du campus.",
      "es": "Guilin University of Electronic Technology dispone de residencias internacionales en Guilin; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Specialized engineering labs may sit in suburban science parks; factor metro or shuttle times into daily schedules.",
      "zh": "部分工科重点实验室设于郊区产业或高教园区，通勤需提前预留地铁或校车时间。",
      "ru": "Профильные лаборатории нередко находятся в технопарках на окраине — учитывайте дорогу.",
      "de": "Speziallabore liegen teils in Vorort-Technologieparks – Pendelzeit mit Metro oder Shuttle einplanen.",
      "fr": "Certains labos se situent en technopole périphérique : prévoyez le temps de métro ou navette.",
      "es": "Varios laboratorios están en parques tecnológicos periféricos; calcula tiempo de metro o bus."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and applied-science labs look for relevant coursework, coding or lab skills, and alignment with faculty research.",
      "zh": "工科与应用科学课题组重视专业课程基础、实验或编程能力及课题匹配度，套磁宜直切主题。",
      "ru": "Инженерные лаборатории оценивают профильные оценки, навыки программирования/эксперимента и совпадение тем.",
      "de": "Ingenieur- und Techniklabore achten auf Fachnoten, Labor-/Programmierpraxis und Themenpassung.",
      "fr": "Les labos d’ingénierie recherchent des bases solides, compétences techniques et adéquation thématique.",
      "es": "Los laboratorios de ingeniería valoran notas técnicas, práctica experimental y afinidad temática."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guilin-university-of-technology",
    "livingMin": 1800,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 16,
    "breakdown": {
      "en": "Approx. 1800–3000 RMB/mo for campus housing, canteens, and local transit in Guilin; an estimate, not an official fee.",
      "zh": "桂林校内住宿、食堂餐饮与市内通勤月均约 1800–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3000 юаней/мес на общежитие, столовые и транспорт (Гуйлинь); оценка, не официальный тариф.",
      "de": "Ca. 1800–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Guilin (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3000 RMB/mois pour logement, cantines et transports à Guilin (estimation indicative).",
      "es": "Aprox. 1800–3000 RMB/mes para residencia, comedor y transporte en Guilin (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guilin University of Technology provides international dorms in Guilin, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "桂林理工大学在桂林设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуйлиньский технологический университет (Гуйлинь) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guilin University of Technology bietet internationale Wohnheime in Guilin; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guilin University of Technology propose des résidences internationales à Guilin selon la faculté et la disponibilité du campus.",
      "es": "Guilin University of Technology dispone de residencias internacionales en Guilin; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Specialized engineering labs may sit in suburban science parks; factor metro or shuttle times into daily schedules.",
      "zh": "部分工科重点实验室设于郊区产业或高教园区，通勤需提前预留地铁或校车时间。",
      "ru": "Профильные лаборатории нередко находятся в технопарках на окраине — учитывайте дорогу.",
      "de": "Speziallabore liegen teils in Vorort-Technologieparks – Pendelzeit mit Metro oder Shuttle einplanen.",
      "fr": "Certains labos se situent en technopole périphérique : prévoyez le temps de métro ou navette.",
      "es": "Varios laboratorios están en parques tecnológicos periféricos; calcula tiempo de metro o bus."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and applied-science labs look for relevant coursework, coding or lab skills, and alignment with faculty research.",
      "zh": "工科与应用科学课题组重视专业课程基础、实验或编程能力及课题匹配度，套磁宜直切主题。",
      "ru": "Инженерные лаборатории оценивают профильные оценки, навыки программирования/эксперимента и совпадение тем.",
      "de": "Ingenieur- und Techniklabore achten auf Fachnoten, Labor-/Programmierpraxis und Themenpassung.",
      "fr": "Les labos d’ingénierie recherchent des bases solides, compétences techniques et adéquation thématique.",
      "es": "Los laboratorios de ingeniería valoran notas técnicas, práctica experimental y afinidad temática."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guizhou-medical-university",
    "livingMin": 1900,
    "livingMax": 3200,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 11,
    "breakdown": {
      "en": "Approx. 1900–3200 RMB/mo for campus housing, canteens, and local transit in Guiyang; an estimate, not an official fee.",
      "zh": "贵阳校内住宿、食堂餐饮与市内通勤月均约 1900–3200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1900–3200 юаней/мес на общежитие, столовые и транспорт (Гуйян); оценка, не официальный тариф.",
      "de": "Ca. 1900–3200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Guiyang (Richtwert, keine Gebühr).",
      "fr": "Env. 1900–3200 RMB/mois pour logement, cantines et transports à Guiyang (estimation indicative).",
      "es": "Aprox. 1900–3200 RMB/mes para residencia, comedor y transporte en Guiyang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guizhou Medical University provides international dorms in Guiyang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "贵州医科大学在贵阳设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуйчжоуский медицинский университет (Гуйян) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guizhou Medical University bietet internationale Wohnheime in Guiyang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guizhou Medical University propose des résidences internationales à Guiyang selon la faculté et la disponibilité du campus.",
      "es": "Guizhou Medical University dispone de residencias internacionales en Guiyang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "guizhou-normal-university",
    "livingMin": 1900,
    "livingMax": 3200,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 10,
    "breakdown": {
      "en": "Approx. 1900–3200 RMB/mo for campus housing, canteens, and local transit in Guiyang; an estimate, not an official fee.",
      "zh": "贵阳校内住宿、食堂餐饮与市内通勤月均约 1900–3200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1900–3200 юаней/мес на общежитие, столовые и транспорт (Гуйян); оценка, не официальный тариф.",
      "de": "Ca. 1900–3200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Guiyang (Richtwert, keine Gebühr).",
      "fr": "Env. 1900–3200 RMB/mois pour logement, cantines et transports à Guiyang (estimation indicative).",
      "es": "Aprox. 1900–3200 RMB/mes para residencia, comedor y transporte en Guiyang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Guizhou Normal University provides international dorms in Guiyang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "贵州师范大学在贵阳设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Гуйчжоуский педагогический университет (Гуйян) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Guizhou Normal University bietet internationale Wohnheime in Guiyang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Guizhou Normal University propose des résidences internationales à Guiyang selon la faculté et la disponibilité du campus.",
      "es": "Guizhou Normal University dispone de residencias internacionales en Guiyang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "hainan-normal-university",
    "livingMin": 2200,
    "livingMax": 3700,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 2200–3700 RMB/mo for campus housing, canteens, and local transit in Haikou; an estimate, not an official fee.",
      "zh": "海口校内住宿、食堂餐饮与市内通勤月均约 2200–3700 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3700 юаней/мес на общежитие, столовые и транспорт (Хайкоу); оценка, не официальный тариф.",
      "de": "Ca. 2200–3700 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Haikou (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3700 RMB/mois pour logement, cantines et transports à Haikou (estimation indicative).",
      "es": "Aprox. 2200–3700 RMB/mes para residencia, comedor y transporte en Haikou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Hainan Normal University provides international dorms in Haikou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "海南师范大学在海口设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Хайнаньский педагогический университет (Хайкоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Hainan Normal University bietet internationale Wohnheime in Haikou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Hainan Normal University propose des résidences internationales à Haikou selon la faculté et la disponibilité du campus.",
      "es": "Hainan Normal University dispone de residencias internacionales en Haikou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "harbin-normal-university",
    "livingMin": 2000,
    "livingMax": 3500,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 2000–3500 RMB/mo for campus housing, canteens, and local transit in Harbin; an estimate, not an official fee.",
      "zh": "哈尔滨校内住宿、食堂餐饮与市内通勤月均约 2000–3500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2000–3500 юаней/мес на общежитие, столовые и транспорт (Харбин); оценка, не официальный тариф.",
      "de": "Ca. 2000–3500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Harbin (Richtwert, keine Gebühr).",
      "fr": "Env. 2000–3500 RMB/mois pour logement, cantines et transports à Harbin (estimation indicative).",
      "es": "Aprox. 2000–3500 RMB/mes para residencia, comedor y transporte en Harbin (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Harbin Normal University provides international dorms in Harbin, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "哈尔滨师范大学在哈尔滨设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Харбинский педагогический университет (Харбин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Harbin Normal University bietet internationale Wohnheime in Harbin; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Harbin Normal University propose des résidences internationales à Harbin selon la faculté et la disponibilité du campus.",
      "es": "Harbin Normal University dispone de residencias internacionales en Harbin; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "hebei-medical-university",
    "livingMin": 1600,
    "livingMax": 2800,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 1600–2800 RMB/mo for campus housing, canteens, and local transit in Shijiazhuang; an estimate, not an official fee.",
      "zh": "石家庄校内住宿、食堂餐饮与市内通勤月均约 1600–2800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1600–2800 юаней/мес на общежитие, столовые и транспорт (Шицзячжуан); оценка, не официальный тариф.",
      "de": "Ca. 1600–2800 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Shijiazhuang (Richtwert, keine Gebühr).",
      "fr": "Env. 1600–2800 RMB/mois pour logement, cantines et transports à Shijiazhuang (estimation indicative).",
      "es": "Aprox. 1600–2800 RMB/mes para residencia, comedor y transporte en Shijiazhuang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Hebei Medical University provides international dorms in Shijiazhuang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "河北医科大学在石家庄设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Хэбэйский медицинский университет (Шицзячжуан) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Hebei Medical University bietet internationale Wohnheime in Shijiazhuang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Hebei Medical University propose des résidences internationales à Shijiazhuang selon la faculté et la disponibilité du campus.",
      "es": "Hebei Medical University dispone de residencias internacionales en Shijiazhuang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "hebei-normal-university",
    "livingMin": 1600,
    "livingMax": 2800,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 16,
    "breakdown": {
      "en": "Approx. 1600–2800 RMB/mo for campus housing, canteens, and local transit in Shijiazhuang; an estimate, not an official fee.",
      "zh": "石家庄校内住宿、食堂餐饮与市内通勤月均约 1600–2800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1600–2800 юаней/мес на общежитие, столовые и транспорт (Шицзячжуан); оценка, не официальный тариф.",
      "de": "Ca. 1600–2800 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Shijiazhuang (Richtwert, keine Gebühr).",
      "fr": "Env. 1600–2800 RMB/mois pour logement, cantines et transports à Shijiazhuang (estimation indicative).",
      "es": "Aprox. 1600–2800 RMB/mes para residencia, comedor y transporte en Shijiazhuang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Hebei Normal University provides international dorms in Shijiazhuang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "河北师范大学在石家庄设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Хэбэйский педагогический университет (Шицзячжуан) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Hebei Normal University bietet internationale Wohnheime in Shijiazhuang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Hebei Normal University propose des résidences internationales à Shijiazhuang selon la faculté et la disponibilité du campus.",
      "es": "Hebei Normal University dispone de residencias internacionales en Shijiazhuang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "hebei-university",
    "livingMin": 1800,
    "livingMax": 3100,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 1800–3100 RMB/mo for campus housing, canteens, and local transit in Baoding; an estimate, not an official fee.",
      "zh": "保定校内住宿、食堂餐饮与市内通勤月均约 1800–3100 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3100 юаней/мес на общежитие, столовые и транспорт (Баодин); оценка, не официальный тариф.",
      "de": "Ca. 1800–3100 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Baoding (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3100 RMB/mois pour logement, cantines et transports à Baoding (estimation indicative).",
      "es": "Aprox. 1800–3100 RMB/mes para residencia, comedor y transporte en Baoding (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Hebei University provides international dorms in Baoding, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "河北大学在保定设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Хэбэйский университет (Баодин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Hebei University bietet internationale Wohnheime in Baoding; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Hebei University propose des résidences internationales à Baoding selon la faculté et la disponibilité du campus.",
      "es": "Hebei University dispone de residencias internacionales en Baoding; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "henan-normal-university",
    "livingMin": 1400,
    "livingMax": 2400,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 16,
    "breakdown": {
      "en": "Approx. 1400–2400 RMB/mo for campus housing, canteens, and local transit in Xinxiang; an estimate, not an official fee.",
      "zh": "新乡校内住宿、食堂餐饮与市内通勤月均约 1400–2400 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1400–2400 юаней/мес на общежитие, столовые и транспорт (Синьсян); оценка, не официальный тариф.",
      "de": "Ca. 1400–2400 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Xinxiang (Richtwert, keine Gebühr).",
      "fr": "Env. 1400–2400 RMB/mois pour logement, cantines et transports à Xinxiang (estimation indicative).",
      "es": "Aprox. 1400–2400 RMB/mes para residencia, comedor y transporte en Xinxiang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Henan Normal University provides international dorms in Xinxiang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "河南师范大学在新乡设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Хэнаньский педагогический университет (Синьсян) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Henan Normal University bietet internationale Wohnheime in Xinxiang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Henan Normal University propose des résidences internationales à Xinxiang selon la faculté et la disponibilité du campus.",
      "es": "Henan Normal University dispone de residencias internacionales en Xinxiang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "henan-university-of-technology",
    "livingMin": 1900,
    "livingMax": 3200,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 1900–3200 RMB/mo for campus housing, canteens, and local transit in Zhengzhou; an estimate, not an official fee.",
      "zh": "郑州校内住宿、食堂餐饮与市内通勤月均约 1900–3200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1900–3200 юаней/мес на общежитие, столовые и транспорт (Чжэнчжоу); оценка, не официальный тариф.",
      "de": "Ca. 1900–3200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Zhengzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 1900–3200 RMB/mois pour logement, cantines et transports à Zhengzhou (estimation indicative).",
      "es": "Aprox. 1900–3200 RMB/mes para residencia, comedor y transporte en Zhengzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Henan University of Technology provides international dorms in Zhengzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "河南工业大学在郑州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Хэнаньский технологический университет (Чжэнчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Henan University of Technology bietet internationale Wohnheime in Zhengzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Henan University of Technology propose des résidences internationales à Zhengzhou selon la faculté et la disponibilité du campus.",
      "es": "Henan University of Technology dispone de residencias internacionales en Zhengzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Specialized engineering labs may sit in suburban science parks; factor metro or shuttle times into daily schedules.",
      "zh": "部分工科重点实验室设于郊区产业或高教园区，通勤需提前预留地铁或校车时间。",
      "ru": "Профильные лаборатории нередко находятся в технопарках на окраине — учитывайте дорогу.",
      "de": "Speziallabore liegen teils in Vorort-Technologieparks – Pendelzeit mit Metro oder Shuttle einplanen.",
      "fr": "Certains labos se situent en technopole périphérique : prévoyez le temps de métro ou navette.",
      "es": "Varios laboratorios están en parques tecnológicos periféricos; calcula tiempo de metro o bus."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Engineering and applied-science labs look for relevant coursework, coding or lab skills, and alignment with faculty research.",
      "zh": "工科与应用科学课题组重视专业课程基础、实验或编程能力及课题匹配度，套磁宜直切主题。",
      "ru": "Инженерные лаборатории оценивают профильные оценки, навыки программирования/эксперимента и совпадение тем.",
      "de": "Ingenieur- und Techniklabore achten auf Fachnoten, Labor-/Programmierpraxis und Themenpassung.",
      "fr": "Les labos d’ingénierie recherchent des bases solides, compétences techniques et adéquation thématique.",
      "es": "Los laboratorios de ingeniería valoran notas técnicas, práctica experimental y afinidad temática."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "hubei-university",
    "livingMin": 2000,
    "livingMax": 3500,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 2000–3500 RMB/mo for campus housing, canteens, and local transit in Wuhan; an estimate, not an official fee.",
      "zh": "武汉校内住宿、食堂餐饮与市内通勤月均约 2000–3500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2000–3500 юаней/мес на общежитие, столовые и транспорт (Ухань); оценка, не официальный тариф.",
      "de": "Ca. 2000–3500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Wuhan (Richtwert, keine Gebühr).",
      "fr": "Env. 2000–3500 RMB/mois pour logement, cantines et transports à Wuhan (estimation indicative).",
      "es": "Aprox. 2000–3500 RMB/mes para residencia, comedor y transporte en Wuhan (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Hubei University provides international dorms in Wuhan, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "湖北大学在武汉设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Хубэйский университет (Ухань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Hubei University bietet internationale Wohnheime in Wuhan; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Hubei University propose des résidences internationales à Wuhan selon la faculté et la disponibilité du campus.",
      "es": "Hubei University dispone de residencias internacionales en Wuhan; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "hunan-university-of-technology-and-business",
    "livingMin": 2200,
    "livingMax": 3800,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 12,
    "breakdown": {
      "en": "Approx. 2200–3800 RMB/mo for campus housing, canteens, and local transit in Changsha; an estimate, not an official fee.",
      "zh": "长沙校内住宿、食堂餐饮与市内通勤月均约 2200–3800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3800 юаней/мес на общежитие, столовые и транспорт (Чанша); оценка, не официальный тариф.",
      "de": "Ca. 2200–3800 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Changsha (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3800 RMB/mois pour logement, cantines et transports à Changsha (estimation indicative).",
      "es": "Aprox. 2200–3800 RMB/mes para residencia, comedor y transporte en Changsha (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Hunan University of Technology and Business provides international dorms in Changsha, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "湖南工商大学在长沙设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Хунаньский университет технологий и бизнеса (Чанша) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Hunan University of Technology and Business bietet internationale Wohnheime in Changsha; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Hunan University of Technology and Business propose des résidences internationales à Changsha selon la faculté et la disponibilité du campus.",
      "es": "Hunan University of Technology and Business dispone de residencias internacionales en Changsha; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Core business coursework and local internships mostly run in Chinese; confirm whether your track uses English or bilingual materials.",
      "zh": "多数商科实务课程与本地实习以中文为主，选读前宜确认培养方案的实际授课与考核语言。",
      "ru": "Практические курсы и стажировки обычно проходят на китайском — уточните рабочий язык трека.",
      "de": "Praxiskurse und lokale Praktika laufen meist auf Chinesisch – Unterrichtssprache genau prüfen.",
      "fr": "Cours appliqués et stages locaux se déroulent souvent en chinois : vérifiez la langue réelle.",
      "es": "Las asignaturas prácticas y pasantías suelen impartirse en chino; confirma el idioma real."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and logistics advisors prefer quantitative coursework, clear career goals, and concise CV summaries.",
      "zh": "经管、金融与物流导师看重数理与统计课程基础，联系导师宜简明附上成绩单与研究兴趣。",
      "ru": "Научруки в экономике и логистике ценят количественную подготовку, краткое резюме и ясные цели.",
      "de": "Wirtschafts- und Logistiklehrstühle schätzen quantitative Grundlagen, CV und klare Studienziele.",
      "fr": "Économie, finance et logistique privilégient bases quantitatives, CV synthétique et objectifs précis.",
      "es": "Economía, finanzas y logística valoran base cuantitativa, CV breve y objetivos claros."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "inner-mongolia-normal-university",
    "livingMin": 1800,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 1,
    "sources": 9,
    "breakdown": {
      "en": "Approx. 1800–3000 RMB/mo for campus housing, canteens, and local transit in Hohhot; an estimate, not an official fee.",
      "zh": "呼和浩特校内住宿、食堂餐饮与市内通勤月均约 1800–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3000 юаней/мес на общежитие, столовые и транспорт (Хух-Хото); оценка, не официальный тариф.",
      "de": "Ca. 1800–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Hohhot (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3000 RMB/mois pour logement, cantines et transports à Hohhot (estimation indicative).",
      "es": "Aprox. 1800–3000 RMB/mes para residencia, comedor y transporte en Hohhot (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Inner Mongolia Normal University provides international dorms in Hohhot, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "内蒙古师范大学在呼和浩特设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Педагогический университет Внутренней Монголии (Хух-Хото) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Inner Mongolia Normal University bietet internationale Wohnheime in Hohhot; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Inner Mongolia Normal University propose des résidences internationales à Hohhot selon la faculté et la disponibilité du campus.",
      "es": "Inner Mongolia Normal University dispone de residencias internacionales en Hohhot; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "jiangsu-normal-university",
    "livingMin": 1700,
    "livingMax": 2900,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 10,
    "breakdown": {
      "en": "Approx. 1700–2900 RMB/mo for campus housing, canteens, and local transit in Xuzhou; an estimate, not an official fee.",
      "zh": "徐州校内住宿、食堂餐饮与市内通勤月均约 1700–2900 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1700–2900 юаней/мес на общежитие, столовые и транспорт (Сюйчжоу); оценка, не официальный тариф.",
      "de": "Ca. 1700–2900 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Xuzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 1700–2900 RMB/mois pour logement, cantines et transports à Xuzhou (estimation indicative).",
      "es": "Aprox. 1700–2900 RMB/mes para residencia, comedor y transporte en Xuzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Jiangsu Normal University provides international dorms in Xuzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "江苏师范大学在徐州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Цзянсуский педагогический университет (Сюйчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Jiangsu Normal University bietet internationale Wohnheime in Xuzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Jiangsu Normal University propose des résidences internationales à Xuzhou selon la faculté et la disponibilité du campus.",
      "es": "Jiangsu Normal University dispone de residencias internacionales en Xuzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "jiangxi-normal-university",
    "livingMin": 1600,
    "livingMax": 2800,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 10,
    "breakdown": {
      "en": "Approx. 1600–2800 RMB/mo for campus housing, canteens, and local transit in Nanchang; an estimate, not an official fee.",
      "zh": "南昌校内住宿、食堂餐饮与市内通勤月均约 1600–2800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1600–2800 юаней/мес на общежитие, столовые и транспорт (Наньчан); оценка, не официальный тариф.",
      "de": "Ca. 1600–2800 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Nanchang (Richtwert, keine Gebühr).",
      "fr": "Env. 1600–2800 RMB/mois pour logement, cantines et transports à Nanchang (estimation indicative).",
      "es": "Aprox. 1600–2800 RMB/mes para residencia, comedor y transporte en Nanchang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Jiangxi Normal University provides international dorms in Nanchang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "江西师范大学在南昌设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Цзянсийский педагогический университет (Наньчан) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Jiangxi Normal University bietet internationale Wohnheime in Nanchang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Jiangxi Normal University propose des résidences internationales à Nanchang selon la faculté et la disponibilité du campus.",
      "es": "Jiangxi Normal University dispone de residencias internacionales en Nanchang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "jiangxi-university-of-finance-and-economics",
    "livingMin": 1600,
    "livingMax": 2800,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 12,
    "breakdown": {
      "en": "Approx. 1600–2800 RMB/mo for campus housing, canteens, and local transit in Nanchang; an estimate, not an official fee.",
      "zh": "南昌校内住宿、食堂餐饮与市内通勤月均约 1600–2800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1600–2800 юаней/мес на общежитие, столовые и транспорт (Наньчан); оценка, не официальный тариф.",
      "de": "Ca. 1600–2800 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Nanchang (Richtwert, keine Gebühr).",
      "fr": "Env. 1600–2800 RMB/mois pour logement, cantines et transports à Nanchang (estimation indicative).",
      "es": "Aprox. 1600–2800 RMB/mes para residencia, comedor y transporte en Nanchang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Jiangxi University of Finance and Economics provides international dorms in Nanchang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "江西财经大学在南昌设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Цзянсийский университет финансов и экономики (Наньчан) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Jiangxi University of Finance and Economics bietet internationale Wohnheime in Nanchang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Jiangxi University of Finance and Economics propose des résidences internationales à Nanchang selon la faculté et la disponibilité du campus.",
      "es": "Jiangxi University of Finance and Economics dispone de residencias internacionales en Nanchang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Core business coursework and local internships mostly run in Chinese; confirm whether your track uses English or bilingual materials.",
      "zh": "多数商科实务课程与本地实习以中文为主，选读前宜确认培养方案的实际授课与考核语言。",
      "ru": "Практические курсы и стажировки обычно проходят на китайском — уточните рабочий язык трека.",
      "de": "Praxiskurse und lokale Praktika laufen meist auf Chinesisch – Unterrichtssprache genau prüfen.",
      "fr": "Cours appliqués et stages locaux se déroulent souvent en chinois : vérifiez la langue réelle.",
      "es": "Las asignaturas prácticas y pasantías suelen impartirse en chino; confirma el idioma real."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Economics, finance, and logistics advisors prefer quantitative coursework, clear career goals, and concise CV summaries.",
      "zh": "经管、金融与物流导师看重数理与统计课程基础，联系导师宜简明附上成绩单与研究兴趣。",
      "ru": "Научруки в экономике и логистике ценят количественную подготовку, краткое резюме и ясные цели.",
      "de": "Wirtschafts- und Logistiklehrstühle schätzen quantitative Grundlagen, CV und klare Studienziele.",
      "fr": "Économie, finance et logistique privilégient bases quantitatives, CV synthétique et objectifs précis.",
      "es": "Economía, finanzas y logística valoran base cuantitativa, CV breve y objetivos claros."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "jining-medical-university",
    "livingMin": 1700,
    "livingMax": 2700,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 10,
    "breakdown": {
      "en": "Approx. 1700–2700 RMB/mo for campus housing, canteens, and local transit in Jining; an estimate, not an official fee.",
      "zh": "济宁校内住宿、食堂餐饮与市内通勤月均约 1700–2700 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1700–2700 юаней/мес на общежитие, столовые и транспорт (Цзинин); оценка, не официальный тариф.",
      "de": "Ca. 1700–2700 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Jining (Richtwert, keine Gebühr).",
      "fr": "Env. 1700–2700 RMB/mois pour logement, cantines et transports à Jining (estimation indicative).",
      "es": "Aprox. 1700–2700 RMB/mes para residencia, comedor y transporte en Jining (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Jining Medical University provides international dorms in Jining, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "济宁医学院在济宁设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Цзининский медицинский университет (Цзинин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Jining Medical University bietet internationale Wohnheime in Jining; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Jining Medical University propose des résidences internationales à Jining selon la faculté et la disponibilité du campus.",
      "es": "Jining Medical University dispone de residencias internacionales en Jining; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Teaching hospitals and clinical rotation sites may sit apart from the main preclinical campus—confirm your campus before housing.",
      "zh": "基础医学院与附属临床教学医院常分设不同片区，行前与租房前务必核实所在院区。",
      "ru": "Клинические базы и учебные корпуса часто разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt – Standort vor Wohnungssuche prüfen.",
      "fr": "Campus préclinique et hôpitaux d’application sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede antes."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Clinical, pharmacology, and public-health advisors expect solid biology/chemistry transcripts and a concise research plan.",
      "zh": "临床、药学与公卫导师看重生物与化学基础成绩及清晰的研究设想，套磁宜附成绩单与简历。",
      "ru": "Преподаватели клинических и фармацевтических кафедр ждут оценки по биологии/химии и краткий план работы.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten sowie ein knappes Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan conciso."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "liaoning-normal-university",
    "livingMin": 2300,
    "livingMax": 3900,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 11,
    "breakdown": {
      "en": "Approx. 2300–3900 RMB/mo for campus housing, canteens, and local transit in Dalian; an estimate, not an official fee.",
      "zh": "大连校内住宿、食堂餐饮与市内通勤月均约 2300–3900 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2300–3900 юаней/мес на общежитие, столовые и транспорт (Далянь); оценка, не официальный тариф.",
      "de": "Ca. 2300–3900 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Dalian (Richtwert, keine Gebühr).",
      "fr": "Env. 2300–3900 RMB/mois pour logement, cantines et transports à Dalian (estimation indicative).",
      "es": "Aprox. 2300–3900 RMB/mes para residencia, comedor y transporte en Dalian (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Liaoning Normal University provides international dorms in Dalian, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "辽宁师范大学在大连设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Ляонинский педагогический университет (Далянь) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Liaoning Normal University bietet internationale Wohnheime in Dalian; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Liaoning Normal University propose des résidences internationales à Dalian selon la faculté et la disponibilité du campus.",
      "es": "Liaoning Normal University dispone de residencias internacionales en Dalian; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Many teacher-training campuses operate across older urban districts and newer suburban university towns—verify faculty location.",
      "zh": "部分师范类院校同时保留老城区校区与新区大学城，选课与住宿前需确认学院所在校区。",
      "ru": "У педагогических вузов нередко есть старый городской и новый пригородный кампусы — проверьте факультет.",
      "de": "Viele Pädagogik-Unis haben Altstadt- und Vorortcampus – Fakultätsstandort vorab klären.",
      "fr": "Beaucoup d’universités normales ont un campus historique et un nouveau campus : vérifiez votre faculté.",
      "es": "Muchas universidades normales combinan campus céntrico y periférico; confirma dónde está tu facultad."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Education, Chinese-language, and humanities advisors value prior Mandarin study, teaching motivation, and clear thesis topics.",
      "zh": "教育、中文与人文社科导师看重汉语基础、教学经历与明确的选题方向，联系时宜附个人陈述。",
      "ru": "Кафедры педагогики и гуманитарных наук ценят уровень китайского, опыт преподавания и ясную тему работы.",
      "de": "Pädagogik- und Geisteswissenschaften achten auf Chinesischkenntnisse, Lehrerfahrung und klares Thema.",
      "fr": "Les facultés de pédagogie et lettres valorisent le niveau de chinois, l’expérience et un sujet clair.",
      "es": "Educación y humanidades valoran nivel de chino, experiencia docente y tema de tesis definido."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; English-taught options exist on select tracks, though daily campus admin still favors Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；部分项目提供英文授课，但日常教务与校园服务仍以中文为主。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Есть англоязычные треки, но бытовые и административные вопросы решаются на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Einzelne englische Tracks vorhanden; Campus-Verwaltung läuft überwiegend auf Chinesisch.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Certains parcours sont en anglais, mais la vie administrative reste surtout en chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Hay rutas en inglés, aunque la gestión diaria en el campus sigue siendo en chino."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
    }
  },
  {
    "slug": "luxun-academy-of-fine-arts",
    "livingMin": 2000,
    "livingMax": 3500,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 1,
    "sources": 11,
    "breakdown": {
      "en": "Approx. 2000–3500 RMB/mo for campus housing, canteens, and local transit in Shenyang; an estimate, not an official fee.",
      "zh": "沈阳校内住宿、食堂餐饮与市内通勤月均约 2000–3500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2000–3500 юаней/мес на общежитие, столовые и транспорт (Шэньян); оценка, не официальный тариф.",
      "de": "Ca. 2000–3500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Shenyang (Richtwert, keine Gebühr).",
      "fr": "Env. 2000–3500 RMB/mois pour logement, cantines et transports à Shenyang (estimation indicative).",
      "es": "Aprox. 2000–3500 RMB/mes para residencia, comedor y transporte en Shenyang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Luxun Academy of Fine Arts provides international dorms in Shenyang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "鲁迅美术学院在沈阳设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Luxun Academy of Fine Arts (Шэньян) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Luxun Academy of Fine Arts bietet internationale Wohnheime in Shenyang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Luxun Academy of Fine Arts propose des résidences internationales à Shenyang selon la faculté et la disponibilité du campus.",
      "es": "Luxun Academy of Fine Arts dispone de residencias internacionales en Shenyang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Studio supplies, framing, and exhibition materials add variable out-of-pocket costs beyond standard campus living expenses.",
      "zh": "画材、模型制作与展览输出会产生额外耗材开支，且工作室课程与点评多以中文进行。",
      "ru": "Материалы для мастерских и выставок дают заметные дополнительные расходы; критика идёт на китайском.",
      "de": "Ateliermaterial und Ausstellungsdrucke verursachen Zusatzkosten; Studio-Kritiken laufen meist auf Chinesisch.",
      "fr": "Fournitures d’atelier et tirages ajoutent un budget spécifique ; les critiques se font en chinois.",
      "es": "Los materiales de taller y montaje suman gastos extra; las críticas de estudio suelen ser en chino."
    },
    "dormWindow": {
      "en": "Room reservations usually open after admission notices are issued; confirm dorm placement before booking flights.",
      "zh": "国际学生宿位通常在录取文件发出后开放登记，订机票前务必与国际处确认预留床位。",
      "ru": "Бронирование общежития открывается после выпуска приглашения; подтвердите место до покупки билетов.",
      "de": "Die Zimmerreservierung startet nach Zulassungsversand; Wohnheimplatz vor Flugbuchung bestätigen.",
      "fr": "La réservation ouvre après l’envoi de l’admission : confirmez votre chambre avant d’acheter le billet.",
      "es": "La reserva abre tras emitirse la admisión; confirma tu plaza antes de comprar el vuelo."
    },
    "supervisorOutreachNorms": {
      "en": "Fine-arts and design studios evaluate portfolios, medium mastery, and studio readiness ahead of formal advisor pairing.",
      "zh": "美术与设计学院导师重点考察作品集完整性、专业技法与创作方向，联系时宜附精简作品集链接。",
      "ru": "Художественные мастерские прежде всего смотрят портфолио, владение техникой и творческий проект.",
      "de": "Kunst- und Designateliers prüfen zuerst Portfolio, Materialpraxis und künstlerische Ausrichtung.",
      "fr": "Les ateliers d’art évaluent avant tout le portfolio, la maîtrise technique et la démarche.",
      "es": "Los talleres de arte evalúan primero el portafolio, el dominio técnico y la propuesta creativa."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; prepare HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия почти полностью на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen fast vollständig auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent quasi uniquement en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan casi por completo en chino; prepara tu nivel con antelación."
    },
    "adminBottlenecks": {
      "en": "Registration, physical-exam clearance, local police registration, and residence-permit steps cluster in orientation weeks; keep passport and JW201/JW202 originals ready.",
      "zh": "新生报到周集中办理体检复核、住宿登记、银行卡及居留许可手续，请随身备妥护照与 JW201/JW202 原件。",
      "ru": "В первые недели проходят медосмотр, регистрация по месту жительства и подача на ВНЖ; держите оригиналы паспорта и JW201/JW202.",
      "de": "Gesundheitscheck, Polizeimeldung und Aufenthaltserlaubnis ballen sich zum Start – Pass und JW201/JW202 bereithalten.",
      "fr": "Visite médicale, enregistrement policier et titre de séjour se concentrent à la rentrée : gardez passeport et JW201/JW202.",
      "es": "Reconocimiento médico, registro policial y trámite de residencia se concentran al inicio; ten listos pasaporte y JW201/JW202."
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
      updatedAt: '2026-12-21',
    } satisfies RealityCheckSummary,
  ]),
)
