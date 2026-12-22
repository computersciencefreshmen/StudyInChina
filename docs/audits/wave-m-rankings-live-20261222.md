# Wave M Live Rankings Verification Audit (2026-12-22)

Expanded `UNIVERSITY_RANKINGS_SUPPLEMENT` in `src/lib/data/university-rankings-supplement.ts` from **68 → 108** entries (+40 verified universities from `content/data/universities.json` with `status: 'verified'`, zero prior base rankings, and zero prior supplement entries). Total ranked universities across base `universities.json` rankings and supplement rose from **89 → 129**.

All new entries carry `checkedAt: '2026-12-22'` and `reviewAfter: '2027-06-30'`; existing 68 supplement entries remain untouched (`checkedAt: '2026-12-20'`). Only ranking systems with verifiable overall global ranking bands were added — subject-only/regional rankings and unranked domestic-only institutions were intentionally omitted.

## Added Entries (40)

| # | Slug | QS 2026 | THE 2026 | ARWU 2025 | U.S. News 2025–2026 | Notes |
|---|------|---------|----------|-----------|---------------------|-------|
| 1 | `southern-medical-university` | — | 251–300 | 201–300 | 501–600 | THE 2026 confirmed 251–300; USN #558 |
| 2 | `nanjing-tech-university` | — | 601–800 | 201–300 | 501–600 | USN #556 |
| 3 | `yangzhou-university` | — | 501–600 | 201–300 | 751–850 | USN #778–849 |
| 4 | `anhui-university` | 1201–1400 | 1001–1200 | 301–400 | 801–900 | Full 4-system coverage |
| 5 | `chongqing-medical-university` | — | — | 301–400 | 1201–1250 | USN #1224–1243 |
| 6 | `guangxi-university` | — | — | 301–400 | 801–900 | USN #868 |
| 7 | `guangzhou-medical-university` | — | 801–1000 | 301–400 | 801–1000 | Verified across THE/ARWU/USN |
| 8 | `guizhou-university` | — | — | 301–400 | 901–1000 | USN #913 |
| 9 | `hainan-university` | — | — | 301–500 | 601–700 | ARWU 2025 top 500 (2026 #340); USN #664 |
| 10 | `henan-university` | 1201–1400 | 1001–1200 | 301–400 | 701–800 | USN #721–763 |
| 11 | `nanchang-university` | — | — | 301–400 | 501–600 | USN #511–537 |
| 12 | `nanjing-university-of-posts-and-telecommunications` | — | — | 301–400 | 701–750 | ARWU #376; USN #714 |
| 13 | `qingdao-university` | — | — | 301–400 | 351–450 | USN #371–447 |
| 14 | `south-china-agricultural-university` | — | — | 401–500 | 501–600 | USN #540 |
| 15 | `university-of-shanghai-for-science-and-technology` | — | — | 301–400 | 651–750 | USN #696 |
| 16 | `wenzhou-medical-university` | — | — | 501–600 | 751–1050 | ARWU 2025 501–600 (2026 301–400); USN #778–1041 |
| 17 | `yunnan-university` | — | — | 301–400 | 701–750 | USN #701–710 |
| 18 | `china-university-of-geosciences-beijing` | — | 1001–1200 | 401–500 | — | USN omitted to avoid CUG-Wuhan conflation |
| 19 | `guangzhou-university` | — | 601–800 | 401–500 | 451–550 | ARWU 2025 #468; USN #454 / #546 |
| 20 | `hefei-university-of-technology` | — | — | 401–500 | 701–800 | USN #743 |
| 21 | `kunming-university-of-science-and-technology` | — | — | 401–500 | — | THE omitted due to ambiguous blended results |
| 22 | `north-china-electric-power-university` | — | 801–1000 | 401–500 | 701–750 | USN #703 |
| 23 | `northeast-forestry-university` | — | 1001–1200 | 401–500 | 1001–1200 | Conservative bands |
| 24 | `northwest-university` | 1001–1200 | 1001–1200 | 401–500 | 651–700 | USN #668 |
| 25 | `shaanxi-normal-university` | 1001–1200 | 801–900 | 401–500 | 801–850 | USN #802 |
| 26 | `changan-university` | — | 1001–1200 | 501–600 | 701–750 | USN #701–731 |
| 27 | `fujian-normal-university` | 1201–1400 | 1001–1200 | 501–600 | 751–800 | QS global debut; USN #790 |
| 28 | `hangzhou-dianzi-university` | — | 1001–1200 | 501–600 | 701–750 | Verified across THE/ARWU/USN |
| 29 | `hebei-university-of-technology` | — | — | 501–600 | 1001–1200 | Double First-Class / 211 |
| 30 | `wuhan-university-of-science-and-technology` | — | — | 701–800 | 851–900 | USN #869 |
| 31 | `shantou-university` | — | 1001–1200 | 701–800 | — | USN omitted (borderline >1000 estimate) |
| 32 | `dalian-maritime-university` | — | — | 701–800 | 751–800 | USN #761–770 |
| 33 | `hunan-normal-university` | — | — | 601–700 | 1401–1450 | USN #1408–1435 |
| 34 | `xiangtan-university` | — | 1001–1500 | 701–800 | — | Conservative THE band |
| 35 | `beijing-forestry-university` | 731–740 | — | 601–700 | 601–650 | QS #731–740; USN #629 |
| 36 | `china-pharmaceutical-university` | — | 1001–1200 | 601–700 | 801–850 | USN #806–847 |
| 37 | `university-of-international-business-and-economics` | 1201–1400 | 501–600 | 901–1000 | 651–750 | Flagship 211/DFC; USN #693 |
| 38 | `nantong-university` | — | — | 401–500 | 1251–1360 | USN #1284–1360 |
| 39 | `sichuan-agricultural-university` | — | — | 801–900 | 801–900 | ARWU 2025 801–900 (2026 501–600); USN #841–853 |
| 40 | `capital-normal-university` | — | 1201–1400 | 801–900 | 1301–1400 | USN #1365 |

## Excluded / Deferred Candidates

- `hebei-university`: Confirmed unranked / Reporter in THE 2026; deferred in favor of multi-system verified entries.
- `china-university-of-mining-and-technology-beijing`: Deferred due to multi-campus ranking conflation with CUMT (Xuzhou).
- `beijing-foreign-studies-university`: Confirmed QS 2026 1201–1400 only (specialized language university); deferred to keep multi-system coverage priority.
- `shanxi-university`, `taiyuan-university-of-technology`: Single-system ARWU coverage only in retrieved results; deferred.

## Source URLs

- QS: `https://www.topuniversities.com/world-university-rankings`
- THE: `https://www.timeshighereducation.com/world-university-rankings`
- ARWU 2025: `https://www.shanghairanking.com/rankings/arwu/2025`
- U.S. News 2025–2026: `https://www.usnews.com/education/best-global-universities/china`
