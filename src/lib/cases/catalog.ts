import type { ProgramField } from '@/lib/data/fields'
import type { ProgramScope } from './program-scope'

export type LocalText = { en: string; zh: string; ru: string }

// Cost amounts are CNY. Each fact index points to the evidence row below the calculator.
type Cost = { amount: number; fact: number }
export type CaseBudgetPlan = { initial: number; tuition: Cost } & (
  | { kind: 'mbbs'; room: Cost; highRoom: Cost; zhejiangTuition: Cost }
  | { kind: 'accounting'; room: Cost; booksAndFees: Cost; living: Cost; discount: Cost }
  | { kind: 'computing'; secondTuition: Cost; application: Cost; secondApplication: Cost }
)

export type ApplicationCase = {
  slug: string
  topic: 'deadlines' | 'funding' | 'language' | 'tuition'
  reviewed: string
  validThrough: string
  budget?: CaseBudgetPlan
  programScope?: ProgramScope
  schools: readonly string[]
  filters: {
    degree: 'master' | 'bachelor' | 'doctorate'
    language?: 'English' | 'Chinese'
    field?: ProgramField
  }
  title: LocalText
  searchTitle: LocalText
  searchDescription: LocalText
  profile: LocalText
  answer: LocalText
  facts: { label: LocalText; value: LocalText; detail: LocalText; source: number; cutoff?: string }[]
  sources: { title: LocalText; url: string }[]
  nextSteps: LocalText[]
  caution: LocalText
  links: { title: LocalText; path: string }[]
}

const t = (en: string, zh: string, ru: string): LocalText => ({ en, zh, ru })

const donghuaMasters = {
  title: t('Donghua University · 2027 master’s admission guide', '东华大学 · 2027 年硕士招生简章', 'Университет Дунхуа · Приём в магистратуру в 2027 году'),
  url: 'https://english.dhu.edu.cn/_t1264/2021/0823/c5219a285015/page.psp',
}
const donghuaScholarship = {
  title: t('Donghua · High-Level Postgraduate Program 2027/28', '东华大学 · 2027/28 学年高水平研究生项目', 'Дунхуа · Стипендия для магистрантов и аспирантов на 2027/28 год'),
  url: 'https://english.dhu.edu.cn/_t276/2022/1125/c5221a318633/page.psp',
}
const xjtuGraduate = {
  title: t('Xi’an Jiaotong University · 2027 postgraduate admissions', '西安交通大学 · 2027 年硕博研究生国际学生招生简章', 'Сианьский университет Цзяотун · Приём в магистратуру и аспирантуру в 2027 году'),
  url: 'https://sie.xjtu.edu.cn/en/info/1225/3284.htm',
}

const donghua = { title: t('Donghua University', '东华大学', 'Университет Дунхуа'), path: '/universities/donghua-university' }
const xjtu = { title: t('Xi’an Jiaotong University', '西安交通大学', 'Сианьский университет Цзяотун'), path: '/universities/xian-jiaotong-university' }
const zhejiang = { title: t('Zhejiang University', '浙江大学', 'Чжэцзянский университет'), path: '/universities/zhejiang-university' }
const cscCalendar = { title: t('CSC deadlines by university', '逐校查看 CSC 截止日期', 'Сроки подачи на стипендии CSC по вузам'), path: '/collections/csc-2027-deadlines' }

