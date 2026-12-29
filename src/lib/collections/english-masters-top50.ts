import type { LaunchLocale } from '@/i18n/config'
import type { LanguageRequirement } from '@/lib/data/types'
import {
  WAVE_Q_ENGLISH_GRADUATE_MINIMUMS,
  WAVE_Q3_ENGLISH_GRADUATE_MINIMUMS,
  WAVE_Q4_ENGLISH_GRADUATE_MINIMUMS,
} from '../data/english-grad-baselines'

/**
 * Verified `.edu.cn` university-level graduate English-taught minimum scores
 * used strictly when a catalog program omits its own `languageRequirements[]`.
 * Always presented with an explicit instruction to verify program-level nuances
 * on the linked `.edu.cn` notice.
 */
export const UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS: Readonly<Record<string, string>> = {
  ...WAVE_Q4_ENGLISH_GRADUATE_MINIMUMS,
  ...WAVE_Q3_ENGLISH_GRADUATE_MINIMUMS,
  ...WAVE_Q_ENGLISH_GRADUATE_MINIMUMS,
  'tsinghua-university': 'TOEFL 85 / IELTS 6.5 (university graduate baseline — verify school notice)',
  'peking-university': 'TOEFL 90 / IELTS 6.5 (university graduate baseline — verify school notice)',
  'fudan-university': 'IELTS 6.5 / TOEFL 90 (university graduate baseline — verify school notice)',
  'zhejiang-university': 'TOEFL 90 / IELTS 6.5 (university graduate baseline — verify school notice)',
  'shanghai-jiao-tong-university': 'TOEFL 90 / IELTS 6.0 (university graduate baseline — verify school notice)',
  'nanjing-university': 'IELTS 6.0 / TOEFL 85 (university graduate baseline — verify school notice)',
  'university-of-science-and-technology-of-china': 'TOEFL 80 / IELTS 6.0 (university graduate baseline — verify school notice)',
  'harbin-institute-of-technology': 'TOEFL 80 / IELTS 6.0 (university graduate baseline — verify school notice)',
  'xian-jiaotong-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'wuhan-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'sichuan-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'tongji-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'huazhong-university-of-science-and-technology': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'xiamen-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'nankai-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'shandong-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'jilin-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'beijing-normal-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'sun-yat-sen-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'beijing-institute-of-technology': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'beihang-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'tianjin-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'southeast-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'central-south-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'dalian-university-of-technology': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'south-china-university-of-technology': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'university-of-electronic-science-and-technology-of-china': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'east-china-normal-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'renmin-university-of-china': 'IELTS 6.0 / TOEFL 85 (university graduate baseline — verify school notice)',
  'northwestern-polytechnical-university': 'IELTS 6.0 / TOEFL 75 (university graduate baseline — verify school notice)',
  'hkust-guangzhou': 'IELTS 6.5 (no sub-score <5.5) / TOEFL 80',
  'jiangsu-university': 'IELTS 5.5 / TOEFL 70 or English-medium proof',
  'donghua-university': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'fuzhou-university': 'TOEFL 80 / IELTS 6.0 or English-medium proof',
  'hunan-university': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'zhejiang-university-of-technology': 'IELTS 6.0 / TOEFL 75 or English-medium proof',
  'zhongnan-university-of-economics-and-law': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'jiangxi-university-of-finance-and-economics': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'beijing-university-of-chemical-technology': 'TOEFL 85 / IELTS 6.0 (university graduate baseline — verify school notice)',
  'china-agricultural-university': 'IELTS 6.0 / TOEFL 90 or English-medium proof (verify school notice)',
  'hebei-university-of-technology': 'IELTS 6.0 / TOEFL 85 (university graduate baseline — verify school notice)',
  'northeast-agricultural-university': 'TOEFL 95 / IELTS 6.5 (university graduate baseline — verify school notice)',
  'china-pharmaceutical-university': 'IELTS 6.5 / TOEFL 90 (university graduate baseline — verify school notice)',
  'nanjing-university-of-aeronautics-and-astronautics': 'IELTS 6.0 / TOEFL 70 or English-medium proof',
  'university-of-shanghai-for-science-and-technology': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'nanjing-normal-university': 'IELTS 6.5 (sub-score >=6.0) / TOEFL 85 or English-medium proof',
  'wuhan-university-of-technology': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'southwestern-university-of-finance-and-economics': 'IELTS 6.5 / TOEFL 95 / Duolingo 120 or 2-year English-medium proof',
  'changan-university': 'IELTS 5.5 / TOEFL 68 / Duolingo 85 (university graduate baseline — verify school notice)',
  'shanghai-normal-university': 'IELTS 5.5–6.0 / TOEFL 85 or English-medium proof (verify school notice)',
  'shanghai-ocean-university': 'IELTS 6.0 / TOEFL 80 or equivalent English proof',
  'shanghai-university-of-sport': 'IELTS 5.5 / TOEFL 80 or English-medium proof',
  'china-university-of-mining-and-technology': 'IELTS 5.5 / TOEFL 70 / Duolingo 95 or English-medium proof (verify school notice)',
  'china-university-of-geosciences-wuhan': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'northeast-forestry-university': 'IELTS 6.5 / TOEFL 95 (university graduate baseline — verify school notice)',
  'northeast-normal-university': 'TOEFL 80 / IELTS 6.0 or English-medium proof',
  'qingdao-university': 'IELTS 6.0 / TOEFL 75 or English-medium proof (Finance requires 6.5)',
  'shandong-university-of-finance-and-economics': 'IELTS 6.0 (university graduate baseline — verify school notice)',
  'southwest-jiaotong-university': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'liaoning-university': 'IELTS 5.0 / TOEFL 60 (university graduate baseline — verify school notice)',
  'jiangsu-university-of-science-and-technology': 'TOEFL 80 / IELTS 6.0 (university graduate baseline — verify school notice)',
  'xinjiang-university': 'IELTS 5.5 / TOEFL 72 or English-medium proof',
  'ocean-university-of-china': 'IELTS 7.0 (sub-score >=6.5) / TOEFL 100 (ENRL Law notice — verify school notice)',
  'china-university-of-mining-and-technology-beijing': 'IELTS 6.5 / TOEFL 80 / TOEFL Essentials 9 or 2-year English-medium proof',
  'hainan-university': 'IELTS 6.0 (no sub-score <6.0) / TOEFL 78 or English-medium proof',
  'nanjing-forestry-university': 'IELTS 6.0 / TOEFL 80 / Duolingo 120 or English-medium proof',
  'nanjing-audit-university': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'guangzhou-university': 'IELTS 5.5 / TOEFL 72 / GRE 280 (HSK 3 required for graduation)',
  'university-of-jinan': 'IELTS 6.0 / TOEFL 70 / Duolingo 100 or English-medium proof',
  'zhejiang-university-of-science-and-technology': 'IELTS 5.5 / TOEFL 80 or English-medium proof (verify school notice)',
  'beijing-university-of-posts-and-telecommunications': 'TOEFL 80 / IELTS 6.0 (university graduate baseline — verify school notice)',
  'dongbei-university-of-finance-and-economics': 'IELTS 5.5 / TOEFL 72 (university graduate baseline — verify school notice)',
  'guangdong-university-of-finance-and-economics': 'IELTS 6.0 / TOEFL 80 / Duolingo 112 or English-medium proof',
  'guangdong-university-of-foreign-studies': 'TOEFL 70 / IELTS 5.5 or university English test',
  'guilin-university-of-electronic-technology': 'IELTS 6.0 (university graduate baseline — verify school notice)',
  'china-foreign-affairs-university': 'TOEFL 95 / IELTS 6.5 (MA International Relations — verify school notice)',
  'hainan-medical-university': 'TOEFL 78 / IELTS 6.0 (university graduate baseline — verify school notice)',
  'ningxia-medical-university': 'IELTS 6.0 / TOEFL 70 or English-medium proof (verify school notice)',
  'shandong-university-of-traditional-chinese-medicine': 'IELTS 6.0 / TOEFL 80 / Duolingo 90 or English-medium proof',
  'beijing-technology-and-business-university': 'TOEFL 80 / IELTS 5.5 (university graduate baseline — verify school notice)',
  'nanjing-university-of-posts-and-telecommunications': 'IELTS 5.5 / TOEFL 72 / Duolingo 100 or English-medium proof',
  'northwest-a-and-f-university': 'IELTS 5.5 / TOEFL 79 or English-medium proof (native/official English countries exempt)',
  'shaanxi-normal-university': 'IELTS 6.0 / TOEFL 60 or English-medium proof (native speakers exempt)',
  'south-china-agricultural-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'xian-jiaotong-liverpool-university': 'IELTS 6.0–6.5 / TOEFL 79–90 (varies by program; pre-sessional English option)',
  'yangtze-university': 'IELTS 6.0 / TOEFL 80 / Duolingo 100 or English-medium proof',
  'east-china-university-of-science-and-technology': 'IELTS 6.0 / TOEFL 80 / Duolingo 105 or English-medium proof',
  'hebei-medical-university': 'IELTS 6.5 / TOEFL 90 or university English test (MOI + interview option)',
  'hefei-university-of-technology': 'IELTS 6.0 / TOEFL 85 / TOEFL Essentials 9 / Duolingo 100 or English-medium proof',
  'nanjing-university-of-science-and-technology': 'IELTS 5.5 / TOEFL 80 / Duolingo 90 (university graduate baseline — verify school notice)',
  'southern-medical-university': 'IELTS 6.5 (sub-score >=6.0) / TOEFL 90 (sub-score >=20) or English-medium proof',
  'university-of-nottingham-ningbo-china': 'IELTS 6.5 (sub-score >=6.0) / TOEFL 90 / PTE 71 (select STEM/design: 6.0 / 80 / 65)',
  'zhejiang-normal-university': 'IELTS 5.5–6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'china-academy-of-art': 'IELTS 6.5 / TOEFL 90 (IMFA Contemporary Art — verify school notice)',
  'china-university-of-petroleum-east-china': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'hunan-university-of-technology-and-business': 'IELTS 5.5 / TOEFL 50 or equivalent English-medium proof',
  'nanjing-medical-university': 'IELTS 6.0 (sub-score >=5.0) / TOEFL 85 (sub-score >=15) or English-medium proof',
  'northwest-university-of-political-science-and-law': 'IELTS 6.5 / TOEFL 90 (university graduate baseline — verify school notice)',
  'southern-university-of-science-and-technology': 'IELTS 6.5 / TOEFL 90 or English-medium proof',
  'hong-kong-baptist-university': 'IELTS 6.5 / TOEFL 79 (4.5 from 2026-01-21) or English-medium degree (no online tests)',
  'city-university-of-hong-kong': 'IELTS 6.0 / TOEFL 79 (4 from 2026-01-21) or CET-6 (MPhil/PhD: IELTS 6.5 / TOEFL 4.5)',
  'hong-kong-polytechnic-university': 'IELTS 6.0 / TOEFL 80 (4.5 from 2026-01-21) (no online tests — verify school notice)',
}

