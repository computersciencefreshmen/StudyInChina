# Wave M — Rank 121–150 Chinese Universities Live `.edu.cn` Tuition & Fee Audit (2026-12-22)

- **Branch / Worktree**: `codex/wave-m-rankings-schol-csc-20261222` (isolated patch worktree; parent repo, `content/data/*.json`, and `src/` untouched)
- **Check Date**: `2026-12-22`
- **Machine-Readable Data**: [`wave-m-uni121-150-tuition-live-20261222.csv`](./wave-m-uni121-150-tuition-live-20261222.csv)
- **Scope**: 30 additional prominent mainland Chinese universities from `content/data/universities.json` (**all 28 remaining mainland Project 211 / Double First-Class institutions** — 5 Project 211/DFC + 23 DFC including medical, TCM, diplomacy, art, drama, and music flagships — plus **2 globally ranked provincial institutions**: `Zhejiang Normal University` [ARWU 501] and `Huaqiao University` [THE 1201 / ARWU 901]), **zero overlap** with Wave H (`wave-h-top30-tuition-live-20261222.csv`), Wave I (`wave-i-uni31-60-tuition-live-20261222.csv`), Wave K (`wave-k-uni61-90-tuition-live-20261222.csv`), and Wave L (`wave-l-uni91-120-tuition-live-20261222.csv`).

## Methodology & Strict Integrity Rule

1. Queries were run via `search_web` targeting each institution's own official `.edu.cn` domain in both English and Chinese (`学费 报名费 住宿费 国际学生 留学生`). A second Chinese-only targeted search pass was executed for every institution missing direct official fee citations in pass one, plus targeted follow-ups for `CFAU` PhD, `SHOU` Chinese-taught PhD, and `SHZU` medical UG.
2. **Only figures directly supported by that institution's own `.edu.cn` search citations** are populated in numeric CSV cells. Domestic Gaokao/grad tuition and domestic dorm rates (e.g., `QHU`, `UTibet`, `PUMC`, `PPSUC`, `SHZU` domestic grad dorm, `CFAU` domestic PhD) are explicitly excluded.
3. Any figure returned **exclusively by third-party aggregators** (`cucas.cn`, `admissions.cn`, `sicas.cn`, `csca.app`, `uverdia.com`, `elic.com.cn`, `wentchina.com`, `besteduchina.com`, `e-square.com.my`, `studyflowx.com`, `uniedu.org`, `scribd.com`) or **different institutions** (`tmu.edu.tw`, `bjmu.edu.cn`, `cdu.edu.cn`, `sccm.edu.cn`) is marked **`Unconfirmed`** in the numeric CSV column, with indicative context isolated in `notes` for follow-up only.
4. Institution disambiguation: `TMU` (`tmu.edu.cn`, Tianjin) is distinct from Taipei Medical University (`tmu.edu.tw`); `PUMC` (`pumc.edu.cn`) is distinct from PKU Health Science Center (`bjmu.edu.cn`); `CDUT` (`cdut.edu.cn`, Chengdu Univ. of Technology) is distinct from Chengdu University (`cdu.edu.cn`); `CCMusic` (`ccmusic.edu.cn`, Beijing) is distinct from Sichuan Conservatory (`sccm.edu.cn`).

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all 5 numeric fields backed by own `.edu.cn`) | **14** | NJMU, SHUTCM, NJUCM, GZUCM, SHOU, TGU, SXU, CFAU, CAA, CAFA, CAD, SHCM, ZJNU, HQU |
| `partial_edu_cn` (some `.edu.cn` cells verified, others `Unconfirmed`) | **6** | NXU, SHZU, GZHMU, TUTCM, SUS, CCOM |
| `unconfirmed_edu_cn` (no own `.edu.cn` intl fee schedule indexed after 2 passes) | **10** | TMU, QHU, UTibet, PUMC, CDUTCM, XTU, CDUT, SWPU, PPSUC, CCMusic |
| **Total** | **30** | |

*(Combined Wave H + Wave I + Wave K + Wave L + Wave M coverage: **150 unique universities**, **78 `verified_edu_cn`**, **41 `partial_edu_cn`**, **30 `unconfirmed_edu_cn` + 1 `unconfirmed_main_campus_edu_cn` [HIT]**.)*

## Key Observed Patterns (Verified `.edu.cn` Subset)

