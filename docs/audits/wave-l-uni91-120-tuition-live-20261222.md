# Wave L — Rank 91–120 Chinese Universities Live `.edu.cn`/`.ac.cn` Tuition & Fee Audit (2026-12-22)

- **Branch / Worktree**: `codex/wave-l-100pct-all-programs-20261222` (isolated patch worktree; parent repo, `content/data/*.json`, and `src/` untouched)
- **Check Date**: `2026-12-22`
- **Machine-Readable Data**: [`wave-l-uni91-120-tuition-live-20261222.csv`](./wave-l-uni91-120-tuition-live-20261222.csv)
- **Scope**: 30 additional prominent mainland Chinese universities from `content/data/universities.json` (**22 Project 211 / Double First-Class** plus **8 flagship Double First-Class** institutions including UCAS and ShanghaiTech), **zero overlap** with Wave H (`wave-h-top30-tuition-live-20261222.csv`), Wave I (`wave-i-uni31-60-tuition-live-20261222.csv`), and Wave K (`wave-k-uni61-90-tuition-live-20261222.csv`).

## Methodology & Strict Integrity Rule

1. Queries were run via `search_web` targeting each institution's own official `.edu.cn` / `.ac.cn` domain in both English and Chinese (`学费 报名费 住宿费 国际学生 留学生`). A second Chinese-only search pass was executed for all 8 institutions lacking direct official hits in pass one.
2. **Only figures directly supported by that institution's own `.edu.cn` / `.ac.cn` search citations** are populated in numeric CSV cells. Domestic Gaokao tuition and domestic PhD notices (e.g., TYUT domestic engineering PhD, ShanghaiTech domestic UG) are explicitly excluded.
3. Any figure returned **exclusively by third-party aggregators** (`cucas.cn`, `admissions.cn`, `sicas.cn`, `csca.app`, `uverdia.com`, `asiascholar.org`, `studyflowx.com`, `elic.com.cn`, `wentchina.com`, `yizhifubj.com`, etc.) or external partner/other-university pages (`kpfu.ru`, `nwupl.edu.cn`, `nwpu.edu.cn`, `bfsu.edu.cn`, `bistu.edu.cn`) is marked **`Unconfirmed`** in the numeric CSV column, with indicative context isolated in `notes` for follow-up only.
4. Campus disambiguation: `CUGB` (`cugb.edu.cn`, Beijing) is distinct from `CUG` (`cug.edu.cn`, Wuhan, Wave K #79); `CUMTB` (`cumtb.edu.cn`, Beijing) is distinct from `CUMT` (`cumt.edu.cn`, Xuzhou, Wave K #77); `UPC` (`upc.edu.cn`, East China/Qingdao) is distinct from `CUPB` (`cup.edu.cn`, Beijing, Wave K #78).

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all applicable fields backed by own `.edu.cn`/`.ac.cn`) | **11** | NJAU, CUGB, CPU, AHU, GXU, LNU, HEBUT, XJU, UCAS (grad-only), NJFU, SCAU |
| `partial_edu_cn` (some `.edu.cn` cells verified, others `Unconfirmed`) | **11** | UPC, CUMTB, BUCM, TYUT, NEFU, NEAU, GZU, IMU, BSU, ShanghaiTech, NJUPT |
| `unconfirmed_edu_cn` (no own `.edu.cn` fee schedule indexed after 2 passes) | **8** | HZAU, HUNNU, NWU, SICAU, YBU, HENU, NBU, CNU |
| **Total** | **30** | |

*(Combined Wave H + Wave I + Wave K + Wave L coverage: **120 unique universities**, **64 `verified_edu_cn`**, **35 `partial_edu_cn`**, **20 `unconfirmed_edu_cn` + 1 `unconfirmed_main_campus_edu_cn` [HIT]**.)*

## Key Observed Patterns (Verified `.edu.cn`/`.ac.cn` Subset)

