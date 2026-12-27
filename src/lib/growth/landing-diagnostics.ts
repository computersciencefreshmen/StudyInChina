import type { growthReport } from './server'

type Counts = Awaited<ReturnType<typeof growthReport>>['conversion']['all']
type Observations = Pick<Counts, 'visits' | 'attempts' | 'successful' | 'results' | 'verified' | 'verifiedShortlists'>

// Presentation threshold for prioritising follow-up work, not a significance test.
export const reviewMinimum = 20

// successful is the intersection of attempts and results. A lost submit beacon
// must not turn a session with a result into an apparent entry-page drop.
export function matchingGaps(counts: Observations) {
  const { visits, attempts, successful, results, verified, verifiedShortlists } = counts
  const noAction = visits - attempts - results + successful
  const noResult = attempts - successful
  const missingSubmission = results - successful
  const unverified = results - verified
  const noShortlist = verified - verifiedShortlists
  const partition = [noAction, noResult, unverified, noShortlist, verifiedShortlists]
  if (![visits, attempts, successful, results, verified, verifiedShortlists, missingSubmission, ...partition]
    .every(n => Number.isSafeInteger(n) && n >= 0)) return
  return { noAction, noResult, unverified, noShortlist, missingSubmission }
}

export function matchingReview(landing: string, counts: Observations & Partial<Pick<Counts, 'noResults' | 'matchErrors'>>) {
  if (landing === 'unknown' || landing === 'other') return '入口类型不明确，先核对首访记录。'
  if (landing === 'contact' || landing === 'pricing') return '优先核对咨询和结账记录。'
  const gaps = matchingGaps(counts)
  if (!gaps) return '匹配记录不完整，暂不判断。'
  if (gaps.missingSubmission) return `${gaps.missingSubmission} 次有结果但缺提交记录，先检查事件上报。`
  if (counts.visits < reviewMinimum) return '样本较少，暂不排序。'
  const checks = [
    { count: gaps.noAction, step: '未提交匹配', action: landing === 'match'
      ? '检查手填入口和必填项。' : '确认读者有选校需求，再检查匹配入口和预填条件。' },
    { count: gaps.noResult, step: '提交后未见结果', action: counts.matchErrors
      ? `其中 ${counts.matchErrors} 次有报错，先检查接口。`
      : counts.noResults ? `其中 ${counts.noResults} 次返回空列表，检查筛选条件和目录覆盖。` : '核对接口响应和结果上报。' },
    { count: gaps.unverified, step: '有结果但未记录已核验匹配', action: '检查当前批次、学费和授课语言的官方证据。' },
    { count: gaps.noShortlist, step: '有已核验结果但没收藏或比较', action: '检查推荐相关性与收藏、比较入口。' },
  ]
  const highest = Math.max(...checks.map(item => item.count))
  if (!highest) return '本期未观察到匹配或初选缺口。'
  return checks.filter(item => item.count === highest).map(item =>
    `${item.count} 次${item.step}。${item.action}`).join(' ')
}

// Inquiry and matching are independent. A person can contact the team
// directly, or choose several plans in a single session.
export function inquiryReview(counts: Pick<Counts, 'interest' | 'interestInquiries' | 'inquiries' | 'lost'>) {
  const { interest, interestInquiries, inquiries, lost } = counts
  if (Number.isSafeInteger(lost) && lost > 0) return `${lost} 次留言失败且未收到，检查表单和投递。含非套餐留言。`
  if (![interest, interestInquiries, inquiries].every(n => Number.isSafeInteger(n) && n >= 0)
    || interestInquiries > Math.min(interest, inquiries)) return '咨询记录不完整。'
  if (!interest) return '未记录选择套餐咨询。'
  const pending = interest - interestInquiries
  if (!pending) return `选择咨询的 ${interest} 次都收到套餐留言。`
  return `选择咨询的 ${interest} 次中有 ${pending} 次未收到套餐留言。` +
    (interest < reviewMinimum ? '样本较少。' : '核对套餐说明和联系表单衔接。')
}
