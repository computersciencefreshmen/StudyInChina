# Wave O English Graduate Minimums Audit (2026-12-23)

**Source file**: `src/lib/collections/english-masters-top50.ts`  
**Policy**: Every added entry was audited live via web search against an official university domain (19 mainland `.edu.cn` + 3 Hong Kong `.edu.hk`, since Hong Kong universities do not use `.edu.cn`). Zero fabricated scores, zero third-party-only guesses, and zero backticks inside map values.

## Totals (Before → After)

| Metric | Wave M (Before) | Wave O (After) | Delta |
|---|---:|---:|---:|
| Total university entries | 80 | **102** | +22 |
| Unique valid `universities.json` slugs | 80 | **102** | +22 |
| Catalog `enGradUnis` covered (out of 122) | 65 | **87** | +22 |
| Catalog `enGradUnis` remaining uncovered / deferred | 57 | **35** | -22 |
| Catalog EN-taught graduate programs covered by new entries | — | **45** (40 missing `languageRequirements[]`) | +40 fallback-covered |

## Added Universities (+22: 19 `.edu.cn` + 3 `.edu.hk`)

| # | Slug | Verified Domain | Minimum / Waiver Rule | Notes |
|---:|---|---|---|---|
| 1 | `nanjing-university-of-posts-and-telecommunications` | `njupt.edu.cn` | IELTS 5.5 / TOEFL 72 / Duolingo 100 or English-medium proof | Official NJUPT international admission notice |
| 2 | `northwest-a-and-f-university` | `nwafu.edu.cn` | IELTS 5.5 / TOEFL 79 or English-medium proof (native/official English countries exempt) | Official NWAFU international graduate guideline |
| 3 | `shaanxi-normal-university` | `snnu.edu.cn` | IELTS 6.0 / TOEFL 60 or English-medium proof (native speakers exempt) | Official SNNU ISO graduate brochure (`study.snnu.edu.cn`) |
| 4 | `south-china-agricultural-university` | `scau.edu.cn` | IELTS 6.0 / TOEFL 80 (university graduate baseline — verify school notice) | Official SCAU CIE graduate admission notice |
| 5 | `xian-jiaotong-liverpool-university` | `xjtlu.edu.cn` | IELTS 6.0–6.5 / TOEFL 79–90 (varies by program; pre-sessional English option) | Official XJTLU master entry requirements page |
| 6 | `yangtze-university` | `yangtzeu.edu.cn` | IELTS 6.0 / TOEFL 80 / Duolingo 100 or English-medium proof | Official Yangtze University master & Silk Road notices |
| 7 | `east-china-university-of-science-and-technology` | `ecust.edu.cn` | IELTS 6.0 / TOEFL 80 / Duolingo 105 or English-medium proof | Official ECUST CIE graduate notice |
| 8 | `hebei-medical-university` | `hebmu.edu.cn` | IELTS 6.5 / TOEFL 90 or university English test (MOI + interview option) | Official HEBMU international graduate brochure; native/official English countries exempt |
| 9 | `hefei-university-of-technology` | `hfut.edu.cn` | IELTS 6.0 / TOEFL 85 / TOEFL Essentials 9 / Duolingo 100 or English-medium proof | Official HFUT international admission portal (`admission.hfut.edu.cn`) |
| 10 | `nanjing-university-of-science-and-technology` | `njust.edu.cn` | IELTS 5.5 / TOEFL 80 / Duolingo 90 (university graduate baseline — verify school notice) | Official NJUST international graduate admission notice |
| 11 | `southern-medical-university` | `smu.edu.cn` | IELTS 6.5 (sub-score >=6.0) / TOEFL 90 (sub-score >=20) or English-medium proof | Official SMU `istudy.smu.edu.cn` graduate guideline |
| 12 | `university-of-nottingham-ningbo-china` | `nottingham.edu.cn` | IELTS 6.5 (sub-score >=6.0) / TOEFL 90 / PTE 71 (select STEM/design: 6.0 / 80 / 65) | Official UNNC PGT notice; offline test-centre scores only |
| 13 | `zhejiang-normal-university` | `zjnu.edu.cn` | IELTS 5.5–6.0 / TOEFL 80 (university graduate baseline — verify school notice) | Official ZJNU ISO graduate guideline |
| 14 | `china-academy-of-art` | `caa.edu.cn` | IELTS 6.5 / TOEFL 90 (IMFA Contemporary Art — verify school notice) | Official CAA IMFA international master notice |
| 15 | `china-university-of-petroleum-east-china` | `upc.edu.cn` | IELTS 6.0 / TOEFL 80 or English-medium proof | Official UPC international master guideline |
| 16 | `hunan-university-of-technology-and-business` | `hutb.edu.cn` | IELTS 5.5 / TOEFL 50 or equivalent English-medium proof | Official `iec.hutb.edu.cn` international postgraduate enrollment guide |
| 17 | `nanjing-medical-university` | `njmu.edu.cn` | IELTS 6.0 (sub-score >=5.0) / TOEFL 85 (sub-score >=15) or English-medium proof | Official NMU graduate/MPH admission notice |
| 18 | `northwest-university-of-political-science-and-law` | `nwupl.edu.cn` | IELTS 6.5 / TOEFL 90 (university graduate baseline — verify school notice) | Official NWUPL international admissions guideline |
| 19 | `southern-university-of-science-and-technology` | `sustech.edu.cn` | IELTS 6.5 / TOEFL 90 or English-medium proof | Official SUSTech postgraduate admissions page |
| 20 | `hong-kong-baptist-university` | `hkbu.edu.hk` | IELTS 6.5 / TOEFL 79 (4.5 from 2026-01-21) or English-medium degree (no online tests) | Official HKBU TPG requirement (`.edu.hk`) |
| 21 | `city-university-of-hong-kong` | `cityu.edu.hk` | IELTS 6.0 / TOEFL 79 (4 from 2026-01-21) or CET-6 (MPhil/PhD: IELTS 6.5 / TOEFL 4.5) | Official CityUHK postgraduate requirement (`.edu.hk`) |
| 22 | `hong-kong-polytechnic-university` | `polyu.edu.hk` | IELTS 6.0 / TOEFL 80 (4.5 from 2026-01-21) (no online tests — verify school notice) | Official PolyU TPG baseline (`.edu.hk`); select tracks require 7.0/96–100 |