- **Application fee (CNY)**: Spans **`0 – 800`** across the 16 Wave L institutions with official confirmations (`0` waived: BSU; `200`: GXU; `400`: CPU, AHU, NEFU, XJU, NJFU; `500`: NJAU, CUGB, CUMTB, GZU, SCAU; `600`: HEBUT, UCAS; `800`: BUCM, LNU, NJUPT).
- **Standard Bachelor tuition (CNY/yr)**: Highly competitive **`10,000 – 39,000`** (`TYUT` intl ref `10,000`, `GXU` `11,000–23,000`, `IMU` `12,000–13,600`, `HEBUT` `14,000–16,000`, `AHU` `15,000`, `SCAU` `15,000–22,500`, `XJU` `15,000–18,000`, `NEAU` `16,000`, `NJFU` `16,500`, up to `CUGB` `26,000–39,000` and `BUCM` CN ref `35,000`; `AHU` Stony Brook joint track reaches `60,000`).
- **Standard Master tuition (CNY/yr)**: Verified range **`15,000 – 45,000`** (`GXU` `15,000–35,000`, `IMU` `16,000–18,400`, `AHU` `18,000`, `NEAU` `20,000`, `HEBUT` `20,000–24,000`, `SCAU` `20,000–30,000`, `UCAS` `30,000`, up to `CUGB` `28,000–42,000` and `NJAU` EN med/art/PE `45,000`).
- **Standard PhD tuition (CNY/yr)**: Verified range **`19,000 – 50,000`** (`GXU` `19,000–22,000`, `IMU` `20,000–22,400`, `AHU` `24,000`, `NEAU` `25,000`, `SCAU` `28,000`, `LNU`/`HEBUT` `30,000`, `NJFU` `31,000`, `UCAS` `34,000–40,000`, `ShanghaiTech` `45,000` proposed, up to `NJAU` EN med/art/PE `50,000`).
- **On-campus dormitory**: Very affordable outside Beijing (`GXU` quad `1,550/yr`, `NJUPT` UG quad `1,500/yr`, `ShanghaiTech` std ref `1,200/yr`, `NJFU` `360–540/mo`, `TYUT` `4,200/yr`, `NEFU`/`NEAU` `500–1,000/mo`, `UPC` `500–750/mo`, `XJU` `600–1,800/mo`), rising to **`750 – 1,500/mo`** or **`40 – 64/day`** in Beijing/Shenyang/Nanjing (`UCAS`, `CUGB`, `BUCM`, `LNU`, `NJAU`).

## Verified `.edu.cn`/`.ac.cn` Quick Reference Table

