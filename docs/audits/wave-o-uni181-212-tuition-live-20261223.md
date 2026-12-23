# Wave O (Part 1) — Rank 181–212 Universities Live `.edu.cn` / `.edu.hk` Tuition & Fee Audit (2026-12-23)

- **Branch / Worktree**: `codex/wave-o-live-enrichment-20261223` (isolated patch worktree; parent repo, `content/data/*.json`, and `src/` untouched)
- **Check Date**: `2026-12-23`
- **Machine-Readable Data**: [`wave-o-uni181-212-tuition-live-20261223.csv`](./wave-o-uni181-212-tuition-live-20261223.csv)
- **Selection Rule**: Collected all 180 unique normalized `university` names from `wave-{h,i,k,l,m,n}-*-tuition-live-*.csv`, verified zero exact-name or domain overlap against `content/data/universities.json` (305 total → **125 remaining**), sorted remaining ascending by `u.slug`, and audited **`.slice(0, 32)`** (**Ranks 181–212**: `anhui-medical-university` through `harbin-medical-university`). (`uni-tuition-live-o2` owns `.slice(32, 65)`.)

## Methodology & Strict Integrity Rule

1. Queries were executed via `search_web` against each institution's own official `.edu.cn` (or `.edu.hk` for `CityUHK`) domain in Chinese and English (`国际学生 留学生 学费 报名费 住宿费 tuition fee 2025 OR 2026`), followed by targeted Pass 2 and surgical Pass 3 follow-ups for missing tiers, application fees, and dorm rates.
2. **Only figures directly supported by that institution's own `.edu.cn` / `.edu.hk` citations** appear in numeric CSV cells. Domestic-only rates (e.g., `ECUPL` domestic dorm `1,200/yr`, `GDMU` domestic PhD `8k/20k`, `GLUT` domestic PhD `10k`, `GDPU` domestic UG `6,960`, `CityUHK` local UGC UG `HKD 44.5k/47k/49.5k`) are explicitly excluded.
3. Third-party aggregators (`admissions.cn`, `cucas.cn`, `sicas.cn`, `sicas.com.cn`, `csca.app`, `wentchina.com`, `uverdia.com`, `elic.com.cn`, `globaladmissions.com`, `eastjuntai.com`, `besteduchina.com`, `crosslineedu.com`, `campuschina.pk`, `yuelu.tech`, `medicalsh.com`, `chinaschooling.com`, `careers360.com`, `dxsbb.com`, `scribd.com`, `myblessing.net`, `china-admissions.com`, `studyingba.com`) and partner university notices (`kookmin.ac.kr` for `DLUFL`) are **excluded from numeric cells**, with indicative context isolated in `notes` only.
4. **Currency & entity disambiguation**:
   - `CityUHK` (`cityu.edu.hk`, Rank 194, QS 52 / THE 70) is billed in **`HKD`**, not CNY; every numeric cell carries an explicit `HKD ` prefix and uses status `verified_edu_hk`.
   - `BNBU` (`bnbu.edu.cn`, Rank 183) is the renamed Beijing Normal–Hong Kong Baptist University (formerly UIC).
   - `GMU` (`gmc.edu.cn`, Guizhou Medical Univ., Rank 209) is distinct from `GLMU` (#167) and `GZMU` (#128).
   - `GXMU` (`gxmu.edu.cn`, Guangxi Medical Univ., Rank 203) is distinct from `GXMZU` (`gxmzu.edu.cn`, Rank 204); search results conflating the two were rejected.
   - `GDOU` (`gdou.edu.cn`, Rank 201) results referencing `jou.edu.cn` (Jiangsu Ocean Univ.) were rejected.

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all 5 numeric fields backed by own `.edu.cn`) | **8** | BNBU, CUST, CJLU, CMU, FJMU, GZArts, GMU, HainNU |
| `verified_edu_hk` (all 5 numeric fields backed by own `.edu.hk`, **HKD**) | **1** | CityUHK |
| `partial_edu_cn` (some own `.edu.cn` cells verified, others `Unconfirmed`) | **13** | AHMU, BIPT, BWU, CUIT, DLUFL, DUFE, ECUPL, FJNU, GDMU, GXMZU, GXTCMU, GUET, GLUT |
| `unconfirmed_edu_cn` (no own `.edu.cn` numeric fee schedule indexed) | **10** | CUEB, CSUST, CQMU, CQNU, CTBU, GDOU, GDPU, GXMU, GZNU, HRBMU |
| **Total** | **32** | |

