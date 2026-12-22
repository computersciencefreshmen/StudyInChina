import type { LaunchLocale } from '@/i18n/config'
import type { LocalizedText, RealityCheckSummary } from '../types'

type Locale6 = Record<LaunchLocale, string>

interface UniShardSeed {
  slug: string; livingMin: number; livingMax: number; dormRating: 1 | 2 | 3 | 4 | 5; offCampusRisk: boolean; englishScore: 1 | 2 | 3 | 4 | 5; sources: number
  breakdown: Locale6; dormSummary: Locale6; watchOut: Locale6; dormWindow: Locale6; supervisorOutreachNorms: Locale6; scholarshipTrap: Locale6; adminBottlenecks: Locale6
}

function text6(values: Locale6): LocalizedText { return values }

const SHARD_SEEDS: UniShardSeed[] = [
  {
    "slug": "shandong-jianzhu-university",
    "livingMin": 2100,
    "livingMax": 3600,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 12,
    "breakdown": {
      "en": "Approx. 2100–3600 RMB/mo for campus housing, canteens, and local transit in Jinan; an estimate, not an official fee.",
      "zh": "济南校内住宿、食堂餐饮与市内通勤月均约 2100–3600 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2100–3600 юаней/мес на общежитие, столовые и транспорт (Цзинань); оценка, не официальный тариф.",
      "de": "Ca. 2100–3600 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Jinan (Richtwert, keine Gebühr).",
      "fr": "Env. 2100–3600 RMB/mois pour logement, cantines et transports à Jinan (estimation indicative).",
      "es": "Aprox. 2100–3600 RMB/mes para residencia, comedor y transporte en Jinan (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shandong Jianzhu University provides international dorms in Jinan, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "山东建筑大学在济南设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шаньдунский архитектурно-строительный университет (Цзинань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shandong Jianzhu University bietet internationale Wohnheime in Jinan; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shandong Jianzhu University propose des résidences internationales à Jinan selon la faculté et la disponibilité du campus.",
      "es": "Shandong Jianzhu University dispone de residencias internacionales en Jinan; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Engineering labs and newer suburban campuses often sit far from downtown; verify transit and lab safety rules early.",
      "zh": "工科实验楼与新校区多位于郊区，通勤耗时较长，入学前需完成实验室安全准入培训。",
      "ru": "Инженерные кампусы часто удалены от центра; заранее проверьте транспорт и правила допуска в лаборатории.",
      "de": "Ingenieurcampus liegen oft am Stadtrand; Pendelzeit und Laborsicherheitsregeln früh prüfen.",
      "fr": "Les campus d’ingénierie sont souvent excentrés ; vérifiez les trajets et règles de sécurité labo.",
      "es": "Los campus de ingeniería suelen estar en las afueras; revisa transporte y normas de laboratorio."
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
      "en": "Engineering faculty respond best to concise emails attaching CV, transcripts, and relevant project or lab skills.",
      "zh": "工科导师更看重简洁套磁信，建议附上简历、成绩单及过往实验或工程项目经历。",
      "ru": "Преподаватели инженерных кафедр лучше отвечают на письма с резюме, оценками и описанием проектов.",
      "de": "Ingenieur-Betreuer reagieren am besten auf knappe Mails mit Lebenslauf, Noten und Projektbezug.",
      "fr": "Les encadrants en ingénierie privilégient les mails concis avec CV, relevés et projets.",
      "es": "Los tutores de ingeniería prefieren correos breves con CV, notas y experiencia en proyectos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "shandong-normal-university",
    "livingMin": 2100,
    "livingMax": 3600,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 2100–3600 RMB/mo for campus housing, canteens, and local transit in Jinan; an estimate, not an official fee.",
      "zh": "济南校内住宿、食堂餐饮与市内通勤月均约 2100–3600 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2100–3600 юаней/мес на общежитие, столовые и транспорт (Цзинань); оценка, не официальный тариф.",
      "de": "Ca. 2100–3600 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Jinan (Richtwert, keine Gebühr).",
      "fr": "Env. 2100–3600 RMB/mois pour logement, cantines et transports à Jinan (estimation indicative).",
      "es": "Aprox. 2100–3600 RMB/mes para residencia, comedor y transporte en Jinan (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shandong Normal University provides international dorms in Jinan, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "山东师范大学在济南设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шаньдунский педагогический университет (Цзинань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shandong Normal University bietet internationale Wohnheime in Jinan; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shandong Normal University propose des résidences internationales à Jinan selon la faculté et la disponibilité du campus.",
      "es": "Shandong Normal University dispone de residencias internacionales en Jinan; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "shandong-university-of-finance-and-economics",
    "livingMin": 2100,
    "livingMax": 3600,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 2100–3600 RMB/mo for campus housing, canteens, and local transit in Jinan; an estimate, not an official fee.",
      "zh": "济南校内住宿、食堂餐饮与市内通勤月均约 2100–3600 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2100–3600 юаней/мес на общежитие, столовые и транспорт (Цзинань); оценка, не официальный тариф.",
      "de": "Ca. 2100–3600 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Jinan (Richtwert, keine Gebühr).",
      "fr": "Env. 2100–3600 RMB/mois pour logement, cantines et transports à Jinan (estimation indicative).",
      "es": "Aprox. 2100–3600 RMB/mes para residencia, comedor y transporte en Jinan (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shandong University of Finance and Economics provides international dorms in Jinan, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "山东财经大学在济南设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шаньдунский университет финансов и экономики (Цзинань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shandong University of Finance and Economics bietet internationale Wohnheime in Jinan; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shandong University of Finance and Economics propose des résidences internationales à Jinan selon la faculté et la disponibilité du campus.",
      "es": "Shandong University of Finance and Economics dispone de residencias internacionales en Jinan; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Case seminars, local policy electives, and career fairs rely heavily on Chinese fluency even in bilingual tracks.",
      "zh": "案例研讨、本土法规选修及校园招聘高度依赖中文能力，跨文化赛道亦需提前准备汉语。",
      "ru": "Семинары по кейсам, правовые курсы и ярмарки вакансий во многом требуют знания китайского.",
      "de": "Fallseminare, lokale Wahlfächer und Jobmessen setzen oft starke Chinesischkenntnisse voraus.",
      "fr": "Séminaires de cas, cours juridiques locaux et forums emploi exigent souvent un bon chinois.",
      "es": "Los seminarios de casos, optativas locales y ferias de empleo exigen buen nivel de chino."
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
      "en": "Finance, economics, and law advisors expect quantitative transcripts or writing samples plus a clear topic scope.",
      "zh": "经管与政法导师重视数理统计基础或学术写作样本，并希望看到明确的研究问题。",
      "ru": "Научные руководители в экономике и праве ожидают сильные оценки и четкую тему исследования.",
      "de": "Betreuer in Wirtschaft und Recht erwarten quantitative Nachweise oder Textproben mit klarer Fragestellung.",
      "fr": "Les directeurs en finance et droit attendent de bons relevés et une problématique précise.",
      "es": "Los tutores de finanzas y derecho esperan buenas notas cuantitativas o muestras escritas claras."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "shandong-university-of-traditional-chinese-medicine",
    "livingMin": 2100,
    "livingMax": 3600,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 12,
    "breakdown": {
      "en": "Approx. 2100–3600 RMB/mo for campus housing, canteens, and local transit in Jinan; an estimate, not an official fee.",
      "zh": "济南校内住宿、食堂餐饮与市内通勤月均约 2100–3600 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2100–3600 юаней/мес на общежитие, столовые и транспорт (Цзинань); оценка, не официальный тариф.",
      "de": "Ca. 2100–3600 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Jinan (Richtwert, keine Gebühr).",
      "fr": "Env. 2100–3600 RMB/mois pour logement, cantines et transports à Jinan (estimation indicative).",
      "es": "Aprox. 2100–3600 RMB/mes para residencia, comedor y transporte en Jinan (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shandong University of Traditional Chinese Medicine provides international dorms in Jinan, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "山东中医药大学在济南设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шаньдунский университет традиционной китайской медицины (Цзинань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shandong University of Traditional Chinese Medicine bietet internationale Wohnheime in Jinan; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shandong University of Traditional Chinese Medicine propose des résidences internationales à Jinan selon la faculté et la disponibilité du campus.",
      "es": "Shandong University of Traditional Chinese Medicine dispone de residencias internacionales en Jinan; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Preclinical labs and affiliated teaching hospitals may sit on separate campuses; confirm rotation sites before housing.",
      "zh": "基础教学区与附属临床医院常分设不同院区，订房与实习前请核实所在校区。",
      "ru": "Учебные корпуса и клинические базы нередко разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt; Standort vor Zimmerwahl prüfen.",
      "fr": "Les campus précliniques et hôpitaux affiliés sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede."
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
      "en": "Medical, TCM, and pharmacy advisors expect solid chemistry/biology transcripts and clear clinical or lab interests.",
      "zh": "医学、中医药及药学导师看重生物化学基础成绩与清晰的科研或临床方向说明。",
      "ru": "На медицинских и фармацевтических кафедрах ценят базу по биологии/химии и четкий план.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten und ein klares Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan claro."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "shanghai-university-of-electric-power",
    "livingMin": 3600,
    "livingMax": 6500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 3600–6500 RMB/mo for campus housing, canteens, and local transit in Shanghai; an estimate, not an official fee.",
      "zh": "上海校内住宿、食堂餐饮与市内通勤月均约 3600–6500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3600–6500 юаней/мес на общежитие, столовые и транспорт (Шанхай); оценка, не официальный тариф.",
      "de": "Ca. 3600–6500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Schanghai (Richtwert, keine Gebühr).",
      "fr": "Env. 3600–6500 RMB/mois pour logement, cantines et transports à Shanghai (estimation indicative).",
      "es": "Aprox. 3600–6500 RMB/mes para residencia, comedor y transporte en Shanghái (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanghai University of Electric Power provides international dorms in Shanghai, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "上海电力大学在上海设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шанхайский университет электроэнергетики (Шанхай) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shanghai University of Electric Power bietet internationale Wohnheime in Schanghai; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shanghai University of Electric Power propose des résidences internationales à Shanghai selon la faculté et la disponibilité du campus.",
      "es": "Shanghai University of Electric Power dispone de residencias internacionales en Shanghái; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Engineering labs and newer suburban campuses often sit far from downtown; verify transit and lab safety rules early.",
      "zh": "工科实验楼与新校区多位于郊区，通勤耗时较长，入学前需完成实验室安全准入培训。",
      "ru": "Инженерные кампусы часто удалены от центра; заранее проверьте транспорт и правила допуска в лаборатории.",
      "de": "Ingenieurcampus liegen oft am Stadtrand; Pendelzeit und Laborsicherheitsregeln früh prüfen.",
      "fr": "Les campus d’ingénierie sont souvent excentrés ; vérifiez les trajets et règles de sécurité labo.",
      "es": "Los campus de ingeniería suelen estar en las afueras; revisa transporte y normas de laboratorio."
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
      "en": "Engineering faculty respond best to concise emails attaching CV, transcripts, and relevant project or lab skills.",
      "zh": "工科导师更看重简洁套磁信，建议附上简历、成绩单及过往实验或工程项目经历。",
      "ru": "Преподаватели инженерных кафедр лучше отвечают на письма с резюме, оценками и описанием проектов.",
      "de": "Ingenieur-Betreuer reagieren am besten auf knappe Mails mit Lebenslauf, Noten und Projektbezug.",
      "fr": "Les encadrants en ingénierie privilégient les mails concis avec CV, relevés et projets.",
      "es": "Los tutores de ingeniería prefieren correos breves con CV, notas y experiencia en proyectos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "shanghai-university-of-political-science-and-law",
    "livingMin": 3600,
    "livingMax": 6500,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 3600–6500 RMB/mo for campus housing, canteens, and local transit in Shanghai; an estimate, not an official fee.",
      "zh": "上海校内住宿、食堂餐饮与市内通勤月均约 3600–6500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 3600–6500 юаней/мес на общежитие, столовые и транспорт (Шанхай); оценка, не официальный тариф.",
      "de": "Ca. 3600–6500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Schanghai (Richtwert, keine Gebühr).",
      "fr": "Env. 3600–6500 RMB/mois pour logement, cantines et transports à Shanghai (estimation indicative).",
      "es": "Aprox. 3600–6500 RMB/mes para residencia, comedor y transporte en Shanghái (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanghai University of Political Science and Law provides international dorms in Shanghai, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "上海政法学院在上海设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шанхайский университет политических наук и права (Шанхай) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shanghai University of Political Science and Law bietet internationale Wohnheime in Schanghai; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shanghai University of Political Science and Law propose des résidences internationales à Shanghai selon la faculté et la disponibilité du campus.",
      "es": "Shanghai University of Political Science and Law dispone de residencias internacionales en Shanghái; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Case seminars, local policy electives, and career fairs rely heavily on Chinese fluency even in bilingual tracks.",
      "zh": "案例研讨、本土法规选修及校园招聘高度依赖中文能力，跨文化赛道亦需提前准备汉语。",
      "ru": "Семинары по кейсам, правовые курсы и ярмарки вакансий во многом требуют знания китайского.",
      "de": "Fallseminare, lokale Wahlfächer und Jobmessen setzen oft starke Chinesischkenntnisse voraus.",
      "fr": "Séminaires de cas, cours juridiques locaux et forums emploi exigent souvent un bon chinois.",
      "es": "Los seminarios de casos, optativas locales y ferias de empleo exigen buen nivel de chino."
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
      "en": "Finance, economics, and law advisors expect quantitative transcripts or writing samples plus a clear topic scope.",
      "zh": "经管与政法导师重视数理统计基础或学术写作样本，并希望看到明确的研究问题。",
      "ru": "Научные руководители в экономике и праве ожидают сильные оценки и четкую тему исследования.",
      "de": "Betreuer in Wirtschaft und Recht erwarten quantitative Nachweise oder Textproben mit klarer Fragestellung.",
      "fr": "Les directeurs en finance et droit attendent de bons relevés et une problématique précise.",
      "es": "Los tutores de finanzas y derecho esperan buenas notas cuantitativas o muestras escritas claras."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "shanxi-university",
    "livingMin": 1500,
    "livingMax": 2700,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 1500–2700 RMB/mo for campus housing, canteens, and local transit in Taiyuan; an estimate, not an official fee.",
      "zh": "太原市校内住宿、食堂餐饮与市内通勤月均约 1500–2700 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1500–2700 юаней/мес на общежитие, столовые и транспорт (Тайюань); оценка, не официальный тариф.",
      "de": "Ca. 1500–2700 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Taiyuan (Richtwert, keine Gebühr).",
      "fr": "Env. 1500–2700 RMB/mois pour logement, cantines et transports à Taiyuan (estimation indicative).",
      "es": "Aprox. 1500–2700 RMB/mes para residencia, comedor y transporte en Taiyuan (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanxi University provides international dorms in Taiyuan, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "山西大学在太原市设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шаньсийский университет (Тайюань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shanxi University bietet internationale Wohnheime in Taiyuan; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shanxi University propose des résidences internationales à Taiyuan selon la faculté et la disponibilité du campus.",
      "es": "Shanxi University dispone de residencias internacionales en Taiyuan; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "shanxi-university-of-chinese-medicine",
    "livingMin": 1400,
    "livingMax": 2400,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 1,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 1400–2400 RMB/mo for campus housing, canteens, and local transit in Jinzhong; an estimate, not an official fee.",
      "zh": "晋中校内住宿、食堂餐饮与市内通勤月均约 1400–2400 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1400–2400 юаней/мес на общежитие, столовые и транспорт (Цзиньчжун); оценка, не официальный тариф.",
      "de": "Ca. 1400–2400 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Jinzhong (Richtwert, keine Gebühr).",
      "fr": "Env. 1400–2400 RMB/mois pour logement, cantines et transports à Jinzhong (estimation indicative).",
      "es": "Aprox. 1400–2400 RMB/mes para residencia, comedor y transporte en Jinzhong (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shanxi University of Chinese Medicine provides international dorms in Jinzhong, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "山西中医药大学在晋中设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шаньсийский университет китайской медицины (Цзиньчжун) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shanxi University of Chinese Medicine bietet internationale Wohnheime in Jinzhong; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shanxi University of Chinese Medicine propose des résidences internationales à Jinzhong selon la faculté et la disponibilité du campus.",
      "es": "Shanxi University of Chinese Medicine dispone de residencias internacionales en Jinzhong; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Preclinical labs and affiliated teaching hospitals may sit on separate campuses; confirm rotation sites before housing.",
      "zh": "基础教学区与附属临床医院常分设不同院区，订房与实习前请核实所在校区。",
      "ru": "Учебные корпуса и клинические базы нередко разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt; Standort vor Zimmerwahl prüfen.",
      "fr": "Les campus précliniques et hôpitaux affiliés sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede."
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
      "en": "Medical, TCM, and pharmacy advisors expect solid chemistry/biology transcripts and clear clinical or lab interests.",
      "zh": "医学、中医药及药学导师看重生物化学基础成绩与清晰的科研或临床方向说明。",
      "ru": "На медицинских и фармацевтических кафедрах ценят базу по биологии/химии и четкий план.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten und ein klares Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan claro."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "shenyang-aerospace-university",
    "livingMin": 1800,
    "livingMax": 3200,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 1800–3200 RMB/mo for campus housing, canteens, and local transit in Shenyang; an estimate, not an official fee.",
      "zh": "沈阳市校内住宿、食堂餐饮与市内通勤月均约 1800–3200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3200 юаней/мес на общежитие, столовые и транспорт (Шэньян); оценка, не официальный тариф.",
      "de": "Ca. 1800–3200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Shenyang (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3200 RMB/mois pour logement, cantines et transports à Shenyang (estimation indicative).",
      "es": "Aprox. 1800–3200 RMB/mes para residencia, comedor y transporte en Shenyang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shenyang Aerospace University provides international dorms in Shenyang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "沈阳航空航天大学在沈阳市设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шэньянский аэрокосмический университет (Шэньян) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shenyang Aerospace University bietet internationale Wohnheime in Shenyang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shenyang Aerospace University propose des résidences internationales à Shenyang selon la faculté et la disponibilité du campus.",
      "es": "Shenyang Aerospace University dispone de residencias internacionales en Shenyang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Engineering labs and newer suburban campuses often sit far from downtown; verify transit and lab safety rules early.",
      "zh": "工科实验楼与新校区多位于郊区，通勤耗时较长，入学前需完成实验室安全准入培训。",
      "ru": "Инженерные кампусы часто удалены от центра; заранее проверьте транспорт и правила допуска в лаборатории.",
      "de": "Ingenieurcampus liegen oft am Stadtrand; Pendelzeit und Laborsicherheitsregeln früh prüfen.",
      "fr": "Les campus d’ingénierie sont souvent excentrés ; vérifiez les trajets et règles de sécurité labo.",
      "es": "Los campus de ingeniería suelen estar en las afueras; revisa transporte y normas de laboratorio."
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
      "en": "Engineering faculty respond best to concise emails attaching CV, transcripts, and relevant project or lab skills.",
      "zh": "工科导师更看重简洁套磁信，建议附上简历、成绩单及过往实验或工程项目经历。",
      "ru": "Преподаватели инженерных кафедр лучше отвечают на письма с резюме, оценками и описанием проектов.",
      "de": "Ingenieur-Betreuer reagieren am besten auf knappe Mails mit Lebenslauf, Noten und Projektbezug.",
      "fr": "Les encadrants en ingénierie privilégient les mails concis avec CV, relevés et projets.",
      "es": "Los tutores de ingeniería prefieren correos breves con CV, notas y experiencia en proyectos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "shenyang-normal-university",
    "livingMin": 1800,
    "livingMax": 3200,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 1800–3200 RMB/mo for campus housing, canteens, and local transit in Shenyang; an estimate, not an official fee.",
      "zh": "沈阳市校内住宿、食堂餐饮与市内通勤月均约 1800–3200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3200 юаней/мес на общежитие, столовые и транспорт (Шэньян); оценка, не официальный тариф.",
      "de": "Ca. 1800–3200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Shenyang (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3200 RMB/mois pour logement, cantines et transports à Shenyang (estimation indicative).",
      "es": "Aprox. 1800–3200 RMB/mes para residencia, comedor y transporte en Shenyang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shenyang Normal University provides international dorms in Shenyang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "沈阳师范大学在沈阳市设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шэньянский педагогический университет (Шэньян) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shenyang Normal University bietet internationale Wohnheime in Shenyang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shenyang Normal University propose des résidences internationales à Shenyang selon la faculté et la disponibilité du campus.",
      "es": "Shenyang Normal University dispone de residencias internacionales en Shenyang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "shenyang-pharmaceutical-university",
    "livingMin": 1800,
    "livingMax": 3200,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 1800–3200 RMB/mo for campus housing, canteens, and local transit in Shenyang; an estimate, not an official fee.",
      "zh": "沈阳市校内住宿、食堂餐饮与市内通勤月均约 1800–3200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3200 юаней/мес на общежитие, столовые и транспорт (Шэньян); оценка, не официальный тариф.",
      "de": "Ca. 1800–3200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Shenyang (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3200 RMB/mois pour logement, cantines et transports à Shenyang (estimation indicative).",
      "es": "Aprox. 1800–3200 RMB/mes para residencia, comedor y transporte en Shenyang (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Shenyang Pharmaceutical University provides international dorms in Shenyang, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "沈阳药科大学在沈阳市设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Шэньянский фармацевтический университет (Шэньян) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Shenyang Pharmaceutical University bietet internationale Wohnheime in Shenyang; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Shenyang Pharmaceutical University propose des résidences internationales à Shenyang selon la faculté et la disponibilité du campus.",
      "es": "Shenyang Pharmaceutical University dispone de residencias internacionales en Shenyang; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Preclinical labs and affiliated teaching hospitals may sit on separate campuses; confirm rotation sites before housing.",
      "zh": "基础教学区与附属临床医院常分设不同院区，订房与实习前请核实所在校区。",
      "ru": "Учебные корпуса и клинические базы нередко разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt; Standort vor Zimmerwahl prüfen.",
      "fr": "Les campus précliniques et hôpitaux affiliés sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede."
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
      "en": "Medical, TCM, and pharmacy advisors expect solid chemistry/biology transcripts and clear clinical or lab interests.",
      "zh": "医学、中医药及药学导师看重生物化学基础成绩与清晰的科研或临床方向说明。",
      "ru": "На медицинских и фармацевтических кафедрах ценят базу по биологии/химии и четкий план.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten und ein klares Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan claro."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "sichuan-fine-arts-institute",
    "livingMin": 2200,
    "livingMax": 3900,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 1,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 2200–3900 RMB/mo for campus housing, canteens, and local transit in Chongqing; an estimate, not an official fee.",
      "zh": "重庆校内住宿、食堂餐饮与市内通勤月均约 2200–3900 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3900 юаней/мес на общежитие, столовые и транспорт (Чунцин); оценка, не официальный тариф.",
      "de": "Ca. 2200–3900 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Chongqing (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3900 RMB/mois pour logement, cantines et transports à Chongqing (estimation indicative).",
      "es": "Aprox. 2200–3900 RMB/mes para residencia, comedor y transporte en Chongqing (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Sichuan Fine Arts Institute provides international dorms in Chongqing, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "四川美术学院在重庆设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Сычуаньский институт изящных искусств (Чунцин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Sichuan Fine Arts Institute bietet internationale Wohnheime in Chongqing; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Sichuan Fine Arts Institute propose des résidences internationales à Chongqing selon la faculté et la disponibilité du campus.",
      "es": "Sichuan Fine Arts Institute dispone de residencias internacionales en Chongqing; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Studio materials, model fabrication, and exhibition prints add out-of-pocket costs; studio critiques run mainly in Chinese.",
      "zh": "画材、模型制作与展览输出会产生额外耗材开支，工作室点评主要使用中文。",
      "ru": "Материалы для мастерских и выставок требуют допрасходов; разборы работ идут в основном на китайском.",
      "de": "Ateliermaterial und Ausstellungsdrucke kosten extra; Studio-Kritiken laufen meist auf Chinesisch.",
      "fr": "Fournitures d’atelier et tirages ajoutent des frais ; les critiques se font surtout en chinois.",
      "es": "Los materiales de taller y montaje suman gastos extra; las críticas suelen ser en chino."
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
      "en": "Fine-arts advisors review portfolios, medium control, and studio direction before formal pairing.",
      "zh": "美术与设计导师重点考察作品集质量、技法功底与创作方向，联系时宜附作品集链接。",
      "ru": "В художественных мастерских прежде всего оценивают портфолио, технику и творческий проект.",
      "de": "Kunst- und Designateliers prüfen zuerst Portfolio, Materialpraxis und künstlerisches Konzept.",
      "fr": "Les ateliers d’art évaluent d’abord le portfolio, la maîtrise technique et la démarche.",
      "es": "Los talleres de arte evalúan primero el portafolio, el dominio técnico y la propuesta."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "sichuan-international-studies-university",
    "livingMin": 2200,
    "livingMax": 3900,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 2,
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
      "en": "Sichuan International Studies University provides international dorms in Chongqing, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "四川外国语大学在重庆设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Сычуаньский университет иностранных языков (Чунцин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Sichuan International Studies University bietet internationale Wohnheime in Chongqing; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Sichuan International Studies University propose des résidences internationales à Chongqing selon la faculté et la disponibilité du campus.",
      "es": "Sichuan International Studies University dispone de residencias internacionales en Chongqing; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "sichuan-normal-university",
    "livingMin": 2400,
    "livingMax": 4200,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 2400–4200 RMB/mo for campus housing, canteens, and local transit in Chengdu; an estimate, not an official fee.",
      "zh": "成都校内住宿、食堂餐饮与市内通勤月均约 2400–4200 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2400–4200 юаней/мес на общежитие, столовые и транспорт (Чэнду); оценка, не официальный тариф.",
      "de": "Ca. 2400–4200 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Chengdu (Richtwert, keine Gebühr).",
      "fr": "Env. 2400–4200 RMB/mois pour logement, cantines et transports à Chengdu (estimation indicative).",
      "es": "Aprox. 2400–4200 RMB/mes para residencia, comedor y transporte en Chengdu (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Sichuan Normal University provides international dorms in Chengdu, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "四川师范大学在成都设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Сычуаньский педагогический университет (Чэнду) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Sichuan Normal University bietet internationale Wohnheime in Chengdu; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Sichuan Normal University propose des résidences internationales à Chengdu selon la faculté et la disponibilité du campus.",
      "es": "Sichuan Normal University dispone de residencias internacionales en Chengdu; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "tianjin-medical-university",
    "livingMin": 2000,
    "livingMax": 3500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 11,
    "breakdown": {
      "en": "Approx. 2000–3500 RMB/mo for campus housing, canteens, and local transit in Tianjin; an estimate, not an official fee.",
      "zh": "天津校内住宿、食堂餐饮与市内通勤月均约 2000–3500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2000–3500 юаней/мес на общежитие, столовые и транспорт (Тяньцзинь); оценка, не официальный тариф.",
      "de": "Ca. 2000–3500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Tianjin (Richtwert, keine Gebühr).",
      "fr": "Env. 2000–3500 RMB/mois pour logement, cantines et transports à Tianjin (estimation indicative).",
      "es": "Aprox. 2000–3500 RMB/mes para residencia, comedor y transporte en Tianjin (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Tianjin Medical University provides international dorms in Tianjin, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "天津医科大学在天津设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Тяньцзиньский медицинский университет (Тяньцзинь) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Tianjin Medical University bietet internationale Wohnheime in Tianjin; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Tianjin Medical University propose des résidences internationales à Tianjin selon la faculté et la disponibilité du campus.",
      "es": "Tianjin Medical University dispone de residencias internacionales en Tianjin; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Preclinical labs and affiliated teaching hospitals may sit on separate campuses; confirm rotation sites before housing.",
      "zh": "基础教学区与附属临床医院常分设不同院区，订房与实习前请核实所在校区。",
      "ru": "Учебные корпуса и клинические базы нередко разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt; Standort vor Zimmerwahl prüfen.",
      "fr": "Les campus précliniques et hôpitaux affiliés sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede."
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
      "en": "Medical, TCM, and pharmacy advisors expect solid chemistry/biology transcripts and clear clinical or lab interests.",
      "zh": "医学、中医药及药学导师看重生物化学基础成绩与清晰的科研或临床方向说明。",
      "ru": "На медицинских и фармацевтических кафедрах ценят базу по биологии/химии и четкий план.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten und ein klares Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan claro."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "tianjin-university-of-finance-and-economics",
    "livingMin": 2000,
    "livingMax": 3500,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 2000–3500 RMB/mo for campus housing, canteens, and local transit in Tianjin; an estimate, not an official fee.",
      "zh": "天津校内住宿、食堂餐饮与市内通勤月均约 2000–3500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2000–3500 юаней/мес на общежитие, столовые и транспорт (Тяньцзинь); оценка, не официальный тариф.",
      "de": "Ca. 2000–3500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Tianjin (Richtwert, keine Gebühr).",
      "fr": "Env. 2000–3500 RMB/mois pour logement, cantines et transports à Tianjin (estimation indicative).",
      "es": "Aprox. 2000–3500 RMB/mes para residencia, comedor y transporte en Tianjin (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Tianjin University of Finance and Economics provides international dorms in Tianjin, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "天津财经大学在天津设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Тяньцзиньский университет финансов и экономики (Тяньцзинь) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Tianjin University of Finance and Economics bietet internationale Wohnheime in Tianjin; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Tianjin University of Finance and Economics propose des résidences internationales à Tianjin selon la faculté et la disponibilité du campus.",
      "es": "Tianjin University of Finance and Economics dispone de residencias internacionales en Tianjin; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Case seminars, local policy electives, and career fairs rely heavily on Chinese fluency even in bilingual tracks.",
      "zh": "案例研讨、本土法规选修及校园招聘高度依赖中文能力，跨文化赛道亦需提前准备汉语。",
      "ru": "Семинары по кейсам, правовые курсы и ярмарки вакансий во многом требуют знания китайского.",
      "de": "Fallseminare, lokale Wahlfächer und Jobmessen setzen oft starke Chinesischkenntnisse voraus.",
      "fr": "Séminaires de cas, cours juridiques locaux et forums emploi exigent souvent un bon chinois.",
      "es": "Los seminarios de casos, optativas locales y ferias de empleo exigen buen nivel de chino."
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
      "en": "Finance, economics, and law advisors expect quantitative transcripts or writing samples plus a clear topic scope.",
      "zh": "经管与政法导师重视数理统计基础或学术写作样本，并希望看到明确的研究问题。",
      "ru": "Научные руководители в экономике и праве ожидают сильные оценки и четкую тему исследования.",
      "de": "Betreuer in Wirtschaft und Recht erwarten quantitative Nachweise oder Textproben mit klarer Fragestellung.",
      "fr": "Les directeurs en finance et droit attendent de bons relevés et une problématique précise.",
      "es": "Los tutores de finanzas y derecho esperan buenas notas cuantitativas o muestras escritas claras."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "university-of-jinan",
    "livingMin": 2100,
    "livingMax": 3600,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 2100–3600 RMB/mo for campus housing, canteens, and local transit in Jinan; an estimate, not an official fee.",
      "zh": "济南校内住宿、食堂餐饮与市内通勤月均约 2100–3600 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2100–3600 юаней/мес на общежитие, столовые и транспорт (Цзинань); оценка, не официальный тариф.",
      "de": "Ca. 2100–3600 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Jinan (Richtwert, keine Gebühr).",
      "fr": "Env. 2100–3600 RMB/mois pour logement, cantines et transports à Jinan (estimation indicative).",
      "es": "Aprox. 2100–3600 RMB/mes para residencia, comedor y transporte en Jinan (estimación orientativa)."
    },
    "dormSummary": {
      "en": "University of Jinan provides international dorms in Jinan, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "济南大学在济南设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Цзинаньский университет (Цзинань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "University of Jinan bietet internationale Wohnheime in Jinan; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "University of Jinan propose des résidences internationales à Jinan selon la faculté et la disponibilité du campus.",
      "es": "University of Jinan dispone de residencias internacionales en Jinan; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "wenzhou-university",
    "livingMin": 2200,
    "livingMax": 3700,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 2200–3700 RMB/mo for campus housing, canteens, and local transit in Wenzhou; an estimate, not an official fee.",
      "zh": "温州校内住宿、食堂餐饮与市内通勤月均约 2200–3700 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2200–3700 юаней/мес на общежитие, столовые и транспорт (Вэньчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2200–3700 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Wenzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2200–3700 RMB/mois pour logement, cantines et transports à Wenzhou (estimation indicative).",
      "es": "Aprox. 2200–3700 RMB/mes para residencia, comedor y transporte en Wenzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Wenzhou University provides international dorms in Wenzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "温州大学在温州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Вэньчжоуский университет (Вэньчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Wenzhou University bietet internationale Wohnheime in Wenzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Wenzhou University propose des résidences internationales à Wenzhou selon la faculté et la disponibilité du campus.",
      "es": "Wenzhou University dispone de residencias internacionales en Wenzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "wuhan-university-of-science-and-technology",
    "livingMin": 2000,
    "livingMax": 3500,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 12,
    "breakdown": {
      "en": "Approx. 2000–3500 RMB/mo for campus housing, canteens, and local transit in Wuhan; an estimate, not an official fee.",
      "zh": "武汉校内住宿、食堂餐饮与市内通勤月均约 2000–3500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2000–3500 юаней/мес на общежитие, столовые и транспорт (Ухань); оценка, не официальный тариф.",
      "de": "Ca. 2000–3500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Wuhan (Richtwert, keine Gebühr).",
      "fr": "Env. 2000–3500 RMB/mois pour logement, cantines et transports à Wuhan (estimation indicative).",
      "es": "Aprox. 2000–3500 RMB/mes para residencia, comedor y transporte en Wuhan (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Wuhan University of Science and Technology provides international dorms in Wuhan, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "武汉科技大学在武汉设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Уханьский университет науки и технологий (Ухань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Wuhan University of Science and Technology bietet internationale Wohnheime in Wuhan; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Wuhan University of Science and Technology propose des résidences internationales à Wuhan selon la faculté et la disponibilité du campus.",
      "es": "Wuhan University of Science and Technology dispone de residencias internacionales en Wuhan; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Engineering labs and newer suburban campuses often sit far from downtown; verify transit and lab safety rules early.",
      "zh": "工科实验楼与新校区多位于郊区，通勤耗时较长，入学前需完成实验室安全准入培训。",
      "ru": "Инженерные кампусы часто удалены от центра; заранее проверьте транспорт и правила допуска в лаборатории.",
      "de": "Ingenieurcampus liegen oft am Stadtrand; Pendelzeit und Laborsicherheitsregeln früh prüfen.",
      "fr": "Les campus d’ingénierie sont souvent excentrés ; vérifiez les trajets et règles de sécurité labo.",
      "es": "Los campus de ingeniería suelen estar en las afueras; revisa transporte y normas de laboratorio."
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
      "en": "Engineering faculty respond best to concise emails attaching CV, transcripts, and relevant project or lab skills.",
      "zh": "工科导师更看重简洁套磁信，建议附上简历、成绩单及过往实验或工程项目经历。",
      "ru": "Преподаватели инженерных кафедр лучше отвечают на письма с резюме, оценками и описанием проектов.",
      "de": "Ingenieur-Betreuer reagieren am besten auf knappe Mails mit Lebenslauf, Noten und Projektbezug.",
      "fr": "Les encadrants en ingénierie privilégient les mails concis avec CV, relevés et projets.",
      "es": "Los tutores de ingeniería prefieren correos breves con CV, notas y experiencia en proyectos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "xian-university-of-technology",
    "livingMin": 1800,
    "livingMax": 3100,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 1800–3100 RMB/mo for campus housing, canteens, and local transit in Xi'an; an estimate, not an official fee.",
      "zh": "西安校内住宿、食堂餐饮与市内通勤月均约 1800–3100 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3100 юаней/мес на общежитие, столовые и транспорт (Сиань); оценка, не официальный тариф.",
      "de": "Ca. 1800–3100 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Xi'an (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3100 RMB/mois pour logement, cantines et transports à Xi'an (estimation indicative).",
      "es": "Aprox. 1800–3100 RMB/mes para residencia, comedor y transporte en Xi'an (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Xi'an University of Technology provides international dorms in Xi'an, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "西安理工大学在西安设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Сианьский технологический университет (Сиань) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Xi'an University of Technology bietet internationale Wohnheime in Xi'an; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Xi'an University of Technology propose des résidences internationales à Xi'an selon la faculté et la disponibilité du campus.",
      "es": "Xi'an University of Technology dispone de residencias internacionales en Xi'an; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Engineering labs and newer suburban campuses often sit far from downtown; verify transit and lab safety rules early.",
      "zh": "工科实验楼与新校区多位于郊区，通勤耗时较长，入学前需完成实验室安全准入培训。",
      "ru": "Инженерные кампусы часто удалены от центра; заранее проверьте транспорт и правила допуска в лаборатории.",
      "de": "Ingenieurcampus liegen oft am Stadtrand; Pendelzeit und Laborsicherheitsregeln früh prüfen.",
      "fr": "Les campus d’ingénierie sont souvent excentrés ; vérifiez les trajets et règles de sécurité labo.",
      "es": "Los campus de ingeniería suelen estar en las afueras; revisa transporte y normas de laboratorio."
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
      "en": "Engineering faculty respond best to concise emails attaching CV, transcripts, and relevant project or lab skills.",
      "zh": "工科导师更看重简洁套磁信，建议附上简历、成绩单及过往实验或工程项目经历。",
      "ru": "Преподаватели инженерных кафедр лучше отвечают на письма с резюме, оценками и описанием проектов.",
      "de": "Ingenieur-Betreuer reagieren am besten auf knappe Mails mit Lebenslauf, Noten und Projektbezug.",
      "fr": "Les encadrants en ingénierie privilégient les mails concis avec CV, relevés et projets.",
      "es": "Los tutores de ingeniería prefieren correos breves con CV, notas y experiencia en proyectos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "xinjiang-agricultural-university",
    "livingMin": 1600,
    "livingMax": 2800,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 1600–2800 RMB/mo for campus housing, canteens, and local transit in Urumqi; an estimate, not an official fee.",
      "zh": "乌鲁木齐校内住宿、食堂餐饮与市内通勤月均约 1600–2800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1600–2800 юаней/мес на общежитие, столовые и транспорт (Урумчи); оценка, не официальный тариф.",
      "de": "Ca. 1600–2800 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Ürümqi (Richtwert, keine Gebühr).",
      "fr": "Env. 1600–2800 RMB/mois pour logement, cantines et transports à Ürümqi (estimation indicative).",
      "es": "Aprox. 1600–2800 RMB/mes para residencia, comedor y transporte en Urumchi (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Xinjiang Agricultural University provides international dorms in Urumqi, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "新疆农业大学在乌鲁木齐设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Синьцзянский сельскохозяйственный университет (Урумчи) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Xinjiang Agricultural University bietet internationale Wohnheime in Ürümqi; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Xinjiang Agricultural University propose des résidences internationales à Ürümqi selon la faculté et la disponibilité du campus.",
      "es": "Xinjiang Agricultural University dispone de residencias internacionales en Urumchi; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Fieldwork stations and suburban experimental farms can require seasonal travel away from the main dorms.",
      "zh": "农林实验站与郊区试验田涉及季节性驻点或往返，行前需确认所在校区与实践安排。",
      "ru": "Полевые станции и опытные хозяйства нередко находятся за городом и требуют выездов.",
      "de": "Feldstationen und Versuchsflächen liegen oft außerhalb und erfordern saisonale Anfahrten.",
      "fr": "Les stations de terrain et fermes expérimentales exigent parfois des déplacements saisonniers.",
      "es": "Las estaciones de campo y granjas experimentales pueden requerir traslados de temporada."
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
      "en": "Agriculture and forestry labs value fieldwork readiness, lab fundamentals, and alignment with ongoing faculty projects.",
      "zh": "农林导师注重田野与实验动手能力，联系时可突出相关生物学或生态学基础。",
      "ru": "На аграрных кафедрах ценят готовность к полевой работе и интерес к текущим проектам лаборатории.",
      "de": "Agrar- und Forstlabore schätzen Praxisbereitschaft und Passung zu laufenden Projekten.",
      "fr": "Les labos d’agronomie valorisent l’aptitude au terrain et l’adéquation avec les projets en cours.",
      "es": "Los laboratorios agrarios valoran la disposición al trabajo de campo y afinidad con proyectos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "xinjiang-normal-university",
    "livingMin": 1600,
    "livingMax": 2800,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 1600–2800 RMB/mo for campus housing, canteens, and local transit in Urumqi; an estimate, not an official fee.",
      "zh": "乌鲁木齐校内住宿、食堂餐饮与市内通勤月均约 1600–2800 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1600–2800 юаней/мес на общежитие, столовые и транспорт (Урумчи); оценка, не официальный тариф.",
      "de": "Ca. 1600–2800 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Ürümqi (Richtwert, keine Gebühr).",
      "fr": "Env. 1600–2800 RMB/mois pour logement, cantines et transports à Ürümqi (estimation indicative).",
      "es": "Aprox. 1600–2800 RMB/mes para residencia, comedor y transporte en Urumchi (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Xinjiang Normal University provides international dorms in Urumqi, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "新疆师范大学在乌鲁木齐设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Синьцзянский педагогический университет (Урумчи) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Xinjiang Normal University bietet internationale Wohnheime in Ürümqi; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Xinjiang Normal University propose des résidences internationales à Ürümqi selon la faculté et la disponibilité du campus.",
      "es": "Xinjiang Normal University dispone de residencias internacionales en Urumchi; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "xuzhou-medical-university",
    "livingMin": 1700,
    "livingMax": 2900,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 1700–2900 RMB/mo for campus housing, canteens, and local transit in Xuzhou; an estimate, not an official fee.",
      "zh": "徐州校内住宿、食堂餐饮与市内通勤月均约 1700–2900 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1700–2900 юаней/мес на общежитие, столовые и транспорт (Сюйчжоу); оценка, не официальный тариф.",
      "de": "Ca. 1700–2900 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Xuzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 1700–2900 RMB/mois pour logement, cantines et transports à Xuzhou (estimation indicative).",
      "es": "Aprox. 1700–2900 RMB/mes para residencia, comedor y transporte en Xuzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Xuzhou Medical University provides international dorms in Xuzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "徐州医科大学在徐州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Сюйчжоуский медицинский университет (Сюйчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Xuzhou Medical University bietet internationale Wohnheime in Xuzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Xuzhou Medical University propose des résidences internationales à Xuzhou selon la faculté et la disponibilité du campus.",
      "es": "Xuzhou Medical University dispone de residencias internacionales en Xuzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Preclinical labs and affiliated teaching hospitals may sit on separate campuses; confirm rotation sites before housing.",
      "zh": "基础教学区与附属临床医院常分设不同院区，订房与实习前请核实所在校区。",
      "ru": "Учебные корпуса и клинические базы нередко разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt; Standort vor Zimmerwahl prüfen.",
      "fr": "Les campus précliniques et hôpitaux affiliés sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede."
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
      "en": "Medical, TCM, and pharmacy advisors expect solid chemistry/biology transcripts and clear clinical or lab interests.",
      "zh": "医学、中医药及药学导师看重生物化学基础成绩与清晰的科研或临床方向说明。",
      "ru": "На медицинских и фармацевтических кафедрах ценят базу по биологии/химии и четкий план.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten und ein klares Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan claro."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "yantai-university",
    "livingMin": 1800,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 1800–3000 RMB/mo for campus housing, canteens, and local transit in Yantai; an estimate, not an official fee.",
      "zh": "烟台校内住宿、食堂餐饮与市内通勤月均约 1800–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3000 юаней/мес на общежитие, столовые и транспорт (Яньтай); оценка, не официальный тариф.",
      "de": "Ca. 1800–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Yantai (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3000 RMB/mois pour logement, cantines et transports à Yantai (estimation indicative).",
      "es": "Aprox. 1800–3000 RMB/mes para residencia, comedor y transporte en Yantai (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Yantai University provides international dorms in Yantai, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "烟台大学在烟台设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Яньтайский университет (Яньтай) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Yantai University bietet internationale Wohnheime in Yantai; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Yantai University propose des résidences internationales à Yantai selon la faculté et la disponibilité du campus.",
      "es": "Yantai University dispone de residencias internacionales en Yantai; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "yunnan-normal-university",
    "livingMin": 1800,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 14,
    "breakdown": {
      "en": "Approx. 1800–3000 RMB/mo for campus housing, canteens, and local transit in Kunming; an estimate, not an official fee.",
      "zh": "昆明校内住宿、食堂餐饮与市内通勤月均约 1800–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3000 юаней/мес на общежитие, столовые и транспорт (Куньмин); оценка, не официальный тариф.",
      "de": "Ca. 1800–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Kunming (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3000 RMB/mois pour logement, cantines et transports à Kunming (estimation indicative).",
      "es": "Aprox. 1800–3000 RMB/mes para residencia, comedor y transporte en Kunming (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Yunnan Normal University provides international dorms in Kunming, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "云南师范大学在昆明设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Юньнаньский педагогический университет (Куньмин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Yunnan Normal University bietet internationale Wohnheime in Kunming; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Yunnan Normal University propose des résidences internationales à Kunming selon la faculté et la disponibilité du campus.",
      "es": "Yunnan Normal University dispone de residencias internacionales en Kunming; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Multi-campus teacher-training and language tracks split undergraduate and international colleges across districts.",
      "zh": "多校区办学的师范与综合院校常将国际学院与专业学院分置不同片区，报到前需核对校区。",
      "ru": "В педвузах и многопрофильных университетах факультеты и международный колледж бывают в разных районах.",
      "de": "Mehrteilige Campus trennen oft Sprachkolleg und Fachbereiche nach Stadtteilen; Standort prüfen.",
      "fr": "Les universités multi-campus séparent parfois collège international et facultés : vérifiez le site.",
      "es": "En universidades multicampus, la facultad y la oficina internacional pueden estar en sedes distintas."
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
      "en": "Humanities, education, and general science advisors look for clear study motivation and relevant language proficiency.",
      "zh": "人文社科、教育与基础学科导师看重研究动机清晰度及对应的中文或外语水平证明。",
      "ru": "Преподаватели гуманитарных и педагогических программ смотрят на мотивацию и языковой уровень.",
      "de": "Betreuer in Geistes- und Bildungswissenschaften achten auf klare Motivation und Sprachnachweise.",
      "fr": "Les encadrants en lettres et éducation vérifient la motivation et le niveau linguistique.",
      "es": "Los tutores de humanidades y educación valoran una motivación clara y nivel de idioma."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "yunnan-university-of-finance-and-economics",
    "livingMin": 1800,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 1800–3000 RMB/mo for campus housing, canteens, and local transit in Kunming; an estimate, not an official fee.",
      "zh": "昆明校内住宿、食堂餐饮与市内通勤月均约 1800–3000 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 1800–3000 юаней/мес на общежитие, столовые и транспорт (Куньмин); оценка, не официальный тариф.",
      "de": "Ca. 1800–3000 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Kunming (Richtwert, keine Gebühr).",
      "fr": "Env. 1800–3000 RMB/mois pour logement, cantines et transports à Kunming (estimation indicative).",
      "es": "Aprox. 1800–3000 RMB/mes para residencia, comedor y transporte en Kunming (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Yunnan University of Finance and Economics provides international dorms in Kunming, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "云南财经大学在昆明设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Юньнаньский университет финансов и экономики (Куньмин) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Yunnan University of Finance and Economics bietet internationale Wohnheime in Kunming; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Yunnan University of Finance and Economics propose des résidences internationales à Kunming selon la faculté et la disponibilité du campus.",
      "es": "Yunnan University of Finance and Economics dispone de residencias internacionales en Kunming; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Case seminars, local policy electives, and career fairs rely heavily on Chinese fluency even in bilingual tracks.",
      "zh": "案例研讨、本土法规选修及校园招聘高度依赖中文能力，跨文化赛道亦需提前准备汉语。",
      "ru": "Семинары по кейсам, правовые курсы и ярмарки вакансий во многом требуют знания китайского.",
      "de": "Fallseminare, lokale Wahlfächer und Jobmessen setzen oft starke Chinesischkenntnisse voraus.",
      "fr": "Séminaires de cas, cours juridiques locaux et forums emploi exigent souvent un bon chinois.",
      "es": "Los seminarios de casos, optativas locales y ferias de empleo exigen buen nivel de chino."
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
      "en": "Finance, economics, and law advisors expect quantitative transcripts or writing samples plus a clear topic scope.",
      "zh": "经管与政法导师重视数理统计基础或学术写作样本，并希望看到明确的研究问题。",
      "ru": "Научные руководители в экономике и праве ожидают сильные оценки и четкую тему исследования.",
      "de": "Betreuer in Wirtschaft und Recht erwarten quantitative Nachweise oder Textproben mit klarer Fragestellung.",
      "fr": "Les directeurs en finance et droit attendent de bons relevés et une problématique précise.",
      "es": "Los tutores de finanzas y derecho esperan buenas notas cuantitativas o muestras escritas claras."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "zhejiang-af-university",
    "livingMin": 2600,
    "livingMax": 4500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 2600–4500 RMB/mo for campus housing, canteens, and local transit in Hangzhou; an estimate, not an official fee.",
      "zh": "杭州校内住宿、食堂餐饮与市内通勤月均约 2600–4500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2600–4500 юаней/мес на общежитие, столовые и транспорт (Ханчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2600–4500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Hangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2600–4500 RMB/mois pour logement, cantines et transports à Hangzhou (estimation indicative).",
      "es": "Aprox. 2600–4500 RMB/mes para residencia, comedor y transporte en Hangzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Zhejiang A&F University provides international dorms in Hangzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "浙江农林大学在杭州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Чжэцзянский университет сельского и лесного хозяйства (Ханчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Zhejiang A&F University bietet internationale Wohnheime in Hangzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Zhejiang A&F University propose des résidences internationales à Hangzhou selon la faculté et la disponibilité du campus.",
      "es": "Zhejiang A&F University dispone de residencias internacionales en Hangzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Fieldwork stations and suburban experimental farms can require seasonal travel away from the main dorms.",
      "zh": "农林实验站与郊区试验田涉及季节性驻点或往返，行前需确认所在校区与实践安排。",
      "ru": "Полевые станции и опытные хозяйства нередко находятся за городом и требуют выездов.",
      "de": "Feldstationen und Versuchsflächen liegen oft außerhalb und erfordern saisonale Anfahrten.",
      "fr": "Les stations de terrain et fermes expérimentales exigent parfois des déplacements saisonniers.",
      "es": "Las estaciones de campo y granjas experimentales pueden requerir traslados de temporada."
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
      "en": "Agriculture and forestry labs value fieldwork readiness, lab fundamentals, and alignment with ongoing faculty projects.",
      "zh": "农林导师注重田野与实验动手能力，联系时可突出相关生物学或生态学基础。",
      "ru": "На аграрных кафедрах ценят готовность к полевой работе и интерес к текущим проектам лаборатории.",
      "de": "Agrar- und Forstlabore schätzen Praxisbereitschaft und Passung zu laufenden Projekten.",
      "fr": "Les labos d’agronomie valorisent l’aptitude au terrain et l’adéquation avec les projets en cours.",
      "es": "Los laboratorios agrarios valoran la disposición al trabajo de campo y afinidad con proyectos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Even on English-taught tracks, clinic/lab briefings and admin forms often switch to Chinese.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；即便选择英文授课项目，实验室沟通与校内行政表格仍常使用中文。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Даже на англоязычных программах лабораторные и бытовые формы нередко идут на китайском.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Selbst in englischen Studiengängen wechseln Labor- und Verwaltungsabläufe oft ins Chinesische.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Même en filière anglophone, labos et formulaires basculent souvent vers le chinois.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Incluso en programas en inglés, los avisos de laboratorio y trámites suelen pasar al chino."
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
    "slug": "zhejiang-chinese-medical-university",
    "livingMin": 2600,
    "livingMax": 4500,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 13,
    "breakdown": {
      "en": "Approx. 2600–4500 RMB/mo for campus housing, canteens, and local transit in Hangzhou; an estimate, not an official fee.",
      "zh": "杭州校内住宿、食堂餐饮与市内通勤月均约 2600–4500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2600–4500 юаней/мес на общежитие, столовые и транспорт (Ханчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2600–4500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Hangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2600–4500 RMB/mois pour logement, cantines et transports à Hangzhou (estimation indicative).",
      "es": "Aprox. 2600–4500 RMB/mes para residencia, comedor y transporte en Hangzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Zhejiang Chinese Medical University provides international dorms in Hangzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "浙江中医药大学在杭州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Чжэцзянский университет китайской медицины (Ханчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Zhejiang Chinese Medical University bietet internationale Wohnheime in Hangzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Zhejiang Chinese Medical University propose des résidences internationales à Hangzhou selon la faculté et la disponibilité du campus.",
      "es": "Zhejiang Chinese Medical University dispone de residencias internacionales en Hangzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Preclinical labs and affiliated teaching hospitals may sit on separate campuses; confirm rotation sites before housing.",
      "zh": "基础教学区与附属临床医院常分设不同院区，订房与实习前请核实所在校区。",
      "ru": "Учебные корпуса и клинические базы нередко разнесены по разным районам — уточните кампус заранее.",
      "de": "Vorklinik-Campus und Lehrkrankenhäuser liegen oft getrennt; Standort vor Zimmerwahl prüfen.",
      "fr": "Les campus précliniques et hôpitaux affiliés sont parfois éloignés : vérifiez votre site.",
      "es": "El campus preclínico y los hospitales docentes suelen estar separados; confirma tu sede."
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
      "en": "Medical, TCM, and pharmacy advisors expect solid chemistry/biology transcripts and clear clinical or lab interests.",
      "zh": "医学、中医药及药学导师看重生物化学基础成绩与清晰的科研或临床方向说明。",
      "ru": "На медицинских и фармацевтических кафедрах ценят базу по биологии/химии и четкий план.",
      "de": "Betreuer in Medizin und Pharmazie erwarten solide Bio-/Chemienoten und ein klares Exposé.",
      "fr": "Les encadrants en médecine et pharmacie attendent de bons relevés en bio/chimie et un projet ciblé.",
      "es": "Los tutores de medicina y farmacia valoran buenas notas en biología/química y un plan claro."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "zhejiang-sci-tech-university",
    "livingMin": 2600,
    "livingMax": 4500,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 2600–4500 RMB/mo for campus housing, canteens, and local transit in Hangzhou; an estimate, not an official fee.",
      "zh": "杭州校内住宿、食堂餐饮与市内通勤月均约 2600–4500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2600–4500 юаней/мес на общежитие, столовые и транспорт (Ханчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2600–4500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Hangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2600–4500 RMB/mois pour logement, cantines et transports à Hangzhou (estimation indicative).",
      "es": "Aprox. 2600–4500 RMB/mes para residencia, comedor y transporte en Hangzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Zhejiang Sci-Tech University provides international dorms in Hangzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "浙江理工大学在杭州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Чжэцзянский научно-технический университет (Ханчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Zhejiang Sci-Tech University bietet internationale Wohnheime in Hangzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Zhejiang Sci-Tech University propose des résidences internationales à Hangzhou selon la faculté et la disponibilité du campus.",
      "es": "Zhejiang Sci-Tech University dispone de residencias internacionales en Hangzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Engineering labs and newer suburban campuses often sit far from downtown; verify transit and lab safety rules early.",
      "zh": "工科实验楼与新校区多位于郊区，通勤耗时较长，入学前需完成实验室安全准入培训。",
      "ru": "Инженерные кампусы часто удалены от центра; заранее проверьте транспорт и правила допуска в лаборатории.",
      "de": "Ingenieurcampus liegen oft am Stadtrand; Pendelzeit und Laborsicherheitsregeln früh prüfen.",
      "fr": "Les campus d’ingénierie sont souvent excentrés ; vérifiez les trajets et règles de sécurité labo.",
      "es": "Los campus de ingeniería suelen estar en las afueras; revisa transporte y normas de laboratorio."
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
      "en": "Engineering faculty respond best to concise emails attaching CV, transcripts, and relevant project or lab skills.",
      "zh": "工科导师更看重简洁套磁信，建议附上简历、成绩单及过往实验或工程项目经历。",
      "ru": "Преподаватели инженерных кафедр лучше отвечают на письма с резюме, оценками и описанием проектов.",
      "de": "Ingenieur-Betreuer reagieren am besten auf knappe Mails mit Lebenslauf, Noten und Projektbezug.",
      "fr": "Les encadrants en ingénierie privilégient les mails concis avec CV, relevés et projets.",
      "es": "Los tutores de ingeniería prefieren correos breves con CV, notas y experiencia en proyectos."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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
    "slug": "zhejiang-university-of-finance-and-economics",
    "livingMin": 2600,
    "livingMax": 4500,
    "dormRating": 3,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 15,
    "breakdown": {
      "en": "Approx. 2600–4500 RMB/mo for campus housing, canteens, and local transit in Hangzhou; an estimate, not an official fee.",
      "zh": "杭州校内住宿、食堂餐饮与市内通勤月均约 2600–4500 元，仅为生活预算参考而非官方收费。",
      "ru": "Ориентировочно 2600–4500 юаней/мес на общежитие, столовые и транспорт (Ханчжоу); оценка, не официальный тариф.",
      "de": "Ca. 2600–4500 RMB/Monat für Wohnheim, Mensa und Nahverkehr in Hangzhou (Richtwert, keine Gebühr).",
      "fr": "Env. 2600–4500 RMB/mois pour logement, cantines et transports à Hangzhou (estimation indicative).",
      "es": "Aprox. 2600–4500 RMB/mes para residencia, comedor y transporte en Hangzhou (estimación orientativa)."
    },
    "dormSummary": {
      "en": "Zhejiang University of Finance and Economics provides international dorms in Hangzhou, though room types and campus allocation depend on your faculty; confirm with the international office.",
      "zh": "浙江财经大学在杭州设有国际学生宿舍，具体房型与所在校区随录取学院安排，报到前需向国际教育学院核实。",
      "ru": "Чжэцзянский университет финансов и экономики (Ханчжоу) предлагает места в общежитии для иностранцев; корпус и тип комнаты зависят от факультета.",
      "de": "Zhejiang University of Finance and Economics bietet internationale Wohnheime in Hangzhou; Zimmertyp und Campus hängen vom Fachbereich ab.",
      "fr": "Zhejiang University of Finance and Economics propose des résidences internationales à Hangzhou selon la faculté et la disponibilité du campus.",
      "es": "Zhejiang University of Finance and Economics dispone de residencias internacionales en Hangzhou; el edificio y tipo de cuarto dependen de tu facultad."
    },
    "watchOut": {
      "en": "Case seminars, local policy electives, and career fairs rely heavily on Chinese fluency even in bilingual tracks.",
      "zh": "案例研讨、本土法规选修及校园招聘高度依赖中文能力，跨文化赛道亦需提前准备汉语。",
      "ru": "Семинары по кейсам, правовые курсы и ярмарки вакансий во многом требуют знания китайского.",
      "de": "Fallseminare, lokale Wahlfächer und Jobmessen setzen oft starke Chinesischkenntnisse voraus.",
      "fr": "Séminaires de cas, cours juridiques locaux et forums emploi exigent souvent un bon chinois.",
      "es": "Los seminarios de casos, optativas locales y ferias de empleo exigen buen nivel de chino."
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
      "en": "Finance, economics, and law advisors expect quantitative transcripts or writing samples plus a clear topic scope.",
      "zh": "经管与政法导师重视数理统计基础或学术写作样本，并希望看到明确的研究问题。",
      "ru": "Научные руководители в экономике и праве ожидают сильные оценки и четкую тему исследования.",
      "de": "Betreuer in Wirtschaft und Recht erwarten quantitative Nachweise oder Textproben mit klarer Fragestellung.",
      "fr": "Les directeurs en finance et droit attendent de bons relevés et une problématique précise.",
      "es": "Los tutores de finanzas y derecho esperan buenas notas cuantitativas o muestras escritas claras."
    },
    "scholarshipTrap": {
      "en": "Annual scholarship renewal checks GPA, attendance, and advisor sign-off; Instruction and campus administration run predominantly in Chinese; build HSK readiness early.",
      "zh": "奖学金年审关注学业成绩、出勤及导师评议；课程教学与校内行政沟通以中文为主，行前需提前夯实汉语听说读写能力。",
      "ru": "Продление стипендии зависит от успеваемости, посещаемости и отзыва научрука; Обучение и кампусная бюрократия в основном на китайском — готовьте язык заранее.",
      "de": "Stipendienverlängerung prüft Noten, Anwesenheit und Betreuervotum; Lehre und Verwaltung laufen überwiegend auf Chinesisch; HSK frühzeitig aufbauen.",
      "fr": "Le renouvellement des bourses dépend des notes, de l’assiduité et de l’avis du tuteur ; Cours et administration se déroulent surtout en chinois : préparez votre niveau tôt.",
      "es": "La renovación de becas evalúa notas, asistencia y aval del tutor; Clases y trámites funcionan sobre todo en chino; prepara tu nivel con antelación."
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

export const UNI_SHARD_REALITY_CHECKS: Record<string, RealityCheckSummary> = Object.fromEntries(SHARD_SEEDS.map((seed) => [seed.slug, {
  entityType: 'university', slug: seed.slug, monthlyLivingCostCny: { min: seed.livingMin, max: seed.livingMax, breakdown: text6(seed.breakdown) },
  dormReality: { rating: seed.dormRating, offCampusRisk: seed.offCampusRisk, summary: text6(seed.dormSummary) },
  englishClassroomScore: seed.englishScore, headlineWatchOut: text6(seed.watchOut),
  tier2Insights: { dormBookingWindow: text6(seed.dormWindow), supervisorOutreachNorms: text6(seed.supervisorOutreachNorms), scholarshipRenewalTrap: text6(seed.scholarshipTrap), adminBottlenecks: text6(seed.adminBottlenecks) },
  communitySourcesCount: seed.sources, updatedAt: '2026-12-22',
} satisfies RealityCheckSummary]))
