import type { RealityCheckSummary } from './types'
import { BASE_CITY_REALITY_CHECKS } from './city-shards/city-shard-base'
import { CITY_SHARD_REALITY_CHECKS as CITY_SHARD_1_REALITY_CHECKS } from './city-shards/city-shard-1'
import { CITY_SHARD_REALITY_CHECKS as CITY_SHARD_2_REALITY_CHECKS } from './city-shards/city-shard-2'
import { CITY_SHARD_REALITY_CHECKS as CITY_SHARD_3_REALITY_CHECKS } from './city-shards/city-shard-3'
import { BASE_UNIVERSITY_REALITY_CHECKS } from './university-shards/uni-shard-base'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_1_REALITY_CHECKS } from './university-shards/uni-shard-1'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_2_REALITY_CHECKS } from './university-shards/uni-shard-2'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_3_REALITY_CHECKS } from './university-shards/uni-shard-3'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_4_REALITY_CHECKS } from './university-shards/uni-shard-4'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_5_REALITY_CHECKS } from './university-shards/uni-shard-5'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_6_REALITY_CHECKS } from './university-shards/uni-shard-6'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_7_REALITY_CHECKS } from './university-shards/uni-shard-7'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_8_REALITY_CHECKS } from './university-shards/uni-shard-8'

/** Base entries take precedence over Wave B shard entries for the same slug. */
export const CITY_REALITY_CHECKS: Record<string, RealityCheckSummary> = {
  ...CITY_SHARD_1_REALITY_CHECKS,
  ...CITY_SHARD_2_REALITY_CHECKS,
  ...CITY_SHARD_3_REALITY_CHECKS,
  ...BASE_CITY_REALITY_CHECKS,
}

export const UNIVERSITY_REALITY_CHECKS: Record<string, RealityCheckSummary> = {
  ...UNI_SHARD_1_REALITY_CHECKS,
  ...UNI_SHARD_2_REALITY_CHECKS,
  ...UNI_SHARD_3_REALITY_CHECKS,
  ...UNI_SHARD_4_REALITY_CHECKS,
  ...UNI_SHARD_5_REALITY_CHECKS,
  ...UNI_SHARD_6_REALITY_CHECKS,
  ...UNI_SHARD_7_REALITY_CHECKS,
  ...UNI_SHARD_8_REALITY_CHECKS,
  ...BASE_UNIVERSITY_REALITY_CHECKS,
}

const UNIVERSITY_ALIASES: Record<string, string> = {
  'tsinghua university': 'tsinghua-university',
  '清华大学': 'tsinghua-university',
  'университет цинхуа': 'tsinghua-university',
  'shanghai jiao tong university': 'shanghai-jiao-tong-university',
  '上海交通大学': 'shanghai-jiao-tong-university',
  'шанхайский университет цзяотун': 'shanghai-jiao-tong-university',
  'city university of hong kong': 'city-university-of-hong-kong',
  '香港城市大学': 'city-university-of-hong-kong',
  'the hong kong polytechnic university': 'hong-kong-polytechnic-university',
  'hong kong polytechnic university': 'hong-kong-polytechnic-university',
  '香港理工大学': 'hong-kong-polytechnic-university',
  'tianjin university': 'tianjin-university',
  '天津大学': 'tianjin-university',
  'тяньцзиньский университет': 'tianjin-university',
  'xiamen university': 'xiamen-university',
  '厦门大学': 'xiamen-university',
  'сямэньский университет': 'xiamen-university',
  'beijing institute of technology': 'beijing-institute-of-technology',
  '北京理工大学': 'beijing-institute-of-technology',
  'пекинский технологический институт': 'beijing-institute-of-technology',
  "xi'an jiaotong university": 'xian-jiaotong-university',
  'xian jiaotong university': 'xian-jiaotong-university',
  '西安交通大学': 'xian-jiaotong-university',
  'сианьский университет цзяотун': 'xian-jiaotong-university',
  'east china normal university': 'east-china-normal-university',
  '华东师范大学': 'east-china-normal-university',
  'восточно-китайский педагогический университет': 'east-china-normal-university',
  'donghua university': 'donghua-university',
  '东华大学': 'donghua-university',
  'университет дунхуа': 'donghua-university',
  'university of science and technology beijing': 'university-of-science-and-technology-beijing',
  '北京科技大学': 'university-of-science-and-technology-beijing',
  'пекинский научно-технический университет': 'university-of-science-and-technology-beijing',
  'hong kong baptist university': 'hong-kong-baptist-university',
  '香港浸会大学': 'hong-kong-baptist-university',
  'shanghai university of finance and economics': 'shanghai-university-of-finance-and-economics',
  '上海财经大学': 'shanghai-university-of-finance-and-economics',
  'шанхайский университет финансов и экономики': 'shanghai-university-of-finance-and-economics',
  'northwest a&f university': 'northwest-a-and-f-university',
  'northwest a and f university': 'northwest-a-and-f-university',
  '西北农林科技大学': 'northwest-a-and-f-university',
  'северо-западный университет сельского и лесного хозяйства': 'northwest-a-and-f-university',
  'southwest university': 'southwest-university',
  '西南大学': 'southwest-university',
  'юго-западный университет': 'southwest-university',
  'northeast normal university': 'northeast-normal-university',
  '东北师范大学': 'northeast-normal-university',
  'северо-восточный педагогический университет': 'northeast-normal-university',
  'jiangsu university': 'jiangsu-university',
  '江苏大学': 'jiangsu-university',
  'цзянсуский университет': 'jiangsu-university',
  'nanjing university of information science and technology': 'nanjing-university-of-information-science-and-technology',
  '南京信息工程大学': 'nanjing-university-of-information-science-and-technology',
  'нанкинский университет информационных наук и технологий': 'nanjing-university-of-information-science-and-technology',
  'nanjing forestry university': 'nanjing-forestry-university',
  '南京林业大学': 'nanjing-forestry-university',
  'нанкинский лесотехнический университет': 'nanjing-forestry-university',
  'zhejiang university of technology': 'zhejiang-university-of-technology',
  '浙江工业大学': 'zhejiang-university-of-technology',
  'чжэцзянский технологический университет': 'zhejiang-university-of-technology',
  'fuzhou university': 'fuzhou-university',
  '福州大学': 'fuzhou-university',
  'университет фучжоу': 'fuzhou-university',
}

export function getCityRealityCheck(slug: string): RealityCheckSummary | null {
  const key = slug.trim().toLowerCase()
  return CITY_REALITY_CHECKS[key] ?? null
}

export function getUniversityRealityCheck(slugOrName: string): RealityCheckSummary | null {
  const trimmed = slugOrName.trim()
  if (!trimmed) return null
  const lower = trimmed.toLowerCase()
  if (UNIVERSITY_REALITY_CHECKS[lower]) {
    return UNIVERSITY_REALITY_CHECKS[lower]
  }
  const aliasSlug = UNIVERSITY_ALIASES[lower]
  if (aliasSlug && UNIVERSITY_REALITY_CHECKS[aliasSlug]) {
    return UNIVERSITY_REALITY_CHECKS[aliasSlug]
  }
  const normalizedSlug = lower
    .replaceAll('&', 'and')
    .replace(/[^a-z0-9]+/gu, '-')
    .replace(/^-+|-+$/gu, '')
  return UNIVERSITY_REALITY_CHECKS[normalizedSlug] ?? null
}
