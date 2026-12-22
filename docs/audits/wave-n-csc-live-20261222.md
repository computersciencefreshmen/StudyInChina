# Wave N — CSC 2027 Complete 305-University Live Audit (2026-12-22)

- **Worktree / Branch**: `.codex-patches/sprint3-20261214` (`codex/wave-n-1000-schol-52-countries-20261222`)
- **Dataset**: `src/lib/collections/csc-2027-university-deadlines.ts`
- **Catalog checked**: `content/data/universities.json` (`305` total universities; `46` previously uncovered audited in full)
- **Policy**: Zero fabricated 2027 deadlines. Every date is populated strictly from live `.edu.cn` / official university notices; unindexed cutoffs remain honestly `null`. Non-Type-B institutions are excluded and itemized below.

## Totals (Wave M → Wave N)

| Metric | Wave M (Before) | Wave N (After) | Delta |
|---|---:|---:|---:|
| Total tracks | 271 | **274** | +3 |
| Unique universities | 259 | **261** | +2 |
| Dated official 2027 deadlines (`YYYY-MM-DD`) | 88 | **91** | +3 |
| Honest `null` entries | 183 | **183** | +0 (−1 promoted, +1 added) |
| Excluded non-Type-B / unconfirmed universities | 46 uncovered | **44 excluded** | −2 added |

## Added Tracks & Promoted Deadlines (`verifiedAt: '2026-12-22'`)

### 1. New Verified CSC Type B Universities (+2)

| ID | Slug | University (EN / ZH) | Agency | Deadline | Official URL | Source Basis |
|---|---|---|---:|---|---|---|
| `csc-2027-kmmu-typeb` | `kunming-medical-university` | Kunming Medical University / 昆明医科大学 | `10678` | **`2027-01-03`** | `https://www.kmmu.edu.cn/` | Official 2027 High-Level Postgraduate (Type B) guide on KMU international portal (`kmmc.cn/list1924.aspx`; main `.edu.cn` domain `kmmu.edu.cn`): `2026-11-25` – `2027-01-03`. |
| `csc-2027-xzhmu-portal` | `xuzhou-medical-university` | Xuzhou Medical University / 徐州医科大学 | `10313` | `null` | `https://gjjyen.xzhmu.edu.cn/` | CSC receiving institution (approved 2013 under former name Xuzhou Medical College; renamed 2016). Exact 2027 Type B cutoff not yet indexed on `xzhmu.edu.cn`. |

### 2. High-Priority `null` Promotion & Second Track (+1 promoted, +1 new track)

| ID | Slug | University (EN / ZH) | Agency | Change | Official URL | Source Basis |
|---|---|---|---|---|---|---|
| `csc-2027-ccnu-portal` | `central-china-normal-university` | Central China Normal University / 华中师范大学 | `10511` | `null` → **`2027-02-20`** | `https://international.ccnu.edu.cn/` | Directly verified 2027 High-Level Postgraduate (Type B) notice window `2026-11-01` – `2027-02-20` on `international.ccnu.edu.cn`. |
| `csc-2027-shu-silkroad` | `shanghai-university` | Shanghai University / 上海大学 | `10280` | **NEW `'2027-04-30'`** | `https://apply.shu.edu.cn/` | Directly verified 2027–2028 Silk Road Program (CSC Type B) deadline `2027-04-30` on `shu.edu.cn` (designated Belt & Road Master/PhD majors). |
| `csc-2027-shu-portal` | `shanghai-university` | Shanghai University / 上海大学 | `10280` | Re-verified `'2027-02-15'` | `https://apply.shu.edu.cn/` | `verifiedAt` refreshed to `2026-12-22`. |

## Re-Checked Priority `null` Rows (No Unverified Third-Party Promotion)

