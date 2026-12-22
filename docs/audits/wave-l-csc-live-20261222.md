# Wave L Live CSC 2027 Type B Collection Audit (2026-12-22)

**Source file**: `src/lib/collections/csc-2027-university-deadlines.ts`  
**Policy**: Zero fabricated 2027 deadlines. Dates are populated strictly when verified directly on official `.edu.cn` / `.ac.cn` notices; third-party-only dates, recurring undated windows, general self-funded deadlines, and unindexed PDF cutoffs remain honestly `null` with an explicit `checkedSourceNote`.

## Totals (Before → After)

| Metric | Wave K (Before) | Wave L (After) | Delta |
|---|---:|---:|---:|
| Total tracks | 211 | **241** | +30 |
| Unique universities | 199 | **229** | +30 |
| Verified 2027 deadlines (`YYYY-MM-DD`) | 86 | **87** | +1 (1 new dated) |
| Honest `null` (pending PDF / unindexed) | 125 | **154** | +29 (29 new honest `null`) |

## Re-Checked Existing `null` Entries (17 refreshed to `verifiedAt: '2026-12-22'`)

All 17 stale `null` entries (`9` from `2026-12-20`, `8` from `2026-12-21`) were re-checked against official `.edu.cn` domains. None exposed a directly indexed 2027 High-Level Postgraduate (Type B) student cutoff in `.edu.cn` page text, so all remain honestly `null` (zero third-party-only dates promoted). `checkedSourceNote` and `verifiedAt: '2026-12-22'` were refreshed for:

- `csc-2027-scnu-portal` (10574, `scnu.edu.cn`)
- `csc-2027-cufe-portal` (10034, `sice.cufe.edu.cn`)
- `csc-2027-cnu-portal` (10028, `cie.cnu.edu.cn` — third-party Feb 21, 2027 NOT promoted)
- `csc-2027-zzu-portal` (10459, `zzu.edu.cn`)
- `csc-2027-hnu-portal` (10532, `hnu.edu.cn`)
- `csc-2027-ecust-portal` (10251, `ies.ecust.edu.cn` — recurring Feb 15 window without explicit 2027 text)
- `csc-2027-jnu-portal` (10559, `yz.jnu.edu.cn`)
- `csc-2027-szu-portal` (10590, `lxs.szu.edu.cn`)
- `csc-2027-bjtu-portal` (10004, `cie.bjtu.edu.cn`)
- `csc-2027-cupl-portal` (10053, `cupl.edu.cn`)
- `csc-2027-cuc-portal` (10033, `lg.cuc.edu.cn`)
- `csc-2027-bjut-portal` (10005, `bjut.edu.cn` — prior-cycle early-March window noted)
- `csc-2027-ncepu-portal` (10054, `ncepu.edu.cn` — general Jan–Mar window without explicit 2027 cutoff)
- `csc-2027-upcec-portal` (10425, `upc.edu.cn` — recurring Oct 20–Dec 15 window updated; no explicit 2027 text indexed)
- `csc-2027-cugb-portal` (11415, `cugb.edu.cn` — 2027 brochure live; third-party Mar 15, 2027 NOT promoted)
- `csc-2027-dlmu-portal` (10151, `iec.dlmu.edu.cn` — 2027 Type B PDF attachments live; exact cutoff inside PDF unindexed)
- `csc-2027-ujs-portal` (10299, `oec.ujs.edu.cn` — general spring/fall dates differ from CSC Type B)

## New CSC Type B Universities Added (+30)

### Dated Directly on Official `.edu.cn` Notices (1)

| # | Slug | University | Agency | 2027 Deadline | Official `.edu.cn` URL |
|---:|---|---|---:|---:|---|
| 1 | `shanghai-university-of-sport` | Shanghai University of Sport (上海体育大学) | 10277 | `2027-02-28` | `https://admission.sus.edu.cn/` |

### Verified CSC Type B Portals Kept Honestly `null` Pending PDF / Indexed Cutoff (29)