- **Application fee (CNY)**: Spans **`400 – 800`** across the 17 Wave M institutions with official `.edu.cn` confirmations (`400`: SHOU, ZJNU, CFAU non-deg; `450`: SHUTCM UG/non-deg; `480`: CAD degree; `500`: NJMU, TUTCM, SUS, TGU, SXU, HQU, SHCM UG, CAD 2+2; `600`: NJUCM, CFAU degree, SHCM grad; `800`: SHUTCM grad, GZUCM, CAA, CAFA, CCOM).
- **Standard Bachelor tuition (CNY/yr)**: Broad split by discipline — regional/comprehensive/ocean **`12,800 – 28,000`** (`NXU` `12,800`, `HQU` `14,000–28,000`, `ZJNU` `18,000`, `SHOU` `20,000–32,000`, `SXU` `20,000`, `SUS` `22,000–27,000`, `CFAU` `24,000`, `TGU` `25,000`), TCM/MBBS **`24,000 – 42,000`** (`NJUCM` `24,000`, `GZUCM` `25,000`, `TUTCM` `25,000/37,000`, `SHUTCM` `28,000/42,000`, `NJMU` `30,000/34,000`, `SHZU` `30,000`, `GZHMU` `40,000`), and elite art/drama/music conservatories **`32,000 – 52,000`** (`SHCM` `32,000`, `CAD` `36,000`, `CCOM` `38,000` ref, `CAA`/`CAFA` `52,000`).
- **Standard Master tuition (CNY/yr)**: Verified range **`16,000 – 60,000`** (`NXU` `16,000`, `HQU` `19,000`, `SXU` `22,000`, `ZJNU` `22,800–26,800` incl ins, `CFAU` `25,000/30,000`, `SHOU` `25,000/31,000`, `GZHMU` `30,000`, `TGU` `30,000–34,000`, `NJUCM`/`GZUCM` `32,000`, `NJMU` `30,000–35,000`, `TUTCM` `31,000/41,000`, `SHUTCM` `34,000/51,000`, `SHCM` `40,000`, `CAD` `42,000`, `CAA`/`CAFA` `60,000`).
- **Standard PhD tuition (CNY/yr)**: Verified range **`16,000 – 68,000`** (`NXU` `16,000–18,000`, `SXU` `24,000`, `HQU` `25,000`, `ZJNU` `25,800–27,800` incl ins, `GZHMU` `30,000`, `CFAU` `32,000`, `SHOU` `28,000/35,000`, `NJMU`/`GZUCM`/`TGU` `38,000`, `NJUCM` `40,000`, `TUTCM` `43,000/53,000`, `CAD` `46,000`, `SHCM`/`CCOM` `48,000`, `SHUTCM` `50,000/60,000`, `CAA`/`CAFA` `68,000`).
- **On-campus dormitory**: Very affordable in inland/coastal second-tier cities (`HQU` quad `1,300/yr`, `SXU` `300/mo`, `ZJNU` `300–600/mo`, `GZHMU` `4,000–6,000/yr`, `TGU` `2,100–3,100/sem`, `NXU` `3,000–7,200/sem`, `NJMU` `6,000–12,000/yr`, `NJUCM` `8,000/yr`, `SHOU` `3,300–6,600/sem`), rising to **`40 – 140/day`** or **`16,800/yr`** in Beijing/Shanghai/Hangzhou conservatories and art academies (`SHCM` `40/day`, `CCOM`/`CAD` `60/day`, `CFAU` `50–80/day`, `CAFA` `80–140/day`, `CAA` Liangzhu double `16,800/yr`).

## Verified `.edu.cn` Quick Reference Table

