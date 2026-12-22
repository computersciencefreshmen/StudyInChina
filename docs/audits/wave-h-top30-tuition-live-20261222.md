# Wave H — Top 30 Chinese Universities Live `.edu.cn` Tuition & Fee Audit (2026-12-22)

- **Branch / Worktree**: `codex/wave-h-live-collection-20261222` (isolated patch worktree; parent repo and `content/data/*.json` untouched)
- **Check Date**: `2026-12-22`
- **Machine-Readable Data**: [`wave-h-top30-tuition-live-20261222.csv`](./wave-h-top30-tuition-live-20261222.csv)
- **Scope**: 30 Chinese universities (C9 + top 985 international feeders)

## Methodology & Strict Integrity Rule

1. Queries were run via `search_web` targeting official `.edu.cn` international admissions domains (`tsinghua.edu.cn`, `isd.pku.edu.cn`, `iso.fudan.edu.cn`, etc.).
2. **Only figures directly supported by `.edu.cn` search citations** are populated in numeric CSV cells.
3. Any figure returned **exclusively by third-party aggregators** (`cucas.cn`, `wentchina.com`, `studyu.org`, `admissions.cn`, `besteduchina.com`, `sicas.cn`, `cuesc.com`, etc.) is marked **`Unconfirmed`** in the numeric CSV column, with the third-party indicative context recorded separately in the `notes` column for follow-up only.

## Coverage Summary

| Status | Count | Universities |
| :--- | :---: | :--- |
| `verified_edu_cn` (all 5 fields backed by `.edu.cn`) | **16** | Tsinghua, PKU, SJTU, NJU, XJTU, HUST, SYSU, SCU, TJU, SEU, BIT, CQU, CSU, DUT, NWPU, UESTC |
| `partial_edu_cn` (some `.edu.cn` cells verified, others `Unconfirmed`) | **10** | Fudan, ZJU, USTC, BNU, RUC, Nankai, BUAA, SCUT, XMU, LZU |
| `unconfirmed_edu_cn` / `unconfirmed_main_campus_edu_cn` | **4** | HIT (main campus; Shenzhen UG/M verified on `hitsz.edu.cn`), WHU, Tongji, JLU |
| **Total** | **30** | |

## Key Observed Patterns (Verified `.edu.cn` Subset)

