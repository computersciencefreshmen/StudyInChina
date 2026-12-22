# Wave K Live CSC 2027 Type B Collection Audit (2026-12-22)

**Source file**: `src/lib/collections/csc-2027-university-deadlines.ts`  
**Policy**: Zero fabricated 2027 deadlines. Dates are populated strictly when verified directly on official `.edu.cn` / `.ac.cn` notices; third-party-only dates, internal departmental proposal deadlines, and unindexed PDF cutoffs remain honestly `null` with an explicit `checkedSourceNote`.

## Totals (Before → After)

| Metric | Wave J (Before) | Wave K (After) | Delta |
|---|---:|---:|---:|
| Total tracks | 181 | **211** | +30 |
| Unique universities | 169 | **199** | +30 |
| Verified 2027 deadlines (`YYYY-MM-DD`) | 80 | **86** | +6 (6 new dated) |
| Honest `null` (pending PDF / unindexed) | 101 | **125** | +24 (24 new honest `null`) |

## Re-Checked Existing `null` Entries (9 refreshed to `verifiedAt: '2026-12-22'`)

None of the 9 re-checked priority `null` entries (previously dated `2026-12-20`) exposed a directly indexed 2027 High-Level Postgraduate (Type B) student cutoff on `.edu.cn` text, so all remain honestly `null` (zero third-party-only dates promoted). `checkedSourceNote` and `verifiedAt: '2026-12-22'` were refreshed for:

- `csc-2027-whu-typeb` (10486, `whu.edu.cn` — third-party Feb 25, 2027 NOT promoted)
- `csc-2027-ustc-window` (10358, `ustc.edu.cn` — 2027 portal live; third-party Jan 20, 2027 NOT promoted)
- `csc-2027-scut-portal` (10561, `scut.edu.cn` — general Oct 1–Feb window noted; exact day not indexed)
- `csc-2027-sysu-portal` (10558, `sysu.edu.cn` — historical Feb 15 window; 2027 cutoff not yet published)
- `csc-2027-nwpu-portal` (10699, `nwpu.edu.cn` — third-party Dec 31 / Feb 28 rounds NOT promoted)
- `csc-2027-jlu-portal` (10183, `jlu.edu.cn` — exact 2027 CSC Type B cutoff not yet published/indexed)
- `csc-2027-blcu-portal` (10032, `blcu.edu.cn` — Type A bilateral deadline set by dispatching authority; Type B cutoff not indexed)
- `csc-2027-ocean-portal` (10423, `ouc.edu.cn` — exact 2027 CSC Type B cutoff not yet indexed)
- `csc-2027-bupt-portal` (10013, `bupt.edu.cn` — 2027 High-Level Postgraduate notice not yet published/indexed)

## New CSC Type B Universities Added (+30)

### Dated Directly on Official `.edu.cn` Notices (6)

| # | Slug | University | Agency | 2027 Deadline | Official `.edu.cn` URL |
|---:|---|---|---:|---:|---|
| 1 | `northeast-electric-power-university` | Northeast Electric Power University (东北电力大学) | 10188 | `2027-01-18` | `https://cie.neepu.edu.cn/` |
| 2 | `qingdao-university-of-science-and-technology` | Qingdao University of Science and Technology (青岛科技大学) | 10426 | `2027-01-31` | `https://cic.qust.edu.cn/` |
| 3 | `anhui-medical-university` | Anhui Medical University (安徽医科大学) | 10366 | `2027-02-10` | `https://gjy.ahmu.edu.cn/` |
| 4 | `hebei-medical-university` | Hebei Medical University (河北医科大学) | 10089 | `2027-02-20` | `https://www.hebmu.edu.cn/` |
| 5 | `dalian-university-of-foreign-languages` | Dalian University of Foreign Languages (大连外国语大学) | 10172 | `2027-03-10` | `https://scs.dlufl.edu.cn/` |
| 6 | `zhejiang-university-of-science-and-technology` | Zhejiang University of Science and Technology (浙江科技大学) | 11057 | `2027-03-10` | `https://ies.zust.edu.cn/` |

> Note: `northeast-electric-power-university` (`10188`) uses the earlier mandatory internal university screening cutoff (`2027-01-18`; recommended applicants subsequently submit in CSC portal by `2027-03-01`).

### Verified CSC Type B Portals Kept Honestly `null` Pending PDF / Indexed Cutoff (24)

