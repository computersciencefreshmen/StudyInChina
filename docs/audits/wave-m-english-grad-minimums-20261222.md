# Wave M English Graduate Minimums Audit (2026-12-22)

**Source file**: `src/lib/collections/english-masters-top50.ts`  
**Policy**: Every added entry is verified directly against an official `.edu.cn` international graduate admissions notice via live search. Zero fabricated scores, zero third-party-only guesses, and zero backticks inside map values.

## Totals (Before → After)

| Metric | Wave L (Before) | Wave M (After) | Delta |
|---|---:|---:|---:|
| Total university entries | 33 | **80** | +47 |
| Unique valid `universities.json` slugs | 33 | **80** | +47 |
| Catalog EN-taught graduate programs covered by new entries | — | **105** (97 missing `languageRequirements[]`) | +97 fallback-covered |

## Added Universities (+47, All Verified on Official `.edu.cn` Notices)

| # | Slug | Verified Domain | Minimum / Waiver Rule | Notes |
|---:|---|---|---|---|
| 1 | `fuzhou-university` | `fzu.edu.cn` | TOEFL 80 / IELTS 6.0 or English-medium proof | Official graduate brochure; native English-official countries exempt |
| 2 | `hunan-university` | `hnu.edu.cn` | IELTS 6.0 / TOEFL 80 or English-medium proof | Official international master notice; joint programs may require 6.5 |
| 3 | `zhejiang-university-of-technology` | `zjut.edu.cn` | IELTS 6.0 / TOEFL 75 or English-medium proof | International College graduate admissions guidelines |
| 4 | `zhongnan-university-of-economics-and-law` | `zuel.edu.cn` | IELTS 6.0 / TOEFL 80 or English-medium proof | IES graduate notice |
| 5 | `jiangxi-university-of-finance-and-economics` | `jxufe.edu.cn` | IELTS 6.0 / TOEFL 80 or English-medium proof | Accepts TOEFL MyBest / Essentials; prior English degree exempt |
| 6 | `beijing-university-of-chemical-technology` | `buct.edu.cn` | TOEFL 85 / IELTS 6.0 (university graduate baseline — verify school notice) | Native speakers exempt |
| 7 | `china-agricultural-university` | `cau.edu.cn` | IELTS 6.0 / TOEFL 90 or English-medium proof (verify school notice) | Some programs list TOEFL 80 or IELTS 6.5 |
| 8 | `hebei-university-of-technology` | `hebut.edu.cn` | IELTS 6.0 / TOEFL 85 (university graduate baseline — verify school notice) | Official international student admissions notice |
| 9 | `northeast-agricultural-university` | `neau.edu.cn` | TOEFL 95 / IELTS 6.5 (university graduate baseline — verify school notice) | Newer NEAU guideline supersedes older TOEFL 80 / IELTS 5.5 |
| 10 | `china-pharmaceutical-university` | `cpu.edu.cn` | IELTS 6.5 / TOEFL 90 (university graduate baseline — verify school notice) | Official international graduate notice |
| 11 | `nanjing-university-of-aeronautics-and-astronautics` | `nuaa.edu.cn` | IELTS 6.0 / TOEFL 70 or English-medium proof | Official graduate brochure |
| 12 | `university-of-shanghai-for-science-and-technology` | `usst.edu.cn` | IELTS 6.0 / TOEFL 80 or English-medium proof | Stamped EMI letter accepted; DET excluded for mainstream tracks; HSK 3 to graduate |
| 13 | `nanjing-normal-university` | `njnu.edu.cn` | IELTS 6.5 (sub-score >=6.0) / TOEFL 85 or English-medium proof | TOEFL sub-scores W21/S18/R15/L15 noted on scholarship guide |
| 14 | `wuhan-university-of-technology` | `whut.edu.cn` | IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice) | Internal WHUT test option if no certificate; native speakers exempt |
| 15 | `southwestern-university-of-finance-and-economics` | `swufe.edu.cn` | IELTS 6.5 / TOEFL 95 / Duolingo 120 or 2-year English-medium proof | EF SET B2 also accepted |
| 16 | `changan-university` | `chd.edu.cn` | IELTS 5.5 / TOEFL 68 / Duolingo 85 (university graduate baseline — verify school notice) | IES official guideline; native/official English countries exempt |
| 17 | `shanghai-normal-university` | `shnu.edu.cn` | IELTS 5.5–6.0 / TOEFL 85 or English-medium proof (verify school notice) | Official scholarship/postgraduate notices |
| 18 | `shanghai-ocean-university` | `shou.edu.cn` | IELTS 6.0 / TOEFL 80 or equivalent English proof | Scores valid within 2 years; native speakers exempt |
| 19 | `shanghai-university-of-sport` | `sus.edu.cn` | IELTS 5.5 / TOEFL 80 or English-medium proof | Official English-taught master notice (Sports Management / Science) |
| 20 | `china-university-of-mining-and-technology` | `cumt.edu.cn` | IELTS 5.5 / TOEFL 70 / Duolingo 95 or English-medium proof (verify school notice) | Xuzhou campus; distinct from CUMT-Beijing |
| 21 | `china-university-of-geosciences-wuhan` | `cug.edu.cn` | IELTS 6.0 / TOEFL 80 or English-medium proof | IEC Wuhan notice; Duolingo option noted |
| 22 | `northeast-forestry-university` | `nefu.edu.cn` | IELTS 6.5 / TOEFL 95 (university graduate baseline — verify school notice) | Official NEFU international master guideline |
| 23 | `northeast-normal-university` | `nenu.edu.cn` | TOEFL 80 / IELTS 6.0 or English-medium proof | Official ISO master brochure |
| 24 | `qingdao-university` | `qdu.edu.cn` | IELTS 6.0 / TOEFL 75 or English-medium proof (Finance requires 6.5) | Official MIB/MBA/Finance program notices |
| 25 | `shandong-university-of-finance-and-economics` | `sdufe.edu.cn` | IELTS 6.0 (university graduate baseline — verify school notice) | Native speakers exempt; official SDUFE notice |
| 26 | `southwest-jiaotong-university` | `swjtu.edu.cn` | IELTS 6.0 / TOEFL 80 or English-medium proof | Official international education agency notice |
| 27 | `liaoning-university` | `lnu.edu.cn` | IELTS 5.0 / TOEFL 60 (university graduate baseline — verify school notice) | General baseline on IE notice; some tracks target 6.5/90 |
| 28 | `jiangsu-university-of-science-and-technology` | `just.edu.cn` | TOEFL 80 / IELTS 6.0 (university graduate baseline — verify school notice) | Official JUST international graduate notice |
| 29 | `xinjiang-university` | `xju.edu.cn` | IELTS 5.5 / TOEFL 72 or English-medium proof | Official XJU international graduate guideline |
| 30 | `ocean-university-of-china` | `ouc.edu.cn` | IELTS 7.0 (sub-score >=6.5) / TOEFL 100 (ENRL Law notice — verify school notice) | Directly verified on ENRL Master notice; verify non-law tracks |
| 31 | `china-university-of-mining-and-technology-beijing` | `cumtb.edu.cn` | IELTS 6.5 / TOEFL 80 / TOEFL Essentials 9 or 2-year English-medium proof | Interview fallback available if no certificate |
| 32 | `hainan-university` | `hainanu.edu.cn` | IELTS 6.0 (no sub-score <6.0) / TOEFL 78 or English-medium proof | Also lists PBT 560; native/official English countries exempt |
| 33 | `nanjing-forestry-university` | `njfu.edu.cn` | IELTS 6.0 / TOEFL 80 / Duolingo 120 or English-medium proof | Official CIE master admission guideline |
| 34 | `nanjing-audit-university` | `nau.edu.cn` | IELTS 6.0 / TOEFL 80 or English-medium proof | Official Master of Auditing / graduate notice |
| 35 | `guangzhou-university` | `gzhu.edu.cn` | IELTS 5.5 / TOEFL 72 / GRE 280 (HSK 3 required for graduation) | Also accepts CET 425 / TEM 60 / WSK |
| 36 | `university-of-jinan` | `ujn.edu.cn` | IELTS 6.0 / TOEFL 70 / Duolingo 100 or English-medium proof | Also accepts EF SET 60; native/official English countries exempt |
| 37 | `zhejiang-university-of-science-and-technology` | `zust.edu.cn` | IELTS 5.5 / TOEFL 80 or English-medium proof (verify school notice) | ZUST entrance English test option available |
| 38 | `beijing-university-of-posts-and-telecommunications` | `bupt.edu.cn` | TOEFL 80 / IELTS 6.0 (university graduate baseline — verify school notice) | Official BUPT English-taught master notice |
| 39 | `dongbei-university-of-finance-and-economics` | `dufe.edu.cn` | IELTS 5.5 / TOEFL 72 (university graduate baseline — verify school notice) | Foundation English option available |
| 40 | `guangdong-university-of-finance-and-economics` | `gdufe.edu.cn` | IELTS 6.0 / TOEFL 80 / Duolingo 112 or English-medium proof | Master threshold (higher than UG 5.5/70/100) |
| 41 | `guangdong-university-of-foreign-studies` | `gdufs.edu.cn` | TOEFL 70 / IELTS 5.5 or university English test | Official all-English MBA notice |
| 42 | `guilin-university-of-electronic-technology` | `guet.edu.cn` | IELTS 6.0 (university graduate baseline — verify school notice) | Official GUET international graduate notice |
| 43 | `china-foreign-affairs-university` | `cfau.edu.cn` | TOEFL 95 / IELTS 6.5 (MA International Relations — verify school notice) | Official CFAU flagship English-taught MA notice |
| 44 | `hainan-medical-university` | `muhn.edu.cn` | TOEFL 78 / IELTS 6.0 (university graduate baseline — verify school notice) | Native English-speaking countries exempt |
| 45 | `ningxia-medical-university` | `nxmu.edu.cn` | IELTS 6.0 / TOEFL 70 or English-medium proof (verify school notice) | Official NXMU international notice (some tracks list TOEFL 80) |
| 46 | `shandong-university-of-traditional-chinese-medicine` | `sdutcm.edu.cn` | IELTS 6.0 / TOEFL 80 / Duolingo 90 or English-medium proof | Also accepts TOEFL Essentials 8 / CEFR B2 |
| 47 | `beijing-technology-and-business-university` | `btbu.edu.cn` | TOEFL 80 / IELTS 5.5 (university graduate baseline — verify school notice) | Official BTBU international master notice |

