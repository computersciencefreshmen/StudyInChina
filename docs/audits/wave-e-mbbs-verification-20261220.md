# Wave E MBBS Official Verification Audit (2026-12-20)

- **Scope**: All 35 entries in `src/lib/collections/mbbs-2027-official.ts` (`MBBS_2027_OFFICIAL_RECORDS`)
- **Date**: 2026-12-20
- **Sources checked**: Official university `.edu.cn` international admissions/fee pages, China Scholarship Council (CSC) agency codes, and China Ministry of Education (MOE) annual English-medium MBBS notices (`教外厅函〔2021〕6号`: 45 schools; `教外厅函〔2023〕10号`: 44 schools; recent summaries cite 43–45).
- **Schema note**: Preserved exact `OfficialMbbsProgramEntry` TypeScript shape and 35-row count (verified against `tests/unit/wave-c-decision-depth.test.ts`). CSC agency codes are recorded in this audit table below for reference.

## Summary Counts

| Metric | Count |
| --- | ---: |
| Total records audited | **35** |
| Verified unchanged (`verifiedAt` updated `2026-12-12` → `2026-12-20`) | **1** (`mbbs-njmu`) |
| Corrected / enriched (substantive field updates) | **34** |
| — Pre-existing entries tightened/corrected (`2026-12-12` batch) | **14** |
| — Placeholder fee/HSK/English rows replaced (`2026-12-20` batch, whitelisted) | **17** |
| — MOE whitelist status alerts added (`csu`, `glmu`, `hainmu`) | **3** |
| Official source URLs upgraded | **2** (`mbbs-xmu`, `mbbs-cmu`) |
| MOE English-medium MBBS whitelisted (confirmed) | **32** |
| **NOT** on 2021–2024 MOE English-medium MBBS whitelist | **3** |

## Critical Regulatory & Data Findings

1. **Three non-whitelist / unconfirmed schools flagged (kept for `>= 35` contract & applicant protection)**:
   - **`mbbs-csu` — Central South University (中南大学, CSC `10533`)**: Historically authorized (~2010–2012), but **absent** from `教外厅函〔2021〕6号` (45 schools), `教外厅函〔2023〕10号` (44 schools), and current 43-school MOE English MBBS lists. Flagged to verify active teaching medium before applying.
   - **`mbbs-glmu` — Guilin Medical University (桂林医科大学, formerly 桂林医学院, CSC `10601`)**: **Not** on the MOE English-medium undergraduate MBBS whitelist. Per MOE policy, non-listed universities may not enroll international undergraduates in English-medium MBBS or issue English "MBBS" diplomas (Chinese-medium/bilingual tracks only).
   - **`mbbs-hainmu` — Hainan Medical University (海南医科大学, formerly 海南医学院, CSC `11810`)**: **Not** on the MOE English-medium undergraduate MBBS whitelist. Verify teaching medium and home-country medical council (NMC/PMDC/etc.) licensing eligibility.
2. **Major tuition corrections**:
   - **Southeast University (`mbbs-seu`)**: Updated `¥32,000` → **`¥50,000 / year`** per official College of International Students fee schedule (`cis.seu.edu.cn`).
   - **Xi'an Jiaotong University (`mbbs-xjtu`)**: Updated `¥40,000` → **`¥60,000 / year`** per recent `sie.xjtu.edu.cn` guides (older brochures cite `¥40,000`).
   - **Southern Medical University (`mbbs-smu`)**: Updated `~¥45,000` → **`¥50,000 / year`** for English-medium MBBS (`¥36,000` Chinese-medium) per `istudy.smu.edu.cn`.
3. **HSK entry-requirement clarification**:
   - **Tongji University (`mbbs-tongji`)**: Removed incorrect claim that HSK Level 4 is prioritized on entry; clarified HSK is **not required at admission** for English-taught MBBS and added **CSCA Math & Chemistry (EN)** requirement.
   - Across MOE-whitelisted English-medium MBBS programs, **no HSK certificate is required at entry**; medical Chinese coursework / HSK 3–4 milestones apply before clinical rotations or graduation.
