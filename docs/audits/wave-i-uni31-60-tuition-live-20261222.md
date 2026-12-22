# Wave I — Rank 31–60 Chinese Universities Live `.edu.cn` Tuition & Fee Audit (2026-12-22)

- **Branch / Worktree**: `codex/wave-i-deep-collection-20261222` (isolated patch worktree; parent repo and `content/data/*.json` untouched)
- **Check Date**: `2026-12-22`
- **Machine-Readable Data**: [`wave-i-uni31-60-tuition-live-20261222.csv`](./wave-i-uni31-60-tuition-live-20261222.csv)
- **Scope**: 30 additional major Chinese universities (4 remaining 985s + 26 Project 211 / Double First-Class international feeders), **zero overlap** with Wave H Top 30 (`wave-h-top30-tuition-live-20261222.csv`).

## Methodology & Strict Integrity Rule

1. Queries were run via `search_web` targeting each university's own official `.edu.cn` domain in both English and Chinese (`学费 报名费 住宿费 国际学生 留学生`).
2. **Only figures directly supported by that institution's `.edu.cn` search citations** are populated in numeric CSV cells.
3. Any figure returned **exclusively by third-party aggregators** (`cucas.cn`, `wentchina.com`, `admissions.cn`, `besteduchina.com`, `sicas.cn`, `cuesc.com`, `csca.app`, `asiascholar.org`, etc.) or external partner/embassy mirrors is marked **`Unconfirmed`** in the numeric CSV column, with the indicative context recorded separately in `notes` for follow-up only.

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all 5 fields backed by own `.edu.cn`) | **19** | ECNU, ECUST, SHU, SUFE, BFSU, UIBE, CAU, NEU, HHU, WHUT, SWUFE, SWJTU, NJUST, USTB, BUCT, FZU, NCU, SUDA, HNU |
| `partial_edu_cn` (some `.edu.cn` cells verified, others `Unconfirmed`) | **5** | BJTU, BUPT, CCNU, NUAA, DHU |
| `unconfirmed_edu_cn` (no own `.edu.cn` fee schedule indexed) | **6** | CUFE, CUPL, OUC, SWU, Xidian, ZZU |
| **Total** | **30** | |

*(Combined Wave H + Wave I coverage: **60 unique universities**, **35 `verified_edu_cn`**, **15 `partial_edu_cn`**, **10 `unconfirmed_edu_cn`**.)*

## Key Observed Patterns (Verified `.edu.cn` Subset)

- **Application fee (CNY)**: Range **`0 – 1,660`** across verified institutions — notably **FZU** waives the fee (`0 CNY`), most cluster at **`400 – 800`** (`400`: CAU, HHU, SWJTU, NUAA, NCU, HNU; `500`: BUPT, SHU, NEU, WHUT, CCNU, NJUST, BUCT; `600`: ECUST, SWUFE, USTB; `650`: SUDA; `660`: UIBE; `800`: ECNU, BFSU, DHU), and **SUFE** charges **`830` (CN) / `1,660` (EN)**.
- **Standard Bachelor tuition (CNY/yr)**: Most Chinese-taught tracks sit in **`14,000 – 30,000`** (`FZU` lowest at `14,000`, `SWUFE` `16,000`, `SUFE` `30,000`); English-taught, arts, medicine, and joint-degree tracks reach **`32,500 – 70,000`** (`ECUST` 3-yr joint double degree `70,000`, `ECNU` AEBS BBA `54,000`).
- **Standard Master tuition (CNY/yr)**: Typical academic range **`20,000 – 42,000`**; specialized English-taught professional/MBA programs reach **`70,000 – 144,000+/yr`** (`SUFE` MBA `144,000/yr`, `ECUST` EN IB `120,000/yr`, `SHU` MBA up to `134,000` total, `ECNU` MBA/AEBS `154,000–168,000` total).
- **Standard PhD tuition (CNY/yr)**: Verified range **`23,000 – 50,000`** (`HNU` `23,000–25,300`, `FZU` `25,000`, up to `SUFE` EN `50,000` and `SUDA` EN Medicine `50,000`).
- **On-campus dormitory**: Most affordable verified options start at **`3,000 – 4,000 CNY/yr`** (`NCU` Qianhu South triple `3,000/yr`, `FZU` double `3,500/yr`, `NUAA` std double `4,000/yr`, `HNU` `1,600/sem`) up to **`1,500 – 3,000+ CNY/mo`** or **`80 – 180 CNY/day`** in Beijing/Shanghai (`USTB`, `SUFE`, `ECNU`, `ECUST`, `SHU`, `DHU`, `BFSU`, `UIBE`).

