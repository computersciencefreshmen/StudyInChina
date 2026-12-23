# Wave O — CSC 2027 `a–l` Null-Cutoff Live Refresh (2026-12-23)

- **Worktree / Branch**: `.codex-patches/sprint3-20261214` (`codex/wave-o-live-enrichment-20261223`)
- **Dataset**: `src/lib/collections/csc-2027-university-deadlines.ts`
- **Scope**: All **87** `null`-deadline rows in `CSC_2027_UNIVERSITY_DEADLINES` with `universitySlug[0]` in **`a–l`** (`m–z` 96 `null` rows untouched for subsequent wave).
- **Policy**: Zero fabricated 2027 deadlines. Dates are promoted strictly when explicitly confirmed on official `.edu.cn` / `.ac.cn` notices. Third-party-only dates, month-only hints, general non-CSC admission cutoffs, and prior-cycle (`2026-02-28`) dates remain `null`.

## Totals (Wave N → Wave O)

| Metric | Wave N (Before) | Wave O (After) | Delta |
|---|---:|---:|---:|
| Total tracks | 274 | **274** | +0 |
| Unique universities | 261 | **261** | +0 |
| Dated official 2027-intake deadlines | 91 | **95** | **+4** |
| Honest `null` entries (all) | 183 | **179** | **−4** |
| Honest `null` entries (`a–l`, refreshed `2026-12-23`) | 87 | **83** | −4 |
| Honest `null` entries (`m–z`, untouched `2026-12-22`) | 96 | **96** | +0 |

## Promoted Official Deadlines (+4, `verifiedAt: '2026-12-23'`)

| ID | Slug | University (EN / ZH) | Agency | Deadline | Official URL | Official Source Basis |
|---|---|---|---:|---|---|---|
| `csc-2027-caa-portal` | `china-academy-of-art` | China Academy of Art / 中国美术学院 | `10355` | **`2026-12-31`** | `https://admission.caa.edu.cn/` | Direct `caa.edu.cn` confirmation: High-Level Postgraduate (Type B) application deadline `2026-12-31` via CAA portal (`caa.at0086.cn`) for 2027 intake. |
| `csc-2027-hainnu-portal` | `hainan-normal-university` | Hainan Normal University / 海南师范大学 | `11658` | **`2027-01-12`** | `https://gjwh.hainnu.edu.cn/` | Direct `hainnu.edu.cn` confirmation: 《2027-2028学年海南师范大学中国政府奖学金“高水平研究生”项目招生公告》 states deadline `2027-01-12`. |
| `csc-2027-fjmu-portal` | `fujian-medical-university` | Fujian Medical University / 福建医科大学 | `10392` | **`2027-01-31`** | `https://oec.fjmu.edu.cn/` | Direct `fjmu.edu.cn` confirmation: 《福建医科大学2027年中国政府奖学金“高水平研究生”项目（B类）招生简章》 confirms window `2026-11-30` – `2027-01-31` (10 seats, Master/PhD). |
| `csc-2027-btbu-portal` | `beijing-technology-and-business-university` | Beijing Technology and Business University / 北京工商大学 | `10011` | **`2027-02-28`** | `https://admission.btbu.edu.cn/` | Direct `btbu.edu.cn` confirmation: 2027 High-Level Postgraduate CSC deadline `2027-02-28` via `btbu.17gz.org` (general 2027 intake closes `2027-06-01`). |

> Note: `csc-2027-btbu-portal` `degreeScope` was aligned to `Master / PhD` and `stipendDisplay` to `¥3,000–¥3,500/mo` to match its promoted High-Level Postgraduate (Type B) track.

## Notable Re-Checked `a–l` `null` Rows (Deliberately NOT Promoted, `verifiedAt: '2026-12-23'`)

All **83** remaining `a–l` `null` rows were re-checked on live `.edu.cn` domains on `2026-12-23` and refreshed to `verifiedAt: '2026-12-23'`:

