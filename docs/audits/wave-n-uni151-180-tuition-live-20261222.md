# Wave N — Rank 151–180 Chinese Universities Live `.edu.cn` Tuition & Fee Audit (2026-12-22)

- **Branch / Worktree**: `codex/wave-n-1000-schol-52-countries-20261222` (isolated patch worktree; parent repo, `content/data/*.json`, and `src/` untouched)
- **Check Date**: `2026-12-22`
- **Machine-Readable Data**: [`wave-n-uni151-180-tuition-live-20261222.csv`](./wave-n-uni151-180-tuition-live-20261222.csv)
- **Scope**: 30 additional prominent mainland Chinese universities from `content/data/universities.json` — the **only remaining globally ranked mainland institution** (`Xi'an Jiaotong-Liverpool University`, QS 1001–1200) plus the **top 29 remaining mainland universities by `programs.json` coverage & national prominence** (including performing arts, maritime, foreign studies, medical, media, IT/telecom, finance/econ, engineering, and provincial flagship normal/comprehensive universities), **zero overlap** with Wave H (`wave-h-top30-tuition-live-20261222.csv`), Wave I (`wave-i-uni31-60-tuition-live-20261222.csv`), Wave K (`wave-k-uni61-90-tuition-live-20261222.csv`), Wave L (`wave-l-uni91-120-tuition-live-20261222.csv`), and Wave M (`wave-m-uni121-150-tuition-live-20261222.csv`).

## Methodology & Strict Integrity Rule

1. Queries were run via `search_web` targeting each institution's own official `.edu.cn` domain in English and Chinese (`学费 报名费 住宿费 国际学生 留学生`), followed by targeted Pass 2 and surgical Pass 3 follow-ups for missing degree tiers, application fees, and dorm rates.
2. **Only figures directly supported by that institution's own `.edu.cn` search citations** are populated in numeric CSV cells. Domestic Gaokao/grad/HK-MO-TW tuition and domestic dorm rates (e.g., `HDU`, `GDUFS` domestic 8k, `GZHU` domestic 1,700 dorm, `STU` domestic/HK-MO-TW 5,510–10,000) are explicitly excluded.
3. Any figure returned **exclusively by third-party aggregators** (`cucas.cn`, `admissions.cn`, `sicas.cn`, `csca.app`, `uverdia.com`, `elic.com.cn`, `wentchina.com`, `asiascholar.org`, `cuesc.com`, `studyinchina.academy`, `1518edu.com`, `scribd.com`, `koipath.com`, `pkukrlx.com`, `apply-china.ir`, `myblessing.net`, `bisu-edu.cn`), **partner notices** (`pccu.edu.tw` for `STA` dorm), or **central MOE aggregator `cscse.edu.cn`** (not the institution's own domain — e.g., `TFSU` full fee schedule, `CQUPT` Master/app fee) is marked **`Unconfirmed`** in the numeric CSV column, with indicative context isolated in `notes` for follow-up only.
4. Institution disambiguation: `DMU` (`dmu.edu.cn`, Dalian Medical Univ.) is distinct from Dalian Maritime Univ. (`dlmu.edu.cn`). `XJTLU` (`xjtlu.edu.cn`) operates as a Sino-foreign joint-venture university with private third-party campus-area housing operators.

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all 5 numeric fields backed by own `.edu.cn`) | **13** | NXMU, SHMTU, GDUFS, QDU, HMU, SHNU, XISU, ZJGSU, GLMU, JUST, GDUT, HZNU, JUFE |
| `partial_edu_cn` (some `.edu.cn` cells verified, others `Unconfirmed`) | **12** | XJTLU, STA, DMU, BTBU, CUZ, DGUT, TJNU, ZUST, CQUPT, GDUFE, GXNU, GZHU |
| `unconfirmed_edu_cn` (no own `.edu.cn` intl fee schedule indexed after 2–3 passes) | **5** | HDU, TFSU, BISU, STU, YZU |
| **Total** | **30** | |

*(Combined Wave H + Wave I + Wave K + Wave L + Wave M + Wave N coverage: **180 unique universities**, **91 `verified_edu_cn`**, **53 `partial_edu_cn`**, **35 `unconfirmed_edu_cn` + 1 `unconfirmed_main_campus_edu_cn` [HIT]**.)*

## Key Observed Patterns (Verified `.edu.cn` Subset)