## Deferred / Omitted Candidates (35 Total)

### A. Official `.edu.cn` / `.ac.cn` Omits a Fixed Universal Numeric Threshold (10)

| Slug | Domain | Official Status Found |
|---|---|---|
| `shenzhen-university` | `szu.edu.cn` | `lxs.szu.edu.cn` requires English proficiency proof (TOEFL/IELTS or equivalent) for non-native speakers but publishes no single universal numeric cutoff; catalog programs already carry qualitative `languageRequirements[]`. |
| `hohai-university` | `hhu.edu.cn` | `ie.hhu.edu.cn` cites English-proficiency / Chinese Level 3 policy without a fixed universal IELTS/TOEFL number (a search result citing 5.5/70 belonged to `xhu.edu.cn`, not HHU). |
| `china-university-of-geosciences-beijing` | `cugb.edu.cn` | Official enrollment guides require English proficiency proof for English-taught programs without one universal numeric cutoff on indexed `.edu.cn` pages. |
| `tianjin-university-of-traditional-chinese-medicine` | `tjutcm.edu.cn` | `iec.tjutcm.edu.cn` requests IELTS/TOEFL or MOI proof for English-taught tracks (Acupuncture, Chinese Materia Medica) without a fixed universal numeric cutoff. |
| `university-of-chinese-academy-of-sciences` | `ucas.ac.cn` | Individual CAS research institutes set their own thresholds; central `english.ucas.ac.cn` / `cas.cn` notices require valid English proof without one fixed university-wide number (excluded `ucass.edu.cn`, a separate university). |
| `wuhan-textile-university` | `wtu.edu.cn` | `iec.wtu.edu.cn` requires English proficiency proof for non-native speakers without a published numeric threshold. |
| `north-china-electric-power-university` | `ncepu.edu.cn` | `studyatncepu.ncepu.edu.cn` accepts IELTS/TOEFL or MOI letter without a fixed universal numeric threshold. |
| `yangzhou-university` | `yzu.edu.cn` | Official brochure lists IELTS/TOEFL, 3-year English course transcripts, or YZU interview without a fixed universal numeric cutoff. |
| `hangzhou-dianzi-university` | `hdu.edu.cn` | `intedu.hdu.edu.cn` 2026 guide (already cited in `programs.json`) states a valid IELTS/TOEFL/DET/EF SET result is required with no single universal minimum score. |
| `shanghai-theatre-academy` | `sta.edu.cn` | `iso.sta.edu.cn` English-taught MA (Intercultural Communication Studies) evaluates essays and interview without mandating standardized IELTS/TOEFL scores. |

