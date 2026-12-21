# Wave F MBBS Whitelist Completion & Source Audit (2026-12-21)

- **Scope**: Cross-reference all **45** universities from China MOE's official English-medium undergraduate Clinical Medicine (MBBS) whitelist (`教外厅函〔2021〕6号`; subsequent `教外厅函〔2023〕10号` lists 44 schools / 3,048 seats with an internal annex) against `content/data/universities.json` (305 schools) and `src/lib/collections/mbbs-2027-official.ts`.
- **Date**: 2026-12-21
- **Worktree**: `D:\学过的课程\github_profile_work\StudyInChina\.codex-patches\sprint3-20261214` (branch `codex/wave-f-data-expansion-20261221`)
- **Prior Baseline**: Wave E (`docs/audits/wave-e-mbbs-verification-20261220.md`) had **35** entries (`32` previously marked whitelisted + `3` non-whitelisted warning alerts).

## Summary Counts

| Metric | Count |
| --- | ---: |
| Official MOE `教外厅函〔2021〕6号` whitelist schools | **45** |
| — Present in `content/data/universities.json` & included in `mbbs-2027-official.ts` | **39** (`31` pre-existing + `8` newly added) |
| — Absent from `content/data/universities.json` (NOT added; no fake slugs invented) | **6** |
| Previously-listed entry requiring MOE whitelist re-verification (`mbbs-sjtu`) | **1** |
| Non-whitelisted warning alerts kept intact (`mbbs-csu`, `mbbs-glmu`, `mbbs-hainmu`) | **3** |
| **Total rows in `src/lib/collections/mbbs-2027-official.ts`** | **43** (`39 + 1 + 3`) |

## Key Findings & Actions Taken

1. **Added 8 missing MOE-45 schools present in `content/data/universities.json` (`verifiedAt: '2026-12-21'`)**:
   - `mbbs-ccmu` — Capital Medical University (`moe-4111010025`, CSC `10025`, Beijing) — `¥50,000 / year`; HTTP 200 verified at `https://gjxy.ccmu.edu.cn/zsxx_8209/`.
   - `mbbs-hebmu` — Hebei Medical University (`hebei-medical-university`, CSC `10089`, Shijiazhuang) — `¥36,000 / year` (CN `¥30,000`); `https://iec.hebmu.edu.cn/`.
   - `mbbs-shzu` — Shihezi University (`shihezi-university`, CSC `10759`, Shihezi) — `¥25,000–¥30,000 / year` (**unconfirmed on direct `.edu.cn`**); `https://www.shzu.edu.cn/`.
   - `mbbs-nbu` — Ningbo University (`ningbo-university`, CSC `11646`, Ningbo) — `¥28,000–¥38,000 / year` (**unconfirmed on direct `.edu.cn`**); `https://icnbu.nbu.edu.cn/`.
   - `mbbs-fjmu` — Fujian Medical University (`fujian-medical-university`, CSC `10392`, Fuzhou) — `¥35,000 / year`; `https://oec.fjmu.edu.cn/`.
   - `mbbs-ahmu` — Anhui Medical University (`anhui-medical-university`, CSC `10366`, Hefei) — `¥31,200 / year` (**unconfirmed on direct `.edu.cn`**); `https://gjy.ahmu.edu.cn/2025/1126/c6038a193883/page.htm`.
   - `mbbs-xzhmu` — Xuzhou Medical University (`xuzhou-medical-university`, CSC `10313`, Xuzhou) — `¥33,000 / year`; HTTP 200 verified at `https://gjjy.xzhmu.edu.cn/info/1010/2412.htm`.
   - `mbbs-gzhmu` — Guangzhou Medical University (`guangzhou-medical-university`, CSC `10570`, Guangzhou) — `¥40,000 / year`; HTTP 200 verified at `https://fao.gzhmu.edu.cn/lxgy/zsjz.htm`.
2. **Critical MOE-45 discrepancy flagged — Shanghai Jiao Tong University (`mbbs-sjtu`, CSC `10248`)**:
   - Wave E labeled `mbbs-sjtu` as `MOE English MBBS List (43/45 Roster)`. The 45-school `教外厅函〔2021〕6号` roster used for this audit (reproduced from search-indexed MOE-citing summaries; the MOE annex PDF itself was not directly retrievable, and the 2023 annex is not public) **does not include SJTU**, contradicting Wave E (SJTU School of Medicine runs a 5-year Chinese-medium Clinical Medicine track, the Sino-foreign uOttawa Joint Medical School, and a French-track program; some third-party guides describe an English MBBS/international track separately). Updated `moeRosterStatus` and `programName` to flag applicants to verify whitelist & track status before applying. Kept row in place (`verifiedAt: '2026-12-20'`).
