# Wave P (Part 2) — Rank 276–305 Chinese Universities Live Official Tuition & Fee Audit (2026-12-23)

- **Branch / Worktree**: `codex/wave-p-100pct-tuition-1100-schol-20261223` (isolated patch worktree; parent repo, `content/data/*.json`, and `src/` untouched)
- **Check Date**: `2026-12-23`
- **Machine-Readable Data**: [`wave-p-uni276-305-tuition-live-20261223.csv`](./wave-p-uni276-305-tuition-live-20261223.csv)
- **Scope**: Final **30** previously unaudited universities from `content/data/universities.json` (305 total), completing **305 / 305 (100.0%)** live official tuition audit coverage across Waves H–P!
  - Prior 8 CSVs (`wave-{h,i,k,l,m,n,o}-*-tuition-live-*.csv`): **245** unique entries (note: 4 `moe-*` entries with empty `name.en` — `moe-4111010025` CCMU, `moe-4111010029` CUPES, `moe-4111011417` BUU, `moe-4131010262` SUMHS — were already covered in `wave-o-uni213-245-tuition-live-20261223.csv` as #238, #239, #242, #243, leaving **60** truly uncovered universities).
  - Uncovered sorted ascending by `u.slug`:
    - Wave P Part 1 (`.slice(0, 30)`, Ranks 246–275): `moe-4131012044` → `shanxi-university-of-chinese-medicine`
    - **Wave P Part 2 (`.slice(30)`, Ranks 276–305, this file)**: **`shenyang-aerospace-university` → `zhejiang-university-of-finance-and-economics`**

## Methodology & Strict Integrity Rule

1. Queries were executed via `search_web` targeting each institution's own official `.edu.cn` domain (or `.edu.mo` for Macao SAR `University of Macau`) in English and Chinese (`学费 报名费 住宿费 国际学生 留学生`), with Pass 2 and surgical Pass 3 follow-ups for missing degree tiers, application fees, and dorm rates.
2. **Only figures directly supported by that institution's own official domain citations** populate numeric CSV cells. Domestic/HK-MO-TW fees (`SICNU` domestic PhD `9k–10k`, `USST` domestic PhD `9k–20k` & dorm `550–1,200/yr`, `XZHMU` HK/MO/TW PG `8k/10k`, `XJAU` domestic Sino-UK/JV `18k–19k` & dorm `600–1,000/yr`), standalone Sino-foreign JV sub-colleges (`USST` SBC `100k`), and third-party-only / OSS-hosted figures (`wentchina.com`, `cucas.cn`, `admissions.cn`, `uverdia.com`, `besteduchina.com`, `globaladmissions.com`, `elic.com.cn`, `aliyuncs.com`, `hhkaobo.com`, `scribd.com`, `sicas.com.cn`, `sicas.cn`, `cuesc.com`, `studyinzhejiang.net`, `asiascholar.org`, `sangenbd.com`, `edurank.org`, `csca.app`, `okakaye.com`) are strictly excluded from numeric cells and noted in `notes` only.
3. **Currency note**: `University of Macau` (`um.edu.mo`, SAR) publishes non-local tuition and fees in **MOP** (explicitly prefixed `MOP` in CSV cells, matching the Wave O Part 2 `HKD` convention).

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all 5 numeric fields backed by own `.edu.cn`/`.edu.mo`) | **13** | SAU, SMU, UJN, UM (`MOP`), UNNC, WMU, WZU, XAUT, XJNU, XZHMU, ZAFU, ZSTU, ZUFE |
| `partial_edu_cn` (some own-domain cells verified, others `Unconfirmed`) | **11** | SYNU, SYPHU, SZTU, SICNU, USST, WKU, WTU, WUST, YU, YNNU, ZCMU |
| `unconfirmed_edu_cn` (no own-domain intl fee table indexed after 2–3 passes) | **6** | SCFAI, SISU, TJUFE, XJAU, YTU, YNUFE |
| **Total** | **30** | |

## Key Observed Patterns (Verified Official Subset)

- **Application fee**:
  - Mainland `.edu.cn`: **`0 – 800 CNY`** (`0`: UNNC; `150–250`: YNNU; `200`: SZTU; `300`: ZSTU; `400`: SYPHU, UJN, WKU, WMU PG, WZU non-deg, XAUT, XJNU, XZHMU UG reg, USST lang; `500`: ZUFE; `600`: WMU UG reg, ZAFU, ZCMU; `700`: SAU; `800`: SYNU, SMU, USST deg, WZU deg, YU).
  - Macao SAR (`UM`): **`MOP 200 – 300`** (`MOP 200` PG foreign / `MOP 250` PG Mainland & UG exam / `MOP 300` UG direct).
