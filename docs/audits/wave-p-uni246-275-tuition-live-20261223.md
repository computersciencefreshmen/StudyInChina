# Wave P (Part 1) — Rank 246–275 Chinese Universities Live Official Tuition & Fee Audit (2026-12-23)

- **Branch / Worktree**: `codex/wave-p-100pct-tuition-1100-schol-20261223` (isolated patch worktree; parent repo, `content/data/*.json`, and `src/` untouched)
- **Check Date**: `2026-12-23`
- **Machine-Readable Data**: [`wave-p-uni246-275-tuition-live-20261223.csv`](./wave-p-uni246-275-tuition-live-20261223.csv)
- **Scope**: 30 previously unaudited universities from `content/data/universities.json` (`305` total), computed by deduplicating all normalized `university` names from all 8 prior CSVs (`wave-{h,i,k,l,m,n,o}-*-tuition-live-*.csv`, `245` unique covered entries — accounting for the 4 empty `name.en` `moe-*` entries already audited in `wave-o-uni213-245-tuition-live-20261223.md`), sorting the remaining `60` uncovered universities ascending by `u.slug`, and taking **`.slice(0, 30)`** (**`moe-4131012044` → `shanxi-university-of-chinese-medicine`**, Ranks 246–275). Zero overlap with Waves H–O or Wave P Part 2 (`.slice(30)`, Ranks 276–305: `shenyang-aerospace-university` → `zhejiang-university-of-finance-and-economics`).

## Methodology & Strict Integrity Rule

1. Queries were executed via `search_web` targeting each institution's own official `.edu.cn` domain (or `shanghai.nyu.edu` for Sino-US JV **NYU Shanghai**) in Chinese and English (`学费 报名费 住宿费 国际学生 留学生`), with targeted Pass 2 follow-ups for missing degree tiers, application fees, and dorm rates.
2. **Only figures directly supported by that institution's own official domain citations** populate numeric CSV cells. Domestic fees (e.g., `SSPU` domestic M `~20k`, `NBT` domestic M `10k`/dorm `1,600`, `ZWU` domestic `32k–33k`/dorm `3,000`, `NCUT` domestic PhD app `200`), outbound foundation/prep programs (`NUA` `88k–128k`/app `500`, `USTS` `48k`/dorm `800–1,500`, `NUFE` `1+3` `45k–48k`/dorm `2,000`, `SUIBE` `guojibk.com` `75k`), and third-party-only figures (`dxsbb.com`, `eol.cn`, `wentchina.com`, `wanli.org`, `studyinzhejiang.net`, `besteduchina.com`, `chinaschooling.com`, `163.com`, `cucas.cn`, `sicas.com.cn`, `cuesc.com`, `studyflowx.com`, `digiedupro.com`, `konfuzius-institut-trier.de`, `elic.com.cn`, `scribd.com`, `guojibk.com`, `csca.app`, `intedustudyinchina.com`) are explicitly excluded from numeric cells and isolated in `notes` only.
3. **Currency & degree-authority notes**:
   - **NYU Shanghai** (`shanghai.nyu.edu`) bills tuition & application fees in **USD** (`USD` prefixed explicitly) and Jinyao Residence Hall housing in RMB/term.
   - **SSPU**, **NJIT**, and **SLUAF** have no independent PhD degree program for international students and are marked `N/A (no independent PhD)` in `phd_tuition_cny_yr`.

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all applicable numeric fields backed by own official domain) | **10** | SSPU, NJIT, NJTech, NTU, NEEPU, NWUPL, QUST, SDNU, SDUFE, SLUAF |
| `partial_edu_cn` (some own-domain cells verified, others `Unconfirmed`) | **16** | SBS, NYU Shanghai (`USD`/RMB), NUA, USTS, JIT, ZWU, ZJSRU, HZCU, NBT, NUFE, NCUT, SDJZU, SDUTCM, SUEP, SHUPL, SXTCM |
| `unconfirmed_edu_cn` (no own-domain intl fee table indexed after 2 passes) | **4** | SJQU, NAU, NWNU, SUIBE |
| **Total** | **30** | |

## Key Observed Patterns (Verified Official Subset)

- **Application fee**:
  - Mainland `.edu.cn`: **`300 – 800 CNY`** (`300`: JIT, NTU lang; `400`: NBT, NCUT, NEEPU, QUST, SDUFE, SLUAF, SHUPL; `415`: SDNU; `450` (+`350` reg): ZJSRU; `500`: USTS, NJIT, ZWU, NJTech, NWUPL; `600`: SSPU, NTU deg; `800`: SBS; `400–800`: NUFE).
  - Sino-US JV: `NYU Shanghai` **`USD 85`** (UG) / **`USD 120`** (PG).