*(Slice range: `anhui-medical-university` [181] → `harbin-medical-university` [212].)*

## Key Observed Patterns (Own-Domain Verified Subset)

- **Mainland application / registration fee (CNY)**: **`300 – 1,000`** across 16 mainland institutions with own `.edu.cn` confirmations (`300`: CJLU, GXMZU; `350`: GLUT legacy; `400`: BNBU PG, BWU, CUST, DLUFL reg, ECUPL, FJNU reg; `500`: BIPT, GDMU, GZArts, HainNU; `650`: GMU; `800`: CMU, DUFE CN, FJMU; `1,000`: DUFE EN). Hong Kong `CityUHK`: **`HKD 600`** non-local UG.
- **Bachelor tuition (CNY/yr, mainland public)**:
  - Non-medical / non-art: **`12,000 – 30,000`** (`GXMZU` `12k–18k`, `GLUT` `13.8k CN`, `GUET` `14k CN / 17k EN`, `FJNU` `15k–19k`, `CJLU` `15k–18k`, `HainNU` `16k–20k`, `CUST` `16.8k–17k`, `BIPT` `18k–20k`, `BWU` `18k`, `DUFE` `19k–21k`, `ECUPL` `24k CN / 30k EN`, `CUIT` historical license `25k–28k`).
  - Medical / MBBS / BDS: **`15,000 – 40,000`** (`GMU` `15k–25k CN clinical / 18k pharm`, `GDMU` `20k`, `AHMU` `31.2k EN MBBS`, `FJMU` `32k CN / 35k EN MBBS-BDS`, `CMU` `32k CN / 40k EN MBBS-BDS`).
  - Fine Arts flagship: **`38,000`** (`GZArts`).
  - Sino-foreign JV: **`110,000` std / `132,000` music perf** (`BNBU`).
  - Hong Kong UGC: **`HKD 240,000`** non-local std (`CityUHK`).
- **Master tuition (CNY/yr, mainland public)**: **`18,000 – 50,000`** (`GUET` `18k`, `HainNU` `18k–22k`, `CUST` `18.8k–22.8k`, `FJNU` `21k–27k`, `CJLU` `22k–25k`, `BIPT` `23k–25k`, `BWU` `24k`, `DUFE` `25k CN / 35k EN`, `GMU` `28k`, `ECUPL` `28k CN / 38k EN`, `GLUT` legacy `28k–36k`, `FJMU` `35k CN / 38k EN`, `GZArts` `44k`, `CMU` `50k`), vs **`90,000 – 170,000`** at `BNBU` and **`HKD 11,800–13,400+/credit`** (self-financed TPg) at `CityUHK`.
- **PhD tuition (CNY/yr, mainland public)**: **`20,000 – 68,000`** (`HainNU` `20k`, `GUET` `25k`, `CUST` `29k`, `CJLU` `30k`, `GMU` `32k`, `ECUPL` `34k CN / 50k EN`, `DUFE` `38k CN / 48k EN`, `FJMU` `42k CN / 45k EN`, `CMU` `60k`, `GZArts` `68k`), vs **`90,000` FT / `45,000` PT** at `BNBU` and **`HKD 46,992` (UGC) / `HKD 93,984` (self-fin FT)** at `CityUHK`.
- **On-campus dormitory (mainland)**: **`1,300 – 16,800/yr`** (`FJNU` `1.3k/yr`, `GXTCMU` Xianhu 6-bed `1.3k/yr` / Mingxiu `500–900/bed/mo`, `GUET` `1.5k–9k/yr`, `GMU` `2k–4k/yr`, `CJLU` `2.8k–4.5k/yr`, `GLUT` `3k–8k/yr`, `GXMZU` `3k–12k/yr`, `BNBU` `3.5k–6.4k/yr`, `FJMU`/`HainNU` `4k/yr`, `GDMU` `6k/yr`, `BIPT` `7.25k/yr` excl. holidays, `GZArts` `9k–15k/yr`, `CUST` `9.6k–16.8k/yr`, `CMU` `11k/yr` single, `BWU` `40/day`). Hong Kong `CityUHK`: **`HKD 20,800/res yr`** non-local UG hall.