| # | Univ | Tier | Bachelor (CNY/yr) | Master (CNY/yr) | PhD (CNY/yr) | App Fee | Dorm (CNY) | Status | Official URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 121 | TMU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.tmu.edu.cn/` |
| 122 | NXU | 211/DFC | 12,800 | 16,000 | 16,000-18,000 | Unconfirmed | 3,000-7,200/sem | partial | `https://hzjl.nxu.edu.cn/lxnd/xljy.htm` |
| 123 | QHU | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://wsb1.qhu.edu.cn/lxqd/zsjz.htm` |
| 124 | SHZU | 211/DFC | 30,000 (med UG) | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | partial | `https://www.shzu.edu.cn/` |
| 125 | UTibet | 211/DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://gjc.utibet.edu.cn/info/1061/1441.htm` |
| 126 | PUMC | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://mdadmission.pumc.edu.cn/mdweb/site!index` |
| 127 | NJMU | DFC | 30k (CN); 34k (EN MBBS) | 30k (MPH); 35k (other) | 38,000 | 500 | 6,000-12,000/yr | verified | `https://xxgk.njmu.edu.cn/zsks/` |
| 128 | GZHMU | DFC | 40,000 (EN MBBS) | 30,000 | 30,000 | Unconfirmed | 4,000-6,000/yr | partial | `https://fao.gzhmu.edu.cn/lxgy/zsjz.htm` |
| 129 | SHUTCM | DFC | 28k (CN); 42k (EN) | 34k (CN); 51k (EN/JP) | 50k (CN); 60k (EN/JP) | 450 / 800 | 400-1,600/mo/room | verified | `https://iec.shutcm.edu.cn/en/` |
| 130 | NJUCM | DFC | 24,000 | 32,000 | 40,000 | 600 | 8,000/yr/bed | verified | `https://english.njucm.edu.cn/5128/list.htm` |
| 131 | TUTCM | DFC | 25k (CN); 37k (EN) | 31k (CN); 41k (EN) | 43k (CN); 53k (EN) | 500 | Unconfirmed | partial | `https://iec.tjutcm.edu.cn/` |
| 132 | GZUCM | DFC | 25,000 (CN TCM) | 32,000 | 38,000 | 800 | 7,500-16,000/yr | verified | `https://studyoverseas.gzucm.edu.cn/zsgz/gjzs.htm` |
| 133 | CDUTCM | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://zyd.cdutcm.edu.cn/gjjyxy/zsxx/wjxs/content_138726` |
| 134 | SUS | DFC | 22,000-27,000 | ~25,000 (12.5k/sem ref) | Unconfirmed | 500 / $80 | 6,500/sem | partial | `https://admission.sus.edu.cn/` |
| 135 | SHOU | DFC | 20k (CN); 26k (EN); 32k (joint) | 25k (CN); 31k (EN) | 28k (CN); 35k (EN) | 400 | 3,300-6,600/sem | verified | `https://ieo.shou.edu.cn/18223/list.htm` |
| 136 | TGU | DFC | 25,000 | 30,000 (34k art/SE) | 38,000 | 500 | 2,100-3,100/sem | verified | `https://en.tiangong.edu.cn/5681/list.htm` |
| 137 | SXU | DFC | 20,000 | 22,000 | 24,000 | 500 | 300/mo (triple ref) | verified | `https://siee.sxu.edu.cn/` |
| 138 | XTU | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://gjjlc.xtu.edu.cn/` |
| 139 | CDUT | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://cie.cdut.edu.cn/` |
| 140 | SWPU | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.swpu.edu.cn/oice/info/1233/3691.htm` |
| 141 | CFAU | DFC | 24,000 | 25k (CN); 30k (EN) | 32,000 (CN) | 600 / 400 | 50-80/person/day | verified | `https://eniss.cfau.edu.cn/` |
| 142 | PPSUC | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://en.ppsuc.edu.cn/Study_at_PPSUC/International_Students.htm` |
| 143 | CAA | DFC | 52,000 | 60,000 | 68,000 | 800 | 16,800/yr (Liangzhu) | verified | `https://admission.caa.edu.cn/` |
| 144 | CAFA | DFC | 52,000 | 60,000 | 68,000 | 800 | 80-140/day (found.) | verified | `https://www.cafa.edu.cn/library/dynamic.images/info/2025111215244501.pdf` |
| 145 | CAD | DFC | 36,000 | 42,000 | 46,000 | 480 / 500 | 60/bed/day (6,660/sem) | verified | `https://www.chntheatre.edu.cn/cn/recruit/liuxue.html` |
| 146 | CCOM | DFC | 38,000 (prior ref) | Unconfirmed | 48,000 (prior ref) | 800 (ref) | 60/person/day (ref) | partial | `https://liuxue.ccom.edu.cn/` |
| 147 | CCMusic | DFC | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://gjjl.ccmusic.edu.cn/lxs/index.htm` |
| 148 | SHCM | DFC | 32,000 | 40,000 | 48,000 | 500 / 600 | 40/person/day | verified | `https://www.shcmusic.edu.cn/1659/` |
| 149 | ZJNU | Prov (ARWU 501) | 18k (18.8k incl ins) | 22.8k-26.8k (incl ins) | 25.8k-27.8k (incl ins) | 400 | 300-600/mo | verified | `https://iso.zjnu.edu.cn/` |
| 150 | HQU | Prov (THE 1201) | 14,000-28,000 | 19,000 | 25,000 | 500 | 1,300-12,000/yr | verified | `https://www.hqu.edu.cn/` |

## Follow-Up Needed Before Importing Into `content/data/*.json`

1. **Direct PDF/browser check for the 10 unconfirmed portals**: `TMU` (`mch.tmu.edu.cn` / `tmu.edu.cn`), `QHU` (`wsb1.qhu.edu.cn`), `UTibet` (`gjc.utibet.edu.cn` / `gjc.xzu.edu.cn`), `PUMC` (`mdadmission.pumc.edu.cn` — verify whether regular intl self-funded tracks exist), `CDUTCM` (`zyd.cdutcm.edu.cn`), `XTU` (`gjjlc.xtu.edu.cn` / `xtu.at0086.cn`), `CDUT` (`cie.cdut.edu.cn` / `cdut.at0086.cn`), `SWPU` (`swpu.edu.cn/oice` / `swpu.17gz.org`), `PPSUC` (`en.ppsuc.edu.cn` — MPS academy; confirm if degree tracks are closed to self-funded intl applicants), `CCMusic` (`gjjl.ccmusic.edu.cn`).
2. **Fill remaining `Unconfirmed` cells on the 6 partial portals**: `NXU` (app fee), `SHZU` (non-medical UG, M, PhD, app fee, intl dorm), `GZHMU` (app fee), `TUTCM` (on-campus dorm), `SUS` (exact M & PhD degree rates), `CCOM` (latest UG/M/PhD rates & dorm confirmation).
3. **Housing & fee caveats**: `CAFA` degree-student on-campus housing is heavily restricted (80-140/day rate reflects foundation/limited stock). `ZJNU` published tuition bundles include mandatory 1,000 CNY/yr insurance. `SHUTCM` Huatuo/Wanping dorm rates are **per room/month** (not per bed for doubles) with utilities/AC lease extra.
