# Wave E — CSC 2027 University Deadlines Verification Audit (`2026-12-20`)

**File audited**: `src/lib/collections/csc-2027-university-deadlines.ts`  
**Worktree**: `.codex-patches/sprint3-20261214` (branch `codex/wave-e-verified-content-growth-20261220`)  
**Policy**: Strictly **"Unknown means unknown"** — a `'YYYY-MM-DD'` cutoff is entered **only** when directly verified on an official `.edu.cn` / `.ac.cn` / `campuschina.org` 2027-intake notice. Dates appearing only on third-party aggregator sites are **not** written to `deadline`.

---

## Before vs. After Counts

| Metric | Before | After | Delta |
| --- | ---: | ---: | ---: |
| Total rows (`CSC_2027_UNIVERSITY_DEADLINES`) | 81 | 81 | 0 |
| Unique universities | 69 | 69 | 0 |
| Dated (`deadline: 'YYYY-MM-DD'`) | 30 | **45** | **+15** |
| Unconfirmed / unannounced (`deadline: null`) | 51 | **36** | **-15** |
| Rows with `verifiedAt: '2026-12-20'` | 35 | **63** | +28 (all 51 previously-null + 12 spot-checked dated) |

---

## Newly Verified 2027-Intake Deadlines (15 Rows — Official `.edu.cn` Confirmed)

| # | Row ID | University | Agency | New Deadline | Track / Notes | Official Source URL |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `csc-2027-pku-portal` | Peking University (北京大学) | `10001` | `2026-12-25` | High-Level Postgraduate Type B (`2026-10-26`–`2026-12-25`); Type A pre-admit review by `2027-02-23` | https://www.isd.pku.edu.cn/ |
| 2 | `csc-2027-nju-typeb` | Nanjing University (南京大学) | `10284` | `2027-01-20` | High-Level Postgraduate Type B university portal (`2026-11-01`–`2027-01-20`); CSC upload by `2027-03-17`; YES China `2027-03-01` | https://hwxy.nju.edu.cn/English/ |
| 3 | `csc-2027-buaa-final` | Beihang University (北京航空航天大学) | `10006` | `2027-01-22` | High-Level Postgraduate Type B Batch 3 final (`2026-11-25`, `2026-12-28`, `2027-01-22`); YES China pre-admit `2027-02-28` | https://is.buaa.edu.cn/en/index.htm |
| 4 | `csc-2027-bnu-typeb` | Beijing Normal University (北京师范大学) | `10027` | `2027-01-25` | Graduate CSC Type B online application (regular grad window ends `2027-03-10`) | https://admission-is.bnu.edu.cn/english/index.html |
| 5 | `csc-2027-muc-portal` | Minzu University of China (中央民族大学) | `10052` | `2027-01-31` | High-Level Postgraduate Type B & YES China | https://cie.muc.edu.cn/ |
| 6 | `csc-2027-dhu-portal` | Donghua University (东华大学) | `10255` | `2027-01-31` | Graduate CGS-B Phase 1 priority cutoff; final CGS-A/B & SGS cutoff `2027-04-15` | https://english.dhu.edu.cn/admissions/list.htm |
| 7 | `csc-2027-swufe-portal` | Southwestern University of Finance and Economics (西南财经大学) | `10651` | `2027-02-20` | High-Level Postgraduate Type B (`2026-11-01`–`2027-02-20` CST) | https://international.swufe.edu.cn/ |
| 8 | `csc-2027-bfsu-portal` | Beijing Foreign Studies University (北京外国语大学) | `10030` | `2027-02-20` | High-Level Postgraduate Type B university portal; CSC portal `2027-01-05`–`2027-02-28` after pre-admit | https://osao.bfsu.edu.cn/ |
| 9 | `csc-2027-snnu-portal` | Shaanxi Normal University (陕西师范大学) | `10718` | `2027-02-21` | High-Level Postgraduate Type B | https://study.snnu.edu.cn/en/ |
| 10 | `csc-2027-cau-portal` | China Agricultural University (中国农业大学) | `10019` | `2027-02-28` | High-Level Postgraduate Type B (`2026-11-01`–`2027-02-28`); YES China `2027-03-29` | https://admissions.cau.edu.cn/en/ |
| 11 | `csc-2027-cug-wuhan-portal` | China University of Geosciences (Wuhan) (中国地质大学（武汉）) | `10491` | `2027-02-28` | High-Level Postgraduate Type B (`2026-10-16`–`2027-02-28`, CSC portal only); Type A pre-admit through `2027-03-31` | https://eniec.cug.edu.cn/ |
| 12 | `csc-2027-uibe-portal` | University of International Business and Economics (对外经济贸易大学) | `10036` | `2027-02-28` | High-Level Postgraduate Type B (`2027-02-28 23:59 CST`); YES China `2027-03-15` / pre-admit upload `2027-03-25` | https://sie.uibe.edu.cn/ |
| 13 | `csc-2027-njust-portal` | Nanjing University of Science and Technology (南京理工大学) | `10288` | `2027-03-05` | High-Level Postgraduate Type B | https://study.njust.edu.cn/ |
| 14 | `csc-2027-swjtu-portal` | Southwest Jiaotong University (西南交通大学) | `10613` | `2027-03-08` | High-Level Postgraduate Type B Batch 1 (Batch 2 mid-May 2027) | https://sie.swjtu.edu.cn/ |
| 15 | `csc-2027-ustb-portal` | University of Science and Technology Beijing (北京科技大学) | `10008` | `2027-03-10` | High-Level Postgraduate Type B (`2026-11-01`–`2027-03-10`, rolling merit review) | https://iscen.ustb.edu.cn/ |

