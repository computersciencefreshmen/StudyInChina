# Wave O (Part 2) — Rank 213–245 Chinese Universities Live Official Tuition & Fee Audit (2026-12-23)

- **Branch / Worktree**: `codex/wave-o-live-enrichment-20261223` (isolated patch worktree; parent repo, `content/data/*.json`, and `src/` untouched)
- **Check Date**: `2026-12-23`
- **Machine-Readable Data**: [`wave-o-uni213-245-tuition-live-20261223.csv`](./wave-o-uni213-245-tuition-live-20261223.csv)
- **Scope**: 33 previously unaudited universities from `content/data/universities.json`, computed by deduplicating all normalized `university` names from `wave-{h,i,k,l,m,n}-*-tuition-live-*.csv` (180 prior unique entries, leaving 125 remaining out of 305), sorting remaining ascending by `u.slug`, and taking `.slice(32, 65)` (**`harbin-normal-university` → `moe-4131011458`**, Ranks 213–245). Zero overlap with Waves H–N or Wave O Part 1 (`.slice(0, 32)`, Ranks 181–212).

## Methodology & Strict Integrity Rule

1. Queries were executed via `search_web` targeting each institution's own official `.edu.cn` domain (or `.edu.hk` for Hong Kong SAR universities `HKBU`/`PolyU` and `.edu.mo` for Macao SAR `M.U.S.T.`) in English and Chinese (`学费 报名费 住宿费 国际学生 留学生`), with Pass 2 and surgical Pass 3 follow-ups for missing degree tiers, application fees, and dorm rates.
2. **Only figures directly supported by that institution's own official domain citations** populate numeric CSV cells. Domestic fees (e.g., `BIFT` domestic M/PhD `6k–13k`, `SUES` domestic PhD `10k`, `HAUT` domestic `4.4k–8k`, `HUTB` Sino-foreign JV domestic `38.5k–65k`, `LNNU` Sino-foreign JV `50k–60k`, `BDA` domestic/HK-MO-TW `8k–15k`, `HKUST(GZ)` Gaokao `50k`), affiliated secondary school fees (`BDA`附中 `100k`), and third-party-only figures (`cucas.cn`, `admissions.cn`, `sicas.cn`, `scribd.com`, `uverdia.com`, `besteduchina.com`, `wentchina.com`, `yuelu.tech`, `studyflowx.com`, `intedustudyinchina.com`, `limcc.com.tw`, `chinaschool.com.cn`, `csca.app`) are explicitly excluded from numeric cells and isolated in `notes` only.
3. Four `moe-*` catalog entries had empty `name.en` strings in `universities.json` and were resolved via `name.zh` + `officialUrl`:
   - `moe-4111010025` → **Capital Medical University** (`首都医科大学`, `ccmu.edu.cn`)
   - `moe-4111010029` → **Capital University of Physical Education and Sports** (`首都体育学院`, `cupes.edu.cn`)
   - `moe-4111011417` → **Beijing Union University** (`北京联合大学`, `buu.edu.cn`)
   - `moe-4131010262` → **Shanghai University of Medicine & Health Sciences** (`上海健康医学院`, `sumhs.edu.cn`)
4. **Domain & currency note**:
   - `KMU` uses official `.edu.cn` domain `kmmu.edu.cn` (catalog also lists `kmmc.cn`).
   - `HKBU` (`hkbu.edu.hk`), `PolyU` (`polyu.edu.hk`), and `M.U.S.T.` (`must.edu.mo`) are SAR universities quoting non-local tuition/fees in **HKD** (explicitly prefixed `HKD` in CSV cells).

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all 5 numeric fields backed by own `.edu.cn`/`.edu.hk`) | **11** | HEBMU, HEBTU, HBU, HLJU, HTU, HKUST(GZ), HKBU (`HKD`), JXNU, KMU, MNNU, CCMU |
| `partial_edu_cn` (some own-domain cells verified, others `Unconfirmed`) | **14** | PolyU (`HKD`), IMNU, JSNU, LNNU, LAFA, M.U.S.T. (`HKD`), BIFT, BIGC, BUA, CUPES, NACTA, BUU, SUES, SDJU |
| `unconfirmed_edu_cn` (no own-domain intl fee table indexed after 2–3 passes) | **8** | HRBNU, HAUT, HUBU, HUTB, JNMU, KUST, BDA, SUMHS |
| **Total** | **33** | |

