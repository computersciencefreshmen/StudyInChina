/**
 * Wave Q2 verified official-domain (`.edu.cn` / `.edu.mo` / `.ac.cn`)
 * university-level graduate English-taught minimum scores.
 *
 * Zero overlap with the 102 existing entries in
 * `UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS` (`src/lib/collections/english-masters-top50.ts`).
 * Every entry is sourced directly from a university `.edu.cn` / `.edu.mo` /
 * `.ac.cn` domain (see `docs/audits/wave-q-english-grad-baselines-20261227.md`).
 * Unknown or unverified universities are intentionally omitted.
 */
export const WAVE_Q_ENGLISH_GRADUATE_MINIMUMS: Readonly<Record<string, string>> = {
  'beijing-foreign-studies-university': 'IELTS 6.5 / TOEFL 88 (IBS) or TOEFL 100 (select grad tracks — verify school notice)',
  'beijing-language-and-culture-university': 'IELTS 6.0 (sub-score >=5.5) / TOEFL 90 (verify school notice)',
  'university-of-international-business-and-economics': 'IELTS 6.0 / TOEFL 86 or Duolingo / English-medium proof (verify school notice)',
  'jinan-university': 'IELTS 6.5 / TOEFL 90 (550 PBT) or English-medium proof (verify school notice)',
  'chongqing-university': 'IELTS 6.0 / TOEFL 80 or English-medium proof (verify school notice)',
  'harbin-engineering-university': 'IELTS 5.5–6.0 / TOEFL 79–90 or equivalent English proof (verify school notice)',
  'beijing-university-of-technology': 'IELTS 6.5 / TOEFL 85 / TOEIC 750 / Duolingo 110 or English-medium proof',
  'shanghai-university-of-traditional-chinese-medicine': 'IELTS 6.5 / TOEFL 90 (native speakers exempt — verify school notice)',
  'shanghai-university-of-finance-and-economics': 'IELTS 6.5 / TOEFL 80 / Duolingo 110 or English-medium proof',
  'shanghai-university': 'IELTS 6.5 / TOEFL 90 (MyBest accepted — verify school notice)',
  'soochow-university': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'jiangnan-university': 'IELTS 6.0 / TOEFL 80 / CEFR B2 or English-medium proof',
  'nanjing-agricultural-university': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'nanchang-university': 'IELTS 6.0 / TOEFL 82 or NCU English test',
  'zhejiang-gongshang-university': 'IELTS 6.0 / TOEFL 80 (no ITP/Home) / Duolingo 100 or English-medium proof',
  'zhejiang-sci-tech-university': 'IELTS 5.5 / TOEFL 80 (TOEFL Essentials B2) or English-medium proof',
  'taiyuan-university-of-technology': 'IELTS 6.0 / TOEFL 85 (CSC) or Duolingo 110 (general)',
  'shanxi-university': 'IELTS 6.0 / TOEFL 60 / Duolingo 110 (native speakers exempt)',
  'guangxi-university': 'IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice)',
  'china-university-of-petroleum-beijing': 'IELTS 6.5 / TOEFL 80 / TOEFL Essentials 9 / PTE 65 or 2-year English-medium proof',
  'east-china-university-of-political-science-and-law': 'IELTS 6.0 / TOEFL 90 or ECUPL English interview',
  'hunan-normal-university': 'IELTS 6.0 / TOEFL 85 (university graduate baseline — verify school notice)',
  'shandong-normal-university': 'IELTS 6.0 / TOEFL 80 or English-medium proof',
  'dalian-maritime-university': 'IELTS 5.5–6.0 / TOEFL 80–90 or English-medium proof (verify school notice)',
  'dalian-medical-university': 'IELTS 6.5 (sub-score >=6.0) / TOEFL 90 (sub-score >=20) or English-medium proof',
  'china-medical-university': 'IELTS 6.0 (sub-score >=5.0) / TOEFL 85 (verify school notice)',
  'wenzhou-medical-university': 'IELTS 6.0 (sub-score >=5.0) / TOEFL 70 (sub-score >=15) / Duolingo 105 or English-medium proof',
  'university-of-macau': 'IELTS 6.0 (sub-score >=5.5) / TOEFL 80 (or CET-6 for select faculties)',
  'macau-university-of-science-and-technology': 'IELTS 5.5–6.5 / TOEFL 79–80 (varies by faculty — verify school notice)',
  'guangdong-university-of-technology': 'IELTS 5.5 / TOEFL 80 or GDUT English assessment',
  'china-jiliang-university': 'IELTS 5.5 / TOEFL 80 (general); IELTS 6.5 / TOEFL 90 (joint programs)',
  'wenzhou-university': 'IELTS 6.0 / TOEFL 70 (iBT) / Duolingo 105 or English-medium proof',
  'university-of-chinese-academy-of-sciences': 'TOEFL 100 / IELTS 7.0 (select programs — verify institute notice)',
}