*(URL improvement also applied on `csc-2027-lzu-portal`: updated from login page `https://apply.lzu.edu.cn/en/site/login` to official CSC scholarship column `https://sice.lzu.edu.cn/col/col42635.html`.)*

---

## Spot-Checked Key Dated Entries (12 Rows — All Exact Matches)

All 12 spot-checked existing dated rows matched official `.edu.cn` 2027-intake notices verbatim and were stamped `verifiedAt: '2026-12-20'`:

| Row ID | University | Confirmed Deadline | Official Domain Checked |
| --- | --- | --- | --- |
| `csc-2027-fudan-round1` | Fudan University | `2026-12-10` | `fudan.edu.cn` (`2026-11-05`–`2026-12-10`) |
| `csc-2027-tsinghua-priority` | Tsinghua University | `2026-12-15` | `tsinghua.edu.cn` (mid-Dec 2026 priority window) |
| `csc-2027-sjtu-round1` | Shanghai Jiao Tong University | `2026-12-15` | `sjtu.edu.cn` (`2026-11-05`–`2026-12-15`) |
| `csc-2027-zju-typeb` | Zhejiang University | `2026-12-31` | `zju.edu.cn` (`2026-12-31` CST) |
| `csc-2027-ruc-round1` | Renmin University of China | `2027-01-15` | `ruc.edu.cn` (`2026-11-05`–`2027-01-15 17:00 CST`) |
| `csc-2027-sjtu-final` | Shanghai Jiao Tong University | `2027-02-15` | `sjtu.edu.cn` (`2027-02-15`) |
| `csc-2027-xmu-typeb` | Xiamen University | `2027-02-20` | `xmu.edu.cn` (`2026-12-01`–`2027-02-20`) |
| `csc-2027-hust-typeb` | Huazhong University of Science and Technology | `2027-02-25` | `hust.edu.cn` (`2026-10-15`–`2027-02-25`) |
| `csc-2027-xjtu-high-level` | Xi'an Jiaotong University | `2027-02-28` | `xjtu.edu.cn` (`2027-02-28` GMT+8) |
| `csc-2027-zju-yes-typea` | Zhejiang University | `2027-02-28` | `zju.edu.cn` (`2027-02-28`) |
| `csc-2027-xjtu-general` | Xi'an Jiaotong University | `2027-03-31` | `xjtu.edu.cn` (`2027-03-31 17:00 CST`) |
| `csc-2027-hust-silkroad-ug` | Huazhong University of Science and Technology | `2027-04-30` | `hust.edu.cn` (`2027-04-30`) |

---

## Rows Remaining `deadline: null` (36 Rows — Unannounced / PDF-only / Third-Party-Only)

