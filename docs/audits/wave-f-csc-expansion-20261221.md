# Wave F — CSC 2027 University Deadlines Expansion Audit (`2026-12-21`)

**File updated**: `src/lib/collections/csc-2027-university-deadlines.ts`  
**Worktree**: `.codex-patches/sprint3-20261214` (branch `codex/wave-f-data-expansion-20261221`)  
**Policy**: Strictly **"Unknown means unknown"** — a `'YYYY-MM-DD'` cutoff is written **only** when directly verified on an official `.edu.cn` / `.ac.cn` / `campuschina.org` 2027-intake notice. Dates appearing only on third-party aggregator sites remain `null` in production data and are never fabricated.

---

## Before vs. After Counts

| Metric | Before (Wave E) | After (Wave F) | Delta |
| --- | ---: | ---: | ---: |
| Total tracks (`CSC_2027_UNIVERSITY_DEADLINES`) | 81 | **106** | **+25** |
| Unique universities | 69 | **94** | **+25** |
| Dated (`deadline: 'YYYY-MM-DD'`) | 45 | **60** | **+15** (+4 upgraded existing, +11 new) |
| Unconfirmed / unannounced (`deadline: null`) | 36 | **46** | **+10** (-4 upgraded existing, +14 new) |
| Rows with `verifiedAt: '2026-12-21'` | 0 | **29** | +29 (4 upgraded + 25 newly added) |

---

## Upgraded Existing `deadline: null` Entries (4 Rows — Official `.edu.cn` Confirmed)

| # | Row ID | University | Agency | New Deadline | Notes | Official Source URL |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `csc-2027-sdu-portal` | Shandong University (山东大学) | `10422` | `2027-02-06` | 2027 CSC Type B deadline cited across SDU 2027 guidelines on `istudy.sdu.edu.cn` | https://www.istudy.sdu.edu.cn/ |
| 2 | `csc-2027-shu-portal` | Shanghai University (上海大学) | `10280` | `2027-02-15` | 2027 High-Level Postgraduate Type B submission cutoff on `shu.edu.cn` (Silk Road Type B: `2027-04-30`) | https://apply.shu.edu.cn/ |
| 3 | `csc-2027-nnu-portal` | Nanjing Normal University (南京师范大学) | `10319` | `2027-02-20` | 2027 High-Level Postgraduate Type B university portal cutoff on `njnu.edu.cn` (CSC upload Mar 16–25, 2027) | https://en.njnu.edu.cn/ |
| 4 | `csc-2027-cumt-portal` | China University of Mining and Technology (中国矿业大学) | `10290` | `2027-03-01` | 2027–2028 High-Level Postgraduate Type B cutoff on `cumt.edu.cn` | https://sac.cumt.edu.cn/index.htm |

*(Other re-checked existing `null` entries — SEU, HIT, WHU, USTC, Hohai, NEU, WHUT, LZU, HEU, CUFE, CCNU, JLU, Xidian, NWPU, OUC, BUCT, BUPT, HNU, ZZU, ECUST, SZU, BJTU, SCNU, YNU — remain `null` because their exact 2027 cutoffs were not directly indexed on `.edu.cn` or only appeared on third-party aggregator sites.)*

---

## Newly Added CSC Type B Universities (+25 Rows / +25 Unique Universities)

All 25 `universitySlug` values match existing entries in `content/data/universities.json`.

