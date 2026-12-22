import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  "schol-prov2027-university-of-science-and-technology-beijing": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Categories A/B/C: tuition waiver, dorm/housing subsidy & insurance (tier per USTB BGS award)",
      "zh": "北京科技大学北京市外国留学生奖学金（分 A/B/C 三类，涵盖学费减免、住宿及医保等，具体档次以学校录取通知为准）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": "2027-06-15",
    "cycleWindowHint": {
      "en": "2027 freshman window: Nov 1, 2026 – Jun 15, 2027 (continuing students apply Apr 2027)",
      "zh": "2027 年新生网申窗口：2026 年 11 月 1 日至 2027 年 6 月 15 日（在校生 2027 年 4 月申请）"
    },
    "degreeScope": {
      "en": "Pre-university (<24) / Bachelor (<25) / Master (<35) / Doctorate (<40)",
      "zh": "预科（<24 岁）/ 本科（<25 岁）/ 硕士（<35 岁）/ 博士（<40 岁）全日制学历生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://iscen.ustb.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 quota and cash stipend (if any per Category A) confirmed upon admission letter.",
      "zh": "2027 年具体名额分配及各档（尤其 A 类）生活费标准以学校录取通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-china-agricultural-university": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Categories A/B/C: full or partial tuition waiver; higher tiers include dorm, insurance or stipend per BGS policy",
      "zh": "中国农业大学北京市外国留学生奖学金（按北京市政策设 A/B/C 类，涵盖全额或部分学费减免等）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical BGS window: Nov – May (2027 exact BGS cutoff TBC; CSC High-Level Feb 28, 2027)",
      "zh": "北京市政府奖学金常规窗口：11 月至次年 5 月（2027 精确截止日待官宣；CSC 高水平项目 2027-02-28）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://admissions.cau.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Confirm 2027 BGS-specific cutoff date, quota, and tier coverage on admissions.cau.edu.cn.",
      "zh": "2027 年北奖精确截止日、名额及分档资助细则以中国农业大学留学生招生网当年通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-beijing-university-of-posts-and-telecommunications": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "1-year or half-year tuition waiver across BGS merit tiers (UG/Master/PhD)",
      "zh": "北京邮电大学北京市外国留学生奖学金（按评审等第给予一学年或半学年学费减免，具体以当年简章为准）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Beijing municipal cycle typically runs Spring (Mar – May); 2027 exact BGS cutoff TBC",
      "zh": "北京市政府奖学金通常于每年春季受理（2027 年精确截止日待官网官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://ois.bupt.edu.cn/",
    "missingFieldsNote": {
      "en": "ois.bupt.edu.cn returned HTTP 412 under automated check; confirm 2027 cutoff & quota directly in browser.",
      "zh": "ois.bupt.edu.cn 对自动请求返回 WAF 412，请在浏览器直接访问核实 2027 年截止日与名额。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-communication-university-of-china": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial annual tuition waiver plus comprehensive medical insurance (per CUC BGS guidelines)",
      "zh": "中国传媒大学北京市外国留学生奖学金（通常涵盖学年学费减免及综合医疗保险，具体以当年细则为准）"
    },
    "accommodation": "none",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Beijing municipal cycle typically runs Spring (Mar – May); 2027 exact BGS cutoff TBC",
      "zh": "北京市政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://icuc.cuc.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 BGS application deadline, quota, and degree-tier breakdown on icuc.cuc.edu.cn.",
      "zh": "2027 年北奖截止日期、名额及各学历档次细则请以中国传媒大学官网当年通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-central-university-of-finance-and-economics": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition waiver for incoming & enrolled international students (per CUFE SICE)",
      "zh": "中央财经大学北京市外国留学生奖学金（面向新生与在校生提供全额或部分学费减免，以国交学院当年通知为准）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Beijing municipal cycle typically runs Spring (Mar – May); 2027 exact BGS cutoff TBC",
      "zh": "北京市政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://sice.cufe.edu.cn/admissions/",
    "missingFieldsNote": {
      "en": "sice.cufe.edu.cn returned HTTP 403 under automated check; confirm 2027 cutoff & quota directly in browser.",
      "zh": "sice.cufe.edu.cn 对自动请求返回 WAF 403，请在浏览器访问中央财经大学国际文化交流学院核实 2027 通知。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-minzu-university-of-china": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full award: 1-year tuition waiver; Half award: 2nd-semester tuition waiver (tuition deduction only, no cash stipend)",
      "zh": "中央民族大学北京市外国留学生奖学金（全奖减免一学年学费，半奖减免第二学期学费，不发现金）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Campus annual review typically closes mid-Jan (around Jan 12); 2027 exact cutoff TBC",
      "zh": "校内年度评审通常于每年 1 月中旬（约 1 月 12 日）截止（2027 年精确截止日待官网官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://cie.muc.edu.cn/",
    "missingFieldsNote": {
      "en": "Primarily targets enrolled degree students and outstanding visiting scholars; confirm 2027 incoming eligibility & cutoff.",
      "zh": "主要面向在校学历生及表现突出的进修生，2027 年新生申报资格与精确截止日请以 cie.muc.edu.cn 通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-china-university-of-petroleum-beijing": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First/Second Class tuition waiver (plus dorm/insurance per tier) for new degree students",
      "zh": "中国石油大学（北京）北京市外国留学生奖学金（面向学历新生分等第给予全额或部分学费减免）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical annual cycle: UG May 15 · Master/PhD May 30 (exact 2027 BGS date TBC; self-funded UG Jun 15)",
      "zh": "常规年度节点：本科约 5 月 15 日 · 硕博约 5 月 30 日（2027 北奖精确日期以官网最新公告为准）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://www.cup.edu.cn/overseas/",
    "missingFieldsNote": {
      "en": "Online portal cie-registration.cup.edu.cn had TLS handshake error from probe host; use cup.edu.cn/overseas/ for 2027 updates.",
      "zh": "网申系统 cie-registration.cup.edu.cn 在探测环境下 TLS 握手失败，请经 cup.edu.cn/overseas/ 核实 2027 通知。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-china-university-of-geosciences-beijing": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition waiver primarily awarded to admitted self-funded international students after registration",
      "zh": "中国地质大学（北京）北京市外国留学生奖学金（主要面向录取报到后的自费国际学生给予全额或部分学费减免）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Beijing municipal cycle typically runs Spring (Mar – May) / post-registration review (2027 cutoff TBC)",
      "zh": "北京市政府奖学金通常于春季或报到注册后组织评审（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://bm.cugb.edu.cn/gjhzyjl-en/study-in-cugb/admission/",
    "missingFieldsNote": {
      "en": "Confirm 2027 BGS quota, eligibility for incoming vs enrolled students, and exact deadline on cugb.edu.cn.",
      "zh": "2027 年北奖名额、新生/在校生申报范围及精确截止日请以中国地质大学（北京）国际合作处官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-university-of-chinese-academy-of-sciences": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual tuition waiver per BGS category for graduate entrants (recipients exempt from ¥600 UCAS application fee)",
      "zh": "中国科学院大学北京市外国留学生奖学金（面向国际硕博生，获奖者免收 600 元报名费，具体分档以当年通知为准）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Beijing municipal cycle typically runs Spring (Mar – May); 2027 exact BGS cutoff TBC",
      "zh": "北京市政府奖学金通常于每年春季受理（2027 年精确截止日待国科大官宣）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (full-time graduate international tracks)",
      "zh": "全日制国际研究生（硕士 / 博士）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://english.ucas.ac.cn/index.php/admission/international-students",
    "missingFieldsNote": {
      "en": "Confirm 2027 BGS quota, exact cutoff date, and tier-by-tier dorm/stipend coverage on english.ucas.ac.cn.",
      "zh": "2027 年名额、精确截止日期及各档住宿与生活费细则以国科大国际学生网当年通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-shanghaitech-university": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Shanghai SGS tiers: Class A (tuition, dorm/subsidy, insurance & ¥2,500–¥3,500/mo); Class B (tuition & insurance)",
      "zh": "上海科技大学上海市外国留学生政府奖学金（市级标准：A 类免学费/住宿/医保并含 2,500–3,500 元/月生活费；B 类免学费与医保）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Shanghai municipal cycle typically runs Spring (Feb – May); 2027 exact cutoff TBC",
      "zh": "上海市政府奖学金通常于每年春季受理（2027 年精确截止日待高校与留学上海网官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://www.shanghaitech.edu.cn/en/global/main.htm",
    "missingFieldsNote": {
      "en": "SGS page not directly indexed on shanghaitech.edu.cn; verify 2027 ShanghaiTech SGS quota on study-shanghai.cn and admissions portal.",
      "zh": "shanghaitech.edu.cn 未直接检索到独立 SGS 专页，请通过留学上海网及上科大招生办核实 2027 年名额与截止日。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-shanghai-conservatory-of-music": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Shanghai SGS tiers: Class A (tuition, dorm/subsidy, insurance & ¥2,500–¥3,500/mo); Class B (tuition & insurance)",
      "zh": "上海音乐学院上海市外国留学生政府奖学金（市级标准：A 类含学费/住宿/医保及 2,500–3,500 元/月；B 类含学费与医保）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "2026 award list published Jul 2026; annual cycle typically runs Spring (2027 exact cutoff TBC)",
      "zh": "2026 年公示名单已于 2026 年 7 月发布，通常每年春季申报评审（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://www.shcmusic.edu.cn/1659/",
    "missingFieldsNote": {
      "en": "Confirm 2027 SGS intake deadline, quota, and music-major audition timeline on shcmusic.edu.cn.",
      "zh": "2027 年 SGS 截止日期、名额及专业考核日程请以上海音乐学院国际教育学院当年公告为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-shanghai-university-of-sport": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Class A: tuition, dorm (or ¥700/¥1,000 mo subsidy), insurance & ¥2,500 (UG) / ¥3,000 (Master) / ¥3,500 (PhD)/mo; Class B: tuition & insurance",
      "zh": "上海体育大学上海市外国留学生政府奖学金（A 类免学费/宿舍或 700–1,000 元/月住宿补贴/医保，生活费本 2,500/硕 3,000/博 3,500 元/月；B 类免学费与医保）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": "2027-04-30",
    "cycleWindowHint": {
      "en": "2027 intake window: Dec 1, 2026 – Apr 30, 2027 (Sept 2027 entry; agency code 10277)",
      "zh": "2027 年秋季入学网申窗口：2026 年 12 月 1 日至 2027 年 4 月 30 日（招生机构代码 10277）"
    },
    "degreeScope": {
      "en": "Pre-university (<23) / Bachelor (<25) / Master (<35) / Doctorate (<40) — Chinese-taught tracks",
      "zh": "本科预科（<23 岁）/ 本科（<25 岁）/ 硕士（<35 岁）/ 博士（<40 岁）中文授课项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://wsc.sus.edu.cn/",
    "missingFieldsNote": {
      "en": "Dual application required on admission.sus.edu.cn (¥500 / $80 fee) and study.edu.sh.gov.cn/apply/ (code 10277).",
      "zh": "须同时在上海体育大学系统（报名费 500 元/80 美元）与留学上海网站（代码 10277）完成申报。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-china-university-of-mining-and-technology": {
    "tuition": "full",
    "stipendCnyPerMonth": 1500,
    "stipendRangeNote": {
      "en": "Provincial Jasmine tiers: Full (tuition, dorm/¥10k subsidy, insurance & ¥1,500/mo); Partial (¥20k diploma / ¥30k degree/yr)",
      "zh": "中国矿业大学茉莉花留学江苏政府奖学金（省级标准：全奖含学费/住宿/医保及 1,500 元/月；部分奖专科 2 万、本硕博 3 万元/学年）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jiangsu provincial cycle typically runs Spring (Mar – May); 2027 exact cutoff TBC",
      "zh": "江苏省政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://sac.cumt.edu.cn/index.htm",
    "missingFieldsNote": {
      "en": "CUMT public portal emphasizes CSC & CUMT School Scholarships; confirm active 2027 Jasmine quota via admission@cumt.edu.cn.",
      "zh": "矿大公开页面以 CSC 与校级奖学金为主，请致信 admission@cumt.edu.cn 核实 2027 年茉莉花奖学金实际名额与截止日。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-china-pharmaceutical-university": {
    "tuition": "full",
    "stipendCnyPerMonth": 1500,
    "stipendRangeNote": {
      "en": "Provincial Jasmine tiers: Full (tuition, dorm/¥10k subsidy, insurance & ¥1,500/mo); Partial (¥20k diploma / ¥30k degree/yr)",
      "zh": "中国药科大学茉莉花留学江苏政府奖学金（省级标准：全奖含学费/住宿/医保及 1,500 元/月；部分奖专科 2 万、本硕博 3 万元/学年）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jiangsu provincial cycle typically runs Spring (Mar – May); 2027 exact cutoff TBC",
      "zh": "江苏省政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://international.cpu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Jasmine Jiangsu quota, exact cutoff date, and studyinjiangsu.org submission window on international.cpu.edu.cn.",
      "zh": "2027 年茉莉花奖学金名额、截止日及留学江苏网（studyinjiangsu.org）申报窗口以药大国际教育学院当年公告为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-jiangsu-university": {
    "tuition": "full",
    "stipendCnyPerMonth": 1500,
    "stipendRangeNote": {
      "en": "Provincial Jasmine tiers: Full (tuition, dorm/¥10k subsidy, insurance & ¥1,500/mo); Partial (¥20k diploma / ¥30k degree/yr); also outstanding-student annual awards",
      "zh": "江苏大学茉莉花留学江苏政府奖学金（省级标准：全奖含学费/住宿/医保及 1,500 元/月；部分奖专科 2 万、本硕博 3 万元/学年；另设在校优秀学生奖）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jiangsu provincial cycle typically runs Spring (Mar – May); 2027 exact cutoff TBC",
      "zh": "江苏省政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://oec.ujs.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Jasmine Jiangsu incoming vs enrolled-student tracks and exact cutoff date on oec.ujs.edu.cn.",
      "zh": "2027 年新生与在校优秀学生奖具体赛道、名额及截止日期请以江苏大学海外教育学院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-yangzhou-university": {
    "tuition": "full",
    "stipendCnyPerMonth": 1500,
    "stipendRangeNote": {
      "en": "Provincial Jasmine tiers: Full (tuition, dorm/¥10k subsidy, insurance & ¥1,500/mo); Partial (¥20k diploma / ¥30k degree/yr)",
      "zh": "扬州大学茉莉花留学江苏政府奖学金（省级标准：全奖含学费/住宿/医保及 1,500 元/月；部分奖专科 2 万、本硕博 3 万元/学年）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jiangsu provincial cycle typically runs Spring (Mar – May); 2027 exact cutoff TBC (YZU grad school awards often Apr 30)",
      "zh": "江苏省政府奖学金通常于每年春季受理（2027 年精确截止日待官宣；扬大硕博奖学金常规约 4 月 30 日截止）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://coe.yzu.edu.cn/",
    "missingFieldsNote": {
      "en": "coe.yzu.edu.cn returned HTTP 412 under automated check; confirm active 2027 Jasmine quota directly in browser.",
      "zh": "coe.yzu.edu.cn 对自动请求返回 WAF 412，请在浏览器访问确认 2027 年茉莉花奖学金具体名额与截止日。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-nanjing-tech-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual grant: ¥10,000/yr (UG) or ¥20,000/yr (Master/PhD), typically 1 academic year (renewable via review)",
      "zh": "南京工业大学南京市政府外国留学生奖学金（本科 10,000 元/学年，硕士与博士研究生 20,000 元/学年，不与 CSC 兼得）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Nanjing municipal cycle typically runs Spring (Apr – Jun); 2027 exact cutoff TBC",
      "zh": "南京市政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://coe.njtech.edu.cn/info/1027/2719.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 quota, exact cutoff date, and online vs form submission procedure on coe.njtech.edu.cn.",
      "zh": "2027 年名额、精确截止日期及当年申报表递交方式请以南京工业大学海外教育学院通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-ningbo-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class A (Master/PhD): ¥30,000/yr; Class B (UG): ¥20,000/yr; Class C (non-degree ≥1 yr): ¥6,000/yr",
      "zh": "宁波大学宁波市政府来华留学生奖学金（A 类硕博 30,000 元/年，B 类本科 20,000 元/年，C 类语言/非学历 6,000 元/年）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical annual window: Apr 1 – Jul 30 (2027 exact cutoff TBC)",
      "zh": "常规年度申请窗口：4 月 1 日至 7 月 30 日（2027 年精确截止日待官网官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://icnbu.nbu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Ningbo Municipal Scholarship quota, exact deadline, and tuition-vs-stipend disbursement on icnbu.nbu.edu.cn.",
      "zh": "2027 年名额分配、精确截止日期及具体抵扣/发放方式请以宁波大学国际交流学院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-wenzhou-medical-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class A (Master/PhD): ¥30,000/yr; Class B (UG): ¥20,000/yr; Class C (long-term scholars ≥1 sem): ¥6,000/yr",
      "zh": "温州医科大学浙江省政府来华留学生奖学金（A 类硕博 30,000 元/年，B 类本科 20,000 元/年，C 类长期进修生 6,000 元/年）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Zhejiang provincial cycle typically runs Spring (Feb – Apr) / annual review (2027 exact cutoff TBC)",
      "zh": "浙江省政府奖学金通常于每年春季受理或开展年度评审（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://sis.wmu.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Confirm 2027 quota, exact cutoff date, and degree-tier breakdown via sis.wmu.edu.cn or pgsiswmu@163.com.",
      "zh": "2027 年名额分配、精确截止日及各档细则请通过 sis.wmu.edu.cn 或邮件 pgsiswmu@163.com 核实。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-zhejiang-normal-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class A (Master/PhD): ¥30,000/yr; Class B (UG): ¥20,000/yr; Class C (long-term scholars ≥1 sem): ¥6,000/yr",
      "zh": "浙江师范大学浙江省政府来华留学生奖学金（A 类硕博 30,000 元/年，B 类本科 20,000 元/年，C 类长期进修生 6,000 元/年）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical annual window: Feb 1 – Jun 30 (2027 exact cutoff TBC)",
      "zh": "常规年度申请窗口：2 月 1 日至 6 月 30 日（2027 年精确截止日待官网官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://iso.zjnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 quota, exact cutoff date, and renewal GPA rules on iso.zjnu.edu.cn.",
      "zh": "2027 年名额、精确截止日期及年度复审成绩要求请以浙江师范大学留学生网当年通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-wenzhou-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class A (Master/PhD): ¥30,000/yr; Class B (UG): ¥20,000/yr (subject to annual review & quota)",
      "zh": "温州大学浙江省政府来华留学生奖学金（A 类硕博 30,000 元/学年，B 类本科 20,000 元/学年，以当年名额与评审结果为准）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Enrolled-student evaluation typically runs Oct – Nov (2026 review cycle active; 2027 cutoff TBC)",
      "zh": "在校生评审通常于每年 10–11 月开展（2026 年周期已运行，2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://cie.wzu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 incoming vs continuing student eligibility and quota via cie@wzu.edu.cn / admission@wzu.edu.cn.",
      "zh": "2027 年新生/在校生申报资格与具体名额请致信 cie@wzu.edu.cn 或 admission@wzu.edu.cn 核实。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-hkust-guangzhou": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual merit grant: ¥10,000 (UG), ¥20,000 (Master), or ¥30,000 (PhD)",
      "zh": "香港科技大学（广州）广东省政府来粤留学生奖学金（按层次给予一次性年度奖励：本科 10,000 元、硕士 20,000 元、博士 30,000 元）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "2026 proposed recommendation list published Sep 4, 2026 (2027 exact cutoff TBC)",
      "zh": "2026 年拟推荐名单已于 2026 年 9 月 4 日公示（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://mfa-ca.hkust-gz.edu.cn/admissions/",
    "missingFieldsNote": {
      "en": "Confirm 2027 intake nomination schedule and eligibility via study@hkust-gz.edu.cn.",
      "zh": "2027 年申报时间与评定细则请通过官方邮箱 study@hkust-gz.edu.cn 核实。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-dongguan-university-of-technology": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual merit grant: ¥10,000 (UG) or ¥20,000 (Master); provincial framework includes ¥30,000 (PhD)",
      "zh": "东莞理工学院广东省政府来粤留学生奖学金（本科 10,000 元/人，硕士 20,000 元/人；省级框架博士 30,000 元/人）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical annual deadline: Jun 10 (2027 exact cutoff TBC)",
      "zh": "历年常规截止日期：每年 6 月 10 日前（2027 年精确截止日待官网官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://gjxy.dgut.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 quota, exact cutoff date, and email/portal submission rules via gjxy@dgut.edu.cn.",
      "zh": "2027 年名额分配、精确截止日及材料提交方式请以东莞理工学院国际学院官网及 gjxy@dgut.edu.cn 通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-shenyang-normal-university": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Provincial standard (primarily Doctoral full track): tuition, dorm, insurance & ¥3,000–¥3,500/mo stipend",
      "zh": "沈阳师范大学辽宁省政府来华留学生奖学金（省级标准主要面向博士新生全奖：免学费/住宿/医保，生活费约 3,000–3,500 元/月）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Liaoning provincial cycle typically runs Spring (Jan – Apr); 2027 exact cutoff TBC",
      "zh": "辽宁省政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Doctorate (full provincial track; UG/Master normally covered via CSC or school awards — confirm with SYNU)",
      "zh": "主要为博士研究生全额资助（本科/硕士通常走 CSC 或校奖通道，以沈师当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://cie.synu.edu.cn/zsjz/list.htm",
    "missingFieldsNote": {
      "en": "SYNU public notices focus on CSC/ICLT; confirm active 2027 Liaoning provincial PhD quota via zsgjy@synu.edu.cn.",
      "zh": "沈师公开简章以 CSC 与国际中文教师奖学金为主，请通过 zsgjy@synu.edu.cn 核实 2027 年辽宁省奖实际名额。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-yantai-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual ¥30,000 comprehensive provincial subsidy (covering registration, tuition, dorm & insurance) or tuition waiver",
      "zh": "烟台大学山东省政府来华留学生奖学金（省级常规全额标准约 30,000 元/学年，统筹用于学费、住宿与医保等）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Shandong provincial cycle typically runs Spring (Mar – May); 2027 exact cutoff TBC",
      "zh": "山东省政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://web.ytu.edu.cn/egjjlxy/Admissions.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 quota, exact cutoff date, and degree-tier breakdown on web.ytu.edu.cn/egjjlxy/Admissions.htm.",
      "zh": "2027 年名额、精确截止日期及各学历档次细则以烟台大学国际教育交流学院当年简章为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-huaqiao-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual grant: ¥30,000 (UG), ¥40,000 (Master, confirmed on HQU 2026–2027 notice), or ¥50,000 (PhD)",
      "zh": "华侨大学福建省政府来华留学生奖学金（本科 30,000 元/学年，硕士 40,000 元/学年，博士 50,000 元/学年；2026–2027 研究生遴选已运行）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "2026–2027 graduate selection completed; general 2027 HQU admissions open through May 31, 2027 (Fujian prov. cutoff TBC)",
      "zh": "2026–2027 学年研究生遴选已公示；华大 2027 年常规招生截至 2027-05-31（省奖 2027 精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://zsc.hqu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027–2028 Fujian provincial quota & exact graduate/undergraduate cutoff on zsc.hqu.edu.cn and grs.hqu.edu.cn.",
      "zh": "2027–2028 学年福建省奖名额及精确截止日请关注华侨大学招生信息网（zsc.hqu.edu.cn）与研究生院（grs.hqu.edu.cn）。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-nanchang-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class A (Master/PhD): ¥25,000/yr; Class B (UG): ¥20,000/yr; Class C (non-degree ≥6 mo): ¥6,000/yr",
      "zh": "南昌大学江西省政府外国留学生奖学金（A 类硕博 25,000 元/年，B 类本科 20,000 元/年，C 类进修生 6,000 元/年）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jiangxi provincial cycle typically runs Spring (Mar – May); 2027 exact cutoff TBC",
      "zh": "江西省政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://iec.ncu.edu.cn/",
    "missingFieldsNote": {
      "en": "lxnd.ncu.edu.cn had TLS handshake error from probe host; use iec.ncu.edu.cn (HTTP 200) or study@ncu.edu.cn for 2027 updates.",
      "zh": "lxnd.ncu.edu.cn 在探测环境下 TLS 握手失败，请通过 iec.ncu.edu.cn 或 study@ncu.edu.cn 核实 2027 年截止日与名额。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-jiangxi-normal-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class A (Master/PhD): ¥25,000/yr; Class B (UG): ¥20,000/yr; Class C (non-degree ≥6 mo): ¥6,000/yr",
      "zh": "江西师范大学江西省政府外国留学生奖学金（A 类硕博 25,000 元/年，B 类本科 20,000 元/年，C 类进修生 6,000 元/年）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jiangxi provincial cycle typically runs Spring (Mar – May); 2027 exact cutoff TBC (2027 general guide live)",
      "zh": "江西省政府奖学金通常于每年春季受理（2027 年常规招生简章已发布，省奖精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://laihua.jxnu.edu.cn/2025/1126/c5944a286482/page.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 Jiangxi provincial scholarship quota and exact cutoff date on laihua.jxnu.edu.cn.",
      "zh": "2027 年江西省政府奖学金名额及精确截止日期请以江西师范大学来华留学网当年通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-hebei-normal-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual grant: ¥5,000/yr (UG), ¥15,000/yr (Master), or ¥20,000/yr (PhD)",
      "zh": "河北师范大学河北省政府来华留学生奖学金（本科 5,000 元/年，硕士 15,000 元/年，博士 20,000 元/年）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical annual cycle: freshmen by Jun 30 · continuing renewal Oct 1 – Oct 30 (2027 exact cutoff TBC)",
      "zh": "常规年度节点：新生通常 6 月 30 日前 · 在校生复审 10 月 1 日至 30 日（2027 年精确截止日待官网官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://cice.hebtu.edu.cn/a/lxsd/zsxx/xlxw/index.html",
    "missingFieldsNote": {
      "en": "Confirm 2027 quota and exact cutoff date on cice.hebtu.edu.cn or via scholarship@mail.hebtu.edu.cn.",
      "zh": "2027 年名额与精确截止日请通过 cice.hebtu.edu.cn 或 scholarship@mail.hebtu.edu.cn 核实。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-inner-mongolia-normal-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Comprehensive autonomous-region package (tuition, dorm, insurance & living stipend per tier; exact 2027 RMB amount TBC)",
      "zh": "内蒙古师范大学自治区政府来华留学生奖学金（国际生项目通常按综合包干资助学费、住宿、医保及生活费；2027 年具体金额待官宣）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Inner Mongolia cycle typically runs Spring (Mar – May); 2027 exact cutoff TBC",
      "zh": "内蒙古自治区政府奖学金通常于每年春季受理（2027 年精确截止日待官网官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://gjjl.imnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact international-student RMB stipend not publicly listed on gjjl.imnu.edu.cn (note: ¥10k–¥30k figures online refer to domestic graduate awards). Contact iec@imnu.edu.cn.",
      "zh": "gjjl.imnu.edu.cn 未公开国际生具体资助金额（网传 1–3 万元多为国内研究生标准），请致信 iec@imnu.edu.cn 核实。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-qinghai-university": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Provincial regulation annual standard: ¥15,000 (UG), ¥18,000 (Master), ¥20,000 (PhD), or ¥36,800 (UG exchange default)",
      "zh": "青海大学青海省政府来华留学生奖学金（依省级试行办法：本科 15,000 元/年，硕士 18,000 元/年，博士 20,000 元/年，互换本科默认 36,800 元/年）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Qinghai provincial cycle typically runs Spring (Mar – May); 2027 exact cutoff TBC",
      "zh": "青海省政府奖学金通常于每年春季受理（2027 年精确截止日待高校官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://wsb1.qhu.edu.cn/lxqd/zsjz.htm",
    "missingFieldsNote": {
      "en": "Earlier monthly ¥2,500 full-stipend estimate revised down to match published Qinghai provincial annual regulation; confirm active 2027 QHU track & deadline.",
      "zh": "已按《青海省外国留学生政府奖学金管理办法（试行）》修正为年度定额标准（非月发 2,500 元）；2027 年具体名额与截止日待青海大学官网官宣。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-prov2027-tibet-university": {
    "tuition": "unknown",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Standalone regional foreign-student stipend tiers not publicly published; CSC-routed tracks follow national standards (¥2,500–¥3,500/mo)",
      "zh": "西藏大学西藏自治区政府来华留学生奖学金（地方专项国际生资助标准未见公开文件；通过 CSC 渠道录取者按国家标准发放）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "2027 exact application window TBC (confirm directly with Tibet University)",
      "zh": "2027 年具体申报窗口待官方公布（请直接联系西藏大学国际交流部门确认）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (full-time international degree tracks)",
      "zh": "全日制国际学历生（本科 / 硕士 / 博士，具体层次以当年简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting host university & government rules",
      "zh": "身心健康且符合高校及省市政府奖学金申报条件的非中国籍公民"
    },
    "officialSourceUrl": "https://www.utibet.edu.cn/",
    "missingFieldsNote": {
      "en": "Earlier gjc.utibet.edu.cn deep link failed TLS/HTTP check; standalone Tibet AR foreign-student stipend unconfirmed — confirm 2027 quota & funding via www.utibet.edu.cn.",
      "zh": "原 gjc.utibet.edu.cn 链接探测异常，且自治区级独立来华留学生资助标准暂未公开；请通过 www.utibet.edu.cn 核实 2027 年名额与资助标准。"
    },
    "verifiedAt": "2026-12-22"
  }
}

export const SCHOLARSHIP_SHARD_11_PROVINCIAL: Scholarship[] = [
  {
    "id": "schol-prov2027-university-of-science-and-technology-beijing",
    "slug": "schol-prov2027-university-of-science-and-technology-beijing",
    "name": {
      "en": "USTB Beijing Government Scholarship",
      "zh": "北京科技大学北京市外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-university-of-science-and-technology-beijing"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "partial",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": "2027-06-15",
    "applicationUrl": "https://onlineapply.ustb.edu.cn/",
    "summary": {
      "en": "USTB Beijing Government Scholarship hosted by University of Science and Technology Beijing (北京科技大学). Categories A/B/C: tuition waiver, dorm/housing subsidy & insurance (tier per USTB BGS award).",
      "zh": "北京科技大学（University of Science and Technology Beijing）承办的北京科技大学北京市外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Beijing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-china-agricultural-university",
    "slug": "schol-prov2027-china-agricultural-university",
    "name": {
      "en": "CAU Beijing Government Scholarship",
      "zh": "中国农业大学北京市外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-china-agricultural-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://apply.cau.edu.cn/",
    "summary": {
      "en": "CAU Beijing Government Scholarship hosted by China Agricultural University (中国农业大学). Categories A/B/C: full or partial tuition waiver; higher tiers include dorm, insurance or stipend per BGS policy.",
      "zh": "中国农业大学（China Agricultural University）承办的中国农业大学北京市外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Beijing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-beijing-university-of-posts-and-telecommunications",
    "slug": "schol-prov2027-beijing-university-of-posts-and-telecommunications",
    "name": {
      "en": "BUPT Beijing Government Scholarship",
      "zh": "北京邮电大学北京市外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-beijing-university-of-posts-and-telecommunications"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://ois.bupt.edu.cn/",
    "summary": {
      "en": "BUPT Beijing Government Scholarship hosted by Beijing University of Posts and Telecommunications (北京邮电大学). 1-year or half-year tuition waiver across BGS merit tiers (UG/Master/PhD).",
      "zh": "北京邮电大学（Beijing University of Posts and Telecommunications）承办的北京邮电大学北京市外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Beijing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-communication-university-of-china",
    "slug": "schol-prov2027-communication-university-of-china",
    "name": {
      "en": "CUC Beijing Government Scholarship",
      "zh": "中国传媒大学北京市外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-communication-university-of-china"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "none",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://icuc.cuc.edu.cn/",
    "summary": {
      "en": "CUC Beijing Government Scholarship hosted by Communication University of China (中国传媒大学). Full or partial annual tuition waiver plus comprehensive medical insurance (per CUC BGS guidelines).",
      "zh": "中国传媒大学（Communication University of China）承办的中国传媒大学北京市外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Beijing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-central-university-of-finance-and-economics",
    "slug": "schol-prov2027-central-university-of-finance-and-economics",
    "name": {
      "en": "CUFE Beijing Government Scholarship",
      "zh": "中央财经大学北京市外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-central-university-of-finance-and-economics"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://sice.cufe.edu.cn/admissions/",
    "summary": {
      "en": "CUFE Beijing Government Scholarship hosted by Central University of Finance and Economics (中央财经大学). Full or partial tuition waiver for incoming & enrolled international students (per CUFE SICE).",
      "zh": "中央财经大学（Central University of Finance and Economics）承办的中央财经大学北京市外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Beijing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-minzu-university-of-china",
    "slug": "schol-prov2027-minzu-university-of-china",
    "name": {
      "en": "MUC Beijing Government Scholarship",
      "zh": "中央民族大学北京市外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-minzu-university-of-china"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://cie.muc.edu.cn/",
    "summary": {
      "en": "MUC Beijing Government Scholarship hosted by Minzu University of China (中央民族大学). Full award: 1-year tuition waiver; Half award: 2nd-semester tuition waiver (tuition deduction only, no cash stipend).",
      "zh": "中央民族大学（Minzu University of China）承办的中央民族大学北京市外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Beijing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-china-university-of-petroleum-beijing",
    "slug": "schol-prov2027-china-university-of-petroleum-beijing",
    "name": {
      "en": "CUPB Beijing Government Scholarship",
      "zh": "中国石油大学（北京）北京市外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-china-university-of-petroleum-beijing"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.cup.edu.cn/overseas/",
    "summary": {
      "en": "CUPB Beijing Government Scholarship hosted by China University of Petroleum (Beijing) (中国石油大学（北京）). First/Second Class tuition waiver (plus dorm/insurance per tier) for new degree students.",
      "zh": "中国石油大学（北京）（China University of Petroleum (Beijing)）承办的中国石油大学（北京）北京市外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Beijing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-china-university-of-geosciences-beijing",
    "slug": "schol-prov2027-china-university-of-geosciences-beijing",
    "name": {
      "en": "CUGB Beijing Government Scholarship",
      "zh": "中国地质大学（北京）北京市外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-china-university-of-geosciences-beijing"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://bm.cugb.edu.cn/gjhzyjl-en/study-in-cugb/admission/",
    "summary": {
      "en": "CUGB Beijing Government Scholarship hosted by China University of Geosciences (Beijing) (中国地质大学（北京）). Full or partial tuition waiver primarily awarded to admitted self-funded international students after registration.",
      "zh": "中国地质大学（北京）（China University of Geosciences (Beijing)）承办的中国地质大学（北京）北京市外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Beijing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-university-of-chinese-academy-of-sciences",
    "slug": "schol-prov2027-university-of-chinese-academy-of-sciences",
    "name": {
      "en": "UCAS Beijing Government Scholarship",
      "zh": "中国科学院大学北京市外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-university-of-chinese-academy-of-sciences"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://english.ucas.ac.cn/index.php/admission/international-students",
    "summary": {
      "en": "UCAS Beijing Government Scholarship hosted by University of Chinese Academy of Sciences (中国科学院大学). Annual tuition waiver per BGS category for graduate entrants (recipients exempt from ¥600 UCAS application fee).",
      "zh": "中国科学院大学（University of Chinese Academy of Sciences）承办的中国科学院大学北京市外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Beijing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-shanghaitech-university",
    "slug": "schol-prov2027-shanghaitech-university",
    "name": {
      "en": "ShanghaiTech Shanghai Government Scholarship (SGS)",
      "zh": "上海科技大学上海市外国留学生政府奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-shanghaitech-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "partial",
      "insurance": true,
      "stipendCnyPerMonth": 2500
    },
    "deadline": null,
    "applicationUrl": "https://www.shanghaitech.edu.cn/en/global/main.htm",
    "summary": {
      "en": "ShanghaiTech Shanghai Government Scholarship (SGS) hosted by ShanghaiTech University (上海科技大学). Shanghai SGS tiers: Class A (tuition, dorm/subsidy, insurance & ¥2,500–¥3,500/mo); Class B (tuition & insurance).",
      "zh": "上海科技大学（ShanghaiTech University）承办的上海科技大学上海市外国留学生政府奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Shanghai government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-shanghai-conservatory-of-music",
    "slug": "schol-prov2027-shanghai-conservatory-of-music",
    "name": {
      "en": "SHCM Shanghai Government Scholarship (SGS)",
      "zh": "上海音乐学院上海市外国留学生政府奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-shanghai-conservatory-of-music"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "partial",
      "insurance": true,
      "stipendCnyPerMonth": 2500
    },
    "deadline": null,
    "applicationUrl": "https://www.shcmusic.edu.cn/1659/",
    "summary": {
      "en": "SHCM Shanghai Government Scholarship (SGS) hosted by Shanghai Conservatory of Music (上海音乐学院). Shanghai SGS tiers: Class A (tuition, dorm/subsidy, insurance & ¥2,500–¥3,500/mo); Class B (tuition & insurance).",
      "zh": "上海音乐学院（Shanghai Conservatory of Music）承办的上海音乐学院上海市外国留学生政府奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Shanghai government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-shanghai-university-of-sport",
    "slug": "schol-prov2027-shanghai-university-of-sport",
    "name": {
      "en": "SUS Shanghai Government Scholarship (SGS)",
      "zh": "上海体育大学上海市外国留学生政府奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-shanghai-university-of-sport"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "partial",
      "insurance": true,
      "stipendCnyPerMonth": 2500
    },
    "deadline": "2027-04-30",
    "applicationUrl": "https://admission.sus.edu.cn/",
    "summary": {
      "en": "SUS Shanghai Government Scholarship (SGS) hosted by Shanghai University of Sport (上海体育大学). Class A: tuition, dorm (or housing subsidy), insurance & ¥2,500–¥3,500/mo; Class B: tuition & insurance. 2027 intake deadline: Apr 30, 2027.",
      "zh": "上海体育大学（Shanghai University of Sport）承办的上海市外国留学生政府奖学金。A 类含学费、校内住宿（或住宿补贴）、医保及 2,500–3,500 元/月生活费；B 类含学费与医保。2027 年网申截止日期为 2027 年 4 月 30 日。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Shanghai government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-china-university-of-mining-and-technology",
    "slug": "schol-prov2027-china-university-of-mining-and-technology",
    "name": {
      "en": "CUMT Jasmine Jiangsu Government Scholarship",
      "zh": "中国矿业大学茉莉花留学江苏政府奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-china-university-of-mining-and-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "partial",
      "insurance": true,
      "stipendCnyPerMonth": 1500
    },
    "deadline": null,
    "applicationUrl": "https://sac.cumt.edu.cn/index.htm",
    "summary": {
      "en": "CUMT Jasmine Jiangsu Government Scholarship hosted by China University of Mining and Technology (中国矿业大学). Provincial Jasmine tiers: Full (tuition, dorm/¥10k subsidy, insurance & ¥1,500/mo); Partial (¥20k diploma / ¥30k degree/yr).",
      "zh": "中国矿业大学（China University of Mining and Technology）承办的中国矿业大学茉莉花留学江苏政府奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Jiangsu government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-china-pharmaceutical-university",
    "slug": "schol-prov2027-china-pharmaceutical-university",
    "name": {
      "en": "CPU Jasmine Jiangsu Government Scholarship",
      "zh": "中国药科大学茉莉花留学江苏政府奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-china-pharmaceutical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "partial",
      "insurance": true,
      "stipendCnyPerMonth": 1500
    },
    "deadline": null,
    "applicationUrl": "https://international.cpu.edu.cn/",
    "summary": {
      "en": "CPU Jasmine Jiangsu Government Scholarship hosted by China Pharmaceutical University (中国药科大学). Provincial Jasmine tiers: Full (tuition, dorm/¥10k subsidy, insurance & ¥1,500/mo); Partial (¥20k diploma / ¥30k degree/yr).",
      "zh": "中国药科大学（China Pharmaceutical University）承办的中国药科大学茉莉花留学江苏政府奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Jiangsu government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-jiangsu-university",
    "slug": "schol-prov2027-jiangsu-university",
    "name": {
      "en": "JSU Jasmine Jiangsu Government Scholarship",
      "zh": "江苏大学茉莉花留学江苏政府奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-jiangsu-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "partial",
      "insurance": true,
      "stipendCnyPerMonth": 1500
    },
    "deadline": null,
    "applicationUrl": "https://oec.ujs.edu.cn/",
    "summary": {
      "en": "JSU Jasmine Jiangsu Government Scholarship hosted by Jiangsu University (江苏大学). Provincial Jasmine tiers: Full (tuition, dorm/¥10k subsidy, insurance & ¥1,500/mo); Partial (¥20k diploma / ¥30k degree/yr); also outstanding-student annual awards.",
      "zh": "江苏大学（Jiangsu University）承办的江苏大学茉莉花留学江苏政府奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Jiangsu government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-yangzhou-university",
    "slug": "schol-prov2027-yangzhou-university",
    "name": {
      "en": "YZU Jasmine Jiangsu Government Scholarship",
      "zh": "扬州大学茉莉花留学江苏政府奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-yangzhou-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "partial",
      "insurance": true,
      "stipendCnyPerMonth": 1500
    },
    "deadline": null,
    "applicationUrl": "https://coe.yzu.edu.cn/",
    "summary": {
      "en": "YZU Jasmine Jiangsu Government Scholarship hosted by Yangzhou University (扬州大学). Provincial Jasmine tiers: Full (tuition, dorm/¥10k subsidy, insurance & ¥1,500/mo); Partial (¥20k diploma / ¥30k degree/yr).",
      "zh": "扬州大学（Yangzhou University）承办的扬州大学茉莉花留学江苏政府奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Jiangsu government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-nanjing-tech-university",
    "slug": "schol-prov2027-nanjing-tech-university",
    "name": {
      "en": "NJTech Nanjing Municipal Government Scholarship",
      "zh": "南京工业大学南京市政府外国留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-nanjing-tech-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://coe.njtech.edu.cn/info/1027/2719.htm",
    "summary": {
      "en": "NJTech Nanjing Municipal Government Scholarship hosted by Nanjing Tech University (南京工业大学). Annual grant: ¥10,000/yr (UG) or ¥20,000/yr (Master/PhD), typically 1 academic year (renewable via review).",
      "zh": "南京工业大学（Nanjing Tech University）承办的南京工业大学南京市政府外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Nanjing government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-ningbo-university",
    "slug": "schol-prov2027-ningbo-university",
    "name": {
      "en": "NBU Ningbo Municipal Government Scholarship",
      "zh": "宁波大学宁波市政府来华留学生奖学金"
    },
    "providerType": "city",
    "universityIds": [
      "uni-ningbo-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://is.nbu.edu.cn/",
    "summary": {
      "en": "NBU Ningbo Municipal Government Scholarship hosted by Ningbo University (宁波大学). Class A (Master/PhD): ¥30,000/yr; Class B (UG): ¥20,000/yr; Class C (non-degree ≥1 yr): ¥6,000/yr.",
      "zh": "宁波大学（Ningbo University）承办的宁波大学宁波市政府来华留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Ningbo government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-wenzhou-medical-university",
    "slug": "schol-prov2027-wenzhou-medical-university",
    "name": {
      "en": "WMU Zhejiang Provincial Government Scholarship",
      "zh": "温州医科大学浙江省政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-wenzhou-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://sis.wmu.edu.cn/en/",
    "summary": {
      "en": "WMU Zhejiang Provincial Government Scholarship hosted by Wenzhou Medical University (温州医科大学). Class A (Master/PhD): ¥30,000/yr; Class B (UG): ¥20,000/yr; Class C (long-term scholars ≥1 sem): ¥6,000/yr.",
      "zh": "温州医科大学（Wenzhou Medical University）承办的温州医科大学浙江省政府来华留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Zhejiang government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-zhejiang-normal-university",
    "slug": "schol-prov2027-zhejiang-normal-university",
    "name": {
      "en": "ZJNU Zhejiang Provincial Government Scholarship",
      "zh": "浙江师范大学浙江省政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-zhejiang-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://admission.zjnu.edu.cn/",
    "summary": {
      "en": "ZJNU Zhejiang Provincial Government Scholarship hosted by Zhejiang Normal University (浙江师范大学). Class A (Master/PhD): ¥30,000/yr; Class B (UG): ¥20,000/yr; Class C (long-term scholars ≥1 sem): ¥6,000/yr.",
      "zh": "浙江师范大学（Zhejiang Normal University）承办的浙江师范大学浙江省政府来华留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Zhejiang government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-wenzhou-university",
    "slug": "schol-prov2027-wenzhou-university",
    "name": {
      "en": "WZU Zhejiang Provincial Government Scholarship",
      "zh": "温州大学浙江省政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-wenzhou-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://cie.wzu.edu.cn/",
    "summary": {
      "en": "WZU Zhejiang Provincial Government Scholarship hosted by Wenzhou University (温州大学). Class A (Master/PhD): ¥30,000/yr; Class B (UG): ¥20,000/yr (subject to annual review & quota).",
      "zh": "温州大学（Wenzhou University）承办的温州大学浙江省政府来华留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Zhejiang government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-hkust-guangzhou",
    "slug": "schol-prov2027-hkust-guangzhou",
    "name": {
      "en": "HKUST(GZ) Guangdong Government Outstanding International Student Scholarship",
      "zh": "香港科技大学（广州）广东省政府来粤留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-hkust-guangzhou"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://mfa-ca.hkust-gz.edu.cn/admissions/",
    "summary": {
      "en": "HKUST(GZ) Guangdong Government Outstanding International Student Scholarship hosted by The Hong Kong University of Science and Technology (Guangzhou) (香港科技大学（广州）). Annual merit grant: ¥10,000 (UG), ¥20,000 (Master), or ¥30,000 (PhD).",
      "zh": "香港科技大学（广州）（The Hong Kong University of Science and Technology (Guangzhou)）承办的香港科技大学（广州）广东省政府来粤留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Guangdong government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-dongguan-university-of-technology",
    "slug": "schol-prov2027-dongguan-university-of-technology",
    "name": {
      "en": "DGUT Guangdong Government Outstanding International Student Scholarship",
      "zh": "东莞理工学院广东省政府来粤留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-dongguan-university-of-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjxy.dgut.edu.cn/",
    "summary": {
      "en": "DGUT Guangdong Government Outstanding International Student Scholarship hosted by Dongguan University of Technology (东莞理工学院). Annual merit grant: ¥10,000 (UG) or ¥20,000 (Master); provincial framework includes ¥30,000 (PhD).",
      "zh": "东莞理工学院（Dongguan University of Technology）承办的东莞理工学院广东省政府来粤留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Guangdong government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-shenyang-normal-university",
    "slug": "schol-prov2027-shenyang-normal-university",
    "name": {
      "en": "SYNU Liaoning Provincial Government Scholarship",
      "zh": "沈阳师范大学辽宁省政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-shenyang-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://cie.synu.edu.cn/zsjz/list.htm",
    "summary": {
      "en": "SYNU Liaoning Provincial Government Scholarship hosted by Shenyang Normal University (沈阳师范大学). Provincial standard (primarily Doctoral full track): tuition, dorm, insurance & ¥3,000–¥3,500/mo stipend.",
      "zh": "沈阳师范大学（Shenyang Normal University）承办的沈阳师范大学辽宁省政府来华留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Liaoning government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-yantai-university",
    "slug": "schol-prov2027-yantai-university",
    "name": {
      "en": "YTU Shandong Provincial Government Scholarship",
      "zh": "烟台大学山东省政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-yantai-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://web.ytu.edu.cn/egjjlxy/Admissions.htm",
    "summary": {
      "en": "YTU Shandong Provincial Government Scholarship hosted by Yantai University (烟台大学). Annual ¥30,000 comprehensive provincial subsidy (covering registration, tuition, dorm & insurance) or tuition waiver.",
      "zh": "烟台大学（Yantai University）承办的烟台大学山东省政府来华留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Shandong government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-huaqiao-university",
    "slug": "schol-prov2027-huaqiao-university",
    "name": {
      "en": "HQU Fujian Provincial Government Scholarship",
      "zh": "华侨大学福建省政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-huaqiao-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://zsc.hqu.edu.cn/",
    "summary": {
      "en": "HQU Fujian Provincial Government Scholarship hosted by Huaqiao University (华侨大学). Annual grant: ¥30,000 (UG), ¥40,000 (Master, confirmed on HQU 2026–2027 notice), or ¥50,000 (PhD).",
      "zh": "华侨大学（Huaqiao University）承办的华侨大学福建省政府来华留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Fujian government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-nanchang-university",
    "slug": "schol-prov2027-nanchang-university",
    "name": {
      "en": "NCU Jiangxi Provincial Government Scholarship",
      "zh": "南昌大学江西省政府外国留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-nanchang-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iec.ncu.edu.cn/",
    "summary": {
      "en": "NCU Jiangxi Provincial Government Scholarship hosted by Nanchang University (南昌大学). Class A (Master/PhD): ¥25,000/yr; Class B (UG): ¥20,000/yr; Class C (non-degree ≥6 mo): ¥6,000/yr.",
      "zh": "南昌大学（Nanchang University）承办的南昌大学江西省政府外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Jiangxi government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-jiangxi-normal-university",
    "slug": "schol-prov2027-jiangxi-normal-university",
    "name": {
      "en": "JXNU Jiangxi Provincial Government Scholarship",
      "zh": "江西师范大学江西省政府外国留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-jiangxi-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://laihua.jxnu.edu.cn/2025/1126/c5944a286482/page.htm",
    "summary": {
      "en": "JXNU Jiangxi Provincial Government Scholarship hosted by Jiangxi Normal University (江西师范大学). Class A (Master/PhD): ¥25,000/yr; Class B (UG): ¥20,000/yr; Class C (non-degree ≥6 mo): ¥6,000/yr.",
      "zh": "江西师范大学（Jiangxi Normal University）承办的江西师范大学江西省政府外国留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Jiangxi government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-hebei-normal-university",
    "slug": "schol-prov2027-hebei-normal-university",
    "name": {
      "en": "HEBNU Hebei Provincial Government Scholarship",
      "zh": "河北师范大学河北省政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-hebei-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://cice.hebtu.edu.cn/a/lxsd/zsxx/xlxw/index.html",
    "summary": {
      "en": "HEBNU Hebei Provincial Government Scholarship hosted by Hebei Normal University (河北师范大学). Annual grant: ¥5,000/yr (UG), ¥15,000/yr (Master), or ¥20,000/yr (PhD).",
      "zh": "河北师范大学（Hebei Normal University）承办的河北师范大学河北省政府来华留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Hebei government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-inner-mongolia-normal-university",
    "slug": "schol-prov2027-inner-mongolia-normal-university",
    "name": {
      "en": "IMNU Inner Mongolia Government Scholarship",
      "zh": "内蒙古师范大学自治区政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-inner-mongolia-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjjl.imnu.edu.cn/",
    "summary": {
      "en": "IMNU Inner Mongolia Government Scholarship hosted by Inner Mongolia Normal University (内蒙古师范大学). Comprehensive autonomous-region package (tuition, dorm, insurance & living stipend per tier; exact 2027 RMB amount TBC).",
      "zh": "内蒙古师范大学（Inner Mongolia Normal University）承办的内蒙古师范大学自治区政府来华留学生奖学金，按省/市级来华留学政府奖学金管理办法评审并给予对应等第资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Inner Mongolia government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-qinghai-university",
    "slug": "schol-prov2027-qinghai-university",
    "name": {
      "en": "QHU Qinghai Provincial Government Scholarship",
      "zh": "青海大学青海省政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-qinghai-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://wsb1.qhu.edu.cn/lxqd/zsjz.htm",
    "summary": {
      "en": "QHU Qinghai Provincial Government Scholarship hosted by Qinghai University (青海大学). Published Qinghai provincial regulation specifies annual funding of ¥15,000 (UG), ¥18,000 (Master), ¥20,000 (PhD), or ¥36,800 (UG exchange default); cannot combine with CSC.",
      "zh": "青海大学（Qinghai University）承办的青海省政府来华留学生奖学金。依据青海省试行管理办法，年度资助标准为本科 15,000 元、硕士 18,000 元、博士 20,000 元，本科互换生无协议标准时为 36,800 元/年；不与 CSC 兼得。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Qinghai government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-prov2027-tibet-university",
    "slug": "schol-prov2027-tibet-university",
    "name": {
      "en": "Tibet University Autonomous Region Government Scholarship",
      "zh": "西藏大学西藏自治区政府来华留学生奖学金"
    },
    "providerType": "province",
    "universityIds": [
      "uni-tibet-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "unknown",
      "accommodation": "unknown",
      "insurance": "unknown",
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.utibet.edu.cn/",
    "summary": {
      "en": "Tibet University Autonomous Region Government Scholarship hosted by Tibet University (西藏大学). Regional foreign-student stipend tiers and 2027 cutoff are not yet publicly indexed; CSC-routed placements follow national standards.",
      "zh": "西藏大学（Tibet University）相关政府资助项目。地方级外国留学生专项资助金额与 2027 年截止日期暂未见官方公开索引，通过 CSC 渠道录取者按国家标准执行。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting academic merit & conduct requirements",
        "zh": "符合学业成绩、出勤及品行考核标准的非中国籍申请者"
      },
      {
        "en": "Not concurrently holding CSC or overlapping Tibet government funding",
        "zh": "未同时获得中国政府奖学金（CSC）或同类省市政府重复资助"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  }
]

export const SHARD_ADDITIONS: Scholarship[] = SCHOLARSHIP_SHARD_11_PROVINCIAL
