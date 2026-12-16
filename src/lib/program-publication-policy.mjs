// Keep confirmed withdrawals effective when an older feed or bundled fallback is read.
// This module must stay pure JS (no server-only, no multi-MB JSON imports) so
// both Node scripts and src/proxy.ts can share the exact withdrawal policy.

export const WITHDRAWN_SCHOOL_IDS = new Set([
  'cucas-snmandarin',
  'cucas-ltl',
  'cucas-mh',
  'cucas-im',
  'cucas-lmc',
  'cucas-shuoba',
  'cucas-careerchina',
  'cucas-huiwen',
  'sicas-369',
  'sicas-352',
])

const COMMERCIAL_TRAINING_SCHOOL_NAMES = new Set([
  'sn mandarin',
  'ltl mandarin school',
  'mandarin house',
  'instant mandarin',
  'lotus mandarin center',
  'shuoba!',
  'shuoba',
  'career china & tal',
  'career china',
  'beijing huiwen middle school',
  'qingdao no.1 international school of shandong province',
])

export const WITHDRAWN_PROGRAM_IDS = new Set([
  // Confirmed withdrawn / test / extension-letter listings
  'sicas-27165', 'sicas-27166', 'sicas-27167', 'sicas-27170', 'sicas-27171',
  'sicas-27172', 'sicas-27173', 'sicas-27174', 'sicas-27169', 'sicas-28797',
  // Commercial language training & K-12 non-university listings
  'cucas-42674', 'cucas-60116', 'cucas-63457', 'cucas-63486', 'cucas-63487',
  'cucas-63488', 'cucas-63489', 'cucas-63490', 'cucas-66750', 'cucas-66849',
  'cucas-72310', 'cucas-72942', 'cucas-88588',
  'sicas-29602', 'sicas-29603', 'sicas-29604',
  // Non-university SICAS School (sicas-352) service/gift/training items
  'sicas-26959', 'sicas-26961', 'sicas-27046', 'sicas-27048', 'sicas-27049',
  'sicas-27050', 'sicas-27063', 'sicas-27066', 'sicas-27069', 'sicas-27080',
  'sicas-27094', 'sicas-27096', 'sicas-27344', 'sicas-27346', 'sicas-27347',
  'sicas-27348', 'sicas-27349', 'sicas-27350', 'sicas-27351', 'sicas-27352',
  'sicas-27353', 'sicas-27354', 'sicas-27355', 'sicas-27356', 'sicas-27371',
  'sicas-27372', 'sicas-27373', 'sicas-27374', 'sicas-27375', 'sicas-27376',
  'sicas-27377', 'sicas-27378', 'sicas-27379', 'sicas-27380', 'sicas-27381',
  'sicas-27382', 'sicas-27383', 'sicas-27384', 'sicas-27385', 'sicas-27386',
  'sicas-27387', 'sicas-27388', 'sicas-27389', 'sicas-27390', 'sicas-27391',
  'sicas-27392', 'sicas-27393', 'sicas-27394', 'sicas-27395', 'sicas-27396',
  'sicas-27397', 'sicas-27398', 'sicas-27399', 'sicas-27401', 'sicas-27402',
  'sicas-27403', 'sicas-27404', 'sicas-27405', 'sicas-27406', 'sicas-27407',
  'sicas-27408', 'sicas-27409', 'sicas-27410', 'sicas-27411', 'sicas-27412',
  'sicas-27413', 'sicas-27414', 'sicas-27416', 'sicas-27592', 'sicas-27659',
  'sicas-27660', 'sicas-27661', 'sicas-27662', 'sicas-28100', 'sicas-28101',
  'sicas-28102', 'sicas-28103', 'sicas-28104', 'sicas-28105', 'sicas-28106',
  'sicas-28107', 'sicas-28108', 'sicas-28109', 'sicas-28302', 'sicas-28372',
  'sicas-28401', 'sicas-29124', 'sicas-29542', 'sicas-29543', 'sicas-29544',
  'sicas-29782', 'sicas-29796', 'sicas-29800', 'sicas-29803', 'sicas-29804',
  'sicas-29806', 'sicas-29809', 'sicas-29893', 'sicas-29894', 'sicas-29895',
  'sicas-30237',
])

const ADMINISTRATIVE_SERVICE_NAME = /^(?:extension letter(?: from university)?|visa guarantee service|sicas express mailing service\b.*|sicas (?:online )?(?:visa|pre-departure|training|gift|caring|plus|one\b).*|sicas\s*[-–]*\s*\d*)$/iu

export function isWithdrawnProgramSlugOrId(slugOrId) {
  if (typeof slugOrId !== 'string') return false
  const normalized = slugOrId.normalize('NFKC').trim().toLowerCase()
  return Boolean(normalized && WITHDRAWN_PROGRAM_IDS.has(normalized))
}

export function programWithdrawalReason(record) {
  if (!record || typeof record !== 'object') return null
  const id = typeof record.id === 'string' ? record.id.normalize('NFKC').trim().toLowerCase() : ''
  const schoolId = typeof record.schoolId === 'string' ? record.schoolId.normalize('NFKC').trim().toLowerCase() : ''
  const schoolName = typeof record.schoolName === 'string'
    ? record.schoolName.normalize('NFKC').replace(/\s+/gu, ' ').trim().toLowerCase()
    : ''
  const name = typeof record.name === 'string' ? record.name.normalize('NFKC').trim() : ''

  if (/^test\s*\d+$/iu.test(name)) return 'test_listing'
  if (schoolId === 'sicas-352' || schoolName === 'sicas school') return 'administrative_service'
  if (WITHDRAWN_SCHOOL_IDS.has(schoolId) || COMMERCIAL_TRAINING_SCHOOL_NAMES.has(schoolName)) {
    return 'commercial_training'
  }
  if (record.provider === 'SICAS' && ADMINISTRATIVE_SERVICE_NAME.test(name)) {
    return 'administrative_service'
  }
  if (id && WITHDRAWN_PROGRAM_IDS.has(id)) return 'withdrawn_listing'
  return null
}
