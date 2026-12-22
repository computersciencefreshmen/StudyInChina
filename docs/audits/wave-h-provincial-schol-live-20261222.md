# Wave H — Provincial & Municipal Scholarships Live Verification Audit (`2026-12-22`)

**File updated**: `src/lib/data/scholarship-shards/shard-11-provincial-2027.ts`  
**Worktree**: `.codex-patches/sprint3-20261214` (branch `codex/wave-h-live-collection-20261222`)  
**Policy**: Strictly **"Unknown means unknown"** — `deadline` / `deadline2027` is set to `'YYYY-MM-DD'` **only** when directly confirmed on an official `.edu.cn` 2027-intake notice. Unconfirmed 2027 cutoffs remain `null`. Zero fabricated stipends, deadlines, or URLs.

---

## Summary Before vs. After

| Metric | Before (2026-12-21) | After (2026-12-22) | Delta |
| --- | ---: | ---: | ---: |
| Total scholarships in shard 11 | 32 | **32** | 0 (in-place verification) |
| Unique `id` / `slug` / `SHARD_ENRICHMENT` keys | 32 | **32** | 0 |
| Invalid `universityIds` refs | 0 | **0** | 0 |
| Confirmed 2027 deadlines (`'YYYY-MM-DD'`) | 0 | **2** | **+2** (`USTB`, `SUS`) |
| Honest `deadline: null` (2027 TBC) | 32 | **30** | -2 |
| Entries with `verifiedAt: '2026-12-22'` | 0 | **32** | **+32** |
| Upgraded official `.edu.cn` URLs (HTTP 200 verified) | — | **9** | Dead/generic links replaced |
| Stipend / coverage / scope factual corrections | — | **10** | Hebei, Fujian, Jiangxi, Qinghai, Tibet, Liaoning, Inner Mongolia, UCAS, SUS, MUC |
| Raw English region names in `zh` notes (`Beijing政府`, etc.) | 32 | **0** | All localized to natural Chinese |
| Non-comment literal backticks / forbidden tokens | 0 | **0** | Clean |

---

## Key Factual Corrections & Upgrades

1. **Two newly confirmed 2027 deadlines (`.edu.cn`)**:
   - **USTB (`schol-prov2027-university-of-science-and-technology-beijing`)**: `deadline: '2027-06-15'` — USTB 2027 BGS freshman application window runs `2026-11-01` to `2027-06-15` (continuing students apply in April 2027). Upgraded `applicationUrl` to `https://onlineapply.ustb.edu.cn/` (HTTP `200`).
   - **SUS (`schol-prov2027-shanghai-university-of-sport`)**: `deadline: '2027-04-30'` — 2027 SUS SGS brochure window runs `2026-12-01` to `2027-04-30` for September 2027 intake (dual portal with `study.edu.sh.gov.cn/apply/`, agency code `10277`). Fixed summary name `上海体育学院` to `上海体育大学` and set `officialSourceUrl` to `https://wsc.sus.edu.cn/` (HTTP `200`).
