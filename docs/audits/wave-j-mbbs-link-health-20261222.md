# Wave J MBBS Live Link-Health & Tuition Verification Audit (2026-12-22)

- **Date**: 2026-12-22 (initial HTTP probe timestamp: `2026-12-22T03:08:42.265Z`)
- **Worktree**: `D:\学过的课程\github_profile_work\StudyInChina\.codex-patches\sprint3-20261214`
- **Branch**: `codex/wave-j-deep-collection-20261222`
- **Scope**:
  - All **43** rows in `src/lib/collections/mbbs-2027-official.ts` (live HTTP GET + redirect follow + soft-404 / meta-refresh / JS-redirect body scan + `curl.exe` cross-check for TLS/header/WAF failures)
  - Key external medical-council URLs (`wdoms.org`, `nmc.org.in`, `slmc.gov.lk`, `bmdc.org.bd`, `pmdc.pk`, `pmc.gov.pk`, plus `slmc.gov.lk/website/institutions.php` found in `src/`)
  - Primary `.edu.cn` tuition verification for the 4 previously unconfirmed entries (`mbbs-stu`, `mbbs-shzu`, `mbbs-nbu`, `mbbs-ahmu`) and MOE whitelist re-check for `mbbs-sjtu`

## Executive Summary

| Category | Count | Details |
| --- | ---: | --- |
| Total MBBS entries audited | **43** | All unique IDs/slugs; 100% HTTPS `.edu.cn` |
| Clean HTTP 200 OK (no change needed) | **30** | Live HTML portals/brochures verified directly (no soft-404 markers) |
| Replaced in `mbbs-2027-official.ts` | **7** | `mbbs-njmu` (410 Gone → 2027 official notice), `mbbs-wmu` (soft-404 → `En24/Home.htm`), `mbbs-sjtu` (meta-refresh stub → `global.sjtu.edu.cn`), `mbbs-sysu` (JS redirect → `/en/index.htm`), `mbbs-stu` (TLS fail → 2026 SUMC PDF brochure), `mbbs-nbu` (CN portal → `is.nbu.edu.cn/` + fee PDF), `mbbs-ahmu` (wrong graduate brochure → 2026 UG brochure PDF) |
| Transport / anti-bot quirks (left intact) | **5** | `mbbs-cmu` (curl 200 / Node legacy TLS), `mbbs-scu` (curl 200 / Node header quirk), `mbbs-tmu` (runner timeout), `mbbs-zzu` (runner timeout; linked from `www.zzu.edu.cn`), `mbbs-yzu` (HTTP 412 RuiShu WAF) |
| Unconfirmed fee kept honest | **1** | `mbbs-shzu` (HTTP 200 portals live, no direct `.edu.cn` fee PDF found; kept `unconfirmed on direct .edu.cn`) |
| Unconfirmed fees **upgraded via primary `.edu.cn` PDFs** | **3 of 4** | `mbbs-stu` (**¥40,000/yr** EN, ¥30,000 CN), `mbbs-nbu` (**¥38,000/yr**), `mbbs-ahmu` (**¥31,200/yr**) |
| `mbbs-sjtu` `verify` flag | **Preserved** | `moe.gov.cn` search confirms SJTU is absent from 2021 (`教外厅函〔2021〕6号`) & 2023 (`教外厅函〔2023〕10号`) MOE English MBBS whitelists |

> [!NOTE]
> `verifiedAt` on the 7 edited rows was intentionally kept at `'2026-12-20'` / `'2026-12-21'` because `tests/unit/wave-e-verified-growth.test.ts:55` and `tests/unit/wave-f-data-expansion.test.ts:125` (both outside Wave J ownership) strictly assert `['2026-12-20', '2026-12-21'].includes(entry.verifiedAt)`. Coordinator can widen that allowlist to include `'2026-12-22'` in a follow-up test wave.

## Follow-Up Findings for Other Owners

1. **DEAD medical-council deep link in `src/lib/countries/*`**: `https://slmc.gov.lk/website/institutions.php` returns **HTTP 404 Not Found**. Replace with `https://www.slmc.gov.lk/en` (or verified new recognized-institutions path) in a country-guide wave.
2. **`pmc.gov.pk` is retired/unauthorized**: Both `https://www.pmc.gov.pk/` and `https://pmc.gov.pk/` serve a 183-byte `Unauthorized Access!` page (`Last-Modified: Wed, 22 Jan 2020`). Always reference **`https://pmdc.pk/`** (HTTP 200 clean TLS; note `www.pmdc.pk` fails Node strict chain check).
3. **Cloudflare bot-challenge sites (do not bypass)**: `wdoms.org`, `search.wdoms.org`, and `bmdc.org.bd` return HTTP 403 `Cf-Mitigated: challenge`. Treat as live-behind-WAF rather than dead links.

