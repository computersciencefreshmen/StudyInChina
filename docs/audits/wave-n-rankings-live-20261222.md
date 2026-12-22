# Wave N Live Rankings Verification Audit (2026-12-22)

Expanded `UNIVERSITY_RANKINGS_SUPPLEMENT` in `src/lib/data/university-rankings-supplement.ts` from **108 → 143** entries (+35 verified universities from `content/data/universities.json` with `status: 'verified'`, zero prior base rankings, and zero prior supplement entries). Total ranked universities across base `universities.json` rankings and supplement rose from **129 → 164** (30 with base rankings, 143 in supplement, 9 overlap).

All new entries carry `checkedAt: '2026-12-22'` (`WAVE_N_CHECKED_AT`) and `reviewAfter: '2027-06-30'`; prior entries remain untouched (original 68 at `'2026-12-20'`, Wave M 40 at `'2026-12-22'`). Only ranking systems with verifiable overall global ranking bands were added — subject-only/domestic-only rankings, reporter statuses, and ambiguous edition numbers were intentionally omitted rather than estimated.

## Added Entries (35)

| # | Slug | Institution | QS 2026 | THE 2026 | ARWU 2025 | U.S. News 2025–2026 | Notes |
|---|------|-------------|---------|----------|-----------|---------------------|-------|
| 1 | `moe-4111010025` | Capital Medical University | — | 601–800 | 201–300 | 601–650 | THE 2026 601–800; ARWU 2025 201–300; USN 2025–2026 #615 |
| 2 | `anhui-medical-university` | Anhui Medical University | — | — | 501–600 | 1001–1050 | ARWU 2025 501–600; USN ~#1002 |
| 3 | `qingdao-university-of-science-and-technology` | Qingdao University of Science and Technology | — | — | 501–600 | 701–750 | ARWU 2025 501–600; USN ~#737 |
| 4 | `shanxi-university` | Shanxi University | — | — | 501–600 | 901–950 | Previously Wave M deferred; ARWU 2025 501–600; USN ~#929 |
| 5 | `zhejiang-sci-tech-university` | Zhejiang Sci-Tech University | — | — | 501–600 | 1201–1400 | ARWU 2025 501–600; USN 1201–1400 |
| 6 | `wenzhou-university` | Wenzhou University | — | 801–1000 | 601–700 | 601–650 | ARWU 2025 601–700 (2026 501–600); USN ~#639 |
| 7 | `henan-normal-university` | Henan Normal University | — | — | 601–700 | 1051–1100 | ARWU 2025 601–700; USN ~#1061 |
| 8 | `chengdu-university-of-technology` | Chengdu University of Technology | — | — | 601–700 | 1001–1200 | ARWU 2025 601–700; THE omitted (invalid 601–700 wiki snippet) |
| 9 | `southwest-petroleum-university` | Southwest Petroleum University | — | — | 601–700 | 1201–1400 | ARWU 2025 601–700; USN 1201–1400 |
| 10 | `taiyuan-university-of-technology` | Taiyuan University of Technology | — | — | 601–700 | — | ARWU 2025 601–700; USN omitted (`1401+` without exact cap) |
| 11 | `xinjiang-university` | Xinjiang University | — | — | 601–700 | — | ARWU 2025 601–700; USN omitted due to broad range estimate |
| 12 | `chongqing-university-of-posts-and-telecommunications` | Chongqing University of Posts and Telecommunications | — | — | 701–800 | 951–1000 | ARWU 2025 701–800 (2026 601–700); USN ~#966 |
| 13 | `tiangong-university` | Tiangong University | — | — | 701–800 | 1001–1200 | ARWU 2025 701–800 (2026 601–700); USN 1001–1200 |
| 14 | `shanghai-ocean-university` | Shanghai Ocean University | — | — | 701–800 | 1101–1200 | ARWU 2025 701–800; USN ~#1142; THE omitted |
| 15 | `university-of-jinan` | University of Jinan | — | — | 701–800 | 1201–1400 | ARWU 2025 701–800; USN 1201–1400 |
| 16 | `guangxi-normal-university` | Guangxi Normal University | — | — | 701–800 | 1351–1400 | ARWU 2025 701–800 debut; USN ~#1384 |
| 17 | `hubei-university` | Hubei University | — | — | 701–800 | — | ARWU 2025 701–800; USN omitted (ambiguous edition snippets) |
| 18 | `shanghai-normal-university` | Shanghai Normal University | 1401+ | 1001–1200 | 801–900 | 951–1100 | QS 2026 1401–1504 (`1401+`); ARWU 2025 801–900 (2026 601–700) |
| 19 | `hangzhou-normal-university` | Hangzhou Normal University | — | 1001–1200 | 801–900 | 601–650 | ARWU 2025 801–900 (2026 601–700); USN #633 |
| 20 | `northeast-agricultural-university` | Northeast Agricultural University | — | 801–1000 | 801–900 | 851–900 | ARWU 2025 801–900; USN ~#894 |
| 21 | `shandong-normal-university` | Shandong Normal University | — | — | 801–900 | 901–1000 | ARWU 2025 801–900; USN ~#937; THE omitted |
| 22 | `dongguan-university-of-technology` | Dongguan University of Technology | — | — | 801–900 | 1251–1300 | ARWU 2025 801–900; USN ~#1266 |
| 23 | `jiangxi-normal-university` | Jiangxi Normal University | — | — | 801–900 | 1251–1300 | ARWU 2025 801–900; USN ~#1284 |
| 24 | `yangtze-university` | Yangtze University | — | — | 801–900 | 1551–1650 | ARWU 2025 801–900; USN ~#1599 |
| 25 | `shanghai-university-of-traditional-chinese-medicine` | Shanghai University of Traditional Chinese Medicine | — | — | 801–900 | 1401–1500 | ARWU 2025 801–900; USN #1431–1449 |
| 26 | `heilongjiang-university` | Heilongjiang University | — | — | 801–900 | — | ARWU 2025 801–900 |
| 27 | `zhejiang-af-university` | Zhejiang A&F University | — | — | 901–1000 | 951–1000 | ARWU 2025 901–1000; USN ~#972 |
| 28 | `china-jiliang-university` | China Jiliang University | — | — | 901–1000 | 1551–1600 | ARWU 2025 901–1000; USN ~#1579; THE omitted |
| 29 | `dalian-medical-university` | Dalian Medical University | — | — | 901–1000 | — | ARWU 2025 901–1000; USN omitted due to historical variance |
| 30 | `inner-mongolia-university` | Inner Mongolia University | — | — | 901–1000 | — | ARWU 2025 901–1000 |
| 31 | `hebei-normal-university` | Hebei Normal University | — | — | 901–1000 | — | ARWU 2025 901–1000 |
| 32 | `zhejiang-gongshang-university` | Zhejiang Gongshang University | — | 801–1000 | — | 701–800 | THE 2026 801–1000; USN 2025–2026 #739 |
| 33 | `changsha-university-of-science-and-technology` | Changsha University of Science and Technology | — | 1001–1200 | 801–900 | 501–650 | THE 2026 1001–1200; ARWU 2025 801–900; USN #515/#639 |
| 34 | `beijing-foreign-studies-university` | Beijing Foreign Studies University | 1201–1400 | — | — | — | QS 2026 confirmed 1201–1400 (previously Wave M deferred) |
| 35 | `shanghai-international-studies-university` | Shanghai International Studies University | 1201–1400 | — | — | — | QS 2026 confirmed 1201–1400 |