- **Third-party-only dates rejected**:
  - `harbin-institute-of-technology` (`hit.edu.cn`): `2027-02-20` cited only on third-party portals (`cscguideofficials.com`, `chinaunipath.com`).
  - `china-university-of-geosciences-beijing` (`cugb.edu.cn`): `2027-03-15` cited only on third-party portals (`csca.app`, `scholarshipregion.com`); not indexed on `cugb.edu.cn`.
  - `beijing-forestry-university` (`bjfu.edu.cn`): `2027-03-01` cited only on `wentchina.com`.
  - `hohai-university` (`hhu.edu.cn`): 2027/2028 PDF guide posted `2026-10-23`, but `2027-02-19` cited only on third-party sites (`daadscholarship.com`, `gradualin.com`).
  - `huazhong-agricultural-university` (`hzau.edu.cn`): `2027-02-21` cited only on third-party sites (`globalsouthopportunities.com`, `scholarwing.com`).
  - `hunan-normal-university` (`hunnu.edu.cn`): 2027–2028 guide live on `oiec.hunnu.edu.cn/zsjz.htm`, but `2027-02-21` cited only on `uverdia.com`.
  - `jiangxi-normal-university` (`jxnu.edu.cn`): 2027–2028 guide live on `laihua.jxnu.edu.cn`, but `2027-03-12` cited only on `intedustudyinchina.com` / `hskmocktest.com`.
- **Official `.edu.cn` 2027/2027–2028 guides live, exact cutoff inside PDF / unindexed HTML**:
  - `gzu.edu.cn`, `hrbeu.edu.cn`, `hfut.edu.cn` (`info/1013/2324.htm`), `dlmu.edu.cn` (attachments), `gxnu.edu.cn`, `dufe.edu.cn` (posted `2026-10-27`), `jsnu.edu.cn` (posted `2026-12-21`), `cmu.edu.cn` (posted Nov 2026), `cust.edu.cn`, `gmc.edu.cn` (2027 ASEAN CSC guide posted `2026-12-14`).
- **Month-only / non-Type-B / prior-cycle dates NOT promoted**:
  - `buct.edu.cn`: lists March 2027 (`2027年3月`) without an exact calendar day.
  - `ecupl.edu.cn`: `2027-04-30` is the unified scholarship-eligible degree admission cutoff (incl. SGS & CSC); separate CSC Type B cutoff not indexed.
  - `cjlu.edu.cn`: `2027-06-30` is the general international graduate admission deadline, not a CSC Type B cutoff.
  - `ujs.edu.cn`: `2027-01-06` is the undergraduate CSCA score submission cutoff, not a CSC Type B graduate cutoff.
  - `hebtu.edu.cn`: latest indexed guide is prior cycle `2026/2027` (`2026-02-28`, closed).
  - `cfau.edu.cn`: `2月22日` appears without explicit `2027` year confirmation.
  - `blcu.edu.cn`: 2027 Type A bilateral guide live; Type B cutoff not indexed.
- **No 2027 cutoff indexed on `.edu.cn`** (refreshed `verifiedAt: '2026-12-23'`):
  - Remaining **59** `a–l` portals (`jlu`, `lzu`, `bupt`, `cufe`, `cnu`, `hnu`, `ecust`, `jnu`, `bjtu`, `cupl`, `cuc`, `bjut`, `upc`, `bucm`, `imu`, `henu`, `gdufs`, `gxmzu`, `lnnu`, `ccom`, `hznu`, `dmu`, `hbu`, `cqnu`, `hubu`, `gzhu`, `gdut`, `hdu`, `hrbnu`, `imnu`, `jxufe`, `gzucm`, `bisu`, `gxmu`, `cdutcm`, `cqmu`, `cqupt`, `cueb`, `chntheatre`, `ccmusic`, `gznu`, `cdut`, `gzhmu`, `csust`, `haut`, `glmu`, `gxtcmu`, `glut`, `bwu`, `muhn`, `just`, `gdmu`, `gdou`, `gdpu`, `gzarts`, `lumei`, `htu`, `jnmc`, `hrbmu`).
  - Breakdown: 7 third-party-rejected + 10 PDF-live + 7 non-exact/other + 59 no-2027-indexed = **83** remaining `a–l` `null` rows (+ 4 promoted = **87** total `a–l` rows audited).

## Verification

- Temp TS validation script confirmed: `274` tracks, `274` unique IDs, `261` unique universities, `95` dated / `179` `null`, `0` invalid slugs, `0` invalid ISO dates, `0` invalid agency numbers, `0` invalid HTTPS URLs, `83` `a–l` nulls at `verifiedAt: '2026-12-23'`, `96` `m–z` nulls untouched at `verifiedAt: '2026-12-22'`.
- `npx eslint --max-warnings=0 src/lib/collections/csc-2027-university-deadlines.ts` — passed with 0 errors and 0 warnings.