## Key Observed Patterns (Verified Official Subset)

- **Application fee**:
  - Mainland `.edu.cn`: **`0 – 800 CNY`** (`0`: SUES degree; `260`: HLJU UG/lang; `300`: KMU lang; `400`: HEBTU, HTU, HLJU M/PhD, LNNU summer, MNNU, SUES lang, SDJU; `500`: JXNU, KMU deg, LAFA, BUA, CUPES; `600`: HBU, BIFT, BIGC, BUU UG; `800`: HEBMU, CCMU, NACTA, BUU M; `150/250`: HKUST(GZ) UG/RPg/visiting).
  - HK/Macao SAR: **`HKD 450 – 600`** (`HKD 450`: HKBU; `HKD 500–600`: PolyU; `HKD 600`: M.U.S.T. PG non-Macao).
- **Bachelor tuition (per year)**:
  - Mainland public non-medical: **`14,000 – 36,000 CNY`** (`HTU`/`JXNU` `14k–21k`, `MNNU` `15k`, `HLJU` `15.5k`, `HEBTU` `15k–16k`, `HBU` `16k–20k`, `BIGC` `16k`, `SUES` `20k–39k`, `SDJU` `20k–35k`, `BUA` `20k–26k`, `LAFA` `28k`, `NACTA` `35k`, `BIFT` EN `36k`).
  - Mainland medical: **`24,000 – 50,000 CNY`** (`KMU` `24k CN / 35k EN MBBS`, `HEBMU` `30k CN / 36k EN MBBS`, `CCMU` `42k CN / 50k EN MBBS`).
  - Mainland-HK JV / HK SAR: `HKUST(GZ)` `CNY 100,000`, `HKBU` `HKD 190,000` (2026/27; `240k` 2027/28), `PolyU` `HKD 240,000`.
- **Master tuition (per year)**:
  - Mainland public: **`18,000 – 60,000 CNY`** (`HBU` `18k–20k`, `JXNU` `18k–27k`, `HEBTU` `19.8k–22k`, `BUA` `20k–26k`, `HLJU` `21k`, `MNNU`/`BIGC` `22k`, `HTU` `23k`, `SUES` `25k`, `SDJU` `25k–60k`, `LAFA` `30.4k`, `NACTA` `38k`, `HEBMU`/`KMU` `40k`, `CCMU` `50k`).
  - Mainland-HK JV / SAR: `HKUST(GZ)` RPg `CNY 40,000` with PGS (`150k` self-fin), `HKBU` RPg `HKD 47,000 / 94,000`, `M.U.S.T.` `HKD 120,000–135,000` (`MBA 130k`, `EMBA 220k`).
- **PhD tuition (per year)**:
  - Mainland public: **`22,000 – 60,000 CNY`** (`MNNU` `22k`, `JXNU` `22k–33k`, `HBU` `23k`, `HTU` `25k`, `HEBTU` `26k–29k`, `HLJU` `28k`, `LNNU` `30k`, `KMU` `45k`, `HEBMU` `50k`, `CCMU` `60k`).
  - Mainland-HK JV / HK SAR: `HKUST(GZ)` RPg `CNY 40,000` with PGS (`150k` self-fin), `PolyU` RPg `HKD 42,100`, `HKBU` RPg `HKD 47,000 / 94,000`.