## Quick Reference Table

| # | Univ | Tier | Bachelor | Master | PhD | App Fee | Dorm | Status | Official URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 181 | AHMU | Prov Medical | 31,200 (EN MBBS) | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | partial | `https://gjy.ahmu.edu.cn/2025/1126/c6038a193883/page.htm` |
| 182 | BIPT | Mun Applied | 18k / 20k | 23k / 25k | Unconfirmed | 500 | 7,250/yr | partial | `https://www.bipt.edu.cn/pub/gjjl/gg/6ae59c2994f14fec8828e3cc0ae496c4.htm` |
| 183 | BNBU | Sino-Foreign JV | 110k; 132k music | 90k-170k | 90k FT; 45k PT | 400 (PG) | 3,500-6,400/yr | verified | `https://www.bnbu.edu.cn/` |
| 184 | BWU | Mun Logistics | 18,000 | 24,000 | Unconfirmed | 400 | 40/day/person | partial | `https://is.bwu.edu.cn/list.jsp?urltype=tree.TreeTempUrl&wbtreeid=1024` |
| 185 | CUEB | Mun Fin/Econ | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://sie.cueb.edu.cn/` |
| 186 | CUST | Prov Key Optics | 16.8k-17k | 18.8k / 22.8k | 29,000 | 400 | 9,600-16,800/yr | verified | `https://sie.cust.edu.cn/` |
| 187 | CSUST | Prov Key Eng | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.csust.edu.cn/gjxy/ywbwz/Admission/International_Students.htm` |
| 188 | CUIT | Prov Applied IT | 25k / 28k (license) | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | partial | `https://gjjl.cuit.edu.cn/info/1051/2884.htm` |
| 189 | CJLU | Prov Key Metrology | 15k / 18k | 22k / 25k | 30,000 | 300 | 2,800-4,500/yr | verified | `https://iso.cjlu.edu.cn/` |
| 190 | CMU | Prov Medical | 32k CN; 40k EN | 50,000 | 60,000 | 800 | 11,000/yr | verified | `https://www.cmu.edu.cn/` |
| 191 | CQMU | Prov Medical | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.cqmu.edu.cn/` |
| 192 | CQNU | Prov Key Normal | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://international.cqnu.edu.cn/ywb/info/1376/1302.htm` |
| 193 | CTBU | Prov Fin/Econ | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://interoffice2014.ctbu.edu.cn/info/1031/4881.htm` |
| 194 | CityUHK | HK UGC (QS 52) | HKD 240,000 | HKD 11.8k-13.4k+/cr | HKD 46,992 / 93,984 | HKD 600 | HKD 20,800/yr | verified_hk | `https://www.cityu.edu.hk/` |
| 195 | DLUFL | Foreign Studies | Unconfirmed | Unconfirmed | Unconfirmed | 400 (reg) | Unconfirmed | partial | `https://scs.dlufl.edu.cn/gjzs/bksq.htm` |
| 196 | DUFE | Fin/Econ Flagship | 19k / 21k | 25k CN; 35k EN | 38k CN; 48k EN | 800 / 1,000 | Unconfirmed | partial | `https://www.dufe.edu.cn/` |
| 197 | ECUPL | Law Flagship | 24k CN; 30k EN | 28k CN; 38k EN | 34k CN; 50k EN | 400 | Unconfirmed | partial | `https://study.ecupl.edu.cn/` |
| 198 | FJMU | Prov Medical | 32k CN; 35k EN | 35k CN; 38k EN | 42k CN; 45k EN | 800 | 4,000/yr | verified | `https://oec.fjmu.edu.cn/` |
| 199 | FJNU | Prov Key Normal | 15k / 16k / 19k | 21k / 25k / 27k | Unconfirmed | 400 (reg) | 1,300/yr | partial | `https://iccs.fjnu.edu.cn/a6/21/c6596a435745/page.htm` |
| 200 | GDMU | Prov Medical | 20,000 | Unconfirmed | Unconfirmed | 500 | 6,000/yr | partial | `https://en.gdmu.edu.cn/info/1025/1265.htm` |
| 201 | GDOU | Prov Marine | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://iod.gdou.edu.cn/lxhd/zsjz.htm` |
| 202 | GDPU | Prov Pharmacy | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.gdpu.edu.cn/zsyjy/gjxszs.htm` |
| 203 | GXMU | Prov Medical | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.gxmu.edu.cn/` |
| 204 | GXMZU | Prov Key Ethnic | 12k / 15k / 18k | Unconfirmed | Unconfirmed | 300 | 3,000-12,000/yr | partial | `https://gjjy.gxmzu.edu.cn/lxmd/zsxx.htm` |
| 205 | GXTCMU | Prov TCM | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | 500-900/mo; 1,300/yr | partial | `https://www.gxtcmu.edu.cn/fie/zsjz/gxzyydx2023nlxszsjz/content_85510` |
| 206 | GZArts | Art/Design | 38,000 | 44,000 | 68,000 | 500 | 9,000-15,000/yr | verified | `https://wsc.gzarts.edu.cn/info/1497/3952.htm` |
| 207 | GUET | Prov Key IT | 14k CN; 17k EN | 18,000 | 25,000 | Unconfirmed | 1,500-9,000/yr | partial | `https://www.guet.edu.cn/_upload/article/files/53/8a/404dd4d949fd8139bd70861f7dd3/bc7bd8b8-55d6-426a-b4b8-1a2ee168941e.pdf` |
| 208 | GLUT | Prov Key Eng | 13,800 (CN) | 28k / 36k (legacy) | Unconfirmed | 350 | 3,000-8,000/yr | partial | `https://gj.glut.edu.cn/info/1072/3787.htm` |
| 209 | GMU | Prov Medical | 15k-25k; 18k pharm | 28,000 | 32,000 | 650 | 2,000-4,000/yr | verified | `https://soe.gmc.edu.cn/info/1008/1702.htm` |
| 210 | GZNU | Prov Key Normal | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://iso.gznu.edu.cn/` |
| 211 | HainNU | Prov Key Normal | 16k / 20k | 18k / 22k | 20,000 | 500 | 4,000/yr | verified | `https://webplus.hainnu.edu.cn/_s74/2025/1110/c1346a160843/page.psp` |
| 212 | HRBMU | Prov Medical | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://cie.hrbmu.edu.cn/info/1081/1901.htm` |

