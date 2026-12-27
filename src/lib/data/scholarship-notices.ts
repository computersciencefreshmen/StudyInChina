import type { LaunchLocale } from '@/i18n/config'
import { getScholarshipEnrichment, type ScholarshipEnrichment } from './scholarship-2027-enrichment'

type Notice = {
  url: string
  deadline: string | null
  scope: Record<'zh' | 'ru' | 'en', string>
}

const reviewedOn = '2026-12-27'

// These notices check the date and admission route only. Neither a program
// deadline nor an application login proves a cutoff for a different award.
const notices: Readonly<Partial<Record<string, Notice>>> = {
  'exp-csc-yes-china': {
    url: 'https://www.cscse.edu.cn/italy/lxzg/lxzg/2026111123405129736/',
    deadline: '2027-03-29',
    scope: {
      en: 'Submit the YES China application in the CSC system by 23:59 Beijing time. Get university pre-admission earlier.',
      zh: '卓越奖学金须在北京时间 23:59 前完成留学基金委系统申报。先向高校申请预录取。',
      ru: 'Заявку YES China подайте в системе CSC до 23:59 по пекинскому времени. Предварительное зачисление в вуз оформите раньше.',
    },
  },
  'exp-uni-c9-tsinghua-freshman': {
    url: 'https://international.join-tsinghua.edu.cn/Admission1/Freshmen_Scholarships1.htm',
    deadline: null,
    scope: {
      en: 'Request the freshman scholarship when you apply for undergraduate admission. Check your own admission round.',
      zh: '本科新生奖学金随本科入学申请一同提交，请核对自己所在的招生轮次。',
      ru: 'Заявку на стипендию подают вместе с заявкой на бакалавриат. Уточните срок своего этапа приёма.',
    },
  },
  'exp-uni-c9-sjtu-postgraduate-scholarship': {
    url: 'https://global.sjtu.edu.cn/en/storage/global/web/en/page/2026/11/add6c176490f982cb3a41a734ac463f2.pdf#page=2',
    deadline: '2027-03-31',
    scope: {
      en: 'This date covers SJTU and Shanghai Government scholarships. The final CSC round through SJTU closes on 15 February 2027.',
      zh: '此日期适用于交大校级和上海市政府奖学金。通过交大申请中国政府奖学金的最后一轮在 2027 年 2 月 15 日截止。',
      ru: 'Срок относится к стипендиям SJTU и правительства Шанхая. Последний этап CSC через SJTU завершается 15 февраля 2027 года.',
    },
  },
  'exp-uni-c9-zju-postgraduate-scholarship': {
    url: 'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95575a3225413/page.htm',
    deadline: null,
    scope: {
      en: 'Check the exact graduate award. The provincial scholarship has a separate call and its date may differ.',
      zh: '请核对研究生奖学金全名。浙江省政府奖学金另有通知，其截止日不能直接套用到校级奖项。',
      ru: 'Уточните название стипендии для магистрантов или аспирантов. Стипендия провинции Чжэцзян имеет свой срок.',
    },
  },
  'exp-uni-985a-hust-csc-high-level-postgrad': {
    url: 'https://iso.hust.edu.cn/Scholarships/Chinese_University_Program_CUP_.htm?level=71&name=master-s-programs',
    deadline: '2027-02-25',
    scope: {
      en: 'HUST requires the online application, materials and payment before this date. Check earlier faculty steps.',
      zh: '华中科技大学中国政府奖学金校方渠道要求在该日期前完成网申、材料提交和缴费。请提前核查院系环节。',
      ru: 'До этой даты подайте заявку и документы в системе HUST и оплатите взнос. Проверьте сроки факультета.',
    },
  },
  'exp-uni-985a-scut-csc-high-level-postgrad': {
    url: 'https://sie.scut.edu.cn/_upload/article/files/dd/e8/3029ebc44444b2c76dddaaf11d7c/b37b28cc-270d-4330-aa57-1f42784cc4ee.pdf#page=63',
    deadline: null,
    scope: {
      en: 'SCUT lists October to February for this route. Get pre-admission and confirm the exact CSC deadline with the university.',
      zh: '华南理工简章列出的申请期为 10 月至次年 2 月。请提前办预录取，并向学校核对当期 CSC 系统截止日。',
      ru: 'В справочнике SCUT указан период с октября по февраль. Получите предварительное зачисление и уточните точный срок CSC.',
    },
  },
  'exp-uni-985a-tongji-excellence-scholarship': {
    url: 'https://study.tongji.edu.cn/info/1010/1182.htm',
    deadline: '2027-03-20',
    scope: {
      en: 'Graduate Excellence Scholarship applications run from 10 January 2027. The university’s CSC round has a separate deadline.',
      zh: '同济研究生国际学生卓越奖学金自 2027 年 1 月 10 日起受理。高水平研究生项目另有截止时间。',
      ru: 'Приём заявок на стипендию Tongji Excellence для магистрантов и аспирантов открыт с 10 января 2027 года. У CSC другой срок.',
    },
  },
  'exp-uni-985a-bnu-new-international-student-scholarship': {
    url: 'https://admission-is.bnu.edu.cn/jxj/xxjxj/bjsfdxxsjxj/index.html',
    deadline: null,
    scope: {
      en: 'Follow the admission guide for your degree. A doctoral deadline does not cover all new students.',
      zh: '请按学位层次查看招生简章。博士招生的截止日期不能用于所有新生。',
      ru: 'Сверьте дату с правилами приёма на свою ступень. Срок для аспирантуры не распространяется на всех первокурсников.',
    },
  },
  'exp-uni-985a-ruc-csc-high-level-postgrad': {
    url: 'https://mbaen.rmbs.ruc.edu.cn/docs/2026-11/10e234582ab64c72ac7fb7e39d342e5e.pdf#page=2',
    deadline: null,
    scope: {
      en: 'Only the Global Talents English master’s guide specifies the first round ending 15 January 2027 at 17:00 Beijing time for CSC Type B. Check your program.',
      zh: '人大 Global Talents 英文硕士的 CSC B 类限第一轮，北京时间 2027 年 1 月 15 日 17:00 截止。其他项目请查各自简章。',
      ru: 'Для англоязычной магистратуры Global Talents заявки CSC B принимаются в первом туре до 17:00 по Пекину 15 января 2027 года. Для других программ проверьте их правила.',
    },
  },
  'exp-uni-985a-nankai-csc-high-level-postgrad': {
    url: 'https://sie.nankai.edu.cn/info/1046/1906.htm',
    deadline: '2027-03-20',
    scope: {
      en: 'Nankai CSC Type B for master’s and doctoral applicants. Arrange pre-admission and complete both systems using agency code 10055.',
      zh: '南开大学高水平研究生项目（B 类）面向硕博申请人。请提前办预录取并按通知完成两个系统的申请，机构代码 10055。',
      ru: 'Для магистратуры и аспирантуры Нанькай по CSC B заранее оформите предварительное зачисление и подайте заявки в обеих системах. Код вуза 10055.',
    },
  },
  'exp-uni-985a-xmu-csc-high-level-postgrad': {
    url: 'https://admissions.xmu.edu.cn/info/1038/1863.htm',
    deadline: '2027-02-20',
    scope: {
      en: 'Xiamen University’s CSC university route for postgraduate applicants. Check program-specific requirements before submitting.',
      zh: '厦门大学中国政府奖学金高校研究生渠道。请先核对专业要求，再按学校指引提交。',
      ru: 'Университетский канал CSC Сямэньского университета для магистрантов и аспирантов. Сверьте требования программы.',
    },
  },
  'exp-uni-985b-seu-president-scholarship': {
    url: 'https://cis.seu.edu.cn/hwenglish/14010/list.htm',
    deadline: null,
    scope: {
      en: 'SEU lists November 2026 to May 2027 for its university scholarship. Confirm the award category and closing day.',
      zh: '东南大学校级奖学金申请期为 2026 年 11 月至 2027 年 5 月。请向学校确认具体奖项和截止日。',
      ru: 'Для стипендии SEU указан период с ноября 2026 по май 2027 года. Уточните категорию и последний день приёма.',
    },
  },
  'exp-gap-lzu-csc-university-program': {
    url: 'https://apply.lzu.edu.cn/en/site/login',
    deadline: null,
    scope: {
      en: 'The university application portal does not establish a deadline. Confirm the current postgraduate CSC call with Lanzhou University.',
      zh: '兰州大学申请系统入口无法证明截止日。请向学校核对当期高水平研究生项目通知。',
      ru: 'Портал Ланьчжоуского университета сам по себе не подтверждает дату. Уточните текущий срок CSC для магистратуры и аспирантуры.',
    },
  },
  'exp-gap-ustb-chancellor-dingxin-scholarship': {
    url: 'https://isc.ustb.edu.cn/tz/a888ec9a007048f49a68d2607c63b6a0.htm',
    deadline: '2027-04-30',
    scope: {
      en: 'This deadline is for USTB’s Chancellor’s Dingxin Scholarship. The Beijing Government Scholarship follows another schedule.',
      zh: '此日期适用于北京科技大学“鼎新”校长奖学金。北京市外国留学生奖学金另有安排。',
      ru: 'Срок указан для стипендии ректора USTB Dingxin. У стипендии правительства Пекина другой график.',
    },
  },
  'schol-prov2027-university-of-science-and-technology-beijing': {
    url: 'https://isc.ustb.edu.cn/jxj/e627fa395545466bb4cc093def76b50e.htm',
    deadline: '2027-06-15',
    scope: {
      en: 'This date is for new students applying at USTB for the Beijing Government Scholarship. Continuing students should check their own notice.',
      zh: '此日期适用于在北京科技大学申请北京市外国留学生奖学金的新生。在校生请查另行通知。',
      ru: 'Срок относится к новым студентам USTB, подающим заявку на стипендию правительства Пекина. Для действующих студентов есть отдельное объявление.',
    },
  },
  'schol-prov2027-shanghai-university-of-sport': {
    url: 'https://admission.sus.edu.cn/html/article_content/202612/2CC06CC76CCC40B9A213CB8C8BCDC8DC.shtml',
    deadline: '2027-04-30',
    scope: {
      en: 'Shanghai Government Scholarship at Shanghai University of Sport. Check Class A or B eligibility in the municipal award notice.',
      zh: '上海体育大学上海市外国留学生政府奖学金。请在市政府奖学金项目简章中核对 A 类或 B 类资格。',
      ru: 'Стипендия правительства Шанхая в Шанхайском университете спорта. Уточните условия категории A или B в объявлении.',
    },
  },
}

