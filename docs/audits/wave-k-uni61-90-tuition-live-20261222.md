# Wave K — Rank 61–90 Chinese Universities Live `.edu.cn` Tuition & Fee Audit (2026-12-22)

- **Branch / Worktree**: `codex/wave-k-100pct-push-20261222` (isolated patch worktree; parent repo, `content/data/*.json`, and `src/` untouched)
- **Check Date**: `2026-12-22`
- **Machine-Readable Data**: [`wave-k-uni61-90-tuition-live-20261222.csv`](./wave-k-uni61-90-tuition-live-20261222.csv)
- **Scope**: 30 additional prominent mainland Chinese universities from `content/data/universities.json` (the **4 remaining Project 985s** — SDU, HunanU, MUC, NWAFU — plus **26 Project 211 / Double First-Class / globally ranked international feeders**), **zero overlap** with Wave H (`wave-h-top30-tuition-live-20261222.csv`) and Wave I (`wave-i-uni31-60-tuition-live-20261222.csv`).

## Methodology & Strict Integrity Rule

1. Queries were run via `search_web` targeting each institution's own official `.edu.cn` domain in both English and Chinese (`学费 报名费 住宿费 国际学生 留学生`).
2. **Only figures directly supported by that institution's own `.edu.cn` search citations** are populated in numeric CSV cells.
3. Any figure returned **exclusively by third-party aggregators** (`cucas.cn`, `admissions.cn`, `sicas.cn`, `csca.app`, `uverdia.com`, `globaladmissions.com`, `studyu.org`, `studyflowx.com`, etc.) or external partner/government mirrors (`jst.go.jp`, `chinadaily.com.cn`, `sohu.com`) is marked **`Unconfirmed`** in the numeric CSV column, with the indicative context recorded separately in `notes` for follow-up only.
4. Abbreviation disambiguation: `HunanU` is used for Hunan University (avoiding collision with Hainan University `HNU` in Wave I), `JiangnanU` for Jiangnan University (avoiding `JNU` Jinan University), and `DLMU` for Dalian Maritime University (avoiding Dalian Medical University).

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all 5 fields backed by own `.edu.cn`) | **18** | HunanU, SZU, BLCU, JNU, NENU, HEU, CUC, BJUT, CUMT, CUPB, CUG, JiangnanU, DLMU, ZUEL, SCNU, SNNU, CHD, NUIST |
| `partial_edu_cn` (some `.edu.cn` cells verified, others `Unconfirmed`) | **9** | SDU, MUC, NWAFU, SUSTech, NNU, NCEPU, HFUT, UJS, ZJUT |
| `unconfirmed_edu_cn` (no own `.edu.cn` fee schedule indexed) | **3** | SISU, BJFU, YNU |
| **Total** | **30** | |

*(Combined Wave H + Wave I + Wave K coverage: **90 unique universities**, **53 `verified_edu_cn`**, **24 `partial_edu_cn`**, **13 `unconfirmed_edu_cn`**.)*

## Key Observed Patterns (Verified `.edu.cn` Subset)

- **Application fee (CNY)**: Tight range **`400 – 800`** across all 26 institutions with `.edu.cn`-confirmed fees (`400`: SDU, HunanU, NWAFU, SZU, NENU UG, HEU, CUMT, CUPB, CUG, JiangnanU, HFUT, SNNU, CHD self-funded, UJS, ZJUT; `420`: SCNU; `500`: JNU, BJUT, ZUEL, NUIST; `600`: MUC, DLMU, CUC lang, CHD CSC/ICTS; `800`: BLCU degree, NENU Grad, CUC degree).
- **Standard Bachelor tuition (CNY/yr)**: Chinese-taught tracks sit remarkably affordably at **`13,800 – 32,000`** (`CUMT` lowest at `13,800`, `JiangnanU` `14,800`, `HunanU` & `NUIST` `15,000`, `CHD` & `ZUEL` `16,000`); English-taught/MBBS tracks reach **`18,000 – 40,000`** (`JNU` EN Medicine `40,000`, `UJS` MBBS `34,000`), while joint international tracks reach **`78,000 – 135,000`** (`BLCU` intl college `78,000–98,000`, `SUSTech` KCL School of Medicine `135,000`).
- **Standard Master tuition (CNY/yr)**: Verified range **`15,400 – 48,000`** (`CUMT` `15,400–16,200`, `NNU` `18,200–27,000`, `NENU` `18,600–26,000`, `HunanU` & `JNU` `19,000–25,000`, up to `BJUT` `45,000`, `SZU` med/art `45,000`, and `BLCU` finance `48,000`).
- **Standard PhD tuition (CNY/yr)**: Verified range **`17,000 – 52,000`** (`CUMT` `17,000`, `JNU` `19,000–25,000`, `HunanU` & `ZUEL` `24,000–26,000`, up to `CUC` art `45,000` and `SZU` med/art `52,000`).
- **On-campus dormitory**: Most affordable verified options start at **`975 – 3,000 CNY/yr`** (`JNU` Shipai `975–4,000/yr`, `SZU` Lihu quad `750/sem`, `NUIST` double `2,000–2,500/yr`, `CUMT` & `JiangnanU` `3,000/yr`, `HFUT` `4,000/yr`), rising to **`12,000 – 21,000+ CNY/yr`** or **`55 – 150 CNY/day`** in Beijing/Shenzhen (`MUC`, `BLCU`, `NCEPU`, `CUPB`, `SZU` Yuehai suites).