- **Bachelor tuition (per year)**:
  - Mainland public non-medical: **`12,000 – 44,200 CNY`** (`JIT` `12k`, `NWUPL` `14k`, `SDNU` `14k–25.5k`, `NJIT`/`NJTech` `16k`, `SDUFE` `16k–44.2k`, `NTU` `16k–20k`, `QUST` `17k–20.5k`, `HZCU` `18k`, `NBT` `18k–20k`, `SDJZU` `18k–20k`, `NEEPU` `19k–24k`, `SBS` `20k–24k`, `SLUAF` `20k–26k`, `SSPU` `20k–27k`, `SHUPL` `21.5k–32k`, `NUA` `25k`, `SUEP` `25k–38k`, `ZWU` `26k` Brand EN, `NCUT` `29.6k` EN).
  - Mainland medical / TCM: `NTU` `22k` (other med) / `26k` (MBBS/dent), `SDUTCM` `23k`.
  - Mainland private: `ZJSRU` **`31,000 – 35,000 CNY`**.
  - Sino-US JV: `NYU Shanghai` **`USD 71,662`**.
- **Master tuition (per year)**:
  - Mainland public: **`18,000 – 69,000 CNY`** (`NWUPL` `18k`, `SDNU` `18.4k–30.7k`, `NEEPU` `20k–28k`, `QUST` `20.5k–24.6k`, `JIT`/`NJTech` `22k`, `USTS` `22k–30k`, `SDUFE` `22k–28k`, `NJIT`/`SDJZU` `24k`, `NCUT` `25k`, `NTU` `25k–30k`, `SSPU` `25k–34k`, `SHUPL` `25k–50k`, `SXTCM` `28k`, `SDUTCM` `30k`, `SBS` `40k`, `SLUAF` `69k` MF CN).
- **PhD tuition (per year)**:
  - Mainland public: **`21,200 – 38,000 CNY`** (`SDNU` `21.2k–35.6k`, `USTS` `22k–30k`, `NEEPU` `24k–32k`, `NWUPL` `26k`, `QUST` `26k–31.6k`, `NJTech` `28k`, `SDUFE` `30k`, `NTU` `30k–35k`, `SDUTCM`/`SUEP` `38k`).
- **On-campus dormitory**:
  - Mainland public annual: **`1,500 – 12,000 CNY/yr`** (`JIT` `1.5k`, `NJIT` `2k`, `NTU` `2k–6k`, `NEEPU` `2.4k`, `QUST` `2.4k–10k`, `NWUPL`/`SXTCM` `3k`, `HZCU` `3.2k`, `NBT` `3.2k–6.4k`, `SUEP` `3.5k–4.5k`, `ZJSRU` `3.6k` double, `NJTech` `2k–8k`, `SDUTCM` `4k–8k`, `SDJZU` `5k–12k`, `NUA` `6k`, `USTS` `6k–9k`, `SBS` `8.4k–11.2k`).
  - Monthly/semester/daily: `SDUFE` `700–1,600/mo`, `ZWU` `1,050–1,500/mo`, `SLUAF` `4k–12.6k/6mo`, `NCUT` `4,125–11,000/sem`, `SDNU` `5k–10k/sem`, `NYU Shanghai` `18,250–47,433/term`, `SHUPL` `30/day`, `SSPU` `40/bed/day`.

## Quick Reference Table

