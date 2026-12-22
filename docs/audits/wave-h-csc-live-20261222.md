# Wave H — Live CSC 2027 Type B Deadline Audit (2026-12-22)

**Branch**: `codex/wave-h-live-collection-20261222`
**Source file**: `src/lib/collections/csc-2027-university-deadlines.ts`
**Policy**: Zero fabricated 2027 deadlines. Dates are populated **only** when directly confirmed on an official `.edu.cn` / `.ac.cn` notice; portals without an indexed explicit 2027 cutoff remain `null` with `checkedSourceNote`.

## Before / After Summary

| Metric | Before Wave H | After Wave H | Delta |
| --- | ---: | ---: | ---: |
| Total tracks | 106 | 131 | +25 |
| Unique universities | 94 | 119 | +25 |
| Dated 2027 cutoffs (`YYYY-MM-DD`) | 60 | 69 | +9 |
| Honest `null` portal entries | 46 | 62 | +16 |

## Re-checked Existing `null` Entries

- **Upgraded**: `csc-2027-nuaa-portal` (Nanjing University of Aeronautics and Astronautics, `10287`): `null` → **`2027-03-30`** (direct from `nuaa.edu.cn` 2027 High-Level Postgraduate Program / CSC Type B notice; Silk Road Scholarship listed as `2027-04-30`).
- **Refreshed (remains `null`)**: `csc-2027-uestc-portal` (UESTC, `10614`): `verifiedAt: '2026-12-22'`; `uestc.edu.cn` confirms YES China 2027 (pre-admission `2027-03-25`, CSC `2027-03-29`), while the High-Level Postgraduate Type B cutoff remains unindexed.
- **Also checked (remained `null`, left unchanged in file)**: `seu.edu.cn` (`10286`), `hit.edu.cn` (`10213`), `whu.edu.cn` (`10486`), `ustc.edu.cn` (`10358`), `scut.edu.cn` (`10561`), `sysu.edu.cn` (`10558`), `nwpu.edu.cn` (`10699`), `jlu.edu.cn` (`10183`), `lzu.edu.cn` (`10730`), `ouc.edu.cn` (`10423`), `neu.edu.cn` (`10145`), `bupt.edu.cn` (`10013`), `buct.edu.cn` (`10010`), `hhu.edu.cn` (`10294`), `xidian.edu.cn` (`10701`), `whut.edu.cn` (`10497`), `hnu.edu.cn` (`10532`), `ecust.edu.cn` (`10251`), `bjtu.edu.cn` (`10004`), `hrbeu.edu.cn` (`10217`), `ccnu.edu.cn` (`10511`), `suda.edu.cn` (`10285`) — third-party aggregators listed candidate dates, which were strictly rejected because official `.edu.cn` pages did not expose those exact dates in search snippets.

## 25 Newly Added CSC Type B Universities

