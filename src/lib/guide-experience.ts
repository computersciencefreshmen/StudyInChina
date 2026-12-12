import type { LocalizedText } from '@/lib/data/types'

export type GuideChapter = {
  id: string
  title: LocalizedText
  introduction: LocalizedText
  items: LocalizedText[]
}

export type GuideOfficialSource = {
  title: LocalizedText
  publisher: LocalizedText
  url: string
  checkedAt: string
}

export type GuideFaq = {
  question: LocalizedText
  answer: LocalizedText
}

export type GuideRelatedLink = {
  title: LocalizedText
  description: LocalizedText
  path: string
}

export type GuideEnhancement = {
  updatedAt: string
  readTimeMinutes: number
  chapters: GuideChapter[]
  sources: GuideOfficialSource[]
  faq: GuideFaq[]
  relatedLinks: GuideRelatedLink[]
}

const t = (en: string, zh: string, ru: string): LocalizedText => ({ en, zh, ru })

const chooseAProgram: GuideEnhancement = {
  updatedAt: '2026-08-08',
  readTimeMinutes: 12,
  chapters: [
    {
      id: 'define-your-fit',
      title: t('Define your non-negotiables', '先定义不可妥协的条件', 'Определите обязательные условия'),
      introduction: t('A useful shortlist begins with your constraints, not a ranking table.', '有效的选校清单应从个人条件开始，而不是从排名表开始。', 'Полезный список начинается с ваших условий, а не с рейтинга.'),
      items: [
        t('Write down one degree level, two or three academic fields and every teaching language in which you can complete assessed work.', '写下一个目标学位层次、两到三个学科方向，以及你能够完成课程考核的授课语言。', 'Запишите уровень обучения, два-три направления и языки, на которых вы сможете выполнять учебные задания.'),
        t('Set an annual ceiling that includes tuition, application fees, housing, insurance, travel and daily life—not tuition alone.', '设定包含学费、申请费、住宿、保险、交通和生活费的年度预算上限，而不是只看学费。', 'Установите годовой бюджет с учётом обучения, сборов, жилья, страховки, поездок и повседневных расходов.'),
        t('Mark the earliest date when your passport, diploma, transcripts, language result and recommendations can be ready.', '标出护照、学历证明、成绩单、语言成绩和推荐信最早可以准备完成的日期。', 'Отметьте, когда будут готовы паспорт, диплом, выписка оценок, языковой сертификат и рекомендации.'),
      ],
    },
    {
      id: 'confirm-international-access',
      title: t('Confirm that international applicants can use the route', '确认该渠道真正面向国际申请人', 'Убедитесь, что маршрут открыт иностранцам'),
      introduction: t('A domestic course catalogue proves that a subject exists; it does not prove that an international applicant can apply.', '国内生培养目录只能证明专业存在，并不能证明国际学生可以申请。', 'Внутренний каталог подтверждает существование программы, но не доступность для иностранцев.'),
      items: [
        t('Start from the university’s official international admissions domain or international-student office, then follow its program-level links.', '从大学国际招生官网或国际学生办公室页面进入，再沿着链接找到项目级页面。', 'Начинайте с официального сайта международного приёма и переходите по ссылкам на конкретную программу.'),
        t('Look for an explicit degree, intake, applicant category and application route. Treat exchange-only, nominated or group-only routes separately.', '确认页面明确写出学位、入学季、申请人类别和申请渠道；交换、校际推荐或团体渠道要单独判断。', 'Ищите явные сведения о степени, наборе, категории заявителя и маршруте подачи; обменные и номинационные маршруты рассматривайте отдельно.'),
        t('Separate program identity from the annual admission cycle. A valid program can remain visible while its next deadline is not yet announced.', '把项目本身与年度招生周期分开：项目可以继续存在，但下一轮截止日期可能尚未公布。', 'Отделяйте саму программу от ежегодного набора: программа может существовать, даже если новый срок ещё не объявлен.'),
      ],
    },
    {
      id: 'compare-like-for-like',
      title: t('Compare like with like', '使用同一口径比较', 'Сравнивайте одинаковые параметры'),
      introduction: t('Build one comparison row per official fact so a missing value stays visible instead of becoming a guess.', '每个官方事实对应一列，让缺失信息保持可见，而不是被猜测值填满。', 'Сведите официальные факты в одинаковые столбцы, не заменяя пробелы догадками.'),
      items: [
        t('Compare degree, faculty, teaching language, duration, campus and qualification—not title alone.', '比较学位、院系、授课语言、学制、校区和最终资格，而不只比较项目名称。', 'Сравнивайте степень, факультет, язык, длительность, кампус и квалификацию, а не только название.'),
        t('Record tuition with its billing period and academic year. “30,000 CNY” can mean per semester, year or whole program.', '记录学费时同时记录计费周期和学年；“30,000 元”可能指每学期、每学年或整个项目。', 'Записывайте стоимость вместе с периодом и учебным годом: сумма может относиться к семестру, году или всей программе.'),
        t('For research degrees, check supervisor or faculty fit and proposal requirements before treating a route as realistic.', '申请研究型学位时，应先核对导师或院系匹配度以及研究计划要求，再判断项目是否现实。', 'Для исследовательских степеней заранее проверьте научного руководителя, факультет и требования к проекту.'),
      ],
    },
    {
      id: 'build-a-balanced-portfolio',
      title: t('Build a balanced application portfolio', '建立有梯度的申请组合', 'Соберите сбалансированный портфель'),
      introduction: t('The purpose of tiers is risk control, not predicting an admission decision.', '分档的目的在于控制风险，而不是预测录取结果。', 'Уровни нужны для управления риском, а не для предсказания решения.'),
      items: [
        t('Use ambitious, well-matched and more conservative tiers based on published eligibility—not reputation alone.', '根据公开的申请资格划分冲刺、匹配和相对稳妥档，而不是只看学校声誉。', 'Разделите варианты на амбициозные, подходящие и более надёжные по опубликованным требованиям, а не только по престижу.'),
        t('Keep enough geographic and cost diversity that one city, deadline or funding decision cannot collapse the whole plan.', '保持城市和费用结构的多样性，避免一个城市、一个截止日或一次奖学金结果让整个计划失效。', 'Разнообразьте города и стоимость, чтобы один срок или отказ в финансировании не разрушил весь план.'),
        t('Track admission and scholarship routes separately; they may use different portals, documents and deadlines.', '分别跟进入学申请与奖学金申请；两者可能使用不同系统、材料和截止日期。', 'Отслеживайте поступление и стипендию отдельно: порталы, документы и сроки могут различаться.'),
      ],
    },
    {
      id: 'final-source-check',
      title: t('Run a final source check before submitting', '提交前完成最后一次来源核验', 'Проведите финальную проверку источников'),
      introduction: t('Your saved comparison is a working record; the official application system is the final authority.', '保存的比较表只是工作记录，最终仍以官方申请系统为准。', 'Ваша таблица — рабочая запись; окончательным источником остаётся официальная система.'),
      items: [
        t('Save the official URL, page title, academic year and date checked beside every deadline, fee and requirement.', '在每个截止日期、费用和要求旁保存官方网址、页面标题、学年和检查日期。', 'Сохраняйте официальный URL, заголовок, учебный год и дату проверки рядом с каждым сроком, сбором и требованием.'),
        t('Re-open every source shortly before payment or submission, especially if the page was a PDF or an older cycle.', '付款或提交前再次打开每个来源，尤其是 PDF 或旧年度页面。', 'Перед оплатой и подачей снова откройте каждый источник, особенно PDF и страницы прошлых циклов.'),
        t('If two official pages conflict, do not average them. Ask the international admissions office which notice governs your route.', '如果两个官方页面冲突，不要自行折中；应向国际招生办公室确认哪个公告适用于你的渠道。', 'Если официальные страницы противоречат друг другу, не усредняйте данные — уточните применимый документ у международной приёмной.'),
      ],
    },
  ],
  sources: [
    {
      title: t('Application for Studying in China', '来华留学申请说明', 'Подача на обучение в Китае'),
      publisher: t('Ministry of Education of the People’s Republic of China', '中华人民共和国教育部', 'Министерство образования КНР'),
      url: 'https://en.moe.gov.cn/Cooperation_Exchanges/201506/t20150626_191374.html',
      checkedAt: '2026-08-08',
    },
    {
      title: t('Chinese Government Scholarship online application guide', '中国政府奖学金网上申请操作指南', 'Инструкция по онлайн-заявке на стипендию правительства Китая'),
      publisher: t('China Scholarship Council / Campus China', '国家留学基金管理委员会 / 留学中国', 'China Scholarship Council / Campus China'),
      url: 'https://campuschina.org/Upload/file/20240408/20240408111909_5912.pdf',
      checkedAt: '2026-08-08',
    },
    {
      title: t('International undergraduate admissions', '国际本科生招生官网', 'Международный приём на бакалавриат'),
      publisher: t('Tsinghua University', '清华大学', 'Университет Цинхуа'),
      url: 'https://international.join-tsinghua.edu.cn/',
      checkedAt: '2026-08-08',
    },
  ],
  faq: [
    {
      question: t('Is a university ranking enough to choose a program?', '大学排名足以决定项目吗？', 'Достаточно ли рейтинга для выбора?'),
      answer: t('No. Rankings can help with discovery, but international eligibility, curriculum, language, current cycle, total cost and official application route determine whether an option is usable.', '不够。排名可用于发现学校，但国际生资格、课程、语言、当前招生周期、总成本和官方渠道才决定项目是否可申请。', 'Нет. Рейтинг помогает искать, но пригодность определяют доступность для иностранцев, содержание, язык, текущий набор, стоимость и официальный маршрут.'),
    },
    {
      question: t('Does a program page prove that applications are open now?', '项目页面能证明现在开放申请吗？', 'Доказывает ли страница программы, что приём открыт?'),
      answer: t('Not by itself. Confirm a current academic year, intake, opening date and deadline on the official admissions notice or system.', '不能。还需在官方招生公告或系统中确认当前学年、入学季、开放日期和截止日期。', 'Нет. Нужны текущий учебный год, набор, дата открытия и срок на официальной странице или в системе.'),
    },
    {
      question: t('What should I do when tuition or a deadline is missing?', '学费或截止日期缺失时怎么办？', 'Что делать, если нет стоимости или срока?'),
      answer: t('Keep the field unknown, open the official admissions route and contact the university if the decision cannot wait. Do not copy a value from another program or year.', '保持“尚未公布”，打开官方招生渠道；若无法等待，应联系学校。不要套用其他项目或年份的数据。', 'Оставьте поле неизвестным, проверьте официальный маршрут и при необходимости свяжитесь с вузом. Не переносите данные из другой программы или года.'),
    },
    {
      question: t('How many applications should I submit?', '应该申请多少个项目？', 'Сколько заявок подавать?'),
      answer: t('There is no universal number. Choose a workload you can document carefully, afford and submit on time while preserving a genuine range of academic and financial outcomes.', '没有通用数量。应选择自己能认真准备材料、承担费用并按时提交的规模，同时保持学术和费用层面的选择空间。', 'Универсального числа нет. Выберите объём, который сможете качественно подготовить, оплатить и подать вовремя, сохранив разнообразие вариантов.'),
    },
  ],
  relatedLinks: [
    { title: t('Compare programs', '比较项目', 'Сравнить программы'), description: t('Filter by level, field, language and published dates.', '按学位、学科、语言和已公布日期筛选。', 'Фильтруйте по уровню, направлению, языку и датам.'), path: 'programs' },
    { title: t('Explore universities', '探索大学', 'Смотреть университеты'), description: t('Review institutions by city, region and academic field.', '按城市、区域和学科了解高校。', 'Смотрите вузы по городу, региону и направлению.'), path: 'universities' },
    { title: t('Check scholarships', '查看奖学金', 'Проверить стипендии'), description: t('Keep funding routes separate from admission routes.', '分别规划奖学金与入学申请渠道。', 'Отслеживайте финансирование отдельно от поступления.'), path: 'scholarships' },
    { title: t('Read the data policy', '阅读数据政策', 'Прочитать политику данных'), description: t('Understand source, freshness and unknown-value rules.', '了解来源、时效和未知值处理原则。', 'Узнайте правила источников, актуальности и неизвестных значений.'), path: 'data-policy' },
  ],
}

