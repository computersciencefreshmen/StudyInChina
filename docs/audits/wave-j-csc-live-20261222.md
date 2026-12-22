# Wave J Live CSC 2027 Type B Collection Audit (2026-12-22)

**Source file**: `src/lib/collections/csc-2027-university-deadlines.ts`  
**Policy**: Zero fabricated 2027 deadlines. Dates are populated strictly when verified directly on official `.edu.cn` / `.ac.cn` notices; third-party-only dates or unindexed PDF cutoffs remain honestly `null` with an explicit `checkedSourceNote`.

## Totals (Before → After)

| Metric | Wave I (Before) | Wave J (After) | Delta |
|---|---:|---:|---:|
| Total tracks | 156 | **181** | +25 |
| Unique universities | 144 | **169** | +25 |
| Verified 2027 deadlines (`YYYY-MM-DD`) | 78 | **80** | +2 (2 new dated) |
| Honest `null` (pending PDF / unindexed) | 78 | **101** | +23 (23 new honest `null`) |

## Re-Checked Existing `null` Entries (8 refreshed to `verifiedAt: '2026-12-22'`)

None of the re-checked high-priority `null` entries published a directly indexed 2027 High-Level Postgraduate (Type B) cutoff date on `.edu.cn` text (so all remain honestly `null` — zero third-party-only dates promoted). `checkedSourceNote` and `verifiedAt: '2026-12-22'` were refreshed for:

- `csc-2027-seu-portal` (10286, `seu.edu.cn` — Oct 21, 2026 PDF notice live; third-party Feb 28, 2027 NOT promoted)
- `csc-2027-buct-portal` (10010, `buct.edu.cn` — March 2027 general window, no exact day indexed)
- `csc-2027-hohai-portal` (10294, `hhu.edu.cn` — Oct 23, 2026 PDF brochure live; cutoff inside PDF not indexed)
- `csc-2027-xidian-portal` (10701, `xidian.edu.cn` — graduate Type B cutoff not indexed)
- `csc-2027-wut-portal` (10497, `whut.edu.cn` — 2027 High-Level Postgraduate guide live; attachment cutoff not indexed)
- `csc-2027-heu-portal` (10217, `hrbeu.edu.cn` — 2027 degree admissions open; Type B PDF cutoff not indexed)
- `csc-2027-ccnu-portal` (10511, `ccnu.edu.cn` — Oct 2026 2027 High-Level Postgraduate brochure live; cutoff not indexed)
- `csc-2027-suda-portal` (10285, `suda.edu.cn` — student-facing 2027 Type B cutoff not yet indexed)

> Note: `csc-2027-uestc-portal` (10614) was already updated `2026-12-22` noting `YES China 2027` verified (`2027-03-25` / `2027-03-29`) while keeping High-Level Postgraduate Type B honestly `null`.

## New CSC Type B Universities Added (+25)

### Dated Directly on Official `.edu.cn` Notices (2)

| # | Slug | University | Agency | 2027 Deadline | Official `.edu.cn` URL |
|---:|---|---|---:|---:|---|
| 1 | `wenzhou-medical-university` | Wenzhou Medical University (温州医科大学) | 10343 | `2027-01-08` | `https://sis.wmu.edu.cn/` |
| 2 | `guilin-university-of-electronic-technology` | Guilin University of Electronic Technology (桂林电子科技大学) | 10595 | `2027-02-28` | `https://www.guet.edu.cn/` |

### Verified CSC Type B Portals Kept Honestly `null` Pending PDF / Indexed Cutoff (23)