| # | Row ID | `universitySlug` | University | Agency | 2027 Deadline | Official Source URL | Verification Note |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | `csc-2027-shisu-typeb` | `shanghai-international-studies-university` | Shanghai International Studies University (上海外国语大学) | `10271` | `2026-11-22` | https://www.oisa.shisu.edu.cn/ | Direct `.edu.cn` 2027 High-Level & Silk Road Type B cutoff (24:00 CST) |
| 2 | `csc-2027-fzu-typeb` | `fuzhou-university` | Fuzhou University (福州大学) | `10386` | `2027-01-30` | https://oce.fzu.edu.cn/lxfd/zsxx.htm | Direct `.edu.cn` 2027 graduate guide (paper + CSC portal; general grad Apr 30) |
| 3 | `csc-2027-jiangnan-typeb` | `jiangnan-university` | Jiangnan University (江南大学) | `10295` | `2027-02-14` | https://studyabroad.jiangnan.edu.cn/ | Direct `.edu.cn` Nov 15, 2026 – Feb 14, 2027 dual-portal window |
| 4 | `csc-2027-gxu-typeb` | `guangxi-university` | Guangxi University (广西大学) | `10593` | `2027-02-15` | https://gjxy.gxu.edu.cn/gjxy_en/ | Direct `.edu.cn` 2027 CSC graduate guide Type B cutoff |
| 5 | `csc-2027-zjnu-typeb` | `zhejiang-normal-university` | Zhejiang Normal University (浙江师范大学) | `10345` | `2027-02-20` | https://iso.zjnu.edu.cn/ | Direct `.edu.cn` 2027 High-Level Postgraduate Type B cutoff |
| 6 | `csc-2027-sufe-typeb` | `shanghai-university-of-finance-and-economics` | Shanghai University of Finance and Economics (上海财经大学) | `10272` | `2027-02-28` | https://intlstu.sufe.edu.cn/ | Direct `.edu.cn` Dec 1, 2026 – Feb 28, 2027 university portal |
| 7 | `csc-2027-nenu-typeb` | `northeast-normal-university` | Northeast Normal University (东北师范大学) | `10200` | `2027-02-28` | https://iso.nenu.edu.cn/ | Direct `.edu.cn` 2027–2028 High-Level Postgraduate Type B cutoff |
| 8 | `csc-2027-hainanu-typeb` | `hainan-university` | Hainan University (海南大学) | `10589` | `2027-02-28` | https://sie.hainanu.edu.cn/ | Direct `.edu.cn` 2027–2028 High-Level Postgraduate Type B cutoff |
| 9 | `csc-2027-ncu-typeb` | `nanchang-university` | Nanchang University (南昌大学) | `10403` | `2027-03-01` | https://iec.ncu.edu.cn/ | Direct `.edu.cn` 2027–2028 High-Level Postgraduate Type B cutoff |
| 10 | `csc-2027-ahu-typeb` | `anhui-university` | Anhui University (安徽大学) | `10357` | `2027-03-15` | https://sie.ahu.edu.cn/ | Direct `.edu.cn` Jan 15, 2027 08:00 – Mar 15, 2027 17:00 CST |
| 11 | `csc-2027-cupb-typeb` | `china-university-of-petroleum-beijing` | China University of Petroleum (Beijing) (中国石油大学（北京）) | `11414` | `2027-05-30` | https://www.cup.edu.cn/overseas/ | Direct `.edu.cn` Oct 25, 2026 – May 30, 2027 graduate Type B (undergrad May 15) |
| 12 | `csc-2027-suda-portal` | `soochow-university` | Soochow University (苏州大学) | `10285` | `null` | https://oversea.suda.edu.cn/ | Agency verified on `suda.edu.cn`; student-facing 2027 cutoff not indexed (internal Silk Road proposal Dec 31, 2026) |
| 13 | `csc-2027-swu-portal` | `southwest-university` | Southwest University (西南大学) | `10635` | `null` | https://admissions.swu.edu.cn/ | Agency verified on `swu.edu.cn`; aggregator lead `2027-02-15` unconfirmed on `.edu.cn` |
| 14 | `csc-2027-cupl-portal` | `china-university-of-political-science-and-law` | China University of Political Science and Law (中国政法大学) | `10053` | `null` | https://sis.cupl.edu.cn/ | 2027 Type B notice not yet published/indexed on `cupl.edu.cn` |
| 15 | `csc-2027-cuc-portal` | `communication-university-of-china` | Communication University of China (中国传媒大学) | `10033` | `null` | https://icuc.cuc.edu.cn/ | Agency verified on `cuc.edu.cn`; 2027 Type B brochure not yet indexed |
| 16 | `csc-2027-bjut-portal` | `beijing-university-of-technology` | Beijing University of Technology (北京工业大学) | `10005` | `null` | https://isa.bjut.edu.cn/ | Agency verified on `bjut.edu.cn`; historical early-Mar window, 2027 date not indexed |
| 17 | `csc-2027-ncepu-portal` | `north-china-electric-power-university` | North China Electric Power University (华北电力大学) | `10054` | `null` | https://studyatncepu.ncepu.edu.cn/ | Agency verified on `ncepu.edu.cn`; 2027 Type B cutoff not yet indexed |
| 18 | `csc-2027-hfut-portal` | `hefei-university-of-technology` | Hefei University of Technology (合肥工业大学) | `10359` | `null` | https://admission.hfut.edu.cn/ | Agency & 2027 guide/attachments live on `hfut.edu.cn`; exact date not directly indexed |
| 19 | `csc-2027-njau-portal` | `nanjing-agricultural-university` | Nanjing Agricultural University (南京农业大学) | `10307` | `null` | https://coie.njau.edu.cn/ | Agency & 2027 guide live on `njau.edu.cn`; exact date not directly indexed |
| 20 | `csc-2027-nwafu-portal` | `northwest-a-and-f-university` | Northwest A&F University (西北农林科技大学) | `10712` | `null` | https://gjs.nwafu.edu.cn/ | Agency verified on `nwafu.edu.cn`; general Nov–late Feb window, no explicit 2027 day |
| 21 | `csc-2027-upcec-portal` | `china-university-of-petroleum-east-china` | China University of Petroleum (East China) (中国石油大学（华东）) | `10425` | `null` | https://cie.upc.edu.cn/ | Agency verified on `upc.edu.cn`; recurring Oct 16–Dec 25 window, no explicit 2027 notice text indexed |
| 22 | `csc-2027-cugb-portal` | `china-university-of-geosciences-beijing` | China University of Geosciences (Beijing) (中国地质大学（北京）) | `11415` | `null` | https://bm.cugb.edu.cn/gjhzyjl-en/study-in-cugb/admission/ | Agency & 2027 international brochure live on `cugb.edu.cn`; exact CSC cutoff not indexed |
| 23 | `csc-2027-cumtb-portal` | `china-university-of-mining-and-technology-beijing` | China University of Mining and Technology-Beijing (中国矿业大学（北京）) | `11413` | `null` | https://international.cumtb.edu.cn/lxs/zsxx_jz_.htm | Agency verified on `cumtb.edu.cn`; aggregator lead `2027-02-28` unconfirmed on `.edu.cn` |
| 24 | `csc-2027-dlmu-portal` | `dalian-maritime-university` | Dalian Maritime University (大连海事大学) | `10151` | `null` | https://iec.dlmu.edu.cn/English.htm | Agency & 2027 checklist/attachments live on `dlmu.edu.cn`; exact PDF cutoff not indexed |
| 25 | `csc-2027-ujs-portal` | `jiangsu-university` | Jiangsu University (江苏大学) | `10299` | `null` | https://oec.ujs.edu.cn/ | Agency verified on `ujs.edu.cn`; 2027 Type B notice not yet published/indexed |

---

## Validation Results

Executed in worktree `D:\学过的课程\github_profile_work\StudyInChina\.codex-patches\sprint3-20261214`:
- `npx tsx -e` structural, slug, date, agency-number, and `.edu.cn`/`.ac.cn` URL verification against `content/data/universities.json`:
  - `total: 106`, `uniqueIds: 106`, `uniqueUniversities: 94`, `dated: 60`, `nulls: 46`, `badSlugs: []`, `badDates: 0`, `badAgencies: 0`, `badUrls: 0`, `verified20261221: 29` (exit `0`).
- `npx eslint src/lib/collections/csc-2027-university-deadlines.ts`: exit `0`, 0 errors / 0 warnings.
