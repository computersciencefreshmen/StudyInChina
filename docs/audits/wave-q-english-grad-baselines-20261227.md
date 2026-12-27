# Wave Q2 Official English-Taught Graduate Language Baselines Audit (2026-12-27)

- **Baseline before Wave Q2**: `102` universities in `UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS` (`src/lib/collections/english-masters-top50.ts`).
- **Added in Wave Q2**: `33` universities in `WAVE_Q_ENGLISH_GRADUATE_MINIMUMS` (`src/lib/data/english-grad-baselines.ts`), bringing total coverage to **`135`** catalog universities (`0` key collisions with the prior `102` entries).
- **Policy**: Only scores published directly on a university's official `.edu.cn`, `.edu.mo`, or `.ac.cn` admissions/school domain are included. Unverified or third-party-only thresholds remain omitted ("Unknown means unknown"). `dmu.edu.cn` (Dalian Medical University) and `dlmu.edu.cn` (Dalian Maritime University) are strictly separated.

| University Slug | Verified Graduate Baseline | Official Source Domain |
| :--- | :--- | :--- |
| `beijing-foreign-studies-university` | IELTS 6.5 / TOEFL 88 (IBS) or TOEFL 100 (select grad tracks — verify school notice) | `bfsu.edu.cn` |
| `beijing-language-and-culture-university` | IELTS 6.0 (sub-score >=5.5) / TOEFL 90 (verify school notice) | `blcu.edu.cn` |
| `university-of-international-business-and-economics` | IELTS 6.0 / TOEFL 86 or Duolingo / English-medium proof (verify school notice) | `uibe.edu.cn` |
| `jinan-university` | IELTS 6.5 / TOEFL 90 (550 PBT) or English-medium proof (verify school notice) | `jnu.edu.cn` |
| `chongqing-university` | IELTS 6.0 / TOEFL 80 or English-medium proof (verify school notice) | `cqu.edu.cn` |
| `harbin-engineering-university` | IELTS 5.5–6.0 / TOEFL 79–90 or equivalent English proof (verify school notice) | `hrbeu.edu.cn` |
| `beijing-university-of-technology` | IELTS 6.5 / TOEFL 85 / TOEIC 750 / Duolingo 110 or English-medium proof | `bjut.edu.cn` |
| `shanghai-university-of-traditional-chinese-medicine` | IELTS 6.5 / TOEFL 90 (native speakers exempt — verify school notice) | `shutcm.edu.cn` |
| `shanghai-university-of-finance-and-economics` | IELTS 6.5 / TOEFL 80 / Duolingo 110 or English-medium proof | `sufe.edu.cn` |
| `shanghai-university` | IELTS 6.5 / TOEFL 90 (MyBest accepted — verify school notice) | `shu.edu.cn` |
| `soochow-university` | IELTS 6.0 / TOEFL 80 or English-medium proof | `suda.edu.cn` |
| `jiangnan-university` | IELTS 6.0 / TOEFL 80 / CEFR B2 or English-medium proof | `jiangnan.edu.cn` |
| `nanjing-agricultural-university` | IELTS 6.0 / TOEFL 80 or English-medium proof | `njau.edu.cn` |
| `nanchang-university` | IELTS 6.0 / TOEFL 82 or NCU English test | `ncu.edu.cn` |
| `zhejiang-gongshang-university` | IELTS 6.0 / TOEFL 80 (no ITP/Home) / Duolingo 100 or English-medium proof | `zjgsu.edu.cn` |
| `zhejiang-sci-tech-university` | IELTS 5.5 / TOEFL 80 (TOEFL Essentials B2) or English-medium proof | `zstu.edu.cn` |
| `taiyuan-university-of-technology` | IELTS 6.0 / TOEFL 85 (CSC) or Duolingo 110 (general) | `tyut.edu.cn` |
| `shanxi-university` | IELTS 6.0 / TOEFL 60 / Duolingo 110 (native speakers exempt) | `sxu.edu.cn` |
| `guangxi-university` | IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice) | `gxu.edu.cn` |
| `china-university-of-petroleum-beijing` | IELTS 6.5 / TOEFL 80 / TOEFL Essentials 9 / PTE 65 or 2-year English-medium proof | `cup.edu.cn` |
| `east-china-university-of-political-science-and-law` | IELTS 6.0 / TOEFL 90 or ECUPL English interview | `ecupl.edu.cn` |
| `hunan-normal-university` | IELTS 6.0 / TOEFL 85 (university graduate baseline — verify school notice) | `hunnu.edu.cn` |
| `shandong-normal-university` | IELTS 6.0 / TOEFL 80 or English-medium proof | `sdnu.edu.cn` |
| `dalian-maritime-university` | IELTS 5.5–6.0 / TOEFL 80–90 or English-medium proof (verify school notice) | `dlmu.edu.cn` |
| `dalian-medical-university` | IELTS 6.5 (sub-score >=6.0) / TOEFL 90 (sub-score >=20) or English-medium proof | `dmu.edu.cn` |
| `china-medical-university` | IELTS 6.0 (sub-score >=5.0) / TOEFL 85 (verify school notice) | `cmu.edu.cn` |
| `wenzhou-medical-university` | IELTS 6.0 (sub-score >=5.0) / TOEFL 70 (sub-score >=15) / Duolingo 105 or English-medium proof | `wmu.edu.cn` |
| `university-of-macau` | IELTS 6.0 (sub-score >=5.5) / TOEFL 80 (or CET-6 for select faculties) | `um.edu.mo` |
| `macau-university-of-science-and-technology` | IELTS 5.5–6.5 / TOEFL 79–80 (varies by faculty — verify school notice) | `must.edu.mo` |
| `guangdong-university-of-technology` | IELTS 5.5 / TOEFL 80 or GDUT English assessment | `gdut.edu.cn` |
| `china-jiliang-university` | IELTS 5.5 / TOEFL 80 (general); IELTS 6.5 / TOEFL 90 (joint programs) | `cjlu.edu.cn` |
| `wenzhou-university` | IELTS 6.0 / TOEFL 70 (iBT) / Duolingo 105 or English-medium proof | `wzu.edu.cn` |
| `university-of-chinese-academy-of-sciences` | TOEFL 100 / IELTS 7.0 (select programs — verify institute notice) | `ucas.ac.cn` / `ucass.edu.cn` |
