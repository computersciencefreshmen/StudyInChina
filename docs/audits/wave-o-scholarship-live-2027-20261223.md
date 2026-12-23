# Wave O — Live 2027 Scholarship Verification (40 Flagship Entries)

- **Checked at**: `2026-12-23`
- **Branch**: `codex/wave-o-live-enrichment-20261223`
- **Module**: `src/lib/data/scholarship-live-2027-o.ts` (`LIVE_2027_SCHOLARSHIP_ENRICHMENT_O`)
- **Selection**: 40 eligible flagship provincial (10), municipal (6), and C9/985/211 / CSC Type B & Silk Road (24) scholarships from the merged catalog, strictly excluding `BASE_SCHOLARSHIP_2027_ENRICHMENT` keys.
- **Confirmed 2027 deadlines (`.edu.cn`/`.gov.cn` explicit)**: **8 / 40** (`deadline2027` set to exact ISO date; remaining **32 / 40** honestly set to `null` with `cycleWindowHint` and `missingFieldsNote`).

| # | Slug | Type | `deadline2027` | Tuition | Stipend (CNY/mo) | Official `.edu.cn` URL | Notes |
|---|------|------|----------------|---------|------------------|------------------------|-------|
| 1 | `xian-belt-and-road` | city | `null` | `unknown` | `null` | https://sie.xjtu.edu.cn/ | No separate form; tied to XJTU degree rounds |
| 2 | `bfsu-beijing-government-annual` | city | `null` | `unknown` | `null` | https://study.bfsu.edu.cn/ | 2027 exact cutoff not confirmed on `bfsu.edu.cn` |
| 3 | `jnu-guangdong-government-international-students` | province | `null` | `partial` | `null` | https://zsb.jnu.edu.cn/2025/1205/c40322a847522/page.htm | Admissions-linked; enrolled review typically Jul |
| 4 | `gap-wave8-bit-beijing-government-scholarship` | city | `2027-05-01` | `full` | `null` | https://isc.bit.edu.cn/aboutbit/faq/3714638c555d436b815ec089176975e4.htm | Verified on `bit.edu.cn` (Beijing Campus only) |
| 5 | `gap-wave4-depth-bjfu-beijing-government-scholarship-2026` | city | `null` | `unknown` | `null` | https://english.bjfu.edu.cn/docs/2025-11/4092e0495fdc4546ab0774035f5ab258.pdf | 2027 notice pending on `bjfu.edu.cn` |
| 6 | `gap-sch-mew-nss-cupl-beijing-government` | city | `null` | `unknown` | `null` | https://sis.cupl.edu.cn/ | Annual Dec–May cycle; exact 2027 date pending |
| 7 | `gap-mve-ecs-ecust-shanghai-government-scholarship` | city | `null` | `full` | `null` | https://ies.ecust.edu.cn/en/msg.php?id=74 | Typical PG ~Apr 15 / UG ~Apr 30; verify 2027 |
| 8 | `gap-wave8-ecupl-shanghai-government-scholarship-2026` | city | `2027-04-30` | `full` | `null` | https://study.ecupl.edu.cn/2025/1225/c10482a223929/page.htm | Verified on `ecupl.edu.cn` (Nov 1, 2026–Apr 30, 2027) |
| 9 | `gap-wave8-njust-jasmine-jiangsu-government-scholarship` | province | `null` | `unknown` | `null` | https://study.njust.edu.cn/_upload/article/files/e8/3f/c3c7e97048e3b11aee364e1366c5/9865a722-5e5b-409d-b92c-0ea2360b2666.pdf | Provincial spring wave Mar–May; 2027 pending |
| 10 | `gap-wave8-njust-nanjing-municipal-government-joint-scholarship` | city | `null` | `unknown` | `null` | https://study.njust.edu.cn/_upload/article/files/e8/3f/c3c7e97048e3b11aee364e1366c5/9865a722-5e5b-409d-b92c-0ea2360b2666.pdf | 2027 opening/closing pending on `njust.edu.cn` |
| 11 | `gap-mve-ecma-njucm-study-in-jiangsu-2026` | province | `null` | `partial` | `null` | https://iec.njucm.edu.cn/en/detail/1375.html | RMB 18,000/person verified; 2026 closed May 15 |
| 12 | `gap-mew-csw-fzu-fujian-government-scholarship` | province | `2027-04-30` | `full` | `null` | https://oce.fzu.edu.cn/info/1025/7987.htm | Verified on `fzu.edu.cn` (CSC separate Jan 30, 2027) |
| 13 | `gap-wave8-hrbnu-heilongjiang-government-scholarship` | province | `null` | `unknown` | `null` | https://iic.hrbnu.edu.cn/ru/?a=list&c=content&catid=49 | Typical cutoff ~Apr 1; 2027 not yet on `.edu.cn` |
| 14 | `gap-sch-mew-nss-hebut-hebei-government` | province | `null` | `unknown` | `null` | https://eweb.hebut.edu.cn/admission/InternationalStudents/prospectus/c2e3c53b6e504f73b64126923fe2a6a6.htm | Primary full track is CSC Type B (10080) |
| 15 | `gap-wave4-sch-cdut-sichuan-government` | province | `null` | `unknown` | `null` | https://cie.cdut.edu.cn/info/1048/1697.htm | Rolling spring cycle through ~Jun 15 |
| 16 | `gap-wave3-sch-cust-jilin-provincial` | province | `null` | `unknown` | `null` | https://sie.cust.edu.cn/docs/2026-06/043592cdd3424231b7c80f8e5179d59a.pdf | 2027 recruitment PDF pending on `cust.edu.cn` |
| 17 | `peking-university-international-student` | university | `null` | `full` | `null` | https://www.isd.pku.edu.cn/en/detail.php?id=819 | PG opened Oct 26, 2026; dept cutoffs vary |
| 18 | `gap-pku-depth-cgs-advanced-graduate` | csc | `null` | `full` | `3500` | https://www.isd.pku.edu.cn/en/detail.php?id=819 | School-specific cutoffs (select tracks Feb 28) |
| 19 | `xian-jiaotong-university-international-student` | university | `null` | `partial` | `null` | https://sie.xjtu.edu.cn/en/BKYY.pdf | General UG R1 May 15, 2027; schol dates separate |
| 20 | `bupt-chinese-government` | csc | `null` | `full` | `3500` | https://ois.bupt.edu.cn/Scholarships/Chinese_government_scholarship.htm | Type B typically Nov/Dec–Mar/Apr |
| 21 | `gap-wave8-bit-international-student-scholarship` | university | `2027-05-01` | `full` | `null` | https://isc.bit.edu.cn/aboutbit/faq/3714638c555d436b815ec089176975e4.htm | Verified on `bit.edu.cn` (CSC R1 Feb 15, R2 Apr 15) |
| 22 | `gap-sch-mew-ne-bjtu-csc-and-silk-road` | csc | `null` | `full` | `3500` | https://www.bjtu.edu.cn/docs/2024-05/37c25c5fe30840559f6ae4c03d861a28.pdf | Agency 10004; 2027 Silk Road date pending |
| 23 | `gap-mew-csw-ccnu-cgs-silk-road-2026` | csc | `null` | `full` | `3500` | https://cice.ccnu.edu.cn/info/1235/7411.htm | Typical Nov 1–Feb 20; verify 2027 on `.edu.cn` |
| 24 | `gap-sparse-depth-0808-csu-university-scholarship` | university | `null` | `unknown` | `null` | https://intl.csu.edu.cn/English/Scholarship/University_Scholarship.htm | Prior May 31 (2027 Silk Road May 20 verified) |
| 25 | `gap-mew-scws-cug-cgs-high-level-postgraduate-2026` | csc | `null` | `full` | `3500` | https://eniec.cug.edu.cn/Scholarships/Chinese_Government_Scholarships/High_Level_Postgraduate_Program.htm | 2027 guide live (Agency 10491, GPA 3.5); exact Feb day unconfirmed on snippet |
| 26 | `gap-mew-scws-cug-president-scholarship` | university | `null` | `unknown` | `null` | https://eniec.cug.edu.cn/Scholarships/CUG_President_Scholarship.htm | Annual window typically Jan 1–Jun 1 |
| 27 | `gap-sch-mew-nss-dut-president` | university | `2027-02-15` | `unknown` | `null` | https://sie.dlut.edu.cn/English/Scholarship1/DUT_Scholarship/DUT_Scholarship.htm | Verified PG scholarship window on `dlut.edu.cn` (Nov 1, 2026–Feb 15, 2027) |
| 28 | `gap-mve-ecs-hhu-csc-high-level-2026` | csc | `null` | `full` | `3500` | https://cie.hhu.edu.cn/2025/1030/c14608a309299/pagem.htm | Agency 10294; batches late Dec / mid-Feb |
| 29 | `gap-wave8-hnu-csc-high-level-postgraduate` | csc | `null` | `full` | `3500` | https://www-en.hnu.edu.cn/__local/E/41/32/CBDFCD7B49E885A62AA9BE4753B_27BDAE72_4851A.pdf | Typical Jan–Apr window; 2027 pending |
| 30 | `gap-wave8-jlu-csc-high-level-postgraduate-type-b` | csc | `null` | `full` | `3500` | https://cie.jlu.edu.cn/info/1079/3598.htm | Agency 10183; 2027 notice not indexed on `jlu.edu.cn` |
| 31 | `gap-mve-ecs-nuaa-csc-silk-road-2026` | csc | `2027-02-25` | `full` | `3500` | https://cie.nuaa.edu.cn/2026/0317/c16510a394633/page.htm | Verified on `nuaa.edu.cn` (Nov 1, 2026–Feb 25, 2027, Agency 10287) |
| 32 | `gap-wave8-sdu-csc-type-b` | csc | `2027-02-06` | `full` | `3500` | https://istudy.sdu.edu.cn/info/1291/3949.htm | Verified on `istudy.sdu.edu.cn` |
| 33 | `gap-wave8-scut-international-scholarship-excellence` | university | `null` | `unknown` | `null` | https://sie.scut.edu.cn/29046/list.htm | Typical PG Jun 15 / UG Jun 30; verify 2027 |
| 34 | `gap-mew-csw-swjtu-presidential-scholarship-2026` | university | `2027-05-30` | `full` | `null` | https://sie.swjtu.edu.cn/info/1014/3042.htm | Verified on `sie.swjtu.edu.cn` (2027–2028 guide) |
| 35 | `gap-mew-csw-swjtu-cgs-silk-road-2026` | csc | `null` | `full` | `3500` | https://sie.swjtu.edu.cn/info/1014/3182.htm | 2027 list states May 2027 (no exact day yet) |
| 36 | `gap-wave5-west-swu-csc-silk-road-excellence-education-2026` | csc | `null` | `full` | `3500` | https://admissions.swu.edu.cn/info/1023/1272.htm | Typical Jan 1–May 15; 2027 brochure not on `swu.edu.cn` |
| 37 | `gap-clw-sw-sysu-international-student-scholarship-2026` | university | `null` | `full` | `null` | https://iso.sysu.edu.cn/en/application/scholarship/1420586.htm | Progressive rounds Apr–May; 2027 date pending |
| 38 | `gap-breadth-sch-tju-silk-road-2026` | csc | `null` | `full` | `3500` | https://sie.tju.edu.cn/en/jxj/zgzfjxj/202604/t20260409_324590.html | 2026/2027 closed May 18, 2026; 2027/2028 pending |
| 39 | `gap-wave8-whut-csc-type-b-university-program` | csc | `null` | `full` | `3500` | https://sie.whut.edu.cn/english/ist/po/202602/t20260227_1385159.shtml | Agency 10497; typical Dec–Mar 31 |
| 40 | `gap-mve-jzh-suda-international-scholarship` | university | `null` | `unknown` | `null` | https://eng.suda.edu.cn/Admission/ | Auto-eval alongside CSC Type B (~late Feb) |
