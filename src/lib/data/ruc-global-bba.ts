import type { ThirdPartyProgram } from '../third-party-programs'
import type { AuditMeta } from './types'

// RUC lists a single English bachelor (Global BBA) for 2027. The archived
// identity uses the longer title "Global BBA Program". Do not drop "Program"
// across the whole catalogue or use a title alone to merge other tracks.
export const rucBba = {
  programId: 'program-db2769189aaa7a7b1fb9241a',
  cycleId: 'cycle-ruc-global-bba-english-2027',
  universityId: 'uni-renmin-university-of-china',
  originalSource: 'src-maintenance-identity-1d6a56495b6525b2d772d875',
  originalPage: 'https://en.rmbs.ruc.edu.cn/Media/News/79fdb16d8aab4c94bffcab87d40942a1.htm',
  overview: 'https://en.ruc.edu.cn/2025-09/29/c_3143.htm',
  process: 'https://globalbba.rmbs.ruc.edu.cn/Admissions/ApplicationProcess/index.htm',
  dates: 'https://globalbba.rmbs.ruc.edu.cn/Admissions/KeyTimelines/index.htm',
  fees: 'https://globalbba.rmbs.ruc.edu.cn/FeesFunding/index.htm',
  faq: 'https://globalbba.rmbs.ruc.edu.cn/Admissions/FAQs/index.htm',
} as const

export function isRucBbaListing(record: ThirdPartyProgram) {
  return record.provider === 'CUCAS' && record.id === 'cucas-61336' && record.sourceId === '61336'
    && record.schoolId === 'cucas-ruc' && record.name === 'Global BBA'
    && record.sourceUrl === 'https://ruc.cucas.cn/program/Global-BBA-61336.html'
}

// A key-dates page cannot support the tuition or language signals. A missing
// field-specific source must leave that signal unknown.
const sourcesByField = new Map<string, 'overview' | 'fees' | 'process' | 'dates' | 'faq'>([
  ['closesOn', 'dates'], ['academicYear', 'dates'], ['intake', 'faq'],
  ['durationMonths', 'fees'], ['tuitionStatus', 'fees'], ['tuitionPeriod', 'fees'], ['tuitionCny', 'fees'],
  ['applyUrl', 'process'], ['applicationFeeCny', 'process'], ['applicationMaterials', 'process'],
  ['eligibility', 'process'], ['languageRequirements', 'process'], ['teachingLanguage', 'overview'],
])

export function matchSourceUrl(record: AuditMeta & { id?: string }, field: string, urls: Map<string, string>) {
  if (record.id === rucBba.programId || record.id === rucBba.cycleId) {
    const key = sourcesByField.get(field)
    if (key) {
      const id = 'src-ruc-bba-' + key + '-20261227'
      return record.sourceIds.includes(id) && urls.get(id) === rucBba[key] ? rucBba[key] : undefined
    }
  }
  return record.sourceIds.map(id => urls.get(id)).find(Boolean)
}