### B. No Direct `.edu.cn` Numeric Threshold Indexed in This Pass (25)

Numeric figures appeared only on third-party aggregators, another university's `.edu.cn` domain, domestic-only notices, or provincial `.gov.cn` portals without direct confirmation on the university's own `.edu.cn` domain:

- `huazhong-agricultural-university` (`hzau.edu.cn`) — 6.0/80 appeared only on `chinaservicesinfo.com`
- `china-university-of-political-science-and-law` (`cupl.edu.cn`) — third-party only (`cup.edu.cn` hit is a different university)
- `henan-university` (`henu.edu.cn`) — no direct `.edu.cn` hit (`htu.edu.cn` hit is a different university)
- `southwest-university` (`swu.edu.cn`) — third-party only (`swufe.edu.cn` hit is a different university)
- `central-university-of-finance-and-economics` (`cufe.edu.cn`) — third-party only
- `chengdu-university-of-information-technology` (`cuit.edu.cn`) — no indexed numeric cutoff
- `chongqing-technology-and-business-university` (`ctbu.edu.cn`) — third-party only
- `tianjin-foreign-studies-university` (`tjfsu.edu.cn`) — third-party only
- `xidian-university` (`xidian.edu.cn`) — 5.5–6.0/75–80 appeared only on `chinaservicesinfo.com`
- `beijing-jiaotong-university` (`bjtu.edu.cn`) — third-party only
- `beijing-wuzi-university` (`bwu.edu.cn`) — `is.bwu.edu.cn` lists English-taught International Trade master without a numeric cutoff; 6.0/90 on `cucas.cn` only
- `capital-university-of-economics-and-business` (`cueb.edu.cn`) — third-party only (`cup.edu.cn` hit is a different university)
- `changchun-university-of-science-and-technology` (`cust.edu.cn`) — third-party only
- `changsha-university-of-science-and-technology` (`csust.edu.cn`) — official Hunan provincial portal `enghunan.gov.cn` publishes IELTS 5.5 / TOEFL 68 / Duolingo 85; deferred pending direct `csust.edu.cn` confirmation
- `chongqing-university-of-posts-and-telecommunications` (`cqupt.edu.cn`) — local media `ichongqing.info` / third-party only
- `hubei-university` (`hubu.edu.cn`) — `hubei.gov.cn` and `admissions.cn` omit a fixed numeric cutoff
- `nanjing-tech-university` (`njtech.edu.cn`) — third-party only
- `northwest-university` (`nwu.edu.cn`) — third-party only
- `shanghai-university-of-international-business-and-economics` (`suibe.edu.cn`) — no indexed numeric cutoff
- `chengdu-university-of-traditional-chinese-medicine` (`cdutcm.edu.cn`) — third-party only
- `guilin-university-of-technology` (`glut.edu.cn`) — `cie.glut.edu.cn` requires English proof without indexed numeric cutoff
- `shanghai-international-studies-university` (`shisu.edu.cn`) — `oisa.shisu.edu.cn` requires English proof/MOI; numeric scores only on third-party aggregators (catalog program already records `IELTS 6.0`)
- `southwest-petroleum-university` (`swpu.edu.cn`) — `.edu.cn` IELTS 5.0 / TOEFL 70 hit belongs to domestic PhD/硕博连读 notice, not international English-taught master's
- `yunnan-university-of-finance-and-economics` (`ynufe.edu.cn`) — third-party only
- `zhengzhou-university` (`zzu.edu.cn`) — third-party only