| # | ID | Slug | University | Agency | 2027 Deadline | Official Source |
| ---: | --- | --- | --- | :---: | :---: | --- |
| 1 | `csc-2027-shou-typeb` | `shanghai-ocean-university` | Shanghai Ocean University (上海海洋大学) | `10264` | `2027-02-01` | `https://ieo.shou.edu.cn/18223/list.htm` |
| 2 | `csc-2027-lnu-typeb` | `liaoning-university` | Liaoning University (辽宁大学) | `10140` | `2027-02-03` | `https://ie.lnu.edu.cn/` |
| 3 | `csc-2027-hebut-typeb` | `hebei-university-of-technology` | Hebei University of Technology (河北工业大学) | `10080` | `2027-02-10` | `https://eweb.hebut.edu.cn/admission/InternationalStudents/CI/index.htm` |
| 4 | `csc-2027-bsu-typeb` | `beijing-sport-university` | Beijing Sport University (北京体育大学) | `10043` | `2027-02-21` | `https://zs.bsu.edu.cn/lxszsw/` |
| 5 | `csc-2027-njfu-typeb` | `nanjing-forestry-university` | Nanjing Forestry University (南京林业大学) | `10298` | `2027-02-21` | `https://iec.njfu.edu.cn/` |
| 6 | `csc-2027-xju-typeb` | `xinjiang-university` | Xinjiang University (新疆大学) | `10755` | `2027-02-22` | `https://gjjl.xju.edu.cn/` |
| 7 | `csc-2027-cpu-typeb` | `china-pharmaceutical-university` | China Pharmaceutical University (中国药科大学) | `10316` | `2027-02-28` | `https://international.cpu.edu.cn/` |
| 8 | `csc-2027-chd-round1` | `changan-university` | Chang’an University (长安大学) | `10710` | `2027-02-28` | `https://ies.chd.edu.cn/en/` |
| 9 | `csc-2027-bjfu-portal` | `beijing-forestry-university` | Beijing Forestry University (北京林业大学) | `10022` | `null` | `https://ic.bjfu.edu.cn/index.htm` |
| 10 | `csc-2027-bucm-portal` | `beijing-university-of-chinese-medicine` | Beijing University of Chinese Medicine (北京中医药大学) | `10026` | `null` | `https://iec.bucm.edu.cn/` |
| 11 | `csc-2027-sxu-portal` | `shanxi-university` | Shanxi University (山西大学) | `10108` | `null` | `https://siee.sxu.edu.cn/` |
| 12 | `csc-2027-tyut-portal` | `taiyuan-university-of-technology` | Taiyuan University of Technology (太原理工大学) | `10112` | `null` | `https://ciee.tyut.edu.cn/` |
| 13 | `csc-2027-imu-portal` | `inner-mongolia-university` | Inner Mongolia University (内蒙古大学) | `10126` | `null` | `https://iec.imu.edu.cn/` |
| 14 | `csc-2027-ybu-portal` | `yanbian-university` | Yanbian University (延边大学) | `10184` | `null` | `https://liuxue.ybu.edu.cn/` |
| 15 | `csc-2027-neau-portal` | `northeast-agricultural-university` | Northeast Agricultural University (东北农业大学) | `10224` | `null` | `https://gjxy.neau.edu.cn/lxdn.htm` |
| 16 | `csc-2027-nefu-portal` | `northeast-forestry-university` | Northeast Forestry University (东北林业大学) | `10225` | `null` | `https://siee.nefu.edu.cn/` |
| 17 | `csc-2027-shutcm-portal` | `shanghai-university-of-traditional-chinese-medicine` | Shanghai University of Traditional Chinese Medicine (上海中医药大学) | `10268` | `null` | `https://iec.shutcm.edu.cn/en/` |
| 18 | `csc-2027-shnu-portal` | `shanghai-normal-university` | Shanghai Normal University (上海师范大学) | `10270` | `null` | `https://iao.shnu.edu.cn/` |
| 19 | `csc-2027-njupt-portal` | `nanjing-university-of-posts-and-telecommunications` | Nanjing University of Posts and Telecommunications (南京邮电大学) | `10293` | `null` | `https://overseas.njupt.edu.cn/` |
| 20 | `csc-2027-nuist-portal` | `nanjing-university-of-information-science-and-technology` | Nanjing University of Information Science and Technology (南京信息工程大学) | `10300` | `null` | `https://gjy.nuist.edu.cn/english/` |
| 21 | `csc-2027-henu-portal` | `henan-university` | Henan University (河南大学) | `10475` | `null` | `https://dwhy.henu.edu.cn/` |
| 22 | `csc-2027-hzau-portal` | `huazhong-agricultural-university` | Huazhong Agricultural University (华中农业大学) | `10504` | `null` | `https://ic.hzau.edu.cn/ADMISSIONS1.htm` |
| 23 | `csc-2027-zuel-portal` | `zhongnan-university-of-economics-and-law` | Zhongnan University of Economics and Law (中南财经政法大学) | `10520` | `null` | `https://ies.zuel.edu.cn/` |
| 24 | `csc-2027-hunnu-portal` | `hunan-normal-university` | Hunan Normal University (湖南师范大学) | `10542` | `null` | `https://oiec.hunnu.edu.cn/lxsd1.htm` |
| 25 | `csc-2027-scau-portal` | `south-china-agricultural-university` | South China Agricultural University (华南农业大学) | `10564` | `null` | `https://cie.scau.edu.cn/` |

## Validation

- Ran `.\node_modules\.bin\tsx.cmd --conditions=react-server` structural validator: 131 unique IDs, 119 unique universities, 69 dated / 62 `null`, 0 bad slugs/dates/agencies/URLs.
- Ran `npx eslint --max-warnings=0 src/lib/collections/csc-2027-university-deadlines.ts`: 0 errors, 0 warnings.