- **Application fee (CNY)**: Range **400 – 800** across verified institutions (`400`: SYSU, SEU, CQU, XMU; `420`: UESTC; `450`: SCUT; `500`: NJU UG, XJTU self-funded, TJU, CSU; `600`: NJU Grad, HUST, SCU, BIT, NWPU, LZU; `800`: Tsinghua, PKU, Fudan, SJTU, ZJU, XJTU scholarship, DUT).
- **Standard Bachelor tuition (CNY/yr)**: Typical Chinese-taught range **15,000 – 30,000**; English-taught, medicine, arts, and joint-institute tracks reach **40,000 – 150,000** (ZJE joint institute at ZJU reaches **200,000/yr**).
- **Standard Master tuition (CNY/yr)**: Typical range **18,000 – 45,000**; professional MBA / elite finance tracks reach **49,000 – 458,000+** (total or annual depending on program).
- **Standard PhD tuition (CNY/yr)**: Typical range **25,000 – 65,000** (special tracks up to **75,000/yr** at Tsinghua fine arts/design or **100,000/yr** at SJTU).
- **On-campus dormitory**: Most affordable verified options start around **3,000 – 6,000 CNY/yr** (UESTC quad/double, CQU, CSU, NWPU, XMU Xiang'an) up to **18,000 – 35,000+ CNY/yr** for single rooms or Beijing/Shanghai international apartments (PKU Global Village ~180–220 CNY/day). SYSU explicitly restricts on-campus dorms mainly to scholarship recipients.

## Verified `.edu.cn` Quick Reference Table

| # | Univ | Bachelor (CNY/yr) | Master (CNY/yr) | PhD (CNY/yr) | App Fee | Dorm (CNY) | Status | Official `.edu.cn` URL |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Tsinghua | 26,000-100,000 | 30,000-33,000+ | 32,000-75,000 | 800 | 30-40/bed/day | verified | `https://yz.tsinghua.edu.cn` |
| 2 | PKU | 26,000-30,000 | 29,000-33,000+ | 32,000-40,000+ | 800 | 180-220/day | verified | `http://www.isd.pku.edu.cn` |
| 3 | Fudan | Unconfirmed | Unconfirmed | Unconfirmed | 800 | 65-120/day; 9k/sem | partial | `https://iso.fudan.edu.cn` |
| 4 | SJTU | 24,800-50,000 (CN); 80k-150k (EN) | 28,900-45,000+ | 45,500-100,000 | 800 | 6,600-12,600/sem | verified | `https://isc.sjtu.edu.cn` |
| 5 | ZJU | Unconfirmed | Unconfirmed | Unconfirmed | 800 | 8k-10k/yr (Haining) | partial | `https://iczu.zju.edu.cn` |
| 6 | USTC | Unconfirmed | 30,000-50,000 | 35,000 | Unconfirmed | 500-1,000/mo | partial | `https://ic.ustc.edu.cn` |
| 7 | NJU | 21,000-42,000 | 25,000-48,000 | 30,000-54,000 | 500/600 | 6k-12k/yr; 52-67/day | verified | `https://hwxy.nju.edu.cn` |
| 8 | HIT | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed* | `http://studyathit.hit.edu.cn` |
| 9 | XJTU | 20,000-40,000 | 30,000-50,000 | 34,000-50,000 | 500/800 | 8,000-19,000/yr | verified | `http://isso.xjtu.edu.cn/recruit/login` |
| 10 | WHU | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://admission.whu.edu.cn` |
| 11 | HUST | 18,000-40,000 | 25,000-48,000 | 30,000-58,000 | 600 | 700-1,200/mo | verified | `https://iso.hust.edu.cn` |
| 12 | SYSU | 26,000-48,000 | 30,000-55,000 | 34,000-65,000 | 400 | 1,000-1,700+/mo | verified | `http://iso.sysu.edu.cn` |
| 13 | SCU | 17,500-45,000 | 22,000-50,000 | 26,000-60,000 | 600 | 17-60/day | verified | `https://global.scu.edu.cn/oso/` |
| 14 | Tongji | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `https://study.tongji.edu.cn` |
| 15 | BNU | 24,000-27,700 | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | partial | `https://iso.bnu.edu.cn` |
| 16 | RUC | 24,000-30,000 | 26,500-32,000 (std) | 29,800-36,000 | Unconfirmed | 35-100/day | partial | `http://iso.ruc.edu.cn` |
| 17 | Nankai | 20,000+ | Unconfirmed | Unconfirmed | 400/600 | 23-60/day | partial | `https://ensie.nankai.edu.cn` |
| 18 | TJU | 20,000-26,000 (std) | 24,900-40,000 | 33,200-39,000 | 500 | 15-60/bed/day | verified | `http://sie.tju.edu.cn/en/` |
| 19 | SEU | 16,000-50,000 | 18,000-40,000 | 28,000-50,000 | 400 (up to 800) | 6,000-15,000/yr | verified | `https://cis.seu.edu.cn` |
| 20 | BUAA | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | 750-900+/mo | partial | `http://is.buaa.edu.cn` |
| 21 | BIT | 23,000-30,000 | 32,000-49,000 | 44,400 | 600 | 500-1,350/mo | verified | `https://isc.bit.edu.cn` |
| 22 | SCUT | 26,000 (std ref) | 23,000-44,500 | 34,000-40,000 | 450 | Unconfirmed | partial | `https://sie.scut.edu.cn` |
| 23 | XMU | Unconfirmed | 60,000-78,000 total | Unconfirmed | 400 | 2,000/yr (Xiang'an) | partial | `https://admissions.xmu.edu.cn` |
| 24 | CQU | 18,000-22,000 (CN) | 21,000-49,000 | 25,000-38,000 | 400 | 4,750-9,000/yr | verified | `https://study.cqu.edu.cn` |
| 25 | CSU | 16,000-36,000 | 20,000-43,000 | 26,000-53,000 | 500 | 5,000-18,000/yr | verified | `https://intl.csu.edu.cn/` |
| 26 | JLU | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | Unconfirmed | unconfirmed | `http://cie.jlu.edu.cn` |
| 27 | DUT | 19,500-25,500 | 23,000-29,500 | 31,000-40,000 | 800 | 600-1,800/mo | verified | `https://sie.dlut.edu.cn` |
| 28 | NWPU | 22,000-25,000 | 30,000-33,000 | 38,000-42,000 | 600 | 5,400-10,800/yr | verified | `http://admission.nwpu.edu.cn/` |
| 29 | LZU | 20,000-35,000 (CN) | Unconfirmed | Unconfirmed | 600 | 900/mo; 1.8k-3k/sem | partial | `http://sice.lzu.edu.cn` |
| 30 | UESTC | 15,000-45,000 | 25,000 | 34,000 | 420 | 3,000-6,000/yr | verified | `http://admission.uestc.edu.cn` |

*\*HIT main campus (Harbin) unconfirmed on `hit.edu.cn`; Shenzhen campus verified UG 30,000/yr and Master 34,000-35,000/yr on `hitsz.edu.cn`.*

## Follow-Up Needed Before Importing Into `content/data/*.json`

1. **Direct PDF/browser check for the 4 fully unconfirmed portals**: HIT (`studyathit.hit.edu.cn`), WHU (`admission.whu.edu.cn`), Tongji (`study.tongji.edu.cn`), JLU (`cie.jlu.edu.cn`).
2. **Fill remaining `Unconfirmed` cells on the 10 partial portals**: Fudan (B/M/PhD), ZJU (B/M/PhD), USTC (B, app fee), BNU (M/PhD/app/dorm), RUC (app fee), Nankai (M/PhD), BUAA (B/M/PhD/app), SCUT (dorm), XMU (B/PhD annual), LZU (M/PhD).
3. **2026/2027 intake-specific variance**: Several official `.edu.cn` fee tables stay stable year over year, but always cross-check the latest PDF prospectus for English-taught surcharges, clinical medicine (MBBS), and joint-institute tuition before publishing.