- **Application fee (CNY)**: Spans **`400 – 800`** across the 18 Wave N institutions with official own `.edu.cn` confirmations (`400`: NXMU, SHMTU, QDU std, ZJGSU, GLMU, JUST, GDUT CN, HZNU, STA lang, XISU sem; `420`: BTBU; `450`: DGUT, SHNU lang; `500`: GDUFS, CUZ, GDUT EN UG, GDUFE, JUFE; `520`: SHNU deg/prep; `600`: TJNU, XISU yr; `800`: QDU EN MBBS, STA Master).
- **Standard Bachelor tuition (CNY/yr)**: Clear tiering:
  - Public provincial/municipal non-medical: **`8,000 – 28,000`** (`GLMU` non-med `8k–13k`, `JUST` `11.25k`, `GZHU` `14k–22k`, `CQUPT`/`CUZ` `15k`, `XISU` `16k`, `TJNU` `14.4k–21.2k`, `DGUT` `16k–24k`, `ZUST` `17k–24k`, `QDU` std `18k–20.5k`, `ZJGSU` `18k–25k`, `HZNU` `18k–25k`, `GDUT` `18k–26k`, `GDUFE` `19k`, `SHNU` `19.8k–25k`, `SHMTU` `20k`, `GDUFS` `20k–33.8k`, `BTBU` `20k–27k`, `JUFE` `26k`).
  - Medical / MBBS / BDS: **`12,800 – 45,000`** (`NXMU` `12.8k CN / 20k EN pharm / 29.8k EN MBBS`, `HMU` `18k–20.5k CN`, `GLMU` `20k med`, `QDU` `30k EN MBBS`, `DMU` `25k CN / 42k EN MBBS / 45k EN BDS`).
  - Performing arts flagship: **`36,000 – 48,000`** (`STA` `36k std; 48k dance/opera`).
  - Sino-foreign JV: **`99,000`** (`XJTLU`, 10% early-bird discount available).
- **Standard Master tuition (CNY/yr)**: Verified range **`18,000 – 36,000`** for public Chinese institutions (`GZHU` `18k–25k`, `XISU`/`CUZ`/`DGUT`/`JUST`/`GLMU` `20k`, `QDU` `20.5k–24.6k`, `ZUST` `21k/25k`, `GDUT` `21k–30k`, `SHNU` `22.4k–30k`, `HZNU` `22.8k–30k`, `SHMTU` `23k`, `HMU` `23.5k`, `TJNU` `24.8k`, `GDUFE` `25k`, `ZJGSU` `25k–30k`, `JUFE` `30k`, `GDUFS` `28k–35k` sel prof / `56k` total MIB, `NXMU` `34k`, `STA` `36k`, `DMU` `41k`), vs **`100,000 – 120,000`** at Sino-foreign JV `XJTLU`.
- **Standard PhD tuition (CNY/yr)**: Verified range **`20,000 – 52,000`** for public Chinese institutions (`GLMU` `20k med`, `GZHU` `22k–25k`, `XISU` `24k`, `JUST` `25k`, `SHNU` `26.5k–28k`, `HMU` `28.5k`, `TJNU` `28.8k`, `SHMTU` `29k`, `QDU` `28.7k–32.8k`, `GDUT` `28k–34k`, `GDUFS`/`CQUPT`/`HZNU` `30k`, `ZJGSU` `30k–36k`, `JUFE` `34k`, `NXMU` `45k`, `STA` `30k academic / 52k prof`), vs **`99,000`** FT at `XJTLU`.
- **On-campus dormitory**: Very affordable across inland and coastal provincial campuses (`JUFE` `2k–6k/yr`, `HMU` `2.1k–4.2k/yr`, `JUST` `3k/yr`, `CUZ` `3.6k–9k/yr`, `GXNU` `3.7k–8.4k/yr`, `CQUPT` `4.2k–8.4k/yr`, `GLMU` `4.5k/yr`, `NXMU`/`DGUT` `5k/yr`, `GDUFE` `6k–12k/yr`, `HZNU` `7k–14k/yr` single, `XISU` `9k/yr`, `ZJGSU` `300–650/mo`, `ZUST` `600/mo`, `SHMTU` `3k–6k/sem`, `GDUFS` `2.4k–4.8k/sem`, `QDU` `5k–6.6k/sem`), rising to **`40 – 90/day`** in Beijing/Shanghai (`BTBU` `40/day`, `SHNU` `50–90/day`) and up to **`21,600/yr`** for downtown Guangzhou singles (`GDUT` Dongfeng Rd).