/**
 * Wave Q3 verified official-domain (`.edu.cn`) graduate English-taught
 * minimum scores (0 overlap with the prior 135 entries).
 * See `docs/audits/wave-q3-english-grad-baselines-20261228.md`.
 */
export const WAVE_Q3_ENGLISH_GRADUATE_MINIMUMS: Readonly<Record<string, string>> = {
  'shenzhen-university': 'IELTS 6.0 / TOEFL 80–90 or English-medium proof (verify school notice)',
  'beijing-jiaotong-university': 'IELTS 6.0 / TOEFL 80 or prior English-medium instruction proof',
  'central-china-normal-university': 'IELTS 6.0 / TOEFL 85 or English-medium proof',
  'changchun-university-of-science-and-technology': 'IELTS 5.5 / TOEFL 80 or English-medium proof',
  'chengdu-university-of-traditional-chinese-medicine': 'IELTS 6.0 / TOEFL 85 (select doctoral/grad tracks — verify school notice)',
  'china-university-of-geosciences-beijing': 'IELTS 5.5+ (select doctoral/research tracks — verify school notice)',
  'south-china-normal-university': 'IELTS 6.5 (sub-score >=5.5, Writing >=6.0; joint grad programs — verify school notice)',
  'nanjing-tech-university': 'IELTS 6.5 (grad exemption / joint track — verify school notice)',
  'nanjing-university-of-information-science-and-technology': 'IELTS 6.0 / TOEFL 80 (university English baseline — verify school notice)',
}

/**
 * Wave Q4 verified official-domain (`.edu.cn`) graduate English-taught
 * minimum scores (0 overlap with the prior 144 entries; crosses 150+).
 * See `docs/audits/wave-q4-english-grad-baselines-20261229.md`.
 */
export const WAVE_Q4_ENGLISH_GRADUATE_MINIMUMS: Readonly<Record<string, string>> = {
  'university-of-science-and-technology-beijing': 'IELTS 6.0 / TOEFL 80 or prior English-medium instruction proof (verify school notice)',
  'lanzhou-university': 'IELTS 5.5+ / TOEFL 80+ (select graduate/doctoral tracks IELTS 6.5 / TOEFL 90 — verify school notice)',
  'hohai-university': 'IELTS 6.5 / TOEFL 82+ (joint/English graduate tracks — verify school notice)',
  'communication-university-of-china': 'IELTS 6.0 / TOEFL 79+ or prior English-medium instruction proof',
  'nanjing-university-of-chinese-medicine': 'IELTS 6.0 / TOEFL 85 (doctoral application-evaluation / English tracks — verify school notice)',
  'beijing-university-of-chinese-medicine': 'IELTS 6.0 / TOEFL 90 (English-taught / doctoral tracks — verify school notice)',
  'northeastern-university-china': 'IELTS 6.0 / TOEFL 85 (graduate exemption / English tracks — verify school notice)',
  'anhui-university': 'IELTS 6.0 / TOEFL 80 (doctoral application-evaluation / English tracks — verify school notice)',
  'yunnan-university': 'IELTS 6.0 / TOEFL 85 (doctoral) or IELTS 6.5 / TOEFL 90 (English-taught master tracks — verify school notice)',
  'wenzhou-kean-university': 'IELTS 6.5 / TOEFL 79 (graduate direct-entry benchmark — verify school notice)',
}