- **On-campus dormitory**:
  - Mainland public: **`1,150 – 19,200 CNY/yr`** (`MNNU` `1.15k–1.3k/yr`, `SUES` `1.2k/yr`, `KMU` `1.2k–2.4k/yr`, `JSNU` `2k/yr`, `HEBMU` `4k–5k/yr`, `IMNU` `4.8k–9.6k/yr`, `JXNU` `5k–10k/yr`, `BIGC` `5.76k–11.52k/yr`, `BUA` `6k/yr`, `HKUST(GZ)` `6.96k–13.2k/yr`, `CCMU` `7.5k–15k/yr`, `SDJU` `9.6k–19.2k/yr`, `CUPES` `15k/yr`, `LAFA` `1,500/mo`; daily rates `15–80/day` at `HTU`, `HBU`, `HLJU`, `NACTA`, `HEBTU`, `BIFT`, `BUU`).
  - HK/Macao SAR: `PolyU` `HKD 18,515/yr` (UG) / `46,080–54,156` (TPg off-campus), `HKBU` `HKD 24k–30k` (UG 9mo) / `68k–156k` (NTTIH 10mo), `M.U.S.T.` `HKD 40k–49.8k/yr` (incl. meal plan).

## Quick Reference Table

| # | Univ | Tier | Bachelor | Master | PhD | App Fee | Dorm | Status | Official URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 213 | HRBNU | Prov Key Normal | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://iso.hrbnu.edu.cn/` |
| 214 | HEBMU | Prov Medical | 30k CN; 36k EN | 40,000 | 50,000 | 800 | 4,000-5,000/yr | verified | `https://iec.hebmu.edu.cn/a/2026/01/14/947C4F29558A4E94BFE84686CB048026.html` |
| 215 | HEBTU | Prov Key Normal | 15k-16k | 19.8k-22k | 26k-29k | 400 | 40-80/room/day | verified | `https://cice.hebtu.edu.cn/a/lxsd/zsxx/xlxw/index.html` |
| 216 | HBU | Prov Key Comp | 16k-20k | 18k-20k | 23,000 | 600 | 15-40/day/bed | verified | `https://ciee.hbu.edu.cn/en/home/list?did=6&pid=5` |
| 217 | HLJU | Prov Key Comp | 15,500 (CN lit) | 21,000 | 28,000 | 260 / 400 | 21-75/day | verified | `https://hi.hlju.edu.cn/` |
| 218 | HTU | Prov Key Normal | 14k-21k | 23,000 | 25,000 (TCSOL) | 400 | 15-30/day | verified | `https://www.htu.edu.cn/english/21736/list.htm` |
| 219 | HAUT | Prov Key Eng | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://sie.haut.edu.cn/info/1298/17096.htm` |
| 220 | HKUST(GZ) | Mainland-HK JV | 100,000 | 40k PGS; 150k | 40k PGS; 150k | 150 / 250 | 6,960-13,200/yr | verified | `https://www.hkust-gz.edu.cn/` |
| 221 | HKBU | HK Public UGC | HKD 190k; 108.9k | HKD 47k / 94k RPg | HKD 47k / 94k | HKD 450 | HKD 24k-156k | verified | `https://www.hkbu.edu.hk/` |
| 222 | PolyU | HK Public UGC | HKD 240,000 | Unconfirmed | HKD 42.1k RPg | HKD 500-600 | HKD 18.5k-54.2k | partial | `https://www.polyu.edu.hk/` |
| 223 | HUBU | Prov Key Comp | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://eng.hubu.edu.cn/info/1012/2530.htm` |
| 224 | HUTB | Prov Bus/Econ | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://iec.hutb.edu.cn/xwzx/tzgg/content_90133` |
| 225 | IMNU | Prov Key Normal | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | 4,800-9,600/yr | partial | `https://gjjl.imnu.edu.cn/` |
| 226 | JSNU | Prov Key Normal | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | 2,000/yr | partial | `https://iso.jsnu.edu.cn/` |
| 227 | JXNU | Prov Key Normal | 14k-21k | 18k-27k | 22k-33k | 500 | 5,000-10,000/yr | verified | `https://laihua.jxnu.edu.cn/2025/1126/c5944a286482/page.htm` |
| 228 | JNMU | Prov Medical | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://gjjyxy.jnmc.edu.cn/2026/0415/c4397a180451/page.htm` |
| 229 | KMU | Prov Medical | 24k CN; 35k EN | 40,000 | 45,000 | 500 / 300 | 1,200-2,400/yr | verified | `https://www.kmmu.edu.cn/` |
| 230 | KUST | Prov Key Eng | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://gjxy.kust.edu.cn/info/1337/1718.htm` |
| 231 | LNNU | Prov Key Normal | Unconfirmed | Unconfirmed | 30,000 | 400 (summer) | Unconfirmed | partial | `https://gjy.lnnu.edu.cn/info/1044/2066.htm` |
| 232 | LAFA | Fine Arts | 28,000 | 30,400 | Unconfirmed | 500 | 1,500/mo | partial | `https://www.lumei.edu.cn/info/1210/62435.htm` |
| 233 | M.U.S.T. | Macao Private | Unconfirmed | HKD 120k-135k+ | Unconfirmed | HKD 600 | HKD 40k-49.8k/yr | partial | `https://sgs.must.edu.mo/faculty/masters.html?locale=en_US` |
| 234 | MNNU | Prov Normal | 15,000 | 22,000 | 22,000 | 400 | 1,150-1,300/yr | verified | `https://oes.mnnu.edu.cn/info/1024/5947.htm` |
| 235 | BIFT | Fashion/Design | 36,000 (EN) | Unconfirmed | Unconfirmed | 600 | 50-60/bed/day | partial | `https://gjy.bift.edu.cn/zsxx/6e3639c5d7b04bb080a6cd4f9e1e1dcf.htm` |
| 236 | BIGC | Media/Printing | 16,000 | 22,000 | Unconfirmed | 600 | 5,760-11,520/yr | partial | `https://sie.bigc.edu.cn/apply/a9bc20ec94704c408e16a51060702536.htm` |
| 237 | BUA | Mun Agriculture | 20,000-26,000 | 20,000-26,000 | Unconfirmed | 500 | 6,000/yr | partial | `https://english.bua.edu.cn/lnternational_Students/Admission.htm` |
| 238 | CCMU | Medical Flagship | 42k CN; 50k EN | 50,000 | 60,000 | 800 | 7,500-15,000/yr | verified | `https://gjxy.ccmu.edu.cn/zsxx_8209/` |
| 239 | CUPES | Sports Flagship | Unconfirmed | Unconfirmed | Unconfirmed | 500 | 15,000/yr | partial | `https://sie-lb.cupes.edu.cn/lxsq/xmjs/bsxm/413eed781a2e475189b7d72fa1ade3f2.htm` |
| 240 | NACTA | Theatre/Opera | 35,000 | 38,000 | Unconfirmed | 800 | 40/person/day | partial | `https://www.nacta.edu.cn/xwgg/zsxx/lxszs/11f444989cf341169e6ff5155b79c33d.htm` |
| 241 | BDA | Dance Flagship | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://international.bda.edu.cn/` |
| 242 | BUU | Mun Comp | Unconfirmed | Unconfirmed | Unconfirmed | 600 / 800 | 50-75/day | partial | `https://www.buu.edu.cn/` |
| 243 | SUMHS | Mun Medical | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://iec.sumhs.edu.cn/lxszs/list.htm` |
| 244 | SUES | Mun Applied Eng | 20k-39k | 25,000 | Unconfirmed | 0 / 400 | 1,200/yr | partial | `https://infopub.sues.edu.cn/zwhzbx/` |
| 245 | SDJU | Mun Applied Eng | 20k; 35k art | 25k-60k | Unconfirmed | 400 | 9,600-19,200/yr | partial | `https://ies.sdju.edu.cn/8725/` |