## Verified `.edu.cn` Quick Reference Table

| # | Univ | Tier | Bachelor (CNY/yr) | Master (CNY/yr) | PhD (CNY/yr) | App Fee | Dorm (CNY) | Status | Official URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 151 | XJTLU | Sino-Foreign JV (QS 1001–1200) | 99,000 | 100,000-120,000 | 99,000 | Unconfirmed | Unconfirmed | partial | `https://www.xjtlu.edu.cn/` |
| 152 | STA | Art/Drama Flagship | 36k (std); 48k (dance/opera) | 36,000 | 30k (acad); 52k (prof) | 400 / 800 / 100/test | Unconfirmed | partial | `https://iso.sta.edu.cn/27/list.htm` |
| 153 | NXMU | Prov Medical | 12.8k (CN); 20k/29.8k (EN) | 34,000 | 45,000 | 400 | 5,000/yr | verified | `https://www.nxmu.edu.cn/gjjy/info/1034/1325.htm` |
| 154 | SHMTU | Maritime Flagship | 20,000 | 23,000 | 29,000 | 400 | 3,000-6,000/sem | verified | `https://iso.shmtu.edu.cn/` |
| 155 | GDUFS | Foreign Studies | 20k (CN); 28k-33.8k (EN) | 28k-35k; 56k MIB | 30,000 | 500 | 2,400-4,800/sem | verified | `https://iie.gdufs.edu.cn/` |
| 156 | HDU | Prov Key IT | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://en.hdu.edu.cn/` |
| 157 | QDU | Prov Comp | 18k-20.5k; 30k EN MBBS | 20,500-24,600 | 28,700-32,800 | 400 / 800 | 5,000-6,600/sem | verified | `https://istudy.qdu.edu.cn/` |
| 158 | TFSU | Foreign Studies | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://www.tjfsu.edu.cn/` |
| 159 | DMU | Prov Medical | 25k CN; 42k MBBS; 45k BDS | 41,000 | Unconfirmed | Unconfirmed | Unconfirmed | partial | `https://www.dmu.edu.cn/` |
| 160 | HMU | Prov Medical | 18,000-20,500 (CN) | 23,500 | 28,500 | 400 | 2,100-4,200/yr | verified | `https://www.muhn.edu.cn/gjxy/zsgl/zsjz.htm` |
| 161 | SHNU | Prov Key Normal | 19.8k-20.8k; 25k art | 22.4k-23.2k; 30k | 26.5k; 28k TCSOL | 520 / 450 | 50-90/day | verified | `https://iao.shnu.edu.cn/` |
| 162 | XISU | Foreign Studies | 16,000 | 20,000 | 24,000 | 600 / 400 | 9,000/yr | verified | `https://six.xisu.edu.cn/lxxwywz/` |
| 163 | ZJGSU | Prov Key | 18k-20k; 24k eng; 25k art | 25k / 28k / 30k | 30k / 33k / 36k | 400 | 300-650/mo | verified | `https://sie.zjgsu.edu.cn/` |
| 164 | BTBU | Mun Key | 20k / 23k / 27k | Unconfirmed | Unconfirmed | 420 | 40/day | partial | `https://gjjy.btbu.edu.cn/docs/2026-03/83c62e89b7684de8b5c71873ab5ba1ac.pdf` |
| 165 | CUZ | Media Flagship | 15,000-18,000 | 20,000 | Unconfirmed | 500 | 3,600-9,000/yr | partial | `https://sie.cuz.edu.cn/English/Application1/Application_Guide/Undergraduate.htm` |
| 166 | DGUT | Prov Key Applied | 16k-18k CN; 21k-24k EN | 20,000 | Unconfirmed | 450 | 5,000/yr | partial | `https://yjs.dgut.edu.cn/info/1862/21506.htm` |
| 167 | GLMU | Prov Medical | 8k / 13k / 20k med | 20,000 (med) | 20,000 (med) | 400 | 4,500/yr/bed | verified | `https://www.glmu.edu.cn/gjjyjlzx/info/1044/2405.htm` |
| 168 | JUST | Prov Key Shipbuilding | 11,250 | 20,000 | 25,000 | 400 | 3,000/yr | verified | `https://admission.just.edu.cn/admissionen/2026/0409/c10152a372095/page.htm` |
| 169 | TJNU | Prov Key Normal | 14.4k-17.8k; 21.2k art | 24,800 | 28,800 | 600 | Unconfirmed | partial | `https://gjjl.tjnu.edu.cn/` |
| 170 | ZUST | Prov Applied | 17k-20k CN; 18k-24k EN | 21k CN; 25k EN | Unconfirmed | Unconfirmed | 600/bed/mo | partial | `https://ies.zust.edu.cn/ch/info/1118/3906.htm` |
| 171 | BISU | Foreign Studies | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://admission.bisu.edu.cn/` |
| 172 | CQUPT | IT/Telecom Flagship | 15,000 | Unconfirmed | 30,000 | Unconfirmed | 4,200-8,400/yr | partial | `https://iso.cqupt.edu.cn/` |
| 173 | GDUT | Prov Key Eng | 18k-26k CN; 23k EN | 21,000-30,000 | 28,000-34,000 | 400 / 500 | 4,000-21,600/yr | verified | `https://iec.gdut.edu.cn/` |
| 174 | GDUFE | Prov Finance/Econ | 19,000 | 25,000 | Unconfirmed | 500 / $80 | 6,000-12,000/yr | partial | `https://fao.gdufe.edu.cn/2026/0228/c9112a233408/page.htm` |
| 175 | GXNU | Prov Key Normal | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | 3,700-8,400/yr | partial | `https://english.gxnu.edu.cn/2025/1224/c4263a334106/pagem.htm` |
| 176 | GZHU | Mun Key Comp | 14,000-22,000 | 18,000-25,000 | 22,000-25,000 | Unconfirmed | Unconfirmed | partial | `https://gjjyxy.gzhu.edu.cn/` |
| 177 | HZNU | Prov Key Normal | 18,000-25,000 | 22,800-30,000 | 30,000 | 400 | 7,000-14,000/yr | verified | `https://gjjyxy.hznu.edu.cn/` |
| 178 | JUFE | Finance/Econ | 26,000 | 30,000 | 34,000 | 500 | 2,000-6,000/yr | verified | `https://oesenglish.jxufe.edu.cn/news-show-383.html` |
| 179 | STU | Prov Key Comp | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://sie.stu.edu.cn/en/study.aspx?flowNo=2` |
| 180 | YZU | Prov Key Comp | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://coe.yzu.edu.cn/__local/2/A3/99/1297746533A22EBC4C5B3B81852_832931CD_35475.pdf` |

