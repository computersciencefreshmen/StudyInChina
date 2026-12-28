import type { ScholarshipEnrichment } from './scholarship-2027-enrichment'

/**
 * Wave Q3 live-verified 2027 enrichment overlay (Wave R) for 100 additional
 * official scholarships (0 overlap with BASE, O, P, Q, or scholarship-notices.ts).
 * All officialSourceUrl entries are https:// on .edu.cn / .gov.cn / .ac.cn hosts.
 */
export const LIVE_2027_SCHOLARSHIP_ENRICHMENT_R: Record<string, ScholarshipEnrichment> = {
  "exp-gap-sisu-csc-university-program": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + double dorm + insurance + ¥3,000/mo (Master) / ¥3,500/mo (PhD)",
      "zh": "免学费 + 校内双人间宿舍 + 综合医保 + 生活费（硕士 ¥3,000/月、博士 ¥3,500/月）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CSC Type B High-Level Postgraduate window via SISU (Agency 10271, Jan – Mar)",
      "zh": "每年 1–3 月通过上外及 CSC 系统申报（上外机构代码 10271）"
    },
    "degreeScope": {
      "en": "Master (<35) & Doctorate (<40)",
      "zh": "硕士（<35 岁）及博士（<40 岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting SISU language (HSK/IELTS/TOEFL) and degree rules",
      "zh": "符合上外学历及语言成绩（HSK/IELTS/TOEFL）要求的非中国籍公民"
    },
    "officialSourceUrl": "https://www.oisa.shisu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 SISU CSC Type B portal cutoff to confirm on oisa.shisu.edu.cn.",
      "zh": "2027 年上海外国语大学 CSC B 类网申截止日请以 oisa.shisu.edu.cn 公示为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-qhu-csc-university-program": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full CSC University Program: tuition waiver + free campus dorm + insurance + ¥3,000/mo (Master, 3 yrs) / ¥3,500/mo (PhD, 4 yrs)",
      "zh": "CSC 高校自主招生全额资助：免学费、免费校内宿舍、综合医保及硕士 ¥3,000/月（3年）/博士 ¥3,500/月（4年）生活费"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CSC University Program submission typically opens Mar 1 – Apr 15 via CSC portal and QHU Foreign Affairs Office",
      "zh": "年度申报窗口通常为 3 月 1 日至 4 月 15 日，通过 CSC 网申系统及青海大学外事办公室同步提交"
    },
    "degreeScope": {
      "en": "Master (3 years) & Doctorate (4 years)",
      "zh": "全日制硕士研究生（3 年）及博士研究生（4 年）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health: Master (<35, HSK 4+ or English test) / PhD (<40)",
      "zh": "非中国籍健康公民：硕士 <35 周岁（中文授课需 HSK 4 级及以上）、博士 <40 周岁，未在华连续在读或毕业满一年以上"
    },
    "officialSourceUrl": "https://wsb1.qhu.edu.cn/lxqd/zsjz.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date and available degree catalog to confirm with QHU Foreign Affairs Office prior to CSC submission.",
      "zh": "2027 年具体截止日及当年开放专业目录请于网申前向青海大学外事办公室核实。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-ab2027-caa-csc-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) · Visual Arts, Industrial Design & New Media",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 视觉艺术、工业设计与新媒体"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://admission.caa.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-ab2027-cafa-csc-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) · Fine Arts, Architecture & Visual Design",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 美术学、建筑与视觉设计"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.cafa.edu.cn/library/dynamic.images/info/2025111215244501.pdf",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-ab2027-ccmusic-csc-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) · Chinese Music, Ethnomusicology & Conducting",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 中国民族音乐、民族音乐学与指挥"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://gjjl.ccmusic.edu.cn/lxs/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-ab2027-ccom-csc-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) · Music Performance, Composition & Musicology",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 音乐表演、作曲与音乐学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://liuxue.ccom.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-ab2027-scfai-csc-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) · Contemporary Fine Arts, Design & Animation",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 当代美术、艺术设计与动画"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.scfai.edu.cn/gjjl/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-cb2027-smu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC standard)",
      "zh": "全免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC 标准）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B window typically runs Dec – Mar (2027 exact university cutoff TBC)",
      "zh": "CSC B 类研究生项目通常于 12 月至次年 3 月申报（2027 校内截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Clinical Medicine, Public Health & Biomedical Sciences",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 临床医学、公共卫生与生物医药"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical graduate applicants meeting CSC Type B rules",
      "zh": "符合 CSC B 类研究生招生条件的非中国籍医学硕博申请者"
    },
    "officialSourceUrl": "https://istudy.smu.edu.cn/pc_en/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, pre-admission cutoff, and English-taught PhD tracks on istudy.smu.edu.cn.",
      "zh": "2027 年招生代码、预录取截止日及英文授课博士方向以南方医科大学国际教育学院为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-cw2027-csust-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Type B full funding: tuition, dorm, insurance + ¥3,000/mo (MA) or ¥3,500/mo (PhD)",
      "zh": "CSC 高水平研究生全额资助：免学费、住宿与医保 + 硕士 ¥3,000/月 · 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B university nomination typically runs Jan – Mar (2027 cutoff TBC)",
      "zh": "CSC B 类高校自主招生常规申报窗口为 1–3 月（2027 年精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Civil, Transportation, Hydraulic & Electrical Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 土木、交通运输、水利及电气工程学科"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants admitted to Changsha University of Science & Technology",
      "zh": "获长沙理工大学硕博研究生推荐资格的非中国籍申请者"
    },
    "officialSourceUrl": "https://www.csust.edu.cn/gjxy/ywbwz/Admission/International_Students.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 CSUST agency code and English-taught engineering graduate seats on csust.edu.cn.",
      "zh": "2027 年长沙理工大学 CSC 机构代码及英文授课工科硕博名额以国际学院官网为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-cw2027-gzu-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC High-Level & Silk Road full funding: tuition, dorm, insurance + ¥3,000–¥3,500/mo",
      "zh": "CSC 高水平及丝路全额资助：免学费、校内住宿及综合医保 + ¥3,000–¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B & Silk Road application window typically runs Jan – Apr (2027 cutoff TBC)",
      "zh": "CSC 高水平研究生及丝路项目常规申报窗口为 1–4 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Plant Protection, Big Data, Mining & Materials",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 植物保护、大数据、矿业及材料科学等优势学科"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting GZU GPA (>=78% benchmark) and language rules",
      "zh": "达到贵州大学成绩标准（参考 78% 及以上）与语言要求的非中国籍硕博申请者"
    },
    "officialSourceUrl": "https://cie.gzu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 GZU CSC graduate quota and Silk Road country eligibility on cie.gzu.edu.cn.",
      "zh": "2027 年贵州大学 CSC 硕博招生指标及丝路项目国别要求以国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-cw2027-jxnu-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC High-Level Postgraduate full package: tuition, dorm, insurance + ¥3,000–¥3,500/mo",
      "zh": "CSC 高水平研究生全额资助：免学费、住宿及医保 + 硕士 ¥3,000 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CSC Type B review typically runs Jan – Mar (2027 exact cutoff TBC)",
      "zh": "年度 CSC 高水平研究生自主招生通常于 1–3 月评审（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Chemistry, Education, Psychology & Chinese Studies",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 化学、教育学、心理学与汉语言文化学科"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting JXNU and CSC academic standards",
      "zh": "符合江西师范大学及国家留学基金委硕博申请标准的非中国籍研究生"
    },
    "officialSourceUrl": "https://laihua.jxnu.edu.cn/2025/1126/c5944a286482/page.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027–2028 CSC Type B brochure closing date and major list on laihua.jxnu.edu.cn.",
      "zh": "2027–2028 学年江西师大 CSC 高水平研究生简章截止时间及专业清单以官网为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-cw2027-wtu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC High-Level / Silk Road full funding: tuition + dorm + insurance + ¥3,000–¥3,500/mo",
      "zh": "CSC 高水平研究生及丝路全额资助：免学费、住宿与医保 + ¥3,000–¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring application cycle typically closes Mar – Apr (2027 exact cutoff TBC)",
      "zh": "春季申报周期通常于 3–4 月截止（2027 精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Textile Engineering, Materials & Fashion Design",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 纺织科学与工程、材料及艺术设计学科"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting WTU and CSC academic standards",
      "zh": "符合武汉纺织大学及国家留学基金委硕博录取标准的非中国籍申请者"
    },
    "officialSourceUrl": "https://iec.wtu.edu.cn/info/1060/4502.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 WTU Silk Road vs. High-Level Postgraduate quota on iec.wtu.edu.cn.",
      "zh": "2027 年武纺大高水平研究生与“丝绸之路”具体招生名额及截止日以国际教育学院为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-cw2027-yangtzeu-csc-postgrad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC full graduate package: tuition, dorm, insurance + ¥3,000/mo (MA) or ¥3,500/mo (PhD)",
      "zh": "CSC 全额研究生资助：免学费、校内住宿及医保 + 硕士 ¥3,000/月 · 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CSC Type B and Silk Road intake typically runs Dec – Mar (2027 cutoff TBC)",
      "zh": "年度 CSC 高水平研究生与丝路项目通常于 12 月至次年 3 月开放（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Petroleum Engineering, Geosciences & Agronomy",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 石油工程、地球科学、农学与临床医学"
    },
    "nationalityScope": {
      "en": "Non-Chinese postgraduate applicants admitted to Yangtze University in Jingzhou",
      "zh": "获荆州长江大学研究生招生受理的非中国籍硕博申请者"
    },
    "officialSourceUrl": "https://english.yangtzeu.edu.cn/__local/B/51/C0/856061AE5D14793B86CB5604ADF_AFA65F71_17637D5.pdf",
    "missingFieldsNote": {
      "en": "Confirm 2027 Jingzhou campus CSC agency quota and English-taught PhD majors on yangtzeu.edu.cn.",
      "zh": "2027 年长江大学 CSC 硕博招生指标及全英文博士专业清单以校官网最新简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-cw2027-yufe-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC High-Level Postgraduate full package: tuition, dorm, insurance + ¥3,000/mo (MA) / ¥3,500/mo (PhD)",
      "zh": "CSC 高水平研究生全额资助：免学费、住宿与医保 + 硕士 ¥3,000/月 · 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC postgraduate review and candidate ranking typically occur Feb – Apr (2027 TBC)",
      "zh": "校内 CSC 硕博候选人评审与排序公示通常于 2–4 月进行（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Finance, Economics, Business & Statistics",
      "zh": "硕士（<35岁）/ 博士（<40岁）· 金融、国际贸易、工商管理及应用经济学"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants admitted to Yunnan University of Finance & Economics",
      "zh": "获云南财经大学推荐参评 CSC 高水平研究生项目的非中国籍硕博申请者"
    },
    "officialSourceUrl": "https://www.ynufe.edu.cn/__local/4/E5/12/54FC29EDC7F61029118F35ACD24_ED2591FF_2EEB4.pdf",
    "missingFieldsNote": {
      "en": "Confirm 2027 YUFE CSC graduate brochure and English-taught Master majors on ynufe.edu.cn.",
      "zh": "2027 年云南财经大学 CSC 高水平研究生招生简章及英文授课硕士清单以官网为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-fc2027-njau-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Type B std: Tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC B 类标准：免学费、校内住宿、综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": "2027-01-31",
    "cycleWindowHint": {
      "en": "2027 CSC Type B university-track deadline: 2027-01-31 (Agency 10307; verify faculty sub-rounds on .edu.cn)",
      "zh": "2027 年 CSC 高校渠道参考截止：2027-01-31（机构代码 10307；院系分批请核对官网）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Crop Science, Veterinary Medicine & Agribusiness",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 作物学、兽医学与农业经济管理"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants admitted to Nanjing Agricultural University",
      "zh": "符合 CSC 规定并报考南京农业大学的非中国籍全日制硕博申请人"
    },
    "officialSourceUrl": "https://coie.njau.edu.cn/",
    "missingFieldsNote": {
      "en": "Verify exact stipend tier, eligible majors, and any earlier pre-admission deadline on https://coie.njau.edu.cn/",
      "zh": "具体资助档次、可申请专业及预录取提前截止日请核对官方简章"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-fc2027-scnu-csc-high-level": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "CSC Type B & Bilateral std: Tuition + Dorm + Insurance + ¥3,000/mo MA / ¥3,500/mo PhD",
      "zh": "CSC B 类及双边标准：免学费、住宿、医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SCNU CSC postgraduate & bilateral pre-admission runs Dec – Mar (2027 exact cutoff TBC)",
      "zh": "华南师范大学 CSC 研究生及预录取通常于 12 月至次年 3 月开放（2027 待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Physics, Education & Photonics",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 物理学、教育学与光电信息"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate candidates applying to South China Normal University",
      "zh": "符合 CSC 申报条件并报考华南师范大学的非中国籍硕博研究生"
    },
    "officialSourceUrl": "https://english.scnu.edu.cn/ADMISSIONS/",
    "missingFieldsNote": {
      "en": "Confirm 2027 SCNU CSC quota, eligible labs/disciplines, and cutoff on english.scnu.edu.cn.",
      "zh": "2027 年华南师大 CSC 招生名额、学科范围及精确截止日以学校国际招生网为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-stem2027-cqmu-csc-high-level-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) in Medicine, Pharmacy or TCM · Clinical Medicine & Pediatrics",
      "zh": "医学、药学或中医药硕士（<35岁）/ 博士（<40岁） · 临床医学与儿科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B medical graduate rules",
      "zh": "符合 CSC B 类医学研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.cqmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-stem2027-pumc-csc-high-level-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) in Medicine, Pharmacy or TCM · Clinical Medicine & Biomedical Research",
      "zh": "医学、药学或中医药硕士（<35岁）/ 博士（<40岁） · 临床医学与生物医学研究"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B medical graduate rules",
      "zh": "符合 CSC B 类医学研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://mdadmission.pumc.edu.cn/mdweb/site!index",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-stem2027-shutcm-csc-high-level-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) in Medicine, Pharmacy or TCM · Traditional Chinese Medicine & Integrative Health",
      "zh": "医学、药学或中医药硕士（<35岁）/ 博士（<40岁） · 中医学与中西医结合"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B medical graduate rules",
      "zh": "符合 CSC B 类医学研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://iec.shutcm.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-stem2027-syphu-csc-high-level-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) in Medicine, Pharmacy or TCM · Pharmaceutical Sciences & Drug Discovery",
      "zh": "医学、药学或中医药硕士（<35岁）/ 博士（<40岁） · 药学与药物研发"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B medical graduate rules",
      "zh": "符合 CSC B 类医学研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://iso.syphu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-stem2027-tmu-csc-high-level-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) in Medicine, Pharmacy or TCM · Clinical Medicine & Oncology",
      "zh": "医学、药学或中医药硕士（<35岁）/ 博士（<40岁） · 临床医学与肿瘤学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B medical graduate rules",
      "zh": "符合 CSC B 类医学研究生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.tmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "schol-stem2027-xidian-csc-high-level-postgrad": {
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
      "en": "Master (<35) / Doctorate (<40) · Electronic Information & AI",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 电子信息与人工智能"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://sie.xidian.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-csc-type-b-high-level-postgraduate": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "¥3,000/mo (Master) / ¥3,500/mo (Doctorate) + Full Tuition + Dorm + Insurance",
      "zh": "硕士 ¥3,000/月 · 博士 ¥3,500/月 + 全免学费、校内住宿及综合医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "University-specific windows run Dec 2026 – Mar 2027 (e.g., DUT Feb 15, Nankai final Mar 29)",
      "zh": "各高校自招窗口多在 2026-12 至 2027-03（如大连理工 2-15、南开终轮 3-29）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Designated Chinese Universities)",
      "zh": "硕士 / 博士（中国政府奖学金高水平研究生指定高校）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying directly to designated Chinese universities (Type B)",
      "zh": "直接向中国指定接收高校申报的非中国籍硕士、博士申请人"
    },
    "officialSourceUrl": "https://studyinchina.csc.edu.cn/#/login",
    "missingFieldsNote": {
      "en": "Each host university sets its own agency number and 2027 closing round (Dec–Mar)",
      "zh": "各接收高校独立设定受理机构代码及 2027 分轮次截止日期"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-ahu-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 1500,
    "stipendRangeNote": {
      "en": "Tuition waiver (¥15k UG / ¥18k Master / ¥24k PhD/yr) + ¥1,000 (UG) / ¥1,500 (Master) / ¥2,000 (PhD) per mo",
      "zh": "免学费（本科 ¥1.5 万、硕士 ¥1.8 万、博士 ¥2.4 万/年）+ 月生活费（本科 ¥1,000、硕士 ¥1,500、博士 ¥2,000）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual notices typically published around March via Anhui University SIE (sie.ahu.edu.cn)",
      "zh": "安徽大学国际教育学院通常于每年 3 月发布年度奖学金申报通知（sie.ahu.edu.cn）"
    },
    "degreeScope": {
      "en": "Bachelor (<25, up to 4 yrs) / Master (<40, up to 3 yrs) / Doctorate (<45, up to 3 yrs)",
      "zh": "本科（<25 岁，最长 4 年）/ 硕士（<40 岁，最长 3 年）/ 博士（<45 岁，最长 3 年）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health not concurrently holding other scholarships",
      "zh": "身心健康且未兼得其他奖学金的非中国籍申请者"
    },
    "officialSourceUrl": "https://sie.ahu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 application cutoff and dorm/insurance arrangements on sie.ahu.edu.cn.",
      "zh": "2027 年申报截止日及校内住宿、医疗保险具体安排以安大国际教育学院简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-cuc-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "University & Beijing Gov tracks: full or half tuition waiver for one academic year (CSC tracks cover full stipend separately)",
      "zh": "校级及北京市政府奖学金档位提供一学年全额或半额学费减免（CSC 轨道另含生活补助）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "New degree applicants evaluated alongside spring admissions; enrolled students reviewed annually",
      "zh": "新生随春季入学申请同步评定，在校生按学年参加奖学金评审"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens admitted to Communication University of China",
      "zh": "被中国传媒大学学历项目录取的非中国籍学生"
    },
    "officialSourceUrl": "https://icuc.cuc.edu.cn/",
    "missingFieldsNote": {
      "en": "Institutional/Beijing Gov tiers cover tuition only (no fixed cash stipend); confirm 2027 dates on icuc.cuc.edu.cn.",
      "zh": "校级及北京市奖学金主要为学费减免（不含固定月生活费）；2027 截止日以中传官网为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-cupb-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 2000,
    "stipendRangeNote": {
      "en": "1st Class (10 mos/yr): tuition + double dorm + insurance + ¥1,800–2,500 (UG) / ¥2,000 (Master) / ¥2,500 (PhD); 2nd/3rd Class partial",
      "zh": "一等奖（按 10 个月发放）：免学费住宿医保 + 本科 ¥1,800–2,500/月、硕士 ¥2,000/月、博士 ¥2,500/月；二三等为部分减免"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring recruitment window via CUPB portal (cie-registration.cup.edu.cn)",
      "zh": "每年春季通过中国石油大学（北京）国际学生系统（cie-registration.cup.edu.cn）申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (subject to annual review)",
      "zh": "本科 / 硕士 / 博士（须参加年度评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens admitted to CUPB degree programs",
      "zh": "获中国石油大学（北京）学历项目录取的非中国籍学生"
    },
    "officialSourceUrl": "https://www.cup.edu.cn/overseas/",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date and Class 1–3 allocation quotas to confirm on www.cup.edu.cn/overseas/.",
      "zh": "2027 年申请截止日期及一二三等奖学金具体名额以官网最新招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-dhu-shanghai-government-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Type A Full: tuition + dorm + insurance + ¥2,500 (UG) / ¥3,000 (Master) / ¥3,500 (PhD); Type B: tuition + insurance",
      "zh": "A 类全额：免学费住宿医保 + 本科 ¥2,500/月、硕士 ¥3,000/月、博士 ¥3,500/月；B 类含免学费与医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual cycle typically Jan – Apr for Shanghai Government Scholarship at Donghua University",
      "zh": "东华大学上海市政府奖学金常规申报期为每年 1 月至 4 月"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying for degree study at Donghua University",
      "zh": "申请东华大学学历项目的非中国籍公民"
    },
    "officialSourceUrl": "https://english.dhu.edu.cn/admissions/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 DHU Type A/B closing dates on english.dhu.edu.cn.",
      "zh": "2027 年度东华大学 SGS A/B 类具体截止日期请以 english.dhu.edu.cn 公告为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-gzu-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 1000,
    "stipendRangeNote": {
      "en": "Institutional / Guizhou Gov tiers cover tuition + dorm; top provincial/ASEAN tracks add ~¥1,000/mo stipend",
      "zh": "贵州大学奖学金及省政府奖学金涵盖免学费与校内住宿；省级东盟专项等高档位另提供约 ¥1,000/月生活补助"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring cycle via Guizhou University College of International Education (cie.gzu.edu.cn)",
      "zh": "每年春季通过贵州大学国际教育学院（cie.gzu.edu.cn）统一申报评审"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to Guizhou University degree programs (ASEAN tracks target ASEAN nationals)",
      "zh": "申请贵州大学学历项目的非中国籍公民（东盟专项面向东盟国家生源）"
    },
    "officialSourceUrl": "https://cie.gzu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 deadline and degree-level monthly stipend breakdown to verify on cie.gzu.edu.cn.",
      "zh": "2027 年具体截止日期及各学历档位补助细则以贵州大学国际教育学院最新简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-hkust-gz-postgraduate-studentship": {
    "tuition": "partial",
    "stipendCnyPerMonth": 15000,
    "stipendRangeNote": {
      "en": "PhD: ¥15,000/mo (up to 4 yrs); MPhil: ¥10,000/mo (up to 2 yrs); subsidized RPg tuition ¥40k–60k/yr (vs ¥150k self-funded)",
      "zh": "博士 ¥15,000/月（最长 4 年）；研究型硕士 MPhil ¥10,000/月（最长 2 年）；享受研究型优惠学费（¥4–6 万/年）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Rolling research postgraduate admission rounds (typically Sep – Jun for Fall intake)",
      "zh": "随香港科技大学（广州）研究型硕博招生批次滚动评审（通常每年 9 月至次年 6 月）"
    },
    "degreeScope": {
      "en": "MPhil (2 yrs) & PhD (4 yrs) Research Postgraduate programs",
      "zh": "MPhil 研究型硕士（2 年）及 PhD 博士（4 年）项目"
    },
    "nationalityScope": {
      "en": "Merit-based for international and domestic full-time RPg admits fulfilling GTA duties",
      "zh": "面向获港科大（广州）全日制研究型研究生录取并承担助教职责的海内外优秀学生"
    },
    "officialSourceUrl": "https://www.hkust-gz.edu.cn/",
    "missingFieldsNote": {
      "en": "Note: PGS provides a living stipend alongside reduced RPg tuition (¥60,000/yr from 2027/28) rather than a tuition waiver; dorm & medical plans charged separately.",
      "zh": "注：PGS 为高额生活津贴配优惠学费（2027/28 学年起 ¥60,000/年），并非全免学费；宿舍及医保费用另计。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-njfu-freshmen-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 1000,
    "stipendRangeNote": {
      "en": "1st year: tuition waiver (all levels) + dorm & ¥1,000/mo (Master) or ¥1,500/mo (PhD) for 10 mos/yr; UG tuition-only",
      "zh": "首学年免学费；硕士另含宿舍及 ¥1,000/月（发 10 个月）、博士含宿舍及 ¥1,500/月（发 10 个月）；本科仅免学费"
    },
    "accommodation": "full",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual incoming freshman cycle via NJFU College of International Education (iec.njfu.edu.cn)",
      "zh": "每年新生入学季通过南京林业大学国际教育学院（iec.njfu.edu.cn）申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (1-yr freshman award; renewable via merit review)",
      "zh": "本科 / 硕士 / 博士（首学年资助，后续学年可参评在校生学业奖学金）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree students admitted to Nanjing Forestry University",
      "zh": "获南京林业大学学历项目录取的非中国籍新生"
    },
    "officialSourceUrl": "https://iec.njfu.edu.cn/",
    "missingFieldsNote": {
      "en": "Students cover ¥600/yr medical insurance; exact 2027 NJFUS deadline to confirm on iec.njfu.edu.cn.",
      "zh": "获奖学生须自理 ¥600/年综合医疗保险；2027 年申报截止日期以官网当年通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-nwafu-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tier: tuition + dorm + insurance + CSC-benchmark stipend (¥3,000/mo Master, ¥3,500/mo PhD); Partial tiers also offered",
      "zh": "全额档含免学费、住宿、医保及参考 CSC 标准生活费（硕士 ¥3,000/月、博士 ¥3,500/月）；另设部分资助档"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring intake window (typically Dec – Apr) via NWAFU International College",
      "zh": "年度春季申报窗口（通常 12 月至次年 4 月）通过西北农林科技大学国际学院申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting NWAFU academic and language entry rules",
      "zh": "身心健康且符合西北农林科技大学学历与语言录取标准的非中国籍公民"
    },
    "officialSourceUrl": "https://gjs.nwafu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date and bachelor-level monthly stipend tier to confirm on gjs.nwafu.edu.cn.",
      "zh": "2027 年具体申报截止日期及本科生档位生活补助标准以 gjs.nwafu.edu.cn 当年简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-shnu-shanghai-government-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "SGS Class A: tuition + dorm + insurance + monthly stipend (¥2,500 UG / ¥3,000 Master / ¥3,500 PhD); Class B: tuition + insurance",
      "zh": "SGS A 类含免学费住宿医保及生活费（本科 ¥2,500/月、硕士 ¥3,000/月、博士 ¥3,500/月）；B 类含免学费与医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring cycle via Study in Shanghai & apply.shnu.edu.cn (typically Feb – Apr)",
      "zh": "每年 2–4 月通过“留学上海”平台及上师大系统（apply.shnu.edu.cn）同步申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying for SHNU degree programs",
      "zh": "报考上海师范大学学历项目的非中国籍申请者"
    },
    "officialSourceUrl": "https://iao.shnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 SHNU SGS Class A/B deadline and ICCS entrance award quotas to confirm on iao.shnu.edu.cn.",
      "zh": "2027 年上师大 SGS A/B 类具体截止日期及对外汉语学院入学奖名额以 iao.shnu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-shutcm-shanghai-government-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "SGS Type A: tuition + dorm + insurance + ¥2,500 (UG) / ¥3,000 (Master) / ¥3,500 (PhD); Type B: tuition + insurance",
      "zh": "SGS A 类全额含免学费住宿医保及生活费（本科 ¥2,500/月、硕士 ¥3,000/月、博士 ¥3,500/月）；B 类含免学费与医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring cycle via Study in Shanghai & apply.shutcm.edu.cn",
      "zh": "每年春季通过“留学上海”及上海中医药大学系统（apply.shutcm.edu.cn）双轨申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (TCM, Chinese Medicine, Nursing, Health)",
      "zh": "本科 / 硕士 / 博士（中医、中药、护理与健康科学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to SHUTCM degree programs",
      "zh": "申请上海中医药大学学历项目的非中国籍学生"
    },
    "officialSourceUrl": "https://iec.shutcm.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Exact 2027 SGS closing date and internal postgraduate degree stipend (¥4,000–8,000/yr) rules to verify on iec.shutcm.edu.cn.",
      "zh": "2027 年 SGS 截止日期及校内研究生生活补助（¥4,000–8,000/年）细节以国际教育学院简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-swufe-president-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 1500,
    "stipendRangeNote": {
      "en": "Full tier: tuition + dorm + insurance + ~¥1,200–1,500/mo (Master) / ¥1,800+/mo (PhD); Partial tier covers tuition",
      "zh": "全额档：免学费、住宿与医保，并提供生活费（硕士约 ¥1,200–1,500/月、博士约 ¥1,800+/月）；部分档免学费"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring cycle via SWUFE College of International Education (swufe.17gz.org)",
      "zh": "年度春季评审，通过西南财经大学国际教育学院平台（swufe.17gz.org）申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to SWUFE degree programs",
      "zh": "申请西南财经大学学历项目的非中国籍公民"
    },
    "officialSourceUrl": "https://international.swufe.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 closing date and monthly stipend tier by degree to confirm on international.swufe.edu.cn.",
      "zh": "2027 年精确截止日及各学历层次月补助金额以西南财大国际教育学院当年公告为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-xidian-huashan-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 1700,
    "stipendRangeNote": {
      "en": "1st Class: tuition + dorm + ¥1,200 (UG) / ¥1,000–1,700 (Master) / ¥1,200–2,200 (PhD) per mo; 2nd/3rd Class tuition waivers",
      "zh": "一等含免学费与住宿及生活费（本科约 ¥1,200/月、硕士 ¥1,000–1,700/月、博士 ¥1,200–2,200/月）；二三等免全额或部分学费"
    },
    "accommodation": "full",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual autumn intake closing window typically May 30 – Jun 10 via Xidian SIE",
      "zh": "秋季入学“华山奖学金”常规截止窗口为每年 5 月底至 6 月 10 日前后"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens not concurrently holding other scholarships (e.g., CSC)",
      "zh": "未同时获得中国政府奖学金等其他资助的非中国籍新生"
    },
    "officialSourceUrl": "https://sie.xidian.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 deadline & medical insurance inclusion to verify on sie.xidian.edu.cn.",
      "zh": "2027 年精确截止日期及保险是否单独购买以西电国际教育学院最新简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-xjtlu-entry-and-pgrs-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": 5000,
    "stipendRangeNote": {
      "en": "UG Entry: up to 50% tuition; PGT: 20%–50% tuition (MRes up to 100%); PhD PGRS Full: 100% tuition + up to ¥5,000/mo",
      "zh": "本科入学最高减免 50% 学费；硕士 20%–50%（研究型最高 100%）；博士全额 PGRS 免全部学费并享最高 ¥5,000/月津贴"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Rolling UG/PG rounds (Early Bird UG typically Mar 31); PhD PGRS reviews in fixed annual batches",
      "zh": "本硕随入学轮次滚动评审（本科早鸟通常 3 月底）；博士 PGRS 按年度固定批次评审"
    },
    "degreeScope": {
      "en": "Bachelor / Master (Taught & MRes) / Doctorate (PGRS)",
      "zh": "本科 / 硕士（授课型与研究型）/ 博士（PGRS）"
    },
    "nationalityScope": {
      "en": "International and HK/Macao/Taiwan applicants (BRI Friendship PG track for eligible partner countries)",
      "zh": "国际及港澳台申请者（另有面向“一带一路”合作国家的硕士奖学金）"
    },
    "officialSourceUrl": "https://www.xjtlu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 Early Bird & PGRS batch cutoffs and GTA duty terms to verify on xjtlu.edu.cn.",
      "zh": "2027 年早鸟优惠与博士 PGRS 批次截止日期及助教要求以西浦官网公布为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap-zuel-study-in-zuel-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 1500,
    "stipendRangeNote": {
      "en": "Category A/Full: tuition + dorm + insurance + ~¥1,500–2,500/mo stipend; lower tiers offer full or partial tuition waivers",
      "zh": "A 类/全额档含免学费、宿舍、医保及约 ¥1,500–2,500/月生活补助；其余档位提供全额或部分学费减免"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual autumn admission cycle typically closing around May via iesmis.zuel.edu.cn",
      "zh": "秋季入学“留学中南大”奖学金常规于每年 5 月前后截止（iesmis.zuel.edu.cn）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Freshman & Current Student tracks)",
      "zh": "本科 / 硕士 / 博士（含新生奖学金与在校生奖学金）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to ZUEL degree programs",
      "zh": "报考中南财经政法大学学历项目的非中国籍公民"
    },
    "officialSourceUrl": "https://ies.zuel.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date and Category A–C stipend amounts to confirm on ies.zuel.edu.cn.",
      "zh": "2027 年具体申报截止时间及 A/B/C 各档补助标准以中南大国际教育学院当年通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-bda-bgs-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition, dorm subsidy, living stipend (select tiers) & comprehensive insurance",
      "zh": "依据《北京舞蹈学院来华留学生政府奖学金管理及实施办法》提供全额或部分学费、住宿、生活津贴及医保支持"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual evaluation following BDA Foreign Student Admission Guide & government scholarship rules",
      "zh": "依据北京舞蹈学院外国留学生招生指南及来华留学生政府奖学金办法按年评审"
    },
    "degreeScope": {
      "en": "Bachelor / Master & Dance Performance / Choreography Degree Programs",
      "zh": "本科及硕士（舞蹈表演、编导等相关学历项目）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens admitted through BDA international auditions and academic screening",
      "zh": "通过北京舞蹈学院国际学生专业考核与学业审核的非中国籍学生"
    },
    "officialSourceUrl": "https://international.bda.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 tier monetary breakdown and application deadline to confirm at international.bda.edu.cn.",
      "zh": "2027 年各奖学金档位金额及申请截止日期请于 international.bda.edu.cn 核实。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-bift-bgs-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class A covers 1-yr full tuition; Class B/C/D offer partial tuition waivers",
      "zh": "A 类一般覆盖一学年全额学费，B/C/D 类提供部分学费减免"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Submitted alongside BIFT degree admissions & annual evaluation (typically spring)",
      "zh": "随北京服装学院学历项目入学申请同步提交或参与年度评定（通常在春季）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Fashion, Art, Design & Engineering)",
      "zh": "本科 / 硕士 / 博士（服装设计、艺术及工程相关学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens holding valid foreign passports with portfolio/HSK eligibility",
      "zh": "持有效外国护照且满足作品集与汉语水平要求的非中国籍申请者"
    },
    "officialSourceUrl": "https://gjy.bift.edu.cn/zsxx/6e3639c5d7b04bb080a6cd4f9e1e1dcf.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 BGS closing date and Class B/C/D waiver percentages to confirm on gjy.bift.edu.cn.",
      "zh": "2027 年精确申请截止日及 B/C/D 类减免比例请以北服国际学院官网 gjy.bift.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-bigc-bgs-institutional-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Beijing Gov tuition waiver (~¥20,000/yr) + BIGC Scholarship dorm fee waiver (~¥19,000/yr)",
      "zh": "北京市政府奖学金约 ¥20,000/学年学费减免 + 北京印刷学院校级奖学金约 ¥19,000/学年住宿费减免"
    },
    "accommodation": "full",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Automatic merit consideration upon BIGC degree admission application (no separate form)",
      "zh": "提交北京印刷学院学历学位入学申请时自动纳入奖学金评审（无需单独申报）"
    },
    "degreeScope": {
      "en": "Bachelor & Master (Degree programs)",
      "zh": "本科及硕士学历项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants evaluated competitively on academic merit",
      "zh": "根据学术成绩择优评审的非中国籍学历项目申请者"
    },
    "officialSourceUrl": "https://sie.bigc.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 admission round cutoff and medical insurance inclusion to confirm on sie.bigc.edu.cn.",
      "zh": "2027 年入学轮次截止时间及医疗保险是否单列以 sie.bigc.edu.cn 最新说明为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-bnbu-international-freshman-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full (¥110k–¥132k/yr), 50%, or 30% tuition waiver + up to 4-yr Housing Waiver",
      "zh": "全免（¥11万–¥13.2万/学年）、50% 或 30% 学费减免，另可叠加最长 4 年住宿费减免"
    },
    "accommodation": "full",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated alongside BNBU degree admissions (typically autumn – spring)",
      "zh": "随北师港浸大本科学位入学申请同步评审（通常秋至春季）"
    },
    "degreeScope": {
      "en": "Bachelor (Full-time international degree entrants)",
      "zh": "本科（全日制国际生新生）"
    },
    "nationalityScope": {
      "en": "Foreign passport holders / non-Chinese international applicants meeting BNBU admission criteria",
      "zh": "符合北师港浸大本科录取条件的持外国护照国际申请者"
    },
    "officialSourceUrl": "https://ido.bnbu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 intake cutoff date and medical insurance coverage terms depend on annual IDO & admission notices.",
      "zh": "2027 年精确申请截止日及医疗保险安排以国际发展处与招生办当年简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-bua-international-bgs-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Beijing Gov Class A/B/C (tuition/housing) + BUA Scholarship (full/partial tuition after 1 yr study)",
      "zh": "北京市政府奖学金 A/B/C 类（学费及住宿支持）+ 北京农学院校级奖学金（在读满一年后按成绩评定全免或部分学费）"
    },
    "accommodation": "partial",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BGS open to incoming & current students annually; BUA institutional review after 1 academic year",
      "zh": "北京市政府奖学金按年度面向新生与在校生申报；校内奖学金在入读满一学年后按成绩评定"
    },
    "degreeScope": {
      "en": "Foundation / Bachelor / Master / Doctorate",
      "zh": "预科 / 本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting BUA academic and HSK proficiency standards",
      "zh": "符合北京农学院学历与汉语（HSK）要求的非中国籍学生"
    },
    "officialSourceUrl": "https://english.bua.edu.cn/lnternational_Students/Admission.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 BGS submission window and tiered tuition waiver rates to confirm with BUA International Office.",
      "zh": "2027 年北京市政府奖学金申报窗口及校内奖各档减免比例以北京农学院国际合作与交流处通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-bucm-bgs-freshman-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition waiver under Beijing Government Scholarship & BUCM Freshman tracks",
      "zh": "北京市外国留学生奖学金及北中医新生奖学金提供全额或部分学费减免"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Beijing Government / BUCM intake window typically runs Jan – Jun",
      "zh": "北京市政府及北中医校级新生奖学金年度窗口通常为 1 月至 6 月"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (TCM, Acupuncture, Chinese Materia Medica & allied programs)",
      "zh": "本科 / 硕士 / 博士（中医学、针灸推拿学、中药学等相关专业）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting BUCM language (HSK) and academic entrance requirements",
      "zh": "符合北京中医药大学汉语水平（HSK）及学业录取要求的非中国籍公民"
    },
    "officialSourceUrl": "https://iec.bucm.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 BGS quota, closing date, and dorm/insurance add-ons depend on annual IEC BUCM notice.",
      "zh": "2027 年名额分配、精确截止时间及住宿/医保配套以北京中医药大学国际学院当年公告为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-buct-presidential-bgs-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Presidential (PhD): full/tiered tuition, dorm, insurance & stipend; BGS: 1-yr or half-yr tuition waiver",
      "zh": "校长奖学金（博士）含全额或分档学费、宿舍、医保及生活补助；北京市政府奖学金减免 1 学年或半学年学费"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual BUCT online cycle typically closes around May – June via study.buct.edu.cn",
      "zh": "北京化工大学年度网申通常于 5 月至 6 月左右截止（通过 study.buct.edu.cn 提交）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) & non-degree tracks",
      "zh": "本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）及进修项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health not concurrently holding CSC scholarships",
      "zh": "身心健康且未同时获得中国政府奖学金（CSC）的非中国籍公民"
    },
    "officialSourceUrl": "https://en-sie.buct.edu.cn/main.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 closing date and Presidential PhD monthly stipend figure to confirm on en-sie.buct.edu.cn.",
      "zh": "2027 年精确截止日期及校长奖学金博士月生活费标准需在 en-sie.buct.edu.cn 当年简章复核。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-buu-bgs-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "1st Class covers 1-yr or 1-semester tuition; 2nd Class covers 50% tuition offset",
      "zh": "一等奖学金可抵扣一学年或一学期学费，二等奖学金一般对应半额学费减免"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually by BUU colleges & International Exchange Office per municipal/school rules",
      "zh": "依据《北京联合大学外国留学生奖学金管理暂行办法》由各二级学院及国际处按年度评审公示"
    },
    "degreeScope": {
      "en": "Bachelor & Chinese Language Programs",
      "zh": "本科及汉语言进修项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese students admitted to or enrolled at Beijing Union University in good standing",
      "zh": "获北京联合大学录取或在校就读且品学兼优的非中国籍国际学生"
    },
    "officialSourceUrl": "https://www.buu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 application deadline and college-level quota allocations to confirm via BUU International Office.",
      "zh": "2027 年具体申报截止日期及各学院名额分配以北京联合大学国际交流与合作处通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-cafa-bgs-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition remission under CAFA Beijing Municipal Government Scholarship rules",
      "zh": "按《中央美术学院北京市政府奖学金管理办法》提供全额或部分学费资助"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Reviewed during CAFA international admissions & annual merit evaluations (typically spring)",
      "zh": "随中央美术学院国际生招生及在校生年度评审同步开展（通常在春季）"
    },
    "degreeScope": {
      "en": "Foundation / Bachelor / Master / Doctorate in Fine Arts & Design",
      "zh": "美术与设计类预科 / 本科 / 硕士 / 博士项目"
    },
    "nationalityScope": {
      "en": "Foreign passport holders admitted to CAFA degree or foundation programs",
      "zh": "获中央美术学院学历或预科项目录取的外国籍国际学生"
    },
    "officialSourceUrl": "https://www.cafa.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 award tier amounts, application deadline, and housing/insurance terms to confirm via CAFA International Office.",
      "zh": "2027 年具体资助档位金额、截止日及住宿/医保细则请以央美留学生办公室最新简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-ccmu-bgs-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Beijing Foreign Students Scholarship covering full or partial tuition & living support per CCMU review",
      "zh": "北京市外国留学生奖学金，按首都医科大学评审办法提供全额或部分学费及生活补助支持"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual evaluation per CCMU International School notices (typically spring semester)",
      "zh": "按首都医科大学国际学院年度通知开展评审（通常在春季学期）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Clinical & Medical Sciences)",
      "zh": "本科 / 硕士 / 博士（临床医学及相关医药学科）"
    },
    "nationalityScope": {
      "en": "Enrolled or incoming self-funded non-Chinese medical students meeting CCMU merit criteria",
      "zh": "符合首都医科大学学业成绩要求的在读或拟入学非中国籍自费医学留学生"
    },
    "officialSourceUrl": "https://gjxy.ccmu.edu.cn/zsxx_8209/",
    "missingFieldsNote": {
      "en": "Exact 2027 application dates, tier breakdown, and first-year eligibility rules to confirm on gjxy.ccmu.edu.cn.",
      "zh": "2027 年申报时间、分档资助额及首学年参评资格以 gjxy.ccmu.edu.cn 最新通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-ccmusic-bgs-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition offset under Beijing Municipal Government Scholarship (BGS)",
      "zh": "北京市政府外国留学生奖学金提供的全额或部分学费抵扣/减免"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual evaluation alongside China Conservatory admissions & continuing-student review (spring)",
      "zh": "随中国音乐学院国际生招生及在校生年度评审同步实施（通常在春季）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate & Visiting Music Programs",
      "zh": "本科 / 硕士 / 博士及音乐进修项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens holding valid foreign passports meeting HSK & audition standards",
      "zh": "持有效外国护照且满足汉语水平与专业考核要求的非中国籍学生"
    },
    "officialSourceUrl": "https://gjjl.ccmusic.edu.cn/lxs/index.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 quota, tier amounts, and cutoff date to confirm with CCMUSIC International Exchange Office.",
      "zh": "2027 年名额数量、分档资助额及申报截止日需向中国音乐学院国际交流处核实。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-ccom-bgs-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Beijing Foreign Students tuition funding (up to 4 yrs degree; 1 yr visiting); priority for PhD & top MA/BA",
      "zh": "北京市外国留学生奖学金学费资助（学历生不超 4 学年、进修生不超 1 学年），优先向博士及优异硕博本科倾斜"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated alongside CCOM degree admission exams and annual department nominations",
      "zh": "结合中央音乐学院入学考试成绩（自费博士及优异硕本新生）与各系年度推荐同步评审"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate & Senior/General Visiting Scholars (Music)",
      "zh": "本科 / 硕士 / 博士及高级/普通进修生（音乐类专业）"
    },
    "nationalityScope": {
      "en": "Incoming self-funded degree entrants & enrolled foreign students at CCOM",
      "zh": "拟入读或已在中央音乐学院正式注册学习的外国留学生"
    },
    "officialSourceUrl": "https://liuxue.ccom.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 tier monetary breakdown and cutoff dates are published annually at liuxue.ccom.edu.cn.",
      "zh": "2027 年具体分档金额及申报时间节点以中央音乐学院留学生网年度通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-cjlu-zhejiang-freshmen-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "CJLU Freshmen (1st Class: 100% 1-yr tuition; 2nd/3rd tiers) & Zhejiang Gov Class A (PG) / Class B (UG)",
      "zh": "中量大新生奖（一等免 1 学年学费，另设二三等）及浙江省政府奖学金 A 类（研究生）/ B 类（本科生）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CJLU & Zhejiang Provincial application cycle typically runs Mar – Jun",
      "zh": "中国计量大学新生奖及浙江省政府奖学金年度申报周期通常为 3 月至 6 月"
    },
    "degreeScope": {
      "en": "Bachelor & Master / Postgraduate Degree Programs",
      "zh": "本科及硕士研究生学历项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree entrants meeting CJLU academic and IELTS/TOEFL/HSK benchmarks",
      "zh": "符合中国计量大学学历与语言（IELTS/TOEFL/HSK）标准的非中国籍新生"
    },
    "officialSourceUrl": "https://gjjyxy.cjlu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date, 2nd/3rd class percentages, and Zhejiang Gov RMB stipends to confirm on gjjyxy.cjlu.edu.cn.",
      "zh": "2027 年截止日期、新生二三等减免比例及省奖具体补助标准以 gjjyxy.cjlu.edu.cn 最新简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-cnu-bgs-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class A/B/C tiers covering full or partial tuition (with housing/stipend in higher tiers)",
      "zh": "分 A/B/C 等级资助，覆盖全额或部分学费（高档位另含住宿或生活补助）"
    },
    "accommodation": "partial",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual degree & Beijing Government Scholarship window typically runs Mar – Jun",
      "zh": "年度学历项目及北京市政府奖学金申报窗口通常为 3 月至 6 月"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) & language/foundation tracks",
      "zh": "本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）及语言预科项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens holding valid foreign passports and not holding competing gov awards",
      "zh": "持有效外国护照且未兼得其他中国政府同类奖学金的非中国籍公民"
    },
    "officialSourceUrl": "https://cie.cnu.edu.cn/lhlx/rxsq/index.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 CNU submission deadline and RMB living allowance per tier to confirm on cie.cnu.edu.cn.",
      "zh": "2027 年首都师范大学精确申报截止日期及各档具体补助金额请以 cie.cnu.edu.cn 通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-gdpu-institutional-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Institutional merit awards & tuition fee reductions for eligible GDPU degree/continuing students",
      "zh": "面向符合条件的新生及由语言转入学历项目的在读生提供校内奖学金及学费减免支持"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually per GDPU School of International Education admissions prospectus (spring – summer)",
      "zh": "依据广东药科大学国际教育学院年度招生简章于春夏季节评审"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Chinese Language Transition Students",
      "zh": "本科 / 硕士及汉语进修转学历项目国际学生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens enrolled or applying to GDPU degree programs in good academic standing",
      "zh": "在读或报考广东药科大学学历项目且学业表现优良的非中国籍学生"
    },
    "officialSourceUrl": "https://sie.gdpu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 institutional award amounts and application deadline vary by annual prospectus on sie.gdpu.edu.cn.",
      "zh": "2027 年校内奖学金具体资助金额与申请截止日期以 sie.gdpu.edu.cn 当年招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-gench-shanghai-government-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SGS Class A (tuition + dorm + stipend + insurance) and Class B (tuition + insurance) for eligible degree students",
      "zh": "上海市政府奖学金 A 类（免学费、宿舍、生活费及医保）与 B 类（免学费及综合医保）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring – early summer window via Study in Shanghai and Shanghai Jian Qiao University international admissions",
      "zh": "年度春季至初夏通过“留学上海”平台及上海建桥学院国际教育招生渠道同步申报"
    },
    "degreeScope": {
      "en": "Bachelor (full-time international undergraduate entrants)",
      "zh": "本科（全日制国际学历新生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting Shanghai Jian Qiao University entry and language requirements",
      "zh": "符合上海建桥学院入学与语言要求且身心健康的非中国籍公民"
    },
    "officialSourceUrl": "https://www.gench.edu.cn/lxsjy/list.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 deadline, quota allocation, and monthly stipend rate depend on the annual Study in Shanghai and GENCH notice.",
      "zh": "2027 年截止日期、当年资助名额及生活费标准以“留学上海”官网及建桥学院当年招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-hbu-president-hebei-gov-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "HBU President Scholarship & Hebei Provincial Gov Scholarship (tuition waiver + living/housing in top tiers)",
      "zh": "河北大学校长奖学金及河北省政府来华留学生奖学金（覆盖学费减免，高档位含住宿或生活资助）"
    },
    "accommodation": "partial",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual application window via HBU CIEE typically open spring – early summer",
      "zh": "通过河北大学国际交流与教育学院申报，年度窗口通常为春季至初夏"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Self-funded non-Chinese degree applicants and continuing students at Hebei University",
      "zh": "报考或就读河北大学学历项目的自费非中国籍优秀学生"
    },
    "officialSourceUrl": "https://ciee.hbu.edu.cn/en/home/list?did=6&pid=5",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date and RMB stipend tiers for Hebei Gov / HBU President awards to confirm on ciee.hbu.edu.cn.",
      "zh": "2027 年申报截止日及省奖/校长奖各档具体生活补助额度请以 ciee.hbu.edu.cn 简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-hzcu-international-student-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "HZCU Freshman & Outstanding Academic Achievement Scholarships alongside Zhejiang Provincial & Hangzhou Municipal Gov tracks",
      "zh": "涵盖浙大城市学院国际学生新生奖学金、学业优秀奖学金，并对接浙江省及杭州市政府来华留学生奖学金"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Freshman scholarships reviewed during spring/summer admission; academic achievement awards evaluated for enrolled students",
      "zh": "新生奖学金随春夏季入学申请同步评审；学业优秀奖学金面向在校注册国际学生按学年评定"
    },
    "degreeScope": {
      "en": "Bachelor (incoming freshmen and enrolled international undergraduates)",
      "zh": "本科（国际新生及在读本科学历生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens admitted to or enrolled in HZCU degree programs",
      "zh": "获浙大城市学院本科录取或在读的非中国籍国际学生"
    },
    "officialSourceUrl": "https://english.hzcu.edu.cn/info/1016/1239.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date and exact CNY waiver amounts (against ~¥18,000/yr UG reference tuition) to confirm via admission@hzcu.edu.cn.",
      "zh": "2027 年精确截止时间及各档减免额度（参考本科学费约 ¥18,000/学年）以官网最新招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-jiangnan-taihu-jiangsu-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Taihu Scholarship (self-funded merit), President Scholarship (tuition-exempt honor) & Jiangsu Gov Scholarship",
      "zh": "太湖奖学金（奖励优秀自费生）、校长奖学金（奖励免学费优等生）及留学江苏政府奖学金（本硕博分档资助）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "President & Taihu annual evaluation runs Sep – Oct; Jiangsu Gov follows provincial spring cycle",
      "zh": "校长奖学金与太湖奖学金每年 9–10 月评定；留学江苏政府奖学金按江苏省厅春季周期申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (plus Belt & Road Gong Tiecheng UG awards)",
      "zh": "本科 / 硕士 / 博士（另含面向“一带一路”本科生的龚铁城奖学金）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students at Jiangnan University (Taihu targets self-funded students)",
      "zh": "江南大学非中国籍学历国际学生（太湖奖学金专门面向自费在读生）"
    },
    "officialSourceUrl": "https://studyabroad.jiangnan.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 RMB tier amounts and provincial intake cutoff dates to confirm on studyabroad.jiangnan.edu.cn.",
      "zh": "2027 年各奖项具体人民币资助标准及省奖截止时间以 studyabroad.jiangnan.edu.cn 最新通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-jit-international-freshman-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Undergraduate freshman award referenced at ¥13,500; continuing students eligible for annual merit awards & Nanjing Gov track",
      "zh": "本科新生奖学金参考标准为 ¥13,500；次年起依据学年成绩与综合表现评选在校生奖学金，并可申报南京市政府奖学金"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring – summer intake via jit.at0086.cn/student; continuing awards reviewed annually after Year 1",
      "zh": "每年春夏季通过金陵科技学院来华留学生报名系统（jit.at0086.cn/student）申报；在校生奖学金按学年考评"
    },
    "degreeScope": {
      "en": "Bachelor (incoming international undergraduates & continuing students)",
      "zh": "本科（来华留学本科新生及在校生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens admitted to JIT degree programs in good standing",
      "zh": "获金陵科技学院本科录取且品学兼优的非中国籍公民"
    },
    "officialSourceUrl": "https://zsb.jit.edu.cn/c5/20260407/i1412.phtml",
    "missingFieldsNote": {
      "en": "Exact 2027 application cutoff and tier distribution for continuing years follow the annual JIT International Education College guide.",
      "zh": "2027 年精确申请截止日期及二年级起各档位评定名额以金陵科技学院国际教育学院当年招生简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-nacta-bgs-international-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class A: tuition + dorm + stipend + insurance; Class B: tuition + dorm + insurance; Class C: tuition + insurance",
      "zh": "A 类含学费、住宿、生活费及医保；B 类含学费、住宿及医保；C 类含学费及综合医疗保险"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Class A/B/C awards evaluated annually for incoming & current theatre-arts students",
      "zh": "分设 A/B/C 三类资助，面向新录取及在读戏曲专业国际学生按年评审"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40) & 1-yr Foundation/Visiting",
      "zh": "本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）及不超过 1 学年的预科/进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens holding valid foreign passports with artistic/academic merit",
      "zh": "持有效外国护照且具备优异戏曲艺术专业水平或学业成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://www.nacta.edu.cn/xwgg/zsxx/lxszs/11f444989cf341169e6ff5155b79c33d.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 application cutoff date and Class A RMB monthly stipend amount to confirm with NACTA.",
      "zh": "2027 年申报截止日及 A 类生活费具体月发金额以中国戏曲学院国际交流与合作处通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-nbt-international-student-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Year 1 Freshman Scholarship & Years 2–4 Excellence Scholarship (up to full tuition) + Ningbo Municipal Gov (non-stacking)",
      "zh": "含一年级国际新生奖学金及二至四年级优秀国际学生奖学金（最高全额档），可与宁波市政府奖学金参评（荣誉兼得、奖金就高）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Freshman award fixed in Admission Notice; continuing student review opens each September via School of International Education",
      "zh": "新生奖学金随《录取通知书》核定；老生优秀奖学金通常于每年 9 月开学初组织综合测评与公示"
    },
    "degreeScope": {
      "en": "Bachelor (Year 1 Freshman & Years 2–4 self-funded international degree students)",
      "zh": "本科（一年级新生及二至四年级学制内自费学历国际学生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens holding valid passports with zero tuition arrears or visa overstays and passing grades",
      "zh": "持有效外国护照、无签证逾期或欠费记录且各科成绩合格及以上的非中国籍学生"
    },
    "officialSourceUrl": "https://wyxy.nbt.edu.cn/gjjy2026/Study_at_NingboTech.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 freshman application deadline and tier-specific CNY payouts are confirmed per annual admission notice.",
      "zh": "2027 年新生网申具体截止时间及各档实发金额以浙大宁波理工学院国际教育学院当年简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-nbu-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "CSC full coverage (UG/PG) + Zhejiang Gov (Class A ~¥30,000/yr PG, Class B ~¥20,000/yr UG) + Ningbo Gov & NBU Freshman awards",
      "zh": "含 CSC 全额项目、浙江省政府奖学金（参考硕博 A 类约 ¥30,000/年、本科 B 类约 ¥20,000/年）、宁波市政府及宁大新生奖学金"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC/Zhejiang/Ningbo tracks open sequentially from winter through late spring via icnbu.nbu.edu.cn",
      "zh": "CSC、浙江省及宁波市政府与校级新生奖学金通常自冬季至次年春末陆续通过 icnbu.nbu.edu.cn 开放申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Non-degree Chinese Language (varies by track)",
      "zh": "本科 / 硕士 / 博士 / 中文进修（按不同奖学金类别适用）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting age limits (UG <30, Master <35, PhD <40) and HSK/IELTS requirements",
      "zh": "符合年龄上限（本科 <30 岁、硕士 <35 岁、博士 <40 岁）及相应语言成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://icnbu.nbu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoffs differ across CSC, Zhejiang Gov, Ningbo Gov, and NBU Freshman tracks; some provincial grants reimburse after tuition payment.",
      "zh": "2027 年各轨道截止日不同；部分省市政府奖学金采用先缴学费后评定返还/补助机制，详询 admissions@nbu.edu.cn。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-njit-international-freshman-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "NJIT International Freshman Scholarship & President Scholarship (plus Jiangsu Gov Scholarship eligibility from Year 2)",
      "zh": "南京工程学院来华留学生新生奖学金与校长奖学金（入读满一年后可按规定申报江苏省政府奖学金）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Submitted alongside degree admission via njit.at0086.cn during the annual spring – summer intake window",
      "zh": "在年度春夏季招生窗口通过 njit.at0086.cn 网申系统提交入学申请时同步提交奖学金申请表"
    },
    "degreeScope": {
      "en": "Bachelor & Master (incoming international degree students)",
      "zh": "本科及硕士（来华学历新生及在读优秀生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting NJIT academic and language admission standards",
      "zh": "身心健康且符合南京工程学院学历与语言录取标准的非中国籍公民"
    },
    "officialSourceUrl": "https://soe.njit.edu.cn/en/Scholarships.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 submission cutoff and tier-by-tier tuition/living fee waiver amounts to confirm on soe.njit.edu.cn.",
      "zh": "2027 年具体申报截止日期及各奖学金等级具体减免额度以南京工程学院海外教育学院最新办法为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-nua-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Type B (Agency 10331): full tuition + dorm + insurance + ¥3,000–¥3,500/mo; Jiangsu Gov & Nanjing Gov tiers also offered",
      "zh": "CSC B 类（机构代码 10331）全免学费、住宿、医保并含硕士 ¥3,000/博士 ¥3,500 月生活费；另设江苏省及南京市政府奖学金"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B typically Nov – Mar; Jiangsu & Nanjing Government tracks follow annual spring municipal/provincial notices",
      "zh": "CSC 高水平研究生通常 11 月至次年 3 月申报；江苏省及南京市政府奖学金按当年春季通知执行"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (CSC Type B for Master & PhD; Gov tracks span UG & PG)",
      "zh": "本科 / 硕士 / 博士（CSC B 类面向硕博，省市政府项目覆盖本硕博）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting NUA artistic portfolio/audition and CSC/provincial academic criteria",
      "zh": "符合南京艺术学院专业作品集考核及各级奖学金学历、年龄与语言要求的非中国籍公民"
    },
    "officialSourceUrl": "https://gjy.nua.edu.cn/890/listm.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 CSC Type B pre-admission cutoff and provincial/municipal quota rules to confirm with NUA School of International Education.",
      "zh": "2027 年南艺 CSC B 类预录取截止日及省市奖学金名额以南京艺术学院国际教育学院当年公告为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-sdju-shanghai-government-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SGS Class A: tuition + dorm + living stipend + insurance; Class B: tuition + insurance (subject to annual review)",
      "zh": "上海市政府奖学金 A 类含学费、住宿、生活费及医保；B 类含学费及综合医保（均须参加年度评审）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring – summer cycle (typically Mar – Jun) via SDJU portal and Study in Shanghai platform",
      "zh": "年度春季至夏季开放申报（通常 3 月至 6 月），须同步通过上电机网申及“留学上海”平台填报"
    },
    "degreeScope": {
      "en": "Bachelor & Master (incoming and continuing international degree students)",
      "zh": "本科及硕士（来华学历新生及通过年审的在校国际学生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting SDJU academic and HSK/English entry standards",
      "zh": "身心健康且符合上海电机学院学历与语言录取标准的非中国籍公民"
    },
    "officialSourceUrl": "https://ies.sdju.edu.cn/8725/",
    "missingFieldsNote": {
      "en": "Exact 2027 closing date and monthly SGS Class A stipend benchmark are published annually by Shanghai Municipal Education Commission and SDJU.",
      "zh": "2027 年精确截止日期及 A 类月生活补助标准以当年上海市教委及上海电机学院国际教育学院通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-shcm-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SHCM Class A (full tuition + dorm + insurance + stipend), Class B (tuition + insurance), Class C (merit award) + SGS & CSC tracks",
      "zh": "上音校级 A 类（免学费、宿舍、医保及补贴）、B 类（免学费及医保）、C 类（在校优等生奖励）及助学金，并衔接上海市政府与 CSC"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual admission & scholarship window runs autumn through spring with music audition/portfolio review",
      "zh": "年度申报随上海音乐学院国际教育学院招考周期（秋至春季）推进，需提交演奏/演唱等专业作品材料"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Exchange (Class A/B/C & SGS/CSC tracks)",
      "zh": "本科 / 硕士 / 博士 / 交换生（按校级 A/B/C 类及政府奖学金分轨适用）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting SHCM musical audition and academic qualification rules",
      "zh": "符合上海音乐学院专业作品与面试要求、持有效外国护照的非中国籍学生"
    },
    "officialSourceUrl": "https://www.shcmusic.edu.cn/1659/",
    "missingFieldsNote": {
      "en": "Exact 2027 audition dates, Class A/B/C quota, and monthly stipend figures are published in the annual SHCM CIE guide.",
      "zh": "2027 年专业考核日期、校级各等名额及月度补贴额度以当年上海音乐学院国际教育学院简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-sspu-international-student-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered university awards (Class 1/2/3 & Freshman Scholarship) plus SGS Class B tuition/insurance channel",
      "zh": "设校级外国留学生奖学金（一/二/三等）、新生奖学金，并可申报上海市政府奖学金 B 类通道"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Freshman awards reviewed with spring/summer admission; continuing student awards assessed each autumn",
      "zh": "新生奖学金随春夏季入学申请同步评定，在校生奖学金通常于每年秋季学期开展年度评审公示"
    },
    "degreeScope": {
      "en": "Bachelor & Master (incoming freshmen and enrolled international students)",
      "zh": "本科及硕士（来华留学新生及在校国际学生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens admitted to SSPU degree programs with strong academic and attendance records",
      "zh": "获上海第二工业大学学历项目录取且学业、考勤表现优良的非中国籍公民"
    },
    "officialSourceUrl": "https://lxs.sspu.edu.cn/zsxx/list.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date and tiered CNY award amounts are announced in SSPU International Students Office annual notices.",
      "zh": "2027 年具体申报截止日期及校级各等级具体金额以二工大外国留学生事务办公室当年公告为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-sues-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SUES Scholarship: full/partial tuition + insurance; SGS Class A adds dorm & monthly stipend (Class B covers tuition + insurance)",
      "zh": "校级奖学金含全额/部分学费及医保；上海市政府奖学金 A 类另含住宿及月生活费，B 类含学费及医保"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual admission & scholarship window via SUES online portal (typically spring – early summer); annual review required",
      "zh": "每年随上海工程技术大学来华留学生网申同步开放（通常春至初夏），须参加年度评审"
    },
    "degreeScope": {
      "en": "Bachelor & Master (Chinese-taught and English-taught tracks)",
      "zh": "本科及硕士项目（覆盖中文授课及全英文授课项目）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting SUES degree entry and language rules (HSK 4 >= 180 for SGS tracks)",
      "zh": "符合上工程学历录取及语言标准的非中国籍申请者（申报政府奖学金通常需 HSK 4 级 180 分及以上）"
    },
    "officialSourceUrl": "https://infopub.sues.edu.cn/zwhzbx/",
    "missingFieldsNote": {
      "en": "Exact 2027 deadline, SGS quota split, and partial-tuition ratios depend on the annual SUES CIE guide.",
      "zh": "2027 年精确申报截止日、政府奖学金名额及校级部分减免比例以当年国际教育学院简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-sumhs-shanghai-gov-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "SGS Class A: tuition + dorm + insurance + ¥2,500/mo (BA); Class B: tuition + insurance",
      "zh": "上海市政府奖学金 A 类含全免学费、住宿、医保及本科 ¥2,500/月生活费；B 类含学费及综合医疗保险"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Study in Shanghai / SUMHS SGS window typically opens Feb – Apr",
      "zh": "每年通常于 2 月至 4 月通过“留学上海”平台及上海健康医学院国际教育学院窗口申报"
    },
    "degreeScope": {
      "en": "Bachelor (Clinical, Nursing, Biomedical Engineering & Health Sciences)",
      "zh": "本科（临床医学、护理学、生物医学工程及健康科学相关专业）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting HSK (typically HSK 4+) and health-sciences entry criteria",
      "zh": "符合汉语水平（通常 HSK 4 级及以上）及医学健康类入学要求的非中国籍公民"
    },
    "officialSourceUrl": "https://iec.sumhs.edu.cn/lxszs/list.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 SGS spring submission deadline to confirm on iec.sumhs.edu.cn and Study in Shanghai.",
      "zh": "2027 年上海市政府奖学金精确网申截止时间请以 iec.sumhs.edu.cn 及“留学上海”公告为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-sus-president-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SUS President Scholarship Full (tuition + dorm + living allowance + insurance) & Partial tiers + Shanghai Government Scholarship",
      "zh": "上海体育大学校长奖学金设全额档（学费、宿舍、生活费及综合医保）与部分档，并衔接上海市政府奖学金 A/B 类"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring cycle via admission.sus.edu.cn (SGS applicants also register on Study in Shanghai)",
      "zh": "每年春季通过上海体育大学国际学生在线申请系统（admission.sus.edu.cn）开放申报（政府奖须同步填报“留学上海”）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士学历项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens (UG <=25, Master <=30–35, PhD <=40) with HSK 5+ or IELTS 6.5 / TOEFL 80+ (flexible for elite athletes)",
      "zh": "非中国籍公民（参考年龄本科 <=25、硕士 <=30–35、博士 <=40 岁），中文授课需 HSK 5 级以上、英文授课需雅思 6.5/托福 80+（高水平运动员可适当放宽）"
    },
    "officialSourceUrl": "https://admission.sus.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date and monthly CNY stipend figure for the President Scholarship full tier to confirm on admission.sus.edu.cn.",
      "zh": "2027 年精确截止日期及校长奖学金全额档具体月生活费金额以 admission.sus.edu.cn 最新简章为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-utibet-csc-silk-road-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "CSC Bilateral & Silk Road programs administered at Project 211 Tibet University (full tuition, dorm, insurance & CSC stipend)",
      "zh": "211/双一流高校西藏大学承接的中国政府奖学金国别双边及丝绸之路等专项（涵盖学费、住宿、医保及生活补助）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Bilateral CSC track follows sending-country embassy deadlines (typically Jan – Mar); Silk Road/institutional tracks per annual notice",
      "zh": "国别双边项目按驻外使馆或派出机构年度时间（通常 1–3 月）申报，具体接收计划由西藏大学交流合作处发布"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Non-degree Chinese & Tibetan Language (per annual CSC quota)",
      "zh": "本科 / 硕士 / 博士 / 语言进修生（具体开放层次以当年西藏大学国际生招生简章为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC eligibility and Tibet University health/altitude-adaptation rules",
      "zh": "符合中国政府奖学金申请条件及西藏大学入学体检与高原适应要求的非中国籍公民"
    },
    "officialSourceUrl": "https://gjc.utibet.edu.cn/info/1061/1441.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 quota availability for Silk Road vs Bilateral tracks and Tibetan-language study stipends to confirm with utibet.edu.cn.",
      "zh": "2027 年丝绸之路专项或国别双边具体年度接收名额及各学历层次月补助以西藏大学交流合作处最新通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-wku-international-merit-graduate-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "UG Full (GPA >= 3.5 or TOEFL >= 98 / IELTS >= 7.0) & Half (GPA >= 3.0) tuition waivers; PG Full/Half + GTA/GRA; Zhejiang Gov",
      "zh": "本科新生全免/半免学费（GPA >= 3.5/3.0 或雅思 >= 7.0/6.5 等可续 4 年）；研究生设全免/半免及 GTA/GRA 助研助教，另衔接浙江省政府奖学金"
    },
    "accommodation": "partial",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual fall admission & scholarship consideration typically runs through Jun 30 at admission.wku.edu.cn",
      "zh": "秋季入学新生及研究生奖学金通常随入学申请同步评审，往年截止参考为 6 月 30 日"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士项目"
    },
    "nationalityScope": {
      "en": "International / non-Chinese incoming students meeting WKU GPA and English proficiency benchmarks",
      "zh": "符合温州肯恩大学绩点与英语水平标准的国际新生及研究生（本科可按年审续奖至多 4 年）"
    },
    "officialSourceUrl": "https://admission.wku.edu.cn/en/internationalstudents",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff date, graduate dorm waiver eligibility, and GTA/GRA monthly stipend figures to confirm via globaladmissions@wku.edu.cn.",
      "zh": "2027 年精确截止日期、研究生住宿减免名额及助研助教津贴标准请向 globaladmissions@wku.edu.cn 核实。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-ybu-jilin-government-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Jilin Provincial Government (Changbai Mountain) Scholarship & CSC tracks covering tuition, campus dorm, insurance & living allowance",
      "zh": "吉林省政府外国留学生奖学金（长白山奖学金）及延边大学 CSC 通道，通常覆盖学费、校内住宿、综合医保及基本生活津贴"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring cycle via YBU International Exchange & Cooperation Office (liuxue.ybu.edu.cn) per Jilin Education Department notice",
      "zh": "每年春季按吉林省教育厅通知由延边大学国际交流合作处留学生管理科（liuxue.ybu.edu.cn）组织评审与报送"
    },
    "degreeScope": {
      "en": "Bachelor & Master (Jilin Gov priority for Master <35 with HSK); CSC covers PG",
      "zh": "本科及硕士（吉林省政府项目常见面向 35 岁以下硕士新生及学历生；CSC 覆盖研究生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens in good health meeting YBU HSK, study-plan (>=800 chars), and recommendation requirements",
      "zh": "身心健康且符合延边大学 HSK、800 字以上学习计划及两封副教授以上推荐信要求的非中国籍公民"
    },
    "officialSourceUrl": "https://liuxue.ybu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 Jilin Provincial submission cutoff and monthly CNY stipend benchmark depend on the annual provincial notice.",
      "zh": "2027 年吉林省政府奖学金精确截止日期及各学历月度生活费标准以当年吉林省教育厅及延边大学通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-zjsru-zhejiang-government-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Zhejiang Provincial Gov Scholarship (Class B UG ¥20,000/yr benchmark; Class C language/special) + university merit awards",
      "zh": "浙江省政府来华留学生奖学金（参考标准：本科 B 类约 ¥20,000/年，另有 C 类进修/专项）及校内国际生评优资助"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Administered annually by ZJSRU College of International Education alongside provincial allocation notices",
      "zh": "由浙江树人学院国际教育学院根据浙江省教育厅年度通知组织申报、考勤审核与公示"
    },
    "degreeScope": {
      "en": "Bachelor & Long-term Chinese Language programs",
      "zh": "本科及长期汉语进修项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting ZJSRU admission, attendance, and academic integrity requirements",
      "zh": "符合浙江树人学院录取、出勤率及学术诚信考核标准的非中国籍学生"
    },
    "officialSourceUrl": "https://english.zjsru.edu.cn/Admissions/Programs_for_International_Students/Undergraduate_Program.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 submission cutoff and Zhejiang Gov Class B/C quota at ZJSRU depend on annual provincial allocation.",
      "zh": "2027 年具体申报截止时间及该校省政府奖学金 B/C 类配额以当年省教育厅及学校公告为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-gap2-zwu-zhejiang-ningbo-government-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Zhejiang Provincial Gov & Ningbo Municipal Gov Scholarships supporting tuition waivers or fixed grants",
      "zh": "涵盖浙江省政府来华留学生奖学金与宁波市政府来华留学生奖学金，提供学费减免或定额资助"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual provincial/municipal selection organized by ZWU International College (typically spring – early autumn)",
      "zh": "由浙江万里学院国际学院按浙江省教育厅及宁波市当年文件组织推荐与评审（通常春至初秋）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Long-term Language (per annual provincial & municipal quota)",
      "zh": "本科 / 硕士 / 长期进修生（具体资助层次以当年省市下达文件为准）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens studying at or admitted to ZWU meeting academic, attendance, and HSK rules",
      "zh": "在浙江万里学院就读或获录取、学业与考勤良好且符合汉语水平要求的非中国籍学生"
    },
    "officialSourceUrl": "https://gjjl.zwu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 closing date and per-tier CNY disbursement depend on annual Zhejiang and Ningbo government allocations.",
      "zh": "2027 年精确申报截止日及各档资助金额以浙江省及宁波市当年下达名额与万里学院通知为准。"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-ne-dalian-municipal-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Dalian Municipal Government Scholarship (tuition offset or annual living grant via Dalian hosts)",
      "zh": "大连市政府外国留学生奖学金（由在连高校提供学费减免或生活补助）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring municipal nomination (Mar – May; verify on Dalian university portals)",
      "zh": "年度春季市级推荐评审（一般 3–5 月，以大连高校官网为准）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese students studying in Dalian",
      "zh": "在大连高校攻读学位的非中国籍国际学生"
    },
    "officialSourceUrl": "https://sie.dlut.edu.cn/English.htm",
    "missingFieldsNote": {
      "en": "2027 Dalian municipal quota and RMB tiers confirmed through participating Dalian universities",
      "zh": "2027 年大连市名额与资助金额通过省/市承办高校渠道发布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-ne-fujian-government-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual provincial award benchmarks: BA ¥30k–¥35k · MA ¥40k · PhD ¥50k/yr (offsets tuition)",
      "zh": "省定年度资助参考：本科 ¥30,000–¥35,000 · 硕士 ¥40,000 · 博士 ¥50,000/年"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Fujian spring cycle (typically Mar – Jun via host university)",
      "zh": "福建省政府奖学金年度春季评审（通常 3–6 月经省内高校申报）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students admitted to Fujian universities",
      "zh": "被福建省内高校录取或推荐的非中国籍学历生"
    },
    "officialSourceUrl": "https://oce.fzu.edu.cn/info/1025/7987.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 closing date and whether host adds dorm/stipend vary by university",
      "zh": "2027 年具体截止日期及是否配套住宿补贴因省内高校而异"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-ne-hangzhou-municipal-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Hangzhou Municipal tuition/living grant allocated via participating Hangzhou universities",
      "zh": "杭州市政府来杭留学生奖学金（通过杭州市内承办高校评审发放资助）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring municipal nomination alongside Hangzhou university admissions",
      "zh": "随在杭高校年度春季及新生录取周期同步评审"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students admitted to Hangzhou universities",
      "zh": "被杭州市内高校录取的非中国籍优秀学历生"
    },
    "officialSourceUrl": "https://www.zju.edu.cn/english/",
    "missingFieldsNote": {
      "en": "Exact 2027 RMB tier amounts and submission dates announced per participating Hangzhou host",
      "zh": "2027 年具体人民币资助档位与申报截止日由在杭各高校公布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-ne-heilongjiang-provincial-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered tuition waiver & living support allocated by host universities in Heilongjiang",
      "zh": "黑龙江省政府奖学金：由省内承办高校按学历与成绩评定学费及生活补助"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Heilongjiang spring review (typically Mar – May via host university)",
      "zh": "黑龙江省政府奖学金年度春季评审（通常 3–5 月经在黑高校申报）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students at designated Heilongjiang universities",
      "zh": "就读或拟报考黑龙江省指定高校的非中国籍学历生"
    },
    "officialSourceUrl": "https://gjxy.neau.edu.cn/lxdn.htm",
    "missingFieldsNote": {
      "en": "2027 exact RMB stipend tiers and deadline pending Heilongjiang Education Dept. allocation",
      "zh": "2027 年度具体分档人民币金额与截止日待省教育厅及各高校公布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-ne-jilin-provincial-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 1700,
    "stipendRangeNote": {
      "en": "Jilin Provincial Gov graduate standard: Tuition + Dorm + Insurance + ~¥1,700/mo (MA ref)",
      "zh": "吉林省政府来华留学生奖学金：免学费 + 住宿 + 医保 + 月生活费（硕士参考 ¥1,700/月）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Jilin provincial spring window (reference Apr – Jun)",
      "zh": "吉林省政府奖学金年度春季申报（参考每年 4–6 月）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (plus eligible UG tracks)",
      "zh": "硕士 / 博士研究生（含部分高校本科项目）"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants admitted to designated Jilin universities",
      "zh": "被吉林省指定高校录取的非中国籍学生"
    },
    "officialSourceUrl": "https://cie.neepu.edu.cn/info/1159/1079.htm",
    "missingFieldsNote": {
      "en": "2027 exact closing date and doctoral stipend figure to confirm on target Jilin university portal",
      "zh": "2027 年具体截止日及博士档生活费标准须向吉林省目标高校确认"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-ne-nanjing-municipal-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Reference municipal tiers: PhD/MA ¥20,000/yr · BA ¥10,000/yr · Non-degree ¥5,000/sem",
      "zh": "南京市政府奖学金参考标准：硕博 ¥20,000/年 · 本科 ¥10,000/年 · 进修 ¥5,000/学期"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Nanjing municipal spring window (typically Apr – Jun via host university)",
      "zh": "南京市政府奖学金年度春季评审（通常 4–6 月经在宁高校申报）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Non-degree",
      "zh": "本科 / 硕士 / 博士 / 进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese students admitted to Nanjing universities (non-CSC)",
      "zh": "被南京高校录取且未同时获 CSC 等全额政府奖学金的非中国籍学生"
    },
    "officialSourceUrl": "https://www.nju.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Exact 2027 quota and cutoff date set individually by each Nanjing university",
      "zh": "2027 年具体名额与校内截止日期以南京各高校国际学院通知为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-ne-qingdao-municipal-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Qingdao Municipal & partner-port/sister-city tuition & stipend support via host universities",
      "zh": "青岛市政府外国留学生奖学金（通过驻青高校提供学费减免或年度补助）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring review alongside Qingdao host university admissions (Mar – May)",
      "zh": "随驻青高校年度春季招生评审（通常 3–5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students at Qingdao universities",
      "zh": "报考或就读于青岛高校的非中国籍学历生"
    },
    "officialSourceUrl": "https://istudy.qdu.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 municipal allocation tiers and closing dates published by each Qingdao university",
      "zh": "2027 年度资助标准与申请截止日由驻青各高校分别公布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-ne-suzhou-municipal-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Suzhou Municipal Scholarship: targeted tuition & talent grant at Suzhou-based institutions",
      "zh": "苏州市外国留学生政府奖学金（针对在苏高校的学费及人才激励补助）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring municipal evaluation via Suzhou host universities (Mar – May)",
      "zh": "每年春季经苏州市内承办高校推荐评审（通常 3–5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students at Suzhou universities",
      "zh": "在苏州市高校攻读学位的非中国籍学生"
    },
    "officialSourceUrl": "https://oversea.suda.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 award amounts and closing dates vary by Suzhou host university",
      "zh": "2027 年度具体金额与校内申请截止日期以各驻苏高校公告为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-ne-xiamen-municipal-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Xiamen municipal / Tan Kah Kee support tiers (tuition offset or annual stipend via XMU)",
      "zh": "厦门市及陈嘉庚相关来华留学资助项目（按年度通知减免学费或发放补助）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Check annual XMU & Xiamen municipal spring notices (program status varies by cycle)",
      "zh": "关注厦大及厦门市年度春季通知（部分专项按年度开放或调整）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese students (including Maritime Silk Road / Chinese-heritage tracks)",
      "zh": "非中国籍学生（含海丝沿线及华裔专项通道，视当期简章而定）"
    },
    "officialSourceUrl": "https://admissions.xmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 active track availability and RMB amounts directly on admissions.xmu.edu.cn",
      "zh": "2027 年度具体开放子项与资助金额须在厦门大学招生网核实"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-guangxi-asean": {
    "tuition": "full",
    "stipendCnyPerMonth": 2000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + Stipend: ¥1,000 (BA) / ¥1,500 (MA) / ¥2,000 (PhD)/mo",
      "zh": "全免学费 + 免费宿舍 + 综合医保 + 月生活费：本科 ¥1,000 / 硕士 ¥1,500 / 博士 ¥2,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring ASEAN intake across Guangxi universities (typically Jan – Apr)",
      "zh": "广西各接收高校年度春季东盟专项招生期（通常 1 月至 4 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士学历生"
    },
    "nationalityScope": {
      "en": "Citizens of ASEAN member states meeting Guangxi Gov health & academic rules",
      "zh": "符合广西政府奖学金条件的东盟十国国籍申请人"
    },
    "officialSourceUrl": "https://gjxy.gxu.edu.cn/gjxy_en/",
    "missingFieldsNote": {
      "en": "Exact 2027 closing date set individually by Guangxi host universities",
      "zh": "2027 年具体申报截止日由广西大学、广西师大等承办高校各自发布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-guangzhou-sister-city": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Guangzhou Municipal & Sister-City university support (tuition/grant tiers by host)",
      "zh": "广州国际友城大学联盟及市级来穗交流资助（含学费减免或项目津贴，依高校核定）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring/autumn exchange & degree nomination via Guangzhou host universities",
      "zh": "依托广州友城大学联盟高校按春/秋两季国际交流与学位项目推荐评审"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Exchange (GISU partner tracks)",
      "zh": "本科 / 硕士 / 校际交换生（友城高校合作通道）"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants from Guangzhou international sister cities & partner campuses",
      "zh": "来自广州市国际友城及友好合作院校的非中国籍申请人"
    },
    "officialSourceUrl": "https://english.gzhu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 RMB allowance and quota vary by Guangzhou host institution notice",
      "zh": "2027 年度具体资助金额、宿舍配额及截止日期由各驻穗联盟高校另行公布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-guizhou-government": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Guizhou Gov tiers: ¥10k–¥20k/yr standard grant OR full tuition+dorm+monthly stipend track",
      "zh": "贵州省外国留学生奖学金：常规标准 ¥10,000–¥20,000/年，或专项全额资助路线"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring provincial intake across Guizhou universities (typically Mar – May)",
      "zh": "贵州省高校年度春季申报周期（通常每年 3 月至 5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / ASEAN Track",
      "zh": "本科 / 硕士 / 博士 / 东盟专项"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students at Guizhou universities (priority to ASEAN & neighbors)",
      "zh": "在贵州高校就读的非中国籍国际学生（含东盟国家倾斜名额）"
    },
    "officialSourceUrl": "https://www.gzu.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 exact deadline and split between full vs. fixed-sum tiers pending Guizhou host notice",
      "zh": "2027 年具体截止日及全额/定额两类标准适用专业以贵州各高校新通知为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-hainan-government": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Hainan Provincial standard: ¥20,000 (BA) / ¥23,000 (MA) / ¥25,000 (PhD) per year",
      "zh": "海南省政府国际学生奖学金标准：本科 ¥20,000/年 · 硕士 ¥23,000/年 · 博士 ¥25,000/年"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring provincial window at Hainan universities (typically Mar – May)",
      "zh": "海南省高校年度春季申报周期（通常 3 月至 5 月，参考往年 5 月中下旬）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士学历生"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants admitted to Hainan universities",
      "zh": "被海南省内高校录取的非中国籍学历国际学生"
    },
    "officialSourceUrl": "https://sie.hainanu.edu.cn/",
    "missingFieldsNote": {
      "en": "Covers registration, tuition, textbooks & insurance up to annual cap; 2027 cutoff TBD",
      "zh": "按标准定额用于冲抵注册费、学费、教材及保险等；2027 精确截止日待公布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-henan-government": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Henan Provincial standard: ¥15,000 (BA) / ¥30,000 (MA) / ¥40,000 (PhD) per year",
      "zh": "河南省外国留学生政府奖学金标准：本科 ¥15,000/年 · 硕士 ¥30,000/年 · 博士 ¥40,000/年"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring Henan provincial intake (typically Mar – May)",
      "zh": "河南省政府奖学金年度春季申报期（通常 3 月至 5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Visiting Scholar",
      "zh": "本科 / 硕士 / 博士 / 进修生（进修每学期 ¥5,000）"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants to Henan host universities without overlapping gov awards",
      "zh": "报考河南省内高校且未兼得其他政府奖学金的非中国籍学生"
    },
    "officialSourceUrl": "https://international.zzu.edu.cn/",
    "missingFieldsNote": {
      "en": "Tuition/dorm offset split and 2027 cutoff depend on Henan host university rules",
      "zh": "学费住宿统筹冲抵方式及 2027 具体截止日以河南各接收高校简章为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-ningxia-government": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Ningxia Gov local award: Tuition+Dorm+Insurance waiver + monthly living allowance",
      "zh": "宁夏回族自治区政府奖学金：通常免学费、住宿费与医保，并按学历分档发生活费"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring regional nomination via Ningxia universities (typically Feb – May)",
      "zh": "宁夏高校年度春季自治区奖学金申报窗口（通常 2 月至 5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士学历生"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants admitted to Ningxia host universities",
      "zh": "被宁夏回族自治区内高校录取的非中国籍学历国际学生"
    },
    "officialSourceUrl": "https://www.nxu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 monthly CNY living-allowance tier and cutoff pending Ningxia host notice",
      "zh": "2027 年月生活费具体标准（如 ¥1,300–¥3,500 档位）与截止日以校方通知为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-shenzhen-universiade": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual Shenzhen Universiade grant: ¥30,000 (BA) / ¥35,000 (MA) / ¥40,000 (PhD)",
      "zh": "深圳市大运留学基金会标准：本科 ¥30,000/年 · 硕士 ¥35,000/年 · 博士 ¥40,000/年"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Shenzhen municipal selection window: Apr – Jun (verify 2027)",
      "zh": "深圳市年度遴选窗口：通常 4 月至 6 月（以大运基金会及深大官网通知为准）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士学历生"
    },
    "nationalityScope": {
      "en": "Non-Chinese full-time degree students enrolled at Shenzhen universities",
      "zh": "在深圳市属及驻深高校全日制就读的非中国籍学历国际学生"
    },
    "officialSourceUrl": "https://lxs.szu.edu.cn/info/1168/8627.htm",
    "missingFieldsNote": {
      "en": "2027 Foundation selection notice and campus quota released each spring",
      "zh": "2027 年度具体遴选时间与各校配额于每年春季由深圳大运留学基金会公布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-sichuan-government": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Sichuan Gov standard: ¥20,000 (BA) / ¥25,000 (MA) / ¥30,000 (PhD) · ¥10,000 non-degree",
      "zh": "四川省政府标准：本科 ¥20,000/年 · 硕士 ¥25,000/年 · 博士 ¥30,000/年 · 进修 ¥10,000/年"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring nomination at Sichuan universities (typically Mar – May)",
      "zh": "四川省高校年度春季评审申报（通常每年 3 月至 5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Long-term Language",
      "zh": "本科 / 硕士 / 博士 / 长期汉语言进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese students studying in Sichuan without overlapping Chinese gov grants",
      "zh": "在川高校就读且未同时享受其他中国政府奖学金的非中国籍学生"
    },
    "officialSourceUrl": "https://en.scu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 campus submission deadline varies by Sichuan host university",
      "zh": "2027 年度校内材料提交截止日期因四川各高校安排而异"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-xian-belt-and-road": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Xi’an B&R standard: ¥15,000 (BA) / ¥20,000 (MA) / ¥25,000 (PhD)/yr · ¥1,000/mo lang",
      "zh": "西安市“一带一路”标准：本 ¥15,000 / 硕 ¥20,000 / 博 ¥25,000/年 · 语言生 ¥1,000/月"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Xi’an municipal cycle across host campuses (typically Mar – May)",
      "zh": "西安市在陕高校年度春季申报周期（通常 3 月至 5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Long-term Language",
      "zh": "本科 / 硕士 / 博士 / 长期进修生"
    },
    "nationalityScope": {
      "en": "Citizens of Belt & Road partner countries admitted to Xi’an universities",
      "zh": "被西安市高校录取的“一带一路”共建国家外籍学生"
    },
    "officialSourceUrl": "https://en.nwpu.edu.cn/",
    "missingFieldsNote": {
      "en": "First-year focus with annual merit renewal; exact 2027 dates vary by Xi’an university",
      "zh": "一般重点资助首年并逐年复评；2027 截止日以西安各接收高校公告为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-xinjiang-government": {
    "tuition": "full",
    "stipendCnyPerMonth": 1500,
    "stipendRangeNote": {
      "en": "Full tuition+Dorm+Insurance + Monthly stipend: ¥1,000 (BA) / ¥1,220 (MA) / ¥1,500 (PhD)",
      "zh": "免注册费、学费与校内住宿 + 综合医保 + 月生活费：本科 ¥1,000 / 硕士 ¥1,220 / 博士 ¥1,500"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring neighboring-country intake at Xinjiang universities (typically Mar – May)",
      "zh": "新疆高校年度春季周边国家留学生奖学金申报窗口（通常 3 月至 5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士学历生"
    },
    "nationalityScope": {
      "en": "Citizens of China’s neighboring countries (Central/South Asia etc.) in Xinjiang",
      "zh": "面向中亚、南亚等周边国家来疆留学的非中国籍优秀学生"
    },
    "officialSourceUrl": "https://www.xju.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 closing date and Confucius Institute recommendation rules per Xinjiang host",
      "zh": "2027 年度具体截止日及孔子学院/友好院校推荐细则以新疆各高校简章为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-prov-sw-yunnan-government": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full Yunnan Gov package: Tuition + Dorm + Insurance + Living (~¥35k–¥45k/yr eq.)",
      "zh": "云南省政府全额奖学金：含学费、校内住宿、医保及生活费（综合年标准约 ¥3.5万–¥4.5万）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring Yunnan provincial cycle (typically Jan – Apr)",
      "zh": "云南省政府奖学金年度春季申报期（通常每年 1 月至 4 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Preparatory",
      "zh": "本科 / 硕士 / 博士 / 预科及进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens (with priority to South/Southeast Asian neighbors) in Yunnan",
      "zh": "符合云南省政府奖学金条件（重点面向周边国家）的非中国籍学生"
    },
    "officialSourceUrl": "https://www.ynu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 application cutoff and per-campus living allowance pending 2027 notices",
      "zh": "2027 年度各在滇高校具体截止日期与生活费明细待新简章公布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-spec-bfsu-iclt-one-year-language": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + ¥2,500/mo + Comprehensive medical insurance",
      "zh": "免学费 + 校内宿舍 + ¥2,500/月生活费 + 综合医疗保险"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Fall (Sep) intake: ~May 15 · Spring (Mar) intake: ~Oct 31",
      "zh": "秋季入学约 5 月 15 日截止 · 春季入学约 10 月 31 日截止"
    },
    "degreeScope": {
      "en": "One-Year Chinese Language & Literature Study (BFSU ICLT)",
      "zh": "一学年汉语言文学/中文研修项目（北京外国语大学 ICLT）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 with recommending institution endorsement",
      "zh": "16–35 周岁且由推荐机构审核推荐的非中国籍中文学习者"
    },
    "officialSourceUrl": "https://osao.bfsu.edu.cn/info/2462/6812.htm",
    "missingFieldsNote": {
      "en": "2027 exact May/Oct batch dates and dual-system requirements pending osao.bfsu.edu.cn",
      "zh": "2027 年度精确批次日及校内双系统填报要求待北外留学生办公室发布"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-spec-blcu-iclt-one-year-language": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + ¥2,500/mo + Comprehensive medical insurance",
      "zh": "免学费 + 校内宿舍 + ¥2,500/月生活费 + 综合医疗保险"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Fall (Sep) intake: ~May 15 · Spring (Mar) intake: ~Oct 31",
      "zh": "秋季（9 月入学）约 5 月 15 日截止 · 春季（3 月入学）约 10 月 31 日截止"
    },
    "degreeScope": {
      "en": "One-Year Chinese Language Study (BLCU CLEC/ICLT)",
      "zh": "一学年中文研修项目（北京语言大学国际中文教师奖学金）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 meeting HSK Level 3+ benchmarks",
      "zh": "16–35 周岁具备相应 HSK 三级及以上成绩的非中国籍学生"
    },
    "officialSourceUrl": "https://admission.blcu.edu.cn/en/2026/0303/c1148a3044/page.htm",
    "missingFieldsNote": {
      "en": "Confirm exact 2027 Sep intake closing day & HSKK thresholds on admission.blcu.edu.cn",
      "zh": "2027 年 9 月入学批次精确截止日及 HSKK 分数要求以北语招生网更新为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-spec-brics-fudan-summer-school": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Program fee waiver / scholarship support per Fudan BRICS Development Inst. call",
      "zh": "复旦大学 BRICS 研究中心按当期简章提供学费减免或专项参会资助"
    },
    "accommodation": "partial",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual summer session call typically opens spring (Mar–May)",
      "zh": "上海暑期学校 BRICS 项目通常每年春季（3–5 月）开放报名"
    },
    "degreeScope": {
      "en": "Short-term Summer Program (Undergraduate / Graduate / Young Researchers)",
      "zh": "短期暑期学术项目（面向本科生 / 研究生及青年学者）"
    },
    "nationalityScope": {
      "en": "Citizens/students from BRICS & BRICS+ partner nations",
      "zh": "金砖国家及“金砖+”伙伴国高校在读学生与青年研究人员"
    },
    "officialSourceUrl": "https://fddi.fudan.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 Shanghai Summer School BRICS dates and lodging subsidy confirmed each spring",
      "zh": "2027 年暑期具体开班时间、住宿补贴及截止日以复旦发展研究院春季公告为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-spec-cupb-belt-road-energy-silk-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Silk Road: Tuition+Dorm+¥2,500(UG)/¥3,000(MA)/¥3,500(PhD)/mo+Ins",
      "zh": "CSC 丝绸之路全奖：免学费住宿 + 本 ¥2,500 / 硕 ¥3,000 / 博 ¥3,500/月 + 医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Dual CSC (11414) + CUPB portal: PG ~May 30 · UG ~Jun 15 (apply early)",
      "zh": "须同步填报 CSC（代码 11414）与石大系统：硕博约 5 月 30 日 · 本科约 6 月 15 日"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Petroleum, Energy & Chemical Engineering)",
      "zh": "本科 / 硕士 / 博士（石油天然气、能源与化学工程等优势学科）"
    },
    "nationalityScope": {
      "en": "Citizens of Belt and Road partner countries applying to CUPB",
      "zh": "报考中国石油大学（北京）的“一带一路”沿线国家留学生"
    },
    "officialSourceUrl": "https://www.cup.edu.cn/overseas/",
    "missingFieldsNote": {
      "en": "Exact 2027 Silk Road quota and May/June cutoff pending CUPB Overseas portal update",
      "zh": "2027 年度丝绸之路专项名额及精确截止日待中国石油大学（北京）官网更新"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-spec-ecnu-iclt-one-year-language": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + ¥2,500/mo + Comprehensive medical insurance",
      "zh": "免学费 + 校内宿舍 + ¥2,500/月生活费 + 综合医疗保险"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15",
      "zh": "遵循 CLEC 批次：春季约 10 月 31 日 · 秋季约 4 月中 / 5 月中"
    },
    "degreeScope": {
      "en": "One-Year / One-Semester Chinese Language Study (ECNU ICLT)",
      "zh": "一学年 / 一学期中文进修项目（华东师范大学国际中文教师奖学金）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 meeting ECNU & CLEC HSK rules",
      "zh": "16–35 周岁符合华东师大与 CLEC 汉语成绩要求的非中国籍学生"
    },
    "officialSourceUrl": "https://lxs.ecnu.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Verify 2027 ECNU host quota and exact May cutoff on lxs.ecnu.edu.cn",
      "zh": "2027 年度华东师大接收名额与 5 月精确截止日请以 lxs.ecnu.edu.cn 为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-spec-ncepu-belt-road-power-engineering": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC-CUP (10054): Tuition+Dorm+¥3,000(MA)/¥3,500(PhD)/mo+Insurance",
      "zh": "CSC 高水平/高校研究生（10054）：免学费住宿 + 硕 ¥3,000 / 博 ¥3,500/月 + 医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CSC Type B / SCO Energy graduate window (~Jan–Mar)",
      "zh": "年度 CSC Type B 及上合组织能源方向研究生窗口（一般 1–3 月）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Electrical Engineering, Renewable Energy & Power Systems)",
      "zh": "硕士 / 博士（电气工程、新能源与电力系统等能源特色方向）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens (incl. Belt & Road / SCO partner tracks, Agency 10054)",
      "zh": "非中国籍硕博申请人（含“一带一路”与上合能源专项，代码 10054）"
    },
    "officialSourceUrl": "https://studyatncepu.ncepu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 NCEPU CSC pre-admission cutoff and SCO energy seats at studyatncepu.ncepu.edu.cn",
      "zh": "2027 年华北电力大学预录取截止日及上合能源名额请以官网公告为准"
    },
    "verifiedAt": "2026-12-28"
  },
  "exp-spec-shnu-iclt-mtcsol-master": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + ¥3,000/mo (MTCSOL Master std) + Insurance",
      "zh": "免学费 + 校内宿舍 + ¥3,000/月（国际中文教育硕士标准）+ 综合医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CLEC degree batch typically closes ~May 15 (verify 2027)",
      "zh": "学历项目通常每年 5 月 15 日前后截止（2027 简章待上师大更新）"
    },
    "degreeScope": {
      "en": "Master of Teaching Chinese to Speakers of Other Languages (MTCSOL)",
      "zh": "国际中文教育专业硕士（MTCSOL，上海师范大学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese bachelor holders aged ≤35 (teachers ≤45) with HSK 5+",
      "zh": "35 周岁以下（在职教师 45 岁）具备本科学历及 HSK 5 级以上非中国籍考生"
    },
    "officialSourceUrl": "https://iao.shnu.edu.cn/ec/35/c20435a846901/page.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 MTCSOL interview schedule and exact closing date on iao.shnu.edu.cn",
      "zh": "2027 届国际中文教育硕士面试安排及网申截止日以上海师大官网公布为准"
    },
    "verifiedAt": "2026-12-28"
  }
}