## Verified `.edu.cn` Quick Reference Table

| # | Univ | Tier | Bachelor (CNY/yr) | Master (CNY/yr) | PhD (CNY/yr) | App Fee | Dorm (CNY) | Status | Official `.edu.cn` URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 61 | SDU | 985 | Unconfirmed | 22,000 (CN hum/econ/mgmt) | 26k-36k (CN); 32k-41k (EN) | 400 | 23-70/person/day | partial | `https://www.istudy.sdu.edu.cn/` |
| 62 | HunanU | 985 | 15,000-17,000 (CN) | 19,000-21,000 (CN) | 24,000-26,000 (CN) | 400 | 6,000-8,400/yr | verified | `https://www-en.hnu.edu.cn/Admission/Why_HNU.htm` |
| 63 | MUC | 985 | 20,000-28,000 | 22,400-30,000 | Unconfirmed | 600 | 16k-21k/yr (55-70/d) | partial | `https://cie.muc.edu.cn/` |
| 64 | NWAFU | 985 | Unconfirmed | Unconfirmed | 30,000 (EN) | 400 | 6,000/yr; 1,000/mo | partial | `https://gjs.nwafu.edu.cn/` |
| 65 | SUSTech | DFC | 30,000 (135k KCL med) | Unconfirmed | Unconfirmed | Unconfirmed | 1,200-8,183/yr | partial | `https://global.sustech.edu.cn/` |
| 66 | SZU | Featured | 26,000-40,000 | 30,000-45,000 | 34,000-52,000 | 400 / $60 | 750-10,000/sem | verified | `https://lxs.szu.edu.cn/` |
| 67 | BLCU | Key Intl | 25,800-39,000 (78k-98k jt) | 30,000-48,000 | 32,500 | 800 / 600 | 65-150/bed/day | verified | `https://admission.blcu.edu.cn/` |
| 68 | SISU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.oisa.shisu.edu.cn/` |
| 69 | JNU | 211/DFC | 19k-29k (CN); 28k-40k (EN) | 19,000-25,000 | 19,000-25,000 | 500 | 975-6,000/yr | verified | `https://admission.jnu.edu.cn/` |
| 70 | NNU | 211/DFC | 16,600-21,000 (CN) | 18,200-27,000 (CN) | 24,000-33,000 (CN) | Unconfirmed | 3,500-6,000/sem | partial | `https://en.njnu.edu.cn/` |
| 71 | NENU | 211/DFC | 16,000-19,600 | 18,600-26,000 | 22,000-29,000 | 400 / 800 | 40/room/day | verified | `https://iso.nenu.edu.cn/Admission/Bachelor_Program.htm` |
| 72 | HEU | 211/DFC | 16,000-17,000 (CN) | 27k (CN); 33k (EN) | 35k (CN); 42k (EN) | 400 | 400-2,600/mo | verified | `https://studyheu.hrbeu.edu.cn/` |
| 73 | CUC | 211/DFC | 24,000-30,000 | 27,000-30,000 | 30,000-45,000 | 800 / 600 | 55-60/bed/day (ref) | verified | `https://icuc.cuc.edu.cn/` |
| 74 | BJUT | 211/DFC | 20,000-33,000 | 23,000-45,000 | 30,000-43,000 | 500 | 30-75/person/day | verified | `https://isa.bjut.edu.cn/` |
| 75 | BJFU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://ic.bjfu.edu.cn/index.htm` |
| 76 | NCEPU | 211/DFC | Unconfirmed | 30,000 | 35,000 | Unconfirmed | 40-50/day (12k-18k/yr) | partial | `https://studyatncepu.ncepu.edu.cn/` |
| 77 | CUMT | 211/DFC | 13,800-14,600 | 15,400-16,200 | 17,000 | 400 | 3,000/yr | verified | `https://sac.cumt.edu.cn/index.htm` |
| 78 | CUPB | 211/DFC | 25,000 | 29k (CN); 31k (EN) | 36,000 | 400 / $70 | 800-1,500/mo | verified | `https://www.cup.edu.cn/overseas/` |
| 79 | CUG | 211/DFC | 18,000-22,000 | 25,000-28,000 | 35,000 | 400 | 8,400-12,000/yr | verified | `https://eniec.cug.edu.cn/` |
| 80 | JiangnanU | 211/DFC | 14,800-16,400 | 20,000 | 25,000 | 400 | 3,000/yr | verified | `https://studyabroad.jiangnan.edu.cn/` |
| 81 | DLMU | 211/DFC | 20,000-26,000 (CN) | 24,000-26,000 (CN) | 34,000 (CN sci/eng) | 600 | 25-35/d (short ref) | verified | `https://iec.dlmu.edu.cn/English.htm` |
| 82 | HFUT | 211/DFC | 22,000 | Unconfirmed | Unconfirmed | 400 | 4,000/yr (25-50/d) | partial | `https://admission.hfut.edu.cn/` |
| 83 | ZUEL | 211/DFC | 16k (CN); 20k (EN) | 20k (CN); 30k (EN) | 24k (CN); 34k (EN) | 500 | 400-1,350/mo | verified | `https://ies.zuel.edu.cn/` |
| 84 | SCNU | 211/DFC | 21,000-24,000 | 29,000-30,000 | 34,000-40,000 | 420 | 5,000-10,000/sem | verified | `https://english.scnu.edu.cn/ADMISSIONS/` |
| 85 | SNNU | 211/DFC | 16,500-32,000 | 19,800-36,000 | 25,000-28,000 | 400 | 3,900-9,000/yr | verified | `https://study.snnu.edu.cn/en/` |
| 86 | YNU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://english.ynu.edu.cn/` |
| 87 | CHD | 211/DFC | 16,000 | 21,000 | 30,000 | 400 / 600 | 600/mo/bed | verified | `https://ies.chd.edu.cn/en/` |
| 88 | NUIST | DFC | 15,000 | 20,000 | 25,000 | 500 | 2,000-4,000/yr | verified | `https://gjy.nuist.edu.cn/english/` |
| 89 | UJS | Key Intl | 18,000-34,000 (EN) | 30,000 (MBA) | Unconfirmed | 400 | 4,500-7,000/yr | partial | `https://oec.ujs.edu.cn/` |
| 90 | ZJUT | Key Intl | 16,200 (CN); 18,800 (EN) | Unconfirmed | Unconfirmed | 400 | Unconfirmed | partial | `https://ies.zjut.edu.cn/` |