type PublishedEnrichment = ScholarshipEnrichment & {
  dateReview?: Notice & { reviewedOn: string }
}

export function getPublicScholarshipEnrichment(slug: string, today: string): PublishedEnrichment | null {
  const entry = getScholarshipEnrichment(slug)
  if (!entry || entry.verifiedAt > today) return null
  const notice = Object.hasOwn(notices, slug) ? notices[slug] : undefined
  if (!notice || today < reviewedOn) {
    // The raw imports are kept for provenance. Avoid publishing a new exact
    // cutoff until a dated notice for that particular award is available.
    if (!entry.deadline2027) return entry
    return { ...entry, deadline2027: null, cycleWindowHint: undefined, missingFieldsNote: undefined }
  }
  return {
    ...entry,
    officialSourceUrl: notice.url,
    deadline2027: notice.deadline,
    cycleWindowHint: notice.deadline ? undefined : notice.scope,
    missingFieldsNote: undefined,
    dateReview: { ...notice, reviewedOn },
  }
}

export function scholarshipTiming(entry: PublishedEnrichment | null, locale: LaunchLocale) {
  const text = entry?.dateReview?.scope
  if (text) return locale === 'ru' ? text.ru : locale === 'zh' ? text.zh : text.en
  return locale === 'zh' ? entry?.cycleWindowHint?.zh : entry?.cycleWindowHint?.en
}

export const scholarshipReferenceLabel = {
  zh: '申请参考', en: 'Planning reference', ru: 'Справочные данные',
  de: 'Orientierung', fr: 'À titre indicatif', es: 'Información orientativa',
} as const
