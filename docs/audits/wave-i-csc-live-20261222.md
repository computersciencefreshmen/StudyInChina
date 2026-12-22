# Wave I Live CSC 2027 Type B Collection Audit (2026-12-22)

**Source file**: `src/lib/collections/csc-2027-university-deadlines.ts`  
**Policy**: Zero fabricated 2027 deadlines. Dates are populated strictly when verified on official `.edu.cn` / `.ac.cn` notices; entries without a directly indexed 2027 cutoff date remain `null` with an explicit `checkedSourceNote`.

## Totals (Before → After)

| Metric | Wave H (Before) | Wave I (After) | Delta |
|---|---:|---:|---:|
| Total tracks | 131 | **156** | +25 |
| Unique universities | 119 | **144** | +25 |
| Verified 2027 deadlines (`YYYY-MM-DD`) | 69 | **78** | +9 (+2 upgraded, +7 new) |
| Honest `null` (pending PDF / unindexed) | 62 | **78** | +16 (-2 upgraded, +18 new) |

## Existing `null` Entries Upgraded to Verified 2027 Cutoffs (+2)

| ID | University | Agency | New Deadline | Official Source |
|---|---|---:|---:|---|
| `csc-2027-nwafu-portal` | Northwest A&F University (西北农林科技大学) | 10712 | `2027-02-28` | `https://gjs.nwafu.edu.cn/` (`nwafu.edu.cn` / `nwsuaf.edu.cn`) |
| `csc-2027-cumtb-portal` | China University of Mining and Technology-Beijing (中国矿业大学（北京）) | 11413 | `2027-02-28` | `https://international.cumtb.edu.cn/lxs/zsxx_jz_.htm` |

> Also refreshed `checkedSourceNote` and `verifiedAt: '2026-12-22'` (kept `deadline: null` honestly) for 10 re-checked entries whose 2027 brochures/pages are live on `.edu.cn` without a directly indexed cutoff date: `hit`, `lzu`, `neu`, `ynu`, `gzu`, `swu`, `hfut`, `njau`, `imu`, `hunnu`.

## New CSC Type B Universities Added (+25)

### Dated on Official `.edu.cn` Notices (7)

| # | Slug | University | Agency | 2027 Deadline | Official `.edu.cn` URL |
|---:|---|---|---:|---:|---|
| 1 | `fujian-normal-university` | Fujian Normal University (福建师范大学) | 10394 | `2027-01-08` | `https://iccs.fjnu.edu.cn/jxjjm/list.htm` |
| 2 | `shanghai-maritime-university` | Shanghai Maritime University (上海海事大学) | 10254 | `2027-02-01` | `https://smuiec.shmtu.edu.cn/` |
| 3 | `kunming-university-of-science-and-technology` | Kunming University of Science and Technology (昆明理工大学) | 10674 | `2027-02-15` | `https://gjxy.kust.edu.cn/` |
| 4 | `heilongjiang-university` | Heilongjiang University (黑龙江大学) | 10212 | `2027-02-28` | `https://hi.hlju.edu.cn/` |
| 5 | `tianjin-university-of-traditional-chinese-medicine` | Tianjin University of Traditional Chinese Medicine (天津中医药大学) | 10063 | `2027-03-01` | `https://iec.tjutcm.edu.cn/` |
| 6 | `huaqiao-university` | Huaqiao University (华侨大学) | 10385 | `2027-03-05` | `https://yjszs.hqu.edu.cn/` |
| 7 | `university-of-shanghai-for-science-and-technology` | University of Shanghai for Science and Technology (上海理工大学) | 10252 | `2027-03-05` | `https://isoe.usst.edu.cn/` |

### Verified Portals Kept Honestly `null` Pending PDF / Indexed Cutoff (18)

| # | Slug | University | Agency | Deadline | Official `.edu.cn` URL |
|---:|---|---|---:|---:|---|
| 8 | `zhejiang-university-of-technology` | Zhejiang University of Technology (浙江工业大学) | 10337 | `null` | `https://www.gjxy.zjut.edu.cn/` |
| 9 | `shandong-normal-university` | Shandong Normal University (山东师范大学) | 10445 | `null` | `https://cie.sdnu.edu.cn/` |
| 10 | `yangzhou-university` | Yangzhou University (扬州大学) | 11117 | `null` | `https://coe.yzu.edu.cn/` |
| 11 | `qingdao-university` | Qingdao University (青岛大学) | 11065 | `null` | `https://istudy.qdu.edu.cn/` |
| 12 | `guangxi-normal-university` | Guangxi Normal University (广西师范大学) | 10602 | `null` | `https://english.gxnu.edu.cn/` |
| 13 | `sichuan-agricultural-university` | Sichuan Agricultural University (四川农业大学) | 10626 | `null` | `https://ghc.sicau.edu.cn/` |
| 14 | `dongbei-university-of-finance-and-economics` | Dongbei University of Finance and Economics (东北财经大学) | 10173 | `null` | `https://sie.dufe.edu.cn/` |
| 15 | `tianjin-normal-university` | Tianjin Normal University (天津师范大学) | 10065 | `null` | `https://gjjl.tjnu.edu.cn/` |
| 16 | `nanjing-university-of-chinese-medicine` | Nanjing University of Chinese Medicine (南京中医药大学) | 10315 | `null` | `https://iec.njucm.edu.cn/` |
| 17 | `jiangxi-normal-university` | Jiangxi Normal University (江西师范大学) | 10414 | `null` | `https://laihua.jxnu.edu.cn/` |
| 18 | `hebei-normal-university` | Hebei Normal University (河北师范大学) | 10094 | `null` | `https://cice.hebtu.edu.cn/` |
| 19 | `jiangsu-normal-university` | Jiangsu Normal University (江苏师范大学) | 10320 | `null` | `https://international.jsnu.edu.cn/` |
| 20 | `zhejiang-sci-tech-university` | Zhejiang Sci-Tech University (浙江理工大学) | 10338 | `null` | `https://admission.zstu.edu.cn/` |
| 21 | `china-medical-university` | China Medical University (中国医科大学) | 10159 | `null` | `https://www.cmu.edu.cn/intleduschool/` |
| 22 | `harbin-medical-university` | Harbin Medical University (哈尔滨医科大学) | 10226 | `null` | `https://cie.hrbmu.edu.cn/` |
| 23 | `ningxia-university` | Ningxia University (宁夏大学) | 10749 | `null` | `https://sie.nxu.edu.cn/` |
| 24 | `zhejiang-gongshang-university` | Zhejiang Gongshang University (浙江工商大学) | 10353 | `null` | `https://sie.zjgsu.edu.cn/` |
| 25 | `qinghai-university` | Qinghai University (青海大学) | 10743 | `null` | `https://wsb1.qhu.edu.cn/` |

## Validation

- Ran `.\node_modules\.bin\tsx.cmd --conditions=react-server` integrity check (156 unique IDs, 144 unique universities, 78 dated / 78 `null`, 0 bad slugs against `content/data/universities.json`, 0 bad dates, 0 bad 5-digit agency numbers, 0 non-`.edu.cn`/`.ac.cn` URLs).
- Ran `npx eslint --max-warnings=0 src/lib/collections/csc-2027-university-deadlines.ts`.