| # | Slug | University | Agency | Deadline | Official `.edu.cn` URL |
|---:|---|---|---:|---:|---|
| 3 | `northwest-university` | Northwest University (西北大学) | 10697 | `null` | `https://sie.nwu.edu.cn/` |
| 4 | `xiangtan-university` | Xiangtan University (湘潭大学) | 10530 | `null` | `https://www.xtu.edu.cn/` |
| 5 | `ningbo-university` | Ningbo University (宁波大学) | 11646 | `null` | `https://is.nbu.edu.cn/` |
| 6 | `tiangong-university` | Tiangong University (天津工业大学) | 10058 | `null` | `https://en.tiangong.edu.cn/` |
| 7 | `nanjing-medical-university` | Nanjing Medical University (南京医科大学) | 10312 | `null` | `https://education.njmu.edu.cn/` |
| 8 | `china-academy-of-art` | China Academy of Art (中国美术学院) | 10355 | `null` | `https://admission.caa.edu.cn/` |
| 9 | `southern-medical-university` | Southern Medical University (南方医科大学) | 12121 | `null` | `https://istudy.smu.edu.cn/` |
| 10 | `guangdong-university-of-foreign-studies` | Guangdong University of Foreign Studies (广东外语外贸大学) | 11846 | `null` | `https://iie-en.gdufs.edu.cn/` |
| 11 | `xian-international-studies-university` | Xi'an International Studies University (西安外国语大学) | 10724 | `null` | `https://six.xisu.edu.cn/` |
| 12 | `sichuan-normal-university` | Sichuan Normal University (四川师范大学) | 10636 | `null` | `https://lxs.sicnu.edu.cn/` |
| 13 | `yunnan-normal-university` | Yunnan Normal University (云南师范大学) | 10681 | `null` | `https://lx.ynnu.edu.cn/` |
| 14 | `guangxi-minzu-university` | Guangxi Minzu University (广西民族大学) | 10608 | `null` | `https://gjjy.gxmzu.edu.cn/` |
| 15 | `liaoning-normal-university` | Liaoning Normal University (辽宁师范大学) | 10165 | `null` | `https://gjy.lnnu.edu.cn/` |
| 16 | `shanghai-conservatory-of-music` | Shanghai Conservatory of Music (上海音乐学院) | 10278 | `null` | `https://www.shcmusic.edu.cn/` |
| 17 | `central-conservatory-of-music` | Central Conservatory of Music (中央音乐学院) | 10045 | `null` | `https://www.ccom.edu.cn/` |
| 18 | `china-foreign-affairs-university` | China Foreign Affairs University (外交学院) | 10040 | `null` | `https://iss.cfau.edu.cn/` |
| 19 | `hangzhou-normal-university` | Hangzhou Normal University (杭州师范大学) | 10346 | `null` | `https://gjjyxy.hznu.edu.cn/` |
| 20 | `dalian-medical-university` | Dalian Medical University (大连医科大学) | 10161 | `null` | `https://www.dmu.edu.cn/` |
| 21 | `hebei-university` | Hebei University (河北大学) | 10075 | `null` | `https://ciee.hbu.edu.cn/` |
| 22 | `changchun-university-of-science-and-technology` | Changchun University of Science and Technology (长春理工大学) | 10186 | `null` | `https://sie.cust.edu.cn/` |
| 23 | `wenzhou-university` | Wenzhou University (温州大学) | 10351 | `null` | `https://cie.wzu.edu.cn/` |
| 24 | `chongqing-normal-university` | Chongqing Normal University (重庆师范大学) | 10637 | `null` | `https://foreignstudent.cqnu.edu.cn/` |
| 25 | `university-of-jinan` | University of Jinan (济南大学) | 10427 | `null` | `https://admission.isao.ujn.edu.cn/` |

## Validation

- Ran `.\node_modules\.bin\tsx.cmd --conditions=react-server` integrity check (181 unique IDs, 169 unique universities, 80 dated / 101 `null`, 0 bad slugs against `content/data/universities.json`, 0 bad dates, 0 bad 5-digit agency numbers, 0 non-`.edu.cn`/`.ac.cn` URLs).
- Ran `npx eslint --max-warnings=0 src/lib/collections/csc-2027-university-deadlines.ts`.