3. **Preserved all 3 non-whitelisted warning alerts intact**:
   - `mbbs-csu` (Central South University, CSC `10533`), `mbbs-glmu` (Guilin Medical University, CSC `10601`), `mbbs-hainmu` (Hainan Medical University, CSC `11810`).
4. **Follow-up test note for coordinator**:
   - `tests/unit/wave-c-decision-depth.test.ts` checks `>= 35` (passes with 43).
   - `tests/unit/wave-e-verified-growth.test.ts` currently hardcodes `expect(MBBS_2027_OFFICIAL_RECORDS).toHaveLength(35)` and `verifiedAt === '2026-12-20'`. That test file is outside Wave F ownership and must be updated separately if Wave F is merged as the new baseline.

## Full 45-School MOE `教外厅函〔2021〕6号` Coverage & Source Audit Table

| # | University (EN / ZH) | MOE Code | In `universities.json`? | Slug | Status in `mbbs-2027-official.ts` | Tuition (CNY/yr) | Official URL / Notes |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | Jilin University (吉林大学) | `10183` | Yes | `jilin-university` | Existing (`mbbs-jlu`) | ¥36,000 | `https://cie.jlu.edu.cn/lxsq1/xlxm.htm` |
| 2 | China Medical University (中国医科大学) | `10159` | Yes | `china-medical-university` | Existing (`mbbs-cmu`) | ¥40,000 | `https://www.cmu.edu.cn/intleduschool/` |
| 3 | Dalian Medical University (大连医科大学) | `10161` | Yes | `dalian-medical-university` | Existing (`mbbs-dmu`) | ¥42,000–¥45,000 | `https://iec.dmu.edu.cn/rxsq_l/Undergraduate_Programs.htm` |
| 4 | Capital Medical University (首都医科大学) | `10025` | Yes | `moe-4111010025` | **Added Wave F** (`mbbs-ccmu`) | ¥50,000 | `https://gjxy.ccmu.edu.cn/zsxx_8209/` (HTTP 200) |
| 5 | Tianjin Medical University (天津医科大学) | `10062` | Yes | `tianjin-medical-university` | Existing (`mbbs-tmu`) | ¥48,000 | `https://www.tmu.edu.cn/` |
| 6 | Shandong University (山东大学) | `10422` | Yes | `shandong-university` | Existing (`mbbs-sdu`) | ¥45,000 (CN intern ¥41,000) | `https://www.istudy.sdu.edu.cn/` |
| 7 | Fudan University (复旦大学) | `10246` | Yes | `fudan-university` | Existing (`mbbs-fdu`) | ¥75,000 | `https://iso.fudan.edu.cn/` |
| 8 | Xinjiang Medical University (新疆医科大学) | `10760` | **No** | — | Absent (not invented) | — | Add to `universities.json` in a catalog wave |
| 9 | Nanjing Medical University (南京医科大学) | `10312` | Yes | `nanjing-medical-university` | Existing (`mbbs-njmu`) | ¥34,000 | `https://xxgk.njmu.edu.cn/2026/0115/c20186a296924/page.htm` |
| 10 | Jiangsu University (江苏大学) | `10299` | Yes | `jiangsu-university` | Existing (`mbbs-ujs`) | ¥34,000 | `https://oec.ujs.edu.cn/` |
| 11 | Wenzhou Medical University (温州医科大学) | `10343` | Yes | `wenzhou-medical-university` | Existing (`mbbs-wmu`) | ¥33,000 | `https://sis.wmu.edu.cn/en/` |
| 12 | Zhejiang University (浙江大学) | `10335` | Yes | `zhejiang-university` | Existing (`mbbs-zju`) | ¥42,800 | `https://iczu.zju.edu.cn/admissionsen/` |
| 13 | Wuhan University (武汉大学) | `10486` | Yes | `wuhan-university` | Existing (`mbbs-whu`) | ¥32,000–¥40,000 | `https://admission.whu.edu.cn/info/1121/5802.htm` |
| 14 | Huazhong Univ. of Science & Tech. (华中科技大学) | `10487` | Yes | `huazhong-university-of-science-and-technology` | Existing (`mbbs-hust`) | ¥40,000 | `https://iso.hust.edu.cn/` |
| 15 | Xi'an Jiaotong University (西安交通大学) | `10698` | Yes | `xian-jiaotong-university` | Existing (`mbbs-xjtu`) | ¥60,000 | `https://sie.xjtu.edu.cn/` |
| 16 | Southern Medical University (南方医科大学) | `12121` | Yes | `southern-medical-university` | Existing (`mbbs-smu`) | ¥50,000 (CN ¥36,000) | `https://istudy.smu.edu.cn/pc_en/` |
| 17 | Jinan University (暨南大学) | `10559` | Yes | `jinan-university` | Existing (`mbbs-jnu`) | ¥34,000–¥40,000 | `https://admission.jnu.edu.cn/` |
| 18 | Guangxi Medical University (广西医科大学) | `10598` | Yes | `guangxi-medical-university` | Existing (`mbbs-gxmu`) | ¥35,000 | `https://www.gxmu.edu.cn/` |
| 19 | Sichuan University (四川大学) | `10610` | Yes | `sichuan-university` | Existing (`mbbs-scu`) | ¥45,000 | `https://global.scu.edu.cn/` |
| 20 | Chongqing Medical University (重庆医科大学) | `10631` | Yes | `chongqing-medical-university` | Existing (`mbbs-cqmu`) | ¥30,000–¥35,000 | `https://www.cqmu.edu.cn/` |
| 21 | Harbin Medical University (哈尔滨医科大学) | `10226` | Yes | `harbin-medical-university` | Existing (`mbbs-hrbmu`) | ¥30,000 | `https://cie.hrbmu.edu.cn/info/1081/1901.htm` |
| 22 | Beihua University (北华大学) | `10201` | **No** | — | Absent (not invented) | — | Add to `universities.json` in a catalog wave |
| 23 | Jinzhou Medical University (锦州医科大学) | `10160` | **No** | — | Absent (not invented) | — | Add to `universities.json` in a catalog wave |
| 24 | Qingdao University (青岛大学) | `11065` | Yes | `qingdao-university` | Existing (`mbbs-qdu`) | ¥30,000 | `https://istudy.qdu.edu.cn/` |
| 25 | Hebei Medical University (河北医科大学) | `10089` | Yes | `hebei-medical-university` | **Added Wave F** (`mbbs-hebmu`) | ¥36,000 (CN ¥30,000) | `https://iec.hebmu.edu.cn/` (timeout from runner; verified via search) |
| 26 | Ningxia Medical University (宁夏医科大学) | `10752` | Yes | `ningxia-medical-university` | Existing (`mbbs-nxmu`) | ¥29,800 | `https://www.nxmu.edu.cn/gjjy/info/1034/1325.htm` |
| 27 | Tongji University (同济大学) | `10247` | Yes | `tongji-university` | Existing (`mbbs-tongji`) | ¥45,000 | `https://study.tongji.edu.cn/` |
| 28 | Shihezi University (石河子大学) | `10759` | Yes | `shihezi-university` | **Added Wave F** (`mbbs-shzu`) | ¥25,000–¥30,000* | `https://www.shzu.edu.cn/` (*unconfirmed on direct `.edu.cn`; 403 WAF from runner) |
| 29 | Southeast University (东南大学) | `10286` | Yes | `southeast-university` | Existing (`mbbs-seu`) | ¥50,000 | `https://cis.seu.edu.cn/` |
| 30 | Yangzhou University (扬州大学) | `11117` | Yes | `yangzhou-university` | Existing (`mbbs-yzu`) | ¥30,000 (CN ¥22,000) | `https://coe.yzu.edu.cn/` |
| 31 | Nantong University (南通大学) | `10304` | Yes | `nantong-university` | Existing (`mbbs-ntu`) | ¥26,000 | `https://sie.ntu.edu.cn/` |
| 32 | Soochow University (苏州大学) | `10285` | Yes | `soochow-university` | Existing (`mbbs-suda`) | ¥31,000–¥32,500 | `https://oversea.suda.edu.cn/` |
| 33 | Ningbo University (宁波大学) | `11646` | Yes | `ningbo-university` | **Added Wave F** (`mbbs-nbu`) | ¥28,000–¥38,000* | `https://icnbu.nbu.edu.cn/` (*unconfirmed on direct `.edu.cn`; fetch failed from runner) |
| 34 | Fujian Medical University (福建医科大学) | `10392` | Yes | `fujian-medical-university` | **Added Wave F** (`mbbs-fjmu`) | ¥35,000 | `https://oec.fjmu.edu.cn/` (403 WAF from runner; verified via `fjmu.edu.cn` search) |
| 35 | Anhui Medical University (安徽医科大学) | `10366` | Yes | `anhui-medical-university` | **Added Wave F** (`mbbs-ahmu`) | ¥31,200* | `https://gjy.ahmu.edu.cn/2025/1126/c6038a193883/page.htm` (*unconfirmed on direct `.edu.cn`; 403 WAF from runner) |
| 36 | Xuzhou Medical University (徐州医科大学) | `10313` | Yes | `xuzhou-medical-university` | **Added Wave F** (`mbbs-xzhmu`) | ¥33,000 | `https://gjjy.xzhmu.edu.cn/info/1010/2412.htm` (HTTP 200) |
| 37 | China Three Gorges University (三峡大学) | `11075` | **No** | — | Absent (not invented) | — | Add to `universities.json` in a catalog wave |
| 38 | Zhengzhou University (郑州大学) | `10459` | Yes | `zhengzhou-university` | Existing (`mbbs-zzu`) | ¥35,000 | `https://international.zzu.edu.cn/` |
| 39 | Guangzhou Medical University (广州医科大学) | `10570` | Yes | `guangzhou-medical-university` | **Added Wave F** (`mbbs-gzhmu`) | ¥40,000 | `https://fao.gzhmu.edu.cn/lxgy/zsjz.htm` (HTTP 200) |
| 40 | Sun Yat-sen University (中山大学) | `10558` | Yes | `sun-yat-sen-university` | Existing (`mbbs-sysu`) | ¥48,000 | `https://iso.sysu.edu.cn/` |
| 41 | Shantou University (汕头大学) | `10560` | Yes | `shantou-university` | Existing (`mbbs-stu`) | ¥40,000–¥60,000* | `https://sie.stu.edu.cn/en/study.aspx?flowNo=2` (*unconfirmed on direct `.edu.cn`) |
| 42 | Kunming Medical University (昆明医科大学) | `10678` | Yes | `kunming-medical-university` | Existing (`mbbs-kmmu`) | ¥35,000 | `https://www.kmmu.edu.cn/` |
| 43 | North Sichuan Medical College (川北医学院) | `10634` | **No** | — | Absent (not invented) | — | Add to `universities.json` in a catalog wave |
| 44 | Southwest Medical University (西南医科大学) | `10632` | **No** | — | Absent (not invented) | — | Add to `universities.json` in a catalog wave |
| 45 | Xiamen University (厦门大学) | `10384` | Yes | `xiamen-university` | Existing (`mbbs-xmu`) | ¥38,000 | `https://mbbs.xmu.edu.cn/` |

