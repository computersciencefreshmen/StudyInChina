# Wave P — Live 2027 Scholarship Verification (40 Additional Flagship Entries)

- **Checked at**: `2026-12-23`
- **Branch**: `codex/wave-p-100pct-tuition-1100-schol-20261223`
- **Module**: `src/lib/data/scholarship-live-2027-p.ts` (`LIVE_2027_SCHOLARSHIP_ENRICHMENT_P`)
- **Selection**: 40 eligible flagship provincial (10), municipal (6), and C9/985/211 / CSC Type B & University (24) scholarships from the merged catalog, strictly excluding `BASE_SCHOLARSHIP_2027_ENRICHMENT` (`32`) and `LIVE_2027_SCHOLARSHIP_ENRICHMENT_O` (`40`).
- **Confirmed 2027 deadlines (`.edu.cn`/`.gov.cn` explicit, single-institution)**: **14 / 40** (`deadline2027` set to exact ISO `'2027-MM-DD'` date; remaining **26 / 40** honestly set to `null` with `cycleWindowHint` and `missingFieldsNote` — covering decentralized provincial/municipal umbrella programs, closed Dec 2026 R1 windows, and unconfirmed or third-party-only dates).

| # | Slug | Type | `deadline2027` | Tuition | Stipend (CNY/mo) | Official `.edu.cn`/`.gov.cn` URL | Notes |
|---|------|------|----------------|---------|------------------|----------------------------------|-------|
| 1 | `exp-prov-ne-jiangsu-jasmine-scholarship` | province | `null` | `full` | `null` | https://english.jsjyt.edu.cn/ | Decentralized; Jan 1–May 30 window, host cutoffs Apr 30–May 30 |
| 2 | `exp-prov-ne-zhejiang-government-scholarship` | province | `null` | `partial` | `null` | https://iec.zcmu.edu.cn/en/scholarship/zhejiang-provincial-government-scholarship | Decentralized (ZJU verified `2027-02-28`); ¥20k UG / ¥30k PG |
| 3 | `exp-prov-ne-shandong-government-scholarship` | province | `null` | `unknown` | `null` | https://www.sdjzu.edu.cn/english/International_Admissions/Academic_Education/Scholarship_policy.htm | Decentralized; host spring cutoffs Apr–Jun (QUST ~Apr 30, UJN ~Jun 10) |
| 4 | `exp-prov-ne-shanghai-government-class-a` | city | `null` | `full` | `null` | https://study.edu.sh.gov.cn/ | Decentralized (Fudan Dec 10, Tongji PG Mar 20, SJTU Mar 31, ECNU/ECUPL Apr 30) |
| 5 | `exp-prov-ne-shanghai-government-class-b` | city | `null` | `full` | `null` | https://study.edu.sh.gov.cn/ | Decentralized Class B (tuition+insurance); same host date spread |
| 6 | `exp-prov-ne-tianjin-government-scholarship` | city | `null` | `full` | `null` | https://sie.tju.edu.cn/en/jxj/tjszfjxj/ | Decentralized (TJU Sep 30, 2026–May 31, 2027; UG priority ~Apr 1) |
| 7 | `exp-prov-ne-beijing-government-scholarship` | city | `null` | `unknown` | `null` | https://english.beijing.gov.cn/ | Decentralized (BIT May 1, PKU PG ~May 31, USTB ~Jun 15) |
| 8 | `exp-prov-ne-liaoning-provincial-scholarship` | province | `null` | `full` | `3500` | https://sie.dlut.edu.cn/English.htm | Decentralized PhD track (DUT verified `2027-02-15`, ¥3,500/mo) |
| 9 | `exp-prov-ne-anhui-provincial-scholarship` | province | `null` | `unknown` | `null` | https://english.ahmu.edu.cn/5316/list.htm | Decentralized; quota assigned late Nov, host cutoffs Dec–Apr/May |
| 10 | `exp-prov-sw-guangdong-outstanding` | province | `null` | `partial` | `null` | https://www.scut.edu.cn/en/ | ¥10k UG / ¥20k MA / ¥30k PhD verified; BIT Zhuhai `2027-05-01` |
| 11 | `exp-prov-sw-hubei-government` | province | `null` | `unknown` | `null` | https://en.whu.edu.cn/ | Decentralized; spring windows Feb–Jun |
| 12 | `exp-prov-sw-hunan-government` | province | `null` | `unknown` | `null` | https://intl.csu.edu.cn/index.htm | Decentralized; Jan–Jun/Jul admission-aligned |
| 13 | `exp-prov-sw-shaanxi-sanqin` | province | `null` | `partial` | `null` | https://www.nwu.edu.cn/ | Enrolled Year 2+ autumn cycle (¥13k/¥20k/¥25k ref) |
| 14 | `exp-prov-sw-chongqing-mayor` | city | `null` | `unknown` | `null` | https://english.cqu.edu.cn/ | Decentralized; typical Dec/Jan–Apr/Jun |
| 15 | `exp-prov-sw-chengdu-belt-and-road` | city | `null` | `full` | `null` | https://en.uestc.edu.cn/ | Decentralized; typical Feb–Apr (select SWUFE tracks Jun 30) |
| 16 | `exp-prov-sw-gansu-silk-road` | province | `null` | `unknown` | `null` | https://apply.lzu.edu.cn/en/site/login | Traditional Jan 1–Mar 30; 2027 provincial notice unconfirmed |
| 17 | `exp-uni-c9-tsinghua-freshman` | university | `2027-02-28` | `full` | `null` | https://international.join-tsinghua.edu.cn/ | Verified R2 (Nov 21, 2026–Feb 28, 2027); R1 closed Nov 20, 2026 |
| 18 | `exp-uni-c9-tsinghua-csc-postgrad` | university | `null` | `full` | `3500` | https://yz.tsinghua.edu.cn/en/info/1027/1117.htm | 2-step process; department-specific cutoffs (Sep–Feb) |
| 19 | `exp-uni-c9-fudan-postgraduate-scholarship` | university | `null` | `full` | `3500` | https://iso.fudan.edu.cn/isoenglish/7650/list.htm | R1 CSC/SGS closed Dec 10, 2026; R2 Mar 1–31 general admission |
| 20 | `exp-uni-c9-sjtu-postgraduate-scholarship` | university | `2027-03-31` | `full` | `null` | https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/846 | Verified SJTU/SGS cutoff (CSC Type B final Feb 15, 2027) |
| 21 | `exp-uni-c9-zju-postgraduate-scholarship` | university | `2027-02-28` | `partial` | `null` | https://iczu.zju.edu.cn/admissionsen/ | Verified Zhejiang Gov & main PG cutoff (CSC closed Dec 31, 2026) |
| 22 | `exp-uni-c9-ustc-fellowship-pg` | university | `null` | `full` | `null` | https://ic.ustc.edu.cn/en/ | Third-party guides cite ~Feb 28; direct `.edu.cn` snippet unconfirmed |
| 23 | `exp-uni-c9-nju-international-scholarship` | university | `null` | `unknown` | `null` | https://hwxy.nju.edu.cn/English/ | CSC portal verified `2027-03-17`; standalone NJU cutoff unconfirmed |
| 24 | `exp-uni-c9-hit-international-scholarship` | university | `null` | `unknown` | `null` | https://studyathit.hit.edu.cn/ | Third-party guides cite ~Apr 20; direct `.edu.cn` snippet unconfirmed |
| 25 | `exp-uni-985a-bnu-new-international-student-scholarship` | university | `2027-03-10` | `full` | `2500` | https://admission-is.bnu.edu.cn/english/index.html | Verified PG cutoff (UG `2027-03-15`); ¥2k/¥2.5k/¥3k/mo |
| 26 | `exp-uni-985a-ruc-csc-high-level-postgrad` | csc | `2027-01-15` | `full` | `3500` | https://iso.ruc.edu.cn/ENGLISH/index.htm | Verified mandatory R1 for CSC Type B (`17:00 GMT+8`) |
| 27 | `exp-uni-985a-whu-csc-high-level-postgrad` | csc | `null` | `full` | `3500` | https://admission.whu.edu.cn/ | Secondary guides cite Feb 25, 2027; Agency 10486 |
| 28 | `exp-uni-985a-hust-csc-high-level-postgrad` | csc | `2027-02-25` | `full` | `3500` | https://iso.hust.edu.cn/ | Verified on `hust.edu.cn` (Agency 10487, incl. language test) |
| 29 | `exp-uni-985a-nankai-csc-high-level-postgrad` | csc | `2027-03-10` | `full` | `3500` | https://sie.nankai.edu.cn/sch/list.htm | Verified Nankai portal cutoff (CSC system late Mar, Agency 10055) |
| 30 | `exp-uni-985a-sysu-csc-high-level-postgrad` | csc | `null` | `full` | `3500` | https://iso.sysu.edu.cn/ | 2027 guide not yet published on `iso.sysu.edu.cn` |
| 31 | `exp-uni-985a-scut-csc-high-level-postgrad` | csc | `2027-03-31` | `full` | `3500` | https://sie.scut.edu.cn/ | Verified 2027 SCUT Prospectus CSC deadline (self-funded PG Jun 15) |
| 32 | `exp-uni-985a-xmu-csc-high-level-postgrad` | csc | `2027-02-20` | `full` | `3500` | https://admissions.xmu.edu.cn/ | Verified on `xmu.edu.cn` (Dec 1, 2026–Feb 20, 2027, Agency 10384) |
| 33 | `exp-uni-985a-tongji-excellence-scholarship` | university | `2027-03-20` | `unknown` | `null` | https://study.tongji.edu.cn/ | Verified PG window Jan 10–Mar 20, 2027 (CSC closed Dec 20, 2026) |
| 34 | `exp-uni-985b-seu-president-scholarship` | university | `2027-05-30` | `full` | `null` | https://cis.seu.edu.cn/ | Verified SEU window Nov 2026–May 30, 2027 (CSC earlier ~Feb 28) |
| 35 | `exp-uni-985b-npu-president-scholarship` | university | `null` | `full` | `null` | https://studyat.nwpu.edu.cn/ | Secondary guides cite PG Apr 30 / UG May 20, 2027 |
| 36 | `exp-uni-985b-uestc-new-international-student` | university | `null` | `unknown` | `null` | https://en.uestc.edu.cn/Admissions.htm | UG autumn verified Jun 15 (CSCA req.); YES Mar 25; uni schol separate |
| 37 | `exp-gap-lzu-csc-university-program` | csc | `2027-02-28` | `full` | `3500` | https://apply.lzu.edu.cn/en/site/login | Verified PG cutoff on `lzu.edu.cn` (UG May 15, Agency 10730) |
| 38 | `exp-gap-cau-international-scholarship` | csc | `null` | `full` | `3500` | https://admissions.cau.edu.cn/en/ | Agency 10019; 2027 exact CSC cutoff pending on `.edu.cn` |
| 39 | `exp-gap-ustb-chancellor-dingxin-scholarship` | university | `2027-04-30` | `full` | `null` | https://iscen.ustb.edu.cn/ | Verified on `ustb.edu.cn` (Nov 1, 2026–Apr 30, 2027) |
| 40 | `gap-sch-mew-nss-dut-csc-high-level` | csc | `2027-02-15` | `full` | `3500` | https://sie.dlut.edu.cn/English/Scholarship1/CSC_Scholarship/Chinese_University_Program.htm | Verified on `dlut.edu.cn` (Nov 1, 2026–Feb 15, 2027, Agency 10141) |

## Validation

- Validated via temporary `.ts` script (`tsx.cmd --conditions=react-server`, deleted immediately after): 40 unique slugs, all present in merged catalog, 0 collisions with `BASE_SCHOLARSHIP_2027_ENRICHMENT` (32) or `LIVE_2027_SCHOLARSHIP_ENRICHMENT_O` (40), valid ISO `2027-MM-DD` dates or `null`, valid `.edu.cn`/`.gov.cn` URLs, `verifiedAt: '2026-12-23'`, 0 backticks.
- `npx eslint --max-warnings=0 src/lib/data/scholarship-live-2027-p.ts` passed with 0 errors and 0 warnings.