| # | Slug | University | Agency | Deadline | Official `.edu.cn` URL |
|---:|---|---|---:|---:|---|
| 2 | `chengdu-university-of-traditional-chinese-medicine` | Chengdu University of Traditional Chinese Medicine (成都中医药大学) | 10633 | `null` | `https://zyd.cdutcm.edu.cn/gjjyxy/zsxx/wjxs/content_138726` |
| 3 | `zhejiang-chinese-medical-university` | Zhejiang Chinese Medical University (浙江中医药大学) | 10344 | `null` | `https://iec.zcmu.edu.cn/` |
| 4 | `chongqing-medical-university` | Chongqing Medical University (重庆医科大学) | 10631 | `null` | `https://www.cqmu.edu.cn/` |
| 5 | `chongqing-university-of-posts-and-telecommunications` | Chongqing University of Posts and Telecommunications (重庆邮电大学) | 10617 | `null` | `https://iso.cqupt.edu.cn/` |
| 6 | `shanghai-university-of-international-business-and-economics` | Shanghai University of International Business and Economics (上海对外经贸大学) | 10273 | `null` | `https://iso.suibe.edu.cn/` |
| 7 | `shenyang-pharmaceutical-university` | Shenyang Pharmaceutical University (沈阳药科大学) | 10163 | `null` | `https://iso.syphu.edu.cn/` |
| 8 | `capital-university-of-economics-and-business` | Capital University of Economics and Business (首都经济贸易大学) | 10038 | `null` | `https://sie.cueb.edu.cn/` |
| 9 | `tianjin-university-of-finance-and-economics` | Tianjin University of Finance and Economics (天津财经大学) | 10070 | `null` | `https://iso.tjufe.edu.cn/` |
| 10 | `southwest-petroleum-university` | Southwest Petroleum University (西南石油大学) | 10615 | `null` | `https://www.swpu.edu.cn/oice/info/1233/3691.htm` |
| 11 | `china-jiliang-university` | China Jiliang University (中国计量大学) | 10356 | `null` | `https://gjjyxy.cjlu.edu.cn/` |
| 12 | `central-academy-of-drama` | Central Academy of Drama (中央戏剧学院) | 10048 | `null` | `https://www.chntheatre.edu.cn/cn/recruit/liuxue.html` |
| 13 | `china-conservatory-of-music` | China Conservatory of Music (中国音乐学院) | 10046 | `null` | `https://gjjl.ccmusic.edu.cn/lxs/index.htm` |
| 14 | `guizhou-normal-university` | Guizhou Normal University (贵州师范大学) | 10663 | `null` | `https://iso.gznu.edu.cn/` |
| 15 | `sichuan-international-studies-university` | Sichuan International Studies University (四川外国语大学) | 10650 | `null` | `https://www.sisu.edu.cn/` |
| 16 | `chengdu-university-of-technology` | Chengdu University of Technology (成都理工大学) | 10616 | `null` | `https://cie.cdut.edu.cn/` |
| 17 | `nanjing-audit-university` | Nanjing Audit University (南京审计大学) | 11287 | `null` | `https://lxsy.nau.edu.cn/` |
| 18 | `shantou-university` | Shantou University (汕头大学) | 10560 | `null` | `https://sie.stu.edu.cn/en/study.aspx?flowNo=2` |
| 19 | `guangzhou-medical-university` | Guangzhou Medical University (广州医科大学) | 10570 | `null` | `https://fao.gzhmu.edu.cn/lxgy/zsjz.htm` |
| 20 | `changsha-university-of-science-and-technology` | Changsha University of Science and Technology (长沙理工大学) | 10536 | `null` | `https://www.csust.edu.cn/gjxy/ywbwz/Admission/International_Students.htm` |
| 21 | `wuhan-university-of-science-and-technology` | Wuhan University of Science and Technology (武汉科技大学) | 10488 | `null` | `https://wis.wust.edu.cn/` |
| 22 | `xian-university-of-technology` | Xi'an University of Technology (西安理工大学) | 10700 | `null` | `https://oice.xaut.edu.cn/lhlxs/zsjz_br_Admissions.htm` |
| 23 | `nanjing-tech-university` | Nanjing Tech University (南京工业大学) | 10291 | `null` | `https://coe.njtech.edu.cn/info/1027/2719.htm` |
| 24 | `shandong-university-of-finance-and-economics` | Shandong University of Finance and Economics (山东财经大学) | 10456 | `null` | `https://study.sdufe.edu.cn/APPLICATION_INFORMATION.htm` |
| 25 | `shandong-university-of-traditional-chinese-medicine` | Shandong University of Traditional Chinese Medicine (山东中医药大学) | 10441 | `null` | `https://gjjiaoyu.sdutcm.edu.cn/info/1158/2261.htm` |
| 26 | `henan-university-of-technology` | Henan University of Technology (河南工业大学) | 10463 | `null` | `https://sie.haut.edu.cn/info/1298/17096.htm` |
| 27 | `beijing-technology-and-business-university` | Beijing Technology and Business University (北京工商大学) | 10011 | `null` | `https://admission.btbu.edu.cn/` |
| 28 | `xinjiang-agricultural-university` | Xinjiang Agricultural University (新疆农业大学) | 10758 | `null` | `https://cie.xjau.edu.cn/` |
| 29 | `wuhan-textile-university` | Wuhan Textile University (武汉纺织大学) | 10495 | `null` | `https://iec.wtu.edu.cn/` |
| 30 | `guilin-medical-university` | Guilin Medical University (桂林医科大学) | 10601 | `null` | `https://www.glmu.edu.cn/gjjyjlzx/info/1044/2405.htm` |

> Excluded / deferred candidates: `central-academy-of-fine-arts` (official notice states Type A only, no direct Type B), `kunming-medical-university` (official site `kmmc.cn` is `.cn` rather than `.edu.cn`; 2027-01-03 Type B cutoff verified on `kmmc.cn` agency `10678` and noted for follow-up if `.edu.cn` allowlist is widened), `zhejiang-af-university` (agency `10341` seen only in International Chinese Language Teachers Scholarship notice), and `henan-normal-university` (CSC Type B agency/notice unconfirmed).

## Validation

- Ran `.\node_modules\.bin\tsx.cmd --conditions=react-server` integrity check via temporary `.ts` script (deleted after run): **241** unique IDs, **229** unique universities, **87** dated / **154** `null`, 0 bad slugs against `content/data/universities.json`, 0 bad dates, 0 bad 5-digit agency numbers, 0 non-`.edu.cn`/`.ac.cn` URLs.
- Ran `npx eslint --max-warnings=0 src/lib/collections/csc-2027-university-deadlines.ts`.