const visaAndArrival: GuideEnhancement = {
  updatedAt: '2026-08-08',
  readTimeMinutes: 14,
  chapters: [
    {
      id: 'follow-the-right-authority',
      title: t('Follow the right authority in the right order', '按正确顺序核对主管机构', 'Проверяйте органы в правильном порядке'),
      introduction: t('Visa and arrival rules depend on your circumstances and place of application, so one generic checklist is never final.', '签证和入境规则取决于个人情况与申请地点，因此通用清单不能替代最终要求。', 'Визовые правила зависят от обстоятельств и места подачи, поэтому общий список не бывает окончательным.'),
      items: [
        t('First read the admission package and arrival instructions issued by your university for your intake.', '先阅读大学针对当前入学季发出的录取材料与报到说明。', 'Сначала изучите пакет зачисления и инструкции вуза для вашего набора.'),
        t('Then check the Chinese embassy, consulate or authorized visa centre responsible for the place where you legally apply.', '再核对负责你合法申请所在地的中国使领馆或授权签证中心。', 'Затем проверьте требования посольства, консульства или уполномоченного визового центра по месту законной подачи.'),
        t('After entry, follow the university and local exit-entry administration; rules for a visa application abroad and residence formalities in China are different stages.', '入境后听从学校和当地出入境管理部门指引；境外签证申请与境内居留手续是两个阶段。', 'После въезда следуйте инструкциям вуза и местной миграционной службы: зарубежная виза и оформление проживания — разные этапы.'),
      ],
    },
    {
      id: 'understand-x1-and-x2',
      title: t('Understand the X1 / X2 distinction', '理解 X1 与 X2 的区别', 'Поймите различие X1 и X2'),
      introduction: t('Official consular guidance generally distinguishes study longer than 180 days from study of 180 days or less.', '官方领事指引通常以超过 180 天和不超过 180 天区分长期与短期学习。', 'Официальные консульские инструкции обычно разделяют обучение свыше 180 дней и до 180 дней включительно.'),
      items: [
        t('X1 is generally for study longer than 180 days; X2 is generally for study of no more than 180 days. Confirm the category with your responsible mission.', 'X1 通常适用于超过 180 天的学习，X2 通常适用于不超过 180 天的学习；最终应向负责使领馆确认。', 'X1 обычно предназначена для обучения свыше 180 дней, X2 — до 180 дней включительно; подтвердите категорию в своей миссии.'),
        t('Use the admission notice and study-in-China confirmation documents exactly as your university and mission instruct; names and required originals can vary by route.', '按照大学和使领馆说明使用录取通知书及来华学习确认材料；不同渠道对材料名称和原件要求可能不同。', 'Используйте письмо о зачислении и подтверждения строго по инструкциям вуза и миссии; требования к оригиналам различаются.'),
        t('Do not buy non-refundable travel solely because an application was submitted. Wait for the issued visa and university arrival window.', '不要仅因已经提交签证申请就购买不可退改的行程；应等待签证签发并确认学校报到时间。', 'Не покупайте невозвратные билеты только на основании поданной заявки; дождитесь визы и окна прибытия вуза.'),
      ],
    },
    {
      id: 'prepare-and-protect-documents',
      title: t('Prepare—and protect—your document set', '准备并保护好材料', 'Подготовьте и защитите документы'),
      introduction: t('Keep an orderly travel file without sending sensitive documents through unofficial channels.', '建立清晰的行前材料档案，同时避免通过非官方渠道发送敏感文件。', 'Соберите упорядоченный комплект, не отправляя чувствительные документы по неофициальным каналам.'),
      items: [
        t('Follow the current mission checklist for passport validity, forms, photographs, admission documents and any country-specific evidence.', '按照负责使领馆的当期清单准备护照有效期、申请表、照片、录取材料和当地附加证明。', 'Следуйте актуальному списку миссии по паспорту, анкетам, фото, документам о зачислении и местным подтверждениям.'),
        t('Carry secure paper and encrypted digital copies of the documents your university tells you to bring; keep originals in hand luggage.', '按学校要求准备纸质与加密电子副本，并把重要原件放在随身行李中。', 'Возьмите бумажные и защищённые цифровые копии по списку вуза, а оригиналы держите в ручной клади.'),
        t('Upload passports, health records and financial evidence only to the official system named by the university, mission or authority.', '只向大学、使领馆或主管机构明确指定的官方系统上传护照、健康或财务材料。', 'Загружайте паспорт, медицинские и финансовые документы только в официальную систему, указанную вузом или органом.'),
      ],
    },
    {
      id: 'plan-the-arrival-window',
      title: t('Plan the arrival window, not just the flight', '规划完整报到窗口，而不只是航班', 'Планируйте окно прибытия, а не только рейс'),
      introduction: t('Your arrival plan should connect border entry, transport, accommodation and university registration.', '抵达计划应把入境、交通、住宿和学校报到连接起来。', 'План прибытия должен связывать въезд, транспорт, жильё и регистрацию в вузе.'),
      items: [
        t('Confirm the permitted registration dates, airport or station guidance, campus address and whom to contact outside office hours.', '确认允许报到的日期、机场或车站指引、校区地址以及非办公时间的联系人。', 'Уточните даты регистрации, маршрут из аэропорта или вокзала, адрес кампуса и контакт вне рабочих часов.'),
        t('Keep the university address and accommodation confirmation available offline in Chinese and English.', '离线保存中英文学校地址与住宿确认信息。', 'Храните офлайн адрес вуза и подтверждение жилья на китайском и английском.'),
        t('Do not assume early arrival guarantees dormitory access. Confirm check-in dates and temporary accommodation before travel.', '不要假设提前抵达就能入住宿舍；出发前应确认入住日期和临时住宿安排。', 'Не считайте, что ранний приезд гарантирует общежитие; заранее уточните заселение и временное жильё.'),
      ],
    },
    {
      id: 'complete-post-entry-formalities',
      title: t('Complete post-entry formalities promptly', '及时完成入境后手续', 'Быстро оформите процедуры после въезда'),
      introduction: t('Accommodation registration and a student residence permit are time-sensitive legal processes, not optional campus administration.', '住宿登记和学习类居留许可属于有时限的法律手续，并非可选的校内流程。', 'Регистрация проживания и студенческий вид на жительство — срочные юридические процедуры, а не факультативная формальность.'),
      items: [
        t('Hotels normally register guests. For a non-hotel residence, official law requires the foreigner or host to register with local public security within 24 hours; use the current local process.', '酒店通常代为登记；入住非酒店住所时，法律要求外国人或留宿人在 24 小时内向当地公安机关办理登记，应使用当地当期流程。', 'Гостиницы обычно регистрируют гостей. При проживании не в гостинице закон требует регистрации иностранца или принимающей стороны в местной полиции в течение 24 часов.'),
        t('Official NIA guidance says an X1 holder whose visa requires a residence permit should apply locally within 30 days after entry; follow the university’s appointment and document instructions.', '国家移民管理局指引说明，需要办理居留许可的 X1 持有人应在入境后 30 日内向当地部门申请，并按学校预约与材料要求办理。', 'По руководству NIA владелец X1, которому нужен вид на жительство, должен обратиться по месту проживания в течение 30 дней после въезда.'),
        t('Online accommodation registration introduced in 2026 began as a pilot in selected regions. Check whether the service covers your address instead of assuming nationwide availability.', '2026 年推出的线上住宿登记最初仅在部分地区试点；应确认你的住址是否已覆盖，不要假设全国均可使用。', 'Онлайн-регистрация проживания, запущенная в 2026 году, началась как пилот в отдельных регионах; проверьте доступность по адресу.'),
      ],
    },
    {
      id: 'protect-your-status',
      title: t('Protect your status throughout the semester', '在整个学期维护合法身份', 'Сохраняйте законный статус весь семестр'),
      introduction: t('Record expiry dates and ask before changing study, address, work or internship arrangements.', '记录证件到期日，并在改变学习、住址、工作或实习安排前咨询主管部门。', 'Записывайте сроки действия и консультируйтесь до изменения учёбы, адреса, работы или стажировки.'),
      items: [
        t('Calendar passport, visa or residence-permit expiry dates and the university’s renewal preparation window.', '把护照、签证或居留许可到期日以及学校建议的续办准备时间加入日历。', 'Занесите в календарь сроки паспорта, визы или вида на жительство и период подготовки продления.'),
        t('Report address or passport changes through the process specified by the university and local authority.', '按学校和当地主管部门规定的流程申报住址或护照变更。', 'Сообщайте об изменении адреса или паспорта по процедуре вуза и местного органа.'),
        t('A student residence permit does not automatically authorize off-campus work or internships; obtain the school approval and required permit remark before starting.', '学习类居留许可并不自动允许校外工作或实习；开始前应取得学校同意并办理所需加注。', 'Студенческий вид на жительство не даёт автоматического права на работу или стажировку; сначала нужны одобрение вуза и требуемая отметка.'),
      ],
    },
  ],
  sources: [
    {
      title: t('X1 & X2 visa guidance', 'X1 与 X2 签证指引', 'Руководство по визам X1 и X2'),
      publisher: t('Embassy of the People’s Republic of China', '中华人民共和国驻外使馆', 'Посольство Китайской Народной Республики'),
      url: 'https://pg.china-embassy.gov.cn/eng/lsyw/lsfw/202411/t20241118_11528046.htm',
      checkedAt: '2026-08-08',
    },
    {
      title: t('Service guide on issuance of residence permits for foreigners', '外国人居留证件签发服务指南', 'Руководство по выдаче вида на жительство иностранцам'),
      publisher: t('National Immigration Administration', '国家移民管理局', 'Государственное управление по делам миграции'),
      url: 'https://en.nia.gov.cn/n147423/n147478/n147715/c158270/content.html',
      checkedAt: '2026-08-08',
    },
    {
      title: t('Online accommodation registration policy interpretation', '外国人住宿登记网上办理政策解读', 'Разъяснение онлайн-регистрации проживания'),
      publisher: t('National Immigration Administration', '国家移民管理局', 'Государственное управление по делам миграции'),
      url: 'https://en.nia.gov.cn/n147418/n147463/c197328/content.html',
      checkedAt: '2026-08-08',
    },
    {
      title: t('Exit and Entry Administration Law of the People’s Republic of China', '中华人民共和国出境入境管理法', 'Закон КНР об управлении въездом и выездом'),
      publisher: t('National Immigration Administration', '国家移民管理局', 'Государственное управление по делам миграции'),
      url: 'https://en.nia.gov.cn/n147418/n147458/c155978/content.html',
      checkedAt: '2026-08-08',
    },
  ],
  faq: [
    {
      question: t('Is X1 always the right visa for a degree program?', '学位项目一定申请 X1 吗？', 'Всегда ли для программы нужна X1?'),
      answer: t('X1 is generally for study longer than 180 days, but the responsible Chinese mission and your university determine the documents for your case. Follow their current instructions.', 'X1 通常适用于超过 180 天的学习，但具体材料由负责使领馆和大学根据个人情况确定，应以当期说明为准。', 'X1 обычно используется при обучении свыше 180 дней, но документы определяют ответственная миссия и вуз. Следуйте актуальным инструкциям.'),
    },
    {
      question: t('Can I complete every arrival formality online?', '所有入境后手续都能在线办理吗？', 'Можно ли оформить всё после въезда онлайн?'),
      answer: t('Do not assume so. The NIA online accommodation service began with selected pilot regions, while residence-permit procedures and university registration remain locally administered.', '不能这样假设。线上住宿登记最初只覆盖部分试点地区，居留许可和学校报到仍按当地流程办理。', 'Не рассчитывайте на это. Онлайн-регистрация жилья начиналась в пилотных регионах, а вид на жительство и регистрация в вузе оформляются локально.'),
    },
    {
      question: t('Does a hotel registration complete my university registration?', '酒店登记等于学校报到吗？', 'Регистрация в гостинице заменяет регистрацию в вузе?'),
      answer: t('No. Accommodation registration, university enrolment and residence-permit formalities are separate processes, even when the university helps coordinate them.', '不等于。住宿登记、学校报到和居留许可是不同流程，即使学校协助办理也不能混为一谈。', 'Нет. Регистрация проживания, зачисление в вузе и вид на жительство — отдельные процедуры.'),
    },
    {
      question: t('Can I work or intern on a student residence permit?', '持学习类居留许可可以工作或实习吗？', 'Можно ли работать по студенческому виду на жительство?'),
      answer: t('Not automatically. NIA guidance requires university approval and a residence-permit remark for authorized off-campus part-time work or an internship. Confirm locally before starting.', '不能自动获得资格。国家移民管理局指引要求校外勤工助学或实习先取得学校同意，并在居留许可上加注；开始前应向当地确认。', 'Не автоматически. По правилам NIA нужны одобрение вуза и отметка в виде на жительство; уточните всё до начала.'),
    },
  ],
  relatedLinks: [
    { title: t('Prepare application documents', '准备申请材料', 'Подготовить документы'), description: t('Build a privacy-conscious document checklist.', '建立注重隐私的材料清单。', 'Соберите безопасный список документов.'), path: 'guides/application-documents' },
    { title: t('Explore student cities', '探索留学城市', 'Смотреть студенческие города'), description: t('Compare university locations before planning arrival.', '规划抵达前先了解大学所在城市。', 'Изучите города до планирования прибытия.'), path: 'cities' },
    { title: t('Read the privacy policy', '阅读隐私政策', 'Прочитать политику конфиденциальности'), description: t('See what this platform never asks applicants to upload.', '了解本站不会要求申请人上传哪些材料。', 'Узнайте, какие данные платформа никогда не запрашивает.'), path: 'privacy' },
  ],
}