| # | Univ | Tier | Bachelor | Master | PhD | App Fee | Dorm | Status | Official URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 246 | SSPU | Mun Applied Eng | 20k-27k | 25k-34k | N/A | 600 | 40/bed/day | verified | `https://lxs.sspu.edu.cn/zsxx/list.htm` |
| 247 | SBS | Mun Bus/Econ | 20k CN; 24k EN | 40k CN | Unconfirmed | 800 | 8.4k-11.2k/yr | partial | `https://iec.sbs.edu.cn/Web/List/28` |
| 248 | SJQU | Private Applied | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.gench.edu.cn/lxsjy/list.htm` |
| 249 | NYU Shanghai | Sino-US JV | USD 71,662 | Unconfirmed | Unconfirmed | USD 85 / 120 | 18,250-47,433/term | partial | `https://shanghai.nyu.edu/` |
| 250 | NUA | Arts Flagship | 25,000 | Unconfirmed | Unconfirmed | Unconfirmed | 6,000/yr | partial | `https://gjy.nua.edu.cn/890/listm.htm` |
| 251 | USTS | Prov Key Eng | Unconfirmed | 22k-30k | 22k-30k | 500 | 6,000-9,000/yr | partial | `https://iso.usts.edu.cn/` |
| 252 | NJIT | Prov Applied Eng | 16,000 | 24,000 | N/A | 500 | 2,000/yr | verified | `https://soe.njit.edu.cn/` |
| 253 | JIT | Mun Applied | 12,000 | 22,000 | Unconfirmed | 300 | 1,500/yr | partial | `https://iec.jit.edu.cn/` |
| 254 | ZWU | Prov Applied | 26k (Brand EN) | Unconfirmed | Unconfirmed | 500 | 1,050-1,500/mo | partial | `https://en.zwu.edu.cn/` |
| 255 | ZJSRU | Private Applied | 31k-35k | Unconfirmed | Unconfirmed | 450 / 350 | 3,600/yr; 2.5k-3k/sem | partial | `https://english.zjsru.edu.cn/Admissions/Programs_for_International_Students/Undergraduate_Program.htm` |
| 256 | HZCU | Mun Applied | 18,000 | Unconfirmed | Unconfirmed | Unconfirmed | 3,200/yr | partial | `https://english.hzcu.edu.cn/info/1016/1239.htm` |
| 257 | NBT | Mun Applied | 18k-20k (EN) | Unconfirmed | Unconfirmed | 400 | 3,200-6,400/yr | partial | `https://wyxy.nbt.edu.cn/gjjy2026/Study_at_NingboTech.htm` |
| 258 | NAU | Prov Audit/Econ | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://lxsy.nau.edu.cn/` |
| 259 | NJTech | Prov Key Eng | 16,000 (CN) | 22,000 (CN) | 28,000 (CN) | 500 | 2k-8k/yr | verified | `https://coe.njtech.edu.cn/info/1027/2719.htm` |
| 260 | NUFE | Prov Key Econ | Unconfirmed | Unconfirmed | Unconfirmed | 400-800 | Unconfirmed | partial | `https://english.nufe.edu.cn/Admission1/International_Student_Admission.htm` |
| 261 | NTU | Prov Key Comp | 16k-26k | 25k-30k | 30k-35k | 600 / 300 | 2,000-6,000/yr | verified | `https://sie.ntu.edu.cn/ntu_web/html/enrollment-information/enrollment-information.html?Hid=information&lang=zh-cn&timid=17` |
| 262 | NCUT | Mun Key Eng | 29,600 (EN) | 25,000 (CN) | Unconfirmed | 400 | 4,125-11,000/sem | partial | `https://en.ncut.edu.cn/Admissions1/Undergraduate.htm` |
| 263 | NEEPU | Prov Key Eng | 19k-24k | 20k-28k | 24k-32k | 400 | 2,400/yr | verified | `https://cie.neepu.edu.cn/zsxx/zsjz.htm` |
| 264 | NWNU | Prov Key Normal | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://foreign.nwnu.edu.cn/` |
| 265 | NWUPL | Prov Law | 14,000 | 18,000 | 26,000 | 500 | 3,000/yr | verified | `https://gjc.nwupl.edu.cn/lhlh/qsxx/147670.htm` |
| 266 | QUST | Prov Key Eng | 17k-20.5k | 20.5k-24.6k | 26k-31.6k | 400 | 2.4k-10k/yr | verified | `https://cic.qust.edu.cn/info/1124/1584.htm` |
| 267 | SDJZU | Prov Key Arch | 18k CN; 20k EN | 24,000 (CN) | Unconfirmed | Unconfirmed | 5,000-12,000/yr | partial | `https://www.sdjzu.edu.cn/gjjy/info/1027/1173.htm` |
| 268 | SDNU | Prov Key Normal | 14k-25.5k | 18.4k-30.7k | 21.2k-35.6k | 415 | 5k-10k/sem; 40-80/d | verified | `https://iso.sdnu.edu.cn/` |
| 269 | SDUFE | Prov Key Econ | 16k-44.2k | 22k-28k | 30,000 | 400 | 700-1,600/mo | verified | `https://study.sdufe.edu.cn/APPLICATION_INFORMATION.htm` |
| 270 | SDUTCM | Prov Key TCM | 23,000 | 30,000 | 38,000 | Unconfirmed | 4,000-8,000/yr | partial | `https://gjjiaoyu.sdutcm.edu.cn/info/1158/2261.htm` |
| 271 | SLUAF | Mun Finance/Econ | 20k CN; 26k EN | 69,000 (MF CN) | N/A | 400 | 4k-12.6k/6mo | verified | `https://en.lixin.edu.cn/14/list.htm` |
| 272 | SUEP | Mun Key Eng | 25k-38k | Unconfirmed | 38,000 (sci) | Unconfirmed | 3,500-4,500/yr | partial | `https://fao.shiep.edu.cn/lxdy/list.htm` |
| 273 | SUIBE | Mun Bus/Econ | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://iso.suibe.edu.cn/` |
| 274 | SHUPL | Mun Law | 21.5k-32k | 25k-50k | Unconfirmed | 400 | 30/day | partial | `https://iso.shupl.edu.cn/2025/1029/c3326a143594/page.htm` |
| 275 | SXTCM | Prov TCM | Unconfirmed | 28,000 | Unconfirmed | Unconfirmed | 3,000/yr | partial | `https://gjzx.sxtcm.edu.cn/info/1079/1997.htm` |