## Additional Non-MOE-45 Entries Retained in `mbbs-2027-official.ts` (4 Rows)

| ID | University (EN / ZH) | MOE Code | Slug | Classification | Notes |
| --- | --- | --- | --- | --- | --- |
| `mbbs-sjtu` | Shanghai Jiao Tong University (上海交通大学) | `10248` | `shanghai-jiao-tong-university` | **Re-verify whitelist/track** | Absent from `教外厅函〔2021〕6号` 45-school roster; flagged for applicant verification |
| `mbbs-csu` | Central South University (中南大学) | `10533` | `central-south-university` | Non-whitelisted warning alert | Kept intact from Wave E; verify active teaching medium |
| `mbbs-glmu` | Guilin Medical University (桂林医科大学) | `10601` | `guilin-medical-university` | Non-whitelisted warning alert | Kept intact from Wave E; verify medium & licensing |
| `mbbs-hainmu` | Hainan Medical University (海南医科大学) | `11810` | `hainan-medical-university` | Non-whitelisted warning alert | Kept intact from Wave E; verify medium & licensing |

## Primary Regulatory Sources

- MOE `教外厅函〔2021〕6号` (2021–2022, 45 schools, 3,037 seats) — `moe.gov.cn`
- MOE `教外厅函〔2023〕10号` (2023–2024, 44 schools, 3,048 seats) — `moe.gov.cn` (note: individual 44-school annex is distributed internally to provincial education departments and universities; re-verify once a public 2026/2027 annex is published)