const professorOutreachTemplates: GuideEnhancement = {
  updatedAt: '2026-12-12',
  readTimeMinutes: 16,
  chapters: [
    {
      id: 'outreach-formula-and-attachments',
      title: t('Subject-line formula and attachment rules', '套磁邮件标题公式与附件规范', 'Формула темы письма и правила вложений'),
      introduction: t(
        'Chinese supervisors receive hundreds of generic messages during Dec–Mar. Personalizing the research link and keeping attachments light triples reply rates.',
        '每年 12 月至次年 3 月，中国高校导师会收到海量群发套磁信。精准对应教授近期论文并控制附件体积，是获得回复的关键。',
        'В декабре–марте китайские научные руководители получают сотни шаблонных писем. Конкретная ссылка на свежие публикации лаборатории и лёгкие PDF кратно повышают шанс ответа.',
      ),
      items: [
        t(
          'Subject Formula: Prospective CSC 2027 [PhD/Master] Applicant — [Your Name, Degree, GPA] — Research Alignment: [Exact Lab Topic / Paper Keyword].',
          '标题公式：Prospective CSC 2027 [PhD/Master] Applicant — [姓名/毕业院校/GPA] — Research Alignment: [教授实验室方向/论文关键词]。',
          'Формула темы: Prospective CSC 2027 [PhD/Master] Applicant — [Имя, диплом, GPA] — Research Alignment: [тема лаборатории / статьи].',
        ),
        t(
          'Include a 4-paragraph email body (under 220 words): (1) Academic background + scholarship track; (2) Specific citation of 2 papers from 2024–2026 by the professor; (3) Concrete skill/method you bring; (4) Polite request for a brief 10-minute video chat or supervision availability check.',
          '正文控制在 220 词以内分 4 段：（1）个人学历背景与拟申请奖学金通道；（2）准确引用教授 2024–2026 年的两篇论文及方法切入点；（3）你的核心科研工具/实验技能；（4）礼貌询问是否招收 2027 级新生或能否约 10 分钟线上简短沟通。',
          'Текст до 220 слов в 4 абзацах: (1) образование и трек (CSC / вуз); (2) точная ссылка на 2 работы профессора 2024–2026 гг.; (3) ваши методы и инструменты; (4) вежливый запрос о наличии мест на 2027 год.',
        ),
        t(
          'Attach ONLY two PDF files named clearly: [YourName]_Academic_CV.pdf (1 page) and [YourName]_Research_Proposal.pdf (1–2 pages). Never send ZIP archives, passports, or bank statements.',
          '仅附两个规范命名的 PDF：姓名_Academic_CV.pdf（1页）与 姓名_Research_Proposal.pdf（1–2页）；切勿发送压缩包、护照扫描件或财务证明。',
          'Прикладывайте ровно два PDF с понятными именами: Name_Academic_CV.pdf (1 стр.) и Name_Research_Proposal.pdf (1–2 стр.). Не прикрепляйте архивы или сканы паспорта.',
        ),
      ],
    },
    {
      id: 'ten-discipline-templates',
      title: t('10 discipline-specific professor outreach templates', '10 大热门学科导师套磁信模板库', '10 шаблонов писем профессорам по дисциплинам'),
      introduction: t(
        'Adapt the bracketed fields cleanly for your discipline—never copy placeholder text verbatim.',
        '按你的申报学科替换方括号内容，务必替换为真实论文标题与技能参数，切勿原文照抄占位符。',
        'Адаптируйте текст в квадратных скобках под свою специальность — обязательно вставьте реальные статьи и навыки.',
      ),
      items: [
        t(
          '1. Computer Science & AI — Subject: Prospective CSC 2027 PhD/MS — [Name, GPA] — Alignment with [Model/Algorithm in Prof. Paper]. Body: Highlight PyTorch/CUDA benchmarks, GitHub/arXiv contributions, and extend a concrete ablation or efficiency question tied to Prof. [Surname]’s recent paper.',
          '1. 计算机与人工智能（CS/AI）— 重点写明 PyTorch/CUDA/分布式训练栈、GitHub 开源或论文复现结果，围绕教授近两年顶会/期刊论文提出具体消融或推理优化思路。',
          '1. Computer Science & AI — укажите стек PyTorch/CUDA, воспроизводимые эксперименты или публикации (GitHub/arXiv) и конкретный вопрос по методу недавней статьи профессора.',
        ),
        t(
          '2. Electrical & Mechanical Engineering — Subject: CSC 2027 Research Inquiry — [Name] — [Power Electronics / Robotics / Control] Lab Fit. Body: Cite hardware prototyping (MATLAB/Simulink, ANSYS, ROS2, PCB/CAD), lab testing metrics, and exact alignment with the group’s actuator or grid project.',
          '2. 电子信息与机械工程 — 写明 MATLAB/Simulink、ANSYS、ROS2 或硬件样机实测指标，精准对齐课题组的机器人控制、微电网或先进制造实验平台。',
          '2. Электротехника и машиностроение — выделите опыт MATLAB/Simulink, ANSYS, ROS2, стендовых испытаний и связь с текущим проектом кафедры.',
        ),
        t(
          '3. Civil & Materials Science — Subject: CSC 2027 Applicant — [Name] — [Concrete Durability / Composites / Structural Analysis]. Body: Specify characterization tools (SEM, XRD, ABAQUS, compression testing), ASTM/GB code familiarity, and sample/simulation goals.',
          '3. 土木建筑结构与材料科学 — 写明表征及仿真能力（SEM/XRD/ABAQUS/力学实验）及工程规范背景，聚焦新型复合材料或结构耐久性方向。',
          '3. Гражданское строительство и материаловедение — укажите методы анализа (SEM, XRD, ABAQUS, прочностные испытания) и связь с тематикой кафедры.',
        ),
        t(
          '4. Biomedical, Clinical Medicine & Life Sciences — Subject: Prospective 2027 Med/Bio Applicant — [Name] — [Oncology / Immunology / Bioinformatics]. Body: State wet-lab or R/Python bioinformatics skills (PCR, flow cytometry, RNA-seq), ethics compliance, and any clinical publication experience.',
          '4. 生物医学与临床科研（含医学硕博）— 写明湿实验技能（qPCR/流式细胞术/细胞培养）或 R/Python 生信分析、伦理规范训练及临床队列研究经历。',
          '4. Биомедицина и клинические исследования — отметьте навыки ПЦР, клеточных культур или биоинформатики (R/Python), знание этических стандартов и публикаций.',
        ),
        t(
          '5. Chemistry & Chemical Engineering — Subject: CSC 2027 PhD/MS — [Name] — [Catalysis / Battery Electrolytes / Process Simulation]. Body: Emphasize synthesis yields, analytical instrumentation (HPLC, NMR, GC-MS), Aspen Plus modeling, and laboratory safety training.',
          '5. 化学与化学工程 — 强调催化反应/新能源材料合成收率、分析表征仪器（HPLC/NMR/GC-MS）或 Aspen Plus 流程模拟及实验室安全规范。',
          '5. Химия и химическая технология — акцентируйте навыки синтеза, аналитического оборудования (HPLC, ЯМР, ГХ-МС) или моделирования в Aspen Plus.',
        ),
        t(
          '6. Physics & Mathematics — Subject: Prospective 2027 Applicant — [Name] — [Condensed Matter / Photonics / Applied PDEs]. Body: State mathematical proofs, DFT/VASP/COMSOL simulations or optical bench alignment, and tie directly to the supervisor’s recent theorem or physical model.',
          '6. 物理与数学 — 写清第一性原理（VASP/DFT）、COMSOL 光学/电磁仿真或偏微分方程/统计理论推导方向，直指导师近期模型假设的扩展。',
          '6. Физика и математика — укажите опыт численного моделирования (VASP, COMSOL, DFT) или теоретического анализа в привязке к работам руководителя.',
        ),
        t(
          '7. Economics & Finance — Subject: CSC 2027 Master/PhD — [Name] — [Empirical Trade / Fintech / Green Finance in China]. Body: Detail Stata/Python/R econometrics (DID, IV, panel regression), macro/firm datasets (CSMAR, Wind, customs microdata), and your China-linked empirical question.',
          '7. 经济学与金融学 — 说明 Stata/R/Python 计量方法（DID/工具变量/面板回归）、微观/宏观数据库使用经验（如 CSMAR、海关数据）及中国经济经验问题。',
          '7. Экономика и финансы — опишите эконометрические методы (Stata/R/Python, DID, панельные модели), опыт работы с данными и исследовательский вопрос по экономике КНР.',
        ),
        t(
          '8. Business, Management & Supply Chain — Subject: Prospective 2027 Graduate — [Name] — [Cross-Border Operations / ESG / Digital Strategy]. Body: Combine GMAT/GRE or quant skills (SEM-PLS, optimization, case methodology) with concrete industry metrics and field research access.',
          '8. 工商管理与供应链管理 — 结合定量分析（结构方程 SEM/运筹优化）或行业实务指标，聚焦跨境供应链、ESG 治理或数字化转型实证课题。',
          '8. Менеджмент и цепи поставок — соедините количественные методы (SEM, оптимизация) или управленческий опыт с эмпирическими задачами по цепям поставок и ESG.',
        ),
        t(
          '9. Environmental & Agricultural Sciences — Subject: CSC 2027 Applicant — [Name] — [Carbon Neutrality / Crop Genomics / Soil-Water Systems]. Body: Mention GIS/remote sensing, metagenomics/QTL mapping, hydrological modeling (SWAT), and home-country climate/crop fieldwork.',
          '9. 环境科学与农林生态 — 写清 GIS 遥感、作物基因组/QTL 定位、SWAT 水文碳汇模型或与“双碳”及一带一路生态修复相关的田间试验经历。',
          '9. Экология и агрономия — выделите ГИС, геномный анализ, моделирование (SWAT) и полевые исследования по климату или сельскому хозяйству.',
        ),
        t(
          '10. Architecture & Urban Design — Subject: 2027 Design/Research Inquiry — [Name] — [Resilient Cities / Heritage / Green Building]. Body: Attach a compressed studio portfolio link/PDF (<8 MB), Rhino/Grasshopper/GIS urban analytics, and specific interest in the professor’s high-density urban studio.',
          '10. 建筑学与城乡规划设计 — 附精简作品集链接或轻量化 PDF（<8MB），突出 Rhino/Grasshopper 参数化设计、GIS 空间句法及高密度低碳城市更新课题契合度。',
          '10. Архитектура и урбанистика — приложите компактное портфолио (<8 МБ), укажите владение Rhino/Grasshopper/GIS и интерес к проектам устойчивой застройки.',
        ),
      ],
    },
    {
      id: 'followup-and-red-flags',
      title: t('Follow-up timing and acceptance letter verification', '跟进节奏与预接收意向函防骗核验', 'Повторные письма и проверка приглашения от профессора'),
      introduction: t(
        'Most university CSC Type B portals weight a valid supervisor letter heavily, yet bogus broker letters remain a common scam.',
        '预接收函虽能显著提升 CSC 校内评审权重，但黑中介伪造接收函也是高发骗局，务必逐项走官方域名核验。',
        'Письмо согласия от научного руководителя усиливает заявку CSC Type B, но поддельные письма посредников — частая схема мошенничества.',
      ),
      items: [
        t(
          'Send at most one polite follow-up after 7–10 business days if unanswered, replying in the same thread with one updated sentence; never spam multiple professors in the same department simultaneously.',
          '发出后如 7–10 个工作日未回复，可在原邮件线程礼貌跟进一次（仅补 1 句近况或最新成果）；切忌同一天向同一学院多名导师群发完全相同的模板信。',
          'При отсутствии ответа отправьте не более одного вежливого напоминания через 7–10 рабочих дней в той же цепочке; не рассылайте одинаковые письма разным профессорам одной кафедры в один день.',
        ),
        t(
          'Use only university .edu.cn domains and verify the professor’s name on the official school faculty page; never pay an agency to "purchase" a pre-acceptance letter.',
          '务必使用目标高校 .edu.cn 官网公示的教授邮箱沟通，并在学院主页核对导师招生年份资格；任何收费“代开/保底导师接收函”均为违规骗局。',
          'Общайтесь только по адресам в домене .edu.cn и сверяйте статус профессора на сайте факультета; покупка «гарантированных» писем согласия — мошенничество.',
        ),
      ],
    },
  ],
  sources: [
    {
      title: t('China Scholarship Council Official Application Portal', '中国政府奖学金官方申请系统', 'Официальный портал China Scholarship Council (CSC)'),
      publisher: t('China Scholarship Council', '国家留学基金管理委员会', 'China Scholarship Council'),
      url: 'https://www.campuschina.org/',
      checkedAt: '2026-12-12',
    },
    {
      title: t('Tsinghua University Graduate Admissions Portal', '清华大学研究生国际招生', 'Приём в магистратуру и PhD Университета Цинхуа'),
      publisher: t('Tsinghua University (.edu.cn)', '清华大学 (.edu.cn)', 'Tsinghua University (.edu.cn)'),
      url: 'https://gradadmission.tsinghua.edu.cn/',
      checkedAt: '2026-12-12',
    },
    {
      title: t('Zhejiang University International College Admissions', '浙江大学国际教育学院招生网', 'Международный колледж Университета Чжэцзян'),
      publisher: t('Zhejiang University (.edu.cn)', '浙江大学 (.edu.cn)', 'Zhejiang University (.edu.cn)'),
      url: 'https://iczu.zju.edu.cn/admissionsen/',
      checkedAt: '2026-12-12',
    },
  ],
  faq: [
    {
      question: t('Is a supervisor acceptance letter mandatory for all CSC scholarships?', '所有 CSC 奖学金都必须先拿到导师接收函吗？', 'Обязательно ли письмо согласия профессора для всех треков CSC?'),
      answer: t(
        'Not always mandatory for Master’s tracks, though many Type B PhD and research-intensive programs explicitly require or strongly recommend supervisor endorsement on campuschina.org and the university .edu.cn portal.',
        '硕士项目并非全部强制，但绝大多数博士及研究型 Type B 项目在高校 .edu.cn 简章中明确要求或强烈建议附上导师接收意向函。',
        'Не всегда обязательно для магистратуры, но большинство докторских и исследовательских программ CSC Type B требуют или настоятельно рекомендуют согласие научрука.',
      ),
    },
    {
      question: t('Can I contact two professors at two different universities at the same time?', '可以同时联系两所不同高校的教授吗？', 'Можно ли одновременно писать профессорам в два разных вуза?'),
      answer: t(
        'Yes—outreach before formal submission helps you identify a genuine research fit, though under CSC Type B you may ultimately submit only 1 active university slot on campuschina.org.',
        '在正式网申提交前可以合理联系并评估研究契合度，但需注意 CSC Type B 在 campuschina.org 最终只能保留 1 所有效院校志愿，不可脚踏两船做出虚假排他承诺。',
        'На этапе предварительного подбора — да, но учитывайте, что на портале campuschina.org в итоге допускается только 1 активная заявка CSC Type B.',
      ),
    },
    {
      question: t('Should I attach a 5-page CV and scanned recommendation letters when cold-emailing?', '第一次套磁要附 5 页简历和全套推荐信扫描件吗？', 'Нужно ли прикладывать к первому письму 5-страничное резюме и сканы рекомендаций?'),
      answer: t(
        'No. Keep the CV to 1–2 dense academic pages and your research proposal to 1–2 pages; full recommendation letters and transcripts belong in the university’s official .edu.cn portal.',
        '不需要。首次联系只附 1–2 页学术简历和 1–2 页研究计划；完整成绩单、护照与推荐信留待官方招生系统阶段按要求提交。',
        'Нет. Достаточно компактного CV (1–2 стр.) и краткого плана исследований (1–2 стр.); остальные документы загружаются позже в официальный портал вуза.',
      ),
    },
    {
      question: t('How long should I wait before following up with a Chinese professor?', '给导师发信后多久跟进一次比较合适？', 'Сколько ждать перед повторным письмом профессору?'),
      answer: t(
        'Wait 7–10 business days (allowing extra time during Chinese public holidays or late-January/February Winter Break), then send one polite, brief follow-up.',
        '建议等待 7–10 个工作日（寒假或春节前后可适当放宽至 2 周），之后在同一邮件线程礼貌跟进一次即可。',
        'Оптимально подождать 7–10 рабочих дней (в период зимних каникул в КНР — около 2 недель), затем направить одно короткое напоминание.',
      ),
    },
    {
      question: t('What if an agent offers to sell me a Chinese professor’s acceptance letter?', '有中介提出可以付费帮我买导师接收函怎么办？', 'Что делать, если агентство предлагает купить письмо согласия за деньги?'),
      answer: t(
        'Refuse immediately. Pre-acceptance letters have zero fee, must originate from the professor’s verified .edu.cn domain, and fabricated letters lead to permanent CSC disqualification.',
        '立即拒绝。正规导师接收意向函不收取任何费用，必须由高校 .edu.cn 官邮体系及导师确认；伪造或买卖接收函一经查实将被永久取消 CSC 资格。',
        'Немедленно откажитесь. Официальное согласие научрука бесплатно и исходит с домена .edu.cn; покупка или подделка письма ведёт к дисквалификации из CSC.',
      ),
    },
  ],
  relatedLinks: [
    {
      title: t('CSC 2027 university deadlines table', '查看 2027 CSC 逐校截止日总表', 'Таблица дедлайнов CSC 2027 по вузам'),
      description: t('Compare 32+ university cutoffs, Agency Numbers, and acceptance-letter rules.', '对照 32 所高校 Type B 截止日、院校代码及导师接收函要求。', 'Сравните дедлайны 32+ вузов, Agency Numbers и требования к письмам.'),
      path: 'collections/csc-2027-deadlines',
    },
    {
      title: t('Interactive decision tools suite', '使用留学决策工具箱', 'Интерактивные инструменты поступления'),
      description: t('Verify Type A/B rules, 5-digit Agency Numbers, CSCA subjects, and HSK thresholds.', '自检申请资格、查询 5 位院校代码与 HSK 双门槛。', 'Проверка права подачи, Agency Number, CSCA и HSK.'),
      path: 'tools',
    },
    {
      title: t('AI CV & program match', '打开 AI 简历匹配工具', 'AI-подбор программ по резюме'),
      description: t('Match your academic profile locally with 23,000+ indexed programs.', '在本地安全解析简历并匹配 23,000+ 中国高校项目。', 'Безопасный локальный разбор CV и подбор программ.'),
      path: 'match',
    },
  ],
}

