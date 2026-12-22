import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  "schol-intl2027-zuel-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tiered tuition waiver or living grant per ZUEL freshman review",
      "zh": "按新生评审等第减免首年学费或发放生活补助，具体以学校录取通知为准"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – Jun (2027 exact cutoff TBC)",
      "zh": "3–6 月申请窗口（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
      "zh": "本科 / 硕士 / 博士国际新生"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants meeting ZUEL academic criteria",
      "zh": "符合中南财经政法大学招生标准的非中国籍学历新生"
    },
    "officialSourceUrl": "https://ies.zuel.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-uibe-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tuition reduction (50%–100% by merit tier; stipend TBC)",
      "zh": "首年学费减免（按等第减免 50%–100%，生活费视年度名额而定）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Feb – May (2027 exact cutoff TBC)",
      "zh": "2–5 月申报窗口（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
      "zh": "本科 / 硕士 / 博士来华留学新生"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming freshmen with strong GPA and HSK/IELTS",
      "zh": "学业与语言成绩优异的非中国籍学历新生"
    },
    "officialSourceUrl": "https://sie.uibe.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-bjtu-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered first-year tuition waiver for incoming engineering & management students",
      "zh": "针对新生分档减免首年学费，覆盖工科与经管等重点学科"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jan – May (2027 exact cutoff TBC)",
      "zh": "1–5 月申请窗口（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
      "zh": "本科 / 硕士 / 博士国际新生"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree students admitted to BJTU",
      "zh": "获北京交通大学预录取资格的非中国籍新生"
    },
    "officialSourceUrl": "https://en.bjtu.edu.cn/international/overview11/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-cufe-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit-based first-year tuition waiver for incoming finance & economics cohorts",
      "zh": "按入学评审成绩提供首年全额或部分学费减免"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Feb – May (2027 exact cutoff TBC)",
      "zh": "2–5 月招生评审窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
      "zh": "本科 / 硕士 / 博士财经类国际新生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to CUFE degree programs",
      "zh": "申报中央财经大学学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://sice.cufe.edu.cn/admissions/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-ustb-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered tuition waiver with optional dorm or allowance per USTB evaluation",
      "zh": "分档减免学费，部分高档次含住宿或生活资助（以当年简章为准）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Nov – May (2027 exact cutoff TBC)",
      "zh": "11 月至次年 5 月窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
      "zh": "本科 / 硕士 / 博士来华留学新生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens with strong academic record entering USTB",
      "zh": "学业背景优秀的非中国籍来华留学新生"
    },
    "officialSourceUrl": "https://iscen.ustb.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-dhu-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition offset or first-year award for incoming design, textile & business freshmen",
      "zh": "针对新生提供首年学费减免或专项资助，覆盖纺织设计与商科等专业"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – Jun (2027 exact cutoff TBC)",
      "zh": "3–6 月入学申报窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
      "zh": "本科 / 硕士 / 博士国际新生"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants to Donghua University",
      "zh": "报考东华大学全日制学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://english.dhu.edu.cn/admissions/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-nnu-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered tuition reduction and freshman stipend grant per NNU annual quota",
      "zh": "按年度名额分档减免学费并择优提供新生生活资助"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月新生申请窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
      "zh": "本科 / 硕士 / 博士国际新生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens admitted to NNU undergraduate or graduate tracks",
      "zh": "被南京师范大学录取的非中国籍本硕博新生"
    },
    "officialSourceUrl": "https://en.njnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-jnu-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tuition reduction or entrance award for top international admits",
      "zh": "面向成绩突出的国际新生提供首年学费减免或入学奖学金"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Feb – May (2027 exact cutoff TBC)",
      "zh": "2–5 月申报周期（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (Incoming Freshmen)",
      "zh": "本科 / 硕士来华留学新生"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming students meeting JNU entrance merit thresholds",
      "zh": "达到暨南大学新生奖学金评审标准的非中国籍新生"
    },
    "officialSourceUrl": "https://admission.jnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-tsinghua-alumni-progression": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Alumni-supported or progression grant for Tsinghua international graduates continuing to graduate study",
      "zh": "面向清华国际校友子女/推荐生或本校应届国际毕业生升读研博的专项资助"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Dec – Mar (2027 exact cutoff TBC)",
      "zh": "12 月至次年 3 月评审（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Alumni & Degree Progression)",
      "zh": "硕士 / 博士（校友通道与本校深造）"
    },
    "nationalityScope": {
      "en": "Non-Chinese Tsinghua international graduates or alumni-endorsed applicants",
      "zh": "符合清华研究生招生条件的国际毕业生或校友推荐申请者"
    },
    "officialSourceUrl": "https://international.join-tsinghua.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-pku-alumni-endowed": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Alumni-endowed tuition or research grant for continuing or alumni-recommended international students",
      "zh": "由校友捐赠或校友会支持的国际学生学费/科研资助项目"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Dec – Mar (2027 exact cutoff TBC)",
      "zh": "12 月至次年 3 月申报（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Alumni & Progression)",
      "zh": "本科 / 硕士 / 博士（校友专项与升学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese continuing graduates or alumni-channel candidates at PKU",
      "zh": "北大国际在校升学生或符合条件的国际校友推荐生"
    },
    "officialSourceUrl": "https://www.isd.pku.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-fudan-alumni-progression": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Institutional tuition offset for Fudan international alumni advancing to Master/PhD tracks",
      "zh": "针对复旦国际本科/硕士校友继续攻读高层次学位的专项减免资助"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jan – Apr (2027 exact cutoff TBC)",
      "zh": "1–4 月研究生申报窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Alumni Continuation)",
      "zh": "硕士 / 博士（本校国际校友深造）"
    },
    "nationalityScope": {
      "en": "Non-Chinese Fudan graduates and eligible international alumni applicants",
      "zh": "复旦大学国际毕业生及符合升学条件的国际校友"
    },
    "officialSourceUrl": "https://iso.fudan.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-sjtu-alumni-progression": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Alumni-network supported tuition or stipend supplement for SJTU graduate admits",
      "zh": "依托交大国际校友网络设立的学费减免或研学补助"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Dec – Mar (2027 exact cutoff TBC)",
      "zh": "12 月至次年 3 月窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Alumni & Progression)",
      "zh": "硕士 / 博士（校友推荐与升学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese SJTU international alumni or alumni-endorsed graduate applicants",
      "zh": "交大国际校友或经交大国际校友组织推荐的研博申请者"
    },
    "officialSourceUrl": "https://isc.sjtu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-zju-alumni-progression": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Alumni-endowed merit award supporting degree progression and research exchange at ZJU",
      "zh": "由浙江大学全球校友力量支持，鼓励国际毕业生留校深造或科研衔接"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jan – Apr (2027 exact cutoff TBC)",
      "zh": "1–4 月申报周期（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Alumni & Degree Progression)",
      "zh": "硕士 / 博士（校友专项与贯通升学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese ZJU graduates or global alumni-channel candidates",
      "zh": "浙江大学国际毕业生及全球校友渠道符合条件者"
    },
    "officialSourceUrl": "https://iczu.zju.edu.cn/admissionsen/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-ruc-alumni-progression": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition waiver or living grant for RUC international graduates progressing to higher degrees",
      "zh": "为人大国际毕业生升读硕士/博士及校友推荐生提供学费减免或奖助"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jan – Apr (2027 exact cutoff TBC)",
      "zh": "1–4 月申报窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Alumni & Continuing)",
      "zh": "硕士 / 博士（国际校友与升学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese RUC alumni and graduating international students",
      "zh": "中国人民大学国际校友及应届升学国际学生"
    },
    "officialSourceUrl": "https://iso.ruc.edu.cn/ENGLISH/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-whu-alumni-progression": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Luojia alumni-backed merit scholarship for continuing or returning international degree students",
      "zh": "“珞珈”校友基金或校级升学通道支持的国际学生专项奖学金"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Feb – May (2027 exact cutoff TBC)",
      "zh": "2–5 月评审窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Alumni & Progression)",
      "zh": "硕士 / 博士（校友专项与升学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese WHU international graduates and alumni-recommended applicants",
      "zh": "武大国际毕业生及获校友推荐的非中国籍深造申请者"
    },
    "officialSourceUrl": "https://admission.whu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-tongji-alumni-progression": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Targeted tuition grant for Tongji international graduates continuing in engineering or design",
      "zh": "资助同济国际本科/硕士校友继续在同济攻读建筑、工程或设计等学位"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jan – Apr (2027 exact cutoff TBC)",
      "zh": "1–4 月研究生申请窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Alumni Progression)",
      "zh": "硕士 / 博士（校友升学深造）"
    },
    "nationalityScope": {
      "en": "Non-Chinese Tongji international alumni advancing to graduate degrees",
      "zh": "同济大学国际毕业生及校友推荐的研博新生"
    },
    "officialSourceUrl": "https://study.tongji.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-blcu-language-bridge": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "1-year intensive Chinese preparatory tuition support bridging into Chinese-taught degrees",
      "zh": "面向拟入读中文授课学历项目的国际学生，提供一年制汉语预科衔接资助"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Feb – May (2027 exact cutoff TBC)",
      "zh": "2–5 月预科衔接申报窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "1-Year Chinese Preparatory -> Bachelor / Master",
      "zh": "一年制汉语预科 -> 本科 / 硕士衔接"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree-bound applicants needing HSK bridge preparation",
      "zh": "拟攻读中文授课学位且需汉语强化的非中国籍学生"
    },
    "officialSourceUrl": "https://admission.blcu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-bfsu-language-bridge": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition reduction for international students completing BFSU language foundation before degree entry",
      "zh": "资助先修北外汉语强化课程后衔接本硕学历项目的国际学生"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月语言衔接申请窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Chinese Language Bridge (1–2 Semesters) -> Degree",
      "zh": "一学期至一学年汉语衔接 -> 学历项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants transitioning from Chinese language study to BFSU degrees",
      "zh": "由汉语进修衔接北外学历项目的非中国籍学生"
    },
    "officialSourceUrl": "https://osao.bfsu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-sisu-language-bridge": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition subsidy for language-year students progressing into SISU Chinese-taught degrees",
      "zh": "奖励完成上外汉语预科并顺利升入中文授课本硕专业的国际学生"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – Jun (2027 exact cutoff TBC)",
      "zh": "3–6 月衔接评定窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Chinese Language Preparatory -> Bachelor / Master",
      "zh": "汉语预科 -> 本科 / 硕士学位衔接"
    },
    "nationalityScope": {
      "en": "Non-Chinese language-track students matriculating into SISU degree programs",
      "zh": "完成上外语言学习并转入学历项目的非中国籍学生"
    },
    "officialSourceUrl": "https://www.oisa.shisu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-bnu-language-bridge": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Preparatory Chinese & academic foundation support for incoming Chinese-taught degree candidates",
      "zh": "支持中文授课学历新生在进入专业前完成汉语水平与通识预科衔接"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Feb – May (2027 exact cutoff TBC)",
      "zh": "2–5 月预科项目窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "1-Year Preparatory Chinese -> Bachelor / Master",
      "zh": "一年制汉语预科 -> 本硕学位衔接"
    },
    "nationalityScope": {
      "en": "Non-Chinese students admitted conditionally pending HSK threshold",
      "zh": "获北师大有条件录取并需完成汉语预科的非中国籍学生"
    },
    "officialSourceUrl": "https://admission-is.bnu.edu.cn/english/index.html",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-ecnu-language-bridge": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition offset for non-degree Chinese learners transitioning into ECNU undergraduate or graduate study",
      "zh": "面向在华东师大完成汉语进修并衔接校内学历项目的优秀国际学生"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月申报窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Language Foundation -> Bachelor / Master",
      "zh": "汉语进修衔接 -> 本硕学历生"
    },
    "nationalityScope": {
      "en": "Non-Chinese students completing Chinese foundation courses at ECNU",
      "zh": "在华东师大完成汉语进修后升读学历项目的非中国籍学生"
    },
    "officialSourceUrl": "https://lxs.ecnu.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-jsnu-language-bridge": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition waiver or subsidy for 1-year Chinese foundation bridging to degree programs at JSNU",
      "zh": "资助一年期汉语强化预科及后续学历衔接课程，具体标准以校方通知为准"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – Jun (2027 exact cutoff TBC)",
      "zh": "3–6 月申请窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Chinese Preparatory -> Bachelor / Master",
      "zh": "汉语预科 -> 本硕学历衔接"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants building HSK proficiency prior to JSNU degree study",
      "zh": "在江苏师大先修汉语以衔接学历项目的非中国籍学生"
    },
    "officialSourceUrl": "https://iso.jsnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-dlufl-language-bridge": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition reduction supporting Chinese language bridge learners advancing to DLUFL degrees",
      "zh": "为完成汉语预科并升入大外中文授课本硕专业的学生提供学费减免"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – Jun (2027 exact cutoff TBC)",
      "zh": "3–6 月申报周期（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Chinese Language Bridge -> Bachelor / Master",
      "zh": "汉语衔接课程 -> 本科 / 硕士"
    },
    "nationalityScope": {
      "en": "Non-Chinese students advancing from Chinese preparatory to DLUFL degree tracks",
      "zh": "从大外汉语预科升入学历项目的非中国籍国际学生"
    },
    "officialSourceUrl": "https://scs.dlufl.edu.cn/gjzs/bksq.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-gdufs-language-bridge": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Language-to-degree bridge tuition waiver for incoming international business & Chinese majors",
      "zh": "资助汉语进修衔接经贸与中文相关本硕项目的非中国籍新生"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月申请窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Chinese Language Bridge -> Bachelor / Master",
      "zh": "汉语衔接 -> 经贸与中文学历生"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants bridging Chinese language study into GDUFS degree tracks",
      "zh": "在广外通过汉语衔接进入学历学习的非中国籍学生"
    },
    "officialSourceUrl": "https://iie.gdufs.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-swjtu-chengdu-sister-city": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Chengdu municipal grant (~¥20,000/yr Bachelor, ¥25,000–35,000/yr Grad, ~¥1,000/mo Non-degree ref)",
      "zh": "成都市政府友城奖学金参考标准：本科约 ¥20,000/年、硕博 ¥25,000–35,000/年、非学历约 ¥1,000/月"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月经友城外事渠道申报（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Non-degree Language",
      "zh": "本科 / 硕士 / 博士 / 汉语进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Chengdu official international sister or partner cities",
      "zh": "来自成都市国际友好城市或友好合作城市且持官方推荐信的非中国籍公民"
    },
    "officialSourceUrl": "https://sie.swjtu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-swufe-chengdu-sister-city": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Chengdu municipal Sister-City grant (~¥20,000/yr Undergrad, ¥25,000–35,000/yr Grad ref)",
      "zh": "成都市友城奖学金参考标准：本科约 ¥20,000/年、硕博 ¥25,000–35,000/年（以当年批复为准）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月申报名额（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Language",
      "zh": "本科 / 硕士 / 博士 / 进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens endorsed by an official Chengdu sister-city authority",
      "zh": "经成都市国际友城外事部门确认推荐的非中国籍申请者"
    },
    "officialSourceUrl": "https://international.swufe.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-sdu-jinan-sister-city": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition, dorm & insurance support for Jinan sister-city students at SDU",
      "zh": "面向济南国际友城生源提供全额或部分学费、校内住宿及综合医疗保险资助"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Feb – Apr (2027 exact cutoff TBC)",
      "zh": "2–4 月申报窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / 1-Sem+ Language",
      "zh": "本科 / 硕士 / 博士 / 一学期及以上进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens residing in Jinan official international sister/friendship cities",
      "zh": "来自济南市正式国际友城及友好合作城市并提交承诺书的非中国籍公民"
    },
    "officialSourceUrl": "https://www.istudy.sdu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-ujn-jinan-sister-city": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Covers tuition, accommodation & insurance per Jinan Sister-City Scholarship rules at UJN",
      "zh": "按济南市友城奖学金标准涵盖学费、住宿及综合医保（具体分档以校方为准）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月申请周期（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Chinese Language",
      "zh": "本科 / 硕士 / 博士 / 汉语进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Jinan sister cities meeting UJN admission standards",
      "zh": "来自济南市国际友城且符合济南大学录取条件的非中国籍申请者"
    },
    "officialSourceUrl": "https://isao.ujn.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-ouc-shandong-friendship-city": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Provincial friendship-city grant (up to ¥30,000/yr benchmark per Shandong policy)",
      "zh": "山东省友城来华留学专项资助（按省厅标准最高约 ¥30,000/年参考）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月通过友好省市通道申报（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Visiting",
      "zh": "本科 / 硕士 / 博士 / 交流进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese students nominated through Shandong or Qingdao friendship-city channels",
      "zh": "经山东省或青岛市国际友好省市渠道推荐的非中国籍学生"
    },
    "officialSourceUrl": "https://sie.ouc.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-zjgsu-hangzhou-sister-city": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Municipal/provincial friendship-city tuition waiver or living allowance per annual quota",
      "zh": "结合杭州与浙江省友城交流机制提供学费减免或年度资助（以当季名额为准）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Feb – May (2027 exact cutoff TBC)",
      "zh": "2–5 月申报窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Chinese Language",
      "zh": "本科 / 硕士 / 汉语进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants from Hangzhou or Zhejiang international friendship cities",
      "zh": "来自杭州或浙江省国际友好城市合作院校或官方渠道的非中国籍学生"
    },
    "officialSourceUrl": "https://sie.zjgsu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-nbu-ningbo-sister-city": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Ningbo municipal sister-city tuition grant or stipend tier per host university review",
      "zh": "面向宁波国际友城来华留学生提供学费资助或分档生活补助（以学校批复为准）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月申请窗口（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Language",
      "zh": "本科 / 硕士 / 博士 / 语言进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Ningbo official sister or partner port cities",
      "zh": "来自宁波市国际友城或友好合作港城的非中国籍申请者"
    },
    "officialSourceUrl": "https://icnbu.nbu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-intl2027-xisu-xian-sister-city": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Xi’an municipal friendship-city tuition grant or stipend support for partner-city scholars",
      "zh": "面向西安国际友城来华学生提供学费减免或市级资助（具体额度以当年通知为准）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Mar – May (2027 exact cutoff TBC)",
      "zh": "3–5 月友城通道申报（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Chinese Language",
      "zh": "本科 / 硕士 / 汉语进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Xi’an official international sister cities",
      "zh": "来自西安市正式国际友城并获推荐的非中国籍学生"
    },
    "officialSourceUrl": "https://six.xisu.edu.cn/lxxwywz/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact cutoff date, quota, and RMB award tiers on the host .edu.cn portal.",
      "zh": "2027 年精确截止日、资助名额及具体分档金额以高校官方 .edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-22"
  }
}