- **Bachelor tuition (per year)**:
  - Mainland public non-medical: **`15,000 – 38,000 CNY`** (`SYNU` `15k–16k`, `SICNU` `15k`, `XAUT` `15k–18k`, `XJNU` `15k–18k`, `YNNU` `15k`, `ZSTU` `15k–22k`, `UJN` `16k–24k`, `SAU` `18k`, `WZU` `18k–20k`, `ZUFE` `18k–19k`, `ZAFU` `20k`, `SZTU` `24k–38k`).
  - Mainland medical/pharmacy: **`17,000 – 50,000 CNY`** (`ZCMU` `17k–25k`, `WMU` `20k / 33k EN MBBS-BDS`, `SYPHU` `22k–25k`, `XZHMU` `33k EN MBBS`, `SMU` `50k EN MBBS/BDS`).
  - Sino-foreign JV: `WKU` `88,000`, `UNNC` `120,000`.
  - Macao SAR: `UM` `MOP 122,600/yr` (`490,400` / 4 yrs).
- **Master tuition (per year)**:
  - Mainland public: **`16,500 – 45,000 CNY`** (`XAUT` `16.5k–21k`, `SICNU` `18k`, `SAU` `20k`, `WZU` `20k–22k`, `WTU` `20k–25k`, `UJN` `20k–26k`, `ZUFE` `20k–22k`, `WUST` `22k EN`, `ZAFU` `22k`, `XJNU` `25k–28k`, `ZSTU` `25k`, `SYPHU` `33k–45k`, `XZHMU` `36k`, `WMU` `42k`, `SMU` `45k`).
  - Sino-foreign JV: `WKU` `110k–180k` (program total), `UNNC` `130,000/yr` (`MSc IB SCM 150k`, `MBA 200k total`).
  - Macao SAR: `UM` `MOP 87,000–108,750/yr` (`174k–217.5k` / 2 yrs).
- **PhD tuition (per year)**:
  - Mainland public: **`22,000 – 50,000 CNY`** (`WUST` `22k EN`, `ZAFU` `22k`, `SAU` `26k EN`, `UJN` `26k–32k`, `WZU` `27k`, `XAUT` `28k`, `XJNU` `30k–33k`, `ZSTU` `30k`, `ZUFE` `30k`, `SYPHU` `33k–45k`, `XZHMU` `40k`, `SMU` `50k`, `WMU` `50k`).
  - Sino-foreign JV: `UNNC` `130,000/yr`.
  - Macao SAR: `UM` `MOP 37,500/yr` (`150,000` / 4 yrs).
- **On-campus dormitory**:
  - Mainland public: **`1,800 – 24,000 CNY/yr`** (`YNNU` `1.8k–2.7k`, `WTU` `2.4k`, `YU` `2.4k–4.8k`, `ZUFE` `2.67k–8k`, `WZU` `2.9k–4k`, `WUST` `3.6k`, `WMU` `4.4k`, `UJN` `4.5k–15k`, `XZHMU` `4.6k–4.8k`, `XJNU` `5k`, `SMU` `5k–9k`, `ZSTU` `5.4k`, `ZAFU` `5.76k / 700–1,000/mo`, `SICNU` `6k`, `SYNU` `12k–24k`, `SZTU` `16k`; monthly rates `XAUT` `400–600/mo`, `SAU` `600–1,200/mo`).
  - Sino-foreign JV: `UNNC` `11,000–20,000/yr`.
  - Macao SAR (`UM`): `MOP 16,500` (UG RC); `MOP 11,800–25,800/yr` (PGH).

## Quick Reference Table