## Complete 43-Row MBBS Link-Health Table

| # | ID | University (EN / ZH) | Initial HTTP | Body Size | Verdict | Initial Page Title | Updated Tuition Display | Official Source URL | Verification & Action Notes |
| ---: | --- | --- | ---: | ---: | --- | --- | --- | --- | --- |
| 1 | `mbbs-zju` | Zhejiang University (浙江大学) | 200 | 70,658 B | OK | International Admissions Of Zhejiang University | ¥42,800 / year (verify 2027 campus fee) | `https://iczu.zju.edu.cn/admissionsen/` |  |
| 2 | `mbbs-tongji` | Tongji University (同济大学) | 200 | 31,694 B | OK | 同济大学留学生办公室 | ¥45,000 / year | `https://study.tongji.edu.cn/` |  |
| 3 | `mbbs-xjtu` | Xi'an Jiaotong University (西安交通大学) | 200 | 41,757 B | OK | 国际教育学院 | ¥60,000 / year (verify 2027 notice; older guides ¥40,000) | `https://sie.xjtu.edu.cn/` |  |
| 4 | `mbbs-xmu` | Xiamen University (厦门大学) | 200 | 31,756 B | OK | Bachelor of Medicine, Bachelor of Surgery | ¥38,000 / year | `https://mbbs.xmu.edu.cn/` |  |
| 5 | `mbbs-sdu` | Shandong University (山东大学) | 200 | 31,017 B | OK | 山东大学留学山大 | ¥45,000 / year (internship yr in China ¥41,000) | `https://www.istudy.sdu.edu.cn/` |  |
| 6 | `mbbs-njmu` | Nanjing Medical University (南京医科大学) | 410 | 2,318 B | REPLACED (410 Gone) | 提示信息 | ¥34,000 / year (2027 official notice) | `https://sie.njmu.edu.cn/2026/1123/c17746a309979/page.htm` *(was `https://xxgk.njmu.edu.cn/2026/0115/c20186a296924/page.htm`)* | Old URL returned HTTP 410 (`提示：无效的文章参数！(02)`). Replaced with official 2027 MBBS notice (published 2026-11-23), HTTP 200; confirmed CNY 34,000/yr tuition, reg fee CNY 500, deposit CNY 13,000, IELTS ≥6.0 (min 5.0)/TOEFL ≥85 (min 15)/Duolingo ≥115 or MOI, CSCA Math & Chem. |
| 7 | `mbbs-dmu` | Dalian Medical University (大连医科大学) | 200 | 19,274 B | OK | Undergraduate Programs-国际教育学院_英 | ¥42,000–¥45,000 / year (verify 2027 notice) | `https://iec.dmu.edu.cn/rxsq_l/Undergraduate_Programs.htm` |  |
| 8 | `mbbs-cmu` | China Medical University (中国医科大学) | ERR | — | OK (Legacy TLS) | — | ¥40,000 / year | `https://www.cmu.edu.cn/intleduschool/` | Node.js strict OpenSSL failed (`ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED`), but `curl.exe` returned HTTP 200 (`Content-Length: 45453`). Left intact; monitor server TLS upgrade. |
| 9 | `mbbs-ujs` | Jiangsu University (江苏大学) | 200 | 44,782 B | OK | 海外教育学院 | ¥34,000 / year | `https://oec.ujs.edu.cn/` |  |
| 10 | `mbbs-seu` | Southeast University (东南大学) | 200 | 70,121 B | OK | 海外教育学院中文版 | ¥50,000 / year (official CIS fee schedule; verify 2027 notice) | `https://cis.seu.edu.cn/` |  |
| 11 | `mbbs-wmu` | Wenzhou Medical University (温州医科大学) | 200 | 63 B | REPLACED (Soft-404) | stub/redirect | ¥33,000 / year | `https://sis.wmu.edu.cn/En24/Home.htm` *(was `https://sis.wmu.edu.cn/en/`)* | Old URL returned HTTP 200 with 53-byte body `栏目不存在!`. Replaced with live English portal `En24/Home.htm` (HTTP 200, 57,102 B). |
| 12 | `mbbs-hrbmu` | Harbin Medical University (哈尔滨医科大学) | 200 | 19,500 B | OK | 2026 Harbin Medical University MBBS Program Admi | ¥30,000 / year (verify 2027 notice) | `https://cie.hrbmu.edu.cn/info/1081/1901.htm` |  |
| 13 | `mbbs-whu` | Wuhan University (武汉大学) | 200 | 42,723 B | OK | 2026 Wuhan University Admissions Guide for Inter | ¥32,000–¥40,000 / year (verify 2027 notice) | `https://admission.whu.edu.cn/info/1121/5802.htm` |  |
| 14 | `mbbs-jlu` | Jilin University (吉林大学) | 200 | 82,229 B | OK | 学历项目-国际教育学院 | ¥36,000 / year (verify 2027 notice) | `https://cie.jlu.edu.cn/lxsq1/xlxm.htm` |  |
| 15 | `mbbs-smu` | Southern Medical University (南方医科大学) | 200 | 1,738 B | OK | Southern Medical University | ¥50,000 / year (Chinese-medium ¥36,000) | `https://istudy.smu.edu.cn/pc_en/` |  |
| 16 | `mbbs-fdu` | Fudan University (复旦大学) | 200 | 52,711 B | OK | 复旦大学外国留学生工作处 | ¥75,000 / year (verify 2027 notice) | `https://iso.fudan.edu.cn/` |  |
| 17 | `mbbs-sjtu` | Shanghai Jiao Tong University (上海交通大学) | 200 | 503 B | REPLACED (Meta-Refresh) | stub/redirect | ¥75,000 / year (verify 2027 notice) | `https://global.sjtu.edu.cn/en/study-sjtu/prospective` *(was `https://isc.sjtu.edu.cn/`)* | Old URL was a 476-byte `<meta http-equiv="refresh">` stub. Replaced with its target `global.sjtu.edu.cn/en/study-sjtu/prospective` (HTTP 200, 194,728 B). Honest `verify` flag preserved (`moe.gov.cn` search confirms SJTU is not on the 2021/2023 MOE English MBBS whitelist). |
| 18 | `mbbs-sysu` | Sun Yat-sen University (中山大学) | 200 | 224 B | REPLACED (JS Redirect) | stub/redirect | ¥48,000 / year (verify 2027 notice) | `https://iso.sysu.edu.cn/en/index.htm` *(was `https://iso.sysu.edu.cn/`)* | Old URL was a 224-byte `window.location.replace("cn/index.htm")` stub. Replaced with live English portal `/en/index.htm` (HTTP 200, 14,428 B). |
| 19 | `mbbs-hust` | Huazhong University of Science and Technology (华中科技大学) | 200 | 29,444 B | OK | International Student Office, HUST | ¥40,000 / year (verify 2027 notice) | `https://iso.hust.edu.cn/` |  |
| 20 | `mbbs-scu` | Sichuan University (四川大学) | ERR | — | OK (Header Quirk) | — | ¥45,000 / year (verify 2027 notice) | `https://global.scu.edu.cn/` | Node.js `undici` rejected malformed concatenated `Set-Cookie`/`Expires` header, but `curl.exe` returned HTTP 200 OK. Left intact. |
| 21 | `mbbs-tmu` | Tianjin Medical University (天津医科大学) | ERR | — | TIMEOUT (Runner) | — | ¥48,000 / year (verify 2027 notice; older guides ¥35,000–¥40,000) | `https://www.tmu.edu.cn/` | Connect timeout from runner in both Node.js and `curl.exe` (`ims.tmu.edu.cn` also `ECONNRESET`; `www.tmu.edu.cn/en/` timeout). Likely geo/firewall filtering on runner egress; left intact. |
| 22 | `mbbs-csu` | Central South University (中南大学) | 200 | 17,465 B | OK | 中南大学国际教育学院 | ¥36,000 / yr English fee std; ¥27,000 Chinese-medium (verify 2027) | `https://intl.csu.edu.cn/index.htm` |  |
| 23 | `mbbs-zzu` | Zhengzhou University (郑州大学) | ERR | — | TIMEOUT (Runner) | — | ¥35,000 / year (verify 2027 notice) | `https://international.zzu.edu.cn/` | Connect timeout from runner in both Node.js and `curl.exe`; `www.zzu.edu.cn` (HTTP 200, 91,934 B) still actively links to `http://international.zzu.edu.cn/en/course?cid=4&pid=4`. Left intact. |
| 24 | `mbbs-cqmu` | Chongqing Medical University (重庆医科大学) | 200 | 69,742 B | OK | 重庆医科大学 | ¥30,000–¥35,000 / year (verify 2027 notice) | `https://www.cqmu.edu.cn/` |  |
| 25 | `mbbs-gxmu` | Guangxi Medical University (广西医科大学) | 200 | 70,200 B | OK | 广西医科大学（Guangxi Medical University） | ¥35,000 / year (verify 2027 notice) | `https://www.gxmu.edu.cn/` |  |
| 26 | `mbbs-kmmu` | Kunming Medical University (昆明医科大学) | 200 | 68,265 B | OK | 昆明医科大学 | ¥35,000 / year (verify 2027 notice) | `https://www.kmmu.edu.cn/` |  |
| 27 | `mbbs-nxmu` | Ningxia Medical University (宁夏医科大学) | 200 | 166,114 B | OK | 宁夏医科大学来华留学生招生简章-国际教育学院 | ¥29,800 / year (some packages ¥33,800–¥34,000; verify 2027) | `https://www.nxmu.edu.cn/gjjy/info/1034/1325.htm` |  |
| 28 | `mbbs-qdu` | Qingdao University (青岛大学) | 200 | 17,032 B | OK | — | ¥30,000 / year (verify 2027 notice) | `https://istudy.qdu.edu.cn/` |  |
| 29 | `mbbs-stu` | Shantou University (汕头大学) | ERR | — | REPLACED (TLS Fail + Fee Verified) | stub/redirect | ¥40,000 / year (Chinese-medium ¥30,000; 2026 SUMC PDF, verify 2027) | `https://intlsumc.med.stu.edu.cn/68/797.html` *(was `https://sie.stu.edu.cn/en/study.aspx?flowNo=2`)* | Old URL failed TLS handshake (`ECONNRESET` / `curl: (35)`). Replaced with SUMC 2026 UG brochure page (HTTP 200, links PDF `upload_files/file/20260325/1774407089593995.pdf`). PDF confirms EN Clinical Medicine ¥40,000/yr (CN ¥30,000/yr), app fee ¥600/USD 85, IELTS 6.0+/TOEFL 80+ or MOI, CSCA Math + Chem/Phys (EN), Level 4 Chinese at graduation (Level 5 CN-medium). |
| 30 | `mbbs-ntu` | Nantong University (南通大学) | 200 | 24,004 B | OK (Redirect / Flaky) | 首页 | ¥26,000 / year (verify 2027 notice) | `https://sie.ntu.edu.cn/` | Redirected to `/ntu_web/html/index/index.html?Hid=index&lang=zh-cn` (HTTP 200, 24,004 B on pass 1; transient HTTP 500 on pass 2 soft-404 scan). Left intact. |
| 31 | `mbbs-yzu` | Yangzhou University (扬州大学) | 412 | 13,090 B | WAF 412 (Anti-bot) | — | ¥30,000 / year (Chinese-medium ¥22,000) | `https://coe.yzu.edu.cn/` | Returned HTTP 412 with `$_ts` JS challenge cookie (RuiShu/anti-bot WAF). Not bypassed; left intact. |
| 32 | `mbbs-glmu` | Guilin Medical University (桂林医科大学) | 200 | 40,911 B | OK | 本科项目-国际教育学院、国际合作与交流处 | ¥12,000 Yr 1 / ¥20,000 Yrs 2–6 (glmu.edu.cn; verify 2027) | `https://www.glmu.edu.cn/gjjyjlzx/info/1044/2405.htm` |  |
| 33 | `mbbs-hainmu` | Hainan Medical University (海南医科大学) | 200 | 27,084 B | OK | 招生简章-海南医科大学国际教育学院 | ¥20,000–¥20,500 / year (verify 2027 notice) | `https://www.muhn.edu.cn/gjxy/zsgl/zsjz.htm` |  |
| 34 | `mbbs-jnu` | Jinan University (暨南大学) | 200 | 32,680 B | OK | JiNan University Undergraduate Admission | ¥34,000–¥40,000 / year (verify 2027 notice) | `https://admission.jnu.edu.cn/` |  |
| 35 | `mbbs-suda` | Soochow University (苏州大学) | 200 | 14,079 B | OK | 海外教育学院 | ¥31,000–¥32,500 / year (verify 2027 notice) | `https://oversea.suda.edu.cn/` |  |
| 36 | `mbbs-ccmu` | Capital Medical University (首都医科大学) | 200 | 31,454 B | OK | 招生信息_首都医科大学国际学院 | ¥50,000 / year (verify 2027 notice) | `https://gjxy.ccmu.edu.cn/zsxx_8209/` |  |
| 37 | `mbbs-hebmu` | Hebei Medical University (河北医科大学) | 200 | 24,833 B | OK | 国际教育学院 | ¥36,000 / year (Chinese-medium ¥30,000; verify 2027) | `https://iec.hebmu.edu.cn/` |  |
| 38 | `mbbs-shzu` | Shihezi University (石河子大学) | 200 | 163,297 B | OK (Fee Still Unconfirmed) | 石河子大学主页 | ¥25,000–¥30,000 / year (unconfirmed on direct .edu.cn; verify 2027) | `https://www.shzu.edu.cn/` | Homepage HTTP 200 (163,297 B); international office `https://wsbm.shzu.edu.cn/` also HTTP 200 (31,707 B) without direct MBBS fee PDF. Preserved honest `unconfirmed on direct .edu.cn` flag. |
| 39 | `mbbs-nbu` | Ningbo University (宁波大学) | 200 | 23,106 B | REPLACED (Fee Verified) | 国际交流学院 | ¥38,000 / year (official NBU fee PDF; verify 2027 notice) | `https://is.nbu.edu.cn/` *(was `https://icnbu.nbu.edu.cn/`)* | Both portals return HTTP 200; upgraded to English admissions portal `is.nbu.edu.cn/` displaying `RMB 38000 MBBS 6 Years` and linking official PDF `site/admissions/tuition-expenses.pdf` (86,893 B, `MBBS-Bachelor of Medicine and Bachelor of Surgery \| 6 years \| English \| CNY 38,000/Year`, app fee CNY 500). |
| 40 | `mbbs-fjmu` | Fujian Medical University (福建医科大学) | 200 | 57,282 B | OK | 海外教育学院 | ¥35,000 / year (verify 2027 notice) | `https://oec.fjmu.edu.cn/` |  |
| 41 | `mbbs-ahmu` | Anhui Medical University (安徽医科大学) | 200 | 131,153 B | REPLACED (Wrong Brochure + Fee Verified) | 安徽医科大学2026/2027学年高水平研究生项目招生简章 | ¥31,200 / year (2026 AHMU UG PDF; verify 2027 notice) | `https://gjy.ahmu.edu.cn/2026/0422/c6038a198949/page.htm` *(was `https://gjy.ahmu.edu.cn/2025/1126/c6038a193883/page.htm`)* | Old URL returned HTTP 200 but was the **graduate** brochure (`2026/2027学年高水平研究生项目招生简章`). Replaced with 2026 UG brochure page (HTTP 200, links PDF `.../d0b9381f-00e4-499c-a951-f2a1e36544f4.pdf`). PDF confirms Clinical Medicine 6 yrs, tuition `31,200 RMB/yr`, dorm `4,000 RMB/yr`, IELTS 6.0+/TOEFL 80+ or MOI, CSCA Math & Chem. |
| 42 | `mbbs-xzhmu` | Xuzhou Medical University (徐州医科大学) | 200 | 12,019 B | OK | 徐州医科大学2026年外国留学生本科临床医学专业（英语授课）招生简章-国际教育学院 | ¥33,000 / year (verify 2027 notice) | `https://gjjy.xzhmu.edu.cn/info/1010/2412.htm` |  |
| 43 | `mbbs-gzhmu` | Guangzhou Medical University (广州医科大学) | 200 | 14,396 B | OK | 招生简章-广州医科大学对外合作交流处 | ¥40,000 / year (verify 2027 notice) | `https://fao.gzhmu.edu.cn/lxgy/zsjz.htm` |  |