## Follow-Up Needed Before Importing Into `content/data/*.json`

1. **Direct browser/PDF checks for the 10 `unconfirmed_edu_cn` portals**: `CUEB` (`sie.cueb.edu.cn`), `CSUST` (`csust.edu.cn/gjxy`), `CQMU` (`lxs.cqmu.edu.cn`), `CQNU` (`foreignstudent.cqnu.edu.cn`), `CTBU` (`interoffice2014.ctbu.edu.cn`), `GDOU` (`iod.gdou.edu.cn`), `GDPU` (`gdpu.edu.cn/zsyjy`), `GXMU` (`gjy.gxmu.edu.cn` / `gxmu.at0086.cn`), `GZNU` (`sie.gznu.edu.cn` / `gznu.at0086.cn`), `HRBMU` (`cie.hrbmu.edu.cn` / `cwc.hrbmu.edu.cn`).
2. **Legacy notices requiring 2026 brochure refresh**: `CUIT` (`25k/28k` from historical fee license filing) and `GLUT` (`28k/36k` M & `350` reg from 1998 fee notice).
3. **Currency guard**: When importing `CityUHK` (#194), store currency as `HKD` explicitly rather than mixing into CNY numeric fields.
4. **Partial-row gaps**: `BNBU` (confirm direct UG app fee is CNY 0 on `bnbu.edu.cn`), `BIPT` & `BWU` (confirm no independent PhD intl track), `DUFE` & `ECUPL` (own-domain intl dorm rate), `FJNU` (self-funded PhD tuition), `GUET` (app fee on `guet.edu.cn`), `AHMU`/`DLUFL`/`GDMU`/`GXMZU`/`GXTCMU` (missing degree tiers & fees).