| # | Univ | Tier | Bachelor (CNY/yr) | Master (CNY/yr) | PhD (CNY/yr) | App Fee | Dorm (CNY) | Status | Official URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 91 | NJAU | 211/DFC | 20k-33k (CN); 24k-39k (EN) | 24k-39k (CN); 28k-45k (EN) | 30k-49k (CN); 34k-50k (EN) | 500 / $80 | 1,000-1,200/mo | verified | `https://coie.njau.edu.cn/` |
| 92 | HZAU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://ic.hzau.edu.cn/ADMISSIONS1.htm` |
| 93 | UPC | 211/DFC | 17k-18k (CN); 18k-20k (EN) | 20k-22k (CN); 24k (EN) | 26k (CN); 30k (EN) | Unconfirmed | 500-750/mo | partial | `https://cie.upc.edu.cn/` |
| 94 | CUGB | 211/DFC | 26,000-39,000 | 28,000-42,000 | 35,000 | 500 | 1,200-1,500/mo | verified | `https://bm.cugb.edu.cn/gjhzyjl-en/study-in-cugb/admission/` |
| 95 | CUMTB | 211/DFC | 20,600 | 28,800 | 33,000 | 500 | Unconfirmed | partial | `https://international.cumtb.edu.cn/lxs/zsxx_jz_.htm` |
| 96 | CPU | 211/DFC | 19k (CN/EN bus); 25k (EN pharm) | 25k (CN); 32k (EN pharm) | 36,000 (CN) | 400 | 7,200-14,400/yr | verified | `https://international.cpu.edu.cn/` |
| 97 | BUCM | 211/DFC | 35,000 (CN ref) | Unconfirmed | Unconfirmed | 800 | 40/person/day | partial | `https://iec.bucm.edu.cn/` |
| 98 | HUNNU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://oiec.hunnu.edu.cn/lxsd1.htm` |
| 99 | NWU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://sie.nwu.edu.cn/en/Admissions/Majors.htm` |
| 100 | AHU | 211/DFC | 15,000 (60k SB joint) | 18,000 | 24,000 | 400 | 500-1,400/mo | verified | `https://sie.ahu.edu.cn/` |
| 101 | GXU | 211/DFC | 11,000-23,000 | 15,000-35,000 | 19,000-22,000 | 200 | 1,550-8,000/yr | verified | `https://gjxy.gxu.edu.cn/gjxy_en/` |
| 102 | LNU | 211/DFC | 18,000 | 25,000 | 30,000 | 800 | 32-64/day | verified | `https://ie.lnu.edu.cn/` |
| 103 | TYUT | 211/DFC | 10,000 (intl ref) | Unconfirmed | Unconfirmed | Unconfirmed | 4,200/yr | partial | `https://ciee.tyut.edu.cn/` |
| 104 | HEBUT | 211/DFC | 14,000-16,000 | 20,000-24,000 | 30,000 | 600 | 600-1,050/mo | verified | `https://eweb.hebut.edu.cn/admission/InternationalStudents/CI/index.htm` |
| 105 | NEFU | 211/DFC | 16.5k (CN); 21.5k (EN) | 25k (CN); 30k (EN) | Unconfirmed | 400 | 500-1,000/mo | partial | `https://siee.nefu.edu.cn/` |
| 106 | NEAU | 211/DFC | 16,000 | 20,000 | 25,000 | Unconfirmed | 500-1,000/mo | partial | `https://gjxy.neau.edu.cn/lxdn.htm` |
| 107 | SICAU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://ghc.sicau.edu.cn/info/1218/7991.htm` |
| 108 | GZU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | 500 | Unconfirmed | partial | `https://cie.gzu.edu.cn/` |
| 109 | IMU | 211/DFC | 12,000-13,600 | 16,000-18,400 | 20,000-22,400 | Unconfirmed | 2,000-4,000/sem | partial | `https://iec.imu.edu.cn/` |
| 110 | XJU | 211/DFC | 15,000-18,000 | 25k-28k (CN); 27k-30k (EN) | 30k-33k (CN); 32k-35k (EN) | 400 | 600-1,800/mo | verified | `https://gjjl.xju.edu.cn/` |
| 111 | YBU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://liuxue.ybu.edu.cn/` |
| 112 | BSU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | 0 (waived) | Unconfirmed | partial | `https://zs.bsu.edu.cn/lxszsw/` |
| 113 | UCAS | DFC | N/A (grad-only) | 30,000 | 34,000-40,000 | 600 | 300-900/mo | verified | `https://english.ucas.ac.cn/index.php/admission/international-students` |
| 114 | ShanghaiTech | DFC | Unconfirmed | Unconfirmed | 45,000 (proposed) | Unconfirmed | 1,200/yr (std ref) | partial | `https://www.shanghaitech.edu.cn/en/global/main.htm` |
| 115 | NJUPT | DFC | Unconfirmed | Unconfirmed | Unconfirmed | 800 | 1,500-4,000/yr | partial | `https://overseas.njupt.edu.cn/` |
| 116 | NJFU | DFC | 16,500 | 27,000 | 31,000 | 400 / $60 | 360-540/mo | verified | `https://iec.njfu.edu.cn/` |
| 117 | HENU | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://dwhy.henu.edu.cn/` |
| 118 | NBU | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://icnbu.nbu.edu.cn/` |
| 119 | CNU | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://cie.cnu.edu.cn/lhlx/rxsq/index.htm` |
| 120 | SCAU | DFC | 15,000-22,500 | 20,000-30,000 | 28,000 | 500 | 8,400/yr | verified | `https://cie.scau.edu.cn/` |

## Follow-Up Needed Before Importing Into `content/data/*.json`

1. **Direct PDF/browser check for the 8 fully unconfirmed portals**: HZAU (`ic.hzau.edu.cn`), HUNNU (`oiec.hunnu.edu.cn`), NWU (`sie.nwu.edu.cn` / `nwu.17gz.org`), SICAU (`ghc.sicau.edu.cn` / `appghc.sicau.edu.cn`), YBU (`liuxue.ybu.edu.cn`), HENU (`dwhy.henu.edu.cn` / `applyonline.henu.edu.cn`), NBU (`icnbu.nbu.edu.cn`), CNU (`cie.cnu.edu.cn`).
2. **Fill remaining `Unconfirmed` cells on the 11 partial portals**: UPC (app fee), CUMTB (dorm), BUCM (EN UG, M, PhD), TYUT (intl M, PhD, app fee — exclude domestic tracks), NEFU (PhD), NEAU (app fee), GZU (B, M, PhD, dorm), IMU (app fee), BSU (B, M, PhD, dorm), ShanghaiTech (final MOE-filed PhD rate, intl M/app fee, confirm intl dorm rate), NJUPT (B, M, PhD tuition).
3. **Notes**: `UCAS` is graduate-only for international degree applicants. `ShanghaiTech` PhD `45,000/yr` is marked `proposed` from its 2026 public filing notice — confirm final approved rate before publishing.