Re-checked live `.edu.cn` domains for `seu.edu.cn`, `ustc.edu.cn`, `hit.edu.cn`, `whu.edu.cn`, `hust.edu.cn`, `sysu.edu.cn`, `scut.edu.cn`, `lzu.edu.cn`, `neu.edu.cn`, `dlmu.edu.cn`, `bjtu.edu.cn`, `scnu.edu.cn`, `hnu.edu.cn`, `zzu.edu.cn`, `ecust.edu.cn`, `suda.edu.cn`, `whut.edu.cn`, `xidian.edu.cn`, `bupt.edu.cn`, `jnu.edu.cn`, `szu.edu.cn`, `jlu.edu.cn`, `nwpu.edu.cn`, `swu.edu.cn`, `bjfu.edu.cn`, `cup.edu.cn`.

- `seu.edu.cn` (2027 High-Level Postgraduate guide is a PDF; exact cutoff unindexed on HTML).
- `neu.edu.cn` (2027 Type B guide published 2026-11-24 as PDF; exact cutoff unindexed on HTML).
- `lzu.edu.cn`, `dlmu.edu.cn` (2027 Type B notices/attachments live; exact cutoffs unindexed in HTML text).
- `cup.edu.cn` (already dated `2027-05-30` in dataset; confirmed live).
- Third-party-only dates (e.g., USTC `2027-01-20`, HIT `2027-02-20`, HUST `2027-02-25`) were **NOT** promoted because they were not directly confirmed in official `.edu.cn` page text.

## All 44 Excluded Universities (Complete Remainder of `content/data/universities.json`)

Every remaining uncovered slug in `content/data/universities.json` (`305 - 261 = 44`) was audited and deliberately excluded from CSC Type B:

### A. Pure Hong Kong & Macao SAR Universities (5) — Outside Mainland CSC Type B
| # | Slug | University | Reason |
|---:|---|---|---|
| 1 | `city-university-of-hong-kong` | City University of Hong Kong / 香港城市大学 | Pure Hong Kong SAR university; not in mainland CSC Type B scheme. |
| 2 | `hong-kong-baptist-university` | Hong Kong Baptist University / 香港浸会大学 | Pure Hong Kong SAR university; not in mainland CSC Type B scheme. |
| 3 | `hong-kong-polytechnic-university` | The Hong Kong Polytechnic University / 香港理工大学 | Pure Hong Kong SAR university; not in mainland CSC Type B scheme. |
| 4 | `university-of-macau` | University of Macau / 澳门大学 | Pure Macao SAR university; not in mainland CSC Type B scheme. |
| 5 | `macau-university-of-science-and-technology` | Macau University of Science and Technology / 澳门科技大学 | Pure Macao SAR university; not in mainland CSC Type B scheme. |

### B. Sino-Foreign & Mainland–HK Joint-Venture Universities (6) — Independent/Non-Type-B
| # | Slug | University | Reason |
|---:|---|---|---|
| 6 | `wenzhou-kean-university` | Wenzhou-Kean University / 温州肯恩大学 | Sino-foreign joint university; own/provincial scholarships, no confirmed CSC Type B agency. |
| 7 | `moe-4131016404` | NYU Shanghai / 上海纽约大学 | Sino-foreign joint university; institutional aid, no CSC Type B program. |
| 8 | `xian-jiaotong-liverpool-university` | Xi’an Jiaotong-Liverpool University / 西交利物浦大学 | Sino-foreign joint university; institutional/Jiangsu aid, no CSC Type B agency. |
| 9 | `university-of-nottingham-ningbo-china` | University of Nottingham Ningbo China / 宁波诺丁汉大学 | Sino-foreign joint university; institutional/Zhejiang aid, no CSC Type B agency. |
| 10 | `beijing-normal-hong-kong-baptist-university` | Beijing Normal–Hong Kong Baptist University / 北师香港浸会大学 | Mainland–HK joint university (BNBU/UIC); no active independent CSC Type B intake confirmed. |
| 11 | `hkust-guangzhou` | The Hong Kong University of Science and Technology (Guangzhou) / 香港科技大学（广州） | Mainland–HK joint university; funds grad students via PGS & Guangdong Gov scholarships; no confirmed CSC Type B agency number on `hkust-gz.edu.cn`. |