4. **Confirmed MOE whitelist check on SYSU**:
   - **Sun Yat-sen University (`mbbs-sysu`)** is confirmed on **both** `教外厅函〔2021〕6号` and `教外厅函〔2023〕10号` (some unofficial third-party 43-school lists omit it erroneously).

## Full 35-University Verification & Corrections Table

| # | ID | University (ZH) | CSC Code | MOE Status | Status | Key Changes / Verified Values | Official URL |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | `mbbs-zju` | Zhejiang University (浙江大学) | `10335` | Listed | Corrected | ¥42,800/yr (verify Yiwu/campus fee); IELTS 6.0+ (some 6.5); no entry HSK | `https://iczu.zju.edu.cn/admissionsen/` |
| 2 | `mbbs-tongji` | Tongji University (同济大学) | `10247` | Listed | Corrected | ¥45,000/yr; removed entry HSK priority; added CSCA Math & Chem (EN); IELTS 6.5+ / TOEFL 85+ | `https://study.tongji.edu.cn/` |
| 3 | `mbbs-xjtu` | Xi'an Jiaotong University (西安交通大学) | `10698` | Listed | Corrected | **Tuition ¥40,000 → ¥60,000/yr** (older ¥40,000); IELTS 6.0+ / TOEFL 80+ / Duolingo 110+ | `https://sie.xjtu.edu.cn/` |
| 4 | `mbbs-xmu` | Xiamen University (厦门大学) | `10384` | Listed | Corrected | ¥38,000/yr; no entry HSK; IELTS 6.0+ / TOEFL 80+ / Duolingo 100+; **URL upgraded** | `https://mbbs.xmu.edu.cn/` |
| 5 | `mbbs-sdu` | Shandong University (山东大学) | `10422` | Listed | Corrected | ¥45,000/yr (CN internship yr ¥41,000); IELTS 6.0+ / TOEFL 80+; HSK 4 before rotation | `https://www.istudy.sdu.edu.cn/` |
| 6 | `mbbs-njmu` | Nanjing Medical University (南京医科大学) | `10312` | Listed | **Verified** | ¥34,000/yr, HSK 4 before rotation/grad, English/MOI unchanged (`verifiedAt` bumped) | `https://xxgk.njmu.edu.cn/2026/0115/c20186a296924/page.htm` |
| 7 | `mbbs-dmu` | Dalian Medical University (大连医科大学) | `10161` | Listed | Corrected | Tuition ¥42,000–¥45,000/yr; clarified no entry HSK; IELTS/TOEFL + sciences | `https://iec.dmu.edu.cn/rxsq_l/Undergraduate_Programs.htm` |
| 8 | `mbbs-cmu` | China Medical University (中国医科大学) | `10159` | Listed | Corrected | ¥40,000/yr; HSK 4 before internship; IELTS 6.0+ (>5.0) / TOEFL 85+; **URL upgraded** | `https://www.cmu.edu.cn/intleduschool/` |
| 9 | `mbbs-ujs` | Jiangsu University (江苏大学) | `10299` | Listed | Corrected | ¥34,000/yr confirmed; clarified no entry HSK + compulsory Chinese courses | `https://oec.ujs.edu.cn/` |
| 10 | `mbbs-seu` | Southeast University (东南大学) | `10286` | Listed | Corrected | **Tuition ¥32,000 → ¥50,000/yr** (CIS fee std); HSK 4 at graduation; IELTS 6.0+ / TOEFL 80+ / DET 100+ | `https://cis.seu.edu.cn/` |
| 11 | `mbbs-wmu` | Wenzhou Medical University (温州医科大学) | `10343` | Listed | Corrected | Tuition tightened to ¥33,000/yr; IELTS 6.0 (≥5.0) / TOEFL 70 (≥15) / DET 105+ | `https://sis.wmu.edu.cn/en/` |
| 12 | `mbbs-hrbmu` | Harbin Medical University (哈尔滨医科大学) | `10226` | Listed | Corrected | ¥30,000/yr; IELTS 6.0+ / TOEFL 70+; no entry HSK, HSK 4 before graduation | `https://cie.hrbmu.edu.cn/info/1081/1901.htm` |
| 13 | `mbbs-whu` | Wuhan University (武汉大学) | `10486` | Listed | Corrected | ¥32,000–¥40,000/yr (verify 2027); IELTS 6.0+ / TOEFL 80+; HSK 4 before placement | `https://admission.whu.edu.cn/info/1121/5802.htm` |
| 14 | `mbbs-jlu` | Jilin University (吉林大学) | `10183` | Listed | Corrected | ¥36,000/yr; IELTS 6.0+ (≥5.0) / TOEFL 70+ (≥15); no entry HSK, HSK 4 milestone | `https://cie.jlu.edu.cn/lxsq1/xlxm.htm` |
| 15 | `mbbs-smu` | Southern Medical University (南方医科大学) | `12121` | Listed | Corrected | **Tuition ~¥45,000 → ¥50,000/yr** (CN track ¥36,000); IELTS 6.0–6.5 / TOEFL 90+ | `https://istudy.smu.edu.cn/pc_en/` |
| 16 | `mbbs-fdu` | Fudan University (复旦大学) | `10246` | Listed | Corrected | Replaced placeholder → ¥75,000/yr; IELTS 6.5+ / TOEFL 90+ / DET 110+ / PTE 61+ | `https://iso.fudan.edu.cn/` |
| 17 | `mbbs-sjtu` | Shanghai Jiao Tong University (上海交通大学) | `10248` | Listed | Corrected | Replaced placeholder → ¥75,000/yr; IELTS 6.0+ / check CSCA; baseline HSK 4 grad | `https://isc.sjtu.edu.cn/` |
| 18 | `mbbs-sysu` | Sun Yat-sen University (中山大学) | `10558` | Listed* | Corrected | Replaced placeholder → ¥48,000/yr (`iso.sysu.edu.cn`); IELTS 6.0+ (*verified on 2021 & 2023 MOE lists) | `https://iso.sysu.edu.cn/` |
| 19 | `mbbs-hust` | Huazhong Univ. of Science & Tech. (华中科技大学) | `10487` | Listed | Corrected | Replaced placeholder → ¥40,000/yr; IELTS 5.5+ / TOEFL 80+ / DET 110+; HSK 3 grad | `https://iso.hust.edu.cn/` |
| 20 | `mbbs-scu` | Sichuan University (四川大学) | `10610` | Listed | Corrected | Replaced placeholder → ¥45,000/yr (`scu.edu.cn`); HSK 3 grad; verify 2027 EN cutoff | `https://global.scu.edu.cn/` |
| 21 | `mbbs-tmu` | Tianjin Medical University (天津医科大学) | `10062` | Listed | Corrected | Replaced placeholder → ¥48,000/yr (older ¥35k–¥40k); IELTS 6.0+; medical Chinese | `https://www.tmu.edu.cn/` |
| 22 | `mbbs-csu` | Central South University (中南大学) | `10533` | **Not Listed** | Corrected | **MOE alert added**; ¥36,000/yr EN std (CN ¥27,000); verify teaching medium | `https://intl.csu.edu.cn/index.htm` |
| 23 | `mbbs-zzu` | Zhengzhou University (郑州大学) | `10459` | Listed | Corrected | Replaced placeholder → ¥35,000/yr; IELTS 6.0–6.5; no entry HSK | `https://international.zzu.edu.cn/` |
| 24 | `mbbs-cqmu` | Chongqing Medical University (重庆医科大学) | `10631` | Listed | Corrected | Replaced placeholder → ¥30,000–¥35,000/yr; HSK 4 milestone; verify 2027 EN cutoff | `https://www.cqmu.edu.cn/` |
| 25 | `mbbs-gxmu` | Guangxi Medical University (广西医科大学) | `10598` | Listed | Corrected | Replaced placeholder → ¥35,000/yr; HSK 4 before rotation; verify 2027 EN cutoff | `https://www.gxmu.edu.cn/` |
| 26 | `mbbs-kmmu` | Kunming Medical University (昆明医科大学) | `10678` | Listed | Corrected | Replaced placeholder → ¥35,000/yr; IELTS 6.0 (≥5.0) / TOEFL 70 (≥15) | `https://www.kmmu.edu.cn/` |
| 27 | `mbbs-nxmu` | Ningxia Medical University (宁夏医科大学) | `10752` | Listed | Corrected | Replaced placeholder → ¥29,800/yr (packages ¥33.8k–¥34k); IELTS 6.0+ / TOEFL 68+ | `https://www.nxmu.edu.cn/gjjy/info/1034/1325.htm` |
| 28 | `mbbs-qdu` | Qingdao University (青岛大学) | `11065` | Listed | Corrected | Replaced placeholder → ¥30,000/yr (`qdu.edu.cn`); EN test or school records | `https://istudy.qdu.edu.cn/` |
| 29 | `mbbs-stu` | Shantou University (汕头大学) | `10560` | Listed | Corrected | Replaced placeholder → ¥40,000–¥60,000/yr (**unconfirmed on direct `.edu.cn`**); HSK 4 | `https://sie.stu.edu.cn/en/study.aspx?flowNo=2` |
| 30 | `mbbs-ntu` | Nantong University (南通大学) | `10304` | Listed | Corrected | Replaced placeholder → ¥26,000/yr; no entry HSK; verify 2027 EN cutoff | `https://sie.ntu.edu.cn/` |
| 31 | `mbbs-yzu` | Yangzhou University (扬州大学) | `11117` | Listed | Corrected | Replaced placeholder → ¥30,000/yr (`yzu.edu.cn`; CN ¥22,000); no entry HSK | `https://coe.yzu.edu.cn/` |
| 32 | `mbbs-glmu` | Guilin Medical University (桂林医科大学) | `10601` | **Not Listed** | Corrected | **MOE alert added**; ¥12,000 Yr 1 / ¥20,000 Yrs 2–6; HSK 4+ CN / IELTS 5.5+ bilingual | `https://www.glmu.edu.cn/gjjyjlzx/info/1044/2405.htm` |
| 33 | `mbbs-hainmu` | Hainan Medical University (海南医科大学) | `11810` | **Not Listed** | Corrected | **MOE alert added**; ¥20,000–¥20,500/yr; verify HSK & licensing status | `https://www.muhn.edu.cn/gjxy/zsgl/zsjz.htm` |
| 34 | `mbbs-jnu` | Jinan University (暨南大学) | `10559` | Listed | Corrected | Replaced placeholder → ¥34,000–¥40,000/yr (`jnu.edu.cn`); IELTS 5.5 (≥5.0) / TOEFL 80+ | `https://admission.jnu.edu.cn/` |
| 35 | `mbbs-suda` | Soochow University (苏州大学) | `10285` | Listed | Corrected | Replaced placeholder → ¥31,000–¥32,500/yr (`suda.edu.cn`); IELTS 6.0+ / TOEFL 80+; HSK 4 grad | `https://oversea.suda.edu.cn/` |

