import type { LaunchLocale } from '@/i18n/config'
import type { CollectedProgramItem } from '@/lib/catalog/unified-program-types'
import { isRucBbaListing, rucBba } from './ruc-global-bba'

type Language = 'en' | 'zh' | 'ru'
type Translation = Record<Language, string>
type Notice = {
  // Optional precision for a verified calendar day. This cannot create a
  // deadline or transfer a particular programme's time to other intakes.
  cutoff?: { cycleId: string; closesOn: string; sourceId: string; beijingTime: string }
  checked: string
  // First day on which this advice is no longer displayed, in Shanghai.
  removeOn: string
  url: string
  englishUrl?: string
  title: Translation
  answer: Translation
}

// Supplemental information only. These notices cannot create open programs,
// confer eligibility for matching or make a school eligible for a paid plan.
const notices: Readonly<Partial<Record<string, Notice>>> = {
  'renmin-university-of-china': {
    checked: '2026-12-27', removeOn: '2027-01-27',
    url: rucBba.dates,
    cutoff: { cycleId: rucBba.cycleId, closesOn: '2027-04-30', sourceId: 'src-ruc-bba-dates-20261227', beijingTime: '17:00' },
    title: { en: 'Global BBA application window', zh: '人大商学院 Global BBA 申请时间', ru: 'Сроки подачи на Global BBA' },
    answer: {
      en: 'Global BBA applications close on 30 April 2027 at 17:00 Beijing time. The school reviews submissions as they arrive.',
      zh: 'Global BBA 的申请截止时间为北京时间 2027 年 4 月 30 日 17:00。学院滚动审核，建议尽早提交。',
      ru: 'Срок подачи на Global BBA — 30 апреля 2027 года до 17:00 по Пекину. Заявки рассматривают по мере поступления.',
    },
  },
  'henan-university-of-technology': {
    checked: '2026-12-27', removeOn: '2027-01-01',
    url: 'https://sie.haut.edu.cn/info/1189/21486.htm',
    title: { en: 'Spring 2027 Chinese language course', zh: '2027 年春季汉语进修班', ru: 'Курс китайского языка весной 2027 года' },
    answer: {
      en: 'The spring 2027 Chinese course lists 31 December 2026 as the deadline. It may close earlier if all 30 places fill.',
      zh: '2027 年春季语言生项目的报名截止日为 2026 年 12 月 31 日，招满 30 人会提前结束。请先核对剩余名额。',
      ru: 'Заявки на курс китайского языка весной 2027 года принимают до 31 декабря 2026 года. При наборе 30 человек приём завершат раньше.',
    },
  },
  'hainan-normal-university': {
    checked: '2026-12-27', removeOn: '2027-01-27',
    url: 'https://gjwh.hainnu.edu.cn/2026/1101/c1344a171066/page.htm',
    englishUrl: 'https://gjwh.hainnu.edu.cn/2026/1101/c1344a171074/page.htm',
    title: { en: '2027 CSC Type A pre-admission', zh: '2027 年 CSC A 类预录取', ru: 'Предварительное зачисление по CSC типа A на 2027 год' },
    answer: {
      en: 'For a 2027 CSC Type A pre-admission letter, apply in the university portal and send the separate email request in the guide.',
      zh: '申请 2027 年 CSC 国别双边项目预录取函，须在校方系统提交材料，同时按简章要求发送申请邮件。仅网申不予受理。',
      ru: 'Для предварительного зачисления по CSC типа A на 2027 год подайте заявку на портале вуза и отдельно отправьте запрос по электронной почте согласно инструкции.',
    },
  },
  'yangtze-university': {
    checked: '2026-12-27', removeOn: '2027-01-27',
    url: 'https://jky.yangtzeu.edu.cn/info/1122/3565.htm',
    title: { en: 'Computer Science supervisor letter', zh: '计算机学院导师接收函', ru: 'Письмо руководителя на факультете компьютерных наук' },
    answer: {
      en: 'For the Computer Science CSC route, upload the supervisor letter with your application. The letter alone guarantees neither admission nor funding.',
      zh: '按计算机学院的 CSC 申请说明，需联系导师并上传接收函。签字只表示导师愿意接收，录取与资助仍须等待正式结果。',
      ru: 'Для заявки CSC на факультет компьютерных наук приложите согласие научного руководителя. Оно не гарантирует зачисления или стипендии.',
    },
  },
}

export function closingTime(cycle: { id: string; closesOn: string | null; sourceIds: string[] }, today: string) {
  for (const note of Object.values(notices)) {
    if (!note?.cutoff || note.checked > today || note.removeOn <= today) continue
    const { cycleId, closesOn, sourceId, beijingTime } = note.cutoff
    if (cycle.id === cycleId && cycle.closesOn === closesOn && cycle.sourceIds.includes(sourceId)) return beijingTime
  }
}

function getNotice(slug: string) {
  return Object.hasOwn(notices, slug) ? notices[slug] : undefined
}

export function universityNotice(slug: string, locale: LaunchLocale, today: string) {
  const notice = getNotice(slug)
  if (!notice || today < notice.checked || today >= notice.removeOn) return
  if (locale !== 'en' && locale !== 'zh' && locale !== 'ru') return
  return {
    url: locale === 'zh' ? notice.url : notice.englishUrl ?? notice.url,
    title: notice.title[locale], answer: notice.answer[locale], checked: notice.checked,
  }
}

// A school notice normally has no bearing on an imported programme. Scope
// this exception to the exact listing we checked, never to the university alone.
export function collectedProgramNotice(item: CollectedProgramItem, locale: LaunchLocale, today: string) {
  const record = item.collected
  if (item.university?.slug !== 'renmin-university-of-china' || item.degree !== 'bachelor'
    || item.languages.length !== 1 || item.languages[0] !== 'English'
    || !isRucBbaListing(record)) return
  return universityNotice(item.university.slug, locale, today)
}

export function universityNoticeDate(slug: string, today: string, otherwise: string) {
  const notice = getNotice(slug)
  if (!notice || today < notice.checked) return otherwise
  const changed = today >= notice.removeOn ? notice.removeOn : notice.checked
  return changed > otherwise ? changed : otherwise
}