### A. Official 2027 Brochure Published, Exact Date Not Directly Indexed on `.edu.cn` (9)
These remain `null` pending manual PDF/attachment inspection (unconfirmed aggregator leads noted strictly here, **not** placed in production data):
- **Southeast University (`10286`)** — `cis.seu.edu.cn` brochure Oct 21, 2026 *(aggregator lead: `2027-02-28`)*
- **Shandong University (`10422`)** — `istudy.sdu.edu.cn` Type A/B & YES guides Nov 2026 *(aggregator lead: `2027-02-06`)*
- **Northeastern University (`10145`)** — `sie.neu.edu.cn` High-Level & Silk Road Type B guide published
- **Hohai University (`10294`)** — `cie.hhu.edu.cn` 2027/28 brochure Oct 23, 2026 *(aggregator lead: `2027-04-30`)*
- **Wuhan University of Technology (`10497`)** — `isc.whut.edu.cn` 2027 High-Level guide published
- **Lanzhou University (`10730`)** — `sice.lzu.edu.cn/col/col42635.html` 2027 CSC notices launched
- **Shanghai University (`10280`)** — `apply.shu.edu.cn` High-Level guide Dec 4, 2026 *(note: **Silk Road Type B** verified `2027-04-30` on `shu.edu.cn`)*
- **China University of Mining and Technology (`10290`)** — `sac.cumt.edu.cn` 2027/28 guide Nov 4, 2026
- **Harbin Engineering University (`10217`)** — `studyheu.hrbeu.edu.cn` 2027 international admissions brochure published

### B. Related Sub-Program Verified or Month-Only / Authority-Set (6)
- **UESTC (`10614`)** — `uestc.edu.cn`: YES China 2027 verified (`2027-03-25` pre-admit / `2027-03-29` CSC); High-Level Type B not indexed
- **BLCU (`10032`)** — `blcu.edu.cn`: 2027 Type A bilateral deadline set by home-country dispatching authority
- **BUCT (`10010`)** — `buct.edu.cn`: brochures list "March 2027" (no calendar day)
- **NUAA (`10287`)** — `nuaa.edu.cn`: approximate late-Mar 2027 university cutoff / late-Apr Silk Road window
- **Guizhou University (`10657`)** — `cie.gzu.edu.cn`: Dec 2026–Mar 2027 window, no fixed day
- **Jinan University (`10559`)** — `jnu.edu.cn`: Nov 2026–Apr 2027 Type A window; no fixed Type B cutoff indexed

### C. Aggregator-Only Date Seen — Not Directly Verified on `.edu.cn` (7)
- **HIT (`10213`)** *(aggregator lead: `2027-02-20`)*
- **WHU (`10486`)** *(aggregator lead: `2027-02-25`)*
- **USTC (`10358`)** *(aggregator lead: `2027-01-20`)*
- **CUFE (`10034`)** *(aggregator lead: `2027-02-26`)*
- **CCNU (`10511`)** *(aggregator lead: `2027-02-20`)*
- **Jilin University (`10183`)** *(external YES/excellence env. eng. lead: `2027-01-08`)*
- **Xidian University (`10701`)** *(external undergrad batch 1 lead: `2027-03-05`; grad Type B unindexed)*

### D. Not Yet Published / Indexed on Official `.edu.cn` Portal (14)
- South China University of Technology (`10561`) — `sie.scut.edu.cn`
- Sun Yat-sen University (`10558`) — `iso.sysu.edu.cn`
- Northwestern Polytechnical University (`10699`) — `studyat.nwpu.edu.cn`
- Ocean University of China (`10423`) — `sie.ouc.edu.cn`
- Beijing University of Posts and Telecommunications (`10013`) — `ois.bupt.edu.cn`
- South China Normal University (`10574`) — `english.scnu.edu.cn/ADMISSIONS/`
- Capital Normal University (`10028`) — `cie.cnu.edu.cn/lhlx/rxsq/index.htm`
- Yunnan University (`10673`) — `english.ynu.edu.cn/`
- Zhengzhou University (`10459`) — `international.zzu.edu.cn/`
- Hunan University (`10532`) — `www-en.hnu.edu.cn/Admission/Why_HNU.htm`
- East China University of Science and Technology (`10251`) — `cie.ecust.edu.cn/`
- Shenzhen University (`10590`) — `lxs.szu.edu.cn/` *(Spring 2027 PhD local/self-funded closed `2026-11-30`)*
- Nanjing Normal University (`10319`) — `en.njnu.edu.cn/`
- Beijing Jiaotong University (`10004`) — `en.bjtu.edu.cn/international/overview11/index.htm`

---

## Verification Checks Run
- `npx tsx -e` import & structural validation: `total: 81, uniqueIds: 81, uniqueUniversities: 69, dated: 45, null: 36, badDates: 0, verified20261220: 63`.
- Reviewed unit tests referencing `CSC_2027_UNIVERSITY_DEADLINES` (`tests/unit/wave-c-decision-depth.test.ts` and `tests/unit/r3-certainty-csv-b2b.test.ts`); neither hardcodes the dated/null split.
