import type { LocalizedText } from '@/lib/data/types'

type GuideSection = { title: LocalizedText; items: LocalizedText[] }
export type Guide = { slug: string; title: LocalizedText; summary: LocalizedText; updatedAt: string; sections: GuideSection[] }

const t = (en: string, zh: string, ru: string): LocalizedText => ({ en, zh, ru })

export const guides: Guide[] = [
  {
    slug: 'choose-a-program', updatedAt: '2026-07-16',
    title: t('Choose a university and program', '如何选择大学与项目', 'Как выбрать вуз и программу'),
    summary: t('Build a balanced shortlist using academic fit, language, cost and verified application facts.', '从学术匹配、授课语言、费用和已核验申请信息出发，建立合理选校清单。', 'Составьте сбалансированный список с учётом программы, языка, стоимости и проверенных условий.'),
    sections: [
      { title: t('Start with your constraints', '先明确自己的条件', 'Начните с ограничений'), items: [t('Choose the degree level, subject and teaching language you can realistically study in.', '确定适合自己的学位、学科和授课语言。', 'Определите подходящие уровень, направление и язык обучения.'), t('Set a total annual budget that includes tuition, housing, insurance and daily life.', '年度预算应包含学费、住宿、保险与日常生活费。', 'Учтите обучение, жильё, страховку и повседневные расходы.')] },
      { title: t('Create three tiers', '建立三个梯度', 'Сделайте три уровня'), items: [t('Include ambitious, realistic and safer options; rankings alone do not predict admission.', '同时选择冲刺、匹配和稳妥项目；排名本身不能预测录取。', 'Добавьте амбициозные, реалистичные и более надёжные варианты; рейтинг не гарантирует поступление.'), t('Confirm every deadline and requirement on the official page before submitting.', '提交前在官方页面再次确认每项截止日期和要求。', 'Перед подачей перепроверьте сроки и требования на официальном сайте.')] },
    ],
  },
  {
    slug: 'application-documents', updatedAt: '2026-07-16',
    title: t('Prepare application documents', '准备申请材料', 'Подготовка документов'),
    summary: t('A privacy-conscious checklist for assembling common university application materials.', '一份注重隐私的常见大学申请材料清单。', 'Безопасный список типичных документов для поступления.'),
    sections: [
      { title: t('Common documents', '常见材料', 'Типичные документы'), items: [t('Passport identity page, diploma or expected-graduation letter, transcripts and certified translations when required.', '护照信息页、毕业证或预毕业证明、成绩单，以及学校要求的认证翻译件。', 'Страница паспорта, диплом или справка об ожидаемом выпуске, выписка оценок и заверенные переводы при необходимости.'), t('Language certificate, study plan, recommendation letters and a recent photo may be requested.', '学校可能要求语言证书、学习计划、推荐信和近期照片。', 'Могут потребоваться языковой сертификат, учебный план, рекомендации и фотография.')] },
      { title: t('Protect sensitive files', '保护敏感文件', 'Защитите данные'), items: [t('Upload documents only to the university or scholarship system named on an official domain.', '只向官方域名所指向的大学或奖学金系统上传材料。', 'Загружайте документы только в систему, указанную на официальном домене.'), t('This website never asks for passports, transcripts, health records or recommendation letters.', '本站绝不会索要护照、成绩单、健康资料或推荐信。', 'Этот сайт никогда не запрашивает паспорт, оценки, медицинские документы или рекомендации.')] },
    ],
  },
  {
    slug: 'scholarship-route', updatedAt: '2026-07-16',
    title: t('Plan a scholarship route', '规划奖学金申请', 'План стипендиальной заявки'),
    summary: t('Compare national, local and university funding without assuming that one application covers all routes.', '比较国家、地方和高校资助，避免误以为一次申请即可覆盖所有渠道。', 'Сравните государственные, местные и вузовские варианты — у них могут быть разные заявки.'),
    sections: [
      { title: t('Read the route carefully', '仔细确认申请渠道', 'Проверьте маршрут подачи'), items: [t('CSC, provincial, city and university awards may use different portals and nomination routes.', 'CSC、省市及高校奖学金可能使用不同系统和推荐渠道。', 'CSC, провинциальные, городские и вузовские стипендии могут иметь разные порталы и порядок номинации.'), t('Check whether admission and scholarship applications are separate and whether both deadlines apply.', '确认入学申请与奖学金申请是否分开，以及是否存在两个截止日期。', 'Уточните, раздельны ли заявления на поступление и стипендию и действуют ли два срока.')] },
      { title: t('Confirm the coverage', '确认资助范围', 'Уточните покрытие'), items: [t('Verify tuition, accommodation, insurance and stipend separately for the current cycle.', '分别核对当期学费、住宿、保险和生活费资助。', 'Отдельно проверьте оплату обучения, жилья, страховки и стипендию на текущий цикл.')] },
    ],
  },
  {
    slug: 'visa-and-arrival', updatedAt: '2026-07-16',
    title: t('Visa and arrival basics', '签证与抵达基础', 'Виза и прибытие'),
    summary: t('Use your university instructions and official consular guidance for the final pre-departure steps.', '最后的行前步骤应以学校通知和领事机构官方指引为准。', 'На финальном этапе следуйте инструкциям вуза и официальным консульским требованиям.'),
    sections: [
      { title: t('Before departure', '出发之前', 'До поездки'), items: [t('Confirm the correct visa type, required admission documents and any medical-examination rules with the responsible Chinese mission.', '向负责地区的中国使领馆确认签证类型、录取材料和体检规则。', 'Уточните тип визы, документы о зачислении и медосмотр в ответственном консульстве Китая.'), t('Keep digital and paper copies, but do not send them through informal messaging accounts.', '保存电子与纸质副本，但不要通过非官方聊天账号发送。', 'Храните цифровые и бумажные копии, но не пересылайте их неофициальным аккаунтам.')] },
      { title: t('After arrival', '抵达之后', 'После прибытия'), items: [t('Follow university registration, accommodation registration and residence-permit instructions promptly.', '及时按照学校要求完成报到、住宿登记和居留许可手续。', 'Своевременно выполните регистрацию в вузе, по месту проживания и оформление вида на жительство.')] },
    ],
  },
  {
    slug: 'verify-admissions-data', updatedAt: '2026-07-16',
    title: t('How to verify admissions information', '如何核验招生信息', 'Как проверять данные о приёме'),
    summary: t('Recognize official sources, academic-year labels and warning signs before acting on a claim.', '在采取行动前，识别官方来源、适用学年与风险信号。', 'Научитесь распознавать официальные источники, учебный год и тревожные признаки.'),
    sections: [
      { title: t('Use the source chain', '沿着来源链核验', 'Проверяйте цепочку источников'), items: [t('Open the linked official university or government page and confirm the academic year.', '打开所链接的高校或政府官方页面，并确认适用学年。', 'Откройте официальную страницу вуза или ведомства и проверьте учебный год.'), t('Treat undated screenshots, copied tables and agent messages as leads, not authority.', '把无日期截图、转载表格和中介消息视为线索，而非最终依据。', 'Считайте скриншоты без даты, копии таблиц и сообщения посредников подсказками, а не официальным подтверждением.')] },
      { title: t('When information conflicts', '出现冲突时', 'Если данные расходятся'), items: [t('Prefer the newest official notice for the same program and contact the university admissions office if ambiguity remains.', '优先采用同一项目最新的官方通知；仍不明确时联系学校招生办公室。', 'Отдавайте приоритет новейшему официальному объявлению по той же программе; при сомнениях свяжитесь с приёмной комиссией.')] },
    ],
  },
  {
    slug: 'professor-outreach-email-templates',
    updatedAt: '2026-12-12',
    title: t(
      'Professor outreach & acceptance letter templates (10 disciplines)',
      '中国高校导师套磁信与预接收沟通模板库（10大学科）',
      'Шаблоны писем профессорам КНР для согласия научного руководителя (10 дисциплин)',
    ),
    summary: t(
      '10 field-tested supervisor outreach templates (CS/AI, Engineering, Medicine, Science, Economics & Business), subject-line formulas, and CSC acceptance letter verification checks.',
      '覆盖计算机/AI、工程、临床医学、理科与经管等10大学科的导师套磁模板、标题公式、简历/研究计划附件规范与预接收函防骗核验。',
      '10 шаблонов писем профессорам по ключевым направлениям (IT/ИИ, инженерия, медицина, естественные науки, экономика), правила темы письма и проверка писем согласия CSC.',
    ),
    sections: [
      {
        title: t('Subject formula & attachment discipline', '标题公式与附件规范', 'Формула темы письма и вложения'),
        items: [
          t(
            'Use a scannable subject line: "Prospective CSC PhD/Master Applicant (2027) — [Your Name] — Alignment with [2–4 words on Prof. Paper]".',
            '使用一眼可读的标题格式：“2027 CSC 博/硕申请自荐 — 姓名 — 拟跟进研究：[教授近期论文关键词2–4词]”。',
            'Используйте чёткую тему: «Prospective CSC PhD/Master Applicant (2027) — Имя — Alignment with [ключевая тема статьи профессора]».',
          ),
          t(
            'Attach strictly two concise PDFs (under 2 MB each): a 1-page Academic CV and a 1-page Research Proposal tailored to two recent papers from that supervisor’s lab.',
            '最多附带两份精简 PDF（各不超过 2MB）：1页英文学术简历 + 1页紧密结合该教授近期两篇论文的研究设想（Research Proposal）。',
            'Прикрепляйте не более двух компактных PDF (до 2 МБ): 1-страничное академическое CV и 1-страничный Research Proposal по двум свежим статьям лаборатории.',
          ),
        ],
      },
      {
        title: t('10 discipline templates & supervisor verification', '十大学科套磁模板与导师资格核验', '10 шаблонов по направлениям и проверка научрука'),
        items: [
          t(
            'Verify on the university’s official .edu.cn faculty directory that the professor holds Master/PhD supervisor eligibility before requesting a CSC Pre-Acceptance Letter.',
            '在索取 CSC 预接收意向函前，先在学院 .edu.cn 师资主页核实该教师是否具备硕士生或博士生导师招生资格（博导/硕导名单）。',
            'До запроса письма согласия (Acceptance Letter) проверьте на факультете в домене .edu.cn, имеет ли профессор право руководства магистрантами или аспирантами в 2027 году.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'csca-2027-exam-preparation-guide',
    updatedAt: '2026-12-12',
    title: t(
      'CSCA 2027 exam preparation & subject mapping guide',
      '2027 来华留学本科入学学业水平测试（CSCA）备考与科目对照指南',
      'Подготовка к экзамену CSCA 2027 и выбор предметов для бакалавриата в КНР',
    ),
    summary: t(
      'Understand who must take the 2026/27 CSCA exam for CSC undergraduate scholarships, how majors map to CSCA test subjects, and how to align exam windows with Jan–Mar deadlines.',
      '梳理 2026/27 学年起 CSC 奖学金本科申请人参与 CSCA 测试的适用范围、各大类专业对应科目对照、中英文卷规则及与 1–3 月截止日衔接的时间线。',
      'Разбор правил экзамена CSCA 2026/27 для поступающих в бакалавриат по стипендии CSC: кому обязателен тест, карта предметов по специальностям и график сдачи до дедлайнов.',
    ),
    sections: [
      {
        title: t('Who must take CSCA in 2026/27', '谁需要参加 2026/27 CSCA 考试', 'Кому обязателен экзамен CSCA в 2026/27 году'),
        items: [
          t(
            'International students applying for Chinese Government Scholarship (CSC) undergraduate degrees are subject to CSCA subject testing under the 2026/27 national rollout; graduate MS/PhD applicants should verify exemption rules on their university .edu.cn notice.',
            '2026/27 学年起，申请中国政府奖学金（CSC）本科项目的国际学生须按要求参加 CSCA 科目考试；硕士与博士申请人仍以目标高校 .edu.cn 简章是否免试为准。',
            'С цикла 2026/27 претенденты на бакалавриат по стипендии CSC проходят профильное тестирование CSCA; поступающие в магистратуру и PhD ориентируются на правила конкретного вуза (.edu.cn).',
          ),
        ],
      },
      {
        title: t('Align test dates with CSC deadlines', '考试时间与 CSC 截止日衔接', 'Согласование дат CSCA с дедлайнами CSC'),
        items: [
          t(
            'CSC Type A bilateral windows often close in January while Type B and provincial portals run Jan–Mar: sit CSCA early enough so official score reports arrive before your target deadline.',
            '多国 CSC Type A 双边窗口在 1 月即截止，Type B 集中于 1–3 月：务必提前报考早场 CSCA，避免出分晚于网申截止。',
            'Двусторонние приёмы CSC Type A часто закрываются уже в январе, а Type B — с января по март: сдавайте CSCA заблаговременно, чтобы результаты пришли до дедлайна.',
          ),
        ],
      },
    ],
  },
]

export function getGuide(slug: string) { return guides.find((guide) => guide.slug === slug) }