2. **Stipend & coverage corrections**:
   - **Qinghai University (`qhu`)**: Revised overstated `full` / `¥2,500/mo` estimate down to match official Qinghai provincial regulation (`《青海省外国留学生政府奖学金管理办法（试行）》` on `qinghai.gov.cn`): `tuition: 'partial'`, `stipendCnyPerMonth: null`, `accommodation: 'unknown'`, `insurance: 'unknown'`, annual tiers ¥15,000 (UG), ¥18,000 (Master), ¥20,000 (PhD), ¥36,800 (UG exchange default).
   - **Tibet University (`utibet`)**: Replaced unreachable `gjc.utibet.edu.cn` URL (TLS handshake failure / empty reply) with `https://www.utibet.edu.cn/` (HTTP `200`); revised unconfirmed full/¥2,500/mo claim to honest `unknown` / `null` since standalone regional foreign-student tiers are not publicly published.
   - **Hebei Normal University (`hebtu`)**: Corrected `¥10,000–¥20,000` to official HEBNU tiers: ¥5,000 (UG), ¥15,000 (Master), ¥20,000 (PhD).
   - **Huaqiao University (`hqu`)**: Replaced unreachable `https://www.hqu.edu.cn/` (empty reply) with `https://zsc.hqu.edu.cn/` (HTTP `200`); specified official Fujian tiers ¥30,000 (UG), ¥40,000 (Master — confirmed on HQU 2026–2027 notice), ¥50,000 (PhD).
   - **Nanchang University (`ncu`) & Jiangxi Normal University (`jxnu`)**: Standardized to official Jiangxi tiers: Class A ¥25,000/yr (Master/PhD), Class B ¥20,000/yr (UG), Class C ¥6,000/yr (non-degree >=6 mo).
   - **Shenyang Normal University (`synu`)**: Clarified Liaoning Provincial Government Scholarship is primarily a **full Doctoral** track (UG/Master normally via CSC/school awards); noted SYNU public notices emphasize CSC/ICLT.
   - **Inner Mongolia Normal University (`imnu`)**: Removed `¥10,000–¥30,000` range (identified as domestic graduate scholarship standard, not international student awards) and marked exact 2027 international RMB tier TBC.
   - **UCAS (`ucas`)**: Narrowed `degreeScope` to Master/Doctorate graduate tracks and added confirmed ¥600 application fee exemption for BGS recipients.
   - **Minzu University of China (`muc`)**: Clarified full = 1-year tuition waiver, half = 2nd-semester tuition waiver (no cash stipend), campus review ~Jan 12.
   - **CUPB (`cupb`)**: Kept `deadline2027: null` because UG (May 15) and PG (May 30) split dates appear as recurring annual guidelines without a single unified 2027 BGS date.
3. **WAF / probe reachability notes**:
   - `ois.bupt.edu.cn` (HTTP `412`), `coe.yzu.edu.cn` (HTTP `412`), and `sice.cufe.edu.cn/admissions/` (HTTP `403`) returned campus WAF responses under automated requests and remain noted for manual browser verification.
   - Secondary online-application portals `cie-registration.cup.edu.cn` and `lxnd.ncu.edu.cn` encountered TLS handshake errors from the probe host, so HTTP `200` official IEC portals (`www.cup.edu.cn/overseas/`, `iec.ncu.edu.cn`) are preserved as primary links.

---

## Full 32-Entry Verification Table