// Illustrative applicant profiles only. Each fact points to its own case’s
// zero-based source index. validThrough is the last relevant application date.
export const applicationCases: readonly ApplicationCase[] = [
  {
    slug: 'donghua-masters-deadlines-2027',
    schools: ['donghua-university'],
    searchTitle: t('Donghua University master’s deadlines 2027', '东华大学 2027 硕士申请时间与三类截止日期', 'Магистратура Дунхуа в 2027 году — сроки подачи'),
    searchDescription: t(
      'Compare Donghua’s 31 January deadline for the High-Level Postgraduate scholarship with the April and May deadlines in its 2027 guide.',
      '东华大学 2027 年高水平研究生奖学金申请要看 1 月 31 日。对照学校简章，区分 4 月 15 日和 5 月 31 日分别适用的申请类别。',
      'В Дунхуа срок подачи на стипендию High-Level Postgraduate — 31 января. Узнайте, кому подходят даты 15 апреля и 31 мая 2027 года.',
    ),
    topic: 'deadlines',
    reviewed: '2026-12-24',
    validThrough: '2027-05-31',
    filters: { degree: 'master', language: 'English' },
    title: t(
      'Which of Donghua’s three 2027 master’s deadlines applies to me?',
      '东华大学 2027 年硕士申请有三个截止日期，我该看哪一个？',
      'На какой из трёх сроков ориентироваться при поступлении в магистратуру Дунхуа в 2027 году?',
    ),
    profile: t(
      'I want an English-taught master’s in Shanghai. I need a scholarship but might be able to pay my own way.',
      '我想在上海读英语授课硕士，希望优先申请奖学金，也在考虑自费。',
      'Хочу учиться на английском в Шанхае. Рассчитываю на стипендию, но рассматриваю и оплату из собственных средств.',
    ),
    answer: t(
      'For the High-Level Postgraduate scholarship, plan around 31 January. The general guide also lists 15 April for scholarships and 31 May for self-funded applicants.',
      '申请高水平研究生奖学金，应按 1 月 31 日准备。硕士总简章另列 4 月 15 日的奖学金节点和 5 月 31 日的自费截止日期。',
      'Для стипендии High-Level Postgraduate ориентируйтесь на 31 января. В общем справочнике также указаны 15 апреля для стипендий и 31 мая для обучения за свой счёт.',
    ),
    facts: [
      {
        label: t('High-Level Postgraduate', '高水平研究生项目', 'High-Level Postgraduate'),
        cutoff: '2027-01-31',
        value: t('31 Jan 2027', '2027 年 1 月 31 日', '31 января 2027'),
        detail: t(
          'The Type B notice sets this date for submitting to Donghua and paying the CNY 800 university application fee.',
          '该 B 类专项通知要求在此期限内向东华大学提交申请并缴纳 800 元校方报名费。',
          'По условиям этой программы типа B к этому сроку нужно подать заявку в Дунхуа и уплатить вузу сбор 800 юаней.',
        ),
        source: 0,
      },
      {
        label: t('General scholarship calendar', '总简章中的奖学金日期', 'Общий график стипендий'),
        cutoff: '2027-04-15',
        value: t('15 Apr 2027', '2027 年 4 月 15 日', '15 апреля 2027'),
        detail: t(
          'The master’s guide groups Chinese Government Scholarships A and B with the Shanghai Government Scholarship on this date.',
          '硕士总简章在此日期下列出中国政府奖学金 A 类、B 类及上海市政府奖学金。',
          'В справочнике магистратуры эта дата объединяет стипендии правительства КНР типов A и B и стипендию правительства Шанхая.',
        ),
        source: 1,
      },
      {
        label: t('Self-funded admission', '自费申请', 'За свой счёт'),
        cutoff: '2027-05-31',
        value: t('31 May 2027', '2027 年 5 月 31 日', '31 мая 2027'),
        detail: t(
          'Donghua lists May separately for students paying their own tuition. It does not extend a scholarship window.',
          '校方单列了自费申请截止日期，奖学金申请期限不会随之延长。',
          'Майский срок относится к тем, кто сам оплачивает обучение. Он не продлевает приём заявок на стипендию.',
        ),
        source: 1,
      },
    ],
    sources: [donghuaScholarship, donghuaMasters],
    nextSteps: [
      t('Write down the exact scholarship name before choosing a deadline.', '先写下要申请的奖学金全称，再对应到截止日期。', 'Сначала запишите полное название стипендии и найдите срок именно для неё.'),
      t('Check that the university portal shows “Submitted” and keep your payment receipt.', '确认校方系统显示“已提交”，并保留付款凭证。', 'Убедитесь, что в системе вуза указан статус Submitted, и сохраните квитанцию.'),
    ],
    caution: t(
      'The two notices describe January differently. If January has passed, ask Donghua which funding routes still accept applications before paying.',
      '两份通知对 1 月节点的表述有差异。若已过 1 月期限，缴费前请先向东华确认哪些资助通道仍接受申请。',
      'Два документа по-разному описывают январский срок. Если он прошёл, уточните в Дунхуа до оплаты, на какие стипендии ещё можно подать заявку.',
    ),
    links: [donghua, cscCalendar],
  },
  {
    slug: 'csc-type-b-university-steps-2027',
    schools: ['zhejiang-university', 'donghua-university', 'xian-jiaotong-university'],
    searchTitle: t('CSC Type B 2027 at Zhejiang, Donghua and XJTU', '2027 年 CSC B 类申请顺序对比 · 浙大、东华与西安交大', 'CSC типа B в 2027 году — подача в три вуза'),
    searchDescription: t(
      'Zhejiang and Xi’an Jiaotong start with the CSC portal. For Donghua’s High-Level Postgraduate scholarship, apply to the university first.',
      '浙大和西安交大先走 CSC 系统，东华大学高水平研究生项目则先向学校申请。对照三校 2027 年官方通知，核对申请顺序。',
      'В Чжэцзянском университете и Сианьском Цзяотун начинают с портала CSC. В Дунхуа по программе High-Level Postgraduate сначала подают заявку в вуз.',
    ),
    topic: 'funding',
    reviewed: '2026-12-24',
    validThrough: '2027-02-28',
    filters: { degree: 'master' },
    title: t(
      'Where do I start a 2027 CSC Type B application at Zhejiang, Donghua or Xi’an Jiaotong?',
      '2027 年 CSC B 类申请，浙大、东华和西安交大先填哪个系统？',
      'Стипендия CSC типа B в 2027 году. С какого портала начать в каждом из трёх вузов?',
    ),
    profile: t(
      'I’m choosing a master’s scholarship route and want to avoid submitting the right form to the wrong portal.',
      '我正在选择硕士奖学金申请通道，担心混用不同学校的流程和机构代码。',
      'Выбираю стипендию для магистратуры и хочу разобраться, куда подавать первую заявку и какой код вуза использовать.',
    ),
    answer: t(
      'Zhejiang and Xi’an Jiaotong start with the CSC system. Donghua’s High-Level Postgraduate notice starts with the university and gives CSC instructions after pre-admission.',
      '浙江大学和西安交通大学要求先走 CSC 系统。东华大学高水平研究生专项通知则要求先在学校申请，预录取后按通知办理 CSC 手续。',
      'В Чжэцзянском университете и Сианьском университете Цзяотун начинают с системы CSC. В Дунхуа по программе High-Level Postgraduate сначала подают заявку в вуз, затем следуют инструкциям после предварительного зачисления.',
    ),
    facts: [
      {
        label: t('Zhejiang · 10335', '浙江大学 · 10335', 'Чжэцзян · 10335'),
        cutoff: '2026-12-31',
        value: t('31 Dec 2026', '2026 年 12 月 31 日', '31 декабря 2026'),
        detail: t(
          'Submit in CSC and download the form. Complete Zhejiang’s separate application and pay its fee by the Beijing-time deadline.',
          '先在 CSC 提交并下载申请表，再完成浙大校方系统申请，按北京时间在截止前缴费。',
          'Подайте заявку в CSC и скачайте анкету. Затем заполните заявку в системе вуза и уплатите сбор в срок по пекинскому времени.',
        ),
        source: 0,
      },
      {
        label: t('Donghua · 10255', '东华大学 · 10255', 'Дунхуа · 10255'),
        cutoff: '2027-01-31',
        value: t('31 Jan 2027', '2027 年 1 月 31 日', '31 января 2027'),
        detail: t(
          'For this specific track, apply to Donghua first. If you receive a pre-admission letter, follow the emailed instructions and deadline for the CSC system.',
          '该专项先向东华大学递交申请。若收到预录取通知书，再按邮件要求和指定时间完成 CSC 系统操作。',
          'Сначала подайте документы в Дунхуа. Если получите письмо о предварительном зачислении, выполните инструкции из письма в системе CSC в указанный срок.',
        ),
        source: 1,
      },
      {
        label: t('Xi’an Jiaotong', '西安交通大学', 'Сианьский Цзяотун'),
        cutoff: '2027-02-28',
        value: t('28 Feb 2027', '2027 年 2 月 28 日', '28 февраля 2027'),
        detail: t(
          'The High-Level Graduate notice gives a February deadline (UTC+8), earlier than the general March scholarship deadline.',
          '高水平研究生专项通知明确的是 2 月期限（北京时间），早于总简章列出的 3 月奖学金截止日期。',
          'Для High-Level Graduate установлен февральский срок (UTC+8), раньше общего мартовского срока для стипендий.',
        ),
        source: 2,
      },
      {
        label: t('Xi’an Jiaotong · CSC code', '西安交大 · CSC 机构代码', 'Сианьский Цзяотун · код CSC'),
        value: t('10698', '10698', '10698'),
        detail: t(
          'Select Type B and this code in CSC. Download and sign the form, then complete the university application and watch for the fee notice.',
          '在 CSC 选择 B 类及此代码，下载申请表并签名，再填写校方申请系统，留意缴费通知。',
          'Выберите тип B и этот код в CSC. Скачайте и подпишите анкету, затем заполните заявку в вузе и следите за уведомлением об оплате.',
        ),
        source: 3,
      },
    ],
    sources: [
      {
        title: t('Zhejiang · 2027 Chinese Government Scholarship Type B', '浙江大学 · 2027 年中国政府奖学金 B 类简章', 'Чжэцзян · Стипендия правительства КНР типа B на 2027 год'),
        url: 'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95571a3225398/page.htm',
      },
      donghuaScholarship,
      {
        title: t('Xi’an Jiaotong · High-Level Graduate notice 2027/28', '西安交通大学 · 2027/28 学年高水平研究生专项通知', 'Сианьский Цзяотун · Условия High-Level Graduate на 2027/28 год'),
        url: 'https://sie.xjtu.edu.cn/en/info/1020/3291.htm',
      },
      xjtuGraduate,
    ],
    nextSteps: [
      t('Choose a target program and verify its eligibility in the university’s current call.', '选定目标专业，在当期通知中确认该专业能否申请此项资助。', 'Выберите программу и уточните в действующем объявлении, доступна ли для неё стипендия.'),
      t('Check the institution name displayed after entering the agency code. Save a receipt from each required portal.', '输入机构代码后核对显示的学校名称，保存每个必填系统的提交凭证。', 'Проверьте название вуза после ввода кода и сохраните подтверждения из каждой обязательной системы.'),
    ],
    caution: t(
      'These are three alternatives. Check the CSC rules on active applications before submitting. A university nomination does not guarantee an award.',
      '这里比较的是三条备选路线。提交前先核对 CSC 有效申请数量限制，获得校方提名也不保证最终获奖。',
      'Это три варианта для сравнения. Перед подачей проверьте ограничения CSC на число активных заявок. Номинация вуза не гарантирует стипендию.',
    ),
    links: [cscCalendar, zhejiang, donghua, xjtu],
  },
  {
    slug: 'mbbs-tuition-xian-zhejiang-2027',
    schools: ['xian-jiaotong-university', 'zhejiang-university'],
    searchTitle: t('MBBS fees 2027 at Xi’an Jiaotong and Zhejiang', '西安交大与浙大 2027 年英语临床医学本科学费和住宿预算', 'MBBS в Сиане и Чжэцзяне — расходы в 2027 году'),
    searchDescription: t(
      'Will CNY 65,000 cover an MBBS year? At Xi’an Jiaotong, tuition and the cheapest listed room total CNY 68,000. Zhejiang charges that for tuition alone.',
      '每年 6.5 万元够读 MBBS 吗？西安交大学费加最低档校内住宿费为 6.8 万元，浙大仅学费就要 6.8 万元。可按住宿档次重新计算。',
      'Хватит ли 65 000 юаней на год MBBS? В Сианьском Цзяотун обучение с самым дешёвым общежитием стоит 68 000 юаней. В Чжэцзяне столько стоит только учёба.',
    ),
    budget: {
      kind: 'mbbs', initial: 65000,
      tuition: { amount: 60000, fact: 0 }, room: { amount: 8000, fact: 1 },
      highRoom: { amount: 19000, fact: 1 }, zhejiangTuition: { amount: 68000, fact: 2 },
    },
    programScope: 'mbbs',
    topic: 'tuition',
    reviewed: '2026-12-24',
    validThrough: '2027-06-30',
    filters: { degree: 'bachelor', language: 'English', field: 'medicine-health' },
    title: t(
      'Is CNY 65,000 a year enough for an MBBS in Xi’an or Zhejiang?',
      '每年 6.5 万元，在西安交大或浙大读英语授课临床医学本科够吗？',
      'Хватит ли 65 000 юаней в год на медицинскую программу MBBS в Сиане или Чжэцзяне?',
    ),
    profile: t(
      'I’m comparing two six-year medical degrees taught in English for 2027. My budget has to cover both tuition and housing.',
      '我在比较两所大学 2027 年的六年制英语授课临床医学本科项目，预算需要同时覆盖学费和住宿。',
      'Сравниваю две шестилетние программы по медицине на английском на 2027 год. В бюджет должны войти и обучение, и жильё.',
    ),
    answer: t(
      'CNY 65,000 covers tuition alone at Xi’an Jiaotong, but even its lowest listed campus housing pushes the total to CNY 68,000. Zhejiang charges CNY 68,000 before housing.',
      '6.5 万元能覆盖西安交大学费，但加上校方列出的最低住宿费就要 6.8 万元。浙大仅学费一项已达 6.8 万元。',
      'В Сиане 65 000 юаней хватит на обучение, но даже с самым дешёвым общежитием из списка выйдет 68 000. В Чжэцзяне столько стоит одно обучение.',
    ),
    facts: [
      {
        label: t('Xi’an Jiaotong · MBBS', '西安交大 · 临床医学', 'Сианьский Цзяотун · MBBS'),
        value: t('CNY 60,000/year', '60,000 元/年', '60 000 юаней в год'),
        detail: t(
          'The English MBBS is listed separately from dentistry (BDS). After tuition, the example budget leaves CNY 5,000.',
          '本科费用表分别列出英语授课临床医学（MBBS）与口腔医学（BDS）。按临床医学学费计算，预算还剩 5,000 元。',
          'В таблице отдельно указаны медицина (MBBS) и стоматология (BDS). После оплаты MBBS останется 5 000 юаней.',
        ),
        source: 0,
      },
      {
        label: t('Xi’an · campus housing', '西安交大 · 校内住宿', 'Сиань · общежитие'),
        cutoff: '2027-06-30',
        value: t('CNY 8,000–19,000/year', '8,000–19,000 元/年', '8 000–19 000 юаней в год'),
        detail: t(
          'Tuition plus housing comes to CNY 68,000–79,000 before meals and other fees. The medical application window ends on 30 June 2027.',
          '学费和住宿共计 68,000 至 79,000 元，尚未计入餐费等支出。医学本科申请截止日为 2027 年 6 月 30 日。',
          'Вместе с общежитием выйдет 68 000–79 000 юаней без питания и других расходов. Приём заявок на медицину заканчивается 30 июня 2027 года.',
        ),
        source: 1,
      },
      {
        label: t('Zhejiang · MBBS', '浙江大学 · 临床医学', 'Чжэцзян · MBBS'),
        cutoff: '2027-05-31',
        value: t('CNY 68,000/year', '68,000 元/年', '68 000 юаней в год'),
        detail: t(
          'This exceeds the example budget by CNY 3,000 before rent. The 2027 course list gives 31 May as the application deadline.',
          '住宿另计，仅学费就超出示例预算 3,000 元。2027 年招生目录列出的申请截止日为 5 月 31 日。',
          'Без учёта аренды не хватает 3 000 юаней. В каталоге на 2027 год указан крайний срок подачи 31 мая.',
        ),
        source: 2,
      },
    ],
    sources: [
      {
        title: t('Xi’an Jiaotong · 2027 undergraduate fee table', '西安交通大学 · 2027 年国际本科生收费标准', 'Сианьский Цзяотун · Стоимость обучения на 2027 год'),
        url: 'https://sie.xjtu.edu.cn/en/info/1119/3271.htm',
      },
      {
        title: t('Xi’an Jiaotong · 2027 MBBS and BDS admissions', '西安交通大学 · 2027 年英语授课医学本科招生简章', 'Сианьский Цзяотун · Приём на MBBS и BDS в 2027 году'),
        url: 'https://sie.xjtu.edu.cn/en/info/1119/3322.htm',
      },
      {
        title: t('Zhejiang · 2027 English-taught undergraduate catalog (PDF, p. 1)', '浙江大学 · 2027 年英语授课本科专业目录（PDF 第 1 页）', 'Чжэцзян · Каталог англоязычных программ на 2027 год (PDF, с. 1)'),
        url: 'https://iczu.zju.edu.cn/_upload/article/files/c9/7e/7814085c40f2a430addf18fd4553/291c6d13-dfab-41be-9d98-116e62a17387.pdf#page=1',
      },
    ],
    nextSteps: [
      t('Ask each campus for a room quote, then add insurance, registration, meals and books.', '向校区询问房型与价格，另列保险、注册、餐饮和教材预算。', 'Запросите цены на доступные комнаты, затем добавьте страховку, регистрацию, питание и учебники.'),
      t('Compare the resulting annual totals with other English-taught medical programs.', '将年度总支出与其他英语授课医学项目进行比较。', 'Сравните годовые расходы с другими медицинскими программами на английском языке.'),
    ],
    caution: t(
      'A rate in a fee table does not reserve a bed or fix tuition for all six years. Check each school’s current terms and your home licensing authority’s requirements.',
      '价目表不能保证床位或六年学费不变。请另行核对校方最新规定及计划执业地的医学资格要求。',
      'Тариф не гарантирует место в общежитии или неизменную цену на шесть лет. Проверьте условия вуза и требования к медицинской лицензии в стране будущей практики.',
    ),
    links: [
      { title: t('Compare MBBS programs', '比较临床医学本科项目', 'Сравнить программы MBBS'), path: '/collections/mbbs-in-china' },
      xjtu, zhejiang,
    ],
  },
  {
    slug: 'donghua-english-medium-proof-2027',
    schools: ['donghua-university'],
    searchTitle: t('Donghua IELTS waiver for 2027 admissions', '东华大学 2027 年申请 · 英语授课证明与雅思豁免', 'Дунхуа в 2027 году — освобождение от IELTS'),
    searchDescription: t(
      'A June 2026 graduate taught entirely in English can request an IELTS exemption at Donghua. Check the required letter and how the university assesses it.',
      '2026 年 6 月毕业、全程英语授课的申请人可向东华大学申请雅思豁免。核对学校要求的证明信和后续语言能力评估。',
      'Выпускник июня 2026 года может запросить освобождение от IELTS в Дунхуа, если весь курс был на английском. Нужна официальная справка.',
    ),
    topic: 'language',
    reviewed: '2026-12-24',
    validThrough: '2027-05-31',
    filters: { degree: 'master', language: 'English' },
    title: t(
      'Can an English-medium degree replace IELTS at Donghua in 2027?',
      '申请东华大学 2027 年硕士，全英文授课证明能代替雅思吗？',
      'Заменит ли диплом с обучением на английском IELTS в Дунхуа в 2027 году?',
    ),
    profile: t(
      'I finished an English-taught bachelor’s in June 2026 and haven’t taken IELTS or TOEFL. My university can issue a letter.',
      '我在 2026 年 6 月完成全英文授课本科，尚未考雅思或托福，原学校可开具授课语言证明。',
      'В июне 2026 года я окончил бакалавриат на английском. IELTS и TOEFL не сдавал, но вуз может выдать справку.',
    ),
    answer: t(
      'A June 2026 graduate can request an exemption if the entire degree was taught in English. Donghua asks for an official letter and can still assess language skills.',
      '这名 2026 年 6 月毕业的申请者若全程接受英语教学，可凭正式证明申请豁免。东华仍可考查语言能力。',
      'Выпускник июня 2026 года может просить об освобождении от теста, если всё обучение шло на английском. Нужна официальная справка, а вуз вправе проверить владение языком.',
    ),
    facts: [
      {
        label: t('Graduation cutoff', '毕业时间分界', 'Дата выпуска'),
        value: t('1 Sep 2025', '2025 年 9 月 1 日', '1 сентября 2025'),
        detail: t(
          'Even graduates of fully English-taught degrees must submit scores if they graduated before this date.',
          '若在此日期之前毕业，即使原学位全程英语授课，也须提交合格的语言考试成绩。',
          'Тем, кто окончил вуз до этой даты, нужны результаты теста даже после обучения полностью на английском.',
        ),
        source: 0,
      },
      {
        label: t('Proof of instruction', '授课语言证明', 'Справка о языке обучения'),
        value: t('All courses and teaching', '覆盖全部教学活动', 'Вся программа'),
        detail: t(
          'Ask the awarding university to confirm all courses and teaching activities were in English, with its official stamp or signature.',
          '请授予学位的学校明确写明全部课程和教学活动均使用英语，并加盖公章或由校方正式签署。',
          'Вуз, выдавший диплом, должен подтвердить, что все курсы и занятия шли на английском, и заверить справку печатью или подписью.',
        ),
        source: 0,
      },
      {
        label: t('Test route', '考试成绩路径', 'Если нужен тест'),
        value: t('IELTS 6.0 or TOEFL 80', '雅思 6.0 或托福 80', 'IELTS 6,0 или TOEFL 80'),
        detail: t(
          'The guide accepts IELTS Academic overall 6.0+ or TOEFL iBT 80+. The test must be dated 1 September 2025 or later.',
          '总简章接受学术类雅思总分 6.0 或以上，或托福 iBT 80 分或以上。考试日期须在 2025 年 9 月 1 日或之后。',
          'Требуется общий балл IELTS Academic от 6,0 или TOEFL iBT от 80. Дата теста должна быть не раньше 1 сентября 2025 года.',
        ),
        source: 0,
      },
    ],
    sources: [donghuaMasters],
    nextSteps: [
      t('Check the graduation date on the diploma and request a letter that covers the full degree.', '核对学位证上的毕业日期，申请覆盖完整学位课程的证明。', 'Сверьте дату выпуска в дипломе и запросите справку за весь период обучения.'),
      t('Ask admissions whether the letter covers your program before cancelling a test booking.', '在取消考试预约前，先问招生办公室这份证明能否用于目标项目。', 'Уточните в приёмной комиссии, подходит ли справка для вашей программы, прежде чем отменять запись на тест.'),
    ],
    caution: t(
      'A transcript in English alone does not establish how classes were taught. Watch your email for interview or language test requests.',
      '仅有英文成绩单无法证明课程使用英语授课。请留意邮件中的面试或语言测试通知。',
      'Язык выписки с оценками сам по себе не подтверждает язык преподавания. Следите за приглашениями на собеседование или тест по электронной почте.',
    ),
    links: [
      donghua,
      { title: t('English-taught master’s programs', '英语授课硕士项目', 'Магистратура на английском'), path: '/collections/english-taught-masters' },
    ],
  },
  {
    slug: 'jiangsu-accounting-first-year-cost',
    schools: ['jiangsu-university'],
    searchTitle: t('Jiangsu University accounting first-year costs', '江苏大学会计专业第一年费用与学费减免测算', 'Бухучёт в Цзянсу — бюджет на первый год'),
    searchDescription: t(
      'Compare a CNY 30,000 budget with estimated first-year accounting costs of CNY 41,675 at Jiangsu University, or CNY 21,675 with a confirmed tuition discount.',
      '江苏大学会计专业第一年预算 3 万元够吗？本例按 41,675 元测算。若学校确认减免 2 万元学费，费用降至 21,675 元。',
      'Первый год обучения бухучёту в Университете Цзянсу по этому расчёту стоит 41 675 юаней. При подтверждённой скидке расходы снизятся до 21 675 юаней.',
    ),
    budget: {
      kind: 'accounting', initial: 30000,
      tuition: { amount: 22000, fact: 0 }, room: { amount: 4900, fact: 0 },
      booksAndFees: { amount: 2775, fact: 1 }, living: { amount: 12000, fact: 2 },
      discount: { amount: 20000, fact: 3 },
    },
    programScope: 'accounting',
    topic: 'tuition',
    reviewed: '2026-12-27',
    validThrough: '2027-06-25',
    filters: { degree: 'master', language: 'English', field: 'business-economics' },
    title: t(
      'Can I budget CNY 30,000 for my first year of accounting at Jiangsu University?',
      '3 万元够在江苏大学读会计硕士的第一年吗？',
      'Хватит ли 30 000 юаней на первый год магистратуры по бухучёту в Цзянсу?',
    ),
    profile: t(
      'I’m 26 and considering the English-taught master’s for autumn 2027. I plan to share a room and have no confirmed scholarship.',
      '我今年 26 岁，考虑申请 2027 年秋季英语授课会计硕士，打算住双人间，尚未获得奖学金。',
      'Мне 26 лет. Выбираю магистратуру на английском с осени 2027 года. Планирую жить в двухместной комнате, стипендию пока не подтвердили.',
    ),
    answer: t(
      'Without funding, this example totals CNY 41,675. A confirmed CNY 20,000 tuition discount would reduce it to CNY 21,675. Keep both budgets until you have an award letter.',
      '按下列假设，自费首年约需 41,675 元。若获 20,000 元学费减免，约需 21,675 元。在收到正式通知前，保留两份预算。',
      'Без стипендии по этому расчёту нужно 41 675 юаней. Со скидкой на обучение в 20 000 юаней останется 21 675. До подтверждения стипендии сохраните оба варианта.',
    ),
    facts: [
      {
        label: t('Tuition and room', '学费和住宿', 'Обучение и общежитие'),
        cutoff: '2027-06-25',
        value: t('CNY 26,900', '26,900 元', '26 900 юаней'),
        detail: t(
          'Annual tuition is CNY 22,000 and a shared double room costs CNY 4,900 per academic year. Applications for autumn close on 25 June 2027.',
          '项目页列出的年学费为 22,000 元，双人间按一学年收费 4,900 元。秋季申请截止日为 2027 年 6 月 25 日。',
          'Обучение стоит 22 000 юаней в год, место в двухместной комнате на учебный год — 4 900. Заявки на осень принимают до 25 июня 2027 года.',
        ),
        source: 0,
      },
      {
        label: t('Fees and books', '其他费用及书本', 'Сборы и учебники'),
        value: t('CNY 2,775', '2,775 元', '2 775 юаней'),
        detail: t(
          'Allow CNY 200 to apply, 400 to register, 550 for the medical exam, 600 for insurance, 425 for one residence permit and about 600 for books.',
          '计入报名费 200 元、注册费 400 元、体检费 550 元、保险费 600 元、一次居留许可 425 元及书费约 600 元。',
          'Подача заявки — 200 юаней, регистрация — 400, медосмотр — 550, страховка — 600, одно разрешение на проживание — 425, учебники — около 600.',
        ),
        source: 0,
      },
      {
        label: t('Living costs', '生活费', 'Повседневные расходы'),
        value: t('CNY 12,000', '12,000 元', '12 000 юаней'),
        detail: t(
          'The example uses 12 months at the school’s estimate of CNY 1,000 per month. Replace this with your own spending estimate.',
          '示例按校方估算的每月 1,000 元乘以 12 个月。请根据实际消费水平调整。',
          'Берём 12 месяцев по оценке университета в 1 000 юаней в месяц. Подставьте свою обычную сумму расходов.',
        ),
        source: 0,
      },
      {
        label: t('Potential tuition discount', '可能获得的学费减免', 'Возможная скидка'),
        value: t('CNY 20,000', '20,000 元', '20 000 юаней'),
        detail: t(
          'The JSU Presidential Scholarship lists this amount for master’s Type B. The age limit is under 30 and renewal depends on annual review.',
          '江苏大学校长奖学金硕士 B 类列出此金额。硕士申请人须未满 30 岁，次年资助取决于年度评审。',
          'Таков размер президентской стипендии университета типа B для магистрантов. Кандидатам должно быть меньше 30 лет. Продление зависит от ежегодной оценки.',
        ),
        source: 1,
      },
      {
        label: t('September 2027 application window', '2027 年 9 月入学申请窗口', 'Срок подачи на сентябрь 2027 года'),
        value: t('1 April – 25 June 2027', '2027 年 4 月 1 日至 6 月 25 日', '1 апреля — 25 июня 2027 года'),
        detail: t(
          'Registration is 6–10 September. You can prepare a budget before applications open. The 25 December 2026 deadline was for the spring intake.',
          '报到时间为 9 月 6 日至 10 日。申请开放前可先做预算。2026 年 12 月 25 日是春季入学的截止日。',
          'Регистрация с 6 по 10 сентября. Бюджет можно рассчитать заранее. Срок 25 декабря 2026 года относился к весеннему набору.',
        ),
        source: 2, cutoff: '2027-06-25',
      },
    ],
    sources: [
      {
        title: t('Jiangsu University · Master of Accounting fees and intakes', '江苏大学 · 会计硕士收费和入学安排', 'Университет Цзянсу · Расходы и сроки приёма на магистратуру по бухучёту'),
        url: 'https://oec.ujs.edu.cn/en/PROGRAMS/Master/Accounting.htm',
      },
      {
        title: t('Jiangsu University · Presidential Scholarship terms', '江苏大学 · 校长奖学金申请条件', 'Университет Цзянсу · Условия президентской стипендии'),
        url: 'https://oec.ujs.edu.cn/en/SCHOLARSHIPS/JSU_Presidential_Scholarship.htm',
      },
      {
        title: t('Jiangsu University · 2027 intake calendar', '江苏大学 · 2027 招生日程', 'Университет Цзянсу · Календарь приёма на 2027 год'),
        url: 'https://oec.ujs.edu.cn/en/ADMISSIONS/Dates_and_Deadlines.htm',
      },
    ],
    nextSteps: [
      t('Ask about summer rent and add travel costs before setting your spending limit.', '确认暑假住宿是否另收费，加入往返交通费后再确定预算上限。', 'Уточните оплату жилья летом и добавьте транспортные расходы, прежде чем определять бюджет.'),
      t('Check the separate scholarship form and confirm when it must be uploaded.', '查看单独的奖学金申请表并确认上传期限。', 'Проверьте отдельную форму на стипендию и уточните, когда её нужно загрузить.'),
    ],
    caution: t(
      'This estimate assumes one academic year of housing. It excludes flights, vacation rent and unexpected expenses. Confirm current prices and any award in writing.',
      '以上按一学年住宿计算，未计机票、假期额外住宿和应急开支。请向校方书面确认现行价格与资助结果。',
      'В расчёте жильё оплачивается за учебный год. Перелёты, жильё на каникулы и непредвиденные траты не включены. Запросите письменное подтверждение цен и стипендии.',
    ),
    links: [
      { title: t('Accounting at Jiangsu', '江苏大学会计硕士', 'Бухгалтерский учёт в Цзянсу'), path: '/programs/jiangsu-university-accounting-master' },
      { title: t('Jiangsu University', '江苏大学', 'Университет Цзянсу'), path: '/universities/jiangsu-university' },
    ],
  },
  {
    slug: 'xjtu-chinese-doctorate-requirements-2027',
    schools: ['xian-jiaotong-university'],
    searchTitle: t('Xi’an Jiaotong computing PhD 2027 and HSK 4', '西安交大 2027 计算机博士 · HSK 四级与导师拟接收函要求', 'Аспирантура по ИТ в Сиане — HSK 4 и письмо'),
    searchDescription: t(
      'HSK 4 with 185 meets the general cutoff at Xi’an Jiaotong. Compare supervisor letter requirements for Computer Science and Cyberspace Security.',
      'HSK 四级 185 分达到西安交大通用语言门槛。对比软件学院计算机科学与技术和网络空间安全两个中文授课博士项目的导师拟接收函要求。',
      'В Сианьском Цзяотун 185 баллов HSK 4 достаточно по общим правилам. Сравните требования к письму научного руководителя для двух направлений ИТ.',
    ),
    programScope: 'computing',
    topic: 'language',
    reviewed: '2026-12-24',
    validThrough: '2027-05-15',
    filters: { degree: 'doctorate', language: 'Chinese', field: 'computing-data' },
    title: t(
      'Is HSK 4 enough for a Chinese-taught computing PhD at Xi’an Jiaotong?',
      '申请西安交大中文授课计算机类博士，有 HSK 四级就够了吗？',
      'Достаточно ли HSK 4 для аспирантуры по ИТ на китайском в Сианьском Цзяотуне?',
    ),
    profile: t(
      'I hold a master’s degree and scored 185 on a valid HSK 4 test. I’m comparing two Chinese-taught PhDs for 2027 and have no supervisor letter yet.',
      '我已获得硕士学位，持有有效的 HSK 四级 185 分成绩，想比较 2027 年两个中文授课博士方向，还没有导师拟接收函。',
      'У меня степень магистра и действующий сертификат HSK 4 на 185 баллов. Сравниваю две программы на китайском на 2027 год. Письма от научного руководителя пока нет.',
    ),
    answer: t(
      '185 clears the general language threshold. The School of Software requires a prospective supervisor’s letter for Computer Science. The Cyberspace Security row has no such requirement.',
      '185 分达到通用语言门槛。软件学院的计算机科学与技术专业要求导师拟接收函，网络空间安全专业对应的招生目录行则标为不需要。',
      '185 баллов достаточно по общему языковому требованию. На программе информатики в Институте программного обеспечения нужно письмо будущего руководителя. Для кибербезопасности такой отметки нет.',
    ),
    facts: [
      {
        label: t('General Chinese requirement', '通用汉语要求', 'Китайский язык'),
        value: t('HSK 4 · 180+', 'HSK 四级 · 180 分起', 'HSK 4 · от 180 баллов'),
        detail: t(
          'The graduate guide also allows other proof approved by the university. A degree taught in Chinese at a Chinese university may qualify for exemption.',
          '研究生总简章也接受校方认可的同等证明。曾以中文为教学语言获得中国高校学位者可免交 HSK 证书。',
          'Вуз также принимает одобренные им эквивалентные документы. Выпускники китайских вузов с обучением на китайском могут получить освобождение от HSK.',
        ),
        source: 0,
      },
      {
        label: t('School of Software · 081200', '软件学院 · 081200', 'Программное обеспечение · 081200'),
        value: t('Letter required', '需要拟接收函', 'Письмо требуется'),
        detail: t(
          'The Chinese-taught Computer Science and Technology doctorate in this school lasts four years. Look up both the school and the code.',
          '该学院中文授课的计算机科学与技术博士学制四年。查目录时须同时核对学院和专业代码。',
          'В этом институте программа по информатике и вычислительной технике на китайском длится четыре года. Сверяйте и код, и название института.',
        ),
        source: 1,
      },
      {
        label: t('Cyberspace Security · 083900', '网络空间安全 · 083900', 'Кибербезопасность · 083900'),
        value: t('No supervisor letter', '不要求拟接收函', 'Письмо не требуется'),
        detail: t(
          'This three-year Chinese-taught doctorate lists no supervisor letter requirement. The general recommendation requirements still apply.',
          '该中文授课博士方向学制三年，目录未要求导师拟接收函。申请人仍要满足通用推荐信要求。',
          'Для этой трёхлетней программы на китайском письмо будущего руководителя не требуется. Общие требования к рекомендациям сохраняются.',
        ),
        source: 1,
      },
      {
        label: t('General recommendations', '通用推荐信', 'Общие рекомендации'),
        value: t('Two letters', '两封', 'Два письма'),
        detail: t(
          'Ask professors or associate professors. If a prospective supervisor at Xi’an Jiaotong has agreed to take you, include their university form as one of the two letters.',
          '请教授或副教授撰写。若已与西安交大导师达成意向，按校方要求将其出具的导师推荐函作为两封推荐信之一。',
          'Рекомендации дают профессора или доценты. Если руководитель в Сиане согласился вас принять, включите его рекомендацию по форме вуза в число этих двух писем.',
        ),
        source: 0,
      },
    ],
    sources: [
      xjtuGraduate,
      {
        title: t('Xi’an Jiaotong · 2027 doctoral list, section IX (Chinese)', '西安交通大学 · 2027 年招生简章第九节博士目录', 'Сианьский Цзяотун · Каталог аспирантуры на 2027 год, раздел IX (на китайском)'),
        url: 'https://sie.xjtu.edu.cn/info/1225/5683.htm',
      },
    ],
    nextSteps: [
      t('Choose a research direction first and confirm the corresponding school, code and teaching language.', '先选研究方向，再确认对应学院、专业代码和授课语言。', 'Выберите тему исследования и сверьте институт, код программы и язык преподавания.'),
      t('For the software track, contact a relevant supervisor and ask the school which letter template to use.', '若选软件学院，联系研究方向相符的导师，并向学院核实函件模板。', 'Для программы Института программного обеспечения свяжитесь с профильным руководителем и уточните форму письма.'),
    ],
    caution: t(
      'Meeting the language threshold does not guarantee admission. Requirements can differ even when two schools use the same program code.',
      '达到语言门槛不保证录取。即使专业代码相同，不同学院的申请要求也可能不同。',
      'Языковой минимум не гарантирует зачисление. Даже при одинаковом коде программы требования разных институтов могут отличаться.',
    ),
    links: [xjtu],
  },
  {
    slug: 'npu-english-computer-science-phd-2027',
    schools: ['northwestern-polytechnical-university'],
    topic: 'deadlines',
    reviewed: '2026-12-27',
    validThrough: '2027-04-30',
    programScope: 'computing',
    filters: { degree: 'doctorate', language: 'English', field: 'computing-data' },
    searchTitle: t('NPU computer science PhD deadlines 2027', '西北工业大学 2027 英文计算机博士申请时间与导师接收函', 'Аспирантура по ИТ в NPU в 2027 году'),
    searchDescription: t(
      'NPU closes CSC Type B on 28 February 2027 and the final PhD round on 30 April. Check supervisor consent, research evidence and tuition for computer science.',
      '西北工业大学英文计算机博士 2027 年秋入学，CSC B 类截止日为 2 月 28 日，最后一批申请为 4 月 30 日。核对导师接收函、科研成果及 42,000 元年学费。',
      'В NPU приём на CSC B заканчивается 28 февраля 2027 года, последний тур — 30 апреля. Какие документы нужны для аспирантуры по информатике на английском?',
    ),
    title: t(
      'Can I wait until April to apply for a funded computer science PhD at NPU?',
      '想靠 CSC B 类读西工大英文计算机博士，能等到 4 月再申请吗？',
      'Можно ли дождаться апреля, чтобы подать на CSC B и аспирантуру по информатике в NPU?',
    ),
    profile: t(
      'I have a master’s degree, an 82% average and a paper. I want to start in autumn 2027. A professor replied to my email, but I have no signed acceptance form.',
      '我已有硕士学位，均分 82%，有一篇论文，计划 2027 年秋季入学。导师回复了邮件，但我还没拿到接收函。',
      'У меня диплом магистра, средний балл 82% и одна статья. Планирую начать осенью 2027 года. Профессор ответил на письмо, но формы согласия у меня нет.',
    ),
    answer: t(
      'No. Northwestern Polytechnical University closes CSC Type B applications at 17:00 Beijing time on 28 February 2027. The 30 April cutoff is for the final doctoral round. Ask your supervisor for the required acceptance form before submitting.',
      '不能。西北工业大学 CSC B 类在 2027 年 2 月 28 日北京时间 17:00 截止。4 月 30 日是博士最后一批申请的截止日。先请导师按校方要求出具接收函。',
      'Нет. В Северо-Западном политехническом университете срок CSC B истекает 28 февраля 2027 года в 17:00 по Пекину. 30 апреля закрывается последний тур аспирантуры. Попросите руководителя оформить согласие по форме вуза.',
    ),
    facts: [
      {
        label: t('Program in the 2027 catalogue', '2027 目录中的专业', 'Программа в каталоге на 2027 год'),
        value: t('Computer Science and Technology · English', '计算机科学与技术 · 英语授课', 'Информатика и вычислительная техника · английский'),
        detail: t(
          'Find the School of Computer Science and Technology in the PhD list. The program is full-time for four years, with September entry only.',
          '在博士目录中查找计算机学院的计算机科学与技术。学制四年，全日制，仅 9 月入学。',
          'В списке докторских программ найдите факультет компьютерных наук и технологий. Учёба очная, четыре года. Начало только в сентябре.',
        ),
        source: 0,
      },
      {
        label: t('CSC Type B', '中国政府奖学金 B 类', 'Стипендия CSC B'),
        value: t('28 February 2027 · 17:00 Beijing', '2027 年 2 月 28 日 17:00 北京时间', '28 февраля 2027 года в 17:00 по Пекину'),
        detail: t(
          'The stated average is at least 80% for CSC and 75% for general admission. An 82% average clears the grade check alone.',
          '简章要求 CSC 申请人均分至少 80%，普通申请至少 75%。模拟学生的 82% 只说明均分达到这一项要求。',
          'Вуз указывает средний балл от 80% для CSC и от 75% для общего конкурса. Оценка 82% удовлетворяет только этому критерию.',
        ),
        source: 1, cutoff: '2027-02-28',
      },
      {
        label: t('Last doctoral round', '博士最后一批', 'Последний тур'),
        value: t('30 April 2027 · 17:00 Beijing', '2027 年 4 月 30 日 17:00 北京时间', '30 апреля 2027 года в 17:00 по Пекину'),
        detail: t(
          'There are four review batches. Check the earlier cutoffs on 31 December, 28 February and 31 March if you want a decision sooner. English-medium tuition is CNY 42,000 a year. The application fee is CNY 600.',
          '共有四批。前三批分别于 12 月 31 日、2 月 28 日和 3 月 31 日截止。英语授课年学费 42,000 元，申请费 600 元。',
          'Всего четыре тура. Первые три завершаются 31 декабря, 28 февраля и 31 марта. Плата за англоязычную программу — 42 000 юаней в год, сбор за подачу — 600 юаней.',
        ),
        source: 1, cutoff: '2027-04-30',
      },
      {
        label: t('What the professor’s email leaves open', '导师回信之后还要做什么', 'Что нужно после ответа профессора'),
        value: t('Acceptance form and research evidence', '导师接收函与科研成果', 'Согласие руководителя и результаты исследований'),
        detail: t(
          'Use the supervisor form linked in the PhD guide. Include research evidence such as a paper, patent or research award, plus two references from professors or associate professors.',
          '用博士简章所附模板办理接收函，准备论文、专利或科研奖励等证明，另备两封教授或副教授推荐信。',
          'Возьмите форму согласия из инструкции вуза. Подготовьте статью, патент или подтверждение научной награды, а также две рекомендации профессоров или доцентов.',
        ),
        source: 1,
      },
    ],
    sources: [
      { title: t('NPU · 2027 doctoral program catalogue', '西北工业大学 · 2027 博士专业目录', 'NPU · Каталог аспирантуры на 2027 год'), url: 'https://studyat.nwpu.edu.cn/info/1203/10701.htm' },
      { title: t('NPU · PhD admissions and forms for 2027', '西北工业大学 · 2027 博士简章与表格', 'NPU · Правила приёма и формы на 2027 год'), url: 'https://studyat.nwpu.edu.cn/info/1313/8831.htm' },
    ],
    nextSteps: [
      t('Ask the professor whether they can sign the university form in time for your funding deadline.', '请导师确认能否在资助截止日前签署校方模板。', 'Уточните, сможет ли руководитель подписать форму до срока CSC.'),
      t('Check your English certificate. The IELTS Academic route requires 6.5 overall and at least 5.5 in each component.', '核对英语证明。若用雅思学术类，总分至少 6.5，每一项至少 5.5。', 'Проверьте сертификат. Для IELTS Academic нужно от 6,5 в целом и от 5,5 по каждому разделу.'),
    ],
    caution: t(
      'Confirm both portals and the funding deadline with NPU. The match checks your selected filters. It cannot confirm a supervisor place, award or admission.',
      '向学校确认申请系统、奖学金系统与资助截止时间。匹配只核对已填条件，导师名额、奖学金与录取结果均须另行确认。',
      'Уточните оба портала и сроки финансирования в университете. Подбор учитывает выбранные условия и не подтверждает место у руководителя, стипендию или зачисление.',
    ),
    links: [
      { title: t('English-taught computer science PhD', '英语授课计算机科学与技术博士', 'Аспирантура по информатике на английском'), path: '/programs/npu-doctorate-1b1430808351' },
      { title: t('Northwestern Polytechnical University', '西北工业大学', 'Северо-Западный политехнический университет'), path: '/universities/northwestern-polytechnical-university' },
    ],
  },
  {
    slug: 'computer-science-bachelor-tuition-cjlu-npu-2027',
    schools: ['china-jiliang-university', 'northwestern-polytechnical-university'],
    topic: 'tuition',
    reviewed: '2026-12-27',
    validThrough: '2027-06-30',
    programScope: 'computing',
    filters: { degree: 'bachelor', language: 'English', field: 'computing-data' },
    budget: {
      kind: 'computing', initial: 20000,
      tuition: { amount: 18000, fact: 0 }, secondTuition: { amount: 25000, fact: 1 },
      application: { amount: 300, fact: 0 }, secondApplication: { amount: 600, fact: 1 },
    },
    searchTitle: t('Computer science in China under CNY 20,000', '2027 英文计算机本科年学费 2 万元预算能选哪所学校？', 'Информатика в Китае до 20 000 юаней в год'),
    searchDescription: t(
      'Compare English computing degrees at China Jiliang University and NPU for 2027. Check tuition, application fees, deadlines and CSCA subjects.',
      '对比中国计量大学与西北工业大学 2027 年英语授课计算机本科，核对每年学费 18,000 和 25,000 元的差异、报名费、申请截止日和 CSCA 科目。',
      'Сравните стоимость двух англоязычных программ бакалавриата по информатике в Ханчжоу и Сиане в 2027 году. Проверьте даты, сборы и предметы CSCA.',
    ),
    title: t(
      'Can I study computer science in English with CNY 20,000 a year for tuition?',
      '只算学费，一年 2 万元可以读英语授课的计算机本科吗？',
      'Хватит ли 20 000 юаней в год на обучение информатике на английском?',
    ),
    profile: t(
      'I am finishing high school and want to start in September 2027. My family can cover up to CNY 20,000 for tuition each year. We have a separate living budget.',
      '我即将高中毕业，想在 2027 年 9 月入学。家里每年最多承担 2 万元学费，生活费另算。',
      'Я заканчиваю школу и хочу начать учёбу в сентябре 2027 года. Семья может выделить до 20 000 юаней в год на обучение. На жизнь есть отдельный бюджет.',
    ),
    answer: t(
      'China Jiliang University lists CNY 18,000 per year for Computer Science and Technology. That leaves CNY 2,000 in this tuition budget. Northwestern Polytechnical University charges CNY 25,000, leaving a CNY 5,000 gap.',
      '中国计量大学的计算机科学与技术每年学费 18,000 元，预算还剩 2,000 元。西北工业大学同方向英文本科每年 25,000 元，差 5,000 元。',
      'В Китайском университете Цзилян обучение стоит 18 000 юаней в год. В бюджете останется 2 000 юаней. В Северо-Западном политехническом университете год стоит 25 000, не хватает 5 000 юаней.',
    ),
    facts: [
      {
        label: t('China Jiliang University · Hangzhou', '中国计量大学 · 杭州', 'Университет Цзилян · Ханчжоу'),
        value: t('CNY 18,000 a year', '每学年 18,000 元', '18 000 юаней в год'),
        detail: t(
          'Row 4 in section II lists Chinese and English for this four-year engineering degree. The non-refundable application fee is CNY 300. The process chart places payment after pre-admission.',
          '简章第二部分专业表第 4 行列出中文、英文两种授课语言，学制四年，授工学学士。流程图列明预录取后支付 300 元不退申请费。',
          'В строке 4 таблицы раздела II указаны два языка, китайский и английский. Инженерная программа длится четыре года. По схеме после предварительного зачисления вносят невозвратный сбор 300 юаней.',
        ), source: 0,
      },
      {
        label: t('Northwestern Polytechnical University · Xi’an', '西北工业大学 · 西安', 'Северо-Западный политехнический университет · Сиань'),
        value: t('CNY 25,000 a year', '每学年 25,000 元', '25 000 юаней в год'),
        detail: t(
          'This is the English-medium tuition rate. The university requires a non-refundable CNY 600 fee to validate the application. Allow extra for housing and insurance.',
          '这是英语授课的年学费。提交申请还需缴纳 600 元不退申请费，申请才生效。住宿和保险另计。',
          'Это тариф для обучения на английском языке. Заявка действительна после уплаты невозвратного сбора 600 юаней. Жильё и страховку оплачивают отдельно.',
        ), source: 1,
      },
      {
        label: t('NPU programme catalogue', '西工大专业目录', 'Каталог NPU'),
        value: t('Computer Science and Technology', '计算机科学与技术', 'Компьютерные науки и технологии'),
        detail: t(
          'Check the English entry under the School of Computer Science before choosing the language in the portal.',
          '专业目录在计算机学院下列出英语授课的计算机科学与技术。申请时核对所选的授课语言。',
          'В разделе факультета компьютерных наук указан английский язык. Перед отправкой проверьте язык в анкете.',
        ), source: 2,
      },
      {
        label: t('NPU final round', '西工大最后一批', 'Последний тур NPU'),
        value: t('20 May 2027', '2027 年 5 月 20 日', '20 мая 2027 года'),
        detail: t(
          'The English science and engineering track requires CSCA mathematics and physics. Places can fill before the last round.',
          '英语授课理工类要求 CSCA 数学、物理，专业满额可能提前关闭。',
          'По техническим направлениям на английском нужны математика и физика на CSCA. Места могут закончиться до последнего тура.',
        ), cutoff: '2027-05-20', source: 1,
      },
      {
        label: t('CJLU deadline', '中国计量大学截止日', 'Срок подачи в Цзилян'),
        value: t('30 June 2027', '2027 年 6 月 30 日', '30 июня 2027 года'),
        detail: t(
          'CJLU may adjust this date based on demand. No opening date appears in the guide. Check the portal before making plans.',
          '学校可按申请量调整截止日。简章未列开放日期，先在申请系统确认当期能否提交。',
          'Срок может измениться в зависимости от числа заявок. Дата открытия не указана, проверьте доступность формы в системе.',
        ), cutoff: '2027-06-30', source: 0,
      },
    ],
    sources: [
      { title: t('CJLU 2027 undergraduate guide and fee table', '中国计量大学 2027 年本科招生简章与费用表', 'Цзилян · правила приёма и тарифы на 2027 год'), url: 'https://sie.cjlu.edu.cn/info/1241/1911.htm' },
      { title: t('NPU 2027 undergraduate guide', '西北工业大学 2027 年本科招生简章', 'NPU · приём в бакалавриат в 2027 году'), url: 'https://studyat.nwpu.edu.cn/info/1089/2124.htm' },
      { title: t('NPU 2027 undergraduate catalogue', '西北工业大学 2027 年本科专业目录', 'NPU · каталог программ бакалавриата 2027 года'), url: 'https://studyat.nwpu.edu.cn/info/1203/5301.htm' },
    ],
    nextSteps: [
      t('Set your own tuition limit and compare the two annual rates.', '填入你的年度学费上限，再比较两校。', 'Задайте свой лимит на год обучения и сравните варианты.'),
      t('Check the exam requirements and your housing budget before paying any fee.', '缴费前核对考试要求，再单独计算住宿预算。', 'Перед оплатой проверьте экзамены и отдельно рассчитайте расходы на жильё.'),
    ],
    caution: t(
      'These limits cover tuition only. Application fees, living costs and any advance payments are separate. Confirm the current round with each university.',
      '这里只比较学费，报名费、生活费和预缴款项另算。提交前向学校确认当前批次。',
      'Сравнивается только обучение. Сборы, расходы на жизнь и авансы учитывайте отдельно. Уточните текущий тур в каждом вузе.',
    ),
    links: [
      { title: t('CJLU computer science bachelor’s', '中国计量大学计算机本科', 'Информатика в Цзилян'), path: '/programs/cjlu-computer-science-and-technology-bachelor' },
      { title: t('NPU computer science bachelor’s', '西北工业大学计算机本科', 'Информатика в NPU'), path: '/programs/northwestern-polytechnical-university-computer-science-and-technology-ba' },
    ],
  },
]