const cscaExamPrep2027: GuideEnhancement = {
  updatedAt: '2026-12-12',
  readTimeMinutes: 11,
  chapters: [
    {
      id: 'who-needs-csca-2027',
      title: t('Scope of the 2026/27 CSCA exam mandate', '2026/27 CSCA 考试适用范围与官方核验规则', 'Кому обязателен экзамен CSCA в цикле 2026/27'),
      introduction: t(
        'Starting from the 2026/27 cycle, CSCA testing applies to international undergraduate applicants for CSC scholarships—avoid relying on outdated 2024 blog posts.',
        '2026/27 学年起施行的 CSCA 测试主要面向 CSC 本科奖学金申请人，切勿继续沿用 2024 年前的旧版免试经验帖。',
        'Начиная с цикла 2026/27 экзамен CSCA введён для претендентов на бакалавриат по стипендии CSC — не опирайтесь на устаревшие заметки 2024 года.',
      ),
      items: [
        t(
          'CSC Type A & Type B Undergraduate Applicants: Generally required to complete designated CSCA subjects matching their admitted major category prior to scholarship nomination.',
          'CSC Type A/B 本科奖学金申请人：一般须在奖学金提名或规定考期内完成与申报专业大类对应的 CSCA 科目测试。',
          'Бакалавриат CSC (Type A / Type B): требуется сдача профильных предметов CSCA, соответствующих выбранной специальности, до завершения номинации.',
        ),
        t(
          'Master’s & Doctoral Applicants: CSCA targets undergraduate admissions; postgraduate applicants check university .edu.cn interview, HSK, or supervisor requirements instead.',
          '硕士与博士申请人：CSCA 针对本科学业水平测试，硕博申请仍以 .edu.cn 院系面试、学术审查及语言成绩为准。',
          'Магистратура и PhD: CSCA ориентирован на бакалавриат; для постдипломных программ действуют интервью, HSK/IELTS и оценка портфолио вузом.',
        ),
        t(
          'Language of Test vs Instruction: Confirm on campuschina.org whether your CSCA paper must be taken in English (for English-taught STEM/MBBS tracks) or Chinese.',
          '试卷语种选择：申报英文授课本科（如部分工科/MBBS）或中文授课本科时，需在官方报考系统确认可选试卷语种（中文卷/英文卷）。',
          'Язык экзамена: уточните на campuschina.org и сайте вуза, допускается ли сдача CSCA на английском (для англоязычных программ) или только на китайском.',
        ),
      ],
    },
    {
      id: 'major-subject-mapping',
      title: t('Major-to-CSCA subject mapping overview', '各学科大类与 CSCA 对应科目对照', 'Соответствие специальностей предметам CSCA'),
      introduction: t(
        'Booking the wrong CSCA subject combination can invalidate an otherwise eligible undergraduate CSC file. Cross-check interactively inside our CSCA Tool.',
        '选错 CSCA 报考科目可能导致本科奖学金初审失效。提交前务必同时用官方简章和本站决策工具核对科目组合。',
        'Выбор неверной комбинации предметов CSCA может привести к отклонению заявки. Обязательно сверяйте перечень в официальном уведомлении и в нашем калькуляторе.',
      ),
      items: [
        t(
          'Engineering, Computer Science & Technology: Typically Mathematics + Physics (with Chemistry required for chemical, materials, and bioengineering majors).',
          '工科与计算机大类：通常考核数学 + 物理（其中化工、材料、生物工程类专业可能涉及化学）。',
          'Инженерия и IT: обычно математика + физика (для химической, материаловедческой и биоинженерии дополнительно требуется химия).',
        ),
        t(
          'Clinical Medicine (MBBS), Pharmacy & Life Sciences: Typically Mathematics + Chemistry and/or Biology/Physics rules per MOE-listed medical school notice.',
          '临床医学（MBBS）、药学与生命科学：通常考核化学、生物/物理及基础数学（以目标医学院校 2027 简章及教育部规定为准）。',
          'Медицина (MBBS), фармация и биология: профильные естественнонаучные предметы (химия, физика/биология, математика согласно правилам медицинского вуза).',
        ),
        t(
          'Economics, Business & Finance: Mathematics plus comprehensive/language components specified by the target business school or Type A embassy notice.',
          '经管与金融类：通常要求数学科目，并结合驻外使馆 Type A 简章或商学院官网要求的综合/语言测验。',
          'Экономика, финансы и менеджмент: математика и языковые/профильные требования посольства (Type A) или экономического факультета.',
        ),
      ],
    },
    {
      id: '90-day-csca-timeline',
      title: t('90-day preparation and registration milestones', '90 天备考与 1–3 月 CSC 截止日衔接计划', '90-дневный план подготовки к CSCA до закрытия CSC'),
      introduction: t(
        'Align test booking backwards from the earliest January Type A bilateral deadline in your country.',
        '按你所在国家最早的 1 月双边截止日倒排 CSCA 报名、模拟与出分节奏。',
        'Планируйте дату регистрации и сдачи CSCA в обратном отсчёте от самого раннего январского дедлайна Type A.',
      ),
      items: [
        t(
          'Days 1–30 (Syllabus & Subject Verification): Lock target major on our Decision Tools CSCA Matrix, verify .edu.cn undergraduate rules, and review official syllabus vocabulary.',
          '第 1–30 天（定科目与官方大纲）：用工具箱 CSCA 对照矩阵锁定科目，核实目标高校 .edu.cn 简章并集中过完数理化核心术语。',
          'Дни 1–30: проверьте требуемые предметы в инструменте CSCA на Atlas и сопоставьте терминологию программы с официальной программой экзамена.',
        ),
        t(
          'Days 31–60 (Timed Practice & HSK Pairing): Run timed mock problem sets under exam constraints while maintaining HSK 4 preparation for Chinese-taught tracks.',
          '第 31–60 天（限时刷题与 HSK 并行）：按真实考场时长训练专题试卷；中文授课申请人同步推进 HSK 4/5 刷题与听力。',
          'Дни 31–60: прорешайте пробные тесты на время; для китаеязычных треков параллельно доведите уровень до HSK 4/5.',
        ),
        t(
          'Days 61–90 (Sit Early & Upload Score): Book an early CSCA test window so score verification completes cleanly before Jan–Mar CSC Type A and Type B cutoffs.',
          '第 61–90 天（早考场出分与网申上传）：尽量选择早批次考位，确保在 1–3 月 CSC Type A / Type B 截止日前拿到正式成绩单。',
          'Дни 61–90: запишитесь на раннее окно сдачи, чтобы официальный сертификат баллов успел до закрытия приёма Type A и Type B в январе–марте.',
        ),
      ],
    },
  ],
  sources: [
    {
      title: t('China Scholarship Council (CSC) Official Portal', '国家留学基金管理委员会官网', 'Официальный портал CSC'),
      publisher: t('China Scholarship Council', '国家留学基金管理委员会', 'China Scholarship Council'),
      url: 'https://www.campuschina.org/',
      checkedAt: '2026-12-12',
    },
    {
      title: t('Study in China Decision Tools — CSCA Subject Matrix', 'Study in China Atlas — CSCA 科目对照矩阵', 'Инструмент выбора предметов CSCA'),
      publisher: t('Study in China Atlas (Derived from CSC notices)', '中国留学指南整理', 'Study in China Atlas'),
      url: 'https://studyinchinaatlas.com/en/tools#csca-mapping',
      checkedAt: '2026-12-12',
    },
  ],
  faq: [
    {
      question: t('Do Master’s and PhD applicants have to take CSCA in 2027?', '2027 年申请硕士或博士也需要考 CSCA 吗？', 'Нужно ли сдавать CSCA поступающим в магистратуру и аспирантуру в 2027 году?'),
      answer: t(
        'CSCA applies specifically to international undergraduate CSC applicants under the 2026/27 reform; check each university’s .edu.cn notice to verify graduate interview and language tests.',
        '2026/27 CSCA 改革面向的是 CSC 本科项目申请人；硕士与博士申请人请按各校 .edu.cn 简章准备面试、研究计划及语言证明。',
        'CSCA введён в первую очередь для поступающих на бакалавриат по стипендии CSC; в магистратуре и PhD действуют интервью, HSK/IELTS и оценка портфолио.',
      ),
    },
    {
      question: t('Can I take CSCA in English if I apply for an English-taught degree?', '如果我申请英文授课本科，可以用英文考 CSCA 吗？', 'Можно ли сдавать CSCA на английском языке для англоязычного бакалавриата?'),
      answer: t(
        'Check the current campuschina.org and university admissions rules for the exact paper language available in your subject category before registering.',
        '报考前务必在 campuschina.org 与目标大学 .edu.cn 本科招生简章核实所选科目及授课语种对应的考卷语种要求。',
        'Перед регистрацией обязательно уточните доступный язык экзаменационных билетов на campuschina.org и на портале .edu.cn выбранного вуза.',
      ),
    },
    {
      question: t('What happens if my country’s CSC Type A deadline is in January?', '如果我所在国家的 CSC Type A 在 1 月就截止怎么办？', 'Что делать, если дедлайн CSC Type A в моей стране уже в январе?'),
      answer: t(
        'Book the earliest available CSCA window (e.g., Dec/early Jan sessions) or confirm with your embassy/MoE nominating authority whether provisional score timelines apply.',
        '应优先报考 12 月至 1 月初最早场次，或第一时间向本国使馆/教育部提名窗口核实是否接受补充成绩节点。',
        'Выбирайте самую раннюю зимнюю сессию CSCA либо заранее уточните график досылки результатов в номинирующем ведомстве вашей страны.',
      ),
    },
    {
      question: t('Does taking CSCA waive HSK requirements for Chinese-taught degrees?', '参加 CSCA 后，中文授课本科就不用考 HSK 了吗？', 'Отменяет ли CSCA требование сертификата HSK на китаеязычном бакалавриате?'),
      answer: t(
        'No. HSK proficiency thresholds (typically HSK 4–5 for degree entry or 1-year prep rules plus MOE graduation standards) remain separately enforced.',
        '不会代替。中文授课专业的 HSK 入学要求及教育部 HSK 毕业门槛仍单独执行，两者不可混为一谈。',
        'Нет. Требования HSK к поступлению и выпуску по стандартам МО КНР продолжают действовать отдельно.',
      ),
    },
    {
      question: t('Where can I check CSCA subject combinations for my major?', '在哪里可以快速自查我的专业要考哪几科 CSCA？', 'Где проверить нужные предметы CSCA для моей специальности?'),
      answer: t(
        'Use Tool 3 on /en/tools (#csca-mapping) and then verify against the exact 2027 undergraduate brochure on your target university’s .edu.cn site.',
        '可先使用本站 /zh/tools 的第 3 项 CSCA 科目矩阵工具完成初筛，再打开目标院校 .edu.cn 官网当期简章核验最终科目代码。',
        'Используйте инструмент № 3 на странице /ru/tools (#csca-mapping), затем перепроверьте официальный проспект вуза на домене .edu.cn.',
      ),
    },
  ],
  relatedLinks: [
    {
      title: t('Interactive CSCA & HSK decision tools', 'CSCA 科目与 HSK 双门槛工具', 'Интерактивная матрица CSCA и HSK'),
      description: t('Map your exact major and degree track to 2026/27 CSCA subjects and HSK exit rules.', '交互式匹配学科对应的 CSCA 科目与 HSK 毕业门槛。', 'Подберите предметы CSCA и пороги HSK под вашу специальность.'),
      path: 'tools',
    },
    {
      title: t('CSC 2027 deadlines & country tracks', '查看 CSC 2027 截止日总表', 'Дедлайны CSC 2027 и страновые треки'),
      description: t('Check verified Type A bilateral windows and Type B university cutoffs.', '核对双边 Type A 与高校 Type B 截止日期。', 'Актуальные даты приёма Type A и университетского трека Type B.'),
      path: 'collections/csc-2027-deadlines',
    },
  ],
}

const enhancements: Record<string, GuideEnhancement> = {
  'choose-a-program': chooseAProgram,
  'visa-and-arrival': visaAndArrival,
  'professor-outreach-email-templates': professorOutreachTemplates,
  'csca-2027-exam-preparation-guide': cscaExamPrep2027,
}

export function getGuideEnhancement(slug: string): GuideEnhancement | null {
  return enhancements[slug] ?? null
}
