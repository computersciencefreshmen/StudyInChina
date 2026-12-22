# Wave M — CSC 2027 Live University Deadlines Audit (2026-12-22)

- **Branch / Worktree**: `codex/wave-m-rankings-schol-csc-20261222` (`.codex-patches/sprint3-20261214`)
- **Dataset**: `src/lib/collections/csc-2027-university-deadlines.ts`
- **Totals**:
  - Tracks: `241` → **`271`** (+30)
  - Unique universities: `229` → **`259`** (+30)
  - Dated official `.edu.cn` / `.ac.cn` 2027 deadlines: `87` → **`88`** (+1: Capital University of Physical Education and Sports, `2027-03-10`)
  - Honest `null` entries: `154` → **`183`** (+29)

## Priority `null` Rows Re-Checked (2026-12-22)

Re-checked priority C9/985/211 `null` rows against `.edu.cn` domains (`seu.edu.cn`, `hit.edu.cn`, `whu.edu.cn`, `ustc.edu.cn`, `scut.edu.cn`, `sysu.edu.cn`, `nwpu.edu.cn`, `jlu.edu.cn`, `ccnu.edu.cn`, `lzu.edu.cn`, `neu.edu.cn`, `bupt.edu.cn`, `xidian.edu.cn`, `whut.edu.cn`, `scnu.edu.cn`, `hnu.edu.cn`, `ecust.edu.cn`, `suda.edu.cn`, `zzu.edu.cn`, `jnu.edu.cn`, `szu.edu.cn`, `bjtu.edu.cn`, `swu.edu.cn`, `cup.edu.cn`, `cugb.edu.cn`, `dlmu.edu.cn`, `ujs.edu.cn`, `bjfu.edu.cn`).

- **Zero third-party dates promoted**: dates surfacing only on aggregator sites (e.g. USTC `2027-01-20`, HIT `2027-02-20`, WHU `2027-02-25`, SEU `2027-02-28`, NWPU `2026-12-31`/`2027-02-28`, JLU `2027-03-01`, SWU `2027-02-15`, BJTU `2027-02-28`) were **not** promoted because no directly indexed `.edu.cn` notice text confirmed those dates.
- **Live 2027 notices confirmed (PDF/body dates not directly indexed)**: `seu.edu.cn`, `ccnu.edu.cn`, `lzu.edu.cn`, `neu.edu.cn`, `dlmu.edu.cn`.
- **Skipped non-Type B candidates**:
  - `peking-union-medical-college` (`pumc.edu.cn` — no routine CSC Type B international degree admissions track).
  - `central-academy-of-fine-arts` (`cafa.edu.cn` — explicitly states Type A only, no Type B).
  - `zhejiang-university-of-finance-and-economics` (`zufe.edu.cn` — no confirmed independent CSC Type B agency).
  - `communication-university-of-zhejiang` (`cuz.edu.cn` — Zhejiang Gov / school scholarships, no confirmed independent Type B).
  - `dongguan-university-of-technology` (`dgut.edu.cn`), `beijing-institute-of-petrochemical-technology` (`bipt.edu.cn`), `shanghai-lixin-university-of-accounting-and-finance` (`lixin.edu.cn`), `shanghai-dianji-university` (`sdju.edu.cn`), `shanghai-polytechnic-university` (`sspu.edu.cn`), `shanghai-business-school` (`sbs.edu.cn`) — primarily provincial/municipal scholarships.
  - `peoples-public-security-university-of-china` (`ppsuc.edu.cn`) — no public international CSC Type B portal.

## +30 Added Universities (all `verifiedAt: '2026-12-22'`)