## Schools Requiring Follow-Up Before Final 2027 Cycle Lock

1. **MOE 2026/2027 & 2027/2028 annual notice attachment**: Download the latest `教外厅函` attachment from `moe.gov.cn` once published to verify exact seat quotas and confirm whether any of the 3 non-listed schools (`mbbs-csu`, `mbbs-glmu`, `mbbs-hainmu`) changed status.
2. **Shantou University (`mbbs-stu`)**: Direct `.edu.cn` tuition fee page was not indexed; `¥40,000–¥60,000 / year` is explicitly flagged as unconfirmed until SUMC's 2027 fee sheet is checked.
3. **Multi-campus / historical tuition deltas**: Re-verify 2027 brochures for `mbbs-zju` (Hangzhou vs Yiwu International School of Medicine), `mbbs-xjtu` (`¥40,000` vs `¥60,000`), `mbbs-tmu` (`¥35k–¥40k` vs `¥48k`), `mbbs-whu` (`¥32k–¥40k`), `mbbs-dmu` (`¥42k–¥45k`), and `mbbs-nxmu` (`¥29.8k` vs `¥33.8k–¥34k` bundled).
4. **CSCA rollout check**: Verify which additional MBBS universities beyond Tongji (`mbbs-tongji`) and SJTU (`mbbs-sjtu`) mandate CSCA exams for 2027 self-funded English-medium MBBS applicants.
5. **Link note**: `https://www.mbbs.sdu.edu.cn/` was indexed under HTTP; kept HTTPS `https://www.istudy.sdu.edu.cn/` as the primary link until TLS on `mbbs.sdu.edu.cn` is confirmed.