## Verified `.edu.cn` Quick Reference Table

| # | Univ | Tier | Bachelor (CNY/yr) | Master (CNY/yr) | PhD (CNY/yr) | App Fee | Dorm (CNY) | Status | Official `.edu.cn` URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 31 | BJTU | 211/DFC | 24,800-34,000 (ref) | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | partial | `http://cie.bjtu.edu.cn` |
| 32 | BUPT | 211/DFC | 20,000-24,600 | 30,000-32,800 | Unconfirmed | 500 | 50/bed/day | partial | `https://ois.bupt.edu.cn` |
| 33 | ECNU | 985 | 22,000-28,000 (54k AEBS) | 25,000-35,000 | 30,000-45,000 | 800 | 80-180/rm/d; 35/d | verified | `https://lxs.ecnu.edu.cn` |
| 34 | ECUST | 211/DFC | 22,000-30,000 (40k-70k jt) | 28,000-42,000 (75k-120k prof) | 35,000-44,000 | 600 | 80-110/day | verified | `https://ies.ecust.edu.cn` |
| 35 | SHU | 211/DFC | 21,000-39,000 (CN); 29.8k-40k+ (EN) | 26,000-39,000 (CN); up to 134k MBA | 29,000-42,000 | 500 | 70-140/bed/day | verified | `https://apply.shu.edu.cn` |
| 36 | SUFE | 211/DFC | 30,000 | 34,000-50,000 (CN); 70k-144k (EN) | 40,000-50,000 | 830 / 1,660 | 30-100/bed/day | verified | `https://ices.sufe.edu.cn` |
| 37 | BFSU | 211/DFC | 26,000-31,000 (CN); 34.9k-39.9k (EN) | 45,000-50,000 (IBS ref) | 34,000 | 800 | 40-110/bed/day | verified | `https://osao.bfsu.edu.cn` |
| 38 | UIBE | 211/DFC | 24,800 (CN) | 29,800-40,000 (CN); 85k-128.64k tot | 29,800-33,000 | 660 | 35-100+/bed/day | verified | `https://sie.uibe.edu.cn` |
| 39 | CUFE | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://sice.cufe.edu.cn` |
| 40 | CUPL | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://sis.cupl.edu.cn` |
| 41 | CAU | 985 | 20,000 | 26,000 | 30,000 | 400 | 1,000-1,600/mo | verified | `https://admissions.cau.edu.cn` |
| 42 | NEU | 985 | 18,000-21,000 | 22,000-30,000 | 28,000-33,000 | 500 | 32-60/person/day | verified | `http://study.neu.edu.cn` |
| 43 | OUC | 985 | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `http://sie.ouc.edu.cn` |
| 44 | HHU | 211/DFC | 20,000 (CN) | 24,000 (CN); 32,000 (EN) | 32,000 (CN); 44,000 (EN) | 400 | 12,000/yr (Jiangning) | verified | `https://ie.hhu.edu.cn` |
| 45 | WHUT | 211/DFC | 18,000-30,000 | 23,000-38,000 | 30,000-45,000 | 500 | 25-40/bed/day | verified | `http://sie.whut.edu.cn` |
| 46 | CCNU | 211/DFC | 20,000-22,000 | Unconfirmed | Unconfirmed | 500 | 450-1,200/mo | partial | `http://cice.ccnu.edu.cn` |
| 47 | SWU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://iec.swu.edu.cn` |
| 48 | SWUFE | 211/DFC | 16,000 (CN); 20,000 (EN) | 20,000 (CN); 25,000 (EN/MBA) | 25,000 (CN); 30,000 (EN) | 600 | 4,300-6,500/sem | verified | `https://international.swufe.edu.cn` |
| 49 | SWJTU | 211/DFC | 18,000-25,000 | 22,000-26,000 | 26,000-36,000 | 400 | 500-1,000/mo | verified | `https://sie.swjtu.edu.cn` |
| 50 | NJUST | 211/DFC | 18,000 (CN); 19,800 (EN) | 24,000 (CN); 36,000 (EN) | 36,000 (CN); 44,200 (EN) | 500 | 9,000/yr (double) | verified | `https://study.njust.edu.cn` |
| 51 | NUAA | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | 400 | 4,000-14,000/yr | partial | `https://cie.nuaa.edu.cn` |
| 52 | Xidian | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://sie.xidian.edu.cn` |
| 53 | USTB | 211/DFC | 23,300 (CN) | 31,600 (CN); 37,600 (EN) | 41,600 (CN); 47,600 (EN) | 600 | 750-1,500/mo/bed | verified | `https://isc.ustb.edu.cn` |
| 54 | BUCT | 211/DFC | 20,000 | 30,000 (CN); 35,000 (EN) | 35,000 | 500 | 60/bed/d; 70/rm/d | verified | `https://sie.buct.edu.cn` |
| 55 | DHU | 211/DFC | Unconfirmed | 26,000-32,000 (CN); 40,000 (EN) | 34,000-38,000 (CN) | 800 | 45-110/bed/day | partial | `https://iec.dhu.edu.cn` |
| 56 | FZU | 211/DFC | 14,000-21,000 | 20,000-30,000 | 25,000 | 0 (waived) | 3,500-7,000/yr | verified | `https://oec.fzu.edu.cn` |
| 57 | NCU | 211/DFC | 18,000-20,000 | 23,000-30,000 | 26,000-30,000 | 400 | 3,000-7,500/yr | verified | `https://iec.ncu.edu.cn` |
| 58 | ZZU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `http://sie.zzu.edu.cn` |
| 59 | SUDA | 211/DFC | 18,000-32,500 | 28,000-40,000 | 32,000-50,000 | 650 | 600-900/mo | verified | `https://international.suda.edu.cn` |
| 60 | HNU | 211/DFC | 18,400-20,700 | 20,700-23,000 | 23,000-25,300 | 400 | 1,600-3,200/sem | verified | `https://sie.hainanu.edu.cn` |

## Follow-Up Needed Before Importing Into `content/data/*.json`

1. **Direct PDF/browser check for the 6 fully unconfirmed portals**: CUFE (`sice.cufe.edu.cn`), CUPL (`sis.cupl.edu.cn`), OUC (`sie.ouc.edu.cn`), SWU (`iec.swu.edu.cn`), Xidian (`sie.xidian.edu.cn`), ZZU (`sie.zzu.edu.cn`).
2. **Fill remaining `Unconfirmed` cells on the 5 partial portals**: BJTU (M/PhD/app/dorm), BUPT (PhD), CCNU (M/PhD exact tier breakdown), NUAA (B/M/PhD tuition), DHU (UG tuition).
3. **Notes on derived / scoped figures**: `SUDA` annual tuition values are derived `semester_fee * 2` directly from `suda.edu.cn`. `BFSU` Master cell reflects `ibs.bfsu.edu.cn` Business/Finance tracks; confirm non-IBS Humanities/Law Master fees separately. `HNU` / `SWUFE` dorms are quoted per semester. Always verify latest 2026/2027 PDF brochure before publishing EN-taught surcharges, MBBS, or joint-institute rates.