## External Medical-Council URL Health Table

| URL | Status | Body Size | Verdict | Technical Notes |
| --- | --- | ---: | --- | --- |
| `https://www.wdoms.org/` | 403 | 5,402 B | Cloudflare JS Challenge | `Cf-Mitigated: challenge` (`Just a moment...`). Live site behind anti-bot; NOT bypassed. Referenced in `src/lib/countries/*`. |
| `https://search.wdoms.org/` | 403 | 5,412 B | Cloudflare JS Challenge | `Cf-Mitigated: challenge` (`Just a moment...`). Live directory behind anti-bot; NOT bypassed. |
| `https://www.nmc.org.in/` | 200 (redir) | 68,620 B | OK (Redirect) | Redirects to `https://nmc.org.in/` (`National Medical Commission`). Referenced in `src/lib/countries/*`. |
| `https://www.slmc.gov.lk/` | 200 (redir) | 181,863 B | OK (Redirect) | Redirects to `https://www.slmc.gov.lk/en` (`Sri Lanka Medical Council — Safeguarding Medical Standards`). |
| `https://slmc.gov.lk/` | 200 (redir) | 181,331 B | OK (Redirect) | Redirects to `https://slmc.gov.lk/en` (HTTP 200). Referenced in `src/lib/countries/*`. |
| `https://slmc.gov.lk/website/institutions.php` | 404 | — | **DEAD (404 Not Found)** | Follow-up for country-guide owners (outside Wave J ownership): URL referenced in `src/lib/countries/*` returns HTTP 404 Not Found on LiteSpeed/PHP 8.3.38. |
| `https://www.bmdc.org.bd/` | 403 | 5,415 B | Cloudflare JS Challenge | `Cf-Mitigated: challenge` (`Just a moment...`). Live site behind anti-bot; NOT bypassed. Referenced in `src/lib/countries/*`. |
| `https://www.pmdc.pk/` | 200 (curl) / TLS err (Node) | — | TLS Chain Warning | Node.js fails with `UNABLE_TO_VERIFY_LEAF_SIGNATURE`; `curl.exe` returns HTTP 200 OK (Microsoft-IIS/10.0). Prefer apex `https://pmdc.pk/`. |
| `https://pmdc.pk/` | 200 | 129,447 B | OK | Clean HTTP 200 in both Node.js and `curl.exe` (`Pakistan Medical and Dental Council - Home`). Active official regulator domain. |
| `https://www.pmc.gov.pk/` | 200 | 183 B | **STALE STUB** | Returns HTTP 200 with 183-byte body `Unauthorized Access!` (`Last-Modified: Wed, 22 Jan 2020`). Superseded by `https://pmdc.pk/`. |
| `https://pmc.gov.pk/` | 200 | 183 B | **STALE STUB** | Returns HTTP 200 with 183-byte body `Unauthorized Access!`. Superseded by `https://pmdc.pk/`. |