| # | Scholarship ID | Region | 2027 Deadline | Stipend / Coverage Verified | Application URL (Status) | Official Source URL |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `schol-prov2027-university-of-science-and-technology-beijing` | Beijing | `2027-06-15` | A/B/C: tuition, dorm/subsidy, insurance | https://onlineapply.ustb.edu.cn/ (200) | https://iscen.ustb.edu.cn/ |
| 2 | `schol-prov2027-china-agricultural-university` | Beijing | `null` | A/B/C tuition waiver tiers; Nov–May window | https://apply.cau.edu.cn/ (200) | https://admissions.cau.edu.cn/en/ |
| 3 | `schol-prov2027-beijing-university-of-posts-and-telecommunications` | Beijing | `null` | 1-yr or half-yr tuition waiver | https://ois.bupt.edu.cn/ (412 WAF) | https://ois.bupt.edu.cn/ |
| 4 | `schol-prov2027-communication-university-of-china` | Beijing | `null` | Full/partial tuition + insurance | https://icuc.cuc.edu.cn/ (200) | https://icuc.cuc.edu.cn/ |
| 5 | `schol-prov2027-central-university-of-finance-and-economics` | Beijing | `null` | Full/partial tuition waiver | https://sice.cufe.edu.cn/admissions/ (403 WAF) | https://sice.cufe.edu.cn/admissions/ |
| 6 | `schol-prov2027-minzu-university-of-china` | Beijing | `null` | Full 1-yr / half 2nd-sem tuition (no cash); ~Jan 12 | https://cie.muc.edu.cn/ (200) | https://cie.muc.edu.cn/ |
| 7 | `schol-prov2027-china-university-of-petroleum-beijing` | Beijing | `null` | 1st/2nd class tuition waiver; typical UG May 15 / PG May 30 | https://www.cup.edu.cn/overseas/ (200) | https://www.cup.edu.cn/overseas/ |
| 8 | `schol-prov2027-china-university-of-geosciences-beijing` | Beijing | `null` | Full/partial tuition (post-registration) | https://bm.cugb.edu.cn/gjhzyjl-en/study-in-cugb/admission/ (200) | https://bm.cugb.edu.cn/gjhzyjl-en/study-in-cugb/admission/ |
| 9 | `schol-prov2027-university-of-chinese-academy-of-sciences` | Beijing | `null` | Grad tuition waiver + ¥600 fee exemption | https://english.ucas.ac.cn/index.php/admission/international-students (200) | https://english.ucas.ac.cn/index.php/admission/international-students |
| 10 | `schol-prov2027-shanghaitech-university` | Shanghai | `null` | SGS A (¥2,500–¥3,500/mo) / B; quota TBC | https://www.shanghaitech.edu.cn/en/global/main.htm (200) | https://www.shanghaitech.edu.cn/en/global/main.htm |
| 11 | `schol-prov2027-shanghai-conservatory-of-music` | Shanghai | `null` | SGS A/B; 2026 list published Jul 2026 | https://www.shcmusic.edu.cn/1659/ (200) | https://www.shcmusic.edu.cn/1659/ |
| 12 | `schol-prov2027-shanghai-university-of-sport` | Shanghai | `2027-04-30` | A: tuition/dorm/ins + ¥2,500/3,000/3,500; B: tuition+ins | https://admission.sus.edu.cn/ (200) | https://wsc.sus.edu.cn/ |
| 13 | `schol-prov2027-china-university-of-mining-and-technology` | Jiangsu | `null` | Jasmine prov. std (Full ¥1,500/mo; Part ¥20k/¥30k); quota TBC | https://sac.cumt.edu.cn/index.htm (200) | https://sac.cumt.edu.cn/index.htm |
| 14 | `schol-prov2027-china-pharmaceutical-university` | Jiangsu | `null` | Jasmine prov. std (Full ¥1,500/mo; Part ¥20k/¥30k) | https://international.cpu.edu.cn/ (200) | https://international.cpu.edu.cn/ |
| 15 | `schol-prov2027-jiangsu-university` | Jiangsu | `null` | Jasmine prov. std + outstanding-student awards | https://oec.ujs.edu.cn/ (200) | https://oec.ujs.edu.cn/ |
| 16 | `schol-prov2027-yangzhou-university` | Jiangsu | `null` | Jasmine prov. std (grad school awards often Apr 30) | https://coe.yzu.edu.cn/ (412 WAF) | https://coe.yzu.edu.cn/ |
| 17 | `schol-prov2027-nanjing-tech-university` | Nanjing | `null` | ¥10,000/yr (UG), ¥20,000/yr (Master/PhD) | https://coe.njtech.edu.cn/info/1027/2719.htm (200) | https://coe.njtech.edu.cn/info/1027/2719.htm |
| 18 | `schol-prov2027-ningbo-university` | Ningbo | `null` | A ¥30k / B ¥20k / C ¥6k/yr; typical Apr 1–Jul 30 | https://is.nbu.edu.cn/ (200) | https://icnbu.nbu.edu.cn/ |
| 19 | `schol-prov2027-wenzhou-medical-university` | Zhejiang | `null` | A ¥30k / B ¥20k / C ¥6k/yr | https://sis.wmu.edu.cn/en/ (200) | https://sis.wmu.edu.cn/en/ |
| 20 | `schol-prov2027-zhejiang-normal-university` | Zhejiang | `null` | A ¥30k / B ¥20k / C ¥6k/yr; typical Feb 1–Jun 30 | https://admission.zjnu.edu.cn/ (200) | https://iso.zjnu.edu.cn/ |
| 21 | `schol-prov2027-wenzhou-university` | Zhejiang | `null` | A ¥30k / B ¥20k/yr; autumn review (Oct–Nov) | https://cie.wzu.edu.cn/ (200) | https://cie.wzu.edu.cn/ |
| 22 | `schol-prov2027-hkust-guangzhou` | Guangdong | `null` | ¥10k UG / ¥20k Master / ¥30k PhD; 2026 list Sep 4, 2026 | https://mfa-ca.hkust-gz.edu.cn/admissions/ (200) | https://mfa-ca.hkust-gz.edu.cn/admissions/ |
| 23 | `schol-prov2027-dongguan-university-of-technology` | Guangdong | `null` | ¥10k UG / ¥20k Master (PhD ¥30k prov.); typical Jun 10 | https://gjxy.dgut.edu.cn/ (200) | https://gjxy.dgut.edu.cn/ |
| 24 | `schol-prov2027-shenyang-normal-university` | Liaoning | `null` | Full PhD track (¥3,000–¥3,500/mo); SYNU quota TBC | https://cie.synu.edu.cn/zsjz/list.htm (200) | https://cie.synu.edu.cn/zsjz/list.htm |
| 25 | `schol-prov2027-yantai-university` | Shandong | `null` | ¥30,000/yr provincial subsidy or tuition waiver | https://web.ytu.edu.cn/egjjlxy/Admissions.htm (200) | https://web.ytu.edu.cn/egjjlxy/Admissions.htm |
| 26 | `schol-prov2027-huaqiao-university` | Fujian | `null` | ¥30k UG / ¥40k Master / ¥50k PhD | https://zsc.hqu.edu.cn/ (200) | https://zsc.hqu.edu.cn/ |
| 27 | `schol-prov2027-nanchang-university` | Jiangxi | `null` | A ¥25k PG / B ¥20k UG / C ¥6k/yr | https://iec.ncu.edu.cn/ (200) | https://iec.ncu.edu.cn/ |
| 28 | `schol-prov2027-jiangxi-normal-university` | Jiangxi | `null` | A ¥25k PG / B ¥20k UG / C ¥6k/yr | https://laihua.jxnu.edu.cn/2025/1126/c5944a286482/page.htm (200) | https://laihua.jxnu.edu.cn/2025/1126/c5944a286482/page.htm |
| 29 | `schol-prov2027-hebei-normal-university` | Hebei | `null` | ¥5k UG / ¥15k Master / ¥20k PhD; typical Jun 30 / Oct 1–30 | https://cice.hebtu.edu.cn/a/lxsd/zsxx/xlxw/index.html (200) | https://cice.hebtu.edu.cn/a/lxsd/zsxx/xlxw/index.html |
| 30 | `schol-prov2027-inner-mongolia-normal-university` | Inner Mongolia | `null` | Comprehensive regional package; exact 2027 RMB TBC | https://gjjl.imnu.edu.cn/ (200) | https://gjjl.imnu.edu.cn/ |
| 31 | `schol-prov2027-qinghai-university` | Qinghai | `null` | ¥15k UG / ¥18k Master / ¥20k PhD / ¥36.8k exchange | https://wsb1.qhu.edu.cn/lxqd/zsjz.htm (200) | https://wsb1.qhu.edu.cn/lxqd/zsjz.htm |
| 32 | `schol-prov2027-tibet-university` | Tibet | `null` | Standalone regional tier TBC (CSC follows national std) | https://www.utibet.edu.cn/ (200) | https://www.utibet.edu.cn/ |

---

## Validation Results

Executed in `D:\学过的课程\github_profile_work\StudyInChina\.codex-patches\sprint3-20261214`:
- `.\node_modules\.bin\tsx.cmd --conditions=react-server` validation: **passed** (`count: 32`, `uniqueIds: 32`, `uniqueSlugs: 32`, `enrichKeys: 32`, `keyMismatch: 0`, `badUni: 0`, `badDates: 0`, `badUrls: 0`, `badVer: 0`, `rawZhRegion: 0`, `backticks: 0`, `forbidden: false`, `datedCount: 2`).
- `npx eslint --max-warnings=0 src/lib/data/scholarship-shards/shard-11-provincial-2027.ts`: **passed** (0 errors, 0 warnings).