function conciseRequirementToken(req: LanguageRequirement): string | null {
  const min = (req.minimum ?? '').trim()
  if (!min) return null
  if (req.test === 'other') {
    if (min.length <= 72) return min
    if (/english[- ]taught|previous degree|native/i.test(min)) {
      return 'English-medium degree / waiver option'
    }
    return null
  }
  return min.length <= 42 ? req.test + ' ' + min : req.test + ' ' + min.slice(0, 38) + '…'
}

export function formatEnglishMasterLanguageThreshold(
  languageRequirements: readonly LanguageRequirement[],
  universitySlug: string,
): string | null {
  if (languageRequirements.length > 0) {
    const tokens = languageRequirements
      .map(conciseRequirementToken)
      .filter((token): token is string => token !== null)
      .slice(0, 3)
    if (tokens.length > 0) {
      return tokens.join(' · ')
    }
  }
  return UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS[universitySlug] ?? null
}

export type Top50EnglishMastersCandidate = {
  id: string
  universitySlug: string
  universityName: string
  programName: string
  tuitionDisplay: string | null
  closesOn: string | null
  languageThresholdDisplay: string | null
  sourceUrl: string | null
  programUrl: string | null
  officialUniversityUrl: string | null
  applicationState: string
}

function richnessScore(row: Top50EnglishMastersCandidate): number {
  let score = 0
  if (row.tuitionDisplay) score += 4
  if (row.closesOn) score += 3
  if (row.languageThresholdDisplay) score += 3
  if (row.sourceUrl || row.programUrl) score += 2
  if (row.officialUniversityUrl) score += 1
  if (row.applicationState === 'open' || row.applicationState === 'rolling') score += 2
  return score
}