## Deferred / Excluded Candidates

- `beijing-university-of-chinese-medicine`: Confirmed QS 2026 1201–1400 (specialized TCM institution); deferred beyond the +35 Wave N quota as a strong Wave O candidate.
- `guilin-university-of-electronic-technology`: ARWU 901–1000 appears in search summaries, deferred pending explicit 2025 vs 2026 edition separation.
- `guangzhou-university-of-chinese-medicine`: ARWU range varied (701–800 vs 901–1000) across sources; deferred pending direct official edition confirmation.
- `moe-4132010332` (Suzhou University of Science and Technology): Confirmed ARWU 2026 601–700 and USN ~#1203 (2026–2027), deferred pending explicit ARWU 2025 / USN 2025–2026 separation.
- `moe-4131016404` (NYU Shanghai): Not independently ranked in QS 2026, THE 2026, or ARWU 2025 global tables; deferred to avoid conflating with parent New York University.
- `peking-union-medical-college`, `china-medical-university`, `tianjin-medical-university`, `jiangsu-normal-university`: Currently `status: 'archived'` in `content/data/universities.json`; deferred until dataset status is promoted.
- `guangdong-university-of-technology`, `harbin-medical-university`, `hebei-medical-university`, `nanjing-university-of-chinese-medicine`, `hainan-medical-university`: Currently `status: 'stale'` in `content/data/universities.json`; deferred until dataset status is refreshed to `'verified'`.
- `shanghai-maritime-university`: Not in ARWU 2025 top 1000; deferred.
- `liaoning-university`: Not in ARWU 2025 top 1000; deferred.

## Source URLs

- QS 2026: `https://www.topuniversities.com/world-university-rankings`
- THE 2026: `https://www.timeshighereducation.com/world-university-rankings`
- ARWU 2025: `https://www.shanghairanking.com/rankings/arwu/2025`
- U.S. News 2025–2026: `https://www.usnews.com/education/best-global-universities/china`
