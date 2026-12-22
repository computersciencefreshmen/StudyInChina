import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  "schol-sm2027-bjut-csc-engineering": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dormitory + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC Type B)",
      "zh": "免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC B 类）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 cutoff TBC)",
      "zh": "CSC B 类高水平研究生项目通常于 1–3 月申报（2027 年精确截止日待官网确认）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · AI, Computer Science & Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 人工智能、计算机与工程学科"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying via CSC Agency 10005 and BJUT portal",
      "zh": "通过 CSC 机构代码 10005 及北工大系统申报的非中国籍公民"
    },
    "officialSourceUrl": "https://isa.bjut.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CSC Type B eligible STEM majors and final closing date on isa.bjut.edu.cn.",
      "zh": "2027 年 CSC B 类可报理工专业清单与最终截止日期请以北工大国际学院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-buct-chemical-materials-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition waiver (¥20,000/yr bachelor tuition equivalent) for eligible incoming STEM entrants",
      "zh": "按评审等第减免全额或部分学费（本科参考学费基准约 ¥20,000/年）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Undergraduate & master entry scholarship reviews run Feb – Jun (2027 cutoff TBC)",
      "zh": "本硕新生奖学金随入学申请于 2–6 月评审（2027 年精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master · Chemical Engineering, Materials & Bioengineering",
      "zh": "本科 / 硕士 · 化学工程、材料科学与生物工程方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants meeting BUCT academic and language standards",
      "zh": "达到北京化工大学学术与语言准入条件的非中国籍学历新生"
    },
    "officialSourceUrl": "https://en-sie.buct.edu.cn/main.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 freshman waiver tiers, renewal GPA rules, and cutoff on en-sie.buct.edu.cn.",
      "zh": "2027 年新生减免档位、续评绩点及申请截止日请以北化国际教育学院公告为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-ncut-smart-engineering-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered first-year tuition waiver or BGS-linked fee reduction for incoming engineering students (amount TBC)",
      "zh": "面向工科新生的分档首年学费减免或北京市政府奖学金联动资助（具体额度待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "NCUT international admissions & freshman award review runs Mar – Jun (2027 cutoff TBC)",
      "zh": "北方工业大学国际生招生与新生奖学金评审于 3–6 月进行（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master · Automation, Robotics, Computer Science & Civil Engineering",
      "zh": "本科 / 硕士 · 自动化、机器人、计算机与土木工程方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree candidates applying to NCUT engineering tracks",
      "zh": "申请北方工业大学工科及智能制造方向学位项目的非中国籍新生"
    },
    "officialSourceUrl": "https://en.ncut.edu.cn/Admissions1/Undergraduate.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 freshman tuition waiver percentages and CSCA/HSK rules on en.ncut.edu.cn.",
      "zh": "2027 年新生学费减免比例及语言或入学测试要求请以北方工大招生官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-cumtb-energy-safety-bgs": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition waiver under Beijing Government Scholarship tiers for CUMTB STEM degree students",
      "zh": "按北京市外国留学生奖学金分档减免全额或部分学费"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CUMTB tuition-scholarship evaluation typically closes Apr – Jun (2027 cutoff TBC)",
      "zh": "中国矿大（北京）学费奖学金通常于 4–6 月完成年度评定（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Energy, Safety Engineering & Geomechanics",
      "zh": "本科 / 硕士 / 博士 · 能源、安全工程与岩土力学方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese students admitted to or enrolled in CUMTB full-time degree programs",
      "zh": "获中国矿业大学（北京）全日制学历项目录取或在读的非中国籍学生"
    },
    "officialSourceUrl": "https://international.cumtb.edu.cn/lxs/zsxx_jz_.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 BGS quota allocation and degree-level tuition caps on international.cumtb.edu.cn.",
      "zh": "2027 年名额分配与各学历层次学费减免上限请以矿大（北京）国际处公告为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-hebut-electrical-csc": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dormitory + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC Type B)",
      "zh": "免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC B 类）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC High-Level Postgraduate window typically runs Jan – Mar (2027 cutoff TBC)",
      "zh": "CSC 高水平研究生项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Electrical, Mechanical & Chemical Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 电气工程、机械与化学工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese postgraduate applicants meeting CSC Type B and HEBUT supervisor requirements",
      "zh": "符合 CSC B 类条件及河北工大导师接收要求的非中国籍硕博申请人"
    },
    "officialSourceUrl": "https://eweb.hebut.edu.cn/admission/InternationalStudents/CI/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 CSC agency quota and English-taught engineering tracks on eweb.hebut.edu.cn.",
      "zh": "2027 年 CSC 指标与全英文工科专业目录请以河北工业大学国际教育学院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-tyut-clean-energy-materials": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or 50% tuition waiver tiers under TYUT institutional STEM merit review (amount varies by rank)",
      "zh": "太原理工大学校级理工卓越资助：按评定等第提供全额或 50% 学费减免"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "TYUT annual international scholarship cycle typically closes Mar – May (2027 cutoff TBC)",
      "zh": "太原理工大学国际学生奖学金通常于 3–5 月评审（2027 截止日待公布）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Clean Coal, Materials & Information Engineering",
      "zh": "本科 / 硕士 / 博士 · 清洁能源化工、材料与信息工程方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree candidates applying to Taiyuan University of Technology",
      "zh": "申请太原理工大学全日制理工科本硕博项目的非中国籍学生"
    },
    "officialSourceUrl": "https://ciee.tyut.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 half/full tuition quota and renewal rules on ciee.tyut.edu.cn.",
      "zh": "2027 年全额与半额学费减免名额及续评条件请以太原理工国际教育交流学院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-sau-aerospace-csc": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dormitory + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC Agency 10143)",
      "zh": "免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC 代码 10143）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC High-Level Postgraduate window runs Jan – Mar ahead of autumn entry (2027 cutoff TBC)",
      "zh": "CSC 高水平研究生项目通常于 1–3 月面向秋季入学申报（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Aeronautical, Aerospace & UAV Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 航空宇航与无人机工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese STEM graduates applying via CSC Agency 10143 and SAU International Education College",
      "zh": "通过 CSC 代码 10143 及沈航国际教育学院申报的非中国籍理工科毕业生"
    },
    "officialSourceUrl": "https://en.sau.edu.cn/Admission/Programs/Undergraduate_Programs.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 CSC graduate aerospace majors and 800-word proposal guidelines on en.sau.edu.cn.",
      "zh": "2027 年航空宇航硕博可报专业及研究计划具体要求请以沈阳航空航天大学官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-njupt-ict-ai-excellence": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Special PhD tier (tuition waiver + monthly allowance) & General tiers (partial/full tuition waiver; RMB TBC)",
      "zh": "博士专项奖学金（免学费并配发月度生活津贴）及普通等第学费减免（具体标准待公布）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "NJUPT international degree & freshman scholarship review runs Feb – Jun (2027 cutoff TBC)",
      "zh": "南京邮电大学国际学历生及新生奖学金通常于 2–6 月评审（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · ICT, Communications, AI & IoT Engineering",
      "zh": "本科 / 硕士 / 博士 · 信息通信、人工智能与物联网工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants and enrolled students in NJUPT ICT and AI tracks",
      "zh": "获南京邮电大学信息通信与人工智能相关学位项目录取或在读的非中国籍学生"
    },
    "officialSourceUrl": "https://overseas.njupt.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 doctoral monthly stipend figure and general-tier tuition rates on overseas.njupt.edu.cn.",
      "zh": "2027 年博士专项月度津贴数额及普通等第减免比例请以南邮海外教育学院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-njtech-chemical-csc-grad": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dormitory + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC postgraduate std)",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC 研究生标准）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Postgraduate CSC & chemical-biotech research intake runs Jan – Apr (2027 cutoff TBC)",
      "zh": "南京工业大学研究生 CSC 及化工生物技术方向申报通常于 1–4 月开展（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Chemical Engineering, Materials & Biotechnology",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 化学工程、材料科学与生物技术"
    },
    "nationalityScope": {
      "en": "Non-Chinese postgraduate applicants admitted to NJTech key engineering schools",
      "zh": "申请南京工业大学化工、材料及生物工程优势学科的非中国籍硕博申请人"
    },
    "officialSourceUrl": "https://coe.njtech.edu.cn/info/1027/2719.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 postgraduate CSC quota and English-taught advisor list on coe.njtech.edu.cn.",
      "zh": "2027 年研究生 CSC 招生名额及全英文导师名单请以南工大海外教育学院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-jiangnan-food-biotech-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Comprehensive new-student award covering full or partial tuition and/or dorm by tier (exact RMB TBC)",
      "zh": "江南大学新生综合奖学金：按等第覆盖全额或部分学费及住宿资助（具体标准待公布）"
    },
    "accommodation": "partial",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Jiangnan new-student scholarship review runs Feb – May (2027 cutoff TBC)",
      "zh": "江南大学来华留学新生奖学金评审通常于 2–5 月进行（2027 年精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Food Science, Fermentation & AI Engineering",
      "zh": "本科 / 硕士 / 博士 · 食品科学与工程、发酵生物技术及智能制造"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to Jiangnan University",
      "zh": "获江南大学全日制本硕博项目录取的非中国籍新生"
    },
    "officialSourceUrl": "https://studyabroad.jiangnan.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 freshman comprehensive award tiers and application window on studyabroad.jiangnan.edu.cn.",
      "zh": "2027 年新生奖学金具体档位及网申截止日请以江南大学国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-hdu-ai-electronics-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Type A (Graduate) & Type B (Undergraduate) annual merit prizes across 1st/2nd/3rd class tiers (RMB TBC)",
      "zh": "杭电校级常规奖学金（A 类研究生 / B 类本科生一二三等年度学业奖励，具体金额以当年公布为准）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual merit scholarship evaluation conducted each academic year after spring results (2027 TBC)",
      "zh": "每学年按学业成绩与综合表现开展年度评定（2027 年评定日程待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Computer Science, AI & Electronic Information",
      "zh": "本科 / 硕士 / 博士 · 计算机科学、人工智能与电子信息工程"
    },
    "nationalityScope": {
      "en": "Enrolled non-Chinese full-time degree students at Hangzhou Dianzi University",
      "zh": "杭州电子科技大学在读全日制非中国籍学历生"
    },
    "officialSourceUrl": "https://en.hdu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Type A/B prize amounts and GPA cutoff on HDU international education portal.",
      "zh": "2027 年 A/B 类奖学金具体奖金标准及绩点排名门槛请以杭电国际教育学院通知为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-guet-electronic-ai-csc": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dormitory + Insurance + CSC monthly stipend (¥2,500 UG / ¥3,000 Master / ¥3,500 PhD)",
      "zh": "免学费 + 校内住宿 + 综合医保 + CSC 月度生活费（本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC & GUET electronic-engineering degree scholarship cycles run Jan – May (2027 cutoff TBC)",
      "zh": "桂林电子科技大学 CSC 及电子信息学位项目申报通常于 1–5 月进行（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Electronic Information, Robotics & AI",
      "zh": "本科 / 硕士 / 博士 · 电子信息、智能机器人与人工智能方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants meeting GUET academic and CSCA/language requirements",
      "zh": "符合桂电学术准入及测试/语言要求的非中国籍学历申请人"
    },
    "officialSourceUrl": "https://www.guet.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CSC quota, CSCA test rules for undergraduates, and closing date on guet.edu.cn.",
      "zh": "2027 年 CSC 招生名额、本科入学测试要求及截止时间请以桂林电子科技大学官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-usst-optical-medtech-csc": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dormitory + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC Type B)",
      "zh": "免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC B 类）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Type B High-Level Postgraduate window typically runs Jan – Mar (2027 cutoff TBC)",
      "zh": "CSC B 类高水平研究生申报窗口通常为 1–3 月（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Optical Engineering, Medical Devices & Power Systems",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 光学工程、医疗器械工程与能源动力"
    },
    "nationalityScope": {
      "en": "Non-Chinese postgraduate applicants applying to USST under CSC Type B",
      "zh": "符合 CSC B 类条件并申报上海理工大学优势工科的硕博非中国籍申请人"
    },
    "officialSourceUrl": "https://www.usst.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CSC agency code, eligible optical/medtech labs, and deadline on isoe.usst.edu.cn.",
      "zh": "2027 年 CSC 项目代码、光学与医疗器械方向导师及截止日请以上海理工国际教育学院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-sdju-smart-manufacturing": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Class 1 (100% first-year tuition waiver) / Class 2 (partial tuition waiver for engineering & design)",
      "zh": "一等减免首年全额学费 / 二等按工科及设计类专业标准减免部分首年学费"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SDJU international undergraduate admission & tuition-waiver review runs Mar – Jun (2027 TBC)",
      "zh": "上海电机学院国际本科招生与新生学费减免评审于 3–6 月开展（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor · Electrical Engineering, Mechanical Manufacturing & Software",
      "zh": "本科 · 电气工程、智能制造与软件工程方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming undergraduate students admitted to Shanghai DianJi University",
      "zh": "获上海电机学院全日制本科录取的非中国籍国际新生"
    },
    "officialSourceUrl": "https://ies.sdju.edu.cn/8725/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Class 1/2 waiver quotas and major-specific tuition rates on ies.sdju.edu.cn.",
      "zh": "2027 年一二等学费减免名额及分专业学费标准请以上海电机学院国际教育学院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-njit-power-automation-freshman": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "1st-level (tuition + dorm + insurance + living allowance) & 2nd/3rd-level partial first-year awards",
      "zh": "一等覆盖首年学费、住宿、医保及生活补助；二三等按档减免部分学费或住宿费"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "NJIT freshman scholarship selection runs Mar – Jun alongside intake offers (2027 cutoff TBC)",
      "zh": "南京工程学院新生奖学金随入学录取于 3–6 月评审（2027 年精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master · Power Engineering, Automation & Intelligent Manufacturing",
      "zh": "本科 / 硕士 · 电力工程、自动化与智能制造方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants submitting the NJIT Freshman Scholarship form",
      "zh": "提交南京工程学院新生奖学金申请表的非中国籍本硕学历新生"
    },
    "officialSourceUrl": "https://www.njit.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 monthly stipend figure for 1st-level freshmen and cutoff on njit.edu.cn.",
      "zh": "2027 年一等新生奖学金具体月度生活费标准及截止日期请以南京工程学院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-jit-software-smart-city": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Institutional & Jiangsu-linked tuition waiver tiers for incoming applied-STEM undergraduates (amount TBC)",
      "zh": "面向应用型工科本科新生的校级及省级联动分档学费减免（具体标准待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "JIT undergraduate international admissions & scholarship window runs Mar – Jun (2027 TBC)",
      "zh": "金陵科技学院国际本科招生与奖学金评定于 3–6 月进行（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor · Software Engineering, Smart City Tech & Mechanical Automation",
      "zh": "本科 · 软件工程、智慧城市技术与机械自动化方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese undergraduate entrants admitted to Jinling Institute of Technology",
      "zh": "获金陵科技学院全日制本科学历项目录取的非中国籍新生"
    },
    "officialSourceUrl": "https://zsb.jit.edu.cn/c5/20260407/i1412.phtml",
    "missingFieldsNote": {
      "en": "Confirm 2027 tuition waiver percentages and renewal rules on iec.jit.edu.cn.",
      "zh": "2027 年学费减免比例与续评绩点要求请以金陵科技学院国际教育学院公告为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-njfu-csc-biomaterials": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dormitory + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC Type B)",
      "zh": "免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC B 类）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC High-Level Postgraduate window typically runs Jan – Mar (2027 cutoff TBC)",
      "zh": "CSC 高水平研究生项目通常于 1–3 月申报（2027 年精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Forestry Bio-Materials, Chemical & Ecology Engineering",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 林产化学加工、生物质材料与生态工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese STEM graduates applying to NJFU under CSC High-Level Postgraduate track",
      "zh": "符合 CSC 高水平研究生申报条件并申请南林大理工科的硕博非中国籍学生"
    },
    "officialSourceUrl": "https://iec.njfu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CSC graduate majors and supervisor pre-acceptance rules on iec.njfu.edu.cn.",
      "zh": "2027 年 CSC 硕博专业目录及导师预接收要求请以南京林业大学国教院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-zstu-materials-textile-president": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "ZSTU President & Freshmen Scholarship tiers (full/partial tuition waiver & annual merit grants; RMB TBC)",
      "zh": "浙理工校长奖学金与新生奖学金（按等第提供全额/部分学费减免及年度优秀资助）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "ZSTU international freshman & president award applications run Feb – May (2027 cutoff TBC)",
      "zh": "浙江理工大学新生及校长奖学金通常于 2–5 月申报评审（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Materials Science, Robotics & Smart Textiles",
      "zh": "本科 / 硕士 / 博士 · 材料科学、智能机器人与现代纺织工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants to Zhejiang Sci-Tech University",
      "zh": "申请浙江理工大学全日制理工科本硕博学位项目的非中国籍新生"
    },
    "officialSourceUrl": "https://admission.zstu.edu.cn/en",
    "missingFieldsNote": {
      "en": "Confirm 2027 President & Freshmen award tiers and deadlines on admission.zstu.edu.cn.",
      "zh": "2027 年校长与新生奖学金具体档位及截止日期请以浙理工国际招生官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-ccmu-clinical-mbbs-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition waiver for high-achieving international MBBS and clinical medicine students",
      "zh": "面向优异国际临床医学及 MBBS 学生的全额或分档学费减免"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CCMU clinical admissions and annual merit scholarship review run Mar – Jun (2027 cutoff TBC)",
      "zh": "首都医科大学国际临床医学招生与年度学业评审于 3–6 月开展（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine & Surgery",
      "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学与外科学方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese international medical students admitted to or enrolled at Capital Medical University",
      "zh": "获首都医科大学录取或在读的优秀非中国籍临床医学及医学相关专业学生"
    },
    "officialSourceUrl": "https://gjxy.ccmu.edu.cn/zsxx_8209/",
    "missingFieldsNote": {
      "en": "Confirm 2027 MBBS tuition-waiver quota and continuing-student GPA rules on gjxy.ccmu.edu.cn.",
      "zh": "2027 年 MBBS 学费减免名额及在读学业续评标准请以首医国际学院招生页为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-wmu-clinical-grad-csc": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "WMU Graduate Scholarship & CSC track: tuition waiver + up to ¥3,000/mo doctoral stipend",
      "zh": "温州医科大学研究生奖学金及 CSC 通道：减免学费，博士最高可享 ¥3,000/月生活津贴"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "WMU postgraduate medical scholarship cycle runs Jan – Apr (2027 cutoff TBC)",
      "zh": "温医大国际硕士与博士研究生奖学金申报窗口通常为 1–4 月（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Clinical Medicine, Ophthalmology & Optometry",
      "zh": "硕士 / 博士 · 临床医学、眼科学及视光学方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical graduates admitted to Wenzhou Medical University postgraduate tracks",
      "zh": "获温州医科大学硕博临床与医学研究项目录取的非中国籍毕业生"
    },
    "officialSourceUrl": "https://sis.wmu.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Master stipend level, dormitory rules, and cutoff on sis.wmu.edu.cn.",
      "zh": "2027 年硕士津贴标准、住宿安排及申请截止日期请以温医大国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-xzhmu-mbbs-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First, Second & Third-class first-year tuition/merit awards for incoming MBBS & Nursing freshmen",
      "zh": "来华留学本科新生一、二、三等奖学金（按等第提供首年学费减免或定额补助）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "XZMU MBBS freshman scholarship review runs Mar – Jul alongside admissions (2027 cutoff TBC)",
      "zh": "徐州医科大学 MBBS 及护理本科新生奖学金随招生录取于 3–7 月评定（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS / Nursing) · English-Taught Clinical Medicine",
      "zh": "本科（MBBS / 护理学） · 全英文临床医学专业"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming undergraduates with strong high-school STEM/biology grades",
      "zh": "高中数理化生基础优异的非中国籍临床医学及护理本科新生"
    },
    "officialSourceUrl": "https://gjjy.xzhmu.edu.cn/info/1010/2412.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 1st/2nd/3rd-class RMB amounts and English proficiency rules on gjjy.xzhmu.edu.cn.",
      "zh": "2027 年新生一二三等奖具体金额及语言成绩要求请以徐医大国教院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-hebmu-clinical-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First, Second & Third-class institutional grants for incoming medical degree freshmen (RMB TBC)",
      "zh": "河北医科大学国际学生新生奖学金（分一、二、三等给予首年分档学费或资金补助）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "HEBMU international medical admission & freshman grant cycle runs Feb – Jun (2027 cutoff TBC)",
      "zh": "河北医科大学国际医学招生与新生奖学金评审于 2–6 月进行（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine & Basic Medical Sciences",
      "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学与基础医学"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming students admitted to Hebei Medical University degree tracks",
      "zh": "获河北医科大学本硕博医学学位项目录取的非中国籍新生"
    },
    "officialSourceUrl": "https://iec.hebmu.edu.cn/a/2026/01/14/947C4F29558A4E94BFE84686CB048026.html",
    "missingFieldsNote": {
      "en": "Confirm 2027 freshman award amounts per tier and MBBS intake quota on iec.hebmu.edu.cn.",
      "zh": "2027 年新生各等第资助金额及 MBBS 招生名额请以河北医大国际教育学院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-cmu-clinical-silk-road": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dormitory + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC Silk Road / Bilateral)",
      "zh": "免学费 + 住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC 丝绸之路或双边项目）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CMU Silk Road & CSC medical postgraduate application window runs Jan – Mar (2027 cutoff TBC)",
      "zh": "中国医科大学丝绸之路及 CSC 医学硕博项目通常于 1–3 月申报（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Clinical Medicine, Oncology & Medical Imaging",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 临床医学、肿瘤学与医学影像"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical graduates from Silk Road partner countries and CSC-eligible regions",
      "zh": "符合丝绸之路及 CSC 招生条件的共建国家及国际医学毕业生"
    },
    "officialSourceUrl": "https://www.cmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road clinical specialties and closing date on cmu.edu.cn/intleduschool.",
      "zh": "2027 年丝绸之路医学可报专科方向与最终截止日期请以中国医大国际教育学院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-dmu-clinical-comprehensive": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Term-by-term DMU Comprehensive Quality & Individual merit awards for enrolled clinical/MBBS students",
      "zh": "大连医科大学在读国际生综合素质及单项奖学金（按学期学业表现评定分档奖金）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated term-by-term for registered DMU medical students (2027 cycle dates TBC)",
      "zh": "面向在读医学生按学期开展综合考评与奖学金评定（2027 学年时间待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine & Stomatology",
      "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学与口腔医学"
    },
    "nationalityScope": {
      "en": "Registered self-funded non-Chinese medical students in good academic standing at DMU",
      "zh": "大连医科大学在籍且成绩优良的自费非中国籍医学学历生"
    },
    "officialSourceUrl": "https://www.dmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 semester GPA ranking thresholds and award sums on iec.dmu.edu.cn.",
      "zh": "2027 年各学期绩点排名门槛及奖学金发放标准请以大医国际教育学院公告为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-tmu-clinical-freshman-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "TMU institutional newcomer entry & clinical merit support for international MBBS/postgraduate tracks",
      "zh": "天津医科大学校级新生及临床医学学业优秀资助（具体减免或奖励标准待公布）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "TMU international medical admissions and merit review run Feb – Jun (2027 cutoff TBC)",
      "zh": "天津医科大学国际医学招生与校级奖学金评审于 2–6 月进行（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine, Oncology & Immunology",
      "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学、肿瘤学与免疫学"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical candidates admitted to Tianjin Medical University",
      "zh": "获天津医科大学临床医学及生物医学项目录取的非中国籍学生"
    },
    "officialSourceUrl": "https://www.tmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 institutional award amounts and MBBS scholarship eligibility on tmu.edu.cn.",
      "zh": "2027 年校级奖学金具体额度及 MBBS 新生参评细则请以天津医大国际学院公告为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-sumhs-clinical-medtech": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SGS-aligned full/partial tuition & insurance support for clinical medicine and medtech tracks",
      "zh": "对标上海市政府奖学金标准，为临床医学与健康医疗器械方向提供学费及医保支持"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Shanghai health-sciences international intake & SGS window runs Feb – Apr (2027 cutoff TBC)",
      "zh": "上海健康医学院国际招生与市奖学金申报窗口通常为 2–4 月（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor · Clinical Medicine, Medical Imaging Technology & Rehabilitation",
      "zh": "本科 · 临床医学、医学影像技术与康复治疗学"
    },
    "nationalityScope": {
      "en": "Non-Chinese undergraduate applicants admitted to Shanghai University of Medicine & Health Sciences",
      "zh": "获上海健康医学院全日制本科医学及医工方向录取的非中国籍学生"
    },
    "officialSourceUrl": "https://iec.sumhs.edu.cn/lxszs/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 SGS Class A/B quota for clinical & medtech majors on iec.sumhs.edu.cn.",
      "zh": "2027 年临床与医技专业可申请奖学金名额及截止日请以上海健康医学院国教院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-syphu-pharmaceutical-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SYPHU institutional excellence scholarship for foreign degree students in pharmacy & clinical pharmacy",
      "zh": "沈阳药科大学校级来华留学生奖学金：面向药学及临床药学学位生提供分档资助"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SYPHU international pharmacy admissions & scholarship review run Mar – Jun (2027 cutoff TBC)",
      "zh": "沈阳药科大学国际招生与校级奖学金评审通常于 3–6 月进行（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Pharmaceutics, Clinical Pharmacy & Pharmaceutical Engineering",
      "zh": "本科 / 硕士 / 博士 · 药剂学、临床药学与制药工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants and enrolled students in SYPHU pharmaceutical sciences",
      "zh": "就读或获录沈阳药科大学药学与制药工程项目的非中国籍学生"
    },
    "officialSourceUrl": "https://iso.syphu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 institutional award tiers and renewal GPA benchmark on iso.syphu.edu.cn.",
      "zh": "2027 年校级奖学金分档标准与续评绩点要求请以沈阳药科大学国际交流处官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-gdpu-clinical-pharmacy-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "GDPU Freshmen Scholarship for incoming international bachelor entrants in pharmacy & clinical tracks",
      "zh": "广东药科大学来华留学本科新生奖学金：面向临床医学与药学新生提供入学学费减免"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "GDPU undergraduate intake and freshman scholarship review run Mar – Jun (2027 cutoff TBC)",
      "zh": "广东药科大学国际本科招生及新生奖学金评定于 3–6 月开展（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor · Clinical Pharmacy, Clinical Medicine & Biopharmaceutical Engineering",
      "zh": "本科 · 临床药学、临床医学与生物制药工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming bachelor applicants meeting GDPU admission and language criteria",
      "zh": "符合广东药科大学本科录取及语言要求的非中国籍新生"
    },
    "officialSourceUrl": "https://www.gdpu.edu.cn/zsyjy/gjxszs.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 freshman tuition reduction amount and English/Chinese track quotas on gdpu.edu.cn.",
      "zh": "2027 年本科新生学费减免额度及各语种专业名额请以广东药科大学招生与就业处为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-gdmu-clinical-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Annual academic merit and clinical-excellence award for enrolled GDMU international students",
      "zh": "广东医科大学在校国际生年度学业与临床表现优秀奖学金（按等第发放奖励资助）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "GDMU international clinical intake closes around Jul; annual merit review follows academic terms (2027 TBC)",
      "zh": "广东医大国际招生通常持续至 7 月，在校学业奖学金按学年评定（2027 日程待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS) / Master · Clinical Medicine, Medical Laboratory & Pediatrics",
      "zh": "本科（MBBS）/ 硕士 · 临床医学、医学检验与儿科学"
    },
    "nationalityScope": {
      "en": "Enrolled non-Chinese full-time medical students at Guangdong Medical University",
      "zh": "广东医科大学在读全日制非中国籍临床医学及相关专业学生"
    },
    "officialSourceUrl": "https://en.gdmu.edu.cn/info/1025/1265.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 continuing-student merit prize tiers and clinical GPA rules on en.gdmu.edu.cn.",
      "zh": "2027 年在校生学业奖学金各等第金额与绩点要求请以广东医科大学英文招生页为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-glmu-clinical-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "GLMU institutional academic merit award for enrolled international MBBS & medical students (RMB TBC)",
      "zh": "桂林医科大学校级优秀国际学生奖学金（面向在读 MBBS 及医学专业学生评定）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "GLMU Guangxi-ASEAN track closes May 30; institutional merit reviews run annually (2027 TBC)",
      "zh": "桂医大广西东盟奖学金通常 5 月 30 日前后截止，校级学业奖学金按学年评定（2027 待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS) / Master · Clinical Medicine & Basic Medical Sciences",
      "zh": "本科（MBBS）/ 硕士 · 临床医学与基础医学"
    },
    "nationalityScope": {
      "en": "Enrolled non-Chinese international medical students meeting GLMU conduct and exam benchmarks",
      "zh": "在桂林医科大学就读且学业成绩与操行考核达标的非中国籍医学生"
    },
    "officialSourceUrl": "https://www.glmu.edu.cn/gjjyjlzx/info/1044/2405.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 institutional merit tiers and clinical internship eligibility on glmu.edu.cn.",
      "zh": "2027 年校级优秀奖学金等第金额及临床实习阶段参评条件请以桂林医科大学官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-fjmu-clinical-dabo-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "FJMU Outstanding International & Da Bo Scholarships: ¥5,000 – ¥35,000 annual tiered awards",
      "zh": "福建医科大学优秀外国留学生及大博奖学金：按等第提供 ¥5,000–¥35,000 年度资助"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "FJMU self-funded clinical & intern excellence awards are evaluated annually (2027 schedule TBC)",
      "zh": "福建医大自费临床生及优秀实习生奖学金按学年评审（2027 年评审时间待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS / BDS) / Master / Doctorate · Clinical Medicine & Stomatology",
      "zh": "本科（MBBS / 口腔医学）/ 硕士 / 博士 · 临床医学与口腔医学"
    },
    "nationalityScope": {
      "en": "Non-Chinese self-funded or incoming clinical students meeting FJMU score benchmarks",
      "zh": "符合福建医科大学新生或在校成绩考核标准的非中国籍临床医学与口腔医学学生"
    },
    "officialSourceUrl": "https://oec.fjmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Da Bo / Excellent Intern / Freshman tier cutoffs on oec.fjmu.edu.cn.",
      "zh": "2027 年大博奖学金、优秀实习生及新生分档细则请以福建医科大学海外教育学院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-ahmu-clinical-mbbs-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "AHMU institutional merit award evaluated annually for international MBBS and graduate medical students",
      "zh": "安徽医科大学校级国际学生奖学金：按年度对临床医学本科及硕博研究生开展择优资助"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "AHMU annual international medical merit review runs Mar – Jun (2027 cutoff TBC)",
      "zh": "安徽医科大学国际医学学业奖学金通常于 3–6 月评定（2027 年精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine & Public Health",
      "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学与公共卫生"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical students admitted to or enrolled at Anhui Medical University",
      "zh": "获安徽医科大学录取或在读的非中国籍临床医学及公共卫生专业学生"
    },
    "officialSourceUrl": "https://gjy.ahmu.edu.cn/2025/1126/c6038a193883/page.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 institutional award tiers and clinical attendance requirements on gjy.ahmu.edu.cn.",
      "zh": "2027 年校级奖学金分档额度及临床考勤要求请以安徽医科大学国际教育学院为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-njmu-clinical-csc": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "Full tuition + Dormitory + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (CSC postgraduate std)",
      "zh": "免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（CSC 研究生标准）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC postgraduate medical and public-health window typically runs Jan – Mar (2027 cutoff TBC)",
      "zh": "CSC 医学与公共卫生硕博研究生项目通常于 1–3 月申报（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Clinical Medicine, Epidemiology & Toxicology",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 临床医学、流行病学与公共卫生"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical and public-health graduates applying to Nanjing Medical University",
      "zh": "符合 CSC 研究生申报条件并申请南京医科大学的非中国籍医学毕业生"
    },
    "officialSourceUrl": "https://xxgk.njmu.edu.cn/zsks/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CSC medical-research specialties and supervisor matching on njmu.edu.cn.",
      "zh": "2027 年 CSC 医学硕博招生方向及导师匹配要求请以南京医科大学招生信息网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-bucm-tcm-clinical-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "BUCM academic excellence & clinical-rotation merit awards for enrolled TCM/integrative medical students",
      "zh": "北京中医药大学在读生学业与临床优秀奖学金（按本科与研究生等第发放奖励资助）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BUCM annual academic merit evaluation runs in spring/autumn semesters (2027 dates TBC)",
      "zh": "北京中医药大学国际生学业优秀奖学金按学年开展评定（2027 年评审时间待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · Integrative Clinical Medicine, TCM & Acupuncture",
      "zh": "本科 / 硕士 / 博士 · 中西医结合临床、中医学与针灸推拿学"
    },
    "nationalityScope": {
      "en": "Enrolled non-Chinese full-time students at Beijing University of Chinese Medicine",
      "zh": "北京中医药大学在读全日制非中国籍学历生"
    },
    "officialSourceUrl": "https://iec.bucm.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 undergraduate/graduate merit tiers and HSK benchmarks on iec.bucm.edu.cn.",
      "zh": "2027 年本硕博优秀奖学金金额及汉语水平要求请以北中医国际学院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-tjutcm-tcm-clinical-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "TJUTCM international student merit award for English/Chinese-taught clinical TCM & materia medica tracks",
      "zh": "天津中医药大学国际学生专项奖学金（支持英文/中文授课中医临床与中药学项目）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "TJUTCM degree admissions and institutional merit review run Feb – Jun (2027 cutoff TBC)",
      "zh": "天津中医药大学学历招生与校级奖学金评审于 2–6 月进行（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate · TCM Internal Medicine, Acupuncture & Chinese Materia Medica",
      "zh": "本科 / 硕士 / 博士 · 中医内科学、针灸推拿学与中药学"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree candidates applying to or enrolled at TJUTCM",
      "zh": "申请或就读天津中医药大学医学及中药学位项目的非中国籍学生"
    },
    "officialSourceUrl": "https://iec.tjutcm.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 English-taught Master/PhD track availability and tuition waiver rules on iec.tjutcm.edu.cn.",
      "zh": "2027 年全英文硕博项目开放目录及学费减免细则请以天中大国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-22"
  },
  "schol-sm2027-sxtcm-tcm-clinical-csc": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SXTCM University Scholarship (~¥15,000/yr bachelor/master benchmark) & CSC Master track option",
      "zh": "山西中医药大学国际学生校级奖学金（参考标准约 ¥15,000/年）及 CSC 硕士项目通道"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SXTCM international scholarship review runs Jan – May ahead of autumn intake (2027 cutoff TBC)",
      "zh": "山西中医药大学国际学生奖学金通常于 1–5 月面向秋季入学评审（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master · Clinical TCM, Acupuncture & Chinese Pharmacology",
      "zh": "本科 / 硕士 · 中医临床、针灸推拿与中药学方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants admitted to Shanxi University of Chinese Medicine",
      "zh": "获山西中医药大学全日制本科或硕士学位项目录取的非中国籍学生"
    },
    "officialSourceUrl": "https://gjzx.sxtcm.edu.cn/info/1079/1997.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 CSC High-Level Master quota and ¥15,000/yr institutional award terms on gjzx.sxtcm.edu.cn.",
      "zh": "2027 年 CSC 硕士名额及校级奖学金具体发放细则请以山西中医药大学国际合作处为准。"
    },
    "verifiedAt": "2026-12-22"
  }
}

