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
    "slug": "university-of-macau",
    "livingMin": 5500,
    "livingMax": 9500,
    "dormRating": 5,
    "offCampusRisk": true,
    "englishScore": 5,
    "sources": 22,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Macao; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with University of Macau.",
      "zh": "澳门宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向澳门大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Макао); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Университет Макао).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Macau; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei University of Macau bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Macao ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de University of Macau.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Macao; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con University of Macau."
    },
    "dormSummary": {
      "en": "University of Macau typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Hengqin. If you live off campus in Macao or Zhuhai, follow local stay-permit and address-reporting rules.",
      "zh": "澳门大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：横琴校园。若在澳门或珠海校外居住，请按当地逗留许可与住所申报规定办理登记。",
      "ru": "Вуз «Университет Макао» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Хэнцинь. При проживании вне кампуса в Макао или Чжухае соблюдайте местные правила пребывания и регистрации адреса.",
      "de": "University of Macau bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Hengqin. Bei privater Unterkunft in Macau oder Zhuhai gelten die jeweiligen Aufenthalts- und Meldevorschriften.",
      "fr": "University of Macau propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Hengqin. En cas de logement hors campus à Macao ou Zhuhai, respectez les règles locales de séjour et de déclaration d’adresse.",
      "es": "University of Macau suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Hengqin. Si vives fuera del campus en Macao o Zhuhai, cumple las normas locales de estancia y registro de domicilio."
    },
    "watchOut": {
      "en": "Macao is a Special Administrative Region with its own immigration, admissions and currency (MOP); mainland-China visa, scholarship and arrival procedures do not apply automatically at University of Macau.",
      "zh": "澳门是特别行政区，拥有独立的出入境、招生与货币（澳门元）体系；内地的签证、奖学金与报到流程并不自动适用于澳门大学。",
      "ru": "Макао — особый административный район со своей иммиграционной, приёмной системой и валютой (MOP); визовые и стипендиальные процедуры материкового Китая в вузе «Университет Макао» автоматически не действуют.",
      "de": "Macau ist eine Sonderverwaltungszone mit eigener Einreise-, Zulassungs- und Währungsordnung (MOP); Visa-, Stipendien- und Anreiseverfahren des Festlands gelten bei University of Macau nicht automatisch.",
      "fr": "Macao est une région administrative spéciale avec ses propres règles d’immigration, d’admission et sa monnaie (MOP) ; les procédures de visa et de bourse de la Chine continentale ne s’appliquent pas automatiquement à University of Macau.",
      "es": "Macao es una Región Administrativa Especial con su propia inmigración, admisión y moneda (MOP); los trámites de visado y becas de China continental no se aplican automáticamente en University of Macau."
    },
    "dormWindow": {
      "en": "Residential college and postgraduate housing applications at University of Macau follow the university’s own accommodation calendar; apply promptly after receiving your offer, as on-campus beds are limited relative to demand.",
      "zh": "澳门大学的住宿书院及研究生宿舍按校方独立住宿日程开放申请；校内床位相对紧张，建议收到录取通知后尽快提交住宿申请。",
      "ru": "Подача заявок в жилые колледжи и общежития вуза «Университет Макао» идёт по собственному календарю вуза; подавайте заявку сразу после получения оффера, так как число мест ограничено.",
      "de": "Wohnheim- und Residential-College-Anträge an der University of Macau folgen dem eigenen Kalender der Hochschule; bewerben Sie sich rasch nach Erhalt der Zusage, da Plätze begrenzt sind.",
      "fr": "Les demandes de logement en collège résidentiel ou résidence à University of Macau suivent le calendrier propre de l’université ; postulez dès réception de l’offre, les places étant limitées.",
      "es": "Las solicitudes de alojamiento en colegios residenciales o posgrado en University of Macau siguen el calendario propio de la universidad; solicita plaza en cuanto recibas la oferta, ya que los cupos son limitados."
    },
    "supervisorOutreachNorms": {
      "en": "Strong focus areas include electronics, traditional Chinese medicine, law and business. Admissions follow English-medium international review (transcripts, personal statement, language proof, and research proposal for PhD tracks). Programs in our catalogue: 1 (English-taught: 0).",
      "zh": "重点优势方向包括电子信息、中医药学、法学、商科。招生主要采用英文国际评审流程（成绩单、个人陈述、语言证明，博士项目另需研究计划）。本站目录收录项目：1 个（英文授课：0 个）。",
      "ru": "Ключевые направления: электроника, традиционная китайская медицина, право и бизнес. Приём ведётся по международным стандартам (оценки, мотивационное письмо, языковой сертификат, для PhD — план исследования). В нашем каталоге программ: 1 (на английском: 0).",
      "de": "Schwerpunkte: Elektronik, Traditionelle Chinesische Medizin, Rechtswissenschaft und Betriebswirtschaft. Die Auswahl folgt internationalen englischsprachigen Verfahren (Notenspiegel, Motivationsschreiben, Sprachnachweis, bei Promotion Exposé). Programme in unserem Katalog: 1 (englischsprachig: 0).",
      "fr": "Pôles forts : électronique, médecine traditionnelle chinoise, droit et gestion. L’admission suit une évaluation internationale en anglais (relevés, lettre de motivation, preuve linguistique et projet de recherche en doctorat). Programmes dans notre catalogue : 1 (en anglais : 0).",
      "es": "Áreas destacadas: electrónica, medicina tradicional china, derecho y empresa. La admisión sigue evaluación internacional en inglés (expediente, carta de motivación, acreditación lingüística y propuesta doctoral). Programas en nuestro catálogo: 1 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Mainland CSC scholarships generally do not apply in Macao; funding at University of Macau relies on Macao SAR or university-specific awards, which carry strict annual GPA and progress conditions.",
      "zh": "中国内地 CSC 奖学金一般不适用于澳门；澳门大学的资助主要来自澳门特区或校内奖学金，续发通常与年度绩点及学业进度严格挂钩。",
      "ru": "Стипендии CSC материкового Китая в Макао обычно не действуют; финансирование в вузе «Университет Макао» опирается на гранты САР Макао или самого вуза с жёстким контролем GPA и успеваемости.",
      "de": "Festland-CSC-Stipendien gelten in Macau in der Regel nicht; Förderungen an der University of Macau stammen aus Macau- oder Hochschulprogrammen mit strengen jährlichen GPA- und Fortschrittsvorgaben.",
      "fr": "Les bourses CSC de Chine continentale ne s’appliquent généralement pas à Macao ; les aides à University of Macau relèvent de la RAS de Macao ou de l’université, avec des critères annuels stricts de moyenne.",
      "es": "Las becas CSC de China continental no suelen aplicarse en Macao; las ayudas en University of Macau dependen de la RAE de Macao o de la propia universidad y exigen cumplir cada año el promedio y progreso."
    },
    "adminBottlenecks": {
      "en": "New international arrivals in Macao must complete Macao immigration student stay-permit procedures, local medical requirements, and university registration; check exact document authentication rules before departure.",
      "zh": "新生抵达澳门后须按规定办理澳门逗留许可（学生签证）、本地健康申报及校内注册，出发前请核对学历与无犯罪等公证要求。",
      "ru": "По прибытии в Макао студентам необходимо оформить учебное разрешение на пребывание в Макао, медосмотр и регистрацию в вузе; заранее уточните правила легализации документов.",
      "de": "Neuankömmlinge in Macau müssen die Studienaufenthaltsgenehmigung für Macau, lokale Gesundheitsvorgaben und die Immatrikulation abschließen; Beglaubigungsregeln vor Abreise prüfen.",
      "fr": "À l’arrivée à Macao, les étudiants doivent effectuer les démarches de permis de séjour étudiant à Macao, les formalités médicales et l’inscription ; vérifiez l’authentification des pièces avant le départ.",
      "es": "Al llegar a Macao, los estudiantes deben tramitar el permiso de estancia por estudios de Macao, los requisitos médicos locales y la matrícula; revisa la legalización de documentos antes de viajar."
    }
  },
  {
    "slug": "xian-jiaotong-liverpool-university",
    "livingMin": 2800,
    "livingMax": 4800,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 5,
    "sources": 24,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Suzhou; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Xi’an Jiaotong-Liverpool University.",
      "zh": "苏州宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向西交利物浦大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Сучжоу); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Сиань Цзяотун-Ливерпульский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Suzhou; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Xi’an Jiaotong-Liverpool University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Suzhou ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Xi’an Jiaotong-Liverpool University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Suzhou; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Xi’an Jiaotong-Liverpool University."
    },
    "dormSummary": {
      "en": "Xi’an Jiaotong-Liverpool University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Suzhou Industrial Park. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "西交利物浦大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：苏州工业园区。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Сиань Цзяотун-Ливерпульский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Промышленный парк Сучжоу. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Xi’an Jiaotong-Liverpool University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Suzhou Industrial Park. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Xi’an Jiaotong-Liverpool University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Suzhou Industrial Park. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Xi’an Jiaotong-Liverpool University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Parque Industrial de Suzhou. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Xi’an Jiaotong-Liverpool University is a Sino-foreign joint university taught largely in English; its tuition, scholarships and degree rules differ from public Chinese universities, so use its own admissions pages rather than public-university rules.",
      "zh": "西交利物浦大学是中外合作大学，以英语授课为主，学费、奖学金与学位规则不同于公办高校，请以其自身招生页面为准。",
      "ru": "Сиань Цзяотун-Ливерпульский университет — китайско-иностранный вуз с преимущественно английским обучением; оплата, стипендии и правила дипломов отличаются от государственных вузов, ориентируйтесь на его собственные страницы приёма.",
      "de": "Xi’an Jiaotong-Liverpool University ist eine chinesisch-ausländische Hochschule mit überwiegend englischer Lehre; Gebühren, Stipendien und Abschlussregeln weichen von staatlichen Universitäten ab – maßgeblich sind die eigenen Zulassungsseiten.",
      "fr": "Xi’an Jiaotong-Liverpool University est une université sino-étrangère enseignant surtout en anglais ; frais, bourses et règles de diplôme diffèrent des universités publiques, fiez-vous à ses propres pages d’admission.",
      "es": "Xi’an Jiaotong-Liverpool University es una universidad sino-extranjera con docencia mayoritariamente en inglés; matrícula, becas y reglas de titulación difieren de las públicas, guíate por sus propias páginas de admisión."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Xi’an Jiaotong-Liverpool University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "西交利物浦大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Сиань Цзяотун-Ливерпульский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Xi’an Jiaotong-Liverpool University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Xi’an Jiaotong-Liverpool University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Xi’an Jiaotong-Liverpool University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Strong focus areas include engineering, computing, architecture and business. Admissions follow English-medium international review (transcripts, personal statement, language proof, and research proposal for PhD tracks). Programs in our catalogue: 3 (English-taught: 3).",
      "zh": "重点优势方向包括工科、计算机、建筑学、商科。招生主要采用英文国际评审流程（成绩单、个人陈述、语言证明，博士项目另需研究计划）。本站目录收录项目：3 个（英文授课：3 个）。",
      "ru": "Ключевые направления: инженерия, информатика, архитектура и бизнес. Приём ведётся по международным стандартам (оценки, мотивационное письмо, языковой сертификат, для PhD — план исследования). В нашем каталоге программ: 3 (на английском: 3).",
      "de": "Schwerpunkte: Ingenieurwesen, Informatik, Architektur und Betriebswirtschaft. Die Auswahl folgt internationalen englischsprachigen Verfahren (Notenspiegel, Motivationsschreiben, Sprachnachweis, bei Promotion Exposé). Programme in unserem Katalog: 3 (englischsprachig: 3).",
      "fr": "Pôles forts : ingénierie, informatique, architecture et gestion. L’admission suit une évaluation internationale en anglais (relevés, lettre de motivation, preuve linguistique et projet de recherche en doctorat). Programmes dans notre catalogue : 3 (en anglais : 3).",
      "es": "Áreas destacadas: ingeniería, informática, arquitectura y empresa. La admisión sigue evaluación internacional en inglés (expediente, carta de motivación, acreditación lingüística y propuesta doctoral). Programas en nuestro catálogo: 3 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Sino-foreign tuition and merit awards at Xi’an Jiaotong-Liverpool University are governed by the university’s own scholarship policy rather than standard public-university CSC tracks; verify renewal GPA thresholds and duration limits before enrolling.",
      "zh": "中外合作办学高校西交利物浦大学的学费与奖学金适用校方自身政策，而非常规公办高校 CSC 通道；入学前务必核实续奖绩点门槛与资助年限。",
      "ru": "Плата за обучение и гранты в совместном вузе «Сиань Цзяотун-Ливерпульский университет» регулируются собственными правилами университета, а не типовыми программами CSC; заранее проверьте порог GPA и срок действия стипендии.",
      "de": "Gebühren und Stipendien an der chinesisch-ausländischen Xi’an Jiaotong-Liverpool University richten sich nach den eigenen Hochschulregeln statt nach regulären CSC-Programmen; prüfen Sie vorab GPA-Schwellen und Förderdauer.",
      "fr": "Les frais et bourses de Xi’an Jiaotong-Liverpool University suivent le règlement propre de cet établissement sino-étranger plutôt que les schémas CSC publics ; vérifiez le seuil de moyenne et la durée de renouvellement avant l’inscription.",
      "es": "La matrícula y becas en la universidad sino-extranjera Xi’an Jiaotong-Liverpool University se rigen por su propia normativa y no por las vías públicas habituales de CSC; verifica los umbrales de nota y duración antes de matricularte."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Xi’an Jiaotong-Liverpool University in Suzhou centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "苏州的西交利物浦大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Сиань Цзяотун-Ливерпульский университет» (Сучжоу) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Xi’an Jiaotong-Liverpool University in Suzhou umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Xi’an Jiaotong-Liverpool University (Suzhou) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Xi’an Jiaotong-Liverpool University (Suzhou) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "wuhan-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 21,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Wuhan; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Wuhan University.",
      "zh": "武汉宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向武汉大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Ухань); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Уханьский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Wuhan; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Wuhan University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Wuhan ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Wuhan University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Wuhan; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Wuhan University."
    },
    "dormSummary": {
      "en": "Wuhan University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Luojia Hill and Medical Campus. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "武汉大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：珞珈山主校区、医学部校区。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Уханьский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Лоцзяшань и Медицинский кампус. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Wuhan University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Luojia Hill und Medizincampus. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Wuhan University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Luojia Hill et Campus médical. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Wuhan University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Luojia Hill y Campus Médico. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Wuhan University spans several campuses (Luojia Hill and Medical Campus); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "武汉大学设有多个校区（珞珈山主校区、医学部校区），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Уханьский университет» несколько кампусов (Лоцзяшань и Медицинский кампус); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Wuhan University verteilt sich auf mehrere Campi (Luojia Hill und Medizincampus); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Wuhan University est réparti sur plusieurs campus (Luojia Hill et Campus médical) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Wuhan University se reparte en varios campus (Luojia Hill y Campus Médico); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Wuhan University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "武汉大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Уханьский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Wuhan University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Wuhan University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Wuhan University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include law, medicine, natural sciences and humanities. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 3).",
      "zh": "重点学科包括法学、医学、理学、人文学科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：3 个）。",
      "ru": "Сильные направления: право, медицина, естественные науки и гуманитарные науки. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 3).",
      "de": "Stärken: Rechtswissenschaft, Medizin, Naturwissenschaften und Geisteswissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 3).",
      "fr": "Points forts : droit, médecine, sciences naturelles et lettres et sciences humaines. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 3).",
      "es": "Áreas fuertes: derecho, medicina, ciencias naturales y humanidades. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Wuhan University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "武汉大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Уханьский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Wuhan University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Wuhan University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Wuhan University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Wuhan University in Wuhan centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "武汉的武汉大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Уханьский университет» (Ухань) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Wuhan University in Wuhan umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Wuhan University (Wuhan) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Wuhan University (Wuhan) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "sichuan-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 19,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Chengdu; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Sichuan University.",
      "zh": "成都宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向四川大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Чэнду); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Сычуаньский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Chengdu; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Sichuan University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Chengdu ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Sichuan University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Chengdu; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Sichuan University."
    },
    "dormSummary": {
      "en": "Sichuan University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Wangjiang, Huaxi and Jiang’an. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "四川大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：望江、华西、江安。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Сычуаньский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Ванцзян, Хуаси и Цзянъань. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Sichuan University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Wangjiang, Huaxi und Jiang’an. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Sichuan University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Wangjiang, Huaxi et Jiang’an. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Sichuan University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Wangjiang, Huaxi y Jiang’an. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Sichuan University spans several campuses (Wangjiang, Huaxi and Jiang’an); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "四川大学设有多个校区（望江、华西、江安），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Сычуаньский университет» несколько кампусов (Ванцзян, Хуаси и Цзянъань); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Sichuan University verteilt sich auf mehrere Campi (Wangjiang, Huaxi und Jiang’an); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Sichuan University est réparti sur plusieurs campus (Wangjiang, Huaxi et Jiang’an) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Sichuan University se reparte en varios campus (Wangjiang, Huaxi y Jiang’an); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Sichuan University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "四川大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Сычуаньский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Sichuan University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Sichuan University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Sichuan University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include medicine, engineering, humanities and natural sciences. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 2).",
      "zh": "重点学科包括医学、工科、人文学科、理学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：2 个）。",
      "ru": "Сильные направления: медицина, инженерия, гуманитарные науки и естественные науки. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 2).",
      "de": "Stärken: Medizin, Ingenieurwesen, Geisteswissenschaften und Naturwissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 2).",
      "fr": "Points forts : médecine, ingénierie, lettres et sciences humaines et sciences naturelles. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 2).",
      "es": "Áreas fuertes: medicina, ingeniería, humanidades y ciencias naturales. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Sichuan University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "四川大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Сычуаньский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Sichuan University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Sichuan University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Sichuan University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Sichuan University in Chengdu centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "成都的四川大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Сычуаньский университет» (Чэнду) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Sichuan University in Chengdu umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Sichuan University (Chengdu) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Sichuan University (Chengdu) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "sun-yat-sen-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 20,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Guangzhou; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Sun Yat-sen University.",
      "zh": "广州宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向中山大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Гуанчжоу); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Университет Сунь Ятсена).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Guangzhou; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Sun Yat-sen University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Guangzhou ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Sun Yat-sen University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Guangzhou; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Sun Yat-sen University."
    },
    "dormSummary": {
      "en": "Sun Yat-sen University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Guangzhou, Zhuhai and Shenzhen. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "中山大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：广州、珠海、深圳。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Университет Сунь Ятсена» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Гуанчжоу, Чжухай и Шэньчжэнь. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Sun Yat-sen University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Guangzhou, Zhuhai und Shenzhen. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Sun Yat-sen University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Guangzhou, Zhuhai et Shenzhen. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Sun Yat-sen University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Guangzhou, Zhuhai y Shenzhen. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Sun Yat-sen University spans several campuses (Guangzhou, Zhuhai and Shenzhen); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "中山大学设有多个校区（广州、珠海、深圳），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Университет Сунь Ятсена» несколько кампусов (Гуанчжоу, Чжухай и Шэньчжэнь); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Sun Yat-sen University verteilt sich auf mehrere Campi (Guangzhou, Zhuhai und Shenzhen); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Sun Yat-sen University est réparti sur plusieurs campus (Guangzhou, Zhuhai et Shenzhen) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Sun Yat-sen University se reparte en varios campus (Guangzhou, Zhuhai y Shenzhen); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Sun Yat-sen University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "中山大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Университет Сунь Ятсена» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Sun Yat-sen University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Sun Yat-sen University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Sun Yat-sen University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include medicine, business, natural sciences and humanities. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 0).",
      "zh": "重点学科包括医学、商科、理学、人文学科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：0 个）。",
      "ru": "Сильные направления: медицина, бизнес, естественные науки и гуманитарные науки. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 0).",
      "de": "Stärken: Medizin, Betriebswirtschaft, Naturwissenschaften und Geisteswissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 0).",
      "fr": "Points forts : médecine, gestion, sciences naturelles et lettres et sciences humaines. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 0).",
      "es": "Áreas fuertes: medicina, empresa, ciencias naturales y humanidades. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Sun Yat-sen University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "中山大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Университет Сунь Ятсена» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Sun Yat-sen University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Sun Yat-sen University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Sun Yat-sen University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Sun Yat-sen University in Guangzhou centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "广州的中山大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Университет Сунь Ятсена» (Гуанчжоу) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Sun Yat-sen University in Guangzhou umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Sun Yat-sen University (Guangzhou) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Sun Yat-sen University (Guangzhou) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "tongji-university",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 4,
    "sources": 23,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shanghai; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Tongji University.",
      "zh": "上海宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向同济大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шанхай); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Университет Тунцзи).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Schanghai; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Tongji University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shanghai ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Tongji University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shanghái; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Tongji University."
    },
    "dormSummary": {
      "en": "Tongji University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Siping Road and Jiading. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "同济大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：四平路、嘉定。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Университет Тунцзи» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Сыпинлу и Цзядин. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Tongji University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Siping Road und Jiading. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Tongji University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Siping Road et Jiading. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Tongji University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Siping Road y Jiading. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Tongji University spans several campuses (Siping Road and Jiading); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "同济大学设有多个校区（四平路、嘉定），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Университет Тунцзи» несколько кампусов (Сыпинлу и Цзядин); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Tongji University verteilt sich auf mehrere Campi (Siping Road und Jiading); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Tongji University est réparti sur plusieurs campus (Siping Road et Jiading) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Tongji University se reparte en varios campus (Siping Road y Jiading); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Tongji University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "同济大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Университет Тунцзи» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Tongji University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Tongji University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Tongji University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include civil engineering, architecture, design and engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 4).",
      "zh": "重点学科包括土木工程、建筑学、设计学、工科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：4 个）。",
      "ru": "Сильные направления: строительство, архитектура, дизайн и инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 4).",
      "de": "Stärken: Bauingenieurwesen, Architektur, Design und Ingenieurwesen. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 4).",
      "fr": "Points forts : génie civil, architecture, design et ingénierie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 4).",
      "es": "Áreas fuertes: ingeniería civil, arquitectura, diseño y ingeniería. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 4)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Tongji University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "同济大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Университет Тунцзи» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Tongji University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Tongji University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Tongji University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Tongji University in Shanghai centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "上海的同济大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Университет Тунцзи» (Шанхай) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Tongji University in Schanghai umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Tongji University (Shanghai) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Tongji University (Shanghái) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "southeast-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 18,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Nanjing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Southeast University.",
      "zh": "南京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向东南大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Нанкин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Юго-Восточный университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Nanjing; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Southeast University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Nankin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Southeast University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Nankín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Southeast University."
    },
    "dormSummary": {
      "en": "Southeast University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Sipailou, Jiulonghu and Dingjiaqiao. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "东南大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：四牌楼、九龙湖、丁家桥。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Юго-Восточный университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Сыпайлоу, Цзюлунху и Динцзяцяо. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Southeast University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Sipailou, Jiulonghu und Dingjiaqiao. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Southeast University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Sipailou, Jiulonghu et Dingjiaqiao. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Southeast University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Sipailou, Jiulonghu y Dingjiaqiao. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Southeast University spans several campuses (Sipailou, Jiulonghu and Dingjiaqiao); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "东南大学设有多个校区（四牌楼、九龙湖、丁家桥），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Юго-Восточный университет» несколько кампусов (Сыпайлоу, Цзюлунху и Динцзяцяо); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Southeast University verteilt sich auf mehrere Campi (Sipailou, Jiulonghu und Dingjiaqiao); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Southeast University est réparti sur plusieurs campus (Sipailou, Jiulonghu et Dingjiaqiao) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Southeast University se reparte en varios campus (Sipailou, Jiulonghu y Dingjiaqiao); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Southeast University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "东南大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Юго-Восточный университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Southeast University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Southeast University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Southeast University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include architecture, engineering, computing and medicine. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 2).",
      "zh": "重点学科包括建筑学、工科、计算机、医学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：2 个）。",
      "ru": "Сильные направления: архитектура, инженерия, информатика и медицина. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 2).",
      "de": "Stärken: Architektur, Ingenieurwesen, Informatik und Medizin. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 2).",
      "fr": "Points forts : architecture, ingénierie, informatique et médecine. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 2).",
      "es": "Áreas fuertes: arquitectura, ingeniería, informática y medicina. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Southeast University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "东南大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Юго-Восточный университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Southeast University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Southeast University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Southeast University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Southeast University in Nanjing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "南京的东南大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Юго-Восточный университет» (Нанкин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Southeast University in Nanjing umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Southeast University (Nankin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Southeast University (Nankín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "renmin-university-of-china",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 4,
    "sources": 19,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Beijing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Renmin University of China.",
      "zh": "北京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向中国人民大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Пекин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Китайский народный университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Peking; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Renmin University of China bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Pékin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Renmin University of China.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Pekín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Renmin University of China."
    },
    "dormSummary": {
      "en": "Renmin University of China typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Haidian and Tongzhou. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "中国人民大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：海淀中关村、通州。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Китайский народный университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Хайдянь и Тунчжоу. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Renmin University of China bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Haidian und Tongzhou. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Renmin University of China propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Haidian et Tongzhou. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Renmin University of China suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Haidian y Tongzhou. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Housing and daily costs in Beijing run above the national average; secure accommodation early and budget conservatively.",
      "zh": "北京的住房与日常开销高于全国平均水平，建议尽早落实住宿并保守规划预算。",
      "ru": "Жильё и повседневные расходы в городе Пекин выше среднего по стране; бронируйте жильё заранее и закладывайте запас в бюджет.",
      "de": "Wohnen und Alltag in Peking liegen über dem Landesdurchschnitt; Unterkunft früh sichern und vorsichtig budgetieren.",
      "fr": "Le logement et la vie quotidienne à Pékin dépassent la moyenne nationale ; réservez tôt et prévoyez une marge.",
      "es": "La vivienda y el día a día en Pekín superan la media nacional; asegura alojamiento pronto y presupuesta con margen."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Renmin University of China typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "中国人民大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Китайский народный университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Renmin University of China öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Renmin University of China ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Renmin University of China suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include economics, law, social sciences and humanities. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 2).",
      "zh": "重点学科包括经济学、法学、社会科学、人文学科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：2 个）。",
      "ru": "Сильные направления: экономика, право, социальные науки и гуманитарные науки. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 2).",
      "de": "Stärken: Wirtschaftswissenschaften, Rechtswissenschaft, Sozialwissenschaften und Geisteswissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 2).",
      "fr": "Points forts : économie, droit, sciences sociales et lettres et sciences humaines. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 2).",
      "es": "Áreas fuertes: economía, derecho, ciencias sociales y humanidades. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Renmin University of China check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "中国人民大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Китайский народный университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Renmin University of China kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Renmin University of China contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Renmin University of China evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Renmin University of China in Beijing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "北京的中国人民大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Китайский народный университет» (Пекин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Renmin University of China in Peking umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Renmin University of China (Pékin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Renmin University of China (Pekín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "university-of-electronic-science-and-technology-of-china",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 18,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Chengdu; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with University of Electronic Science and Technology of China.",
      "zh": "成都宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向电子科技大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Чэнду); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Университет электронной науки и техники Китая).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Chengdu; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei University of Electronic Science and Technology of China bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Chengdu ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de University of Electronic Science and Technology of China.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Chengdu; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con University of Electronic Science and Technology of China."
    },
    "dormSummary": {
      "en": "University of Electronic Science and Technology of China typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Qingshuihe and Shahe. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "电子科技大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：清水河、沙河。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Университет электронной науки и техники Китая» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Циншуйхэ и Шахэ. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "University of Electronic Science and Technology of China bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Qingshuihe und Shahe. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "University of Electronic Science and Technology of China propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Qingshuihe et Shahe. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "University of Electronic Science and Technology of China suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Qingshuihe y Shahe. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "University of Electronic Science and Technology of China spans several campuses (Qingshuihe and Shahe); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "电子科技大学设有多个校区（清水河、沙河），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Университет электронной науки и техники Китая» несколько кампусов (Циншуйхэ и Шахэ); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "University of Electronic Science and Technology of China verteilt sich auf mehrere Campi (Qingshuihe und Shahe); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "University of Electronic Science and Technology of China est réparti sur plusieurs campus (Qingshuihe et Shahe) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "University of Electronic Science and Technology of China se reparte en varios campus (Qingshuihe y Shahe); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at University of Electronic Science and Technology of China typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "电子科技大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Университет электронной науки и техники Китая» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der University of Electronic Science and Technology of China öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à University of Electronic Science and Technology of China ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en University of Electronic Science and Technology of China suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include electronics, communications, computing and engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 3 (English-taught: 3).",
      "zh": "重点学科包括电子信息、通信、计算机、工科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：3 个（英文授课：3 个）。",
      "ru": "Сильные направления: электроника, связь и телекоммуникации, информатика и инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 3 (на английском: 3).",
      "de": "Stärken: Elektronik, Kommunikationstechnik, Informatik und Ingenieurwesen. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 3 (englischsprachig: 3).",
      "fr": "Points forts : électronique, télécommunications, informatique et ingénierie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 3 (en anglais : 3).",
      "es": "Áreas fuertes: electrónica, telecomunicaciones, informática y ingeniería. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 3 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at University of Electronic Science and Technology of China check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "电子科技大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Университет электронной науки и техники Китая» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der University of Electronic Science and Technology of China kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à University of Electronic Science and Technology of China contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en University of Electronic Science and Technology of China evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at University of Electronic Science and Technology of China in Chengdu centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "成都的电子科技大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Университет электронной науки и техники Китая» (Чэнду) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der University of Electronic Science and Technology of China in Chengdu umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à University of Electronic Science and Technology of China (Chengdu) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en University of Electronic Science and Technology of China (Chengdu) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "southern-university-of-science-and-technology",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 5,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 16,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shenzhen; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Southern University of Science and Technology.",
      "zh": "深圳宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南方科技大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шэньчжэнь); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Южный университет науки и технологий).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Shenzhen; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Southern University of Science and Technology bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shenzhen ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Southern University of Science and Technology.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shenzhen; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Southern University of Science and Technology."
    },
    "dormSummary": {
      "en": "Southern University of Science and Technology typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Nanshan. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南方科技大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：南山校区。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Южный университет науки и технологий» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Наньшань. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Southern University of Science and Technology bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Nanshan. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Southern University of Science and Technology propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Nanshan. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Southern University of Science and Technology suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Nanshan. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Southern University of Science and Technology is a comparatively young research university; departments differ in English-teaching and international-intake practice, so confirm the specific program, teaching language and entry route with the admissions office.",
      "zh": "南方科技大学是办学时间相对较短的研究型大学，各院系的英语授课与国际生招收做法不一，请向招生办核实具体项目、授课语言与申请途径。",
      "ru": "Южный университет науки и технологий — сравнительно молодой исследовательский университет; практика англоязычного обучения и приёма иностранцев различается по кафедрам, поэтому уточняйте программу, язык и порядок поступления в приёмной комиссии.",
      "de": "Southern University of Science and Technology ist eine vergleichsweise junge Forschungsuniversität; englische Lehre und internationale Aufnahme variieren je Fachbereich – Programm, Lehrsprache und Bewerbungsweg beim Zulassungsbüro klären.",
      "fr": "Southern University of Science and Technology est une université de recherche relativement jeune ; l’enseignement en anglais et l’admission internationale varient selon les départements, confirmez programme, langue et voie d’accès auprès des admissions.",
      "es": "Southern University of Science and Technology es una universidad de investigación relativamente joven; la docencia en inglés y el acceso internacional varían por departamento, así que confirma programa, idioma y vía de ingreso con admisiones."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Southern University of Science and Technology typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南方科技大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Южный университет науки и технологий» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Southern University of Science and Technology öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Southern University of Science and Technology ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Southern University of Science and Technology suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include natural sciences, engineering, interdisciplinary research and computing. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 6 (English-taught: 2).",
      "zh": "重点学科包括理学、工科、交叉学科研究、计算机。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：6 个（英文授课：2 个）。",
      "ru": "Сильные направления: естественные науки, инженерия, междисциплинарные исследования и информатика. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 6 (на английском: 2).",
      "de": "Stärken: Naturwissenschaften, Ingenieurwesen, interdisziplinäre Forschung und Informatik. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 6 (englischsprachig: 2).",
      "fr": "Points forts : sciences naturelles, ingénierie, recherche interdisciplinaire et informatique. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 6 (en anglais : 2).",
      "es": "Áreas fuertes: ciencias naturales, ingeniería, investigación interdisciplinaria y informática. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 6 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Southern University of Science and Technology check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南方科技大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Южный университет науки и технологий» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Southern University of Science and Technology kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Southern University of Science and Technology contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Southern University of Science and Technology evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Southern University of Science and Technology in Shenzhen centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "深圳的南方科技大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Южный университет науки и технологий» (Шэньчжэнь) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Southern University of Science and Technology in Shenzhen umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Southern University of Science and Technology (Shenzhen) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Southern University of Science and Technology (Shenzhen) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "northeastern-university-china",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shenyang; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Northeastern University.",
      "zh": "沈阳宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向东北大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шэньян); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Северо-Восточный университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Shenyang; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Northeastern University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shenyang ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Northeastern University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shenyang; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Northeastern University."
    },
    "dormSummary": {
      "en": "Northeastern University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Nanhu and Hunnan. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "东北大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：南湖、浑南。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Северо-Восточный университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Наньху и Хуньнань. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Northeastern University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Nanhu und Hunnan. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Northeastern University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Nanhu et Hunnan. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Northeastern University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Nanhu y Hunnan. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Winters in Shenyang are long and very cold; plan for winter clothing and dry indoor air, and ask Northeastern University what its heating season covers.",
      "zh": "沈阳冬季漫长而严寒，请备好冬装并留意室内干燥，入学前向东北大学询问供暖时段与宿舍供暖安排。",
      "ru": "Зимы в городе Шэньян долгие и очень холодные: нужна тёплая одежда, а про отопление в общежитии спросите в вузе «Северо-Восточный университет».",
      "de": "Die Winter in Shenyang sind lang und sehr kalt; warme Kleidung einplanen und bei Northeastern University nach der Heizperiode fragen.",
      "fr": "Les hivers à Shenyang sont longs et très froids ; prévoyez des vêtements chauds et renseignez-vous auprès de Northeastern University sur la période de chauffage.",
      "es": "Los inviernos en Shenyang son largos y muy fríos; prepara ropa de abrigo y pregunta a Northeastern University por el periodo de calefacción."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Northeastern University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "东北大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Северо-Восточный университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Northeastern University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Northeastern University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Northeastern University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include engineering, computing, materials science and management. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 3 (English-taught: 1).",
      "zh": "重点学科包括工科、计算机、材料科学、管理学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：3 个（英文授课：1 个）。",
      "ru": "Сильные направления: инженерия, информатика, материаловедение и менеджмент. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 3 (на английском: 1).",
      "de": "Stärken: Ingenieurwesen, Informatik, Materialwissenschaft und Management. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 3 (englischsprachig: 1).",
      "fr": "Points forts : ingénierie, informatique, science des matériaux et management. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 3 (en anglais : 1).",
      "es": "Áreas fuertes: ingeniería, informática, ciencia de materiales y gestión. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 3 (en inglés: 1)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Northeastern University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "东北大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Северо-Восточный университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Northeastern University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Northeastern University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Northeastern University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Northeastern University in Shenyang centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "沈阳的东北大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Северо-Восточный университет» (Шэньян) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Northeastern University in Shenyang umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Northeastern University (Shenyang) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Northeastern University (Shenyang) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "ocean-university-of-china",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Qingdao; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Ocean University of China.",
      "zh": "青岛宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向中国海洋大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Циндао); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Океанический университет Китая).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Qingdao; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Ocean University of China bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Qingdao ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Ocean University of China.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Qingdao; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Ocean University of China."
    },
    "dormSummary": {
      "en": "Ocean University of China typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Laoshan, Yushan and West Coast. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "中国海洋大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：崂山、鱼山、西海岸。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Океанический университет Китая» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Лаошань, Юйшань и Западное побережье. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Ocean University of China bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Laoshan, Yushan und West Coast. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Ocean University of China propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Laoshan, Yushan et West Coast. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Ocean University of China suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Laoshan, Yushan y Costa Oeste. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Ocean University of China spans several campuses (Laoshan, Yushan and West Coast); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "中国海洋大学设有多个校区（崂山、鱼山、西海岸），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Океанический университет Китая» несколько кампусов (Лаошань, Юйшань и Западное побережье); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Ocean University of China verteilt sich auf mehrere Campi (Laoshan, Yushan und West Coast); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Ocean University of China est réparti sur plusieurs campus (Laoshan, Yushan et West Coast) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Ocean University of China se reparte en varios campus (Laoshan, Yushan y Costa Oeste); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Ocean University of China typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "中国海洋大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Океанический университет Китая» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Ocean University of China öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Ocean University of China ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Ocean University of China suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include marine science, food science, environmental science and engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 1).",
      "zh": "重点学科包括海洋科学、食品科学、环境科学、工科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：1 个）。",
      "ru": "Сильные направления: морские науки, пищевые науки, науки об окружающей среде и инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 1).",
      "de": "Stärken: Meereswissenschaften, Lebensmittelwissenschaft, Umweltwissenschaften und Ingenieurwesen. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 1).",
      "fr": "Points forts : sciences marines, sciences alimentaires, sciences de l’environnement et ingénierie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 1).",
      "es": "Áreas fuertes: ciencias marinas, ciencia de los alimentos, ciencias ambientales y ingeniería. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 1)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Ocean University of China check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "中国海洋大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Океанический университет Китая» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Ocean University of China kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Ocean University of China contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Ocean University of China evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Ocean University of China in Qingdao centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "青岛的中国海洋大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Океанический университет Китая» (Циндао) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Ocean University of China in Qingdao umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Ocean University of China (Qingdao) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Ocean University of China (Qingdao) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "nanjing-normal-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 16,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Nanjing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Nanjing Normal University.",
      "zh": "南京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南京师范大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Нанкин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Нанкинский педагогический университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Nanjing; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Nanjing Normal University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Nankin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Nanjing Normal University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Nankín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Nanjing Normal University."
    },
    "dormSummary": {
      "en": "Nanjing Normal University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Suiyuan and Xianlin. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南京师范大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：随园、仙林。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Нанкинский педагогический университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Суйюань и Сяньлинь. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Nanjing Normal University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Suiyuan und Xianlin. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Nanjing Normal University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Suiyuan et Xianlin. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Nanjing Normal University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Suiyuan y Xianlin. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Nanjing Normal University spans several campuses (Suiyuan and Xianlin); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "南京师范大学设有多个校区（随园、仙林），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Нанкинский педагогический университет» несколько кампусов (Суйюань и Сяньлинь); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Nanjing Normal University verteilt sich auf mehrere Campi (Suiyuan und Xianlin); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Nanjing Normal University est réparti sur plusieurs campus (Suiyuan et Xianlin) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Nanjing Normal University se reparte en varios campus (Suiyuan y Xianlin); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Nanjing Normal University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南京师范大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Нанкинский педагогический университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Nanjing Normal University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Nanjing Normal University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Nanjing Normal University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include education, Chinese studies, humanities and natural sciences. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 3 (English-taught: 3).",
      "zh": "重点学科包括教育学、中国语言文学、人文学科、理学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：3 个（英文授课：3 个）。",
      "ru": "Сильные направления: педагогика, китаеведение, гуманитарные науки и естественные науки. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 3 (на английском: 3).",
      "de": "Stärken: Erziehungswissenschaft, Sinologie, Geisteswissenschaften und Naturwissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 3 (englischsprachig: 3).",
      "fr": "Points forts : sciences de l’éducation, études chinoises, lettres et sciences humaines et sciences naturelles. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 3 (en anglais : 3).",
      "es": "Áreas fuertes: educación, estudios chinos, humanidades y ciencias naturales. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 3 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Nanjing Normal University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南京师范大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Нанкинский педагогический университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Nanjing Normal University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Nanjing Normal University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Nanjing Normal University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Nanjing Normal University in Nanjing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "南京的南京师范大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Нанкинский педагогический университет» (Нанкин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Nanjing Normal University in Nanjing umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Nanjing Normal University (Nankin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Nanjing Normal University (Nankín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "zhengzhou-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 16,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Zhengzhou; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Zhengzhou University.",
      "zh": "郑州宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向郑州大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Чжэнчжоу); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Чжэнчжоуский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Zhengzhou; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Zhengzhou University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Zhengzhou ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Zhengzhou University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Zhengzhou; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Zhengzhou University."
    },
    "dormSummary": {
      "en": "Zhengzhou University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Main Campus and South Campus. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "郑州大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：主校区、南校区。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Чжэнчжоуский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Главный кампус и Южный кампус. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Zhengzhou University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Hauptcampus und Südcampus. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Zhengzhou University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Campus principal et Campus sud. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Zhengzhou University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Campus principal y Campus sur. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Zhengzhou University spans several campuses (Main Campus and South Campus); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "郑州大学设有多个校区（主校区、南校区），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Чжэнчжоуский университет» несколько кампусов (Главный кампус и Южный кампус); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Zhengzhou University verteilt sich auf mehrere Campi (Hauptcampus und Südcampus); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Zhengzhou University est réparti sur plusieurs campus (Campus principal et Campus sud) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Zhengzhou University se reparte en varios campus (Campus principal y Campus sur); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Zhengzhou University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "郑州大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Чжэнчжоуский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Zhengzhou University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Zhengzhou University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Zhengzhou University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include broad multi-disciplinary coverage, medicine, materials science and engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 4).",
      "zh": "重点学科包括学科门类较为齐全、医学、材料科学、工科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：4 个）。",
      "ru": "Сильные направления: широкий набор дисциплин, медицина, материаловедение и инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 4).",
      "de": "Stärken: ein breites Fächerspektrum, Medizin, Materialwissenschaft und Ingenieurwesen. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 4).",
      "fr": "Points forts : un large éventail de disciplines, médecine, science des matériaux et ingénierie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 4).",
      "es": "Áreas fuertes: una amplia oferta de disciplinas, medicina, ciencia de materiales y ingeniería. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 4)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Zhengzhou University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "郑州大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Чжэнчжоуский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Zhengzhou University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Zhengzhou University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Zhengzhou University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Zhengzhou University in Zhengzhou centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "郑州的郑州大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Чжэнчжоуский университет» (Чжэнчжоу) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Zhengzhou University in Zhengzhou umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Zhengzhou University (Zhengzhou) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Zhengzhou University (Zhengzhou) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "nanjing-university-of-posts-and-telecommunications",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 15,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Nanjing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Nanjing University of Posts and Telecommunications.",
      "zh": "南京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南京邮电大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Нанкин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Нанкинский университет почты и телекоммуникаций).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Nanjing; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Nanjing University of Posts and Telecommunications bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Nankin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Nanjing University of Posts and Telecommunications.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Nankín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Nanjing University of Posts and Telecommunications."
    },
    "dormSummary": {
      "en": "Nanjing University of Posts and Telecommunications typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Xianlin and Sanpailou. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南京邮电大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：仙林、三牌楼。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Нанкинский университет почты и телекоммуникаций» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Сяньлинь и Саньпайлоу. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Nanjing University of Posts and Telecommunications bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Xianlin und Sanpailou. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Nanjing University of Posts and Telecommunications propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Xianlin et Sanpailou. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Nanjing University of Posts and Telecommunications suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Xianlin y Sanpailou. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Nanjing University of Posts and Telecommunications spans several campuses (Xianlin and Sanpailou); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "南京邮电大学设有多个校区（仙林、三牌楼），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Нанкинский университет почты и телекоммуникаций» несколько кампусов (Сяньлинь и Саньпайлоу); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Nanjing University of Posts and Telecommunications verteilt sich auf mehrere Campi (Xianlin und Sanpailou); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Nanjing University of Posts and Telecommunications est réparti sur plusieurs campus (Xianlin et Sanpailou) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Nanjing University of Posts and Telecommunications se reparte en varios campus (Xianlin y Sanpailou); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Nanjing University of Posts and Telecommunications typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南京邮电大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Нанкинский университет почты и телекоммуникаций» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Nanjing University of Posts and Telecommunications öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Nanjing University of Posts and Telecommunications ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Nanjing University of Posts and Telecommunications suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include communications, electronics, computing and management. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 4).",
      "zh": "重点学科包括通信、电子信息、计算机、管理学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：4 个）。",
      "ru": "Сильные направления: связь и телекоммуникации, электроника, информатика и менеджмент. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 4).",
      "de": "Stärken: Kommunikationstechnik, Elektronik, Informatik und Management. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 4).",
      "fr": "Points forts : télécommunications, électronique, informatique et management. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 4).",
      "es": "Áreas fuertes: telecomunicaciones, electrónica, informática y gestión. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 4)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Nanjing University of Posts and Telecommunications check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南京邮电大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Нанкинский университет почты и телекоммуникаций» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Nanjing University of Posts and Telecommunications kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Nanjing University of Posts and Telecommunications contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Nanjing University of Posts and Telecommunications evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Nanjing University of Posts and Telecommunications in Nanjing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "南京的南京邮电大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Нанкинский университет почты и телекоммуникаций» (Нанкин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Nanjing University of Posts and Telecommunications in Nanjing umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Nanjing University of Posts and Telecommunications (Nankin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Nanjing University of Posts and Telecommunications (Nankín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "university-of-international-business-and-economics",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 4,
    "sources": 20,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Beijing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with University of International Business and Economics.",
      "zh": "北京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向对外经济贸易大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Пекин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Университет международного бизнеса и экономики).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Peking; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei University of International Business and Economics bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Pékin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de University of International Business and Economics.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Pekín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con University of International Business and Economics."
    },
    "dormSummary": {
      "en": "University of International Business and Economics typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Chaoyang. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "对外经济贸易大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：朝阳惠新东街。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Университет международного бизнеса и экономики» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Чаоян. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "University of International Business and Economics bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Chaoyang. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "University of International Business and Economics propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Chaoyang. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "University of International Business and Economics suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Chaoyang. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Housing and daily costs in Beijing run above the national average; secure accommodation early and budget conservatively.",
      "zh": "北京的住房与日常开销高于全国平均水平，建议尽早落实住宿并保守规划预算。",
      "ru": "Жильё и повседневные расходы в городе Пекин выше среднего по стране; бронируйте жильё заранее и закладывайте запас в бюджет.",
      "de": "Wohnen und Alltag in Peking liegen über dem Landesdurchschnitt; Unterkunft früh sichern und vorsichtig budgetieren.",
      "fr": "Le logement et la vie quotidienne à Pékin dépassent la moyenne nationale ; réservez tôt et prévoyez une marge.",
      "es": "La vivienda y el día a día en Pekín superan la media nacional; asegura alojamiento pronto y presupuesta con margen."
    },
    "dormWindow": {
      "en": "On-campus room reservation at University of International Business and Economics typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "对外经济贸易大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Университет международного бизнеса и экономики» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der University of International Business and Economics öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à University of International Business and Economics ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en University of International Business and Economics suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include business, economics, international trade and law. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 3).",
      "zh": "重点学科包括商科、经济学、国际贸易、法学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：3 个）。",
      "ru": "Сильные направления: бизнес, экономика, международная торговля и право. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 3).",
      "de": "Stärken: Betriebswirtschaft, Wirtschaftswissenschaften, internationaler Handel und Rechtswissenschaft. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 3).",
      "fr": "Points forts : gestion, économie, commerce international et droit. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 3).",
      "es": "Áreas fuertes: empresa, economía, comercio internacional y derecho. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at University of International Business and Economics check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "对外经济贸易大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Университет международного бизнеса и экономики» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der University of International Business and Economics kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à University of International Business and Economics contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en University of International Business and Economics evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at University of International Business and Economics in Beijing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "北京的对外经济贸易大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Университет международного бизнеса и экономики» (Пекин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der University of International Business and Economics in Peking umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à University of International Business and Economics (Pékin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en University of International Business and Economics (Pekín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "shanghai-international-studies-university",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 4,
    "sources": 19,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shanghai; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Shanghai International Studies University.",
      "zh": "上海宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向上海外国语大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шанхай); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Шанхайский университет иностранных языков).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Schanghai; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Shanghai International Studies University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shanghai ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Shanghai International Studies University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shanghái; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Shanghai International Studies University."
    },
    "dormSummary": {
      "en": "Shanghai International Studies University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Hongkou and Songjiang. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "上海外国语大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：虹口、松江。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Шанхайский университет иностранных языков» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Хункоу и Сунцзян. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Shanghai International Studies University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Hongkou und Songjiang. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Shanghai International Studies University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Hongkou et Songjiang. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Shanghai International Studies University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Hongkou y Songjiang. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Shanghai International Studies University spans several campuses (Hongkou and Songjiang); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "上海外国语大学设有多个校区（虹口、松江），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Шанхайский университет иностранных языков» несколько кампусов (Хункоу и Сунцзян); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Shanghai International Studies University verteilt sich auf mehrere Campi (Hongkou und Songjiang); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Shanghai International Studies University est réparti sur plusieurs campus (Hongkou et Songjiang) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Shanghai International Studies University se reparte en varios campus (Hongkou y Songjiang); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Shanghai International Studies University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "上海外国语大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Шанхайский университет иностранных языков» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Shanghai International Studies University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Shanghai International Studies University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Shanghai International Studies University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include languages, translation, global affairs and Chinese studies. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 1).",
      "zh": "重点学科包括外国语言文学、翻译、国际关系、中国语言文学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：1 个）。",
      "ru": "Сильные направления: иностранные языки, перевод, международные отношения и китаеведение. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 1).",
      "de": "Stärken: Sprachen, Übersetzung, internationale Beziehungen und Sinologie. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 1).",
      "fr": "Points forts : langues, traduction, relations internationales et études chinoises. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 1).",
      "es": "Áreas fuertes: lenguas, traducción, relaciones internacionales y estudios chinos. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 1)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Shanghai International Studies University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "上海外国语大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Шанхайский университет иностранных языков» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Shanghai International Studies University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Shanghai International Studies University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Shanghai International Studies University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Shanghai International Studies University in Shanghai centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "上海的上海外国语大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Шанхайский университет иностранных языков» (Шанхай) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Shanghai International Studies University in Schanghai umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Shanghai International Studies University (Shanghai) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Shanghai International Studies University (Shanghái) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "university-of-chinese-academy-of-sciences",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 17,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Beijing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with University of Chinese Academy of Sciences.",
      "zh": "北京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向中国科学院大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Пекин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Университет Китайской академии наук).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Peking; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei University of Chinese Academy of Sciences bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Pékin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de University of Chinese Academy of Sciences.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Pekín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con University of Chinese Academy of Sciences."
    },
    "dormSummary": {
      "en": "University of Chinese Academy of Sciences typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Yanqi Lake and Yuquanlu. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "中国科学院大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：雁栖湖、玉泉路。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Университет Китайской академии наук» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Яньциху и Юйцюаньлу. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "University of Chinese Academy of Sciences bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Yanqi Lake und Yuquanlu. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "University of Chinese Academy of Sciences propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Yanqi Lake et Yuquanlu. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "University of Chinese Academy of Sciences suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Yanqi Lake y Yuquanlu. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "University of Chinese Academy of Sciences is graduate-focused and works with Chinese Academy of Sciences institutes spread across Beijing, some far from the city centre; confirm where your course and supervisor are based before choosing housing.",
      "zh": "中国科学院大学以研究生培养为主，与分布在北京各处的中国科学院研究所合作，部分距市中心较远；选宿舍或租房前请确认课程与导师所在地点。",
      "ru": "Университет Китайской академии наук ориентирован на аспирантуру и магистратуру и работает с институтами Академии наук Китая, разбросанными по Пекину (часть далеко от центра); до выбора жилья уточните, где ваш курс и научрук.",
      "de": "University of Chinese Academy of Sciences konzentriert sich auf Graduiertenstudien und kooperiert mit über Peking verteilten Instituten der Chinesischen Akademie der Wissenschaften, teils weit vom Zentrum; klären Sie Kurs- und Betreuerstandort vor der Wohnungssuche.",
      "fr": "University of Chinese Academy of Sciences est centrée sur les cycles supérieurs et travaille avec des instituts de l’Académie chinoise des sciences répartis dans Pékin, certains loin du centre ; vérifiez le lieu du cours et du directeur avant de choisir un logement.",
      "es": "University of Chinese Academy of Sciences se centra en posgrado y colabora con institutos de la Academia China de Ciencias repartidos por Pekín, algunos lejos del centro; confirma dónde están tu curso y tu tutor antes de elegir alojamiento."
    },
    "dormWindow": {
      "en": "On-campus room reservation at University of Chinese Academy of Sciences typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "中国科学院大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Университет Китайской академии наук» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der University of Chinese Academy of Sciences öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à University of Chinese Academy of Sciences ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en University of Chinese Academy of Sciences suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include natural sciences, computing, engineering and materials science. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 3).",
      "zh": "重点学科包括理学、计算机、工科、材料科学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：3 个）。",
      "ru": "Сильные направления: естественные науки, информатика, инженерия и материаловедение. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 3).",
      "de": "Stärken: Naturwissenschaften, Informatik, Ingenieurwesen und Materialwissenschaft. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 3).",
      "fr": "Points forts : sciences naturelles, informatique, ingénierie et science des matériaux. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 3).",
      "es": "Áreas fuertes: ciencias naturales, informática, ingeniería y ciencia de materiales. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at University of Chinese Academy of Sciences check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "中国科学院大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Университет Китайской академии наук» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der University of Chinese Academy of Sciences kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à University of Chinese Academy of Sciences contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en University of Chinese Academy of Sciences evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at University of Chinese Academy of Sciences in Beijing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "北京的中国科学院大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Университет Китайской академии наук» (Пекин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der University of Chinese Academy of Sciences in Peking umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à University of Chinese Academy of Sciences (Pékin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en University of Chinese Academy of Sciences (Pekín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "university-of-nottingham-ningbo-china",
    "livingMin": 2800,
    "livingMax": 4800,
    "dormRating": 5,
    "offCampusRisk": true,
    "englishScore": 5,
    "sources": 20,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Ningbo; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with University of Nottingham Ningbo China.",
      "zh": "宁波宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向宁波诺丁汉大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Нинбо); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Нинбоский университет Ноттингема в Китае).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Ningbo; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei University of Nottingham Ningbo China bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Ningbo ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de University of Nottingham Ningbo China.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Ningbo; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con University of Nottingham Ningbo China."
    },
    "dormSummary": {
      "en": "University of Nottingham Ningbo China typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Yinzhou. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "宁波诺丁汉大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：鄞州高教园区。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Нинбоский университет Ноттингема в Китае» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Иньчжоу. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "University of Nottingham Ningbo China bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Yinzhou. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "University of Nottingham Ningbo China propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Yinzhou. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "University of Nottingham Ningbo China suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Yinzhou. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "University of Nottingham Ningbo China is a Sino-foreign joint university taught largely in English; its tuition, scholarships and degree rules differ from public Chinese universities, so use its own admissions pages rather than public-university rules.",
      "zh": "宁波诺丁汉大学是中外合作大学，以英语授课为主，学费、奖学金与学位规则不同于公办高校，请以其自身招生页面为准。",
      "ru": "Нинбоский университет Ноттингема в Китае — китайско-иностранный вуз с преимущественно английским обучением; оплата, стипендии и правила дипломов отличаются от государственных вузов, ориентируйтесь на его собственные страницы приёма.",
      "de": "University of Nottingham Ningbo China ist eine chinesisch-ausländische Hochschule mit überwiegend englischer Lehre; Gebühren, Stipendien und Abschlussregeln weichen von staatlichen Universitäten ab – maßgeblich sind die eigenen Zulassungsseiten.",
      "fr": "University of Nottingham Ningbo China est une université sino-étrangère enseignant surtout en anglais ; frais, bourses et règles de diplôme diffèrent des universités publiques, fiez-vous à ses propres pages d’admission.",
      "es": "University of Nottingham Ningbo China es una universidad sino-extranjera con docencia mayoritariamente en inglés; matrícula, becas y reglas de titulación difieren de las públicas, guíate por sus propias páginas de admisión."
    },
    "dormWindow": {
      "en": "On-campus room reservation at University of Nottingham Ningbo China typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "宁波诺丁汉大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Нинбоский университет Ноттингема в Китае» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der University of Nottingham Ningbo China öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à University of Nottingham Ningbo China ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en University of Nottingham Ningbo China suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Strong focus areas include business, engineering, computing and social sciences. Admissions follow English-medium international review (transcripts, personal statement, language proof, and research proposal for PhD tracks). Programs in our catalogue: 2 (English-taught: 2).",
      "zh": "重点优势方向包括商科、工科、计算机、社会科学。招生主要采用英文国际评审流程（成绩单、个人陈述、语言证明，博士项目另需研究计划）。本站目录收录项目：2 个（英文授课：2 个）。",
      "ru": "Ключевые направления: бизнес, инженерия, информатика и социальные науки. Приём ведётся по международным стандартам (оценки, мотивационное письмо, языковой сертификат, для PhD — план исследования). В нашем каталоге программ: 2 (на английском: 2).",
      "de": "Schwerpunkte: Betriebswirtschaft, Ingenieurwesen, Informatik und Sozialwissenschaften. Die Auswahl folgt internationalen englischsprachigen Verfahren (Notenspiegel, Motivationsschreiben, Sprachnachweis, bei Promotion Exposé). Programme in unserem Katalog: 2 (englischsprachig: 2).",
      "fr": "Pôles forts : gestion, ingénierie, informatique et sciences sociales. L’admission suit une évaluation internationale en anglais (relevés, lettre de motivation, preuve linguistique et projet de recherche en doctorat). Programmes dans notre catalogue : 2 (en anglais : 2).",
      "es": "Áreas destacadas: empresa, ingeniería, informática y ciencias sociales. La admisión sigue evaluación internacional en inglés (expediente, carta de motivación, acreditación lingüística y propuesta doctoral). Programas en nuestro catálogo: 2 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Sino-foreign tuition and merit awards at University of Nottingham Ningbo China are governed by the university’s own scholarship policy rather than standard public-university CSC tracks; verify renewal GPA thresholds and duration limits before enrolling.",
      "zh": "中外合作办学高校宁波诺丁汉大学的学费与奖学金适用校方自身政策，而非常规公办高校 CSC 通道；入学前务必核实续奖绩点门槛与资助年限。",
      "ru": "Плата за обучение и гранты в совместном вузе «Нинбоский университет Ноттингема в Китае» регулируются собственными правилами университета, а не типовыми программами CSC; заранее проверьте порог GPA и срок действия стипендии.",
      "de": "Gebühren und Stipendien an der chinesisch-ausländischen University of Nottingham Ningbo China richten sich nach den eigenen Hochschulregeln statt nach regulären CSC-Programmen; prüfen Sie vorab GPA-Schwellen und Förderdauer.",
      "fr": "Les frais et bourses de University of Nottingham Ningbo China suivent le règlement propre de cet établissement sino-étranger plutôt que les schémas CSC publics ; vérifiez le seuil de moyenne et la durée de renouvellement avant l’inscription.",
      "es": "La matrícula y becas en la universidad sino-extranjera University of Nottingham Ningbo China se rigen por su propia normativa y no por las vías públicas habituales de CSC; verifica los umbrales de nota y duración antes de matricularte."
    },
    "adminBottlenecks": {
      "en": "Orientation week at University of Nottingham Ningbo China in Ningbo centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "宁波的宁波诺丁汉大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Нинбоский университет Ноттингема в Китае» (Нинбо) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der University of Nottingham Ningbo China in Ningbo umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à University of Nottingham Ningbo China (Ningbo) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en University of Nottingham Ningbo China (Ningbo) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "shanghaitech-university",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 5,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shanghai; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with ShanghaiTech University.",
      "zh": "上海宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向上海科技大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шанхай); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (ШанхайТех).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Schanghai; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei ShanghaiTech University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shanghai ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de ShanghaiTech University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shanghái; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con ShanghaiTech University."
    },
    "dormSummary": {
      "en": "ShanghaiTech University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Zhangjiang. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "上海科技大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：张江科学城。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «ШанхайТех» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Чжанцзян. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "ShanghaiTech University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Zhangjiang. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "ShanghaiTech University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Zhangjiang. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "ShanghaiTech University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Zhangjiang. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "ShanghaiTech University is a comparatively young research university; departments differ in English-teaching and international-intake practice, so confirm the specific program, teaching language and entry route with the admissions office.",
      "zh": "上海科技大学是办学时间相对较短的研究型大学，各院系的英语授课与国际生招收做法不一，请向招生办核实具体项目、授课语言与申请途径。",
      "ru": "ШанхайТех — сравнительно молодой исследовательский университет; практика англоязычного обучения и приёма иностранцев различается по кафедрам, поэтому уточняйте программу, язык и порядок поступления в приёмной комиссии.",
      "de": "ShanghaiTech University ist eine vergleichsweise junge Forschungsuniversität; englische Lehre und internationale Aufnahme variieren je Fachbereich – Programm, Lehrsprache und Bewerbungsweg beim Zulassungsbüro klären.",
      "fr": "ShanghaiTech University est une université de recherche relativement jeune ; l’enseignement en anglais et l’admission internationale varient selon les départements, confirmez programme, langue et voie d’accès auprès des admissions.",
      "es": "ShanghaiTech University es una universidad de investigación relativamente joven; la docencia en inglés y el acceso internacional varían por departamento, así que confirma programa, idioma y vía de ingreso con admisiones."
    },
    "dormWindow": {
      "en": "On-campus room reservation at ShanghaiTech University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "上海科技大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «ШанхайТех» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der ShanghaiTech University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à ShanghaiTech University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en ShanghaiTech University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include natural sciences, computing, materials science and life sciences. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. No programs are listed in our catalogue yet; rely on the official admissions site.",
      "zh": "重点学科包括理学、计算机、材料科学、生命科学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录暂未收录该校项目，请以学校官方招生网站为准。",
      "ru": "Сильные направления: естественные науки, информатика, материаловедение и науки о жизни. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге пока нет программ этого вуза; ориентируйтесь на официальный сайт приёма.",
      "de": "Stärken: Naturwissenschaften, Informatik, Materialwissenschaft und Biowissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. In unserem Katalog sind noch keine Programme gelistet; maßgeblich ist die offizielle Zulassungsseite.",
      "fr": "Points forts : sciences naturelles, informatique, science des matériaux et sciences de la vie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Aucun programme n’est encore listé dans notre catalogue ; fiez-vous au site officiel d’admission.",
      "es": "Áreas fuertes: ciencias naturales, informática, ciencia de materiales y ciencias de la vida. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Aún no hay programas en nuestro catálogo; guíate por el sitio oficial de admisiones."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at ShanghaiTech University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "上海科技大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «ШанхайТех» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der ShanghaiTech University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à ShanghaiTech University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en ShanghaiTech University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at ShanghaiTech University in Shanghai centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "上海的上海科技大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «ШанхайТех» (Шанхай) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der ShanghaiTech University in Schanghai umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à ShanghaiTech University (Shanghai) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en ShanghaiTech University (Shanghái) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "nanchang-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Nanchang; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Nanchang University.",
      "zh": "南昌宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南昌大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Наньчан); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Наньчанский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Nanchang; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Nanchang University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Nanchang ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Nanchang University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Nanchang; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Nanchang University."
    },
    "dormSummary": {
      "en": "Nanchang University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Qianhu and Donghu. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南昌大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：前湖、东湖。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Наньчанский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Цяньху и Дунху. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Nanchang University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Qianhu und Donghu. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Nanchang University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Qianhu et Donghu. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Nanchang University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Qianhu y Donghu. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Nanchang University spans several campuses (Qianhu and Donghu); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "南昌大学设有多个校区（前湖、东湖），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Наньчанский университет» несколько кампусов (Цяньху и Дунху); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Nanchang University verteilt sich auf mehrere Campi (Qianhu und Donghu); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Nanchang University est réparti sur plusieurs campus (Qianhu et Donghu) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Nanchang University se reparte en varios campus (Qianhu y Donghu); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Nanchang University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南昌大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Наньчанский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Nanchang University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Nanchang University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Nanchang University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include food science, materials science, medicine and broad multi-disciplinary coverage. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 1).",
      "zh": "重点学科包括食品科学、材料科学、医学、学科门类较为齐全。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：1 个）。",
      "ru": "Сильные направления: пищевые науки, материаловедение, медицина и широкий набор дисциплин. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 1).",
      "de": "Stärken: Lebensmittelwissenschaft, Materialwissenschaft, Medizin und ein breites Fächerspektrum. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 1).",
      "fr": "Points forts : sciences alimentaires, science des matériaux, médecine et un large éventail de disciplines. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 1).",
      "es": "Áreas fuertes: ciencia de los alimentos, ciencia de materiales, medicina y una amplia oferta de disciplinas. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 1)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Nanchang University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南昌大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Наньчанский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Nanchang University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Nanchang University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Nanchang University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Nanchang University in Nanchang centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "南昌的南昌大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Наньчанский университет» (Наньчан) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Nanchang University in Nanchang umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Nanchang University (Nanchang) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Nanchang University (Nanchang) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "northwest-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Xi’an; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Northwest University.",
      "zh": "西安宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向西北大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Сиань); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Северо-Западный университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Xi’an; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Northwest University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Xi’an ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Northwest University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Xi’an; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Northwest University."
    },
    "dormSummary": {
      "en": "Northwest University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Chang’an and Taibai. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "西北大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：长安、太白。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Северо-Западный университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Чанъань и Тайбай. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Northwest University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Chang’an und Taibai. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Northwest University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Chang’an et Taibai. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Northwest University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Chang’an y Taibai. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Northwest University spans several campuses (Chang’an and Taibai); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "西北大学设有多个校区（长安、太白），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Северо-Западный университет» несколько кампусов (Чанъань и Тайбай); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Northwest University verteilt sich auf mehrere Campi (Chang’an und Taibai); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Northwest University est réparti sur plusieurs campus (Chang’an et Taibai) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Northwest University se reparte en varios campus (Chang’an y Taibai); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Northwest University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "西北大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Северо-Западный университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Northwest University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Northwest University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Northwest University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include geology, humanities, natural sciences and economics. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 2).",
      "zh": "重点学科包括地质学、人文学科、理学、经济学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：2 个）。",
      "ru": "Сильные направления: геология, гуманитарные науки, естественные науки и экономика. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 2).",
      "de": "Stärken: Geologie, Geisteswissenschaften, Naturwissenschaften und Wirtschaftswissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 2).",
      "fr": "Points forts : géologie, lettres et sciences humaines, sciences naturelles et économie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 2).",
      "es": "Áreas fuertes: geología, humanidades, ciencias naturales y economía. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Northwest University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "西北大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Северо-Западный университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Northwest University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Northwest University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Northwest University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Northwest University in Xi’an centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "西安的西北大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Северо-Западный университет» (Сиань) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Northwest University in Xi’an umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Northwest University (Xi’an) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Northwest University (Xi’an) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "minzu-university-of-china",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Beijing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Minzu University of China.",
      "zh": "北京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向中央民族大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Пекин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Центральный университет национальностей).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Peking; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Minzu University of China bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Pékin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Minzu University of China.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Pekín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Minzu University of China."
    },
    "dormSummary": {
      "en": "Minzu University of China typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Haidian and Fengtai. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "中央民族大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：海淀、丰台。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Центральный университет национальностей» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Хайдянь и Фэнтай. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Minzu University of China bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Haidian und Fengtai. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Minzu University of China propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Haidian et Fengtai. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Minzu University of China suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Haidian y Fengtai. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Housing and daily costs in Beijing run above the national average; secure accommodation early and budget conservatively.",
      "zh": "北京的住房与日常开销高于全国平均水平，建议尽早落实住宿并保守规划预算。",
      "ru": "Жильё и повседневные расходы в городе Пекин выше среднего по стране; бронируйте жильё заранее и закладывайте запас в бюджет.",
      "de": "Wohnen und Alltag in Peking liegen über dem Landesdurchschnitt; Unterkunft früh sichern und vorsichtig budgetieren.",
      "fr": "Le logement et la vie quotidienne à Pékin dépassent la moyenne nationale ; réservez tôt et prévoyez une marge.",
      "es": "La vivienda y el día a día en Pekín superan la media nacional; asegura alojamiento pronto y presupuesta con margen."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Minzu University of China typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "中央民族大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Центральный университет национальностей» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Minzu University of China öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Minzu University of China ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Minzu University of China suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include ethnology, humanities, languages and social sciences. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 0).",
      "zh": "重点学科包括民族学、人文学科、外国语言文学、社会科学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：0 个）。",
      "ru": "Сильные направления: этнология, гуманитарные науки, иностранные языки и социальные науки. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 0).",
      "de": "Stärken: Ethnologie, Geisteswissenschaften, Sprachen und Sozialwissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 0).",
      "fr": "Points forts : ethnologie, lettres et sciences humaines, langues et sciences sociales. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 0).",
      "es": "Áreas fuertes: etnología, humanidades, lenguas y ciencias sociales. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Minzu University of China check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "中央民族大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Центральный университет национальностей» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Minzu University of China kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Minzu University of China contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Minzu University of China evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Minzu University of China in Beijing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "北京的中央民族大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Центральный университет национальностей» (Пекин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Minzu University of China in Peking umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Minzu University of China (Pékin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Minzu University of China (Pekín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "nanjing-agricultural-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 13,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Nanjing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Nanjing Agricultural University.",
      "zh": "南京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南京农业大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Нанкин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Нанкинский сельскохозяйственный университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Nanjing; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Nanjing Agricultural University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Nankin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Nanjing Agricultural University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Nankín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Nanjing Agricultural University."
    },
    "dormSummary": {
      "en": "Nanjing Agricultural University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Weigang and Binjiang. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南京农业大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：卫岗、滨江。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Нанкинский сельскохозяйственный университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Вэйган и Биньцзян. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Nanjing Agricultural University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Weigang und Binjiang. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Nanjing Agricultural University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Weigang et Binjiang. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Nanjing Agricultural University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Weigang y Binjiang. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Nanjing Agricultural University spans several campuses (Weigang and Binjiang); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "南京农业大学设有多个校区（卫岗、滨江），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Нанкинский сельскохозяйственный университет» несколько кампусов (Вэйган и Биньцзян); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Nanjing Agricultural University verteilt sich auf mehrere Campi (Weigang und Binjiang); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Nanjing Agricultural University est réparti sur plusieurs campus (Weigang et Binjiang) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Nanjing Agricultural University se reparte en varios campus (Weigang y Binjiang); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Nanjing Agricultural University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南京农业大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Нанкинский сельскохозяйственный университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Nanjing Agricultural University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Nanjing Agricultural University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Nanjing Agricultural University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include agriculture, food science, life sciences and ecology. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 0).",
      "zh": "重点学科包括农学、食品科学、生命科学、生态学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：0 个）。",
      "ru": "Сильные направления: сельское хозяйство, пищевые науки, науки о жизни и экология. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 0).",
      "de": "Stärken: Agrarwissenschaften, Lebensmittelwissenschaft, Biowissenschaften und Ökologie. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 0).",
      "fr": "Points forts : agronomie, sciences alimentaires, sciences de la vie et écologie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 0).",
      "es": "Áreas fuertes: agronomía, ciencia de los alimentos, ciencias de la vida y ecología. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Nanjing Agricultural University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南京农业大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Нанкинский сельскохозяйственный университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Nanjing Agricultural University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Nanjing Agricultural University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Nanjing Agricultural University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Nanjing Agricultural University in Nanjing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "南京的南京农业大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Нанкинский сельскохозяйственный университет» (Нанкин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Nanjing Agricultural University in Nanjing umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Nanjing Agricultural University (Nankin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Nanjing Agricultural University (Nankín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "yangzhou-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 15,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Yangzhou; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Yangzhou University.",
      "zh": "扬州宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向扬州大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Янчжоу); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Янчжоуский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Yangzhou; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Yangzhou University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Yangzhou ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Yangzhou University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Yangzhou; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Yangzhou University."
    },
    "dormSummary": {
      "en": "Yangzhou University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "扬州大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Янчжоуский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Yangzhou University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Yangzhou University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Yangzhou University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Yangzhou University publishes official international-student prospectuses and program catalogues; treat those documents, not agent websites, as the source for program language, duration and tuition.",
      "zh": "扬州大学会发布官方国际学生招生简章与项目目录；项目授课语言、学制与学费请以这些官方文件为准，而非中介网站。",
      "ru": "Янчжоуский университет публикует официальные брошюры и каталоги программ для иностранных студентов; язык, срок и стоимость обучения берите из них, а не с сайтов посредников.",
      "de": "Yangzhou University veröffentlicht offizielle Prospekte und Programmkataloge für internationale Studierende; maßgeblich für Sprache, Dauer und Gebühren sind diese Dokumente, nicht Vermittlerseiten.",
      "fr": "Yangzhou University publie des brochures et catalogues officiels pour étudiants internationaux ; ce sont eux, et non les sites d’agents, qui font foi pour la langue, la durée et les frais.",
      "es": "Yangzhou University publica folletos y catálogos oficiales para estudiantes internacionales; esos documentos, y no las webs de agentes, son la fuente para idioma, duración y matrícula."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Yangzhou University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "扬州大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Янчжоуский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Yangzhou University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Yangzhou University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Yangzhou University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include broad multi-disciplinary coverage, medicine, agriculture and engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 6 (English-taught: 5).",
      "zh": "重点学科包括学科门类较为齐全、医学、农学、工科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：6 个（英文授课：5 个）。",
      "ru": "Сильные направления: широкий набор дисциплин, медицина, сельское хозяйство и инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 6 (на английском: 5).",
      "de": "Stärken: ein breites Fächerspektrum, Medizin, Agrarwissenschaften und Ingenieurwesen. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 6 (englischsprachig: 5).",
      "fr": "Points forts : un large éventail de disciplines, médecine, agronomie et ingénierie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 6 (en anglais : 5).",
      "es": "Áreas fuertes: una amplia oferta de disciplinas, medicina, agronomía y ingeniería. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 6 (en inglés: 5)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Yangzhou University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "扬州大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Янчжоуский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Yangzhou University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Yangzhou University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Yangzhou University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Yangzhou University in Yangzhou centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "扬州的扬州大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Янчжоуский университет» (Янчжоу) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Yangzhou University in Yangzhou umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Yangzhou University (Yangzhou) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Yangzhou University (Yangzhou) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "nantong-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Nantong; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Nantong University.",
      "zh": "南通宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南通大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Наньтун); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Наньтунский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Nantong; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Nantong University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Nantong ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Nantong University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Nantong; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Nantong University."
    },
    "dormSummary": {
      "en": "Nantong University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南通大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Наньтунский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Nantong University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Nantong University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Nantong University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Nantong University publishes official international-student prospectuses and program catalogues; treat those documents, not agent websites, as the source for program language, duration and tuition.",
      "zh": "南通大学会发布官方国际学生招生简章与项目目录；项目授课语言、学制与学费请以这些官方文件为准，而非中介网站。",
      "ru": "Наньтунский университет публикует официальные брошюры и каталоги программ для иностранных студентов; язык, срок и стоимость обучения берите из них, а не с сайтов посредников.",
      "de": "Nantong University veröffentlicht offizielle Prospekte und Programmkataloge für internationale Studierende; maßgeblich für Sprache, Dauer und Gebühren sind diese Dokumente, nicht Vermittlerseiten.",
      "fr": "Nantong University publie des brochures et catalogues officiels pour étudiants internationaux ; ce sont eux, et non les sites d’agents, qui font foi pour la langue, la durée et les frais.",
      "es": "Nantong University publica folletos y catálogos oficiales para estudiantes internacionales; esos documentos, y no las webs de agentes, son la fuente para idioma, duración y matrícula."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Nantong University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南通大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Наньтунский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Nantong University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Nantong University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Nantong University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include medicine, engineering, broad multi-disciplinary coverage and textile engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 6 (English-taught: 4).",
      "zh": "重点学科包括医学、工科、学科门类较为齐全、纺织工程。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：6 个（英文授课：4 个）。",
      "ru": "Сильные направления: медицина, инженерия, широкий набор дисциплин и текстильная инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 6 (на английском: 4).",
      "de": "Stärken: Medizin, Ingenieurwesen, ein breites Fächerspektrum und Textiltechnik. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 6 (englischsprachig: 4).",
      "fr": "Points forts : médecine, ingénierie, un large éventail de disciplines et ingénierie textile. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 6 (en anglais : 4).",
      "es": "Áreas fuertes: medicina, ingeniería, una amplia oferta de disciplinas y ingeniería textil. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 6 (en inglés: 4)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Nantong University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南通大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Наньтунский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Nantong University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Nantong University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Nantong University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Nantong University in Nantong centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "南通的南通大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Наньтунский университет» (Наньтун) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Nantong University in Nantong umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Nantong University (Nantong) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Nantong University (Nantong) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "nanjing-medical-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 17,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Nanjing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Nanjing Medical University.",
      "zh": "南京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南京医科大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Нанкин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Нанкинский медицинский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Nanjing; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Nanjing Medical University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Nankin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Nanjing Medical University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Nankín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Nanjing Medical University."
    },
    "dormSummary": {
      "en": "Nanjing Medical University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Jiangning and Wutai. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南京医科大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：江宁、五台。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Нанкинский медицинский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Цзяннин и Утай. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Nanjing Medical University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Jiangning und Wutai. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Nanjing Medical University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Jiangning et Wutai. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Nanjing Medical University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Jiangning y Wutai. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Clinical training at Nanjing Medical University is typically delivered in Chinese hospitals, so even English-taught medical degrees often require Chinese for clinical years; check the school's language rules and whether it is approved for international English-taught MBBS.",
      "zh": "南京医科大学的临床培养通常在中国医院进行，即便是英文授课的医学学位，临床阶段也往往要求中文能力；请核实学校语言规定，以及是否具备招收国际学生英文授课临床医学（MBBS）的资格。",
      "ru": "Клиническая подготовка в вузе «Нанкинский медицинский университет» обычно проходит в китайских больницах, поэтому даже при обучении на английском на клинических курсах часто нужен китайский; проверьте языковые правила и допуск вуза к англоязычной программе MBBS для иностранцев.",
      "de": "Die klinische Ausbildung an der Nanjing Medical University findet meist in chinesischen Kliniken statt, daher ist selbst bei englischsprachigen Medizinstudiengängen in den klinischen Jahren oft Chinesisch nötig; prüfen Sie Sprachregeln und die Zulassung für internationales englischsprachiges MBBS.",
      "fr": "La formation clinique à Nanjing Medical University se déroule généralement dans des hôpitaux chinois : même en cursus médical en anglais, le chinois est souvent requis en années cliniques ; vérifiez les règles linguistiques et l’habilitation du programme MBBS international en anglais.",
      "es": "La formación clínica en Nanjing Medical University suele impartirse en hospitales chinos, por lo que incluso en grados de medicina en inglés se suele exigir chino en los años clínicos; comprueba las reglas de idioma y si está autorizada para el MBBS internacional en inglés."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Nanjing Medical University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南京医科大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Нанкинский медицинский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Nanjing Medical University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Nanjing Medical University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Nanjing Medical University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Key fields include clinical medicine, public health, pharmacy and biomedicine. For graduate research or clinical tracks, contact supervisors with your academic CV, transcripts, and a concise research plan noting language readiness. Programs in our catalogue: 4 (English-taught: 2).",
      "zh": "主要优势学科涵盖临床医学、公共卫生、药学、生物医学。申请研究生或科研方向套磁时，建议附上简历、成绩单及简明研究设想，并说明语言基础。本站目录收录项目：4 个（英文授课：2 个）。",
      "ru": "Профильные направления: клиническая медицина, общественное здравоохранение, фармация и биомедицина. Для магистратуры и аспирантуры отправляйте научруку резюме, выписку оценок и краткий план с указанием языковой подготовки. В нашем каталоге программ: 4 (на английском: 2).",
      "de": "Schwerpunkte: klinische Medizin, Public Health, Pharmazie und Biomedizin. Für Master- und Promotionsbetreuung empfiehlt sich eine kurze Mail mit Lebenslauf, Noten, Exposé und Sprachnachweis. Programme in unserem Katalog: 4 (englischsprachig: 2).",
      "fr": "Domaines clés : médecine clinique, santé publique, pharmacie et biomédecine. En cycle supérieur, contactez les directeurs avec CV, relevés, projet bref et précision sur votre niveau linguistique. Programmes dans notre catalogue : 4 (en anglais : 2).",
      "es": "Áreas clave: medicina clínica, salud pública, farmacia y biomedicina. Para posgrado o investigación, escribe a los tutores con CV, notas y propuesta breve indicando tu nivel lingüístico. Programas en nuestro catálogo: 4 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Nanjing Medical University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南京医科大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Нанкинский медицинский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Nanjing Medical University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Nanjing Medical University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Nanjing Medical University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Nanjing Medical University in Nanjing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "南京的南京医科大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Нанкинский медицинский университет» (Нанкин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Nanjing Medical University in Nanjing umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Nanjing Medical University (Nankin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Nanjing Medical University (Nankín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "southern-medical-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 17,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Guangzhou; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Southern Medical University.",
      "zh": "广州宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南方医科大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Гуанчжоу); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Южный медицинский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Guangzhou; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Southern Medical University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Guangzhou ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Southern Medical University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Guangzhou; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Southern Medical University."
    },
    "dormSummary": {
      "en": "Southern Medical University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南方医科大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Южный медицинский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Southern Medical University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Southern Medical University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Southern Medical University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Clinical training at Southern Medical University is typically delivered in Chinese hospitals, so even English-taught medical degrees often require Chinese for clinical years; check the school's language rules and whether it is approved for international English-taught MBBS.",
      "zh": "南方医科大学的临床培养通常在中国医院进行，即便是英文授课的医学学位，临床阶段也往往要求中文能力；请核实学校语言规定，以及是否具备招收国际学生英文授课临床医学（MBBS）的资格。",
      "ru": "Клиническая подготовка в вузе «Южный медицинский университет» обычно проходит в китайских больницах, поэтому даже при обучении на английском на клинических курсах часто нужен китайский; проверьте языковые правила и допуск вуза к англоязычной программе MBBS для иностранцев.",
      "de": "Die klinische Ausbildung an der Southern Medical University findet meist in chinesischen Kliniken statt, daher ist selbst bei englischsprachigen Medizinstudiengängen in den klinischen Jahren oft Chinesisch nötig; prüfen Sie Sprachregeln und die Zulassung für internationales englischsprachiges MBBS.",
      "fr": "La formation clinique à Southern Medical University se déroule généralement dans des hôpitaux chinois : même en cursus médical en anglais, le chinois est souvent requis en années cliniques ; vérifiez les règles linguistiques et l’habilitation du programme MBBS international en anglais.",
      "es": "La formación clínica en Southern Medical University suele impartirse en hospitales chinos, por lo que incluso en grados de medicina en inglés se suele exigir chino en los años clínicos; comprueba las reglas de idioma y si está autorizada para el MBBS internacional en inglés."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Southern Medical University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南方医科大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Южный медицинский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Southern Medical University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Southern Medical University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Southern Medical University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Key fields include clinical medicine, biomedicine, public health and pharmacy. For graduate research or clinical tracks, contact supervisors with your academic CV, transcripts, and a concise research plan noting language readiness. Programs in our catalogue: 3 (English-taught: 2).",
      "zh": "主要优势学科涵盖临床医学、生物医学、公共卫生、药学。申请研究生或科研方向套磁时，建议附上简历、成绩单及简明研究设想，并说明语言基础。本站目录收录项目：3 个（英文授课：2 个）。",
      "ru": "Профильные направления: клиническая медицина, биомедицина, общественное здравоохранение и фармация. Для магистратуры и аспирантуры отправляйте научруку резюме, выписку оценок и краткий план с указанием языковой подготовки. В нашем каталоге программ: 3 (на английском: 2).",
      "de": "Schwerpunkte: klinische Medizin, Biomedizin, Public Health und Pharmazie. Für Master- und Promotionsbetreuung empfiehlt sich eine kurze Mail mit Lebenslauf, Noten, Exposé und Sprachnachweis. Programme in unserem Katalog: 3 (englischsprachig: 2).",
      "fr": "Domaines clés : médecine clinique, biomédecine, santé publique et pharmacie. En cycle supérieur, contactez les directeurs avec CV, relevés, projet bref et précision sur votre niveau linguistique. Programmes dans notre catalogue : 3 (en anglais : 2).",
      "es": "Áreas clave: medicina clínica, biomedicina, salud pública y farmacia. Para posgrado o investigación, escribe a los tutores con CV, notas y propuesta breve indicando tu nivel lingüístico. Programas en nuestro catálogo: 3 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Southern Medical University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南方医科大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Южный медицинский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Southern Medical University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Southern Medical University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Southern Medical University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Southern Medical University in Guangzhou centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "广州的南方医科大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Южный медицинский университет» (Гуанчжоу) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Southern Medical University in Guangzhou umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Southern Medical University (Guangzhou) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Southern Medical University (Guangzhou) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "wenzhou-medical-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 16,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Wenzhou; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Wenzhou Medical University.",
      "zh": "温州宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向温州医科大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Вэньчжоу); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Вэньчжоуский медицинский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Wenzhou; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Wenzhou Medical University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Wenzhou ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Wenzhou Medical University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Wenzhou; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Wenzhou Medical University."
    },
    "dormSummary": {
      "en": "Wenzhou Medical University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Chashan. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "温州医科大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：茶山。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Вэньчжоуский медицинский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Чашань. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Wenzhou Medical University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Chashan. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Wenzhou Medical University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Chashan. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Wenzhou Medical University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Chashan. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Clinical training at Wenzhou Medical University is typically delivered in Chinese hospitals, so even English-taught medical degrees often require Chinese for clinical years; check the school's language rules and whether it is approved for international English-taught MBBS.",
      "zh": "温州医科大学的临床培养通常在中国医院进行，即便是英文授课的医学学位，临床阶段也往往要求中文能力；请核实学校语言规定，以及是否具备招收国际学生英文授课临床医学（MBBS）的资格。",
      "ru": "Клиническая подготовка в вузе «Вэньчжоуский медицинский университет» обычно проходит в китайских больницах, поэтому даже при обучении на английском на клинических курсах часто нужен китайский; проверьте языковые правила и допуск вуза к англоязычной программе MBBS для иностранцев.",
      "de": "Die klinische Ausbildung an der Wenzhou Medical University findet meist in chinesischen Kliniken statt, daher ist selbst bei englischsprachigen Medizinstudiengängen in den klinischen Jahren oft Chinesisch nötig; prüfen Sie Sprachregeln und die Zulassung für internationales englischsprachiges MBBS.",
      "fr": "La formation clinique à Wenzhou Medical University se déroule généralement dans des hôpitaux chinois : même en cursus médical en anglais, le chinois est souvent requis en années cliniques ; vérifiez les règles linguistiques et l’habilitation du programme MBBS international en anglais.",
      "es": "La formación clínica en Wenzhou Medical University suele impartirse en hospitales chinos, por lo que incluso en grados de medicina en inglés se suele exigir chino en los años clínicos; comprueba las reglas de idioma y si está autorizada para el MBBS internacional en inglés."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Wenzhou Medical University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "温州医科大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Вэньчжоуский медицинский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Wenzhou Medical University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Wenzhou Medical University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Wenzhou Medical University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Key fields include clinical medicine, pharmacy, biomedicine and medicine. For graduate research or clinical tracks, contact supervisors with your academic CV, transcripts, and a concise research plan noting language readiness. Programs in our catalogue: 3 (English-taught: 3).",
      "zh": "主要优势学科涵盖临床医学、药学、生物医学、医学。申请研究生或科研方向套磁时，建议附上简历、成绩单及简明研究设想，并说明语言基础。本站目录收录项目：3 个（英文授课：3 个）。",
      "ru": "Профильные направления: клиническая медицина, фармация, биомедицина и медицина. Для магистратуры и аспирантуры отправляйте научруку резюме, выписку оценок и краткий план с указанием языковой подготовки. В нашем каталоге программ: 3 (на английском: 3).",
      "de": "Schwerpunkte: klinische Medizin, Pharmazie, Biomedizin und Medizin. Für Master- und Promotionsbetreuung empfiehlt sich eine kurze Mail mit Lebenslauf, Noten, Exposé und Sprachnachweis. Programme in unserem Katalog: 3 (englischsprachig: 3).",
      "fr": "Domaines clés : médecine clinique, pharmacie, biomédecine et médecine. En cycle supérieur, contactez les directeurs avec CV, relevés, projet bref et précision sur votre niveau linguistique. Programmes dans notre catalogue : 3 (en anglais : 3).",
      "es": "Áreas clave: medicina clínica, farmacia, biomedicina y medicina. Para posgrado o investigación, escribe a los tutores con CV, notas y propuesta breve indicando tu nivel lingüístico. Programas en nuestro catálogo: 3 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Wenzhou Medical University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "温州医科大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Вэньчжоуский медицинский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Wenzhou Medical University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Wenzhou Medical University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Wenzhou Medical University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Wenzhou Medical University in Wenzhou centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "温州的温州医科大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Вэньчжоуский медицинский университет» (Вэньчжоу) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Wenzhou Medical University in Wenzhou umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Wenzhou Medical University (Wenzhou) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Wenzhou Medical University (Wenzhou) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "xinjiang-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 13,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Urumqi; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Xinjiang University.",
      "zh": "乌鲁木齐宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向新疆大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Урумчи); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Синьцзянский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Urumqi; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Xinjiang University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Urumqi ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Xinjiang University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Urumqi; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Xinjiang University."
    },
    "dormSummary": {
      "en": "Xinjiang University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Honghu and Boda. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "新疆大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：红湖、博达。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Синьцзянский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Хунху и Бода. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Xinjiang University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Honghu und Boda. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Xinjiang University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Honghu et Boda. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Xinjiang University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Honghu y Boda. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Urumqi has long, cold, dry winters and long travel distances to eastern hubs; allow extra travel time and check your own government's and the university's current travel and entry guidance.",
      "zh": "乌鲁木齐冬季漫长寒冷且干燥，距东部主要城市路途较远；请预留充足行程时间，并关注本国政府与学校发布的最新出行与入境指引。",
      "ru": "В городе Урумчи долгие холодные сухие зимы и большие расстояния до восточных центров; закладывайте время на дорогу и следите за актуальными рекомендациями своего правительства и университета.",
      "de": "Urumqi hat lange, kalte, trockene Winter und weite Wege zu den östlichen Zentren; planen Sie Reisezeit ein und beachten Sie aktuelle Hinweise Ihrer Regierung und der Universität.",
      "fr": "Urumqi connaît des hivers longs, froids et secs et de longues distances vers les pôles de l’est ; prévoyez du temps de trajet et suivez les consignes de voyage de votre gouvernement et de l’université.",
      "es": "Urumqi tiene inviernos largos, fríos y secos y grandes distancias hasta los polos del este; reserva tiempo de viaje y consulta las indicaciones vigentes de tu gobierno y de la universidad."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Xinjiang University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "新疆大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Синьцзянский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Xinjiang University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Xinjiang University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Xinjiang University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include engineering, natural sciences, humanities and computing. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 2).",
      "zh": "重点学科包括工科、理学、人文学科、计算机。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：2 个）。",
      "ru": "Сильные направления: инженерия, естественные науки, гуманитарные науки и информатика. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 2).",
      "de": "Stärken: Ingenieurwesen, Naturwissenschaften, Geisteswissenschaften und Informatik. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 2).",
      "fr": "Points forts : ingénierie, sciences naturelles, lettres et sciences humaines et informatique. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 2).",
      "es": "Áreas fuertes: ingeniería, ciencias naturales, humanidades y informática. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Xinjiang University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "新疆大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Синьцзянский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Xinjiang University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Xinjiang University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Xinjiang University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Xinjiang University in Urumqi centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "乌鲁木齐的新疆大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Синьцзянский университет» (Урумчи) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Xinjiang University in Urumqi umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Xinjiang University (Urumqi) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Xinjiang University (Urumqi) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "shanghai-university-of-sport",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 13,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shanghai; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Shanghai University of Sport.",
      "zh": "上海宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向上海体育学院核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шанхай); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Шанхайский университет спорта).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Schanghai; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Shanghai University of Sport bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shanghai ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Shanghai University of Sport.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shanghái; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Shanghai University of Sport."
    },
    "dormSummary": {
      "en": "Shanghai University of Sport typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "上海体育学院通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Шанхайский университет спорта» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Shanghai University of Sport bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Shanghai University of Sport propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Shanghai University of Sport suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Admission to Shanghai University of Sport normally involves an audition or portfolio on top of standard documents; check the specific requirements and deadlines with the school.",
      "zh": "上海体育学院的录取通常除常规材料外还需试听或作品集考核，请向学校核实具体要求与截止时间。",
      "ru": "Поступление в вуз «Шанхайский университет спорта» обычно включает прослушивание или портфолио помимо стандартных документов; уточните требования и сроки в вузе.",
      "de": "Die Aufnahme an der Shanghai University of Sport setzt neben den üblichen Unterlagen meist Vorspiel oder Portfolio voraus; Anforderungen und Fristen bei der Hochschule erfragen.",
      "fr": "L’admission à Shanghai University of Sport comprend normalement une audition ou un portfolio en plus des pièces habituelles ; vérifiez exigences et délais auprès de l’école.",
      "es": "El ingreso en Shanghai University of Sport suele requerir una audición o portafolio además de los documentos habituales; consulta requisitos y plazos con la escuela."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Shanghai University of Sport typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "上海体育学院的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Шанхайский университет спорта» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Shanghai University of Sport öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Shanghai University of Sport ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Shanghai University of Sport suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Core strengths span sport science, management and education. Expect portfolio, audition, or athletic/practical credentials alongside standard academic transcripts and language requirements. Programs in our catalogue: 4 (English-taught: 2).",
      "zh": "核心特色学科为体育学、管理学、教育学。除常规学历成绩单与语言要求外，通常还须准备作品集、专业面试试听或专项能力证明。本站目录收录项目：4 个（英文授课：2 个）。",
      "ru": "Профильные направления: спортивные науки, менеджмент и педагогика. Помимо оценок и языкового сертификата обычно требуются портфолио, прослушивание или спортивные/творческие достижения. В нашем каталоге программ: 4 (на английском: 2).",
      "de": "Kerndisziplinen: Sportwissenschaft, Management und Erziehungswissenschaft. Neben Zeugnissen und Sprachnachweisen sind meist Portfolio, Vorspiel oder fachpraktische Leistungsnachweise nötig. Programme in unserem Katalog: 4 (englischsprachig: 2).",
      "fr": "Points forts : sciences du sport, management et sciences de l’éducation. Préparez un portfolio, une audition ou des justificatifs pratiques en plus des relevés scolaires et linguistiques. Programmes dans notre catalogue : 4 (en anglais : 2).",
      "es": "Puntos fuertes: ciencias del deporte, gestión y educación. Prevé portafolio, audición o acreditación práctica además del expediente académico y el requisito de idioma. Programas en nuestro catálogo: 4 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Shanghai University of Sport check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "上海体育学院的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Шанхайский университет спорта» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Shanghai University of Sport kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Shanghai University of Sport contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Shanghai University of Sport evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Shanghai University of Sport in Shanghai centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "上海的上海体育学院迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Шанхайский университет спорта» (Шанхай) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Shanghai University of Sport in Schanghai umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Shanghai University of Sport (Shanghai) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Shanghai University of Sport (Shanghái) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "shanghai-conservatory-of-music",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 2,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shanghai; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Shanghai Conservatory of Music.",
      "zh": "上海宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向上海音乐学院核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шанхай); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Шанхайская консерватория).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Schanghai; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Shanghai Conservatory of Music bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shanghai ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Shanghai Conservatory of Music.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shanghái; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Shanghai Conservatory of Music."
    },
    "dormSummary": {
      "en": "Shanghai Conservatory of Music typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "上海音乐学院通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Шанхайская консерватория» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Shanghai Conservatory of Music bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Shanghai Conservatory of Music propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Shanghai Conservatory of Music suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Admission to Shanghai Conservatory of Music normally involves an audition or portfolio on top of standard documents; check the specific requirements and deadlines with the school.",
      "zh": "上海音乐学院的录取通常除常规材料外还需试听或作品集考核，请向学校核实具体要求与截止时间。",
      "ru": "Поступление в вуз «Шанхайская консерватория» обычно включает прослушивание или портфолио помимо стандартных документов; уточните требования и сроки в вузе.",
      "de": "Die Aufnahme an der Shanghai Conservatory of Music setzt neben den üblichen Unterlagen meist Vorspiel oder Portfolio voraus; Anforderungen und Fristen bei der Hochschule erfragen.",
      "fr": "L’admission à Shanghai Conservatory of Music comprend normalement une audition ou un portfolio en plus des pièces habituelles ; vérifiez exigences et délais auprès de l’école.",
      "es": "El ingreso en Shanghai Conservatory of Music suele requerir una audición o portafolio además de los documentos habituales; consulta requisitos y plazos con la escuela."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Shanghai Conservatory of Music typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "上海音乐学院的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Шанхайская консерватория» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Shanghai Conservatory of Music öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Shanghai Conservatory of Music ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Shanghai Conservatory of Music suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Core strengths span music, humanities and design. Expect portfolio, audition, or athletic/practical credentials alongside standard academic transcripts and language requirements. Programs in our catalogue: 5 (English-taught: 0).",
      "zh": "核心特色学科为音乐学、人文学科、设计学。除常规学历成绩单与语言要求外，通常还须准备作品集、专业面试试听或专项能力证明。本站目录收录项目：5 个（英文授课：0 个）。",
      "ru": "Профильные направления: музыка, гуманитарные науки и дизайн. Помимо оценок и языкового сертификата обычно требуются портфолио, прослушивание или спортивные/творческие достижения. В нашем каталоге программ: 5 (на английском: 0).",
      "de": "Kerndisziplinen: Musik, Geisteswissenschaften und Design. Neben Zeugnissen und Sprachnachweisen sind meist Portfolio, Vorspiel oder fachpraktische Leistungsnachweise nötig. Programme in unserem Katalog: 5 (englischsprachig: 0).",
      "fr": "Points forts : musique, lettres et sciences humaines et design. Préparez un portfolio, une audition ou des justificatifs pratiques en plus des relevés scolaires et linguistiques. Programmes dans notre catalogue : 5 (en anglais : 0).",
      "es": "Puntos fuertes: música, humanidades y diseño. Prevé portafolio, audición o acreditación práctica además del expediente académico y el requisito de idioma. Programas en nuestro catálogo: 5 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Shanghai Conservatory of Music check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "上海音乐学院的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Шанхайская консерватория» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Shanghai Conservatory of Music kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Shanghai Conservatory of Music contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Shanghai Conservatory of Music evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Shanghai Conservatory of Music in Shanghai centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "上海的上海音乐学院迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Шанхайская консерватория» (Шанхай) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Shanghai Conservatory of Music in Schanghai umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Shanghai Conservatory of Music (Shanghai) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Shanghai Conservatory of Music (Shanghái) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "shanghai-university-of-international-business-and-economics",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shanghai; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Shanghai University of International Business and Economics.",
      "zh": "上海宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向上海对外经贸大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шанхай); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Шанхайский университет международного бизнеса и экономики).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Schanghai; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Shanghai University of International Business and Economics bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shanghai ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Shanghai University of International Business and Economics.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shanghái; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Shanghai University of International Business and Economics."
    },
    "dormSummary": {
      "en": "Shanghai University of International Business and Economics typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Songjiang and Gubei. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "上海对外经贸大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：松江、古北。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Шанхайский университет международного бизнеса и экономики» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Сунцзян и Губэй. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Shanghai University of International Business and Economics bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Songjiang und Gubei. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Shanghai University of International Business and Economics propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Songjiang et Gubei. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Shanghai University of International Business and Economics suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Songjiang y Gubei. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Shanghai University of International Business and Economics spans several campuses (Songjiang and Gubei); confirm which one hosts your faculty before booking housing or signing a lease.",
      "zh": "上海对外经贸大学设有多个校区（松江、古北），租房或订宿舍前请先确认所在学院的实际校区。",
      "ru": "У вуза «Шанхайский университет международного бизнеса и экономики» несколько кампусов (Сунцзян и Губэй); до бронирования жилья или аренды уточните, где находится ваш факультет.",
      "de": "Shanghai University of International Business and Economics verteilt sich auf mehrere Campi (Songjiang und Gubei); prüfen Sie vor Wohnheimbuchung oder Mietvertrag, an welchem Ihre Fakultät liegt.",
      "fr": "Shanghai University of International Business and Economics est réparti sur plusieurs campus (Songjiang et Gubei) ; vérifiez celui de votre faculté avant de réserver un logement ou de signer un bail.",
      "es": "Shanghai University of International Business and Economics se reparte en varios campus (Songjiang y Gubei); confirma cuál alberga tu facultad antes de reservar alojamiento o firmar un contrato."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Shanghai University of International Business and Economics typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "上海对外经贸大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Шанхайский университет международного бизнеса и экономики» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Shanghai University of International Business and Economics öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Shanghai University of International Business and Economics ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Shanghai University of International Business and Economics suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include international trade, finance, economics and law. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 2).",
      "zh": "重点学科包括国际贸易、金融、经济学、法学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：2 个）。",
      "ru": "Сильные направления: международная торговля, финансы, экономика и право. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 2).",
      "de": "Stärken: internationaler Handel, Finanzen, Wirtschaftswissenschaften und Rechtswissenschaft. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 2).",
      "fr": "Points forts : commerce international, finance, économie et droit. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 2).",
      "es": "Áreas fuertes: comercio internacional, finanzas, economía y derecho. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 2)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Shanghai University of International Business and Economics check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "上海对外经贸大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Шанхайский университет международного бизнеса и экономики» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Shanghai University of International Business and Economics kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Shanghai University of International Business and Economics contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Shanghai University of International Business and Economics evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Shanghai University of International Business and Economics in Shanghai centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "上海的上海对外经贸大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Шанхайский университет международного бизнеса и экономики» (Шанхай) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Shanghai University of International Business and Economics in Schanghai umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Shanghai University of International Business and Economics (Shanghai) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Shanghai University of International Business and Economics (Shanghái) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "northeast-forestry-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Harbin; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Northeast Forestry University.",
      "zh": "哈尔滨宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向东北林业大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Харбин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Северо-Восточный лесотехнический университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Harbin; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Northeast Forestry University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Harbin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Northeast Forestry University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Harbin; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Northeast Forestry University."
    },
    "dormSummary": {
      "en": "Northeast Forestry University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "东北林业大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Северо-Восточный лесотехнический университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Northeast Forestry University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Northeast Forestry University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Northeast Forestry University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Winters in Harbin are long and very cold; plan for winter clothing and dry indoor air, and ask Northeast Forestry University what its heating season covers.",
      "zh": "哈尔滨冬季漫长而严寒，请备好冬装并留意室内干燥，入学前向东北林业大学询问供暖时段与宿舍供暖安排。",
      "ru": "Зимы в городе Харбин долгие и очень холодные: нужна тёплая одежда, а про отопление в общежитии спросите в вузе «Северо-Восточный лесотехнический университет».",
      "de": "Die Winter in Harbin sind lang und sehr kalt; warme Kleidung einplanen und bei Northeast Forestry University nach der Heizperiode fragen.",
      "fr": "Les hivers à Harbin sont longs et très froids ; prévoyez des vêtements chauds et renseignez-vous auprès de Northeast Forestry University sur la période de chauffage.",
      "es": "Los inviernos en Harbin son largos y muy fríos; prepara ropa de abrigo y pregunta a Northeast Forestry University por el periodo de calefacción."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Northeast Forestry University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "东北林业大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Северо-Восточный лесотехнический университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Northeast Forestry University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Northeast Forestry University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Northeast Forestry University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include forestry, ecology, engineering and life sciences. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 3).",
      "zh": "重点学科包括林学、生态学、工科、生命科学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：3 个）。",
      "ru": "Сильные направления: лесное хозяйство, экология, инженерия и науки о жизни. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 3).",
      "de": "Stärken: Forstwirtschaft, Ökologie, Ingenieurwesen und Biowissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 3).",
      "fr": "Points forts : foresterie, écologie, ingénierie et sciences de la vie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 3).",
      "es": "Áreas fuertes: silvicultura, ecología, ingeniería y ciencias de la vida. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Northeast Forestry University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "东北林业大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Северо-Восточный лесотехнический университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Northeast Forestry University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Northeast Forestry University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Northeast Forestry University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Northeast Forestry University in Harbin centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "哈尔滨的东北林业大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Северо-Восточный лесотехнический университет» (Харбин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Northeast Forestry University in Harbin umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Northeast Forestry University (Harbin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Northeast Forestry University (Harbin) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "northeast-agricultural-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Harbin; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Northeast Agricultural University.",
      "zh": "哈尔滨宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向东北农业大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Харбин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Северо-Восточный сельскохозяйственный университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Harbin; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Northeast Agricultural University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Harbin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Northeast Agricultural University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Harbin; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Northeast Agricultural University."
    },
    "dormSummary": {
      "en": "Northeast Agricultural University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "东北农业大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Северо-Восточный сельскохозяйственный университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Northeast Agricultural University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Northeast Agricultural University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Northeast Agricultural University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Winters in Harbin are long and very cold; plan for winter clothing and dry indoor air, and ask Northeast Agricultural University what its heating season covers.",
      "zh": "哈尔滨冬季漫长而严寒，请备好冬装并留意室内干燥，入学前向东北农业大学询问供暖时段与宿舍供暖安排。",
      "ru": "Зимы в городе Харбин долгие и очень холодные: нужна тёплая одежда, а про отопление в общежитии спросите в вузе «Северо-Восточный сельскохозяйственный университет».",
      "de": "Die Winter in Harbin sind lang und sehr kalt; warme Kleidung einplanen und bei Northeast Agricultural University nach der Heizperiode fragen.",
      "fr": "Les hivers à Harbin sont longs et très froids ; prévoyez des vêtements chauds et renseignez-vous auprès de Northeast Agricultural University sur la période de chauffage.",
      "es": "Los inviernos en Harbin son largos y muy fríos; prepara ropa de abrigo y pregunta a Northeast Agricultural University por el periodo de calefacción."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Northeast Agricultural University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "东北农业大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Северо-Восточный сельскохозяйственный университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Northeast Agricultural University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Northeast Agricultural University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Northeast Agricultural University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include agriculture, food science, life sciences and engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 3).",
      "zh": "重点学科包括农学、食品科学、生命科学、工科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：3 个）。",
      "ru": "Сильные направления: сельское хозяйство, пищевые науки, науки о жизни и инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 3).",
      "de": "Stärken: Agrarwissenschaften, Lebensmittelwissenschaft, Biowissenschaften und Ingenieurwesen. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 3).",
      "fr": "Points forts : agronomie, sciences alimentaires, sciences de la vie et ingénierie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 3).",
      "es": "Áreas fuertes: agronomía, ciencia de los alimentos, ciencias de la vida y ingeniería. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Northeast Agricultural University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "东北农业大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Северо-Восточный сельскохозяйственный университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Northeast Agricultural University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Northeast Agricultural University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Northeast Agricultural University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Northeast Agricultural University in Harbin centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "哈尔滨的东北农业大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Северо-Восточный сельскохозяйственный университет» (Харбин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Northeast Agricultural University in Harbin umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Northeast Agricultural University (Harbin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Northeast Agricultural University (Harbin) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "south-china-agricultural-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Guangzhou; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with South China Agricultural University.",
      "zh": "广州宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向华南农业大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Гуанчжоу); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Южно-Китайский сельскохозяйственный университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Guangzhou; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei South China Agricultural University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Guangzhou ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de South China Agricultural University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Guangzhou; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con South China Agricultural University."
    },
    "dormSummary": {
      "en": "South China Agricultural University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "华南农业大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Южно-Китайский сельскохозяйственный университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "South China Agricultural University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "South China Agricultural University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "South China Agricultural University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Language of instruction differs by program at South China Agricultural University; check each program's teaching language and Chinese (HSK) requirement before applying.",
      "zh": "华南农业大学各项目授课语言不同，申请前请逐一核对项目的授课语言及汉语（HSK）要求。",
      "ru": "В вузе «Южно-Китайский сельскохозяйственный университет» язык обучения зависит от программы; перед подачей проверьте язык преподавания и требования к китайскому (HSK).",
      "de": "An der South China Agricultural University variiert die Unterrichtssprache je Programm; prüfen Sie vor der Bewerbung Lehrsprache und Chinesisch-Anforderung (HSK).",
      "fr": "À South China Agricultural University, la langue d’enseignement varie selon le programme ; vérifiez la langue et l’exigence de chinois (HSK) avant de postuler.",
      "es": "En South China Agricultural University el idioma de enseñanza varía según el programa; comprueba el idioma y el requisito de chino (HSK) antes de solicitar."
    },
    "dormWindow": {
      "en": "On-campus room reservation at South China Agricultural University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "华南农业大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Южно-Китайский сельскохозяйственный университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der South China Agricultural University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à South China Agricultural University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en South China Agricultural University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include agriculture, life sciences, food science and engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 3).",
      "zh": "重点学科包括农学、生命科学、食品科学、工科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：3 个）。",
      "ru": "Сильные направления: сельское хозяйство, науки о жизни, пищевые науки и инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 3).",
      "de": "Stärken: Agrarwissenschaften, Biowissenschaften, Lebensmittelwissenschaft und Ingenieurwesen. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 3).",
      "fr": "Points forts : agronomie, sciences de la vie, sciences alimentaires et ingénierie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 3).",
      "es": "Áreas fuertes: agronomía, ciencias de la vida, ciencia de los alimentos y ingeniería. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at South China Agricultural University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "华南农业大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Южно-Китайский сельскохозяйственный университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der South China Agricultural University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à South China Agricultural University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en South China Agricultural University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at South China Agricultural University in Guangzhou centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "广州的华南农业大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Южно-Китайский сельскохозяйственный университет» (Гуанчжоу) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der South China Agricultural University in Guangzhou umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à South China Agricultural University (Guangzhou) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en South China Agricultural University (Guangzhou) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "university-of-shanghai-for-science-and-technology",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shanghai; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with University of Shanghai for Science and Technology.",
      "zh": "上海宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向上海理工大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шанхай); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Шанхайский университет науки и технологии).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Schanghai; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei University of Shanghai for Science and Technology bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shanghai ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de University of Shanghai for Science and Technology.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shanghái; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con University of Shanghai for Science and Technology."
    },
    "dormSummary": {
      "en": "University of Shanghai for Science and Technology typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "上海理工大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Шанхайский университет науки и технологии» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "University of Shanghai for Science and Technology bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "University of Shanghai for Science and Technology propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "University of Shanghai for Science and Technology suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Housing and daily costs in Shanghai run above the national average; secure accommodation early and budget conservatively.",
      "zh": "上海的住房与日常开销高于全国平均水平，建议尽早落实住宿并保守规划预算。",
      "ru": "Жильё и повседневные расходы в городе Шанхай выше среднего по стране; бронируйте жильё заранее и закладывайте запас в бюджет.",
      "de": "Wohnen und Alltag in Schanghai liegen über dem Landesdurchschnitt; Unterkunft früh sichern und vorsichtig budgetieren.",
      "fr": "Le logement et la vie quotidienne à Shanghai dépassent la moyenne nationale ; réservez tôt et prévoyez une marge.",
      "es": "La vivienda y el día a día en Shanghái superan la media nacional; asegura alojamiento pronto y presupuesta con margen."
    },
    "dormWindow": {
      "en": "On-campus room reservation at University of Shanghai for Science and Technology typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "上海理工大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Шанхайский университет науки и технологии» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der University of Shanghai for Science and Technology öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à University of Shanghai for Science and Technology ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en University of Shanghai for Science and Technology suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include engineering, management, natural sciences and materials science. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 3).",
      "zh": "重点学科包括工科、管理学、理学、材料科学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：3 个）。",
      "ru": "Сильные направления: инженерия, менеджмент, естественные науки и материаловедение. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 3).",
      "de": "Stärken: Ingenieurwesen, Management, Naturwissenschaften und Materialwissenschaft. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 3).",
      "fr": "Points forts : ingénierie, management, sciences naturelles et science des matériaux. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 3).",
      "es": "Áreas fuertes: ingeniería, gestión, ciencias naturales y ciencia de materiales. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at University of Shanghai for Science and Technology check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "上海理工大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Шанхайский университет науки и технологии» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der University of Shanghai for Science and Technology kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à University of Shanghai for Science and Technology contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en University of Shanghai for Science and Technology evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at University of Shanghai for Science and Technology in Shanghai centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "上海的上海理工大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Шанхайский университет науки и технологии» (Шанхай) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der University of Shanghai for Science and Technology in Schanghai umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à University of Shanghai for Science and Technology (Shanghai) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en University of Shanghai for Science and Technology (Shanghái) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "nanjing-tech-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Nanjing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Nanjing Tech University.",
      "zh": "南京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南京工业大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Нанкин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Нанкинский технологический университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Nanjing; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Nanjing Tech University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Nankin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Nanjing Tech University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Nankín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Nanjing Tech University."
    },
    "dormSummary": {
      "en": "Nanjing Tech University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Jiangpu. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南京工业大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：江浦。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Нанкинский технологический университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Цзянпу. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Nanjing Tech University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Jiangpu. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Nanjing Tech University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Jiangpu. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Nanjing Tech University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Jiangpu. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Nanjing Tech University publishes official international-student prospectuses and program catalogues; treat those documents, not agent websites, as the source for program language, duration and tuition.",
      "zh": "南京工业大学会发布官方国际学生招生简章与项目目录；项目授课语言、学制与学费请以这些官方文件为准，而非中介网站。",
      "ru": "Нанкинский технологический университет публикует официальные брошюры и каталоги программ для иностранных студентов; язык, срок и стоимость обучения берите из них, а не с сайтов посредников.",
      "de": "Nanjing Tech University veröffentlicht offizielle Prospekte und Programmkataloge für internationale Studierende; maßgeblich für Sprache, Dauer und Gebühren sind diese Dokumente, nicht Vermittlerseiten.",
      "fr": "Nanjing Tech University publie des brochures et catalogues officiels pour étudiants internationaux ; ce sont eux, et non les sites d’agents, qui font foi pour la langue, la durée et les frais.",
      "es": "Nanjing Tech University publica folletos y catálogos oficiales para estudiantes internacionales; esos documentos, y no las webs de agentes, son la fuente para idioma, duración y matrícula."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Nanjing Tech University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南京工业大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Нанкинский технологический университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Nanjing Tech University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Nanjing Tech University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Nanjing Tech University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include chemical engineering, materials science, engineering and architecture. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 3).",
      "zh": "重点学科包括化学工程、材料科学、工科、建筑学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：3 个）。",
      "ru": "Сильные направления: химическая инженерия, материаловедение, инженерия и архитектура. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 3).",
      "de": "Stärken: Chemieingenieurwesen, Materialwissenschaft, Ingenieurwesen und Architektur. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 3).",
      "fr": "Points forts : génie chimique, science des matériaux, ingénierie et architecture. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 3).",
      "es": "Áreas fuertes: ingeniería química, ciencia de materiales, ingeniería y arquitectura. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Nanjing Tech University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南京工业大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Нанкинский технологический университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Nanjing Tech University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Nanjing Tech University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Nanjing Tech University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Nanjing Tech University in Nanjing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "南京的南京工业大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Нанкинский технологический университет» (Нанкин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Nanjing Tech University in Nanjing umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Nanjing Tech University (Nankin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Nanjing Tech University (Nankín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "southwest-petroleum-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Chengdu; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Southwest Petroleum University.",
      "zh": "成都宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向西南石油大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Чэнду); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Юго-Западный нефтяной университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Chengdu; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Southwest Petroleum University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Chengdu ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Southwest Petroleum University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Chengdu; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Southwest Petroleum University."
    },
    "dormSummary": {
      "en": "Southwest Petroleum University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Xindu. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "西南石油大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：新都。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Юго-Западный нефтяной университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Синьду. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Southwest Petroleum University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Xindu. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Southwest Petroleum University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Xindu. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Southwest Petroleum University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Xindu. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Language of instruction differs by program at Southwest Petroleum University; check each program's teaching language and Chinese (HSK) requirement before applying.",
      "zh": "西南石油大学各项目授课语言不同，申请前请逐一核对项目的授课语言及汉语（HSK）要求。",
      "ru": "В вузе «Юго-Западный нефтяной университет» язык обучения зависит от программы; перед подачей проверьте язык преподавания и требования к китайскому (HSK).",
      "de": "An der Southwest Petroleum University variiert die Unterrichtssprache je Programm; prüfen Sie vor der Bewerbung Lehrsprache und Chinesisch-Anforderung (HSK).",
      "fr": "À Southwest Petroleum University, la langue d’enseignement varie selon le programme ; vérifiez la langue et l’exigence de chinois (HSK) avant de postuler.",
      "es": "En Southwest Petroleum University el idioma de enseñanza varía según el programa; comprueba el idioma y el requisito de chino (HSK) antes de solicitar."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Southwest Petroleum University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "西南石油大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Юго-Западный нефтяной университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Southwest Petroleum University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Southwest Petroleum University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Southwest Petroleum University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include petroleum engineering, energy, chemical engineering and engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 4).",
      "zh": "重点学科包括石油工程、能源、化学工程、工科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：4 个）。",
      "ru": "Сильные направления: нефтяная инженерия, энергетика, химическая инженерия и инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 4).",
      "de": "Stärken: Erdölingenieurwesen, Energietechnik, Chemieingenieurwesen und Ingenieurwesen. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 4).",
      "fr": "Points forts : génie pétrolier, énergie, génie chimique et ingénierie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 4).",
      "es": "Áreas fuertes: ingeniería del petróleo, energía, ingeniería química y ingeniería. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 4)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Southwest Petroleum University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "西南石油大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Юго-Западный нефтяной университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Southwest Petroleum University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Southwest Petroleum University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Southwest Petroleum University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Southwest Petroleum University in Chengdu centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "成都的西南石油大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Юго-Западный нефтяной университет» (Чэнду) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Southwest Petroleum University in Chengdu umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Southwest Petroleum University (Chengdu) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Southwest Petroleum University (Chengdu) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "yangtze-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Jingzhou; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Yangtze University.",
      "zh": "荆州宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向长江大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Цзинчжоу); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Университет Янцзы).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Jingzhou; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Yangtze University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Jingzhou ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Yangtze University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Jingzhou; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Yangtze University."
    },
    "dormSummary": {
      "en": "Yangtze University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "长江大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Университет Янцзы» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Yangtze University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Yangtze University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Yangtze University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Yangtze University publishes official international-student prospectuses and program catalogues; treat those documents, not agent websites, as the source for program language, duration and tuition.",
      "zh": "长江大学会发布官方国际学生招生简章与项目目录；项目授课语言、学制与学费请以这些官方文件为准，而非中介网站。",
      "ru": "Университет Янцзы публикует официальные брошюры и каталоги программ для иностранных студентов; язык, срок и стоимость обучения берите из них, а не с сайтов посредников.",
      "de": "Yangtze University veröffentlicht offizielle Prospekte und Programmkataloge für internationale Studierende; maßgeblich für Sprache, Dauer und Gebühren sind diese Dokumente, nicht Vermittlerseiten.",
      "fr": "Yangtze University publie des brochures et catalogues officiels pour étudiants internationaux ; ce sont eux, et non les sites d’agents, qui font foi pour la langue, la durée et les frais.",
      "es": "Yangtze University publica folletos y catálogos oficiales para estudiantes internacionales; esos documentos, y no las webs de agentes, son la fuente para idioma, duración y matrícula."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Yangtze University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "长江大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Университет Янцзы» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Yangtze University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Yangtze University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Yangtze University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include petroleum engineering, geology, medicine and agriculture. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 4).",
      "zh": "重点学科包括石油工程、地质学、医学、农学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：4 个）。",
      "ru": "Сильные направления: нефтяная инженерия, геология, медицина и сельское хозяйство. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 4).",
      "de": "Stärken: Erdölingenieurwesen, Geologie, Medizin und Agrarwissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 4).",
      "fr": "Points forts : génie pétrolier, géologie, médecine et agronomie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 4).",
      "es": "Áreas fuertes: ingeniería del petróleo, geología, medicina y agronomía. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 4)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Yangtze University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "长江大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Университет Янцзы» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Yangtze University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Yangtze University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Yangtze University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Yangtze University in Jingzhou centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "荆州的长江大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Университет Янцзы» (Цзинчжоу) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Yangtze University in Jingzhou umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Yangtze University (Jingzhou) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Yangtze University (Jingzhou) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "wuhan-textile-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 13,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Wuhan; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Wuhan Textile University.",
      "zh": "武汉宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向武汉纺织大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Ухань); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Уханьский текстильный университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Wuhan; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Wuhan Textile University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Wuhan ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Wuhan Textile University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Wuhan; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Wuhan Textile University."
    },
    "dormSummary": {
      "en": "Wuhan Textile University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "武汉纺织大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Уханьский текстильный университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Wuhan Textile University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Wuhan Textile University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Wuhan Textile University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Wuhan Textile University publishes official international-student prospectuses and program catalogues; treat those documents, not agent websites, as the source for program language, duration and tuition.",
      "zh": "武汉纺织大学会发布官方国际学生招生简章与项目目录；项目授课语言、学制与学费请以这些官方文件为准，而非中介网站。",
      "ru": "Уханьский текстильный университет публикует официальные брошюры и каталоги программ для иностранных студентов; язык, срок и стоимость обучения берите из них, а не с сайтов посредников.",
      "de": "Wuhan Textile University veröffentlicht offizielle Prospekte und Programmkataloge für internationale Studierende; maßgeblich für Sprache, Dauer und Gebühren sind diese Dokumente, nicht Vermittlerseiten.",
      "fr": "Wuhan Textile University publie des brochures et catalogues officiels pour étudiants internationaux ; ce sont eux, et non les sites d’agents, qui font foi pour la langue, la durée et les frais.",
      "es": "Wuhan Textile University publica folletos y catálogos oficiales para estudiantes internacionales; esos documentos, y no las webs de agentes, son la fuente para idioma, duración y matrícula."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Wuhan Textile University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "武汉纺织大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Уханьский текстильный университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Wuhan Textile University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Wuhan Textile University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Wuhan Textile University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include textile engineering, materials science, design and engineering. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 6 (English-taught: 3).",
      "zh": "重点学科包括纺织工程、材料科学、设计学、工科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：6 个（英文授课：3 个）。",
      "ru": "Сильные направления: текстильная инженерия, материаловедение, дизайн и инженерия. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 6 (на английском: 3).",
      "de": "Stärken: Textiltechnik, Materialwissenschaft, Design und Ingenieurwesen. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 6 (englischsprachig: 3).",
      "fr": "Points forts : ingénierie textile, science des matériaux, design et ingénierie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 6 (en anglais : 3).",
      "es": "Áreas fuertes: ingeniería textil, ciencia de materiales, diseño y ingeniería. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 6 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Wuhan Textile University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "武汉纺织大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Уханьский текстильный университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Wuhan Textile University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Wuhan Textile University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Wuhan Textile University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Wuhan Textile University in Wuhan centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "武汉的武汉纺织大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Уханьский текстильный университет» (Ухань) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Wuhan Textile University in Wuhan umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Wuhan Textile University (Wuhan) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Wuhan Textile University (Wuhan) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "shenzhen-technology-university",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 5,
    "offCampusRisk": false,
    "englishScore": 4,
    "sources": 13,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shenzhen; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Shenzhen Technology University.",
      "zh": "深圳宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向深圳技术大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шэньчжэнь); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Шэньчжэньский технологический университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Shenzhen; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Shenzhen Technology University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shenzhen ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Shenzhen Technology University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shenzhen; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Shenzhen Technology University."
    },
    "dormSummary": {
      "en": "Shenzhen Technology University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Pingshan. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "深圳技术大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：坪山。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Шэньчжэньский технологический университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Пиншань. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Shenzhen Technology University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Pingshan. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Shenzhen Technology University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Pingshan. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Shenzhen Technology University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Pingshan. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Shenzhen Technology University publishes official international-student prospectuses and program catalogues; treat those documents, not agent websites, as the source for program language, duration and tuition.",
      "zh": "深圳技术大学会发布官方国际学生招生简章与项目目录；项目授课语言、学制与学费请以这些官方文件为准，而非中介网站。",
      "ru": "Шэньчжэньский технологический университет публикует официальные брошюры и каталоги программ для иностранных студентов; язык, срок и стоимость обучения берите из них, а не с сайтов посредников.",
      "de": "Shenzhen Technology University veröffentlicht offizielle Prospekte und Programmkataloge für internationale Studierende; maßgeblich für Sprache, Dauer und Gebühren sind diese Dokumente, nicht Vermittlerseiten.",
      "fr": "Shenzhen Technology University publie des brochures et catalogues officiels pour étudiants internationaux ; ce sont eux, et non les sites d’agents, qui font foi pour la langue, la durée et les frais.",
      "es": "Shenzhen Technology University publica folletos y catálogos oficiales para estudiantes internacionales; esos documentos, y no las webs de agentes, son la fuente para idioma, duración y matrícula."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Shenzhen Technology University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "深圳技术大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Шэньчжэньский технологический университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Shenzhen Technology University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Shenzhen Technology University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Shenzhen Technology University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include applied technology, engineering, computing and design. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 5 (English-taught: 3).",
      "zh": "重点学科包括应用技术、工科、计算机、设计学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：5 个（英文授课：3 个）。",
      "ru": "Сильные направления: прикладные технологии, инженерия, информатика и дизайн. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 5 (на английском: 3).",
      "de": "Stärken: angewandte Technik, Ingenieurwesen, Informatik und Design. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 5 (englischsprachig: 3).",
      "fr": "Points forts : technologies appliquées, ingénierie, informatique et design. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 5 (en anglais : 3).",
      "es": "Áreas fuertes: tecnología aplicada, ingeniería, informática y diseño. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 5 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Shenzhen Technology University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "深圳技术大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Шэньчжэньский технологический университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Shenzhen Technology University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Shenzhen Technology University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Shenzhen Technology University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Shenzhen Technology University in Shenzhen centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "深圳的深圳技术大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Шэньчжэньский технологический университет» (Шэньчжэнь) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Shenzhen Technology University in Shenzhen umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Shenzhen Technology University (Shenzhen) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Shenzhen Technology University (Shenzhen) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "ningbo-university",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Ningbo; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Ningbo University.",
      "zh": "宁波宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向宁波大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Нинбо); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Нинбоский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Ningbo; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Ningbo University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Ningbo ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Ningbo University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Ningbo; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Ningbo University."
    },
    "dormSummary": {
      "en": "Ningbo University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "宁波大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Нинбоский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Ningbo University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Ningbo University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Ningbo University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Language of instruction differs by program at Ningbo University; check each program's teaching language and Chinese (HSK) requirement before applying.",
      "zh": "宁波大学各项目授课语言不同，申请前请逐一核对项目的授课语言及汉语（HSK）要求。",
      "ru": "В вузе «Нинбоский университет» язык обучения зависит от программы; перед подачей проверьте язык преподавания и требования к китайскому (HSK).",
      "de": "An der Ningbo University variiert die Unterrichtssprache je Programm; prüfen Sie vor der Bewerbung Lehrsprache und Chinesisch-Anforderung (HSK).",
      "fr": "À Ningbo University, la langue d’enseignement varie selon le programme ; vérifiez la langue et l’exigence de chinois (HSK) avant de postuler.",
      "es": "En Ningbo University el idioma de enseñanza varía según el programa; comprueba el idioma y el requisito de chino (HSK) antes de solicitar."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Ningbo University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "宁波大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Нинбоский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Ningbo University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Ningbo University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Ningbo University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include marine science, medicine, engineering and business. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 4 (English-taught: 0).",
      "zh": "重点学科包括海洋科学、医学、工科、商科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：4 个（英文授课：0 个）。",
      "ru": "Сильные направления: морские науки, медицина, инженерия и бизнес. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 4 (на английском: 0).",
      "de": "Stärken: Meereswissenschaften, Medizin, Ingenieurwesen und Betriebswirtschaft. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 4 (englischsprachig: 0).",
      "fr": "Points forts : sciences marines, médecine, ingénierie et gestion. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 4 (en anglais : 0).",
      "es": "Áreas fuertes: ciencias marinas, medicina, ingeniería y empresa. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 4 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Ningbo University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "宁波大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Нинбоский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Ningbo University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Ningbo University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Ningbo University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Ningbo University in Ningbo centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "宁波的宁波大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Нинбоский университет» (Нинбо) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Ningbo University in Ningbo umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Ningbo University (Ningbo) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Ningbo University (Ningbo) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "yanbian-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 12,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Yanji; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Yanbian University.",
      "zh": "延吉宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向延边大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Яньцзи); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Яньбяньский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Yanji; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Yanbian University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Yanji ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Yanbian University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Yanji; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Yanbian University."
    },
    "dormSummary": {
      "en": "Yanbian University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "延边大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Яньбяньский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Yanbian University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Yanbian University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Yanbian University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Winters in Yanji are long and very cold; plan for winter clothing and dry indoor air, and ask Yanbian University what its heating season covers.",
      "zh": "延吉冬季漫长而严寒，请备好冬装并留意室内干燥，入学前向延边大学询问供暖时段与宿舍供暖安排。",
      "ru": "Зимы в городе Яньцзи долгие и очень холодные: нужна тёплая одежда, а про отопление в общежитии спросите в вузе «Яньбяньский университет».",
      "de": "Die Winter in Yanji sind lang und sehr kalt; warme Kleidung einplanen und bei Yanbian University nach der Heizperiode fragen.",
      "fr": "Les hivers à Yanji sont longs et très froids ; prévoyez des vêtements chauds et renseignez-vous auprès de Yanbian University sur la période de chauffage.",
      "es": "Los inviernos en Yanji son largos y muy fríos; prepara ropa de abrigo y pregunta a Yanbian University por el periodo de calefacción."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Yanbian University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "延边大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Яньбяньский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Yanbian University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Yanbian University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Yanbian University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include Korean language and culture, medicine, humanities and natural sciences. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 3 (English-taught: 0).",
      "zh": "重点学科包括朝鲜语言文化、医学、人文学科、理学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：3 个（英文授课：0 个）。",
      "ru": "Сильные направления: корейский язык и культура, медицина, гуманитарные науки и естественные науки. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 3 (на английском: 0).",
      "de": "Stärken: koreanische Sprache und Kultur, Medizin, Geisteswissenschaften und Naturwissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 3 (englischsprachig: 0).",
      "fr": "Points forts : langue et culture coréennes, médecine, lettres et sciences humaines et sciences naturelles. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 3 (en anglais : 0).",
      "es": "Áreas fuertes: lengua y cultura coreanas, medicina, humanidades y ciencias naturales. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 3 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Yanbian University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "延边大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Яньбяньский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Yanbian University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Yanbian University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Yanbian University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Yanbian University in Yanji centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "延吉的延边大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Яньбяньский университет» (Яньцзи) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Yanbian University in Yanji umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Yanbian University (Yanji) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Yanbian University (Yanji) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "shihezi-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 12,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shihezi; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Shihezi University.",
      "zh": "石河子宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向石河子大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шихэцзы); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Шихэцзыский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Shihezi; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Shihezi University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shihezi ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Shihezi University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shihezi; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Shihezi University."
    },
    "dormSummary": {
      "en": "Shihezi University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "石河子大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Шихэцзыский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Shihezi University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Shihezi University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Shihezi University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Shihezi has long, cold, dry winters and long travel distances to eastern hubs; allow extra travel time and check your own government's and the university's current travel and entry guidance.",
      "zh": "石河子冬季漫长寒冷且干燥，距东部主要城市路途较远；请预留充足行程时间，并关注本国政府与学校发布的最新出行与入境指引。",
      "ru": "В городе Шихэцзы долгие холодные сухие зимы и большие расстояния до восточных центров; закладывайте время на дорогу и следите за актуальными рекомендациями своего правительства и университета.",
      "de": "Shihezi hat lange, kalte, trockene Winter und weite Wege zu den östlichen Zentren; planen Sie Reisezeit ein und beachten Sie aktuelle Hinweise Ihrer Regierung und der Universität.",
      "fr": "Shihezi connaît des hivers longs, froids et secs et de longues distances vers les pôles de l’est ; prévoyez du temps de trajet et suivez les consignes de voyage de votre gouvernement et de l’université.",
      "es": "Shihezi tiene inviernos largos, fríos y secos y grandes distancias hasta los polos del este; reserva tiempo de viaje y consulta las indicaciones vigentes de tu gobierno y de la universidad."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Shihezi University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "石河子大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Шихэцзыский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Shihezi University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Shihezi University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Shihezi University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Key fields include medicine, agriculture, chemical engineering and engineering. For graduate research or clinical tracks, contact supervisors with your academic CV, transcripts, and a concise research plan noting language readiness. Programs in our catalogue: 3 (English-taught: 0).",
      "zh": "主要优势学科涵盖医学、农学、化学工程、工科。申请研究生或科研方向套磁时，建议附上简历、成绩单及简明研究设想，并说明语言基础。本站目录收录项目：3 个（英文授课：0 个）。",
      "ru": "Профильные направления: медицина, сельское хозяйство, химическая инженерия и инженерия. Для магистратуры и аспирантуры отправляйте научруку резюме, выписку оценок и краткий план с указанием языковой подготовки. В нашем каталоге программ: 3 (на английском: 0).",
      "de": "Schwerpunkte: Medizin, Agrarwissenschaften, Chemieingenieurwesen und Ingenieurwesen. Für Master- und Promotionsbetreuung empfiehlt sich eine kurze Mail mit Lebenslauf, Noten, Exposé und Sprachnachweis. Programme in unserem Katalog: 3 (englischsprachig: 0).",
      "fr": "Domaines clés : médecine, agronomie, génie chimique et ingénierie. En cycle supérieur, contactez les directeurs avec CV, relevés, projet bref et précision sur votre niveau linguistique. Programmes dans notre catalogue : 3 (en anglais : 0).",
      "es": "Áreas clave: medicina, agronomía, ingeniería química y ingeniería. Para posgrado o investigación, escribe a los tutores con CV, notas y propuesta breve indicando tu nivel lingüístico. Programas en nuestro catálogo: 3 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Shihezi University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "石河子大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Шихэцзыский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Shihezi University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Shihezi University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Shihezi University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Shihezi University in Shihezi centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "石河子的石河子大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Шихэцзыский университет» (Шихэцзы) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Shihezi University in Shihezi umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Shihezi University (Shihezi) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Shihezi University (Shihezi) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "tianjin-university-of-traditional-chinese-medicine",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Tianjin; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Tianjin University of Traditional Chinese Medicine.",
      "zh": "天津宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向天津中医药大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Тяньцзинь); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Тяньцзиньский университет традиционной китайской медицины).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Tianjin; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Tianjin University of Traditional Chinese Medicine bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Tianjin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Tianjin University of Traditional Chinese Medicine.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Tianjin; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Tianjin University of Traditional Chinese Medicine."
    },
    "dormSummary": {
      "en": "Tianjin University of Traditional Chinese Medicine typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Jinghai Tuanbo. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "天津中医药大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：静海团泊。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Тяньцзиньский университет традиционной китайской медицины» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Цзинхай Туаньбо. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Tianjin University of Traditional Chinese Medicine bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Jinghai Tuanbo. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Tianjin University of Traditional Chinese Medicine propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Jinghai Tuanbo. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Tianjin University of Traditional Chinese Medicine suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Jinghai Tuanbo. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Clinical training at Tianjin University of Traditional Chinese Medicine is typically delivered in Chinese hospitals, so even English-taught medical degrees often require Chinese for clinical years; check the school's language rules and whether it is approved for international English-taught MBBS.",
      "zh": "天津中医药大学的临床培养通常在中国医院进行，即便是英文授课的医学学位，临床阶段也往往要求中文能力；请核实学校语言规定，以及是否具备招收国际学生英文授课临床医学（MBBS）的资格。",
      "ru": "Клиническая подготовка в вузе «Тяньцзиньский университет традиционной китайской медицины» обычно проходит в китайских больницах, поэтому даже при обучении на английском на клинических курсах часто нужен китайский; проверьте языковые правила и допуск вуза к англоязычной программе MBBS для иностранцев.",
      "de": "Die klinische Ausbildung an der Tianjin University of Traditional Chinese Medicine findet meist in chinesischen Kliniken statt, daher ist selbst bei englischsprachigen Medizinstudiengängen in den klinischen Jahren oft Chinesisch nötig; prüfen Sie Sprachregeln und die Zulassung für internationales englischsprachiges MBBS.",
      "fr": "La formation clinique à Tianjin University of Traditional Chinese Medicine se déroule généralement dans des hôpitaux chinois : même en cursus médical en anglais, le chinois est souvent requis en années cliniques ; vérifiez les règles linguistiques et l’habilitation du programme MBBS international en anglais.",
      "es": "La formación clínica en Tianjin University of Traditional Chinese Medicine suele impartirse en hospitales chinos, por lo que incluso en grados de medicina en inglés se suele exigir chino en los años clínicos; comprueba las reglas de idioma y si está autorizada para el MBBS internacional en inglés."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Tianjin University of Traditional Chinese Medicine typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "天津中医药大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Тяньцзиньский университет традиционной китайской медицины» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Tianjin University of Traditional Chinese Medicine öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Tianjin University of Traditional Chinese Medicine ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Tianjin University of Traditional Chinese Medicine suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Key fields include traditional Chinese medicine, pharmacy and medicine. For graduate research or clinical tracks, contact supervisors with your academic CV, transcripts, and a concise research plan noting language readiness. Programs in our catalogue: 5 (English-taught: 3).",
      "zh": "主要优势学科涵盖中医药学、药学、医学。申请研究生或科研方向套磁时，建议附上简历、成绩单及简明研究设想，并说明语言基础。本站目录收录项目：5 个（英文授课：3 个）。",
      "ru": "Профильные направления: традиционная китайская медицина, фармация и медицина. Для магистратуры и аспирантуры отправляйте научруку резюме, выписку оценок и краткий план с указанием языковой подготовки. В нашем каталоге программ: 5 (на английском: 3).",
      "de": "Schwerpunkte: Traditionelle Chinesische Medizin, Pharmazie und Medizin. Für Master- und Promotionsbetreuung empfiehlt sich eine kurze Mail mit Lebenslauf, Noten, Exposé und Sprachnachweis. Programme in unserem Katalog: 5 (englischsprachig: 3).",
      "fr": "Domaines clés : médecine traditionnelle chinoise, pharmacie et médecine. En cycle supérieur, contactez les directeurs avec CV, relevés, projet bref et précision sur votre niveau linguistique. Programmes dans notre catalogue : 5 (en anglais : 3).",
      "es": "Áreas clave: medicina tradicional china, farmacia y medicina. Para posgrado o investigación, escribe a los tutores con CV, notas y propuesta breve indicando tu nivel lingüístico. Programas en nuestro catálogo: 5 (en inglés: 3)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Tianjin University of Traditional Chinese Medicine check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "天津中医药大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Тяньцзиньский университет традиционной китайской медицины» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Tianjin University of Traditional Chinese Medicine kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Tianjin University of Traditional Chinese Medicine contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Tianjin University of Traditional Chinese Medicine evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Tianjin University of Traditional Chinese Medicine in Tianjin centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "天津的天津中医药大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Тяньцзиньский университет традиционной китайской медицины» (Тяньцзинь) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Tianjin University of Traditional Chinese Medicine in Tianjin umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Tianjin University of Traditional Chinese Medicine (Tianjin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Tianjin University of Traditional Chinese Medicine (Tianjin) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "nanjing-university-of-chinese-medicine",
    "livingMin": 2200,
    "livingMax": 4000,
    "dormRating": 4,
    "offCampusRisk": false,
    "englishScore": 3,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Nanjing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Nanjing University of Chinese Medicine.",
      "zh": "南京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向南京中医药大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Нанкин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Нанкинский университет китайской медицины).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Nanjing; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Nanjing University of Chinese Medicine bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Nankin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Nanjing University of Chinese Medicine.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Nankín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Nanjing University of Chinese Medicine."
    },
    "dormSummary": {
      "en": "Nanjing University of Chinese Medicine typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Xianlin and Hanzhongmen. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "南京中医药大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：仙林、汉中门。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Нанкинский университет китайской медицины» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Сяньлинь и Ханьчжунмэнь. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Nanjing University of Chinese Medicine bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Xianlin und Hanzhongmen. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Nanjing University of Chinese Medicine propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Xianlin et Hanzhongmen. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Nanjing University of Chinese Medicine suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Xianlin y Hanzhongmen. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Clinical training at Nanjing University of Chinese Medicine is typically delivered in Chinese hospitals, so even English-taught medical degrees often require Chinese for clinical years; check the school's language rules and whether it is approved for international English-taught MBBS.",
      "zh": "南京中医药大学的临床培养通常在中国医院进行，即便是英文授课的医学学位，临床阶段也往往要求中文能力；请核实学校语言规定，以及是否具备招收国际学生英文授课临床医学（MBBS）的资格。",
      "ru": "Клиническая подготовка в вузе «Нанкинский университет китайской медицины» обычно проходит в китайских больницах, поэтому даже при обучении на английском на клинических курсах часто нужен китайский; проверьте языковые правила и допуск вуза к англоязычной программе MBBS для иностранцев.",
      "de": "Die klinische Ausbildung an der Nanjing University of Chinese Medicine findet meist in chinesischen Kliniken statt, daher ist selbst bei englischsprachigen Medizinstudiengängen in den klinischen Jahren oft Chinesisch nötig; prüfen Sie Sprachregeln und die Zulassung für internationales englischsprachiges MBBS.",
      "fr": "La formation clinique à Nanjing University of Chinese Medicine se déroule généralement dans des hôpitaux chinois : même en cursus médical en anglais, le chinois est souvent requis en années cliniques ; vérifiez les règles linguistiques et l’habilitation du programme MBBS international en anglais.",
      "es": "La formación clínica en Nanjing University of Chinese Medicine suele impartirse en hospitales chinos, por lo que incluso en grados de medicina en inglés se suele exigir chino en los años clínicos; comprueba las reglas de idioma y si está autorizada para el MBBS internacional en inglés."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Nanjing University of Chinese Medicine typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "南京中医药大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Нанкинский университет китайской медицины» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Nanjing University of Chinese Medicine öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Nanjing University of Chinese Medicine ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Nanjing University of Chinese Medicine suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Key fields include traditional Chinese medicine, pharmacy and medicine. For graduate research or clinical tracks, contact supervisors with your academic CV, transcripts, and a concise research plan noting language readiness. Programs in our catalogue: 4 (English-taught: 0).",
      "zh": "主要优势学科涵盖中医药学、药学、医学。申请研究生或科研方向套磁时，建议附上简历、成绩单及简明研究设想，并说明语言基础。本站目录收录项目：4 个（英文授课：0 个）。",
      "ru": "Профильные направления: традиционная китайская медицина, фармация и медицина. Для магистратуры и аспирантуры отправляйте научруку резюме, выписку оценок и краткий план с указанием языковой подготовки. В нашем каталоге программ: 4 (на английском: 0).",
      "de": "Schwerpunkte: Traditionelle Chinesische Medizin, Pharmazie und Medizin. Für Master- und Promotionsbetreuung empfiehlt sich eine kurze Mail mit Lebenslauf, Noten, Exposé und Sprachnachweis. Programme in unserem Katalog: 4 (englischsprachig: 0).",
      "fr": "Domaines clés : médecine traditionnelle chinoise, pharmacie et médecine. En cycle supérieur, contactez les directeurs avec CV, relevés, projet bref et précision sur votre niveau linguistique. Programmes dans notre catalogue : 4 (en anglais : 0).",
      "es": "Áreas clave: medicina tradicional china, farmacia y medicina. Para posgrado o investigación, escribe a los tutores con CV, notas y propuesta breve indicando tu nivel lingüístico. Programas en nuestro catálogo: 4 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Nanjing University of Chinese Medicine check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "南京中医药大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Нанкинский университет китайской медицины» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Nanjing University of Chinese Medicine kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Nanjing University of Chinese Medicine contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Nanjing University of Chinese Medicine evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Nanjing University of Chinese Medicine in Nanjing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "南京的南京中医药大学迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Нанкинский университет китайской медицины» (Нанкин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Nanjing University of Chinese Medicine in Nanjing umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Nanjing University of Chinese Medicine (Nankin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Nanjing University of Chinese Medicine (Nankín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "peking-union-medical-college",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 3,
    "sources": 15,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Beijing; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Peking Union Medical College.",
      "zh": "北京宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向北京协和医学院核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Пекин); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Пекинский объединённый медицинский колледж).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Peking; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Peking Union Medical College bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Pékin ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Peking Union Medical College.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Pekín; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Peking Union Medical College."
    },
    "dormSummary": {
      "en": "Peking Union Medical College typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "北京协和医学院通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Пекинский объединённый медицинский колледж» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Peking Union Medical College bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Peking Union Medical College propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Peking Union Medical College suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Peking Union Medical College is a small, highly selective research-and-clinical institution whose programs are mostly Chinese-taught; confirm program language and eligibility directly with the official admissions office.",
      "zh": "北京协和医学院规模不大、选拔严格，是研究与临床并重的院校，项目以中文授课为主；请直接向官方招生部门核实项目语言与申请资格。",
      "ru": "Пекинский объединённый медицинский колледж — небольшой, очень избирательный научно-клинический вуз, где программы в основном на китайском; язык и условия допуска уточняйте напрямую в приёмной комиссии.",
      "de": "Peking Union Medical College ist eine kleine, sehr selektive Forschungs- und Klinikhochschule mit überwiegend chinesischsprachigen Programmen; Sprache und Zulassung direkt beim offiziellen Zulassungsbüro klären.",
      "fr": "Peking Union Medical College est un petit établissement très sélectif, à la fois de recherche et clinique, dont les programmes sont surtout en chinois ; confirmez langue et éligibilité auprès du bureau d’admission officiel.",
      "es": "Peking Union Medical College es una institución pequeña y muy selectiva de investigación y clínica, con programas sobre todo en chino; confirma idioma y requisitos directamente con la oficina oficial de admisiones."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Peking Union Medical College typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "北京协和医学院的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Пекинский объединённый медицинский колледж» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Peking Union Medical College öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Peking Union Medical College ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Peking Union Medical College suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Key fields include medicine, biomedicine and public health. For graduate research or clinical tracks, contact supervisors with your academic CV, transcripts, and a concise research plan noting language readiness. No programs are listed in our catalogue yet; rely on the official admissions site.",
      "zh": "主要优势学科涵盖医学、生物医学、公共卫生。申请研究生或科研方向套磁时，建议附上简历、成绩单及简明研究设想，并说明语言基础。本站目录暂未收录该校项目，请以学校官方招生网站为准。",
      "ru": "Профильные направления: медицина, биомедицина и общественное здравоохранение. Для магистратуры и аспирантуры отправляйте научруку резюме, выписку оценок и краткий план с указанием языковой подготовки. В нашем каталоге пока нет программ этого вуза; ориентируйтесь на официальный сайт приёма.",
      "de": "Schwerpunkte: Medizin, Biomedizin und Public Health. Für Master- und Promotionsbetreuung empfiehlt sich eine kurze Mail mit Lebenslauf, Noten, Exposé und Sprachnachweis. In unserem Katalog sind noch keine Programme gelistet; maßgeblich ist die offizielle Zulassungsseite.",
      "fr": "Domaines clés : médecine, biomédecine et santé publique. En cycle supérieur, contactez les directeurs avec CV, relevés, projet bref et précision sur votre niveau linguistique. Aucun programme n’est encore listé dans notre catalogue ; fiez-vous au site officiel d’admission.",
      "es": "Áreas clave: medicina, biomedicina y salud pública. Para posgrado o investigación, escribe a los tutores con CV, notas y propuesta breve indicando tu nivel lingüístico. Aún no hay programas en nuestro catálogo; guíate por el sitio oficial de admisiones."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Peking Union Medical College check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "北京协和医学院的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Пекинский объединённый медицинский колледж» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Peking Union Medical College kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Peking Union Medical College contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Peking Union Medical College evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Peking Union Medical College in Beijing centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "北京的北京协和医学院迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Пекинский объединённый медицинский колледж» (Пекин) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Peking Union Medical College in Peking umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Peking Union Medical College (Pékin) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Peking Union Medical College (Pekín) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
    }
  },
  {
    "slug": "tibet-university",
    "livingMin": 1700,
    "livingMax": 3000,
    "dormRating": 3,
    "offCampusRisk": false,
    "englishScore": 2,
    "sources": 12,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Lhasa; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Tibet University.",
      "zh": "拉萨宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向西藏大学核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Лхаса); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Тибетский университет).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Lhasa; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Tibet University bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Lhassa ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Tibet University.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Lasa; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Tibet University."
    },
    "dormSummary": {
      "en": "Tibet University typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "西藏大学通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Тибетский университет» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Tibet University bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Tibet University propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Tibet University suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Tibet University is in Lhasa at high altitude (about 3,650 m); foreign nationals need special entry permission for the Tibet Autonomous Region, so confirm permit steps with the university before booking travel and plan for acclimatisation.",
      "zh": "西藏大学位于海拔约 3,650 米的拉萨；外国公民进入西藏自治区需办理特别入区许可，订票前请先向学校确认手续，并为适应高原预留时间。",
      "ru": "Тибетский университет находится в Лхасе на высоте около 3 650 м; иностранцам для въезда в Тибетский автономный район нужно особое разрешение — уточните порядок в университете до покупки билетов и заложите время на акклиматизацию.",
      "de": "Tibet University liegt in Lhasa auf etwa 3.650 m; Ausländer benötigen für die Einreise ins Autonome Gebiet Tibet eine Sondergenehmigung – Ablauf vor Reisebuchung mit der Universität klären und Akklimatisierung einplanen.",
      "fr": "Tibet University se trouve à Lhassa, à environ 3 650 m d’altitude ; les étrangers ont besoin d’une autorisation spéciale pour entrer dans la région autonome du Tibet : confirmez les démarches avec l’université avant de réserver et prévoyez l’acclimatation.",
      "es": "Tibet University está en Lasa, a unos 3.650 m de altitud; los extranjeros necesitan un permiso especial para entrar en la Región Autónoma del Tíbet: confirma los trámites con la universidad antes de reservar viaje y prevé la aclimatación."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Tibet University typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "西藏大学的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Тибетский университет» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Tibet University öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Tibet University ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Tibet University suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include Tibetan studies, ecology, medicine and humanities. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 1 (English-taught: 0).",
      "zh": "重点学科包括藏学、生态学、医学、人文学科。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：1 个（英文授课：0 个）。",
      "ru": "Сильные направления: тибетология, экология, медицина и гуманитарные науки. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 1 (на английском: 0).",
      "de": "Stärken: Tibetologie, Ökologie, Medizin und Geisteswissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 1 (englischsprachig: 0).",
      "fr": "Points forts : études tibétaines, écologie, médecine et lettres et sciences humaines. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 1 (en anglais : 0).",
      "es": "Áreas fuertes: estudios tibetanos, ecología, medicina y humanidades. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 1 (en inglés: 0)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Tibet University check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "西藏大学的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Тибетский университет» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Tibet University kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Tibet University contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Tibet University evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Plan extra lead time in Lhasa for Tibet Autonomous Region entry-permit clearance, medical checks, and residence-permit registration; coordinate closely with Tibet University’s international office before booking flights.",
      "zh": "在拉萨报到需为西藏自治区入区许可审批、入学体检及居留许可办理预留充足时间，订机票前务必与西藏大学国际合作交流部门确认流程。",
      "ru": "В городе Лхаса закладывайте дополнительное время на оформление разрешения на въезд в ТАР, медосмотр и ВНЖ; согласуйте шаги с международным офисом вуза «Тибетский университет» до покупки билетов.",
      "de": "Planen Sie in Lhasa zusätzliche Vorlaufzeit für die Einreisegenehmigung nach Tibet, den Gesundheitscheck und die Aufenthaltserlaubnis ein; vor Flugbuchung mit dem International Office der Tibet University abstimmen.",
      "fr": "À Lhassa, prévoyez un délai supplémentaire pour l’autorisation d’entrée au Tibet, la visite médicale et le titre de séjour ; coordonnez-vous avec le bureau international de Tibet University avant de réserver votre vol.",
      "es": "En Lasa, prevé margen adicional para el permiso de entrada al Tíbet, el reconocimiento médico y el permiso de residencia; coordínate con la oficina internacional de Tibet University antes de comprar vuelos."
    }
  },
  {
    "slug": "shanghai-lixin-university-of-accounting-and-finance",
    "livingMin": 3200,
    "livingMax": 5500,
    "dormRating": 4,
    "offCampusRisk": true,
    "englishScore": 4,
    "sources": 14,
    "breakdown": {
      "en": "Rough planning range for dorm or shared rent, food and local transport in Shanghai; an estimate, not an official fee. Dorm prices vary by room type and campus, so confirm with Shanghai Lixin University of Accounting and Finance.",
      "zh": "上海宿舍或合租、餐饮与市内交通的大致预算区间，仅为估算而非官方收费；宿舍价格因房型与校区而异，请向上海立信会计金融学院核实。",
      "ru": "Ориентировочный бюджет на общежитие или аренду, питание и транспорт (Шанхай); это оценка, а не официальный тариф. Цены на общежитие зависят от типа комнаты и кампуса — уточняйте в международном офисе (Шанхайский университет бухгалтерского учёта и финансов Лисинь).",
      "de": "Grobe Planungsspanne für Wohnheim oder WG-Miete, Essen und Nahverkehr in Schanghai; eine Schätzung, keine offizielle Gebühr. Wohnheimpreise hängen von Zimmertyp und Campus ab – bitte bei Shanghai Lixin University of Accounting and Finance bestätigen.",
      "fr": "Fourchette indicative pour le logement (résidence ou colocation), les repas et les transports locaux à Shanghai ; simple estimation, pas un tarif officiel. Les prix des résidences varient selon la chambre et le campus — à confirmer auprès de Shanghai Lixin University of Accounting and Finance.",
      "es": "Rango orientativo para residencia o piso compartido, comida y transporte local en Shanghái; es una estimación, no una tarifa oficial. Los precios de residencia varían según habitación y campus: confirma con Shanghai Lixin University of Accounting and Finance."
    },
    "dormSummary": {
      "en": "Shanghai Lixin University of Accounting and Finance typically offers on-campus housing for international students through its international office, but availability, room types and prices vary by campus and degree level. Campuses to check: Songjiang and Pudong. If you live off campus, register your address with the local police within 24 hours of moving in.",
      "zh": "上海立信会计金融学院通常通过国际交流部门为国际学生提供校内住宿，但房源、房型与价格因校区和学历层次而异。需核对的校区：松江、浦东。若在校外租住，请在入住后 24 小时内到当地派出所办理住宿登记。",
      "ru": "Вуз «Шанхайский университет бухгалтерского учёта и финансов Лисинь» обычно предоставляет иностранным студентам общежитие через международный офис, но наличие мест, типы комнат и цены зависят от кампуса и уровня обучения. Проверьте кампусы: Сунцзян и Пудун. При проживании вне кампуса зарегистрируйте адрес в местной полиции в течение 24 часов после заселения.",
      "de": "Shanghai Lixin University of Accounting and Finance bietet internationalen Studierenden in der Regel Wohnheimplätze über das International Office an; Verfügbarkeit, Zimmertypen und Preise hängen von Campus und Abschluss ab. Zu prüfende Campi: Songjiang und Pudong. Wer außerhalb des Campus wohnt, muss die Adresse binnen 24 Stunden nach Einzug bei der Polizei melden.",
      "fr": "Shanghai Lixin University of Accounting and Finance propose en général un logement sur le campus aux étudiants internationaux via son bureau international ; disponibilité, types de chambres et prix varient selon le campus et le niveau d’études. Campus à vérifier : Songjiang et Pudong. Si vous vivez hors campus, déclarez votre adresse à la police locale dans les 24 heures suivant l’emménagement.",
      "es": "Shanghai Lixin University of Accounting and Finance suele ofrecer alojamiento en el campus a estudiantes internacionales a través de su oficina internacional, pero la disponibilidad, los tipos de habitación y los precios varían según el campus y el nivel de estudios. Campus a comprobar: Songjiang y Pudong. Si vives fuera del campus, registra tu dirección en la policía local en las 24 horas siguientes a la mudanza."
    },
    "watchOut": {
      "en": "Shanghai Lixin University of Accounting and Finance publishes official international-student prospectuses and program catalogues; treat those documents, not agent websites, as the source for program language, duration and tuition.",
      "zh": "上海立信会计金融学院会发布官方国际学生招生简章与项目目录；项目授课语言、学制与学费请以这些官方文件为准，而非中介网站。",
      "ru": "Шанхайский университет бухгалтерского учёта и финансов Лисинь публикует официальные брошюры и каталоги программ для иностранных студентов; язык, срок и стоимость обучения берите из них, а не с сайтов посредников.",
      "de": "Shanghai Lixin University of Accounting and Finance veröffentlicht offizielle Prospekte und Programmkataloge für internationale Studierende; maßgeblich für Sprache, Dauer und Gebühren sind diese Dokumente, nicht Vermittlerseiten.",
      "fr": "Shanghai Lixin University of Accounting and Finance publie des brochures et catalogues officiels pour étudiants internationaux ; ce sont eux, et non les sites d’agents, qui font foi pour la langue, la durée et les frais.",
      "es": "Shanghai Lixin University of Accounting and Finance publica folletos y catálogos oficiales para estudiantes internacionales; esos documentos, y no las webs de agentes, son la fuente para idioma, duración y matrícula."
    },
    "dormWindow": {
      "en": "On-campus room reservation at Shanghai Lixin University of Accounting and Finance typically opens online or via the international office before orientation once admission and visa documents are issued; confirm the exact booking window and deposit rules directly with the university.",
      "zh": "上海立信会计金融学院的校内宿位通常在录取与签证文件签发后、报到前通过线上系统或国际处开放预订，具体开放时段与押金要求请以学校官方通知为准。",
      "ru": "Бронирование мест в общежитии вуза «Шанхайский университет бухгалтерского учёта и финансов Лисинь» обычно открывается онлайн или через международный офис перед ориентационной неделей после оформления визовых документов; точные сроки и правила депозита уточняйте в вузе.",
      "de": "Die Wohnheimreservierung an der Shanghai Lixin University of Accounting and Finance öffnet in der Regel vor der Orientierungswoche nach Ausstellung der Zulassungs- und Visumsunterlagen; genaue Fristen und Kautionsregeln bitte direkt bei der Universität prüfen.",
      "fr": "La réservation en résidence universitaire à Shanghai Lixin University of Accounting and Finance ouvre généralement avant la rentrée, une fois les documents d’admission et de visa émis ; confirmez les dates exactes et les conditions de caution auprès de l’université.",
      "es": "La reserva de residencia en Shanghai Lixin University of Accounting and Finance suele abrirse antes de la orientación, una vez emitidos los documentos de admisión y visado; confirma las fechas exactas y las normas de depósito con la universidad."
    },
    "supervisorOutreachNorms": {
      "en": "Known strengths include accounting, finance, business and economics. For master’s and doctoral supervisor outreach, send a concise CV, academic transcripts, and a 1-page research summary aligned with a faculty lab or group. Programs in our catalogue: 6 (English-taught: 4).",
      "zh": "重点学科包括会计、金融、商科、经济学。硕博申请套磁建议向目标课题组导师发送简洁简历、成绩单及一页左右契合其研究方向的研究设想。本站目录收录项目：6 个（英文授课：4 个）。",
      "ru": "Сильные направления: бухгалтерский учёт, финансы, бизнес и экономика. При обращении к научным руководителям приложите краткое резюме, выписку оценок и план исследования на 1 страницу по тематике группы. В нашем каталоге программ: 6 (на английском: 4).",
      "de": "Stärken: Rechnungswesen, Finanzen, Betriebswirtschaft und Wirtschaftswissenschaften. Für die Betreuersuche bei Master/Promotion empfiehlt sich ein kurzer Lebenslauf, Notenspiegel und ein 1-seitiges Forschungsexposé passend zum Lehrstuhl. Programme in unserem Katalog: 6 (englischsprachig: 4).",
      "fr": "Points forts : comptabilité, finance, gestion et économie. Pour contacter un directeur de recherche, joignez CV concis, relevés de notes et résumé de projet d’une page aligné sur le laboratoire. Programmes dans notre catalogue : 6 (en anglais : 4).",
      "es": "Áreas fuertes: contabilidad, finanzas, empresa y economía. Para contactar tutores de máster o doctorado, envía un CV breve, expediente académico y un resumen de investigación de una página acorde al grupo. Programas en nuestro catálogo: 6 (en inglés: 4)."
    },
    "scholarshipTrap": {
      "en": "Annual reviews for CSC, provincial, and university scholarships at Shanghai Lixin University of Accounting and Finance check passed credits, attendance, and supervisor sign-off; verify whether Chinese-proficiency milestones apply to your track.",
      "zh": "上海立信会计金融学院的 CSC、省市政府及校级奖学金通常每年评审一次，考核课程学分、出勤率及导师评价，并注意核实所读项目是否设有汉语水平达标要求。",
      "ru": "Ежегодная проверка по стипендиям CSC, провинции и вуза в «Шанхайский университет бухгалтерского учёта и финансов Лисинь» оценивает сданные кредиты, посещаемость и отзыв научрука; уточните, требуются ли для вашей программы пороговые баллы HSK.",
      "de": "Jährliche Prüfungen für CSC-, Provinz- und Hochschulstipendien an der Shanghai Lixin University of Accounting and Finance kontrollieren bestandene Credits, Anwesenheit und Betreuervotum; prüfen Sie zudem etwaige HSK-Meilensteine.",
      "fr": "Les révisions annuelles des bourses CSC, provinciales et universitaires à Shanghai Lixin University of Accounting and Finance contrôlent crédits validés, assiduité et avis du directeur ; vérifiez si des paliers de chinois (HSK) s’appliquent.",
      "es": "Las revisiones anuales de becas CSC, provinciales y propias en Shanghai Lixin University of Accounting and Finance evalúan créditos aprobados, asistencia y aval del tutor; confirma si tu programa exige hitos de idioma chino."
    },
    "adminBottlenecks": {
      "en": "Orientation week at Shanghai Lixin University of Accounting and Finance in Shanghai centres on enrollment verification, medical-check clearance, SIM/bank card setup, and residence-permit filing; keep passport and JW201/JW202 originals accessible during the first fortnight.",
      "zh": "上海的上海立信会计金融学院迎新周主要围绕报到核验、入境体检、银行卡与手机卡办理及居留许可申报展开；入学前两周请妥善随身携带护照与 JW201/JW202 原件。",
      "ru": "В первую неделю в вузе «Шанхайский университет бухгалтерского учёта и финансов Лисинь» (Шанхай) проходят регистрация, медосмотр, оформление SIM-карты/банковской карты и подача на учебный ВНЖ; держите оригиналы паспорта и формы JW201/JW202 под рукой.",
      "de": "Die Orientierungswoche an der Shanghai Lixin University of Accounting and Finance in Schanghai umfasst Immatrikulation, Gesundheitscheck, SIM-/Bankkonto und Beantragung der Aufenthaltserlaubnis; Pass und JW201/JW202-Originale griffbereit halten.",
      "fr": "La semaine de rentrée à Shanghai Lixin University of Accounting and Finance (Shanghai) porte sur l’inscription, la visite médicale, l’ouverture de ligne/compte bancaire et la demande de titre de séjour ; gardez passeport et JW201/JW202 originaux à portée.",
      "es": "La semana de orientación en Shanghai Lixin University of Accounting and Finance (Shanghái) se centra en matrícula, reconocimiento médico, tarjeta SIM/bancaria y trámite de residencia; ten a mano el pasaporte y los originales JW201/JW202."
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