export const SCHOLARSHIP_SHARD_16_INTL: Scholarship[] = [
  {
    "id": "schol-intl2027-zuel-freshman",
    "slug": "schol-intl2027-zuel-freshman",
    "name": {
      "en": "Study in ZUEL International Freshman Scholarship",
      "zh": "中南财经政法大学“留学中南大”来华留学新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-zhongnan-university-of-economics-and-law"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://ies.zuel.edu.cn/",
    "summary": {
      "en": "Study in ZUEL International Freshman Scholarship hosted by Zhongnan University of Economics and Law (中南财经政法大学) supporting incoming international freshmen. First-year tiered tuition waiver or living grant per ZUEL freshman review.",
      "zh": "中南财经政法大学（Zhongnan University of Economics and Law）相关资助项目：中南财经政法大学“留学中南大”来华留学新生奖学金。按新生评审等第减免首年学费或发放生活补助，具体以学校录取通知为准。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree applicants meeting ZUEL academic criteria",
        "zh": "符合中南财经政法大学招生标准的非中国籍学历新生"
      },
      {
        "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
        "zh": "本科 / 硕士 / 博士国际新生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-uibe-freshman",
    "slug": "schol-intl2027-uibe-freshman",
    "name": {
      "en": "UIBE International Freshman Merit Scholarship",
      "zh": "对外经济贸易大学国际新生优秀奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-university-of-international-business-and-economics"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://sie.uibe.edu.cn/",
    "summary": {
      "en": "UIBE International Freshman Merit Scholarship hosted by University of International Business and Economics (对外经济贸易大学) supporting incoming international freshmen. First-year tuition reduction (50%–100% by merit tier; stipend TBC).",
      "zh": "对外经济贸易大学（University of International Business and Economics）相关资助项目：对外经济贸易大学国际新生优秀奖学金。首年学费减免（按等第减免 50%–100%，生活费视年度名额而定）。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming freshmen with strong GPA and HSK/IELTS",
        "zh": "学业与语言成绩优异的非中国籍学历新生"
      },
      {
        "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
        "zh": "本科 / 硕士 / 博士来华留学新生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-bjtu-freshman",
    "slug": "schol-intl2027-bjtu-freshman",
    "name": {
      "en": "BJTU Incoming International Freshman Scholarship",
      "zh": "北京交通大学来华留学新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-jiaotong-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en.bjtu.edu.cn/international/overview11/index.htm",
    "summary": {
      "en": "BJTU Incoming International Freshman Scholarship hosted by Beijing Jiaotong University (北京交通大学) supporting incoming international freshmen. Tiered first-year tuition waiver for incoming engineering & management students.",
      "zh": "北京交通大学（Beijing Jiaotong University）相关资助项目：北京交通大学来华留学新生奖学金。针对新生分档减免首年学费，覆盖工科与经管等重点学科。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree students admitted to BJTU",
        "zh": "获北京交通大学预录取资格的非中国籍新生"
      },
      {
        "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
        "zh": "本科 / 硕士 / 博士国际新生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-cufe-freshman",
    "slug": "schol-intl2027-cufe-freshman",
    "name": {
      "en": "CUFE International Student Freshman Scholarship",
      "zh": "中央财经大学来华留学新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-central-university-of-finance-and-economics"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://sice.cufe.edu.cn/admissions/",
    "summary": {
      "en": "CUFE International Student Freshman Scholarship hosted by Central University of Finance and Economics (中央财经大学) supporting incoming international freshmen. Merit-based first-year tuition waiver for incoming finance & economics cohorts.",
      "zh": "中央财经大学（Central University of Finance and Economics）相关资助项目：中央财经大学来华留学新生奖学金。按入学评审成绩提供首年全额或部分学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens applying to CUFE degree programs",
        "zh": "申报中央财经大学学历项目的非中国籍新生"
      },
      {
        "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
        "zh": "本科 / 硕士 / 博士财经类国际新生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-ustb-freshman",
    "slug": "schol-intl2027-ustb-freshman",
    "name": {
      "en": "USTB Chancellor International Freshman Scholarship",
      "zh": "北京科技大学校长国际新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-university-of-science-and-technology-beijing"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "partial",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iscen.ustb.edu.cn/",
    "summary": {
      "en": "USTB Chancellor International Freshman Scholarship hosted by University of Science and Technology Beijing (北京科技大学) supporting incoming international freshmen. Tiered tuition waiver with optional dorm or allowance per USTB evaluation.",
      "zh": "北京科技大学（University of Science and Technology Beijing）相关资助项目：北京科技大学校长国际新生奖学金。分档减免学费，部分高档次含住宿或生活资助（以当年简章为准）。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens with strong academic record entering USTB",
        "zh": "学业背景优秀的非中国籍来华留学新生"
      },
      {
        "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
        "zh": "本科 / 硕士 / 博士来华留学新生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-dhu-freshman",
    "slug": "schol-intl2027-dhu-freshman",
    "name": {
      "en": "Donghua University International Freshman Scholarship",
      "zh": "东华大学国际学生新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-donghua-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://english.dhu.edu.cn/admissions/list.htm",
    "summary": {
      "en": "Donghua University International Freshman Scholarship hosted by Donghua University (东华大学) supporting incoming international freshmen. Tuition offset or first-year award for incoming design, textile & business freshmen.",
      "zh": "东华大学（Donghua University）相关资助项目：东华大学国际学生新生奖学金。针对新生提供首年学费减免或专项资助，覆盖纺织设计与商科等专业。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree applicants to Donghua University",
        "zh": "报考东华大学全日制学历项目的非中国籍新生"
      },
      {
        "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
        "zh": "本科 / 硕士 / 博士国际新生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-nnu-freshman",
    "slug": "schol-intl2027-nnu-freshman",
    "name": {
      "en": "NNU International Freshman Excellence Scholarship",
      "zh": "南京师范大学来华留学优秀新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-nanjing-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en.njnu.edu.cn/",
    "summary": {
      "en": "NNU International Freshman Excellence Scholarship hosted by Nanjing Normal University (南京师范大学) supporting incoming international freshmen. Tiered tuition reduction and freshman stipend grant per NNU annual quota.",
      "zh": "南京师范大学（Nanjing Normal University）相关资助项目：南京师范大学来华留学优秀新生奖学金。按年度名额分档减免学费并择优提供新生生活资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens admitted to NNU undergraduate or graduate tracks",
        "zh": "被南京师范大学录取的非中国籍本硕博新生"
      },
      {
        "en": "Bachelor / Master / Doctorate (Incoming Freshmen)",
        "zh": "本科 / 硕士 / 博士国际新生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-jnu-freshman",
    "slug": "schol-intl2027-jnu-freshman",
    "name": {
      "en": "Jinan University Incoming International Freshman Scholarship",
      "zh": "暨南大学国际学生新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-jinan-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://admission.jnu.edu.cn/",
    "summary": {
      "en": "Jinan University Incoming International Freshman Scholarship hosted by Jinan University (暨南大学) supporting incoming international freshmen. First-year tuition reduction or entrance award for top international admits.",
      "zh": "暨南大学（Jinan University）相关资助项目：暨南大学国际学生新生奖学金。面向成绩突出的国际新生提供首年学费减免或入学奖学金。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming students meeting JNU entrance merit thresholds",
        "zh": "达到暨南大学新生奖学金评审标准的非中国籍新生"
      },
      {
        "en": "Bachelor / Master (Incoming Freshmen)",
        "zh": "本科 / 硕士来华留学新生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-tsinghua-alumni-progression",
    "slug": "schol-intl2027-tsinghua-alumni-progression",
    "name": {
      "en": "Tsinghua International Alumni & Graduate Progression Award",
      "zh": "清华大学国际校友及本校升学专项奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-tsinghua-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://international.join-tsinghua.edu.cn/",
    "summary": {
      "en": "Tsinghua International Alumni & Graduate Progression Award hosted by Tsinghua University (清华大学) supporting international alumni and continuing graduates. Alumni-supported or progression grant for Tsinghua international graduates continuing to graduate study.",
      "zh": "清华大学（Tsinghua University）相关资助项目：清华大学国际校友及本校升学专项奖学金。面向清华国际校友子女/推荐生或本校应届国际毕业生升读研博的专项资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Tsinghua international graduates or alumni-endorsed applicants",
        "zh": "符合清华研究生招生条件的国际毕业生或校友推荐申请者"
      },
      {
        "en": "Master / Doctorate (Alumni & Degree Progression)",
        "zh": "硕士 / 博士（校友通道与本校深造）"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-pku-alumni-endowed",
    "slug": "schol-intl2027-pku-alumni-endowed",
    "name": {
      "en": "PKU International Alumni Association & Progression Fellowship",
      "zh": "北京大学国际校友会及升学奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-peking-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.isd.pku.edu.cn/",
    "summary": {
      "en": "PKU International Alumni Association & Progression Fellowship hosted by Peking University (北京大学) supporting international alumni and continuing graduates. Alumni-endowed tuition or research grant for continuing or alumni-recommended international students.",
      "zh": "北京大学（Peking University）相关资助项目：北京大学国际校友会及升学奖学金。由校友捐赠或校友会支持的国际学生学费/科研资助项目。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese continuing graduates or alumni-channel candidates at PKU",
        "zh": "北大国际在校升学生或符合条件的国际校友推荐生"
      },
      {
        "en": "Bachelor / Master / Doctorate (Alumni & Progression)",
        "zh": "本科 / 硕士 / 博士（校友专项与升学）"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-fudan-alumni-progression",
    "slug": "schol-intl2027-fudan-alumni-progression",
    "name": {
      "en": "Fudan International Alumni & Graduate Continuation Award",
      "zh": "复旦大学国际校友及留校深造奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-fudan-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iso.fudan.edu.cn/",
    "summary": {
      "en": "Fudan International Alumni & Graduate Continuation Award hosted by Fudan University (复旦大学) supporting international alumni and continuing graduates. Institutional tuition offset for Fudan international alumni advancing to Master/PhD tracks.",
      "zh": "复旦大学（Fudan University）相关资助项目：复旦大学国际校友及留校深造奖学金。针对复旦国际本科/硕士校友继续攻读高层次学位的专项减免资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Fudan graduates and eligible international alumni applicants",
        "zh": "复旦大学国际毕业生及符合升学条件的国际校友"
      },
      {
        "en": "Master / Doctorate (Alumni Continuation)",
        "zh": "硕士 / 博士（本校国际校友深造）"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-sjtu-alumni-progression",
    "slug": "schol-intl2027-sjtu-alumni-progression",
    "name": {
      "en": "SJTU International Alumni-Recommended Graduate Scholarship",
      "zh": "上海交通大学国际校友推荐及升学奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shanghai-jiao-tong-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://isc.sjtu.edu.cn/",
    "summary": {
      "en": "SJTU International Alumni-Recommended Graduate Scholarship hosted by Shanghai Jiao Tong University (上海交通大学) supporting international alumni and continuing graduates. Alumni-network supported tuition or stipend supplement for SJTU graduate admits.",
      "zh": "上海交通大学（Shanghai Jiao Tong University）相关资助项目：上海交通大学国际校友推荐及升学奖学金。依托交大国际校友网络设立的学费减免或研学补助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese SJTU international alumni or alumni-endorsed graduate applicants",
        "zh": "交大国际校友或经交大国际校友组织推荐的研博申请者"
      },
      {
        "en": "Master / Doctorate (Alumni & Progression)",
        "zh": "硕士 / 博士（校友推荐与升学）"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-zju-alumni-progression",
    "slug": "schol-intl2027-zju-alumni-progression",
    "name": {
      "en": "ZJU Global Alumni & Degree-Progression Scholarship",
      "zh": "浙江大学国际校友及贯通培养奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-zhejiang-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iczu.zju.edu.cn/admissionsen/",
    "summary": {
      "en": "ZJU Global Alumni & Degree-Progression Scholarship hosted by Zhejiang University (浙江大学) supporting international alumni and continuing graduates. Alumni-endowed merit award supporting degree progression and research exchange at ZJU.",
      "zh": "浙江大学（Zhejiang University）相关资助项目：浙江大学国际校友及贯通培养奖学金。由浙江大学全球校友力量支持，鼓励国际毕业生留校深造或科研衔接。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese ZJU graduates or global alumni-channel candidates",
        "zh": "浙江大学国际毕业生及全球校友渠道符合条件者"
      },
      {
        "en": "Master / Doctorate (Alumni & Degree Progression)",
        "zh": "硕士 / 博士（校友专项与贯通升学）"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-ruc-alumni-progression",
    "slug": "schol-intl2027-ruc-alumni-progression",
    "name": {
      "en": "Renmin University International Alumni & Continuing Degree Award",
      "zh": "中国人民大学国际校友及升学奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-renmin-university-of-china"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iso.ruc.edu.cn/ENGLISH/index.htm",
    "summary": {
      "en": "Renmin University International Alumni & Continuing Degree Award hosted by Renmin University of China (中国人民大学) supporting international alumni and continuing graduates. Tuition waiver or living grant for RUC international graduates progressing to higher degrees.",
      "zh": "中国人民大学（Renmin University of China）相关资助项目：中国人民大学国际校友及升学奖学金。为人大国际毕业生升读硕士/博士及校友推荐生提供学费减免或奖助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese RUC alumni and graduating international students",
        "zh": "中国人民大学国际校友及应届升学国际学生"
      },
      {
        "en": "Master / Doctorate (Alumni & Continuing)",
        "zh": "硕士 / 博士（国际校友与升学）"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-whu-alumni-progression",
    "slug": "schol-intl2027-whu-alumni-progression",
    "name": {
      "en": "Wuhan University Luojia International Alumni Scholarship",
      "zh": "武汉大学“珞珈”国际校友及升学奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-wuhan-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://admission.whu.edu.cn/",
    "summary": {
      "en": "Wuhan University Luojia International Alumni Scholarship hosted by Wuhan University (武汉大学) supporting international alumni and continuing graduates. Luojia alumni-backed merit scholarship for continuing or returning international degree students.",
      "zh": "武汉大学（Wuhan University）相关资助项目：武汉大学“珞珈”国际校友及升学奖学金。“珞珈”校友基金或校级升学通道支持的国际学生专项奖学金。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese WHU international graduates and alumni-recommended applicants",
        "zh": "武大国际毕业生及获校友推荐的非中国籍深造申请者"
      },
      {
        "en": "Master / Doctorate (Alumni & Progression)",
        "zh": "硕士 / 博士（校友专项与升学）"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-tongji-alumni-progression",
    "slug": "schol-intl2027-tongji-alumni-progression",
    "name": {
      "en": "Tongji International Alumni & Graduate Progression Award",
      "zh": "同济大学国际校友及研究生升学奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-tongji-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://study.tongji.edu.cn/",
    "summary": {
      "en": "Tongji International Alumni & Graduate Progression Award hosted by Tongji University (同济大学) supporting international alumni and continuing graduates. Targeted tuition grant for Tongji international graduates continuing in engineering or design.",
      "zh": "同济大学（Tongji University）相关资助项目：同济大学国际校友及研究生升学奖学金。资助同济国际本科/硕士校友继续在同济攻读建筑、工程或设计等学位。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Tongji international alumni advancing to graduate degrees",
        "zh": "同济大学国际毕业生及校友推荐的研博新生"
      },
      {
        "en": "Master / Doctorate (Alumni Progression)",
        "zh": "硕士 / 博士（校友升学深造）"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-blcu-language-bridge",
    "slug": "schol-intl2027-blcu-language-bridge",
    "name": {
      "en": "BLCU Pre-University Chinese Language-Bridge Scholarship",
      "zh": "北京语言大学来华留学汉语预科衔接奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-language-and-culture-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://admission.blcu.edu.cn/",
    "summary": {
      "en": "BLCU Pre-University Chinese Language-Bridge Scholarship hosted by Beijing Language and Culture University (北京语言大学) supporting Chinese language-bridge learners. 1-year intensive Chinese preparatory tuition support bridging into Chinese-taught degrees.",
      "zh": "北京语言大学（Beijing Language and Culture University）相关资助项目：北京语言大学来华留学汉语预科衔接奖学金。面向拟入读中文授课学历项目的国际学生，提供一年制汉语预科衔接资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese degree-bound applicants needing HSK bridge preparation",
        "zh": "拟攻读中文授课学位且需汉语强化的非中国籍学生"
      },
      {
        "en": "1-Year Chinese Preparatory -> Bachelor / Master",
        "zh": "一年制汉语预科 -> 本科 / 硕士衔接"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-bfsu-language-bridge",
    "slug": "schol-intl2027-bfsu-language-bridge",
    "name": {
      "en": "BFSU Chinese Language Foundation & Degree-Bridge Award",
      "zh": "北京外国语大学中文预科与学位衔接奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-foreign-studies-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://osao.bfsu.edu.cn/",
    "summary": {
      "en": "BFSU Chinese Language Foundation & Degree-Bridge Award hosted by Beijing Foreign Studies University (北京外国语大学) supporting Chinese language-bridge learners. Tuition reduction for international students completing BFSU language foundation before degree entry.",
      "zh": "北京外国语大学（Beijing Foreign Studies University）相关资助项目：北京外国语大学中文预科与学位衔接奖学金。资助先修北外汉语强化课程后衔接本硕学历项目的国际学生。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese applicants transitioning from Chinese language study to BFSU degrees",
        "zh": "由汉语进修衔接北外学历项目的非中国籍学生"
      },
      {
        "en": "Chinese Language Bridge (1–2 Semesters) -> Degree",
        "zh": "一学期至一学年汉语衔接 -> 学历项目"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-sisu-language-bridge",
    "slug": "schol-intl2027-sisu-language-bridge",
    "name": {
      "en": "SISU Chinese Language-to-Degree Bridge Scholarship",
      "zh": "上海外国语大学国际学生语言衔接奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shanghai-international-studies-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.oisa.shisu.edu.cn/",
    "summary": {
      "en": "SISU Chinese Language-to-Degree Bridge Scholarship hosted by Shanghai International Studies University (上海外国语大学) supporting Chinese language-bridge learners. Merit tuition subsidy for language-year students progressing into SISU Chinese-taught degrees.",
      "zh": "上海外国语大学（Shanghai International Studies University）相关资助项目：上海外国语大学国际学生语言衔接奖学金。奖励完成上外汉语预科并顺利升入中文授课本硕专业的国际学生。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese language-track students matriculating into SISU degree programs",
        "zh": "完成上外语言学习并转入学历项目的非中国籍学生"
      },
      {
        "en": "Chinese Language Preparatory -> Bachelor / Master",
        "zh": "汉语预科 -> 本科 / 硕士学位衔接"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-bnu-language-bridge",
    "slug": "schol-intl2027-bnu-language-bridge",
    "name": {
      "en": "BNU Chinese Preparatory & HSK-Bridge Scholarship",
      "zh": "北京师范大学来华留学汉语预科衔接奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://admission-is.bnu.edu.cn/english/index.html",
    "summary": {
      "en": "BNU Chinese Preparatory & HSK-Bridge Scholarship hosted by Beijing Normal University (北京师范大学) supporting Chinese language-bridge learners. Preparatory Chinese & academic foundation support for incoming Chinese-taught degree candidates.",
      "zh": "北京师范大学（Beijing Normal University）相关资助项目：北京师范大学来华留学汉语预科衔接奖学金。支持中文授课学历新生在进入专业前完成汉语水平与通识预科衔接。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese students admitted conditionally pending HSK threshold",
        "zh": "获北师大有条件录取并需完成汉语预科的非中国籍学生"
      },
      {
        "en": "1-Year Preparatory Chinese -> Bachelor / Master",
        "zh": "一年制汉语预科 -> 本硕学位衔接"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-ecnu-language-bridge",
    "slug": "schol-intl2027-ecnu-language-bridge",
    "name": {
      "en": "ECNU International Chinese Language-Bridge Scholarship",
      "zh": "华东师范大学国际中文衔接与预科奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-east-china-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://lxs.ecnu.edu.cn/en/",
    "summary": {
      "en": "ECNU International Chinese Language-Bridge Scholarship hosted by East China Normal University (华东师范大学) supporting Chinese language-bridge learners. Tuition offset for non-degree Chinese learners transitioning into ECNU undergraduate or graduate study.",
      "zh": "华东师范大学（East China Normal University）相关资助项目：华东师范大学国际中文衔接与预科奖学金。面向在华东师大完成汉语进修并衔接校内学历项目的优秀国际学生。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese students completing Chinese foundation courses at ECNU",
        "zh": "在华东师大完成汉语进修后升读学历项目的非中国籍学生"
      },
      {
        "en": "Language Foundation -> Bachelor / Master",
        "zh": "汉语进修衔接 -> 本硕学历生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-jsnu-language-bridge",
    "slug": "schol-intl2027-jsnu-language-bridge",
    "name": {
      "en": "JSNU International Chinese Language-Bridge & Foundation Award",
      "zh": "江苏师范大学国际学生汉语预科衔接奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-jiangsu-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iso.jsnu.edu.cn/",
    "summary": {
      "en": "JSNU International Chinese Language-Bridge & Foundation Award hosted by Jiangsu Normal University (江苏师范大学) supporting Chinese language-bridge learners. Tuition waiver or subsidy for 1-year Chinese foundation bridging to degree programs at JSNU.",
      "zh": "江苏师范大学（Jiangsu Normal University）相关资助项目：江苏师范大学国际学生汉语预科衔接奖学金。资助一年期汉语强化预科及后续学历衔接课程，具体标准以校方通知为准。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese applicants building HSK proficiency prior to JSNU degree study",
        "zh": "在江苏师大先修汉语以衔接学历项目的非中国籍学生"
      },
      {
        "en": "Chinese Preparatory -> Bachelor / Master",
        "zh": "汉语预科 -> 本硕学历衔接"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-dlufl-language-bridge",
    "slug": "schol-intl2027-dlufl-language-bridge",
    "name": {
      "en": "DLUFL Chinese Language-Bridge & Degree-Pathway Scholarship",
      "zh": "大连外国语大学汉语预科与本硕衔接奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-dalian-university-of-foreign-languages"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://scs.dlufl.edu.cn/gjzs/bksq.htm",
    "summary": {
      "en": "DLUFL Chinese Language-Bridge & Degree-Pathway Scholarship hosted by Dalian University of Foreign Languages (大连外国语大学) supporting Chinese language-bridge learners. Tuition reduction supporting Chinese language bridge learners advancing to DLUFL degrees.",
      "zh": "大连外国语大学（Dalian University of Foreign Languages）相关资助项目：大连外国语大学汉语预科与本硕衔接奖学金。为完成汉语预科并升入大外中文授课本硕专业的学生提供学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese students advancing from Chinese preparatory to DLUFL degree tracks",
        "zh": "从大外汉语预科升入学历项目的非中国籍国际学生"
      },
      {
        "en": "Chinese Language Bridge -> Bachelor / Master",
        "zh": "汉语衔接课程 -> 本科 / 硕士"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-gdufs-language-bridge",
    "slug": "schol-intl2027-gdufs-language-bridge",
    "name": {
      "en": "GDUFS Belt & Road Chinese Language-Bridge Scholarship",
      "zh": "广东外语外贸大学“一带一路”汉语衔接奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-guangdong-university-of-foreign-studies"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iie.gdufs.edu.cn/",
    "summary": {
      "en": "GDUFS Belt & Road Chinese Language-Bridge Scholarship hosted by Guangdong University of Foreign Studies (广东外语外贸大学) supporting Chinese language-bridge learners. Language-to-degree bridge tuition waiver for incoming international business & Chinese majors.",
      "zh": "广东外语外贸大学（Guangdong University of Foreign Studies）相关资助项目：广东外语外贸大学“一带一路”汉语衔接奖学金。资助汉语进修衔接经贸与中文相关本硕项目的非中国籍新生。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese applicants bridging Chinese language study into GDUFS degree tracks",
        "zh": "在广外通过汉语衔接进入学历学习的非中国籍学生"
      },
      {
        "en": "Chinese Language Bridge -> Bachelor / Master",
        "zh": "汉语衔接 -> 经贸与中文学历生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-swjtu-chengdu-sister-city",
    "slug": "schol-intl2027-swjtu-chengdu-sister-city",
    "name": {
      "en": "Chengdu Government Sister-City Scholarship at SWJTU",
      "zh": "成都国际友城留学生政府奖学金（西南交通大学）"
    },
    "providerType": "city",
    "universityIds": [
      "uni-southwest-jiaotong-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://sie.swjtu.edu.cn/",
    "summary": {
      "en": "Chengdu Government Sister-City Scholarship at SWJTU hosted by Southwest Jiaotong University (西南交通大学) supporting international sister-city nominees. Chengdu municipal grant (~¥20,000/yr Bachelor, ¥25,000–35,000/yr Grad, ~¥1,000/mo Non-degree ref).",
      "zh": "西南交通大学（Southwest Jiaotong University）相关资助项目：成都国际友城留学生政府奖学金（西南交通大学）。成都市政府友城奖学金参考标准：本科约 ¥20,000/年、硕博 ¥25,000–35,000/年、非学历约 ¥1,000/月。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Chengdu official international sister or partner cities",
        "zh": "来自成都市国际友好城市或友好合作城市且持官方推荐信的非中国籍公民"
      },
      {
        "en": "Bachelor / Master / Doctorate / Non-degree Language",
        "zh": "本科 / 硕士 / 博士 / 汉语进修生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-swufe-chengdu-sister-city",
    "slug": "schol-intl2027-swufe-chengdu-sister-city",
    "name": {
      "en": "Chengdu Government Sister-City Scholarship at SWUFE",
      "zh": "成都国际友城留学生政府奖学金（西南财经大学）"
    },
    "providerType": "city",
    "universityIds": [
      "uni-southwestern-university-of-finance-and-economics"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://international.swufe.edu.cn/",
    "summary": {
      "en": "Chengdu Government Sister-City Scholarship at SWUFE hosted by Southwestern University of Finance and Economics (西南财经大学) supporting international sister-city nominees. Chengdu municipal Sister-City grant (~¥20,000/yr Undergrad, ¥25,000–35,000/yr Grad ref).",
      "zh": "西南财经大学（Southwestern University of Finance and Economics）相关资助项目：成都国际友城留学生政府奖学金（西南财经大学）。成都市友城奖学金参考标准：本科约 ¥20,000/年、硕博 ¥25,000–35,000/年（以当年批复为准）。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens endorsed by an official Chengdu sister-city authority",
        "zh": "经成都市国际友城外事部门确认推荐的非中国籍申请者"
      },
      {
        "en": "Bachelor / Master / Doctorate / Language",
        "zh": "本科 / 硕士 / 博士 / 进修生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-sdu-jinan-sister-city",
    "slug": "schol-intl2027-sdu-jinan-sister-city",
    "name": {
      "en": "Jinan Municipal Sister-City Scholarship at SDU",
      "zh": "济南市国际友城奖学金（山东大学）"
    },
    "providerType": "city",
    "universityIds": [
      "uni-shandong-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.istudy.sdu.edu.cn/",
    "summary": {
      "en": "Jinan Municipal Sister-City Scholarship at SDU hosted by Shandong University (山东大学) supporting international sister-city nominees. Full or partial tuition, dorm & insurance support for Jinan sister-city students at SDU.",
      "zh": "山东大学（Shandong University）相关资助项目：济南市国际友城奖学金（山东大学）。面向济南国际友城生源提供全额或部分学费、校内住宿及综合医疗保险资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens residing in Jinan official international sister/friendship cities",
        "zh": "来自济南市正式国际友城及友好合作城市并提交承诺书的非中国籍公民"
      },
      {
        "en": "Bachelor / Master / Doctorate / 1-Sem+ Language",
        "zh": "本科 / 硕士 / 博士 / 一学期及以上进修生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-ujn-jinan-sister-city",
    "slug": "schol-intl2027-ujn-jinan-sister-city",
    "name": {
      "en": "Jinan Municipal Sister-City Scholarship at UJN",
      "zh": "济南市国际友城奖学金（济南大学）"
    },
    "providerType": "city",
    "universityIds": [
      "uni-university-of-jinan"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://isao.ujn.edu.cn/",
    "summary": {
      "en": "Jinan Municipal Sister-City Scholarship at UJN hosted by University of Jinan (济南大学) supporting international sister-city nominees. Covers tuition, accommodation & insurance per Jinan Sister-City Scholarship rules at UJN.",
      "zh": "济南大学（University of Jinan）相关资助项目：济南市国际友城奖学金（济南大学）。按济南市友城奖学金标准涵盖学费、住宿及综合医保（具体分档以校方为准）。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Jinan sister cities meeting UJN admission standards",
        "zh": "来自济南市国际友城且符合济南大学录取条件的非中国籍申请者"
      },
      {
        "en": "Bachelor / Master / Doctorate / Chinese Language",
        "zh": "本科 / 硕士 / 博士 / 汉语进修生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-ouc-shandong-friendship-city",
    "slug": "schol-intl2027-ouc-shandong-friendship-city",
    "name": {
      "en": "Shandong Friendship-City International Scholarship at OUC",
      "zh": "山东省政府友好城市奖学金（中国海洋大学）"
    },
    "providerType": "province",
    "universityIds": [
      "uni-ocean-university-of-china"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://sie.ouc.edu.cn/",
    "summary": {
      "en": "Shandong Friendship-City International Scholarship at OUC hosted by Ocean University of China (中国海洋大学) supporting international sister-city nominees. Provincial friendship-city grant (up to ¥30,000/yr benchmark per Shandong policy).",
      "zh": "中国海洋大学（Ocean University of China）相关资助项目：山东省政府友好城市奖学金（中国海洋大学）。山东省友城来华留学专项资助（按省厅标准最高约 ¥30,000/年参考）。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese students nominated through Shandong or Qingdao friendship-city channels",
        "zh": "经山东省或青岛市国际友好省市渠道推荐的非中国籍学生"
      },
      {
        "en": "Bachelor / Master / Doctorate / Visiting",
        "zh": "本科 / 硕士 / 博士 / 交流进修生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-zjgsu-hangzhou-sister-city",
    "slug": "schol-intl2027-zjgsu-hangzhou-sister-city",
    "name": {
      "en": "Hangzhou & Zhejiang Friendship-City Scholarship at ZJGSU",
      "zh": "杭州及浙江省国际友城留学生奖学金（浙江工商大学）"
    },
    "providerType": "city",
    "universityIds": [
      "uni-zhejiang-gongshang-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://sie.zjgsu.edu.cn/",
    "summary": {
      "en": "Hangzhou & Zhejiang Friendship-City Scholarship at ZJGSU hosted by Zhejiang Gongshang University (浙江工商大学) supporting international sister-city nominees. Municipal/provincial friendship-city tuition waiver or living allowance per annual quota.",
      "zh": "浙江工商大学（Zhejiang Gongshang University）相关资助项目：杭州及浙江省国际友城留学生奖学金（浙江工商大学）。结合杭州与浙江省友城交流机制提供学费减免或年度资助（以当季名额为准）。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese applicants from Hangzhou or Zhejiang international friendship cities",
        "zh": "来自杭州或浙江省国际友好城市合作院校或官方渠道的非中国籍学生"
      },
      {
        "en": "Bachelor / Master / Chinese Language",
        "zh": "本科 / 硕士 / 汉语进修生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-nbu-ningbo-sister-city",
    "slug": "schol-intl2027-nbu-ningbo-sister-city",
    "name": {
      "en": "Ningbo Municipal Sister-City International Scholarship at NBU",
      "zh": "宁波市国际友城来华留学奖学金（宁波大学）"
    },
    "providerType": "city",
    "universityIds": [
      "uni-ningbo-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://icnbu.nbu.edu.cn/",
    "summary": {
      "en": "Ningbo Municipal Sister-City International Scholarship at NBU hosted by Ningbo University (宁波大学) supporting international sister-city nominees. Ningbo municipal sister-city tuition grant or stipend tier per host university review.",
      "zh": "宁波大学（Ningbo University）相关资助项目：宁波市国际友城来华留学奖学金（宁波大学）。面向宁波国际友城来华留学生提供学费资助或分档生活补助（以学校批复为准）。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Ningbo official sister or partner port cities",
        "zh": "来自宁波市国际友城或友好合作港城的非中国籍申请者"
      },
      {
        "en": "Bachelor / Master / Doctorate / Language",
        "zh": "本科 / 硕士 / 博士 / 语言进修生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-intl2027-xisu-xian-sister-city",
    "slug": "schol-intl2027-xisu-xian-sister-city",
    "name": {
      "en": "Xi’an International Sister-City Scholarship at XISU",
      "zh": "西安市国际友城留学生奖学金（西安外国语大学）"
    },
    "providerType": "city",
    "universityIds": [
      "uni-xian-international-studies-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://six.xisu.edu.cn/lxxwywz/",
    "summary": {
      "en": "Xi’an International Sister-City Scholarship at XISU hosted by Xi’an International Studies University (西安外国语大学) supporting international sister-city nominees. Xi’an municipal friendship-city tuition grant or stipend support for partner-city scholars.",
      "zh": "西安外国语大学（Xi’an International Studies University）相关资助项目：西安市国际友城留学生奖学金（西安外国语大学）。面向西安国际友城来华学生提供学费减免或市级资助（具体额度以当年通知为准）。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Xi’an official international sister cities",
        "zh": "来自西安市正式国际友城并获推荐的非中国籍学生"
      },
      {
        "en": "Bachelor / Master / Chinese Language",
        "zh": "本科 / 硕士 / 汉语进修生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  }
]

export const SHARD_ADDITIONS: Scholarship[] = SCHOLARSHIP_SHARD_16_INTL