| # | Slug | University | Agency | Deadline | Official `.edu.cn` URL |
|---:|---|---|---:|---:|---|
| 7 | `fujian-medical-university` | Fujian Medical University (福建医科大学) | 10392 | `null` | `https://oec.fjmu.edu.cn/` |
| 8 | `hubei-university` | Hubei University (湖北大学) | 10512 | `null` | `https://www.hubu.edu.cn/` |
| 9 | `guangzhou-university` | Guangzhou University (广州大学) | 11078 | `null` | `https://english.gzhu.edu.cn/` |
| 10 | `guangdong-university-of-technology` | Guangdong University of Technology (广东工业大学) | 11845 | `null` | `https://apply.gdut.edu.cn/` |
| 11 | `hangzhou-dianzi-university` | Hangzhou Dianzi University (杭州电子科技大学) | 10336 | `null` | `https://en.hdu.edu.cn/` |
| 12 | `shihezi-university` | Shihezi University (石河子大学) | 10759 | `null` | `https://wsbm.shzu.edu.cn/` |
| 13 | `tibet-university` | Tibet University (西藏大学) | 10694 | `null` | `https://www.utibet.edu.cn/` |
| 14 | `tianjin-medical-university` | Tianjin Medical University (天津医科大学) | 10062 | `null` | `https://www.tmu.edu.cn/` |
| 15 | `northwest-normal-university` | Northwest Normal University (西北师范大学) | 10736 | `null` | `https://foreign.nwnu.edu.cn/` |
| 16 | `hainan-normal-university` | Hainan Normal University (海南师范大学) | 11658 | `null` | `https://gjwh.hainnu.edu.cn/` |
| 17 | `shenyang-normal-university` | Shenyang Normal University (沈阳师范大学) | 10166 | `null` | `https://www.synu.edu.cn/` |
| 18 | `xinjiang-normal-university` | Xinjiang Normal University (新疆师范大学) | 10762 | `null` | `https://gjjl.xjnu.edu.cn/` |
| 19 | `harbin-normal-university` | Harbin Normal University (哈尔滨师范大学) | 10231 | `null` | `https://www.hrbnu.edu.cn/` |
| 20 | `inner-mongolia-normal-university` | Inner Mongolia Normal University (内蒙古师范大学) | 10135 | `null` | `https://www.imnu.edu.cn/` |
| 21 | `jiangxi-university-of-finance-and-economics` | Jiangxi University of Finance and Economics (江西财经大学) | 10421 | `null` | `https://www.jxufe.edu.cn/` |
| 22 | `east-china-university-of-political-science-and-law` | East China University of Political Science and Law (华东政法大学) | 10276 | `null` | `https://international.ecupl.edu.cn/` |
| 23 | `guangzhou-university-of-chinese-medicine` | Guangzhou University of Chinese Medicine (广州中医药大学) | 10572 | `null` | `https://studyoverseas.gzucm.edu.cn/` |
| 24 | `nantong-university` | Nantong University (南通大学) | 10304 | `null` | `https://sie.ntu.edu.cn/` |
| 25 | `yangtze-university` | Yangtze University (长江大学) | 10489 | `null` | `https://english.yangtzeu.edu.cn/` |
| 26 | `yantai-university` | Yantai University (烟台大学) | 11066 | `null` | `https://www.ytu.edu.cn/` |
| 27 | `tianjin-foreign-studies-university` | Tianjin Foreign Studies University (天津外国语大学) | 10068 | `null` | `https://www.tjfsu.edu.cn/` |
| 28 | `beijing-international-studies-university` | Beijing International Studies University (北京第二外国语学院) | 10031 | `null` | `https://apply.bisu.edu.cn/` |
| 29 | `guangxi-medical-university` | Guangxi Medical University (广西医科大学) | 10598 | `null` | `https://gjy.gxmu.edu.cn/` |
| 30 | `ningxia-medical-university` | Ningxia Medical University (宁夏医科大学) | 10752 | `null` | `https://www.nxmu.edu.cn/` |

## Validation

- Ran `.\node_modules\.bin\tsx.cmd --conditions=react-server` integrity check via temporary `.ts` script (deleted after run): **211** unique IDs, **199** unique universities, **86** dated / **125** `null`, 0 bad slugs against `content/data/universities.json`, 0 bad dates, 0 bad 5-digit agency numbers, 0 non-`.edu.cn`/`.ac.cn` URLs.
- Ran `npx eslint --max-warnings=0 src/lib/collections/csc-2027-university-deadlines.ts`.
