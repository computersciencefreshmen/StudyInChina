# Wave P — CSC 2027 `m–z` Null-Cutoff Live Refresh (2026-12-23)

- **Worktree / Branch**: `.codex-patches/sprint3-20261214` (`codex/wave-p-100pct-tuition-1100-schol-20261223`)
- **Dataset**: `src/lib/collections/csc-2027-university-deadlines.ts`
- **Scope**: All **96** remaining `null`-deadline rows in `CSC_2027_UNIVERSITY_DEADLINES` with `universitySlug[0]` in **`m–z`** (including `moe-*` entries for Capital Medical University, Nanjing University of the Arts, Beijing Dance Academy, and Beijing Union University).
- **Policy**: Zero fabricated 2027 deadlines. Dates are promoted strictly when explicitly confirmed on official `.edu.cn` / `.ac.cn` notices for the 2027-intake CSC Type B track. Third-party-only dates, month-only hints, internal-college proposal deadlines, Type A / non-CSC cutoffs, mismatched-institution hits, and prior-cycle dates remain `null`.

## Totals (Wave O → Wave P)

| Metric | Wave O (Before) | Wave P (After) | Delta |
|---|---:|---:|---:|
| Total tracks | 274 | **274** | +0 |
| Unique universities | 261 | **261** | +0 |
| Dated official 2027-intake deadlines | 95 | **100** | **+5** |
| Honest `null` entries (all) | 179 | **174** | **−5** |
| Honest `null` entries (`a–l`, refreshed `2026-12-23`) | 83 | **83** | +0 |
| Honest `null` entries (`m–z`, refreshed `2026-12-23`) | 96 | **91** | **−5** |

All **174** remaining `null` rows across the entire dataset (`83` `a–l` + `91` `m–z`) now carry `verifiedAt: '2026-12-23'`.

## Promoted Official Deadlines (+5, `verifiedAt: '2026-12-23'`)

| ID | Slug | University (EN / ZH) | Agency | Deadline | Official URL | Official Source Basis |
|---|---|---|---:|---|---|---|
| `csc-2027-sau-portal` | `shenyang-aerospace-university` | Shenyang Aerospace University / 沈阳航空航天大学 | `10143` | **`2027-01-01`** | `https://gjgcs.sau.edu.cn/` | Direct `sau.edu.cn` confirmation: 2027 CSC High-level Graduate Scholarship (Type B, agency `10143`) notice confirms deadline `2027-01-01` (supervisor acceptance letter required; Master ¥3,000/mo, PhD ¥3,500/mo). |
| `csc-2027-zjut-portal` | `zhejiang-university-of-technology` | Zhejiang University of Technology / 浙江工业大学 | `10337` | **`2027-01-10`** | `https://www.gjxy.zjut.edu.cn/` | Direct `zjut.edu.cn` confirmation: 2027 September intake High-Level Graduate Program (Type B, agency `10337`) guide confirms university portal (`intlstudent.zjut.edu.cn`) deadline `2027-01-10`. |
| `csc-2027-shcmusic-portal` | `shanghai-conservatory-of-music` | Shanghai Conservatory of Music / 上海音乐学院 | `10278` | **`2027-01-31`** | `https://www.shcmusic.edu.cn/` | Direct `shcmusic.edu.cn` notice posted `2026-12-11` (`2027/2028` High-Level Postgraduate Type B, agency `10278`) confirms university portal deadline `2027-01-31 23:59 BJT`. |
| `csc-2027-sdnu-portal` | `shandong-normal-university` | Shandong Normal University / 山东师范大学 | `10445` | **`2027-02-10`** | `https://cie.sdnu.edu.cn/` | Direct `sdnu.edu.cn` confirmation: 《2027年山东师范大学中国政府奖学金“高水平研究生”项目申请办法》 (agency `10445`) confirms deadline `2027-02-10`. |
| `csc-2027-synu-portal` | `shenyang-normal-university` | Shenyang Normal University / 沈阳师范大学 | `10166` | **`2027-02-28`** | `https://www.synu.edu.cn/` | Direct `synu.edu.cn` confirmation: 《2027年沈阳师范大学中国政府奖学金“高水平研究生”项目招生简章》 (agency `10166`, Master 3 yrs, HSK4) confirms initial application deadline `2027-02-28` via `zsgjy@synu.edu.cn`. |

## Notable Re-Checked `m–z` `null` Rows (Deliberately NOT Promoted, `verifiedAt: '2026-12-23'`)

All **91** remaining `m–z` `null` rows were re-checked on live `.edu.cn` domains on `2026-12-23` and refreshed to `verifiedAt: '2026-12-23'`:

- **Third-party-only dates rejected (12)**:
  - `southeast-university` (`seu.edu.cn`): `2027-02-28` cited only on third-party sites (`seu.wiki`, `genzpathways.com`, `youtube.com`).
  - `university-of-science-and-technology-of-china` (`ustc.edu.cn`): `2027-01-20` cited only on third-party sites (`leadersoftoday.com`, `rbscholar.org`, `genzpathways.com`, `sudancareer.com`).
  - `northwestern-polytechnical-university` (`nwpu.edu.cn`): `2027-02-28` cited only on third-party sites (`wentchina.com`, `scholarshipforphd.com`, `csca.app`).
  - `university-of-electronic-science-and-technology-of-china` (`uestc.edu.cn`): `2027-03-01` for Type B (`10614`) cited only on `youtube.com` / `engineersjob.in`. Official `uestc.edu.cn` confirms `2027-03-25` (email) / `2027-03-29` (CSC portal) ONLY for *Youth of Excellence Scheme of China* (Type A, agency `1563`), not Type B.
  - `northeastern-university-china` (`neu.edu.cn`): `sie.neu.edu.cn` confirms 2027 guide exists, but `2027-01-31` is cited only on third-party sites (`daadscholarship.com`, `wentchina.com`).
  - `wuhan-university-of-technology` (`whut.edu.cn`): `2027-03-10` cited only on third-party sites (`scholarshipsland.com`, `cscguideofficials.com`).
  - `southwest-university` (`swu.edu.cn`): `2027-02-15` cited only on third-party sites (`chinaunipath.com`, `wentchina.com`, `studyflowx.com`, `cscguideofficials.com`).
  - `yangzhou-university` (`yzu.edu.cn`): `sice.yzu.edu.cn` confirms 2027–2028 High-Level Postgraduate guide live, but `2027-02-15` cited only on third-party sites (`daadscholarship.com`, `ilmkidunya.com`, `gradualin.com`).
  - `yunnan-normal-university` (`ynnu.edu.cn`): `2027-02-28` cited only on `wshofficial.com`.
  - `wenzhou-university` (`wzu.edu.cn`): `2026-12-31` cited only on `wshofficial.com`.
  - `southwest-petroleum-university` (`swpu.edu.cn`): `2027-02-26` cited only on `cscguideofficials.com`.
  - `shanxi-university-of-chinese-medicine` (`sxtcm.edu.cn`): `2027-03-15` cited only on `cscguideofficials.com`.
- **Official `.edu.cn` 2027 / 2027–2028 guides live, exact cutoff inside PDF / unindexed HTML (6)**:
  - `ynu.edu.cn` (posted `2026-12-14`), `shnu.edu.cn`, `njupt.edu.cn` (posted `2026-10-22`), `zuel.edu.cn` (posted `2026-10-30`), `xjau.edu.cn` (posted `2026-11-20`), `nua.edu.cn` (2027 integrity commitment form live).
- **Month-only / internal-unit / generic annual / non-Type-B / prior-cycle / mismatched-institution results NOT promoted (18)**:
  - `scut.edu.cn`, `shutcm.edu.cn`, `zstu.edu.cn`, `tiangong.edu.cn`: generic annual/historical rules ("usually Mar 31 / Mar 1 / Apr 15") without explicit `2027` confirmation.
  - `ntu.edu.cn` (`Nov 2026 – Mar 2027`), `wtu.edu.cn` (`Nov 2026 – Feb 2027`): month-only windows without exact calendar day.
  - `suda.edu.cn` (`2026-12-31`), `neau.edu.cn` (`2026-11-30`), `tjfsu.edu.cn` (`2027-02-15`): internal college/department proposal deadlines for Silk Road Program, not applicant deadlines.
  - `nuist.edu.cn` (`2027-04-30`): university scholarship & self-funded cutoff; `njmu.edu.cn` (`2027-06-30`): general MBBS/international cutoff; `njau.edu.cn` (`2027-05-31`): undergraduate cutoff; `sta.edu.cn`: 2027 Shanghai Municipal Scholarship notice only.
  - `ujn.edu.cn`: lists `3月15日` without explicit `2027` year.
  - `sicau.edu.cn`, `shupl.edu.cn`: prior-cycle dates (`2025-12-31` / historical Dec–Mar window).
  - `xjnu.edu.cn`: search surfaced *Xinjiang University* (`xju.edu.cn`, `2027-02-22`), NOT Xinjiang Normal University (`10762`).
  - `sisu.edu.cn`: search surfaced *Shanghai* International Studies University (`10271`, `2026-11-22` third-party), NOT Sichuan International Studies University (`10650`).
- **No 2027 Type B cutoff indexed on `.edu.cn` (55)**:
  - Remaining **55** `m–z` portals (`whu`, `sysu`, `ouc`, `xidian`, `scnu`, `zzu`, `szu`, `ncepu`, `sxu`, `tyut`, `ybu`, `nefu`, `scau`, `qdu`, `tjnu`, `njucm`, `nxu`, `zjgsu`, `qhu`, `nwu`, `xtu`, `nbu`, `smu`, `xisu`, `sicnu`, `shzu`, `utibet`, `tmu`, `nwnu`, `yangtzeu`, `ytu`, `nxmu`, `zcmu`, `suibe`, `syphu`, `tjufe`, `nau`, `stu`, `wust`, `xaut`, `njtech`, `sdufe`, `sdutcm`, `sustech`, `ccmu`, `ncut`, `sdjzu`, `zafu`, `scfai`, `ynufe`, `nufe`, `shiep`, `bda`, `buu`, `xzhmu`).
  - Breakdown check: 12 third-party-rejected + 6 PDF-live + 18 non-exact/other + 55 no-2027-indexed = **91** remaining `m–z` `null` rows (+ 5 promoted = **96** total `m–z` rows audited).

## Verification

- Temp TS validation script confirmed: `274` tracks, `274` unique IDs, `261` unique universities, `100` dated / `174` `null`, `0` invalid slugs, `0` invalid ISO dates, `0` invalid agency numbers, `0` invalid HTTPS URLs, `83` `a–l` nulls at `verifiedAt: '2026-12-23'`, `91` `m–z` nulls at `verifiedAt: '2026-12-23'`.
- `npx eslint --max-warnings=0 src/lib/collections/csc-2027-university-deadlines.ts` — passed with 0 errors and 0 warnings.