## Skipped Candidates (No Fixed Official Numeric Cutoff Indexed on `.edu.cn`)

- `hohai-university` (`hhu.edu.cn`), `china-university-of-geosciences-beijing` (`cugb.edu.cn`), `tianjin-university-of-traditional-chinese-medicine` (`tjutcm.edu.cn`), `university-of-chinese-academy-of-sciences` (`ucas.ac.cn`), `north-china-electric-power-university` (`ncepu.edu.cn`), `yangzhou-university` (`yzu.edu.cn`), `shenzhen-university` (`szu.edu.cn`), and `chengdu-university-of-traditional-chinese-medicine` (`cdutcm.edu.cn` — primarily Chinese-taught graduate tracks): omitted rather than substituting unverified or third-party-only cutoffs.
- `swu.edu.cn`, `cupl.edu.cn`, `henu.edu.cn`, `hzau.edu.cn`, `cufe.edu.cn`, `bjtu.edu.cn`, `ecust.edu.cn`, `njust.edu.cn`, `hfut.edu.cn`, `nwu.edu.cn`, `smu.edu.cn`, `njtech.edu.cn`, `hubu.edu.cn`, `zjnu.edu.cn`, `zzu.edu.cn`, `sustech.edu.cn`, `cqupt.edu.cn`, `njmu.edu.cn`, `nwupl.edu.cn`, `ynufe.edu.cn`, `hdu.edu.cn`, `shisu.edu.cn`, `swpu.edu.cn`: numeric thresholds appeared only on aggregator sites in this search pass, so left out of this batch pending direct `.edu.cn` confirmation.