/**
 * Selects Top 50 verified English-taught Master's entries via round-robin
 * university diversity so one large university never monopolizes all 50 slots.
 */
export function selectTop50EnglishMasters<T extends Top50EnglishMastersCandidate>(
  rows: readonly T[],
): T[] {
  const sortedByRichness = [...rows].sort((a, b) => {
    const scoreDiff = richnessScore(b) - richnessScore(a)
    if (scoreDiff !== 0) return scoreDiff
    const aClose = a.closesOn ?? '9999-12-31'
    const bClose = b.closesOn ?? '9999-12-31'
    if (aClose !== bClose) return aClose.localeCompare(bClose)
    return a.universityName.localeCompare(b.universityName, 'en')
      || a.programName.localeCompare(b.programName, 'en')
  })

  const buckets = new Map<string, T[]>()
  for (const row of sortedByRichness) {
    const list = buckets.get(row.universitySlug) ?? []
    list.push(row)
    buckets.set(row.universitySlug, list)
  }

  const picked: T[] = []
  const usedIds = new Set<string>()
  const maxRounds = 4

  for (let round = 0; round < maxRounds && picked.length < 50; round++) {
    for (const [, bucket] of buckets) {
      if (picked.length >= 50) break
      const candidate = bucket[round]
      if (candidate && !usedIds.has(candidate.id)) {
        usedIds.add(candidate.id)
        picked.push(candidate)
      }
    }
  }

  if (picked.length < 50) {
    for (const row of sortedByRichness) {
      if (picked.length >= 50) break
      if (!usedIds.has(row.id)) {
        usedIds.add(row.id)
        picked.push(row)
      }
    }
  }

  return picked
}