### C. Explicit Non-Type-B / Special Mandate / Not-Yet-Approved (4)
| # | Slug | University | Reason |
|---:|---|---|---|
| 12 | `central-academy-of-fine-arts` | Central Academy of Fine Arts / 中央美术学院 | Official `cafa.edu.cn` notice explicitly states: **Type A only, no Type B** (`我校目前无 Type B 类的奖学金`). |
| 13 | `peoples-public-security-university-of-china` | People's Public Security University of China / 中国人民公安大学 | Ministry of Public Security police university; no public international CSC Type B portal. |
| 14 | `peking-union-medical-college` | Peking Union Medical College / 北京协和医学院 | No routine public international CSC Type B degree admissions portal indexed on `pumc.edu.cn` (`高水平` notices are outbound Chinese-student CSC). |
| 15 | `minnan-normal-university` | Minnan Normal University / 闽南师范大学 | Official `mnnu.edu.cn` scholarship rules explicitly state CSC qualification is **not yet approved** (`今后我校若获批中国政府奖学金（国奖）资格`). |

### D. Private / Independent / Former-Independent Colleges (3)
| # | Slug | University | Reason |
|---:|---|---|---|
| 16 | `moe-4131012799` | Shanghai Jian Qiao University / 上海建桥学院 | Private university; SGS/school scholarships only, not a CSC Type B receiving institution. |
| 17 | `moe-4133011842` | Zhejiang Shuren University / 浙江树人学院 | Private university; provincial/school scholarships only, not a CSC Type B receiving institution. |
| 18 | `moe-4133010876` | Zhejiang Wanli University / 浙江万里学院 | Non-profit/reformed private-model university; Zhejiang/Ningbo Gov scholarships only, not CSC Type B. |