## Follow-Up Needed Before Importing Into `content/data/*.json`

1. **Direct PDF/browser check for the 5 unconfirmed portals**: `HDU` (`sie.hdu.edu.cn`), `TFSU` (`isa.tjfsu.edu.cn` / confirm `cscse.edu.cn` figures directly on campus page), `BISU` (`admission.bisu.edu.cn` / `apply.bisu.edu.cn`), `STU` (`sie.stu.edu.cn`), and `YZU` (`coe.yzu.edu.cn` PDF directly).
2. **Fill remaining `Unconfirmed` cells on the 12 partial portals**: `XJTLU` (UG app fee; external housing operator rates), `STA` (PhD app fee; own-domain 2026 dorm notice), `DMU` (PhD tuition, app fee, dorm), `BTBU` (Master & PhD tuition on own `.edu.cn`), `CUZ` & `DGUT` & `ZUST` & `GDUFE` (confirm whether PhD intl tracks exist), `TJNU` (dorm rate on own `.edu.cn`), `ZUST` (app fee & seat deposit on own `.edu.cn`), `CQUPT` (confirm `cscse.edu.cn` Master 20k & app 400 on `iso.cqupt.edu.cn`), `GXNU` (degree UG/M/PhD tuition & app fee), `GZHU` (zero app fee confirmation & intl dorm rate).
3. **Important caveats**: `CUZ` Huace Film College Yr 2–4 tuition is `58,000 CNY/yr` vs `15k–18k` standard. `GDUFS` `MIB` (`56k`) and `EN MBA` (`168k`) are **total program** fees, not annual. `XJTLU` campus-area housing is managed by independent third-party operators rather than the university itself. `GZHU` `1,700 CNY/yr` dorm is domestic-only and excluded.