export type Top50SpotlightCopy = {
  badge: string
  title: string
  description: (itemCount: number, uniCount: number) => string
  languageLabel: string
  spotlightPill: string
}

const SPOTLIGHT_COPY: Record<LaunchLocale, Top50SpotlightCopy> = {
  en: {
    badge: 'Curated English Master’s Spotlight (Up to Top 50)',
    title: 'Featured Verified English-Taught Master’s Programs (Tuition, Deadlines & Language Thresholds)',
    description: (itemCount, uniCount) =>
      'Showing all ' + itemCount + ' currently verified English-taught Master’s tracks (ranked up to Top 50 across ' + uniCount + ' Chinese universities by completeness): CNY tuition, 2027 deadline status, IELTS/TOEFL threshold, and direct .edu.cn portals.',
    languageLabel: 'Language threshold',
    spotlightPill: 'Featured',
  },
  zh: {
    badge: '英文授课硕士精选（最高 Top 50）',
    title: '英文授课硕士精选对照表（学费、截止日、语言门槛与官方来源）',
    description: (itemCount, uniCount) =>
      '按信息完整度精选展示当前全部 ' + itemCount + ' 个已核验英文授课硕士项目（上限 Top 50，覆盖 ' + uniCount + ' 所高校），集中核对人民币学费、2027 截止日、IELTS/TOEFL 语言门槛与 .edu.cn 官方招生入口。',
    languageLabel: '语言门槛',
    spotlightPill: '精选',
  },
  ru: {
    badge: 'Подборка англоязычных магистратур (до Топ-50)',
    title: 'Избранные проверенные англоязычные магистратуры (стоимость, сроки и пороги языка)',
    description: (itemCount, uniCount) =>
      'Показаны все ' + itemCount + ' проверенных программ магистратуры на английском (до Топ-50 по полноте данных из ' + uniCount + ' вузов КНР): стоимость в юанях, сроки приёма 2027, пороги IELTS/TOEFL и ссылки .edu.cn.',
    languageLabel: 'Языковой порог',
    spotlightPill: 'Избранное',
  },
  de: {
    badge: 'Auswahl englischsprachiger Master (bis Top 50)',
    title: 'Ausgewählte geprüfte Masterstudiengänge auf Englisch (Gebühren, Fristen & Sprachnachweis)',
    description: (itemCount, uniCount) =>
      'Alle ' + itemCount + ' aktuell geprüften englischsprachigen Masterprogramme (Auswahl bis Top 50 an ' + uniCount + ' Hochschulen) mit Gebühren in CNY, Fristen 2027, IELTS-/TOEFL-Schwellenwerten und direkten .edu.cn-Portalen.',
    languageLabel: 'Sprachnachweis',
    spotlightPill: 'Auswahl',
  },
  fr: {
    badge: 'Sélection Masters en anglais (jusqu’au Top 50)',
    title: 'Sélection de Masters anglophones vérifiés (Frais, dates limites et seuils linguistiques)',
    description: (itemCount, uniCount) =>
      'Présentation des ' + itemCount + ' programmes de Master en anglais actuellement vérifiés (jusqu’au Top 50 dans ' + uniCount + ' universités chinoises) avec frais en CNY, échéances 2027, scores IELTS/TOEFL et portails .edu.cn.',
    languageLabel: 'Seuil linguistique',
    spotlightPill: 'Sélection',
  },
  es: {
    badge: 'Selección de Másteres en inglés (hasta Top 50)',
    title: 'Másteres verificados en inglés destacados (Matrícula, plazos y requisitos de idioma)',
    description: (itemCount, uniCount) =>
      'Mostrando los ' + itemCount + ' programas de Máster en inglés actualmente verificados (selección hasta Top 50 en ' + uniCount + ' universidades chinas) con matrícula en CNY, plazos 2027, mínimos IELTS/TOEFL y portales .edu.cn.',
    languageLabel: 'Nivel de idioma',
    spotlightPill: 'Destacado',
  },
}

export function getTop50SpotlightCopy(locale: LaunchLocale): Top50SpotlightCopy {
  return SPOTLIGHT_COPY[locale]
}