| # | ID | Slug | University (EN / ZH) | Agency | Deadline | Official `.edu.cn` URL | Notes |
|---:|---|---|---|---:|---|---|---|
| 1 | `csc-2027-cupes-typeb` | `moe-4111010029` | Capital University of Physical Education and Sports / 首都体育学院 | `10029` | **`2027-03-10`** | `https://sie.cupes.edu.cn/` | Direct 2027/2028 High-Level Postgraduate Type B notice on `cupes.edu.cn` |
| 2 | `csc-2027-sustech-portal` | `southern-university-of-science-and-technology` | Southern University of Science and Technology / 南方科技大学 | `14325` | `null` | `https://admissions.sustech.edu.cn/international` | Type B verified; third-party Feb 14, 2027 not promoted |
| 3 | `csc-2027-ccmu-portal` | `moe-4111010025` | Capital Medical University / 首都医科大学 | `10025` | `null` | `https://gjxy.ccmu.edu.cn/` | Silk Road medical postgraduate CSC confirmed on `ccmu.edu.cn` |
| 4 | `csc-2027-nua-portal` | `moe-4132010331` | Nanjing University of the Arts / 南京艺术学院 | `10331` | `null` | `https://gjy.nua.edu.cn/` | CSC Type B agency verified directly on `nua.edu.cn` |
| 5 | `csc-2027-sau-portal` | `shenyang-aerospace-university` | Shenyang Aerospace University / 沈阳航空航天大学 | `10143` | `null` | `https://gjgcs.sau.edu.cn/` | 2027 Type B verified; third-party Jan 1, 2027 not promoted |
| 6 | `csc-2027-shupl-portal` | `shanghai-university-of-political-science-and-law` | Shanghai University of Political Science and Law / 上海政法学院 | `11835` | `null` | `https://admission.shupl.edu.cn/studentLogin` | CSC Type B agency verified directly on `shupl.edu.cn` |
| 7 | `csc-2027-gxtcmu-portal` | `guangxi-university-of-chinese-medicine` | Guangxi University of Chinese Medicine / 广西中医药大学 | `13643` | `null` | `https://www.gxtcmu.edu.cn/fie` | Key catch: CSC agency `13643` (distinct from MOE code `10600`) |
| 8 | `csc-2027-glut-portal` | `guilin-university-of-technology` | Guilin University of Technology / 桂林理工大学 | `10596` | `null` | `https://gj.glut.edu.cn/` | MOE–Guangxi ASEAN CSC Type B verified directly on `glut.edu.cn` |
| 9 | `csc-2027-sxtcm-portal` | `shanxi-university-of-chinese-medicine` | Shanxi University of Chinese Medicine / 山西中医药大学 | `10809` | `null` | `https://jlc.sxtcm.edu.cn/` | CSC Type B agency verified directly on `sxtcm.edu.cn` |
| 10 | `csc-2027-ncut-portal` | `north-china-university-of-technology` | North China University of Technology / 北方工业大学 | `10009` | `null` | `https://is.ncut.edu.cn/` | CSC receiving institution confirmed on `ncut.edu.cn` |
| 11 | `csc-2027-gmc-portal` | `guizhou-medical-university` | Guizhou Medical University / 贵州医科大学 | `10660` | `null` | `https://soe.gmc.edu.cn/` | 2027 international admissions live; CSC agency `10660` |
| 12 | `csc-2027-bwu-portal` | `beijing-wuzi-university` | Beijing Wuzi University / 北京物资学院 | `10037` | `null` | `https://is.bwu.edu.cn/newsite/index.html` | CSC funding category listed on `bwu.edu.cn` |
| 13 | `csc-2027-sdjzu-portal` | `shandong-jianzhu-university` | Shandong Jianzhu University / 山东建筑大学 | `10430` | `null` | `https://www.sdjzu.edu.cn/gjjy/` | CSC agency `10430` & guide listed |
| 14 | `csc-2027-muhn-portal` | `hainan-medical-university` | Hainan Medical University / 海南医科大学 | `11810` | `null` | `https://www.muhn.edu.cn/gjxy/` | Agency `11810` verified (renamed from Hainan Medical College) |
| 15 | `csc-2027-just-portal` | `jiangsu-university-of-science-and-technology` | Jiangsu University of Science and Technology / 江苏科技大学 | `10289` | `null` | `https://admission.just.edu.cn/` | Agency `10289` verified |
| 16 | `csc-2027-zafu-portal` | `zhejiang-af-university` | Zhejiang A&F University / 浙江农林大学 | `10341` | `null` | `https://iec.zafu.edu.cn/` | Agency `10341` verified on `zafu.edu.cn` |
| 17 | `csc-2027-gdmu-portal` | `guangdong-medical-university` | Guangdong Medical University / 广东医科大学 | `10571` | `null` | `https://www.gdmu.edu.cn/` | Agency `10571` verified |
| 18 | `csc-2027-gdou-portal` | `guangdong-ocean-university` | Guangdong Ocean University / 广东海洋大学 | `10566` | `null` | `https://www.gdou.edu.cn/` | Agency `10566` verified |
| 19 | `csc-2027-gdpu-portal` | `guangdong-pharmaceutical-university` | Guangdong Pharmaceutical University / 广东药科大学 | `10573` | `null` | `https://international.gdpu.edu.cn/` | Agency `10573` verified |
| 20 | `csc-2027-gzarts-portal` | `guangzhou-academy-of-fine-arts` | Guangzhou Academy of Fine Arts / 广州美术学院 | `10586` | `null` | `https://www.gzarts.edu.cn/` | Agency `10586` verified |
| 21 | `csc-2027-scfai-portal` | `sichuan-fine-arts-institute` | Sichuan Fine Arts Institute / 四川美术学院 | `10655` | `null` | `https://www.scfai.edu.cn/` | Agency `10655` verified |
| 22 | `csc-2027-lumei-portal` | `luxun-academy-of-fine-arts` | Luxun Academy of Fine Arts / 鲁迅美术学院 | `10178` | `null` | `https://www.lumei.edu.cn/` | Agency `10178` verified |
| 23 | `csc-2027-sta-portal` | `shanghai-theatre-academy` | Shanghai Theatre Academy / 上海戏剧学院 | `10279` | `null` | `https://iso.sta.edu.cn/` | Agency `10279` verified; 2027 SGS notice live |
| 24 | `csc-2027-htu-portal` | `henan-normal-university` | Henan Normal University / 河南师范大学 | `10476` | `null` | `https://www.htu.edu.cn/` | Agency `10476` verified |
| 25 | `csc-2027-ynufe-portal` | `yunnan-university-of-finance-and-economics` | Yunnan University of Finance and Economics / 云南财经大学 | `10689` | `null` | `https://www.ynufe.edu.cn/` | Agency `10689` verified |
| 26 | `csc-2027-nufe-portal` | `nanjing-university-of-finance-and-economics` | Nanjing University of Finance and Economics / 南京财经大学 | `10327` | `null` | `https://www.nufe.edu.cn/` | Code `10327` verified |
| 27 | `csc-2027-shiep-portal` | `shanghai-university-of-electric-power` | Shanghai University of Electric Power / 上海电力大学 | `10256` | `null` | `https://fao.shiep.edu.cn/` | Agency `10256` verified; SGS Type B & CSC coop tracks |
| 28 | `csc-2027-jnmc-portal` | `jining-medical-university` | Jining Medical University / 济宁医学院 | `10443` | `null` | `https://www.jnmc.edu.cn/` | Agency `10443` verified |
| 29 | `csc-2027-bda-portal` | `moe-4111010051` | Beijing Dance Academy / 北京舞蹈学院 | `10051` | `null` | `https://international.bda.edu.cn/` | Agency `10051` verified |
| 30 | `csc-2027-buu-portal` | `moe-4111011417` | Beijing Union University / 北京联合大学 | `11417` | `null` | `https://www.buu.edu.cn/` | Agency `11417` verified |

## Validation

Executed temporary `.ts` validation script (deleted after run) + `npx eslint --max-warnings=0 src/lib/collections/csc-2027-university-deadlines.ts`. See final board report for exact output.