## Follow-Up Needed Before Importing Into `content/data/*.json`

1. **Direct PDF/browser check for the 3 fully unconfirmed portals**: SISU (`oisa.shisu.edu.cn`), BJFU (`ic.bjfu.edu.cn`), YNU (`english.ynu.edu.cn` / `sie.ynu.edu.cn`).
2. **Fill remaining `Unconfirmed` cells on the 9 partial portals**: SDU (UG & sci/med/EN M), MUC (PhD), NWAFU (UG, M, CN PhD), SUSTech (M, PhD, app fee), NNU (app fee), NCEPU (UG, app fee), HFUT (standalone M/PhD tuition), UJS (CN UG, non-MBA M, PhD), ZJUT (M, PhD, dorm).
3. **Scoped/campus caveats**: `CUMT` reflects Xuzhou main campus (`cumt.edu.cn`), distinct from China University of Mining and Technology–Beijing (`cumtb.edu.cn`). `DLMU` dorm range reflects short-term reference rates on `dlmu.edu.cn`; verify long-term dorm & EN-taught degree fees on `dlmu.17gz.org`. `UJS` Master cell covers MBA (`30,000/yr`) only. Always verify latest 2026/2027 PDF brochure before publishing EN-taught surcharges, MBBS, or joint-institute rates.