## Primary `.edu.cn` PDF Sources Downloaded & Inspected (Wave J)

1. **NJMU 2027 Official MBBS Notice (HTML)**: `https://sie.njmu.edu.cn/2026/1123/c17746a309979/page.htm` (published 2026-11-23) — Tuition `CNY 34,000/Year`, reg fee `CNY 500`, deposit `CNY 13,000`, Jiangning dorm `CNY 6,000/yr`, Wutai dorm `CNY 6,000–8,000/yr`, IELTS ≥6.0 (min 5.0) / TOEFL ≥85 (min 15) / Duolingo ≥115 or MOI, CSCA Math & Chemistry compulsory.
2. **NBU Official Fee Schedule (PDF)**: `https://is.nbu.edu.cn/site/admissions/tuition-expenses.pdf` (86,893 B; linked from `https://is.nbu.edu.cn/`) — `MBBS-Bachelor of Medicine and Bachelor of Surgery | School of Medicine | 6 years | English | CNY 38,000/Year`, app fee `CNY 500`, insurance `CNY 800/yr`, dorms `CNY 2,000–4,000/yr` or apartment `CNY 900–1,200/month`.
3. **AHMU 2026 International UG Admissions Guide (PDF)**: `https://gjy.ahmu.edu.cn/_upload/article/files/f4/6f/b987a2fd424db781b87e4bff8674/d0b9381f-00e4-499c-a951-f2a1e36544f4.pdf` (5,169,513 B; linked from `https://gjy.ahmu.edu.cn/2026/0422/c6038a198949/page.htm`) — `Clinical Medicine | 6 years | 31,200 RMB/yr | Accommodation 4,000 RMB/yr`, IELTS ≥6.0 / TOEFL ≥80 or MOI, CSCA Math & Chemistry.
4. **SUMC / STU 2026 International UG Admissions Brochure (PDF)**: `https://intlsumc.med.stu.edu.cn/upload_files/file/20260325/1774407089593995.pdf` (4,289,126 B; linked from `https://intlsumc.med.stu.edu.cn/68/797.html`) — `Clinical Medicine: English-taught RMB 40,000/year; Chinese-taught RMB 30,000/year`, app fee `RMB 600 / USD 85`, dorms `RMB 1,500–2,000/yr` (theory) / `RMB 6,000/yr` (clinical), insurance ≥`RMB 800/yr`, IELTS ≥6.0 / TOEFL ≥80 or MOI, CSCA Math + Chem or Physics (EN), Chinese Level 4 at graduation (Level 5 CN-medium).