export const SCHOLARSHIP_SHARD_24_STEM_MEDICAL: Scholarship[] = [
  {
    "id": "schol-sm2027-bjut-csc-engineering",
    "slug": "schol-sm2027-bjut-csc-engineering",
    "name": {
      "en": "BJUT CSC High-Level Postgraduate AI & Engineering Scholarship",
      "zh": "北京工业大学“高水平研究生”人工智能与工程中国政府奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-beijing-university-of-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://isa.bjut.edu.cn/",
    "summary": {
      "en": "BJUT CSC High-Level Postgraduate AI & Engineering Scholarship hosted by Beijing University of Technology (北京工业大学) under CSC Type B (Agency 10005). Covers full tuition, dormitory accommodation, comprehensive medical insurance, and ¥3,000/month (Master) or ¥3,500/month (PhD) across AI, computer science, civil engineering, and materials tracks.",
      "zh": "北京工业大学（Beijing University of Technology）依托 CSC B 类（机构代码 10005）设立的高水平研究生人工智能与工程专项奖学金，覆盖全额学费、校内住宿、综合医疗保险及硕士 ¥3,000/月、博士 ¥3,500/月生活津贴。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens applying via CSC Agency 10005 and BJUT portal",
        "zh": "通过 CSC 机构代码 10005 及北工大系统申报的非中国籍公民"
      },
      {
        "en": "Master (<35) / Doctorate (<40) · AI, Computer Science & Engineering",
        "zh": "硕士（<35岁）/ 博士（<40岁） · 人工智能、计算机与工程学科"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-buct-chemical-materials-freshman",
    "slug": "schol-sm2027-buct-chemical-materials-freshman",
    "name": {
      "en": "BUCT International Chemical & Materials Engineering Undergraduate Merit Award",
      "zh": "北京化工大学来华留学化工与材料工程新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-university-of-chemical-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en-sie.buct.edu.cn/main.htm",
    "summary": {
      "en": "BUCT International Chemical & Materials Engineering Undergraduate Merit Award hosted by Beijing University of Chemical Technology (北京化工大学). Provides tiered full or partial tuition waivers (benchmarked against bachelor tuition around ¥20,000/year) for incoming international STEM students in chemical engineering, polymer materials, and bioengineering.",
      "zh": "北京化工大学（Beijing University of Chemical Technology）面向化学工程、高分子材料与生物工程等理工科来华新生设立的学业卓越奖学金，按评审等第提供全额或分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree applicants meeting BUCT academic and language standards",
        "zh": "达到北京化工大学学术与语言准入条件的非中国籍学历新生"
      },
      {
        "en": "Bachelor / Master · Chemical Engineering, Materials & Bioengineering",
        "zh": "本科 / 硕士 · 化学工程、材料科学与生物工程方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-ncut-smart-engineering-freshman",
    "slug": "schol-sm2027-ncut-smart-engineering-freshman",
    "name": {
      "en": "NCUT International Smart Systems & Engineering Freshman Scholarship",
      "zh": "北方工业大学来华留学智能系统与工程新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-north-china-university-of-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en.ncut.edu.cn/Admissions1/Undergraduate.htm",
    "summary": {
      "en": "NCUT International Smart Systems & Engineering Freshman Scholarship hosted by North China University of Technology (北方工业大学). Supports incoming international bachelor and master students in automation, robotics, computer science, and civil engineering with tiered first-year tuition reductions.",
      "zh": "北方工业大学（North China University of Technology）面向自动化、机器人、计算机与土木工程等方向国际新生设立的入学奖学金，依据入学综合评价提供分档首年学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese degree candidates applying to NCUT engineering tracks",
        "zh": "申请北方工业大学工科及智能制造方向学位项目的非中国籍新生"
      },
      {
        "en": "Bachelor / Master · Automation, Robotics, Computer Science & Civil Engineering",
        "zh": "本科 / 硕士 · 自动化、机器人、计算机与土木工程方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-cumtb-energy-safety-bgs",
    "slug": "schol-sm2027-cumtb-energy-safety-bgs",
    "name": {
      "en": "CUMTB Mining Safety, Energy & Geomechanics Beijing Government Scholarship",
      "zh": "中国矿业大学（北京）能源安全与岩土工程北京市政府奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-china-university-of-mining-and-technology-beijing"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://international.cumtb.edu.cn/lxs/zsxx_jz_.htm",
    "summary": {
      "en": "CUMTB Mining Safety, Energy & Geomechanics Beijing Government Scholarship administered by China University of Mining and Technology-Beijing (中国矿业大学（北京）). Offers full or partial tuition waivers for international undergraduate and postgraduate students specializing in clean energy, mining safety, and geotechnical engineering.",
      "zh": "中国矿业大学（北京）（China University of Mining and Technology-Beijing）面向清洁能源、安全工程与岩土力学方向国际本硕博生开展评定的北京市外国留学生奖学金，提供全额或分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese students admitted to or enrolled in CUMTB full-time degree programs",
        "zh": "获中国矿业大学（北京）全日制学历项目录取或在读的非中国籍学生"
      },
      {
        "en": "Bachelor / Master / Doctorate · Energy, Safety Engineering & Geomechanics",
        "zh": "本科 / 硕士 / 博士 · 能源、安全工程与岩土力学方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-hebut-electrical-csc",
    "slug": "schol-sm2027-hebut-electrical-csc",
    "name": {
      "en": "HEBUT CSC High-Level Postgraduate Electrical & Mechanical Engineering Program",
      "zh": "河北工业大学“高水平研究生”电气与机械工程中国政府奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-hebei-university-of-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://eweb.hebut.edu.cn/admission/InternationalStudents/CI/index.htm",
    "summary": {
      "en": "HEBUT CSC High-Level Postgraduate Electrical & Mechanical Engineering Program hosted by Hebei University of Technology (河北工业大学). Provides full tuition waiver, double-room dormitory accommodation, comprehensive insurance, and ¥3,000/month (Master) or ¥3,500/month (PhD) stipend across electrical, mechanical, and chemical engineering tracks.",
      "zh": "河北工业大学（Hebei University of Technology）依托 CSC 高水平研究生项目设立的电气、机械与化工方向硕博全额奖学金，资助内容涵盖学费、双人间校内住宿、综合医保及硕士 ¥3,000/月、博士 ¥3,500/月生活津贴。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese postgraduate applicants meeting CSC Type B and HEBUT supervisor requirements",
        "zh": "符合 CSC B 类条件及河北工大导师接收要求的非中国籍硕博申请人"
      },
      {
        "en": "Master (<35) / Doctorate (<40) · Electrical, Mechanical & Chemical Engineering",
        "zh": "硕士（<35岁）/ 博士（<40岁） · 电气工程、机械与化学工程"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-tyut-clean-energy-materials",
    "slug": "schol-sm2027-tyut-clean-energy-materials",
    "name": {
      "en": "TYUT Clean Energy, Coal-Chemical & Materials Engineering Excellence Scholarship",
      "zh": "太原理工大学清洁能源化工与材料工程卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-taiyuan-university-of-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://ciee.tyut.edu.cn/",
    "summary": {
      "en": "TYUT Clean Energy, Coal-Chemical & Materials Engineering Excellence Scholarship hosted by Taiyuan University of Technology (太原理工大学). Provides full and half-tuition institutional merit tiers for international undergraduate and postgraduate candidates in clean energy chemical engineering, advanced materials, and information engineering.",
      "zh": "太原理工大学（Taiyuan University of Technology）校级国际学生奖学金，面向清洁煤化工、先进材料与信息工程等优势理工专业提供全额及半额学费减免资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese degree candidates applying to Taiyuan University of Technology",
        "zh": "申请太原理工大学全日制理工科本硕博项目的非中国籍学生"
      },
      {
        "en": "Bachelor / Master / Doctorate · Clean Coal, Materials & Information Engineering",
        "zh": "本科 / 硕士 / 博士 · 清洁能源化工、材料与信息工程方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-sau-aerospace-csc",
    "slug": "schol-sm2027-sau-aerospace-csc",
    "name": {
      "en": "SAU CSC High-Level Postgraduate Aerospace & UAV Engineering Program",
      "zh": "沈阳航空航天大学“高水平研究生”航空宇航与无人机工程中国政府奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-shenyang-aerospace-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://en.sau.edu.cn/Admission/Programs/Undergraduate_Programs.htm",
    "summary": {
      "en": "SAU CSC High-Level Postgraduate Aerospace & UAV Engineering Program hosted by Shenyang Aerospace University (沈阳航空航天大学) under CSC Agency 10143. Covers full tuition, campus accommodation, comprehensive insurance, and ¥3,000/month (Master) or ¥3,500/month (PhD) for aeronautical, aerospace, and unmanned systems research.",
      "zh": "沈阳航空航天大学（Shenyang Aerospace University）依托 CSC 机构代码 10143 设立的高水平研究生航空宇航与无人机工程专项奖学金，涵盖学费、校内住宿、综合医保及硕士 ¥3,000/月、博士 ¥3,500/月生活津贴。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese STEM graduates applying via CSC Agency 10143 and SAU International Education College",
        "zh": "通过 CSC 代码 10143 及沈航国际教育学院申报的非中国籍理工科毕业生"
      },
      {
        "en": "Master (<35) / Doctorate (<40) · Aeronautical, Aerospace & UAV Engineering",
        "zh": "硕士（<35岁）/ 博士（<40岁） · 航空宇航与无人机工程"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-njupt-ict-ai-excellence",
    "slug": "schol-sm2027-njupt-ict-ai-excellence",
    "name": {
      "en": "NJUPT Special Doctoral & General ICT/AI Engineering Scholarship",
      "zh": "南京邮电大学信息通信与人工智能国际学生专项及优秀奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-nanjing-university-of-posts-and-telecommunications"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://overseas.njupt.edu.cn/",
    "summary": {
      "en": "NJUPT Special Doctoral & General ICT/AI Engineering Scholarship hosted by Nanjing University of Posts and Telecommunications (南京邮电大学). Divides institutional support into Special Scholarships (focused on PhD candidates with fee waivers and monthly research allowances) and tiered General Scholarships for bachelor, master, and doctoral ICT/AI cohorts.",
      "zh": "南京邮电大学（Nanjing University of Posts and Telecommunications）校级国际学生奖学金体系，设有重点支持博士生的专项奖学金（减免学费并配发月度津贴）及面向本硕博的普通分档学费奖学金。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese applicants and enrolled students in NJUPT ICT and AI tracks",
        "zh": "获南京邮电大学信息通信与人工智能相关学位项目录取或在读的非中国籍学生"
      },
      {
        "en": "Bachelor / Master / Doctorate · ICT, Communications, AI & IoT Engineering",
        "zh": "本科 / 硕士 / 博士 · 信息通信、人工智能与物联网工程"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-njtech-chemical-csc-grad",
    "slug": "schol-sm2027-njtech-chemical-csc-grad",
    "name": {
      "en": "NJTech Chemical Engineering, Materials & Bio-Tech Postgraduate Excellence Scholarship",
      "zh": "南京工业大学化学工程、材料与生物技术研究生卓越奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-nanjing-tech-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://coe.njtech.edu.cn/info/1027/2719.htm",
    "summary": {
      "en": "NJTech Chemical Engineering, Materials & Bio-Tech Postgraduate Excellence Scholarship hosted by Nanjing Tech University (南京工业大学). Supports international master and PhD candidates in chemical engineering, materials science, and industrial biotechnology with full CSC-standard tuition, housing, insurance, and monthly living stipends.",
      "zh": "南京工业大学（Nanjing Tech University）面向化工、材料科学与生物技术优势研究生项目设立的全额资助通道，按国家公派标准涵盖学费、校内住宿、综合医保及硕士 ¥3,000/月、博士 ¥3,500/月津贴。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese postgraduate applicants admitted to NJTech key engineering schools",
        "zh": "申请南京工业大学化工、材料及生物工程优势学科的非中国籍硕博申请人"
      },
      {
        "en": "Master (<35) / Doctorate (<40) · Chemical Engineering, Materials & Biotechnology",
        "zh": "硕士（<35岁）/ 博士（<40岁） · 化学工程、材料科学与生物技术"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-jiangnan-food-biotech-freshman",
    "slug": "schol-sm2027-jiangnan-food-biotech-freshman",
    "name": {
      "en": "Jiangnan University Comprehensive New Student Food Science & Biotech Scholarship",
      "zh": "江南大学食品科学与生物技术来华留学新生综合奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-jiangnan-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "partial",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://studyabroad.jiangnan.edu.cn/",
    "summary": {
      "en": "Jiangnan University Comprehensive New Student Food Science & Biotech Scholarship hosted by Jiangnan University (江南大学). Awards incoming international bachelor, master, and doctoral students across food science, fermentation bioengineering, and intelligent manufacturing with tiered tuition and housing fee support.",
      "zh": "江南大学（Jiangnan University）面向食品科学与工程、发酵生物技术及智能制造等学科国际新生设立的新生综合奖学金，按评审等第减免学费并提供相应住宿支持。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree applicants admitted to Jiangnan University",
        "zh": "获江南大学全日制本硕博项目录取的非中国籍新生"
      },
      {
        "en": "Bachelor / Master / Doctorate · Food Science, Fermentation & AI Engineering",
        "zh": "本科 / 硕士 / 博士 · 食品科学与工程、发酵生物技术及智能制造"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-hdu-ai-electronics-merit",
    "slug": "schol-sm2027-hdu-ai-electronics-merit",
    "name": {
      "en": "HDU Regular University AI, Computer Science & Electronics Merit Scholarship",
      "zh": "杭州电子科技大学人工智能与电子信息国际学生学业优秀奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-hangzhou-dianzi-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en.hdu.edu.cn/",
    "summary": {
      "en": "HDU Regular University AI, Computer Science & Electronics Merit Scholarship hosted by Hangzhou Dianzi University (杭州电子科技大学). Evaluates enrolled international degree students annually across Type A (Graduate) and Type B (Undergraduate) first, second, and third-prize merit tiers.",
      "zh": "杭州电子科技大学（Hangzhou Dianzi University）面向在读计算机、人工智能与电子信息国际学历生设立的校级学业奖学金，分设 A 类研究生及 B 类本科生一、二、三等年度奖励。"
    },
    "eligibility": [
      {
        "en": "Enrolled non-Chinese full-time degree students at Hangzhou Dianzi University",
        "zh": "杭州电子科技大学在读全日制非中国籍学历生"
      },
      {
        "en": "Bachelor / Master / Doctorate · Computer Science, AI & Electronic Information",
        "zh": "本科 / 硕士 / 博士 · 计算机科学、人工智能与电子信息工程"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-guet-electronic-ai-csc",
    "slug": "schol-sm2027-guet-electronic-ai-csc",
    "name": {
      "en": "GUET CSC Electronic Information, Robotics & AI International Degree Scholarship",
      "zh": "桂林电子科技大学电子信息与人工智能中国政府奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-guilin-university-of-electronic-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://www.guet.edu.cn/",
    "summary": {
      "en": "GUET CSC Electronic Information, Robotics & AI International Degree Scholarship hosted by Guilin University of Electronic Technology (桂林电子科技大学). Supports international undergraduate and graduate degree candidates in electronic information, robotics, and AI with full tuition, housing, medical insurance, and standard CSC monthly stipends.",
      "zh": "桂林电子科技大学（Guilin University of Electronic Technology）依托中国政府奖学金通道招收电子信息、机器人与人工智能国际本硕博生，提供全额学费、校内住宿、医保及 CSC 标准生活补助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese degree applicants meeting GUET academic and CSCA/language requirements",
        "zh": "符合桂电学术准入及测试/语言要求的非中国籍学历申请人"
      },
      {
        "en": "Bachelor / Master / Doctorate · Electronic Information, Robotics & AI",
        "zh": "本科 / 硕士 / 博士 · 电子信息、智能机器人与人工智能方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-usst-optical-medtech-csc",
    "slug": "schol-sm2027-usst-optical-medtech-csc",
    "name": {
      "en": "USST CSC High-Level Postgraduate Optical & Medical-Engineering Track",
      "zh": "上海理工大学“高水平研究生”光学与医疗器械工程中国政府奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-university-of-shanghai-for-science-and-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://www.usst.edu.cn/",
    "summary": {
      "en": "USST CSC High-Level Postgraduate Optical & Medical-Engineering Track hosted by University of Shanghai for Science and Technology (上海理工大学). Covers full tuition, campus dormitory, comprehensive insurance, and ¥3,000/month (Master) or ¥3,500/month (PhD) for optical engineering, biomedical instrumentation, and power-systems researchers.",
      "zh": "上海理工大学（University of Shanghai for Science and Technology）CSC 高水平研究生项目，聚焦光学工程、生物医学医疗器械与能源动力学科，覆盖全额学费、住宿、医保及硕士 ¥3,000/月、博士 ¥3,500/月津贴。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese postgraduate applicants applying to USST under CSC Type B",
        "zh": "符合 CSC B 类条件并申报上海理工大学优势工科的硕博非中国籍申请人"
      },
      {
        "en": "Master (<35) / Doctorate (<40) · Optical Engineering, Medical Devices & Power Systems",
        "zh": "硕士（<35岁）/ 博士（<40岁） · 光学工程、医疗器械工程与能源动力"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-sdju-smart-manufacturing",
    "slug": "schol-sm2027-sdju-smart-manufacturing",
    "name": {
      "en": "SDJU Class 1 & 2 Smart Manufacturing & Electrical Engineering Tuition Scholarship",
      "zh": "上海电机学院智能制造与电气工程来华本科新生分档学费奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4131011458"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://ies.sdju.edu.cn/8725/",
    "summary": {
      "en": "SDJU Class 1 & 2 Smart Manufacturing & Electrical Engineering Tuition Scholarship hosted by Shanghai DianJi University (上海电机学院). Awards incoming international undergraduates in electrical engineering, mechanical manufacturing, and software tracks with Class 1 (100% first-year tuition waiver) or Class 2 partial tuition waivers.",
      "zh": "上海电机学院（Shanghai DianJi University）面向电气工程、机械智能制造与软件方向来华本科新生设立的分档学费减免项目，一等奖减免首年全额学费，二等奖按专业标准减免部分学费。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming undergraduate students admitted to Shanghai DianJi University",
        "zh": "获上海电机学院全日制本科录取的非中国籍国际新生"
      },
      {
        "en": "Bachelor · Electrical Engineering, Mechanical Manufacturing & Software",
        "zh": "本科 · 电气工程、智能制造与软件工程方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-njit-power-automation-freshman",
    "slug": "schol-sm2027-njit-power-automation-freshman",
    "name": {
      "en": "NJIT Tiered Freshman Power Grid & Intelligent Manufacturing Scholarship",
      "zh": "南京工程学院电力自动化与智能制造来华留学新生分级奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4132011276"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.njit.edu.cn/",
    "summary": {
      "en": "NJIT Tiered Freshman Power Grid & Intelligent Manufacturing Scholarship hosted by Nanjing Institute of Technology (南京工程学院). Provides multi-level entry support for incoming bachelor and master engineering students, with First-Level awards covering tuition, on-campus housing, insurance, and monthly living allowance.",
      "zh": "南京工程学院（Nanjing Institute of Technology）面向电力工程、自动化及智能制造本硕新生设立的分级入学资助，一等覆盖首年学费、住宿、医保及生活补助，二三等提供分档学费与住宿支持。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree applicants submitting the NJIT Freshman Scholarship form",
        "zh": "提交南京工程学院新生奖学金申请表的非中国籍本硕学历新生"
      },
      {
        "en": "Bachelor / Master · Power Engineering, Automation & Intelligent Manufacturing",
        "zh": "本科 / 硕士 · 电力工程、自动化与智能制造方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-jit-software-smart-city",
    "slug": "schol-sm2027-jit-software-smart-city",
    "name": {
      "en": "JIT Jiangsu Government & Software Engineering International Merit Scholarship",
      "zh": "金陵科技学院软件工程与智慧城市技术国际学生优秀奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4132013573"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://zsb.jit.edu.cn/c5/20260407/i1412.phtml",
    "summary": {
      "en": "JIT Jiangsu Government & Software Engineering International Merit Scholarship hosted by Jinling Institute of Technology (金陵科技学院). Supports incoming international undergraduates in software engineering, smart-city technologies, and mechanical automation with institutional and provincial tuition-reduction tiers.",
      "zh": "金陵科技学院（Jinling Institute of Technology）面向软件工程、智慧城市技术与机械自动化等应用型工科国际本科新生提供的校级及江苏省联动分档学费减免奖学金。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese undergraduate entrants admitted to Jinling Institute of Technology",
        "zh": "获金陵科技学院全日制本科学历项目录取的非中国籍新生"
      },
      {
        "en": "Bachelor · Software Engineering, Smart City Tech & Mechanical Automation",
        "zh": "本科 · 软件工程、智慧城市技术与机械自动化方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-njfu-csc-biomaterials",
    "slug": "schol-sm2027-njfu-csc-biomaterials",
    "name": {
      "en": "NJFU CSC High-Level Postgraduate Forestry Bio-Materials & Chemical Track",
      "zh": "南京林业大学“高水平研究生”生物质材料与林产化工中国政府奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-nanjing-forestry-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://iec.njfu.edu.cn/",
    "summary": {
      "en": "NJFU CSC High-Level Postgraduate Forestry Bio-Materials & Chemical Track hosted by Nanjing Forestry University (南京林业大学). Covers full tuition, campus accommodation, comprehensive medical insurance, and ¥3,000/month (Master) or ¥3,500/month (PhD) for forestry bio-materials, chemical engineering, and ecological sciences.",
      "zh": "南京林业大学（Nanjing Forestry University）CSC 高水平研究生资助项目，重点支持生物质材料、林产化学加工与生态工程方向国际硕博生，包含免学费、校内住宿、医保及 ¥3,000/¥3,500 月度津贴。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese STEM graduates applying to NJFU under CSC High-Level Postgraduate track",
        "zh": "符合 CSC 高水平研究生申报条件并申请南林大理工科的硕博非中国籍学生"
      },
      {
        "en": "Master (<35) / Doctorate (<40) · Forestry Bio-Materials, Chemical & Ecology Engineering",
        "zh": "硕士（<35岁）/ 博士（<40岁） · 林产化学加工、生物质材料与生态工程"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-zstu-materials-textile-president",
    "slug": "schol-sm2027-zstu-materials-textile-president",
    "name": {
      "en": "ZSTU President & Freshman Materials, Textile & Robotics Excellence Scholarship",
      "zh": "浙江理工大学材料、智能纺织与机器人校长及新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-zhejiang-sci-tech-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://admission.zstu.edu.cn/en",
    "summary": {
      "en": "ZSTU President & Freshman Materials, Textile & Robotics Excellence Scholarship hosted by Zhejiang Sci-Tech University (浙江理工大学). Supports incoming international bachelor, master, and doctoral students in materials science, advanced textiles, and intelligent robotics through tiered tuition waivers and merit grants.",
      "zh": "浙江理工大学（Zhejiang Sci-Tech University）面向材料科学、现代纺织工程与智能机器人方向国际本硕博新生设立的校长及新生奖学金，按评审等第提供全额或部分学费减免资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree applicants to Zhejiang Sci-Tech University",
        "zh": "申请浙江理工大学全日制理工科本硕博学位项目的非中国籍新生"
      },
      {
        "en": "Bachelor / Master / Doctorate · Materials Science, Robotics & Smart Textiles",
        "zh": "本科 / 硕士 / 博士 · 材料科学、智能机器人与现代纺织工程"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-ccmu-clinical-mbbs-merit",
    "slug": "schol-sm2027-ccmu-clinical-mbbs-merit",
    "name": {
      "en": "Capital Medical University Clinical Medicine & MBBS Excellence Scholarship",
      "zh": "首都医科大学临床医学及 MBBS 国际学生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4111010025"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjxy.ccmu.edu.cn/zsxx_8209/",
    "summary": {
      "en": "Capital Medical University Clinical Medicine & MBBS Excellence Scholarship hosted by Capital Medical University (首都医科大学). Recognizes high-achieving international students in English-taught MBBS and clinical medicine degree programs with full or tiered partial tuition waivers tied to academic evaluation.",
      "zh": "首都医科大学（Capital Medical University）面向全英文 MBBS 及临床医学本硕博国际学生设立的学业卓越奖学金，依据入学与学年综合考评结果给予全额或分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese international medical students admitted to or enrolled at Capital Medical University",
        "zh": "获首都医科大学录取或在读的优秀非中国籍临床医学及医学相关专业学生"
      },
      {
        "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine & Surgery",
        "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学与外科学方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-wmu-clinical-grad-csc",
    "slug": "schol-sm2027-wmu-clinical-grad-csc",
    "name": {
      "en": "Wenzhou Medical University Graduate Clinical & Ophthalmology Scholarship",
      "zh": "温州医科大学国际研究生临床医学与眼视光奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-wenzhou-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://sis.wmu.edu.cn/en/",
    "summary": {
      "en": "Wenzhou Medical University Graduate Clinical & Ophthalmology Scholarship hosted by Wenzhou Medical University (温州医科大学). Supports international Master and PhD candidates in clinical medicine, ophthalmology, and optometry with tuition waivers and monthly living stipends up to ¥3,000/month for doctoral scholars.",
      "zh": "温州医科大学（Wenzhou Medical University）面向临床医学及优势眼科学、视光学方向国际硕博生设立的研究生奖学金与 CSC 联合通道，减免学费并可为博士生提供最高 ¥3,000/月生活津贴。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese medical graduates admitted to Wenzhou Medical University postgraduate tracks",
        "zh": "获温州医科大学硕博临床与医学研究项目录取的非中国籍毕业生"
      },
      {
        "en": "Master / Doctorate · Clinical Medicine, Ophthalmology & Optometry",
        "zh": "硕士 / 博士 · 临床医学、眼科学及视光学方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-xzhmu-mbbs-freshman",
    "slug": "schol-sm2027-xzhmu-mbbs-freshman",
    "name": {
      "en": "Xuzhou Medical University Excellent International Freshman Clinical Medicine & Nursing Scholarship",
      "zh": "徐州医科大学来华留学临床医学（MBBS）与护理学优秀新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-xuzhou-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjjy.xzhmu.edu.cn/info/1010/2412.htm",
    "summary": {
      "en": "Xuzhou Medical University Excellent International Freshman Clinical Medicine & Nursing Scholarship hosted by Xuzhou Medical University (徐州医科大学). Grants First, Second, and Third-class entrance awards to incoming international undergraduates in English-taught Clinical Medicine (MBBS) and Nursing based on academic merit.",
      "zh": "徐州医科大学（Xuzhou Medical University）面向全英文临床医学（MBBS）及护理学来华本科新生设立的一、二、三等优秀新生奖学金，依据高中成绩与综合评估择优发放。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming undergraduates with strong high-school STEM/biology grades",
        "zh": "高中数理化生基础优异的非中国籍临床医学及护理本科新生"
      },
      {
        "en": "Bachelor (MBBS / Nursing) · English-Taught Clinical Medicine",
        "zh": "本科（MBBS / 护理学） · 全英文临床医学专业"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-hebmu-clinical-freshman",
    "slug": "schol-sm2027-hebmu-clinical-freshman",
    "name": {
      "en": "Hebei Medical University International Freshman Clinical Medicine & MBBS Scholarship",
      "zh": "河北医科大学来华留学临床医学与 MBBS 新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-hebei-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iec.hebmu.edu.cn/a/2026/01/14/947C4F29558A4E94BFE84686CB048026.html",
    "summary": {
      "en": "Hebei Medical University International Freshman Clinical Medicine & MBBS Scholarship hosted by Hebei Medical University (河北医科大学). Offers First, Second, and Third-class institutional grants to incoming international medical students enrolled across undergraduate MBBS, master, and doctoral clinical tracks.",
      "zh": "河北医科大学（Hebei Medical University）面向本硕博国际医学新生设立的一、二、三等校级新生奖学金，支持全英文 MBBS 及临床医学学位课程修读。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming students admitted to Hebei Medical University degree tracks",
        "zh": "获河北医科大学本硕博医学学位项目录取的非中国籍新生"
      },
      {
        "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine & Basic Medical Sciences",
        "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学与基础医学"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-cmu-clinical-silk-road",
    "slug": "schol-sm2027-cmu-clinical-silk-road",
    "name": {
      "en": "China Medical University CSC Silk Road Clinical & Translational Medicine Scholarship",
      "zh": "中国医科大学“丝绸之路”临床与转化医学中国政府奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-china-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://www.cmu.edu.cn/",
    "summary": {
      "en": "China Medical University CSC Silk Road Clinical & Translational Medicine Scholarship hosted by China Medical University (中国医科大学). Provides full CSC funding—tuition waiver, campus housing, comprehensive medical insurance, and ¥3,000–¥3,500/month stipends—for international clinical medicine, oncology, and imaging postgraduates.",
      "zh": "中国医科大学（China Medical University）依托 CSC 丝绸之路及双边项目设立的临床与转化医学硕博全额奖学金，覆盖全额学费、校内住宿、综合医保及 ¥3,000–¥3,500 月度津贴。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese medical graduates from Silk Road partner countries and CSC-eligible regions",
        "zh": "符合丝绸之路及 CSC 招生条件的共建国家及国际医学毕业生"
      },
      {
        "en": "Master (<35) / Doctorate (<40) · Clinical Medicine, Oncology & Medical Imaging",
        "zh": "硕士（<35岁）/ 博士（<40岁） · 临床医学、肿瘤学与医学影像"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-dmu-clinical-comprehensive",
    "slug": "schol-sm2027-dmu-clinical-comprehensive",
    "name": {
      "en": "Dalian Medical University Comprehensive Quality Clinical Medicine & MBBS Scholarship",
      "zh": "大连医科大学临床医学（MBBS）综合素质与学业奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-dalian-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.dmu.edu.cn/",
    "summary": {
      "en": "Dalian Medical University Comprehensive Quality Clinical Medicine & MBBS Scholarship hosted by Dalian Medical University (大连医科大学). Evaluates registered self-funded international medical students term-by-term and awards tiered academic and individual merit stipends across MBBS, stomatology, and postgraduate tracks.",
      "zh": "大连医科大学（Dalian Medical University）面向在籍自费临床医学（MBBS）、口腔医学及研究生国际生设立的综合素质与单项奖学金，按学期考评并给予分档奖励。"
    },
    "eligibility": [
      {
        "en": "Registered self-funded non-Chinese medical students in good academic standing at DMU",
        "zh": "大连医科大学在籍且成绩优良的自费非中国籍医学学历生"
      },
      {
        "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine & Stomatology",
        "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学与口腔医学"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-tmu-clinical-freshman-merit",
    "slug": "schol-sm2027-tmu-clinical-freshman-merit",
    "name": {
      "en": "Tianjin Medical University International Clinical & Biomedical Sciences Merit Scholarship",
      "zh": "天津医科大学国际临床医学与生物医学新生优秀奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-tianjin-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.tmu.edu.cn/",
    "summary": {
      "en": "Tianjin Medical University International Clinical & Biomedical Sciences Merit Scholarship hosted by Tianjin Medical University (天津医科大学). Provides institutional entry and merit-based financial assistance for international degree students pursuing MBBS, oncology, immunology, and clinical medicine tracks.",
      "zh": "天津医科大学（Tianjin Medical University）面向国际临床医学（MBBS）、肿瘤学与免疫学本硕博新生及优秀在读生设立的校级学业奖学金。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese medical candidates admitted to Tianjin Medical University",
        "zh": "获天津医科大学临床医学及生物医学项目录取的非中国籍学生"
      },
      {
        "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine, Oncology & Immunology",
        "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学、肿瘤学与免疫学"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-sumhs-clinical-medtech",
    "slug": "schol-sm2027-sumhs-clinical-medtech",
    "name": {
      "en": "SUMHS Clinical Medicine, Rehabilitation & Medical Imaging International Scholarship",
      "zh": "上海健康医学院临床医学、康复与医学影像国际学生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4131010262"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iec.sumhs.edu.cn/lxszs/list.htm",
    "summary": {
      "en": "SUMHS Clinical Medicine, Rehabilitation & Medical Imaging International Scholarship hosted by Shanghai University of Medicine & Health Sciences (上海健康医学院). Connects incoming international undergraduates in clinical medicine, medical imaging technology, and rehabilitation therapy with SGS-aligned tuition and medical insurance support.",
      "zh": "上海健康医学院（Shanghai University of Medicine & Health Sciences）面向临床医学、医学影像技术与康复治疗学来华本科生提供的奖学金支持通道，按评审等第衔接学费减免与综合医保保障。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese undergraduate applicants admitted to Shanghai University of Medicine & Health Sciences",
        "zh": "获上海健康医学院全日制本科医学及医工方向录取的非中国籍学生"
      },
      {
        "en": "Bachelor · Clinical Medicine, Medical Imaging Technology & Rehabilitation",
        "zh": "本科 · 临床医学、医学影像技术与康复治疗学"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-syphu-pharmaceutical-merit",
    "slug": "schol-sm2027-syphu-pharmaceutical-merit",
    "name": {
      "en": "SYPHU International Pharmaceutical Sciences & Clinical Pharmacy Merit Scholarship",
      "zh": "沈阳药科大学国际药学与临床药学卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shenyang-pharmaceutical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iso.syphu.edu.cn/",
    "summary": {
      "en": "SYPHU International Pharmaceutical Sciences & Clinical Pharmacy Merit Scholarship hosted by Shenyang Pharmaceutical University (沈阳药科大学). Rewards high-performing international bachelor, master, and PhD students in pharmaceutics, clinical pharmacy, and pharmaceutical engineering.",
      "zh": "沈阳药科大学（Shenyang Pharmaceutical University）面向药剂学、临床药学与制药工程专业优秀国际本硕博生设立的校级奖学金。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese degree applicants and enrolled students in SYPHU pharmaceutical sciences",
        "zh": "就读或获录沈阳药科大学药学与制药工程项目的非中国籍学生"
      },
      {
        "en": "Bachelor / Master / Doctorate · Pharmaceutics, Clinical Pharmacy & Pharmaceutical Engineering",
        "zh": "本科 / 硕士 / 博士 · 药剂学、临床药学与制药工程"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-gdpu-clinical-pharmacy-freshman",
    "slug": "schol-sm2027-gdpu-clinical-pharmacy-freshman",
    "name": {
      "en": "GDPU Freshmen Clinical Pharmacy & Biopharmaceutical International Scholarship",
      "zh": "广东药科大学来华留学临床药学与生物制药新生奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-guangdong-pharmaceutical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.gdpu.edu.cn/zsyjy/gjxszs.htm",
    "summary": {
      "en": "GDPU Freshmen Clinical Pharmacy & Biopharmaceutical International Scholarship hosted by Guangdong Pharmaceutical University (广东药科大学). Supports incoming international bachelor candidates in clinical pharmacy, clinical medicine, and biopharmaceutical engineering with entry-level tuition reductions.",
      "zh": "广东药科大学（Guangdong Pharmaceutical University）面向临床药学、临床医学与生物制药工程来华留学本科新生设立的新生入学奖学金，提供分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming bachelor applicants meeting GDPU admission and language criteria",
        "zh": "符合广东药科大学本科录取及语言要求的非中国籍新生"
      },
      {
        "en": "Bachelor · Clinical Pharmacy, Clinical Medicine & Biopharmaceutical Engineering",
        "zh": "本科 · 临床药学、临床医学与生物制药工程"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-gdmu-clinical-merit",
    "slug": "schol-sm2027-gdmu-clinical-merit",
    "name": {
      "en": "Guangdong Medical University Enrolled Clinical Medicine & Health Sciences Merit Scholarship",
      "zh": "广东医科大学在校国际生临床医学与健康科学优秀奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-guangdong-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en.gdmu.edu.cn/info/1025/1265.htm",
    "summary": {
      "en": "Guangdong Medical University Enrolled Clinical Medicine & Health Sciences Merit Scholarship hosted by Guangdong Medical University (广东医科大学). Awards enrolled international students in MBBS, medical laboratory science, and clinical master tracks based on annual academic and clinical performance.",
      "zh": "广东医科大学（Guangdong Medical University）面向在读 MBBS、医学检验及临床硕士国际生设立的校级优秀奖学金，依学年学业与临床表现评定等第。"
    },
    "eligibility": [
      {
        "en": "Enrolled non-Chinese full-time medical students at Guangdong Medical University",
        "zh": "广东医科大学在读全日制非中国籍临床医学及相关专业学生"
      },
      {
        "en": "Bachelor (MBBS) / Master · Clinical Medicine, Medical Laboratory & Pediatrics",
        "zh": "本科（MBBS）/ 硕士 · 临床医学、医学检验与儿科学"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-glmu-clinical-merit",
    "slug": "schol-sm2027-glmu-clinical-merit",
    "name": {
      "en": "Guilin Medical University Clinical Medicine & MBBS International Academic Excellence Scholarship",
      "zh": "桂林医科大学临床医学（MBBS）国际学生学业优秀奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-guilin-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.glmu.edu.cn/gjjyjlzx/info/1044/2405.htm",
    "summary": {
      "en": "Guilin Medical University Clinical Medicine & MBBS International Academic Excellence Scholarship hosted by Guilin Medical University (桂林医科大学). Recognizes enrolled international MBBS and clinical medicine students achieving high exam rankings and exemplary conduct.",
      "zh": "桂林医科大学（Guilin Medical University）面向在读临床医学（MBBS）及医学研究生国际学生设立的校级学业优秀奖学金。"
    },
    "eligibility": [
      {
        "en": "Enrolled non-Chinese international medical students meeting GLMU conduct and exam benchmarks",
        "zh": "在桂林医科大学就读且学业成绩与操行考核达标的非中国籍医学生"
      },
      {
        "en": "Bachelor (MBBS) / Master · Clinical Medicine & Basic Medical Sciences",
        "zh": "本科（MBBS）/ 硕士 · 临床医学与基础医学"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-fjmu-clinical-dabo-merit",
    "slug": "schol-sm2027-fjmu-clinical-dabo-merit",
    "name": {
      "en": "Fujian Medical University Outstanding International & Da Bo Clinical Scholarship",
      "zh": "福建医科大学优秀外国留学生及大博临床医学奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-fujian-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://oec.fjmu.edu.cn/",
    "summary": {
      "en": "Fujian Medical University Outstanding International & Da Bo Clinical Scholarship hosted by Fujian Medical University (福建医科大学). Provides tiered ¥5,000–¥35,000 annual merit grants—including Da Bo and Excellent Intern distinctions—for self-funded international students in clinical medicine (MBBS) and stomatology.",
      "zh": "福建医科大学（Fujian Medical University）面向自费临床医学（MBBS）及口腔医学国际生设立的优秀留学生、大博及优秀实习生系列奖学金，年度奖励按等第约 ¥5,000–¥35,000。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese self-funded or incoming clinical students meeting FJMU score benchmarks",
        "zh": "符合福建医科大学新生或在校成绩考核标准的非中国籍临床医学与口腔医学学生"
      },
      {
        "en": "Bachelor (MBBS / BDS) / Master / Doctorate · Clinical Medicine & Stomatology",
        "zh": "本科（MBBS / 口腔医学）/ 硕士 / 博士 · 临床医学与口腔医学"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-ahmu-clinical-mbbs-merit",
    "slug": "schol-sm2027-ahmu-clinical-mbbs-merit",
    "name": {
      "en": "Anhui Medical University Clinical Medicine & Public Health Institutional Merit Scholarship",
      "zh": "安徽医科大学临床医学与公共卫生国际学生校级奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-anhui-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjy.ahmu.edu.cn/2025/1126/c6038a193883/page.htm",
    "summary": {
      "en": "Anhui Medical University Clinical Medicine & Public Health Institutional Merit Scholarship hosted by Anhui Medical University (安徽医科大学). Evaluates international undergraduate MBBS and postgraduate medical students annually for institutional merit awards.",
      "zh": "安徽医科大学（Anhui Medical University）面向临床医学（MBBS）本科及医学硕博国际学生设立的校级学业奖学金，按学年表现择优评定。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese medical students admitted to or enrolled at Anhui Medical University",
        "zh": "获安徽医科大学录取或在读的非中国籍临床医学及公共卫生专业学生"
      },
      {
        "en": "Bachelor (MBBS) / Master / Doctorate · Clinical Medicine & Public Health",
        "zh": "本科（MBBS）/ 硕士 / 博士 · 临床医学与公共卫生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-njmu-clinical-csc",
    "slug": "schol-sm2027-njmu-clinical-csc",
    "name": {
      "en": "Nanjing Medical University CSC Clinical & Public Health Postgraduate Scholarship",
      "zh": "南京医科大学临床医学与公共卫生中国政府研究生奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-nanjing-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://xxgk.njmu.edu.cn/zsks/",
    "summary": {
      "en": "Nanjing Medical University CSC Clinical & Public Health Postgraduate Scholarship hosted by Nanjing Medical University (南京医科大学). Covers full tuition, campus accommodation, comprehensive medical insurance, and ¥3,000/month (Master) or ¥3,500/month (PhD) for international medical and public health researchers.",
      "zh": "南京医科大学（Nanjing Medical University）面向临床医学、流行病学与公共卫生方向国际硕博生设立的 CSC 研究生全额奖学金，涵盖学费、校内住宿、医保及 ¥3,000/¥3,500 月度津贴。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese medical and public-health graduates applying to Nanjing Medical University",
        "zh": "符合 CSC 研究生申报条件并申请南京医科大学的非中国籍医学毕业生"
      },
      {
        "en": "Master (<35) / Doctorate (<40) · Clinical Medicine, Epidemiology & Toxicology",
        "zh": "硕士（<35岁）/ 博士（<40岁） · 临床医学、流行病学与公共卫生"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-bucm-tcm-clinical-merit",
    "slug": "schol-sm2027-bucm-tcm-clinical-merit",
    "name": {
      "en": "BUCM Clinical Integrative Medicine & Acupuncture Excellence Scholarship",
      "zh": "北京中医药大学中西医临床与针灸国际学生优秀奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-university-of-chinese-medicine"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iec.bucm.edu.cn/",
    "summary": {
      "en": "BUCM Clinical Integrative Medicine & Acupuncture Excellence Scholarship hosted by Beijing University of Chinese Medicine (北京中医药大学). Rewards enrolled international bachelor, master, and doctoral students demonstrating strong academic and clinical-rotation performance in integrative medicine and acupuncture.",
      "zh": "北京中医药大学（Beijing University of Chinese Medicine）面向中西医结合临床、中医学与针灸推拿学在读本硕博国际生设立的学业与临床优秀奖学金。"
    },
    "eligibility": [
      {
        "en": "Enrolled non-Chinese full-time students at Beijing University of Chinese Medicine",
        "zh": "北京中医药大学在读全日制非中国籍学历生"
      },
      {
        "en": "Bachelor / Master / Doctorate · Integrative Clinical Medicine, TCM & Acupuncture",
        "zh": "本科 / 硕士 / 博士 · 中西医结合临床、中医学与针灸推拿学"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-tjutcm-tcm-clinical-merit",
    "slug": "schol-sm2027-tjutcm-tcm-clinical-merit",
    "name": {
      "en": "TJUTCM Chinese Materia Medica & Clinical Acupuncture Merit Scholarship",
      "zh": "天津中医药大学中药学与临床针灸国际学生专项奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-tianjin-university-of-traditional-chinese-medicine"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iec.tjutcm.edu.cn/",
    "summary": {
      "en": "TJUTCM Chinese Materia Medica & Clinical Acupuncture Merit Scholarship hosted by Tianjin University of Traditional Chinese Medicine (天津中医药大学). Supports international bachelor, master, and PhD students across English- and Chinese-taught TCM internal medicine, acupuncture, and Chinese materia medica tracks.",
      "zh": "天津中医药大学（Tianjin University of Traditional Chinese Medicine）面向中医内科学、针灸推拿与中药学英文及中文授课本硕博国际生设立的校级专项资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese degree candidates applying to or enrolled at TJUTCM",
        "zh": "申请或就读天津中医药大学医学及中药学位项目的非中国籍学生"
      },
      {
        "en": "Bachelor / Master / Doctorate · TCM Internal Medicine, Acupuncture & Chinese Materia Medica",
        "zh": "本科 / 硕士 / 博士 · 中医内科学、针灸推拿学与中药学"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-sm2027-sxtcm-tcm-clinical-csc",
    "slug": "schol-sm2027-sxtcm-tcm-clinical-csc",
    "name": {
      "en": "SXTCM Clinical TCM & University International Student Scholarship",
      "zh": "山西中医药大学临床中医国际学生校级奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shanxi-university-of-chinese-medicine"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjzx.sxtcm.edu.cn/info/1079/1997.htm",
    "summary": {
      "en": "SXTCM Clinical TCM & University International Student Scholarship hosted by Shanxi University of Chinese Medicine (山西中医药大学). Provides institutional tuition/stipend support (benchmarked around ¥15,000/year for qualifying degree candidates) in clinical TCM, acupuncture, and Chinese pharmacology.",
      "zh": "山西中医药大学（Shanxi University of Chinese Medicine）面向中医临床、针灸推拿与中药学国际本硕学生设立的校级奖学金（参考资助标准约 ¥15,000/年）。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese applicants admitted to Shanxi University of Chinese Medicine",
        "zh": "获山西中医药大学全日制本科或硕士学位项目录取的非中国籍学生"
      },
      {
        "en": "Bachelor / Master · Clinical TCM, Acupuncture & Chinese Pharmacology",
        "zh": "本科 / 硕士 · 中医临床、针灸推拿与中药学方向"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-22",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  }
]

export const SHARD_ADDITIONS: Scholarship[] = SCHOLARSHIP_SHARD_24_STEM_MEDICAL
