import type { ScholarshipEnrichment } from './scholarship-2027-enrichment'

/**
 * Wave Q2 live-verified 2027 enrichment overlay for 80 additional official
 * scholarships from EXPANDED_SCHOLARSHIPS (0 overlap with BASE, O, P, or
 * scholarship-notices.ts). All officialSourceUrl entries are https:// on
 * .edu.cn / .gov.cn / .ac.cn hosts.
 * deadline2027 is populated ONLY for exact CSC High-Level Postgraduate /
 * University Program Type B tracks matching CSC_2027_UNIVERSITY_DEADLINES.
 */
export const LIVE_2027_SCHOLARSHIP_ENRICHMENT_Q: Record<string, ScholarshipEnrichment> = {
  "exp-csc-china-link": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "¥3,000/mo (General Scholar) / ¥3,500/mo (Senior Scholar) + Tuition + Dorm + Insurance",
      "zh": "普通进修 ¥3,000 / 高级进修 ¥3,500/月 + 免学费、宿舍与综合医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Rolling CSC China Link batches through 2027 (TJFSU current batch Dec 30, 2026)",
      "zh": "CSC China Link 全年分批滚动受理（如天外当前批次 2026-12-30 截止）"
    },
    "degreeScope": {
      "en": "General Scholar / Senior Scholar (1–12 months short-term research exchange)",
      "zh": "普通进修生 / 高级进修生（1–12 个月短期科研与学术交流）"
    },
    "nationalityScope": {
      "en": "Non-Chinese students/faculty under age 45 (Gen) or 50 (Sr) from CSC foreign partner institutions",
      "zh": "CSC 国外合作院校 45 岁以下（普进）或 50 岁以下（高进）在读学生及教师"
    },
    "officialSourceUrl": "https://studyinchina.csc.edu.cn/#/login",
    "missingFieldsNote": {
      "en": "Applicants must obtain a Chinese host university pre-admission notice before each monthly/quarterly CSC batch cutoff",
      "zh": "须先取得中方接收高校邀请/预录取材料，再按 CSC 分批时间节点提交"
    },
    "verifiedAt": "2026-12-27"
  },
  "exp-csc-cas-twas-doctoral": {
    "tuition": "full",
    "stipendCnyPerMonth": 6000,
    "stipendRangeNote": {
      "en": "¥6,000/mo (Year 1) to ¥7,000/mo (post-qualifying) + Tuition + Dorm/Travel + Ins.",
      "zh": "博士 ¥6,000/月（通过资格考核后升至 ¥7,000/月）+ 免学费、住宿/旅费及医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Operated via ANSO-CAS-TWAS/UNESCO PhD channel at UCAS & USTC; closes ~Feb 15–28",
      "zh": "依托国科大与中科大 ANSO-CAS-TWAS 联合渠道招收，通常 2 月中下旬截止"
    },
    "degreeScope": {
      "en": "Doctorate (4-year STEM & Natural Sciences PhD at CAS institutes / UCAS / USTC)",
      "zh": "博士研究生（中国科学院各研究所、国科大、中科大 4 年制理工科博士）"
    },
    "nationalityScope": {
      "en": "Citizens of developing countries (under age 35) with supervisor acceptance from CAS/UCAS/USTC",
      "zh": "35 周岁以下发展中国家公民，须获得中科院/国科大/中科大导师接收函"
    },
    "officialSourceUrl": "https://english.ucas.ac.cn/index.php/admission/international-students",
    "missingFieldsNote": {
      "en": "Confirm exact 2027 ANSO-CAS-TWAS sub-track cutoff on english.ucas.ac.cn & anso.org.cn",
      "zh": "2027 年度 CAS-TWAS 子项目确切网申截点请核对国科大及 ANSO 官网"
    },
    "verifiedAt": "2026-12-27"
  },
  "exp-uni-985a-hust-silk-road-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Silk Road Full: Tuition+Dorm+Ins + ¥2,500 (BA) / ¥3,000 (MA) / ¥3,500 (PhD)/mo",
      "zh": "CSC 丝绸之路全奖：免学费住宿与医保 + 本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring Belt & Road / Silk Road selection cycle at HUST (verify 2027)",
      "zh": "华中科技大学年度春季丝绸之路项目申报周期（以 2027 简章为准）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (designated Silk Road specialties)",
      "zh": "本科 / 硕士 / 博士（丝绸之路项目指定重点专业）"
    },
    "nationalityScope": {
      "en": "Citizens of eligible Belt & Road partner countries per HUST annual guide",
      "zh": "符合华科大当年简章规定国别范围的“一带一路”共建国家公民"
    },
    "officialSourceUrl": "https://iso.hust.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 designated majors, country list & exact cutoff date pending iso.hust.edu.cn release",
      "zh": "2027 年具体指定专业目录、国别清单与截止日待华科大国际教育学院公布"
    },
    "verifiedAt": "2026-12-27"
  },
  "exp-uni-985a-bit-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Type B Full: Tuition+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD)",
      "zh": "CSC Type B 全额资助：免学费、住宿与医保 + 硕士 ¥3,000 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-04-15",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-04-15 (Agency 10007; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-04-15（机构代码 10007；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (High-Level Postgraduate Program)",
      "zh": "硕士 / 博士研究生（CSC 高水平研究生项目）"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting BIT and CSC eligibility",
      "zh": "符合北理工及 CSC 招收条件的非中国籍硕博研究生申请人"
    },
    "officialSourceUrl": "https://isc.bit.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://isc.bit.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "exp-gap-neu-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full gov tracks: tuition + dorm + insurance + ¥2,500 (UG) / ¥3,000 (Master) / ¥3,500 (PhD) per month",
      "zh": "全额资助含免学费、宿舍、医保及生活费：本科 ¥2,500/月、硕士 ¥3,000/月、博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual cycle via NEU SIE (CSC Agency 10145 & Liaoning Provincial Gov tracks, Nov – Apr)",
      "zh": "通过东北大学国际教育学院申报（CSC 代码 10145 及辽宁省政府奖学金，通常 11 月至次年 4 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting NEU academic and language entry rules",
      "zh": "符合东北大学学历与语言录取要求的非中国籍公民"
    },
    "officialSourceUrl": "https://www.sie.neu.edu.cn/ieenglish/",
    "missingFieldsNote": {
      "en": "Exact 2027 closing dates differ between CSC Type B and Liaoning Provincial tracks; verify on sie.neu.edu.cn.",
      "zh": "2027 年 CSC 与辽宁省政府奖学金截止时间不同，请以东北大学国际教育学院最新简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "exp-gap-muc-csc-university-program": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + dorm + ¥800/yr insurance + ¥3,000/mo (Master) / ¥3,500/mo (PhD)",
      "zh": "免学费 + 校内宿舍 + 综合医保（¥800/年）+ 生活费（硕士 ¥3,000/月、博士 ¥3,500/月）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-01-31",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-01-31 (Agency 10052; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-01-31（机构代码 10052；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master & Doctorate (CSC High-Level Postgraduate & YES China tracks)",
      "zh": "硕士及博士（含高水平研究生项目及青年卓越奖学金项目）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting CSC age and academic limits",
      "zh": "符合 CSC 年龄、学历与健康条件的非中国籍公民"
    },
    "officialSourceUrl": "https://cie.muc.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://cie.muc.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "exp-gap-cufe-csc-high-level-postgraduate": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + dorm + insurance + ¥3,000/mo (Master) / ¥3,500/mo (PhD)",
      "zh": "免学费 + 校内宿舍 + 综合医保 + 生活费（硕士 ¥3,000/月、博士 ¥3,500/月）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-26",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-26 (Agency 10034; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-26（机构代码 10034；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master & Doctorate (Economics, Finance, Management, Law)",
      "zh": "硕士及博士（经济、金融、管理与法学等学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC and CUFE admission requirements",
      "zh": "符合 CSC 与中央财经大学招生条件的非中国籍公民"
    },
    "officialSourceUrl": "https://sice.cufe.edu.cn/admissions/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://sice.cufe.edu.cn/admissions/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "exp-gap2-cupes-bgs-csc-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "BGS Class A/B/C (tuition & housing tiers); CSC High-Level PG track adds full stipend & insurance",
      "zh": "北京市外国留学生奖学金分 A/B/C 类（免学费及住宿等）；CSC 高水平研究生项目含全额生活费与医保"
    },
    "accommodation": "partial",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BGS reviewed annually per CUPES rules; reference CSC High-Level PG cutoff: ~Mar 10",
      "zh": "北京市外国留学生奖学金按年度办法评审；CSC 高水平研究生项目参考截止时间约为 3 月 10 日"
    },
    "degreeScope": {
      "en": "Foundation / Bachelor / Master (<35) / Doctorate (<40) & Language tracks",
      "zh": "预科 / 本科 / 硕士（<35岁）/ 博士（<40岁）及语言进修项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting CUPES HSK & athletic/academic criteria",
      "zh": "身心健康且符合首都体育学院汉语水平及专业要求的非中国籍公民"
    },
    "officialSourceUrl": "https://sie-lb.cupes.edu.cn/lxsq/xmjs/bsxm/413eed781a2e475189b7d72fa1ade3f2.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 BGS and CSC High-Level PG closing dates to confirm on sie.cupes.edu.cn.",
      "zh": "2027 年北京市奖学金及 CSC 高水平研究生项目精确截止时间请以首都体育学院国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-brcis2027-zhejiang-university-belt-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥3,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Belt & Road priority fields",
      "zh": "“一带一路”重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://iczu.zju.edu.cn/admissionsen/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-brcis2027-harbin-institute-of-technology-belt-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥3,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Belt & Road priority fields",
      "zh": "“一带一路”重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://studyathit.hit.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-brcis2027-harbin-engineering-university-belt-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥3,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Belt & Road priority fields",
      "zh": "“一带一路”重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://studyheu.hrbeu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-brcis2027-beijing-institute-of-technology-belt-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥3,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Belt & Road priority fields",
      "zh": "“一带一路”重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://isc.bit.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-brcis2027-wuhan-university-belt-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥3,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Belt & Road priority fields",
      "zh": "“一带一路”重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://admission.whu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-brcis2027-nankai-university-belt-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥3,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Belt & Road priority fields",
      "zh": "“一带一路”重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://sie.nankai.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-brcis2027-beijing-foreign-studies-university-belt-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥2,500/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥2,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Belt & Road priority fields",
      "zh": "“一带一路”重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://osao.bfsu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-brcis2027-guangxi-university-belt-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥2,500/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥2,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Belt & Road priority fields",
      "zh": "“一带一路”重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://gjxy.gxu.edu.cn/gjxy_en/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-buct-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10010; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10010；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Chemical Engineering & Materials",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 化工与材料科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://en-sie.buct.edu.cn/main.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://en-sie.buct.edu.cn/main.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-nuaa-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-03-30",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-03-30 (Agency 10287; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-03-30（机构代码 10287；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Aerospace & Mechanical Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 航空航天与机械工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://en.nuaa.edu.cn/admissions.html",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://en.nuaa.edu.cn/admissions.html",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-nwpu-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10699; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10699；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Aerospace, Marine & Materials STEM",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 空天海与材料科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://studyat.nwpu.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://studyat.nwpu.edu.cn/info/1313/8831.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-bjtu-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10004; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10004；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Rail Transit & Smart Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 轨道交通与智能工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://en.bjtu.edu.cn/international/overview11/index.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://en.bjtu.edu.cn/international/overview11/index.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-hfut-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10359; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10359；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Mechanical & New Energy Vehicles",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 机械制造与新能源汽车"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://admission.hfut.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://admission.hfut.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-uestc-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-03-01",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-03-01 (Agency 10614; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-03-01（机构代码 10614；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Electronic Science & Computer Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 电子科学与计算机工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://en.uestc.edu.cn/Admissions.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://en.uestc.edu.cn/Admissions.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-cmu-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-25",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-25 (Agency 10159; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-25（机构代码 10159；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) in Medicine, Pharmacy or TCM · Clinical Medicine & Public Health",
      "zh": "医学、药学或中医药硕士（<35岁）/ 博士（<40岁） · 临床医学与公共卫生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B medical graduate rules",
      "zh": "符合 CSC B 类医学研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.cmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://www.cmu.edu.cn/intleduschool/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-bucm-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-20",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-20 (Agency 10026; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-20（机构代码 10026；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) in Medicine, Pharmacy or TCM · Traditional Chinese Medicine & Acupuncture",
      "zh": "医学、药学或中医药硕士（<35岁）/ 博士（<40岁） · 中医学与针灸推拿"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B medical graduate rules",
      "zh": "符合 CSC B 类医学研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://iec.bucm.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://iec.bucm.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-ouc-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-15",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-15 (Agency 10423; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-15（机构代码 10423；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) in Marine & Naval disciplines · Oceanography, Fisheries & Marine Technology",
      "zh": "涉海、船舶与海事学科硕士（<35岁）/ 博士（<40岁） · 海洋科学、水产与海洋技术"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B maritime/marine rules",
      "zh": "符合 CSC B 类涉海研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://sie.ouc.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://sie.ouc.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-dmu-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-01-31",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-01-31 (Agency 10151; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-01-31（机构代码 10151；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) in Marine & Naval disciplines · Maritime Engineering & Ocean Transport",
      "zh": "涉海、船舶与海事学科硕士（<35岁）/ 博士（<40岁） · 海事工程与远洋运输"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B maritime/marine rules",
      "zh": "符合 CSC B 类涉海研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://iec.dlmu.edu.cn/English.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://iec.dlmu.edu.cn/English.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-heu-csc-marine-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "CSC B 类“高水平研究生”项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) in Marine & Naval disciplines · Naval Architecture & Ocean Engineering",
      "zh": "涉海、船舶与海事学科硕士（<35岁）/ 博士（<40岁） · 船舶与海洋工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B maritime/marine rules",
      "zh": "符合 CSC B 类涉海研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://studyheu.hrbeu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-upc-csc-energy-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "CSC B 类“高水平研究生”项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) in Energy & Geosciences · Petroleum Engineering & Clean Energy",
      "zh": "能源与矿业地学硕士（<35岁）/ 博士（<40岁） · 石油工程与清洁能源"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B energy graduate rules",
      "zh": "符合 CSC B 类能源学科研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://cie.upc.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-cupb-csc-energy-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "CSC B 类“高水平研究生”项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) in Energy & Geosciences · Energy Engineering & Carbon Neutrality",
      "zh": "能源与矿业地学硕士（<35岁）/ 博士（<40岁） · 能源工程与双碳技术"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B energy graduate rules",
      "zh": "符合 CSC B 类能源学科研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.cup.edu.cn/overseas/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-cumt-csc-high-level-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-03-01",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-03-01 (Agency 10290; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-03-01（机构代码 10290；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) in Energy & Geosciences · Mining Safety, Geology & Energy Resources",
      "zh": "能源与矿业地学硕士（<35岁）/ 博士（<40岁） · 矿业安全与能源资源"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B energy graduate rules",
      "zh": "符合 CSC B 类能源学科研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://sac.cumt.edu.cn/index.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://sac.cumt.edu.cn/index.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-xju-csc-silk-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥3,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Silk Road fields · Energy, Information Tech & Central Asian Studies",
      "zh": "丝路重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁） · 能源、信息技术与中亚研究"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://gjjl.xju.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-stem2027-nwafu-csc-silk-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥3,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B University Silk Road window typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC B 类高校丝绸之路项目通常于 1–4 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) in Silk Road fields · Dryland Agriculture & Life Sciences",
      "zh": "丝路重点学科本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁） · 旱区农业与生命科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries meeting CSC Type B rules",
      "zh": "符合 CSC B 类要求的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://gjs.nwafu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-ab2027-shcm-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-01-31",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-01-31 (Agency 10278; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-01-31（机构代码 10278；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Musicology, Performance & Sound Arts",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 音乐学、演奏与声音艺术"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.shcmusic.edu.cn/1659/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://www.shcmusic.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-ab2027-dhu-csc-fashion-design": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "CSC B 类“高水平研究生”项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Fashion Design, Textile Engineering & Visual Arts",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 服装与服饰设计、纺织与视觉传达"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://english.dhu.edu.cn/admissions/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-ab2027-sufe-csc-econ-finance": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "CSC B 类“高水平研究生”项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Finance, Quantitative Economics & Accounting",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 金融学、数量经济学与会计学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://intlstu.sufe.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-ab2027-swufe-csc-finance": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "CSC B 类“高水平研究生”项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Banking, Fintech & Applied Economics",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 金融科技、货币银行与应用经济学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://international.swufe.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-ab2027-zuel-csc-econ-law": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "CSC B 类“高水平研究生”项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · International Law, Public Finance & Economics",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 国际法学、财政学与经济学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://ies.zuel.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-ab2027-dufe-csc-biz-econ": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "CSC B 类“高水平研究生”项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · International Trade, Corporate Finance & Tourism",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 国际贸易、公司金融与旅游管理"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.dufe.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-ab2027-lnu-csc-econ-law": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "CSC B 类“高水平研究生”项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Applied Economics, International Trade & Law",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 应用经济学、国际贸易与法学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://ie.lnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-seu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10286; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10286；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Research & Key-Lab Tracks",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 科研与重点实验室方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://cis.seu.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://cis.seu.edu.cn/_upload/article/files/af/1a/0d2fd74f4b12b15826f4bdf31022/00807797-03b0-45ac-b1dc-e5c38eb935c4.pdf",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-tju-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-01",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-01 (Agency 10056; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-01（机构代码 10056；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Engineering & Applied Sciences",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 工程与应用科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://sie.tju.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://sie.tju.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-scu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10610; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10610；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Biomedical & Engineering Research",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 生物医学与工程科研"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://global.scu.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://global.scu.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-cqu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-03-29",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-03-29 (Agency 10611; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-03-29（机构代码 10611；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Engineering & Urban Systems",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 工程与山地城乡建设"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://study.cqu.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://study.cqu.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-csu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-15",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-15 (Agency 10533; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-15（机构代码 10533；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Materials, Rail & Medicine",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 材料、轨道交通与医学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://intl.csu.edu.cn/index.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://intl.csu.edu.cn/index.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-cau-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10019; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10019；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Agricultural & Life Sciences",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 农学与生命科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://admissions.cau.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://admissions.cau.edu.cn/en/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-ustb-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-03-10",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-03-10 (Agency 10008; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-03-10（机构代码 10008；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Metallurgy, Materials & AI",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 冶金、材料与智能制造"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://iscen.ustb.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://isc.ustb.edu.cn/tz/b0b4962559344f1c89e88ebffdd5b5b9.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-neu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-01-31",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-01-31 (Agency 10145; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-01-31（机构代码 10145；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Automation, CS & Metallurgy",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 自动化、计算机与冶金工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.sie.neu.edu.cn/ieenglish/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://www.sie.neu.edu.cn/ieenglish/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-ecust-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-15",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-15 (Agency 10251; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-15（机构代码 10251；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Chemical & Bioengineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 化学工程与生物技术"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://cie.ecust.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://cie.ecust.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-njust-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-03-05",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-03-05 (Agency 10288; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-03-05（机构代码 10288；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Mechanical, Optics & Computing",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 机械、光电与计算机科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://study.njust.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://study.njust.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-hzau-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-21",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-21 (Agency 10504; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-21（机构代码 10504；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Life Sciences & Genomics",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 生命科学与基因组学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://ic.hzau.edu.cn/ADMISSIONS1.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://ic.hzau.edu.cn/ADMISSIONS1.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-jiangnan-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-14",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-14 (Agency 10295; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-14（机构代码 10295；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Food Science & Bioengineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 食品科学与生物工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://studyabroad.jiangnan.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://studyabroad.jiangnan.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-bfu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-03-01",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-03-01 (Agency 10022; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-03-01（机构代码 10022；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Forestry, Ecology & Landscape",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 林学、生态学与风景园林"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://ic.bjfu.edu.cn/index.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://ic.bjfu.edu.cn/index.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-fzu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-01-30",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-01-30 (Agency 10386; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-01-30（机构代码 10386；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Chemistry, Materials & EE",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 化学、材料与电气工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://oce.fzu.edu.cn/lxfd/zsxx.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://oce.fzu.edu.cn/lxfd/zsxx.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-gr2027-chd-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10710; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10710；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Transportation & Earth Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 交通运输与地质资源工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://ies.chd.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://ies.chd.edu.cn/en/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cb2027-shmtu-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC standard)",
      "zh": "全免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC 标准）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-01",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-01 (Agency 10254; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-01（机构代码 10254；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Maritime, Shipping & Port Logistics",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 航运、海事与港口物流学科"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类高水平研究生项目条件的非中国籍硕博申请者"
    },
    "officialSourceUrl": "https://iso.shmtu.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://smuiec.shmtu.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cb2027-fzu-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (agency code 10386)",
      "zh": "全免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（代码 10386）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-01-30",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-01-30 (Agency 10386; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-01-30（机构代码 10386；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Chemical Engineering, Civil, Materials & AI",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 化工、土木、材料与人工智能等"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting CSC Type B and FZU language standards",
      "zh": "符合 CSC B 类及福州大学语言要求的非中国籍硕博申请者"
    },
    "officialSourceUrl": "https://oce.fzu.edu.cn/lxfd/zsxx.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://oce.fzu.edu.cn/lxfd/zsxx.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cb2027-hainanu-ftp-csc": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (agency code 10589)",
      "zh": "全免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（代码 10589）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B Dec – Mar · Hainan LTU / Provincial typically closes around May 1 (2027 TBC)",
      "zh": "CSC B 类 12–3 月申报 · 热带高校联盟与省奖通常 5 月 1 日前后截止（2027 待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Tropical Agriculture, Marine & Free Trade Port Studies",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 热带农业、海洋科学与自贸港经管"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting CSC Type B or LTU member-institution rules",
      "zh": "符合 CSC B 类或热带高校联盟（LTU）奖学金申报条件的非中国籍硕博申请者"
    },
    "officialSourceUrl": "https://sie.hainanu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact CSC cutoff and LTU partner-institution list on sie.hainanu.edu.cn.",
      "zh": "2027 年精确网申截止日及 LTU 联盟合作院校范围以海南大学国际教育学院为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cw2027-ccnu-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Type B standard: full tuition, dorm, insurance + ¥3,000/mo (Master) or ¥3,500/mo (PhD)",
      "zh": "CSC B 类全额资助：免学费、校内住宿及综合医保 + 硕士 ¥3,000/月 · 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-20",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-20 (Agency 10511; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-20（机构代码 10511；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Education, Humanities, Psychology & Sciences",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 教育学、人文社科、心理学与理学学科"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting CSC academic and language benchmarks",
      "zh": "符合 CSC 学历、年龄及语言要求的非中国籍硕博申请者"
    },
    "officialSourceUrl": "https://is.ccnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://international.ccnu.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cw2027-whut-csc-silk-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Silk Road standard: full tuition, dorm, insurance + ¥2,500–¥3,500/mo by degree level",
      "zh": "CSC 丝绸之路全额资助：免学费、住宿及医保 + 按学历层次 ¥2,500–¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical Silk Road nomination cycle runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "“丝绸之路”专项常规申报窗口为 1–4 月（2027 年精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Materials, Naval Architecture, Transport & Civil)",
      "zh": "本科 / 硕士 / 博士（材料、船舶与海洋工程、交通与土木等特色学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants from Belt & Road partner countries admitted to WHUT",
      "zh": "来自“一带一路”共建国家并获武汉理工大学受理推荐的非中国籍申请者"
    },
    "officialSourceUrl": "https://sie.whut.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road quota, degree coverage, and exact closing date on sie.whut.edu.cn.",
      "zh": "2027 年丝路专项当年获批学历层次、名额及截止日期以武理工国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cw2027-hubu-csc-bilateral": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC standard coverage: full tuition, dorm, insurance + ¥2,500–¥3,500/mo by degree",
      "zh": "CSC 全额资助标准：免学费、住宿及综合医保 + 生活费 ¥2,500–¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Bilateral dispatch & pre-admission letters typically processed Dec – Mar (2027 TBC)",
      "zh": "国别双边项目预录取函与校内审核通常于 12 月至次年 3 月办理（2027 待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Biology, Materials, Chinese Studies & Business)",
      "zh": "本科 / 硕士 / 博士（生物学、材料化学、汉语言文化与商科等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens nominated through dispatching authorities or HUBU CSC channels",
      "zh": "通过驻外使领馆、派遣机构或湖北大学 CSC 通道申报的非中国籍学生"
    },
    "officialSourceUrl": "https://eng.hubu.edu.cn/info/1012/2530.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 pre-admission request cutoff and CSC agency rules on eng.hubu.edu.cn.",
      "zh": "2027 年湖北大学预录取申请截止时间及当年 CSC 接收细则以官网为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cw2027-hunnu-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC full graduate package: tuition, dorm, insurance + ¥3,000/mo (MA) or ¥3,500/mo (PhD)",
      "zh": "CSC 全额研究生资助：免学费、校内住宿及综合医保 + 硕士 ¥3,000/月 · 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-21",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-21 (Agency 10542; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-21（机构代码 10542；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Education, Chinese Literature, Life Sciences & Law",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 教育、汉语言文学、生命科学及法学等"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting HUNNU and CSC academic benchmarks",
      "zh": "符合湖南师范大学及国家留学基金委硕博申请条件的非中国籍学生"
    },
    "officialSourceUrl": "https://oiec.hunnu.edu.cn/lxsd1.htm",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://oiec.hunnu.edu.cn/lxsd1.htm",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cw2027-zzu-csc-silk-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Type B & Silk Road full funding: tuition, dorm, insurance + ¥3,000–¥3,500/mo",
      "zh": "CSC 高水平及丝路全额资助：免学费、校内住宿及综合医保 + ¥3,000–¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical CSC postgraduate & Silk Road review window runs Jan – Mar (2027 TBC)",
      "zh": "常规 CSC 研究生及丝路项目评审窗口为 1–3 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Clinical Medicine, Materials, Chemistry & Civil",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 临床医学、材料、化学与土木水利工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants, including Belt & Road partner-country graduate candidates",
      "zh": "包括“一带一路”共建国家在内的非中国籍高水平硕博研究生申请者"
    },
    "officialSourceUrl": "https://international.zzu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 ZZU CSC portal deadline and Belt-Road cohort majors on international.zzu.edu.cn.",
      "zh": "2027 年郑州大学 CSC 网申截止日期及丝路专项专业目录以国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cw2027-kust-csc-silk-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC High-Level & Silk Road full package: tuition, dorm, insurance + ¥3,000–¥3,500/mo",
      "zh": "CSC 高水平及丝路全额资助：免学费、校内住宿及综合医保 + ¥3,000–¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CSC Type B and Silk Road intake typically runs Jan – Mar (2027 cutoff TBC)",
      "zh": "年度 CSC 高水平研究生与丝路项目常规申报窗口为 1–3 月（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Metallurgy, Mining, Materials & South/SE Asia Tech",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 冶金、矿业、材料及面向南亚东南亚工程技术"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting KUST and CSC admission criteria",
      "zh": "符合昆明理工大学及国家留学基金委硕博录取条件的非中国籍申请者"
    },
    "officialSourceUrl": "https://gjxy.kust.edu.cn/info/1337/1718.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 KUST CSC portal cutoff and Silk Road country scope on gjxy.kust.edu.cn.",
      "zh": "2027 年昆工 CSC 网申截止日期及丝绸之路专项国别覆盖范围以国际学院官网为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-cw2027-nwafu-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Type B High-Level Postgraduate: full tuition, dorm, insurance + ¥3,000 (MA) / ¥3,500 (PhD)/mo",
      "zh": "CSC 高水平研究生项目：免学费、校内住宿及综合医保 + 硕士 ¥3,000 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10712; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10712；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Agronomy, Horticulture, Soil/Water & Animal Science",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 农学、园艺、水土保持、林学及动物科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants admitted to Northwest A&F University",
      "zh": "符合西北农林科技大学及国家留学基金委硕博报考条件的非中国籍申请者"
    },
    "officialSourceUrl": "https://gjs.nwafu.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://gjs.nwafu.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-uibe-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Type B std: Tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC B 类标准：免学费、校内住宿、综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-02-28",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-02-28 (Agency 10036; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-02-28（机构代码 10036；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · International Trade, Finance & Law",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 国际贸易、金融与涉外法学"
    },
    "nationalityScope": {
      "en": "Non-Chinese postgraduate applicants applying directly via UIBE agency code",
      "zh": "符合 CSC B 类规定并通过对外经济贸易大学机构代码申报的非中国籍硕博生"
    },
    "officialSourceUrl": "https://sie.uibe.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://sie.uibe.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-bfsu-yes-china-governance": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "YES China full Master package: Tuition + Dorm + Insurance + ¥3,000–¥3,500/mo + Airfare",
      "zh": "YES China 卓越奖学金全额硕士资助：免学费、住宿、医保 + ¥3,000–¥3,500/月 + 国际机票"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BFSU pre-admission & CSC YES China portal run Jan – Mar (2027 exact cutoff TBC)",
      "zh": "北外预录取与 CSC 卓越奖学金申报通常于 1–3 月进行（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (Global Governance, International Organizations & Cross-Cultural Communication)",
      "zh": "全英文硕士（全球治理、国际组织与跨文化传播方向）"
    },
    "nationalityScope": {
      "en": "Non-Chinese officials and professionals under age 45 with ≥3 years work experience",
      "zh": "45 周岁以下具备 3 年以上工作经验的非中国籍政府官员与专业骨干"
    },
    "officialSourceUrl": "https://osao.bfsu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 BFSU YES China sub-program eligibility and closing date on osao.bfsu.edu.cn.",
      "zh": "2027 年北外 YES China 细分项目招生简章与截止日以 osao.bfsu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-cupl-silk-road-law": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Silk Road & Bilateral std: Tuition + Dorm + Insurance + ¥3,000/mo MA / ¥3,500/mo PhD",
      "zh": "CSC 丝绸之路及双边标准：免学费、住宿、医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CUPL Silk Road & CSC postgraduate window runs Dec – Mar (2027 exact cutoff TBC)",
      "zh": "中国政法大学丝绸之路及高水平法学项目通常于 12 月至次年 3 月开放（2027 待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · International & Comparative Law",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 国际法与涉外比较法"
    },
    "nationalityScope": {
      "en": "Non-Chinese legal scholars and Belt & Road partner-country graduates",
      "zh": "“一带一路”共建国家及符合 CSC 要求的非中国籍法学硕士、博士申请人"
    },
    "officialSourceUrl": "https://sis.cupl.edu.cn/lhlx/bk.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 English-taught LL.M./PhD quotas and closing date on sis.cupl.edu.cn.",
      "zh": "2027 年全英文法学硕博名额及精确截止日以中国政法大学国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-dlmu-maritime-bilateral": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Silk Road & Bilateral std: Tuition + Dorm + Insurance + ¥3,000/mo MA / ¥3,500/mo PhD",
      "zh": "CSC 交通海事双边及丝路标准：免学费、住宿、医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Ministry of Transport & CSC maritime scholarship cycle runs Jan – Apr (2027 cutoff TBC)",
      "zh": "交通运输部合作与 CSC 丝路海事项目通常于 1–4 月评审（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Maritime Law, Logistics & Marine Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 海商法、航运物流与轮机工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese maritime professionals and Belt & Road partner-country applicants",
      "zh": "“一带一路”共建国家及国际海事合作机构的非中国籍硕博申请人"
    },
    "officialSourceUrl": "https://iec.dlmu.edu.cn/English.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 Maritime Silk Road cohort quota and cutoff date on iec.dlmu.edu.cn.",
      "zh": "2027 年海事丝路专项名额与精确截止日以大连海事大学国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-ruc-yes-china-governance": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "YES China full Master package: Tuition + Dorm + Insurance + ¥3,000–¥3,500/mo + Airfare",
      "zh": "YES China 卓越奖学金全额硕士资助：免学费、住宿、医保 + ¥3,000–¥3,500/月 + 国际机票"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "RUC Contemporary China Studies / Silk Road School pre-admission runs Jan – Mar (2027 TBC)",
      "zh": "人大丝路学院及当代中国研究项目通常于 1–3 月开展预录取（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master (Contemporary China Studies, Belt & Road Governance & Public Policy)",
      "zh": "全英文硕士（当代中国研究、丝绸之路治理与公共政策）"
    },
    "nationalityScope": {
      "en": "Non-Chinese mid-career officials and researchers under age 45 meeting YES China rules",
      "zh": "45 周岁以下符合 YES China 条件的非中国籍在职官员与研究人员"
    },
    "officialSourceUrl": "https://iso.ruc.edu.cn/ENGLISH/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 RUC YES China track quota and closing date on iso.ruc.edu.cn.",
      "zh": "2027 年人大卓越奖学金项目名额及精确截点以中国人民大学留学生办公室为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-sjtu-marine-csc-ocean": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "Marine Scholarship std: Tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "中国海洋奖学金标准：免学费、住宿、医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "MNR & MOE Marine Scholarship nomination typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "自然资源部与教育部联合海洋奖学金通常于 1–3 月申报（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<40) / Doctorate (<45) · Naval Architecture, Ocean Engineering & Marine Science",
      "zh": "硕士（<40岁）/ 博士（<45岁） · 船舶与海洋工程及海洋科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants from coastal/island states in Asia-Pacific, Indian Ocean, Africa & Americas",
      "zh": "来自沿海或岛屿国家的非中国籍海洋及相关涉海学科硕博申请人"
    },
    "officialSourceUrl": "https://isc.sjtu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 SJTU Marine Scholarship quotas and supervisor endorsement rules on isc.sjtu.edu.cn.",
      "zh": "2027 年上海交大中国海洋奖学金招生名额及导师审核要求以 isc.sjtu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-zju-yes-china-development": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "YES China full Master package: Tuition + Dorm + Insurance + ¥3,000–¥3,500/mo + Airfare",
      "zh": "YES China 卓越奖学金全额硕士资助：免学费、住宿、医保 + ¥3,000–¥3,500/月 + 国际机票"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "ZJU International College pre-admission typically runs Dec – Mar before CSC close (2027 TBC)",
      "zh": "浙大国际教育学院预录取通常于 12 月至次年 3 月截止（2027 精确日期待定）"
    },
    "degreeScope": {
      "en": "Master (Global Development, Agricultural Innovation & Engineering Management)",
      "zh": "全英文硕士（全球发展、农业创新与工程管理卓越项目）"
    },
    "nationalityScope": {
      "en": "Non-Chinese officials and technical leaders under age 45 with ≥3 years work experience",
      "zh": "45 周岁以下具备 3 年以上相关工作经验的非中国籍官员与专业人士"
    },
    "officialSourceUrl": "https://iczu.zju.edu.cn/admissionsen/",
    "missingFieldsNote": {
      "en": "Confirm 2027 ZJU YES China catalog and pre-admission deadline on iczu.zju.edu.cn.",
      "zh": "2027 年浙大卓越奖学金开放专业及预录取截点以浙大国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-nju-csc-silk-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Silk Road std: Tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 丝绸之路标准：免学费、住宿、医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "NJU Silk Road postgraduate selection typically runs Jan – Apr (2027 exact cutoff TBC)",
      "zh": "南京大学丝绸之路硕博遴选通常于 1–4 月开展（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · China Studies, Environmental Science & Informatics",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 中国研究、环境科学与信息工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants from Belt & Road partner countries admitted to NJU",
      "zh": "被南京大学录取的“一带一路”共建国家非中国籍优秀研究生"
    },
    "officialSourceUrl": "https://hwxy.nju.edu.cn/English/",
    "missingFieldsNote": {
      "en": "Confirm 2027 NJU Silk Road designated majors and closing date on hwxy.nju.edu.cn.",
      "zh": "2027 年南大丝绸之路专项指定学科及网申截止日期以海外教育学院官网为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-ustc-bilateral-science": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Type A Bilateral std: Tuition + Dorm + Insurance + ¥2,500 UG / ¥3,000 MA / ¥3,500 PhD/mo",
      "zh": "CSC A 类国别双边标准：免学费、住宿、医保 + 本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "USTC pre-admission for Bilateral Type A runs Dec – Mar ahead of embassy deadlines (2027 TBC)",
      "zh": "中科大双边 A 类预录取函通常于 12 月至次年 3 月受理（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Physics, Quantum Information & Chemistry",
      "zh": "本科 / 硕士 / 博士 · 物理、量子信息与化学等基础前沿学科"
    },
    "nationalityScope": {
      "en": "Non-Chinese students nominated by home-country dispatching authorities with USTC pre-admission",
      "zh": "持中科大预录取通知并经生源国双边派遣机构推荐的非中国籍申请人"
    },
    "officialSourceUrl": "https://ic.ustc.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Confirm 2027 USTC Type A pre-admission cutoff and lab supervisor rules on ic.ustc.edu.cn.",
      "zh": "2027 年中科大双边预录取截止日及导师接收规则以 ic.ustc.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-xjtu-yes-china-silk-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "YES China full Master package: Tuition + Dorm + Insurance + ¥3,000–¥3,500/mo + Airfare",
      "zh": "YES China 卓越奖学金全额硕士资助：免学费、住宿、医保 + ¥3,000–¥3,500/月 + 国际机票"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "XJTU pre-admission & UASR track review run Dec – Mar prior to CSC deadline (2027 TBC)",
      "zh": "西安交大预录取与丝路联盟硕士审核通常于 12 月至次年 3 月进行（2027 待定）"
    },
    "degreeScope": {
      "en": "Master (1-Year Silk Road International Law, Energy & Engineering Management)",
      "zh": "一年制全英文丝绸之路国际法、能源与工程管理硕士项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese professionals and UASR-partner scholars under age 45 with ≥3 yrs experience",
      "zh": "45 周岁以下具备 3 年以上工作经历的非中国籍专业骨干与丝路联盟学者"
    },
    "officialSourceUrl": "https://sie.xjtu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 XJTU YES China tracks and pre-admission dates on sie.xjtu.edu.cn.",
      "zh": "2027 年西安交大卓越奖学金具体方向及预录取时间以 sie.xjtu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-hit-miit-bilateral-csc": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Bilateral & Atomic/Aerospace std: Tuition + Dorm + Insurance + ¥3,000 MA / ¥3,500 PhD/mo",
      "zh": "CSC 双边及航天能源标准：免学费、住宿、医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "HIT Type A pre-admission & specialized ministry tracks run Dec – Mar (2027 cutoff TBC)",
      "zh": "哈工大双边预录取及工信特色联合资助通常于 12 月至次年 3 月受理（2027 待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Astronautics, Robotics & Clean Energy",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 航天工程、机器人与清洁能源"
    },
    "nationalityScope": {
      "en": "Non-Chinese STEM graduates nominated via bilateral embassies or partner universities",
      "zh": "经驻外使馆双边渠道或合作高校推荐的非中国籍理工科研究生"
    },
    "officialSourceUrl": "https://studyathit.hit.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 HIT pre-admission cutoff and eligible engineering labs on studyathit.hit.edu.cn.",
      "zh": "2027 年哈工大预录取截止日及可申报院系实验室以 studyathit.hit.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-nwpu-silk-road-aero": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Silk Road std: Tuition + Dorm + Insurance + ¥2,500 UG / ¥3,000 MA / ¥3,500 PhD/mo",
      "zh": "CSC 丝绸之路标准：免学费、住宿、医保 + 本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "NWPU Silk Road & Belt-Road talent track runs Dec – Apr (2027 exact cutoff TBC)",
      "zh": "西工大丝绸之路专项通常于 12 月至次年 4 月开放申报（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Aeronautics, Materials & Marine Technology",
      "zh": "本科 / 硕士 / 博士 · 航空宇航、材料科学与海洋工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants from Belt & Road partner countries admitted to NWPU",
      "zh": "“一带一路”共建国家被西北工业大学录取的非中国籍优秀学生"
    },
    "officialSourceUrl": "https://studyat.nwpu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 NWPU Silk Road major catalog and batch cutoffs on studyat.nwpu.edu.cn.",
      "zh": "2027 年西工大丝路专项招生专业目录与批次截点以 studyat.nwpu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-bit-yes-china-engineering": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "YES China full Master package: Tuition + Dorm + Insurance + ¥3,000–¥3,500/mo + Airfare",
      "zh": "YES China 卓越奖学金全额硕士资助：免学费、住宿、医保 + ¥3,000–¥3,500/月 + 国际机票"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BIT pre-admission review runs Jan – Mar ahead of CSC YES China cutoff (2027 TBC)",
      "zh": "北理工预录取审核通常于 1–3 月在 CSC 卓越奖学金系统截止前完成（2027 待定）"
    },
    "degreeScope": {
      "en": "Master (1-Year / 1+1 Intelligent Manufacturing, Information & Sustainable Engineering)",
      "zh": "硕士（智能制造、信息科学与可持续发展工程卓越项目）"
    },
    "nationalityScope": {
      "en": "Non-Chinese engineering leaders and public-sector specialists under age 45",
      "zh": "45 周岁以下具备 3 年以上工程或管理经验的非中国籍骨干人才"
    },
    "officialSourceUrl": "https://isc.bit.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 BIT YES China track listing and pre-admission deadline on isc.bit.edu.cn.",
      "zh": "2027 年北理工 YES China 获批项目清单及预录取截点以 isc.bit.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-whu-mofcom-geospatial": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "MOFCOM std: Tuition + Dorm + ¥3,000/mo + ¥3,000 settlement + Insurance + Airfare",
      "zh": "商务部援外标准：免学费、住宿、¥3,000/月 + ¥3,000 安置费 + 医保及往返机票"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "WHU LIESMARS & MOFCOM embassy Commercial Office window runs Feb – Apr (2027 TBC)",
      "zh": "武大测绘遥感及商务部援外硕士项目通常于 2–4 月经使馆经商处推荐（2027 待定）"
    },
    "degreeScope": {
      "en": "Master (Geospatial Information Technology / International Law — MOFCOM)",
      "zh": "全英文硕士（空间信息科技 / 国际法援外专项）"
    },
    "nationalityScope": {
      "en": "Non-Chinese technical officials and legal practitioners from developing countries under age 45",
      "zh": "发展中国家 45 周岁以下空间信息、自然资源或法务领域在职骨干"
    },
    "officialSourceUrl": "https://admission.whu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 WHU MOFCOM program tracks and embassy deadlines on admission.whu.edu.cn.",
      "zh": "2027 年武汉大学商务部援外项目专业清单及截止时间以 admission.whu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-hust-mofcom-public-health": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "MOFCOM & YES China std: Tuition + Dorm + ¥3,000/mo + Settlement + Insurance + Airfare",
      "zh": "商务部援外及卓越项目标准：免学费、住宿、¥3,000/月 + 安置费、医保及机票"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "HUST Tongji Medical College & Optical Engineering MOFCOM track runs Feb – Apr (2027 TBC)",
      "zh": "华科同济医学院及光电援外项目通常于 2–4 月受理（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (Public Health, Global Health & Optical Information Engineering)",
      "zh": "全英文硕士（公共卫生、全球健康与光电信息工程）"
    },
    "nationalityScope": {
      "en": "Non-Chinese health officials and STEM professionals from developing countries under age 45",
      "zh": "发展中国家 45 周岁以下公共卫生与工程技术领域在职官员及骨干"
    },
    "officialSourceUrl": "https://iso.hust.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 HUST MOFCOM / YES China tracks and embassy cutoffs on iso.hust.edu.cn.",
      "zh": "2027 年华中科大援外及卓越硕士项目目录以 iso.hust.edu.cn 公告为准。"
    },
    "verifiedAt": "2026-12-27"
  },
  "schol-fc2027-xmu-marine-asean": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "Marine & China-AUN std: Tuition + Dorm + Insurance + ¥3,000 MA / ¥3,500 PhD/mo",
      "zh": "中国海洋及中国—东盟项目标准：免学费、住宿、医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "XMU Marine & China-AUN postgraduate nomination runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "厦大海洋奖学金及中国—东盟专项通常于 1–3 月申报（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<40) / Doctorate (<45) · Marine Biology, Oceanography & Coastal Law",
      "zh": "硕士（<40岁）/ 博士（<45岁） · 海洋科学、海洋生物与海洋法"
    },
    "nationalityScope": {
      "en": "Non-Chinese candidates from ASEAN and coastal partner nations nominated via XMU/AUN",
      "zh": "东盟及沿海合作国家经厦大或 AUN 渠道推荐的非中国籍硕博研究生"
    },
    "officialSourceUrl": "https://admissions.xmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 XMU Marine & China-AUN cohort quota and closing date on admissions.xmu.edu.cn.",
      "zh": "2027 年厦大海洋及东盟项目名额与精确截止日以 admissions.xmu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-27"
  }
}