### E. Provincial / Municipal / Institutional-Only or Unconfirmed CSC Type B Agency (26)
| # | Slug | University | Reason |
|---:|---|---|---|
| 19 | `shanghaitech-university` | ShanghaiTech University / 上海科技大学 | No confirmed CSC Type B agency number or public Type B notice on `shanghaitech.edu.cn`. |
| 20 | `shenzhen-technology-university` | Shenzhen Technology University / 深圳技术大学 | Young municipal university; Guangdong Gov / Shenzhen Universiade / SZTU freshman scholarships only; no CSC Type B agency. |
| 21 | `zhejiang-university-of-finance-and-economics` | Zhejiang University of Finance and Economics / 浙江财经大学 | `zufe.edu.cn` lists Zhejiang Gov & university scholarships only; no confirmed CSC Type B. |
| 22 | `communication-university-of-zhejiang` | Communication University of Zhejiang / 浙江传媒学院 | `sie.cuz.edu.cn` lists Zhejiang Gov & university scholarships; no confirmed official Type B agency notice on `cuz.edu.cn`. |
| 23 | `guangdong-university-of-finance-and-economics` | Guangdong University of Finance and Economics / 广东财经大学 | `gdufe.edu.cn` lists Guangdong Gov & doctoral academic scholarships only; CSC pages on site are outbound only. |
| 24 | `dongguan-university-of-technology` | Dongguan University of Technology / 东莞理工学院 | `dgut.edu.cn` lists Guangdong Gov & school scholarships only; no confirmed CSC Type B. |
| 25 | `chongqing-technology-and-business-university` | Chongqing Technology and Business University / 重庆工商大学 | No official CSC Type B notice/agency confirmed on `ctbu.edu.cn`. |
| 26 | `chengdu-university-of-information-technology` | Chengdu University of Information Technology / 成都信息工程大学 | No official CSC Type B notice/agency confirmed on `cuit.edu.cn` (third-party cites MOE code `10621` only). |
| 27 | `hunan-university-of-technology-and-business` | Hunan University of Technology and Business / 湖南工商大学 | `hutb.edu.cn` lists Hunan Gov & school scholarships only; no confirmed CSC Type B. |
| 28 | `northwest-university-of-political-science-and-law` | Northwest University of Political Science and Law / 西北政法大学 | `nwupl.edu.cn` lists Xi'an municipal / Belt & Road university scholarships; no confirmed CSC Type B. |
| 29 | `beijing-institute-of-petrochemical-technology` | Beijing Institute of Petrochemical Technology / 北京石油化工学院 | `bipt.edu.cn` offers Beijing Gov Scholarships (A/B/C) only; no confirmed CSC Type B. |
| 30 | `shanghai-lixin-university-of-accounting-and-finance` | Shanghai Lixin University of Accounting and Finance / 上海立信会计金融学院 | `lixin.edu.cn` offers Shanghai Gov Scholarships (SGS A/B) only; no CSC Type B. |
| 31 | `moe-4111010012` | Beijing Institute of Fashion Technology / 北京服装学院 | `gjy.bift.edu.cn` offers Beijing Gov Scholarships only; no official CSC Type B notice on `bift.edu.cn`. |
| 32 | `moe-4111010015` | Beijing Institute of Graphic Communication / 北京印刷学院 | `sie.bigc.edu.cn` offers Beijing Gov & university scholarships only; no official CSC Type B notice. |
| 33 | `moe-4111010020` | Beijing University of Agriculture / 北京农学院 | No CSC Type B notice indexed on `bua.edu.cn`. |
| 34 | `moe-4111010049` | The National Academy of Chinese Theatre Arts / 中国戏曲学院 | `nacta.edu.cn` international guide offers Beijing Gov Scholarship only; no CSC Type B. |
| 35 | `moe-4131010262` | Shanghai University of Medicine & Health Sciences / 上海健康医学院 | `iec.sumhs.edu.cn` participates in SGS; no confirmed CSC Type B. |
| 36 | `moe-4131010856` | Shanghai University of Engineering Science / 上海工程技术大学 | `cie.sues.edu.cn` offers SGS (A/B) & school scholarships; no official CSC Type B notice confirmed on `sues.edu.cn`. |
| 37 | `moe-4131011458` | Shanghai DianJi University / 上海电机学院 | `ies.sdju.edu.cn` offers SGS & school scholarships; not a CSC Type B receiving university. |
| 38 | `moe-4131012044` | Shanghai Polytechnic University / 上海第二工业大学 | `lxs.sspu.edu.cn` offers SGS & school scholarships; not a CSC Type B receiving university. |
| 39 | `moe-4131012050` | Shanghai Business School / 上海商学院 | `sbs.edu.cn` offers SGS & school scholarships; not a CSC Type B receiving university. |
| 40 | `moe-4132010332` | Suzhou University of Science and Technology / 苏州科技大学 | `iso.usts.edu.cn` offers institutional scholarships; no confirmed CSC Type B notice on `usts.edu.cn`. |
| 41 | `moe-4132011276` | Nanjing Institute of Technology / 南京工程学院 | `njit.edu.cn` offers Jiangsu Gov & school scholarships; no official CSC Type B notice confirmed on `njit.edu.cn`. |
| 42 | `moe-4132013573` | Jinling Institute of Technology / 金陵科技学院 | `iec.jit.edu.cn` lists Nanjing Gov, Jiangsu Gov & school scholarships; no official CSC Type B notice confirmed on `jit.edu.cn`. |
| 43 | `moe-4133013021` | Hangzhou City University / 浙大城市学院 | Not on CSC direct receiving university list; provincial/city/school scholarships only. |
| 44 | `moe-4133013022` | NingboTech University / 浙大宁波理工学院 | Not on CSC direct receiving university list; provincial/city/school scholarships only. |

## Validation

Executed temporary `.ts` validation script (deleted after run) via `npx tsx --conditions=react-server` verifying:
- `274` total tracks, `261` unique universities, `91` dated (`YYYY-MM-DD`), `183` honest `null`
- `0` duplicate IDs
- `0` invalid `universitySlug` references against `content/data/universities.json`
- `0` malformed 5-digit `agencyNumber` values
- `0` malformed dates
- `0` non-`.edu.cn`/`.ac.cn` `officialSourceUrl` domains
- `npx eslint --max-warnings=0 src/lib/collections/csc-2027-university-deadlines.ts` passed cleanly.