| # | Univ | Tier | Bachelor | Master | PhD | App Fee | Dorm | Status | Official URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 276 | SAU | Prov Aero/Eng | 18,000 (EN) | 20,000 (EN) | 26,000 (EN) | 700 | 600-1,200/mo | verified | `https://en.sau.edu.cn/` |
| 277 | SYNU | Prov Key Normal | 15k-16k | Unconfirmed | Unconfirmed | 800 | 12k-24k/yr | partial | `https://cie.synu.edu.cn/zsjz/list.htm` |
| 278 | SYPHU | Prov Pharmacy | 22k-25k | 33k-45k | 33k-45k | 400 | Unconfirmed | partial | `https://iso.syphu.edu.cn/` |
| 279 | SZTU | Mun Applied Eng | 24k-38k | Unconfirmed | Unconfirmed | 200 | 16,000/yr | partial | `https://english.sztu.edu.cn/INTERNATIONAL_STUDENTS/Degree_Program1/Admission.htm` |
| 280 | SCFAI | Fine Arts | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.scfai.edu.cn/gjjl/` |
| 281 | SISU | Prov Languages | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.sisu.edu.cn/` |
| 282 | SICNU | Prov Key Normal | 15,000 | 18,000 | Unconfirmed | Unconfirmed | 6,000/yr | partial | `https://iso.sicnu.edu.cn/` |
| 283 | SMU | Prov Medical | 50,000 (EN) | 45,000 | 50,000 | 800 | 5k-9k/yr | verified | `https://istudy.smu.edu.cn/pc_en/` |
| 284 | TJUFE | Mun Fin/Econ | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://iso.tjufe.edu.cn/` |
| 285 | UJN | Prov Key Comp | 16k-24k | 20k-26k | 26k-32k | 400 | 4.5k-15k/yr | verified | `https://isao.ujn.edu.cn/` |
| 286 | UM | Macao Public | MOP 122.6k/yr | MOP 87k-108.8k/yr | MOP 37.5k/yr | MOP 200-300 | MOP 11.8k-25.8k/yr | verified | `https://grs.um.edu.mo/index.php/prospective-students/master-postgraduate-certificate-diploma-programmes/` |
| 287 | UNNC | Sino-Foreign JV | 120,000 | 130,000 | 130,000 | 0 | 11k-20k/yr | verified | `https://www.nottingham.edu.cn/` |
| 288 | USST | Mun Key Eng | Unconfirmed | Unconfirmed | Unconfirmed | 800 | Unconfirmed | partial | `https://iso.usst.edu.cn/` |
| 289 | WKU | Sino-Foreign JV | 88,000 | 110k-180k/prog | Unconfirmed | 400 | Unconfirmed | partial | `https://admission.wku.edu.cn/en/internationalstudents` |
| 290 | WMU | Prov Key Medical | 20k; 33k EN | 42,000 | 50,000 | 400 / 600 | 4,400/yr | verified | `https://sis.wmu.edu.cn/en/` |
| 291 | WZU | Prov Key Comp | 18k-20k | 20k-22k | 27,000 | 800 / 400 | 2.9k-4k/yr | verified | `https://cic.wzu.edu.cn/` |
| 292 | WTU | Prov Textile/Eng | Unconfirmed | 20k-25k | Unconfirmed | Unconfirmed | 2,400/yr | partial | `https://iec.wtu.edu.cn/info/1060/4502.htm` |
| 293 | WUST | Prov Key Eng | Unconfirmed | 22,000 (EN) | 22,000 (EN) | Unconfirmed | 3,600/yr | partial | `https://en.wust.edu.cn/About1/Overview.htm` |
| 294 | XAUT | Prov Key Eng | 15k-18k | 16.5k-21k | 28,000 | 400 | 400-600/mo | verified | `https://oice.xaut.edu.cn/lhlxs/zsjz_br_Admissions.htm` |
| 295 | XJAU | Reg Key Agri | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://cie.xjau.edu.cn/2026/0319/c1288a113905/pagem.htm` |
| 296 | XJNU | Reg Key Normal | 15k-18k | 25k-28k | 30k-33k | 400 | 5,000/yr | verified | `https://gjc.xjnu.edu.cn/info/1211/2171.htm` |
| 297 | XZHMU | Prov Key Medical | 33,000 (EN) | 36,000 | 40,000 | 400 (UG) | 4.6k-4.8k/yr | verified | `https://gjjy.xzhmu.edu.cn/info/1010/2412.htm` |
| 298 | YU | Prov Key Comp | Unconfirmed | Unconfirmed | Unconfirmed | 800 | 2.4k-4.8k/yr | partial | `https://english.yangtzeu.edu.cn/__local/B/51/C0/856061AE5D14793B86CB5604ADF_AFA65F71_17637D5.pdf` |
| 299 | YTU | Prov Key Comp | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://web.ytu.edu.cn/egjjlxy/Admissions.htm` |
| 300 | YNNU | Prov Key Normal | 15,000 (arts) | Unconfirmed | Unconfirmed | 150-250 | 1.8k-2.7k/yr | partial | `https://www.ynnu.edu.cn/` |
| 301 | YNUFE | Prov Fin/Econ | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.ynufe.edu.cn/__local/4/E5/12/54FC29EDC7F61029118F35ACD24_ED2591FF_2EEB4.pdf` |
| 302 | ZAFU | Prov Agri/Forest | 20,000 | 22,000 | 22,000 | 600 | 5,760/yr; 700-1k/mo | verified | `https://iec.zafu.edu.cn/info/1038/6702.htm` |
| 303 | ZCMU | Prov TCM/Med | 17k-25k | Unconfirmed | Unconfirmed | 600 | Unconfirmed | partial | `https://iec.zcmu.edu.cn/` |
| 304 | ZSTU | Prov Key Eng | 15k-22k | 25,000 | 30,000 | 300 | 5,400/yr | verified | `https://admission.zstu.edu.cn/en` |
| 305 | ZUFE | Prov Fin/Econ | 18k-19k | 20k-22k | 30,000 | 500 | 2.67k-8k/yr | verified | `https://iso.zufe.edu.cn/` |
