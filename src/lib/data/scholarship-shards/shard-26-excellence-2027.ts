import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  "schol-ex2027-cnu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered first-year tuition waiver (50%–100% by admission rank; 2027 quota & stipend TBC)",
      "zh": "按入学评审等第减免首年 50%–100% 学费（2027 名额与是否叠加生活费待官网确认）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Freshman merit review runs alongside CNU degree intake Mar – Jun (2027 cutoff TBC)",
      "zh": "随首都师范大学国际新生学历招生于 3–6 月同步评审（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor Freshmen · Humanities, Education, Sciences & Arts",
      "zh": "来华本科新生 · 人文社科、教师教育、理学及艺术类专业"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming first-year degree applicants meeting CNU admission benchmarks",
      "zh": "符合首都师范大学本科入学标准且身心健康的非中国籍应届高中毕业生"
    },
    "officialSourceUrl": "https://cie.cnu.edu.cn/lhlx/rxsq/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 CNU freshman tuition-waiver tiers, renewal GPA threshold, and exact cutoff on cie.cnu.edu.cn.",
      "zh": "2027 年首师大新生学费减免档位、续评绩点标准及最终截止日期请以 cie.cnu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-bisu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Partial or full first-year tuition waiver for top incoming entrants (2027 exact RMB cap TBC)",
      "zh": "面向优秀新生提供部分或全额首年学费减免（2027 年度具体资助档位待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BISU freshman excellence review typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "北二外新生奖学金通常于 3–6 月随本科及硕士新生录取评审（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Tourism, Hospitality, Translation & Area Studies",
      "zh": "本科 / 硕士新生 · 旅游管理、国际贸易、翻译及区域国别研究"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to BISU Beijing campus",
      "zh": "获北京第二外国语学院学历项目拟录取资格的非中国籍新生"
    },
    "officialSourceUrl": "https://admission.bisu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 BISU freshman award tiers and application deadline on admission.bisu.edu.cn.",
      "zh": "2027 年北二外新生卓越奖学金分档标准与截止时间请以 admission.bisu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-btbu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year partial or full tuition reduction based on entry merit (2027 quota TBC)",
      "zh": "依据新生入学综合评估减免首年部分或全额学费（2027 名额待官宣）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BTBU freshman admission and tuition-merit window runs Feb – Jun (2027 cutoff TBC)",
      "zh": "北工商国际新生招生与奖学金评审窗口通常为 2–6 月（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor Freshmen · Food Science, Business, Digital Economy & Accounting",
      "zh": "来华本科新生 · 食品科学、工商管理、数字经济与会计学"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming undergraduate applicants to Beijing Technology and Business University",
      "zh": "报考北京工商大学本科学历项目的非中国籍国际新生"
    },
    "officialSourceUrl": "https://gjjy.btbu.edu.cn/docs/2026-03/83c62e89b7684de8b5c71873ab5ba1ac.pdf",
    "missingFieldsNote": {
      "en": "Confirm 2027 BTBU freshman tuition-waiver brackets and deadline on gjjy.btbu.edu.cn.",
      "zh": "2027 年北京工商大学新生学费减免梯度与截止日请以学校国际教育学院官网简章为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-ecupl-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered first-year tuition waiver for top incoming LLB/LLM/PhD entrants (2027 exact RMB TBC)",
      "zh": "面向法学与公共管理优秀新生提供分档首年学费减免（2027 具体标准待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "ECUPL entry merit review typically runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "华政新生卓越奖学金通常随春季/秋季入学申请于 3–6 月评定（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · International Law, IP & Political Science",
      "zh": "本科 / 硕士新生 · 国际法、知识产权与政治学方向"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to ECUPL Shanghai campuses",
      "zh": "获华东政法大学上海校区学历新生拟录取资格的非中国籍公民"
    },
    "officialSourceUrl": "https://study.ecupl.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 ECUPL freshman waiver tiers, LLB vs. LLM eligibility, and cutoff on study.ecupl.edu.cn.",
      "zh": "2027 年华政新生减免档位、本硕适用范围与截点请以 study.ecupl.edu.cn 公告为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-nufe-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tuition waiver (50%–100% by merit rank) for incoming degree freshmen",
      "zh": "按综合评审名次减免首年 50%–100% 学费（具体名额以当年招生通知为准）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "NUFE undergraduate and graduate freshman window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "南财国际新生奖学金评审通常于 3–6 月进行（2027 年精确截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Finance, International Trade, Accounting & Grain Logistics",
      "zh": "本科 / 硕士新生 · 金融学、国际贸易、会计学及粮食经济物流"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to NUFE degree programs in Nanjing",
      "zh": "申报南京财经大学南京校区全日制学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://english.nufe.edu.cn/Admission1/International_Student_Admission.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 NUFE freshman tuition-waiver percentages and deadline on english.nufe.edu.cn.",
      "zh": "2027 年南财新生学费减免比例与截止时间请以 english.nufe.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-lixin-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tiered tuition reduction for top incoming business & accounting freshmen (2027 TBC)",
      "zh": "面向会计、金融与精算方向新生提供首年分档学费减免（2027 额度待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Lixin incoming freshman merit review runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "立信国际新生卓越奖学金通常于 3–6 月随招生录取评审（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor Freshmen · Accounting, Auditing, Finance & Risk Management",
      "zh": "来华本科新生 · 会计学、审计学、金融学与风险管理"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens newly admitted to undergraduate programs at Shanghai Lixin",
      "zh": "获上海立信会计金融学院本科新生录取资格的非中国籍公民"
    },
    "officialSourceUrl": "https://en.lixin.edu.cn/14/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 Lixin freshman merit brackets and application cutoff on en.lixin.edu.cn.",
      "zh": "2027 年立信新生卓越奖学金资助分档及截止日请以 en.lixin.edu.cn 公告为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-bwu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year partial tuition waiver for incoming logistics & economics freshmen (2027 TBC)",
      "zh": "面向物流工程、供应链与经管方向新生提供首年分档学费减免（2027 待定）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BWU freshman merit evaluation runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "北京物资学院新生奖学金随学历生申请于 3–6 月评定（2027 截止日待官宣）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Supply Chain, Logistics Engineering & Futures",
      "zh": "本科 / 硕士新生 · 供应链管理、物流工程与期货金融"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants to Beijing Wuzi University",
      "zh": "报考北京物资学院全日制学历项目的非中国籍国际新生"
    },
    "officialSourceUrl": "https://is.bwu.edu.cn/list.jsp?urltype=tree.TreeTempUrl&wbtreeid=1024",
    "missingFieldsNote": {
      "en": "Confirm 2027 BWU freshman tuition-waiver tiers and closing date on is.bwu.edu.cn.",
      "zh": "2027 年北京物资学院新生学费减免档位及截止时间请以 is.bwu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-suibe-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Partial first-year tuition waiver by merit rank for incoming degree freshmen (2027 TBC)",
      "zh": "依据新生录取排名提供首年部分学费减免（2027 具体档位待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SUIBE freshman excellence assessment runs Mar – May (2027 exact cutoff TBC)",
      "zh": "上外贸新生学业卓越奖学金通常于 3–5 月评定（2027 年精确截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · International Trade, WTO Law, Finance & Analytics",
      "zh": "本科 / 硕士新生 · 国际经济与贸易、WTO 法务、金融与商业分析"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants to SUIBE Songjiang and Gubei campuses",
      "zh": "报考上海对外经贸大学松江及古北校区学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://iso.suibe.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 SUIBE freshman excellence quota, waiver rates, and cutoff on iso.suibe.edu.cn.",
      "zh": "2027 年上外贸新生卓越奖学金名额、减免比例及截止日请以 iso.suibe.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-sues-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tiered tuition waiver for top engineering & design entrants (2027 exact RMB TBC)",
      "zh": "面向工程与工业设计优异新生提供首年分档学费减免（2027 具体额度待定）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SUES incoming freshman scholarship window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "上海工程技术大学新生奖学金窗口通常为 3–6 月（2027 截止日待官宣）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Mechanical, Rail Transit, Aviation & Industrial Design",
      "zh": "本科 / 硕士新生 · 机械工程、轨道交通、航空工程与工业设计"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to Shanghai University of Engineering Science",
      "zh": "获上海工程技术大学学历项目录取的非中国籍国际新生"
    },
    "officialSourceUrl": "https://infopub.sues.edu.cn/zwhzbx/",
    "missingFieldsNote": {
      "en": "Confirm 2027 SUES freshman merit tiers and exact closing date on sies.sues.edu.cn / infopub.sues.edu.cn.",
      "zh": "2027 年上海工程技术大学新生奖学金分档金额与截止日请以学校官方国际招生网站为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-sspu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tuition waiver (partial/full tiers by admission ranking; 2027 details TBC)",
      "zh": "按入学综合排名减免首年部分或全额学费（2027 具体名额待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SSPU freshman excellence applications typically run Mar – Jun (2027 cutoff TBC)",
      "zh": "上海二工大国际新生卓越奖学金通常于 3–6 月受理（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor Freshmen · Mechatronics, Environmental Engineering, E-Commerce & Software",
      "zh": "来华本科新生 · 机电一体化、环境工程、电子商务与软件工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming undergraduate applicants to SSPU Pudong campus",
      "zh": "申报上海第二工业大学浦东校区本科项目的非中国籍新生"
    },
    "officialSourceUrl": "https://lxs.sspu.edu.cn/zsxx/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 SSPU freshman award percentages and deadline on lxs.sspu.edu.cn.",
      "zh": "2027 年上海第二工业大学新生减免比例及截止日期请以 lxs.sspu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-sbs-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year partial tuition waiver for top incoming business entrants (2027 exact tier TBC)",
      "zh": "面向优秀商科新生提供首年分档学费减免（2027 年度标准待确认）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SBS freshman excellence evaluation runs Feb – May (2027 exact cutoff TBC)",
      "zh": "上海商学院新生奖学金评审窗口通常为 2–5 月（2027 精确截点待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor Freshmen · International Business, Hospitality, FinTech & Trade",
      "zh": "来华本科新生 · 国际商务、酒店管理、金融科技与国际贸易"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming undergraduate applicants admitted to Shanghai Business School",
      "zh": "获上海商学院本科学历项目录取的非中国籍国际新生"
    },
    "officialSourceUrl": "https://iec.sbs.edu.cn/Web/List/28",
    "missingFieldsNote": {
      "en": "Confirm 2027 SBS freshman excellence tiers and closing date on iec.sbs.edu.cn.",
      "zh": "2027 年上海商学院新生卓越奖学金档位与截点请以 iec.sbs.edu.cn 最新简章为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-zjsru-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tiered tuition reduction for incoming undergraduate entrants (2027 amount TBC)",
      "zh": "面向国际本科新生提供首年分档学费减免（2027 具体额度待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "ZJSRU freshman merit review typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "浙江树人学院新生奖学金随本科招生于 3–6 月评定（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor Freshmen · International Trade, E-Commerce, Tea Culture & Nursing",
      "zh": "来华本科新生 · 国际经济与贸易、跨境电商、茶文化及护理学"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming undergraduate applicants to Zhejiang Shuren University in Hangzhou",
      "zh": "申报浙江树人学院杭州校区本科学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://english.zjsru.edu.cn/Admissions/Programs_for_International_Students/Undergraduate_Program.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 ZJSRU institutional freshman waiver tiers and cutoff on english.zjsru.edu.cn.",
      "zh": "2027 年浙江树人学院校级新生学费减免档位与截点请以 english.zjsru.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-bua-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year partial tuition waiver for incoming agricultural & life-science entrants (2027 TBC)",
      "zh": "面向都市农业与生命科学优异新生提供首年部分学费减免（2027 标准待定）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BUA incoming freshman review runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "北京农学院国际新生奖学金评审窗口通常为 3–6 月（2027 截点待公布）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Agronomy, Veterinary Medicine, Landscape & Food Safety",
      "zh": "本科 / 硕士新生 · 农学、兽医学、风景园林与食品安全"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to Beijing University of Agriculture",
      "zh": "获北京农学院学历项目录取的非中国籍国际新生"
    },
    "officialSourceUrl": "https://english.bua.edu.cn/lnternational_Students/Admission.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 BUA freshman merit waiver brackets and deadline on english.bua.edu.cn.",
      "zh": "2027 年北京农学院新生奖学金减免档位及截止时间请以 english.bua.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-hbu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tiered tuition waiver for incoming degree freshmen (2027 exact tier TBC)",
      "zh": "面向国际本硕新生提供首年分档学费减免（2027 具体档位待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "HBU freshman excellence review runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "河北大学新生卓越奖学金随学历招生于 3–6 月评定（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Optics, Chemistry, Chinese Studies & Economics",
      "zh": "本科 / 硕士新生 · 光学工程、化学、汉语言及经济学"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to Hebei University in Baoding",
      "zh": "申报河北大学保定校区全日制学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://ciee.hbu.edu.cn/en/home/list?did=6&pid=5",
    "missingFieldsNote": {
      "en": "Confirm 2027 HBU freshman excellence tiers and application cutoff on ciee.hbu.edu.cn.",
      "zh": "2027 年河北大学新生卓越奖学金标准与截点请以 ciee.hbu.edu.cn 公告为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-sdnu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year partial or full tuition waiver for incoming freshmen (2027 quota TBC)",
      "zh": "面向优秀新生提供首年部分或全额学费减免（2027 名额待官宣）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SDNU incoming freshman merit cycle typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "山东师大国际新生奖学金评审窗口通常为 3–6 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Education, Psychology, Chemistry & Chinese Literature",
      "zh": "本科 / 硕士新生 · 教育学、心理学、化学及汉语言文学"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to Shandong Normal University in Jinan",
      "zh": "获山东师范大学济南校区学历新生录取资格的非中国籍公民"
    },
    "officialSourceUrl": "https://iso.sdnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 SDNU freshman tuition-waiver brackets and deadline on iso.sdnu.edu.cn.",
      "zh": "2027 年山东师大新生学费减免档位及截止时间请以 iso.sdnu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-lnnu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tiered tuition reduction for incoming degree freshmen (2027 details TBC)",
      "zh": "面向国际学历新生提供首年分档学费减免（2027 年度详情待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "LNNU freshman merit assessment runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "辽师大国际新生奖学金评审通常于 3–6 月进行（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Education, Psychology, Marine Biology & Chinese Studies",
      "zh": "本科 / 硕士新生 · 教育学、心理学、海洋生物及汉语言专业"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to Liaoning Normal University in Dalian",
      "zh": "申报辽宁师范大学大连校区学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://gjy.lnnu.edu.cn/info/1044/2066.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 LNNU freshman merit quota and cutoff on gjy.lnnu.edu.cn.",
      "zh": "2027 年辽宁师范大学新生奖学金名额及截止日请以 gjy.lnnu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-synu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year partial tuition waiver for top incoming bachelor & master entrants (2027 TBC)",
      "zh": "面向优异本硕新生提供首年部分学费减免（2027 具体档位待公布）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SYNU incoming freshman merit review runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "沈师大国际新生奖学金评审窗口通常为 3–6 月（2027 截点待官宣）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Education, Paleontology, Tourism & International Trade",
      "zh": "本科 / 硕士新生 · 教育学、古生物学、旅游管理与国际贸易"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to Shenyang Normal University",
      "zh": "获沈阳师范大学全日制学历项目录取的非中国籍国际新生"
    },
    "officialSourceUrl": "https://cie.synu.edu.cn/zsjz/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 SYNU freshman excellence tiers and application cutoff on cie.synu.edu.cn.",
      "zh": "2027 年沈阳师范大学新生奖学金档位及截止时间请以 cie.synu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-zjnu-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tiered tuition waiver (up to 100% first-year tuition for Class A; 2027 TBC)",
      "zh": "分档减免首年学费（一等最高可免首年全额学费；2027 年度标准待定）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "ZJNU freshman excellence review runs Feb – Jun (2027 exact cutoff TBC)",
      "zh": "浙师大国际新生卓越奖学金通常于 2–6 月随录取同步评审（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Incoming Bachelor / Master Freshmen · Education, African Studies, Engineering & Business",
      "zh": "本科 / 硕士新生 · 教育学、非洲研究、工科与国际商学"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to Zhejiang Normal University in Jinhua",
      "zh": "获浙江师范大学金华校区学历项目拟录取资格的非中国籍新生"
    },
    "officialSourceUrl": "https://iso.zjnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 ZJNU freshman waiver classes, renewal GPA, and cutoff on iso.zjnu.edu.cn.",
      "zh": "2027 年浙师大新生学费减免等第、续评标准与截点请以 iso.zjnu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-bit-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Faculty/key-lab RA monthly research stipend + tiered graduate tuition support (2027 RMB tier TBC)",
      "zh": "导师与重点实验室助研月度津贴叠加研究生分档学费减免（2027 年具体金额依课题组定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BIT graduate research intake & PI RA nomination runs Nov – May (2027 cutoff TBC)",
      "zh": "北理工研究生助研名额通常随 11 月至次年 5 月硕博招生由导师及学院评定"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Full-Time Research) · AI, Aerospace, Autonomous Systems & Materials",
      "zh": "全日制硕士 / 博士科研型 · 人工智能、宇航、无人系统与新材料"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate researchers endorsed by a BIT principal investigator / doctoral advisor",
      "zh": "获北京理工大学博士或硕士导师课题组科研接收意向的非中国籍研究生"
    },
    "officialSourceUrl": "https://isc.bit.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 BIT RA monthly allowance floor, tuition-waiver match, and lab deadline on isc.bit.edu.cn.",
      "zh": "2027 年北理工助研津贴下限、学费配套及实验室申报截点请以 isc.bit.edu.cn 及学院通知为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-buct-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Supervisor-funded lab RA stipend + potential graduate tuition reduction (exact 2027 RMB TBC)",
      "zh": "课题组助研津贴结合研究生学费减免评定（2027 年度具体人民币档位待官宣）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BUCT postgraduate research & RA allocation runs Dec – May (2027 exact cutoff TBC)",
      "zh": "北化硕博科研助研岗位通常于 12 月至次年 5 月随导师双选分配（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Chemical Engineering, Polymer Materials, Catalysis & Bioprocesses",
      "zh": "硕士 / 博士 · 化学工程、高分子材料、绿色催化与生物化工"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate candidates joining BUCT state/provincial key laboratories",
      "zh": "进入北京化工大学省部级及以上重点实验室开展科研的非中国籍硕博生"
    },
    "officialSourceUrl": "https://en-sie.buct.edu.cn/main.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 BUCT RA stipend schedule and tuition-waiver pairing on en-sie.buct.edu.cn.",
      "zh": "2027 年北化研究生助研津贴标准与学费减免衔接办法请以 en-sie.buct.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-bjtu-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Lab-funded RA monthly allowance + institutional graduate tuition tier (2027 RMB TBC)",
      "zh": "国家及省部级实验室助研月度津贴结合校级学费减免（2027 标准待公布）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BJTU postgraduate RA evaluation runs Dec – May (2027 exact cutoff TBC)",
      "zh": "北交大研究生助研资助通常于 12 月至次年 5 月随导师课题评审（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate · High-Speed Rail Transit, Traffic Control, Telecom & AI",
      "zh": "硕士 / 博士 · 高速铁路工程、交通信息控制、通信与人工智能"
    },
    "nationalityScope": {
      "en": "Non-Chinese Master/PhD researchers supervised by BJTU research faculty",
      "zh": "获北京交通大学科研导师接收并参与重点课题研究的非中国籍硕博生"
    },
    "officialSourceUrl": "https://en.bjtu.edu.cn/international/overview11/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 BJTU RA monthly rate and tuition-waiver eligibility on en.bjtu.edu.cn.",
      "zh": "2027 年北交大研究生助研津贴额度与学费减免条件请以 en.bjtu.edu.cn 官网为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-bjut-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Faculty RA monthly stipend + potential graduate tuition reduction (2027 exact tier TBC)",
      "zh": "导师课题助研津贴叠加研究生学费减免评定（2027 年度具体额度待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "BJUT graduate RA review aligns with spring/autumn doctoral & master intake Dec – May",
      "zh": "北工大硕博助研岗位随 12 月至次年 5 月研究生招生及导师课题评审同步确定"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Civil Infrastructure, Laser Engineering, AI & Environmental Tech",
      "zh": "硕士 / 博士 · 土木基础设施、激光工程、人工智能与环境科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese full-time graduate students joining BJUT funded research groups",
      "zh": "进入北京工业大学科研课题组开展全职研究工作的非中国籍硕博学生"
    },
    "officialSourceUrl": "https://isa.bjut.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 BJUT RA monthly allowance range and school-level tuition waiver rules on isa.bjut.edu.cn.",
      "zh": "2027 年北工大助研津贴区间及院级学费减免衔接办法请以 isa.bjut.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-ustb-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Key-lab RA research allowance + tiered graduate tuition waiver (2027 RMB tier TBC)",
      "zh": "重点实验室助研津贴与分档研究生学费减免协同资助（2027 具体金额待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "USTB graduate research & RA review runs Dec – May (2027 exact cutoff TBC)",
      "zh": "北科大重点实验室助研评审通常于 12 月至次年 5 月随硕博招生开展（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate · New Materials, Metallurgy, Robotics & Corrosion Science",
      "zh": "硕士 / 博士 · 新材料、冶金工程、机器人与腐蚀防护科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese postgraduate researchers accepted into USTB State Key Laboratories",
      "zh": "获北京科技大学国家及省部级重点实验室接收的非中国籍硕博研究生"
    },
    "officialSourceUrl": "https://iscen.ustb.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 USTB key-lab RA stipend standards and deadline on iscen.ustb.edu.cn.",
      "zh": "2027 年北京科技大学重点实验室助研津贴标准与申报截点请以 iscen.ustb.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-cau-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Advisor-funded agricultural lab RA stipend + graduate tuition waiver tier (2027 TBC)",
      "zh": "导师课题组助研津贴叠加研究生分档学费减免（2027 具体标准待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CAU graduate RA allocation runs Dec – May alongside doctoral & master admissions",
      "zh": "中国农大硕博助研岗随 12 月至次年 5 月研究生招生及导师课题评审同步推进"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Crop Genomics, Animal Science, Food Bioengineering & Smart Farming",
      "zh": "硕士 / 博士 · 作物基因组学、动物科学、食品生物工程与智慧农业"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate students joining CAU research teams in Beijing",
      "zh": "加入中国农业大学北京校区科研团队的非中国籍全日制硕博研究生"
    },
    "officialSourceUrl": "https://admissions.cau.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CAU RA monthly floor and graduate tuition-waiver compatibility on admissions.cau.edu.cn.",
      "zh": "2027 年中国农大助研最低月补标准及学费减免配套政策请以 admissions.cau.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-cumt-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Key-lab RA monthly stipend + tiered graduate tuition support (2027 exact RMB TBC)",
      "zh": "重点实验室助研津贴结合校级研究生学费支持（2027 具体额度待公布）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CUMT postgraduate RA assessment runs Dec – May (2027 exact cutoff TBC)",
      "zh": "中国矿大研究生助研评选通常于 12 月至次年 5 月随导师课题开展（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Deep Geotechnical Engineering, Clean Coal, Mining Safety & Geomatics",
      "zh": "硕士 / 博士 · 深地岩土工程、清洁能源、矿山安全与测绘科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese Master and PhD researchers admitted to CUMT Xuzhou research institutes",
      "zh": "获中国矿业大学徐州校区科研院所录取的非中国籍硕博研究生"
    },
    "officialSourceUrl": "https://sac.cumt.edu.cn/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 CUMT RA monthly allowance range and tuition waiver pairing on sac.cumt.edu.cn.",
      "zh": "2027 年中国矿大助研月度津贴区间及学费减免办法请以 sac.cumt.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-hfut-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Faculty RA research stipend + potential graduate tuition waiver (2027 RMB tier TBC)",
      "zh": "学院及导师科研助研补助叠加研究生分档学费减免（2027 年度标准待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "HFUT graduate RA review runs Dec – May alongside postgraduate admissions",
      "zh": "合工大研究生助研资助随 12 月至次年 5 月硕博招生录取同步评定"
    },
    "degreeScope": {
      "en": "Master / Doctorate · New Energy Vehicles, Robotics, Computer Science & Power Electronics",
      "zh": "硕士 / 博士 · 新能源汽车、机器人、计算机与电力电子"
    },
    "nationalityScope": {
      "en": "Non-Chinese Master and PhD candidates joining HFUT Hefei engineering laboratories",
      "zh": "进入合肥工业大学合肥校区工科实验室开展科研的非中国籍硕博生"
    },
    "officialSourceUrl": "https://admission.hfut.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 HFUT RA stipend range and application procedure on admission.hfut.edu.cn.",
      "zh": "2027 年合工大研究生助研津贴区间及申请流程请以 admission.hfut.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-ecust-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Lab-funded monthly RA stipend + tiered graduate tuition reduction (2027 RMB TBC)",
      "zh": "课题组月度助研津贴结合校院级研究生学费减免（2027 具体标准待公布）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "ECUST graduate RA allocation runs Dec – May (2027 exact cutoff TBC)",
      "zh": "华东理工研究生助研名额通常于 12 月至次年 5 月评定（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Chemical Engineering, Bioreactors, Pharmacy & Materials Physics",
      "zh": "硕士 / 博士 · 化学工程、生物反应器、制药工程与材料物理"
    },
    "nationalityScope": {
      "en": "Non-Chinese postgraduate students accepted into ECUST Shanghai research labs",
      "zh": "获华东理工大学上海校区科研实验室接收的非中国籍硕博研究生"
    },
    "officialSourceUrl": "https://cie.ecust.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 ECUST RA stipend tiers and tuition-waiver pairing on cie.ecust.edu.cn.",
      "zh": "2027 年华东理工大学助研津贴档位与学费配套政策请以 cie.ecust.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-hhu-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Advisor-funded RA monthly allowance + potential tuition waiver tier (2027 details TBC)",
      "zh": "导师科研助研月度补助结合校级研究生学费减免（2027 具体标准待公布）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "HHU graduate RA screening runs Dec – May alongside postgraduate admissions",
      "zh": "河海大学硕博助研岗位随 12 月至次年 5 月研究生招生录取同步审核"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Hydraulic Engineering, Hydrology, Coastal Tech & Civil Structures",
      "zh": "硕士 / 博士 · 水利水电工程、水文学、海岸工程与土木结构"
    },
    "nationalityScope": {
      "en": "Non-Chinese Master and PhD candidates joining Hohai University research teams",
      "zh": "加入河海大学水利、水文或土木科研团队的非中国籍硕博生"
    },
    "officialSourceUrl": "https://ie.hhu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 HHU RA allowance tiers and graduate tuition waiver rules on ie.hhu.edu.cn.",
      "zh": "2027 年河海大学研究生助研补助标准及学费减免政策请以 ie.hhu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-upc-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Research-group RA monthly stipend + tiered graduate tuition waiver (2027 RMB TBC)",
      "zh": "课题组助研津贴结合研究生分档学费减免（2027 年具体金额待公布）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "UPC graduate RA review runs Dec – May (2027 exact cutoff TBC)",
      "zh": "石大华东研究生助研资助通常于 12 月至次年 5 月评定（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Petroleum Engineering, Hydrogen Energy, Carbon Capture & Marine Tech",
      "zh": "硕士 / 博士 · 石油与天然气工程、氢能、碳捕集与海洋工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese Master and PhD students supervised by UPC Qingdao research faculty",
      "zh": "获中国石油大学（华东）青岛校区科研导师接收的非中国籍硕博研究生"
    },
    "officialSourceUrl": "https://cie.upc.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 UPC RA stipend levels and tuition waiver pairing on cie.upc.edu.cn.",
      "zh": "2027 年中国石油大学（华东）助研津贴标准与学费减免政策请以 cie.upc.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-cupb-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Supervisor RA monthly research stipend + graduate tuition waiver tier (2027 RMB TBC)",
      "zh": "导师课题助研津贴叠加研究生分档学费减免（2027 具体额度待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CUPB graduate RA review runs Dec – May alongside postgraduate intake",
      "zh": "中石大北京研究生助研评审随 12 月至次年 5 月硕博招生录取同步开展"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Reservoir Engineering, Geophysics, Chemical Catalysis & Carbon Neutrality",
      "zh": "硕士 / 博士 · 油气田开发、地球物理、化学催化与碳中和工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese Master/PhD researchers accepted into CUPB Beijing research laboratories",
      "zh": "获中国石油大学（北京）科研实验室及导师团队接收的非中国籍硕博生"
    },
    "officialSourceUrl": "https://www.cup.edu.cn/overseas/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CUPB RA stipend floor and tuition waiver pairing on cup.edu.cn/overseas.",
      "zh": "2027 年中石大北京助研津贴下限及学费减免规定请以 www.cup.edu.cn/overseas 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-cugb-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Faculty/key-lab RA allowance + tiered graduate tuition support (2027 exact tier TBC)",
      "zh": "重点实验室及导师助研津贴结合分档学费减免（2027 具体标准待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CUGB graduate RA nomination runs Dec – May (2027 exact cutoff TBC)",
      "zh": "地大北京硕博助研岗位通常于 12 月至次年 5 月随导师双选分配（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Geology, Mineral Resources, Remote Sensing & Groundwater Hydrology",
      "zh": "硕士 / 博士 · 地质学、矿产资源、遥感测绘与地下水文学"
    },
    "nationalityScope": {
      "en": "Non-Chinese Master and PhD candidates joining CUGB geoscience research groups",
      "zh": "加入中国地质大学（北京）地球科学科研团队的非中国籍硕博研究生"
    },
    "officialSourceUrl": "https://bm.cugb.edu.cn/gjhzyjl-en/study-in-cugb/admission/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CUGB RA stipend range and tuition-waiver rules on bm.cugb.edu.cn.",
      "zh": "2027 年中国地质大学（北京）助研标准及学费配套请以学校国际合作与交流处官网为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-xidian-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "PI/lab-funded RA monthly stipend + potential graduate tuition reduction (2027 RMB TBC)",
      "zh": "导师实验室助研月补结合学校研究生学费减免评定（2027 具体金额待公布）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Xidian graduate RA review runs Dec – May alongside ICT doctoral & master intake",
      "zh": "西电研究生助研评定通常于 12 月至次年 5 月随硕博招生同步推进"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Microelectronics, Radar, Cybersecurity, AI & Telecommunications",
      "zh": "硕士 / 博士 · 微电子学、雷达探测、网络安全、人工智能与通信工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese postgraduate researchers endorsed by Xidian ICT faculty labs",
      "zh": "获西安电子科技大学电子信息及微电子导师实验室接收的非中国籍硕博生"
    },
    "officialSourceUrl": "https://sie.xidian.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Xidian RA stipend range and Huashan tuition-waiver pairing on sie.xidian.edu.cn.",
      "zh": "2027 年西电助研津贴标准及与华山奖学金衔接规则请以 sie.xidian.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-neu-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Key-lab RA monthly stipend + tiered graduate tuition support (2027 RMB tier TBC)",
      "zh": "重点实验室助研津贴结合研究生分档学费减免（2027 具体标准待公布）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "NEU postgraduate RA evaluation runs Dec – May (2027 exact cutoff TBC)",
      "zh": "东北大学研究生助研评审通常于 12 月至次年 5 月随导师课题开展（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Industrial Automation, AI, Ferrous Metallurgy & Computer Systems",
      "zh": "硕士 / 博士 · 工业自动化、人工智能、钢铁冶金与计算机系统"
    },
    "nationalityScope": {
      "en": "Non-Chinese Master and PhD researchers admitted to NEU Shenyang key labs",
      "zh": "进入东北大学沈阳校区国家重点实验室开展科研的非中国籍硕博研究生"
    },
    "officialSourceUrl": "https://www.sie.neu.edu.cn/ieenglish/",
    "missingFieldsNote": {
      "en": "Confirm 2027 NEU RA monthly allowance and tuition waiver pairing on sie.neu.edu.cn.",
      "zh": "2027 年东北大学重点实验室助研补助及学费减免政策请以 sie.neu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-pumc-research-assistantship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Institute/PI-funded biomedical RA stipend + graduate fee support (2027 exact tier TBC)",
      "zh": "所院与导师科研助研补助结合研究生培养经费支持（2027 年度标准待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "PUMC graduate research intake & PI RA review runs Nov – Apr (2027 cutoff TBC)",
      "zh": "协和医学院硕博助研名额随 11 月至次年 4 月科研型招生及导师评审确定"
    },
    "degreeScope": {
      "en": "Master / Doctorate · Biomedical Sciences, Immunology, Oncology, Pharmacology & Public Health",
      "zh": "硕士 / 博士 · 生物医学、免疫学、肿瘤学、药理学与公共卫生"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate researchers accepted by PUMC/CAMS institutes and clinical hospitals",
      "zh": "获北京协和医学院暨中国医学科学院各所院导师接收的非中国籍硕博生"
    },
    "officialSourceUrl": "https://mdadmission.pumc.edu.cn/mdweb/site!index",
    "missingFieldsNote": {
      "en": "Confirm 2027 PUMC institute-level RA stipend schedule and deadline on mdadmission.pumc.edu.cn.",
      "zh": "2027 年北京协和医学院各所院助研标准与截点请以学校官方研究生招生网为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-tmu-belt-road-medical": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC/Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 一带一路标准：免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Belt & Road medical postgraduate track typically runs Dec – Mar (2027 exact cutoff TBC)",
      "zh": "天医“一带一路”医学研究生专项通常于 12 月至次年 3 月申报（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Clinical Medicine, Oncology, Neurology & Public Health",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 临床医学、肿瘤学、神经科学与公共卫生"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical graduates from Belt & Road partner countries applying to TMU",
      "zh": "申报天津医科大学医学硕博项目的“一带一路”共建国家非中国籍医学毕业生"
    },
    "officialSourceUrl": "https://www.tmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 TMU Belt & Road medical quota, CSC agency code, and deadline on tmu.edu.cn.",
      "zh": "2027 年天津医科大学“一带一路”医学名额、机构代码与截点请以 tmu.edu.cn 官网为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-tjutcm-belt-road-tcm": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD (¥2,500 BA)",
      "zh": "CSC 专项标准：免学费 + 宿舍 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月（本科 ¥2,500）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Belt & Road TCM scholarship cycle typically runs Dec – Mar (2027 exact cutoff TBC)",
      "zh": "天中“一带一路”中医药专项通常于 12 月至次年 3 月开放申请（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (<35) / Doctorate (<40) · Acupuncture, TCM Internal Medicine & Pharmacology",
      "zh": "本科 / 硕士（<35岁）/ 博士（<40岁） · 针灸推拿、中医内科学与中药学"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants from Belt & Road countries pursuing TCM degrees at TJUTCM",
      "zh": "申报天津中医药大学学历项目的“一带一路”沿线国家非中国籍学生"
    },
    "officialSourceUrl": "https://iec.tjutcm.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 TJUTCM Belt & Road TCM degree tracks and cutoff date on iec.tjutcm.edu.cn.",
      "zh": "2027 年天津中医药大学“一带一路”项目招生目录与截点请以 iec.tjutcm.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-syphu-belt-road-pharma": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full tuition + insurance + institutional living allowance (2027 exact RMB stipend tier TBC)",
      "zh": "免学费 + 综合医保 + 校级生活补助（2027 年度具体生活费月补标准待官宣）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SYPHU Belt & Road pharmacy application window typically runs Jan – May (2027 cutoff TBC)",
      "zh": "沈药“一带一路”药学专项通常于 1–5 月受理申报（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (<35) / Doctorate (<40) · Pharmaceutics, Medicinal Chemistry & Clinical Pharmacy",
      "zh": "本科 / 硕士（<35岁）/ 博士（<40岁） · 药剂学、药物化学与临床药学"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants from Belt & Road partner countries entering pharmacy tracks at SYPHU",
      "zh": "报考沈阳药科大学药学与生物制药专业的“一带一路”共建国家非中国籍学生"
    },
    "officialSourceUrl": "https://iso.syphu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 SYPHU Belt & Road living-stipend amount, housing coverage, and deadline on iso.syphu.edu.cn.",
      "zh": "2027 年沈药“一带一路”专项生活费数额、住宿保障及截点请以 iso.syphu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-dmu-belt-road-medical": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 一带一路标准：免学费 + 宿舍 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "DMU Belt & Road postgraduate medical cycle runs Dec – Mar (2027 exact cutoff TBC)",
      "zh": "大医“一带一路”医学硕博专项通常于 12 月至次年 3 月申报（2027 截点待公布）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Clinical Medicine, Stomatology & Integrative Oncology",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 临床医学、口腔医学与中西医结合肿瘤学"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical graduates from Belt & Road partner countries applying to DMU",
      "zh": "申报大连医科大学临床及口腔医学硕博项目的“一带一路”共建国家外籍医学毕业生"
    },
    "officialSourceUrl": "https://www.dmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 DMU Belt & Road clinical specialty list and cutoff date on dmu.edu.cn.",
      "zh": "2027 年大连医科大学“一带一路”可报临床专业清单及截点请以 dmu.edu.cn 官网为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-hebmu-belt-road-medical": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 一带一路标准：免学费 + 宿舍 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "HEBMU Belt & Road postgraduate medical window typically runs Dec – Mar (2027 TBC)",
      "zh": "河北医大“一带一路”医学研究生专项通常于 12 月至次年 3 月开放（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Cardiovascular Medicine, Pathology & Forensic Medicine",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 心血管医学、病理学与法医学"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical candidates from Belt & Road partner countries applying to HEBMU",
      "zh": "报考河北医科大学医学硕博项目的“一带一路”共建国家非中国籍学生"
    },
    "officialSourceUrl": "https://iec.hebmu.edu.cn/a/2026/01/14/947C4F29558A4E94BFE84686CB048026.html",
    "missingFieldsNote": {
      "en": "Confirm 2027 HEBMU Belt & Road medical quota and closing date on iec.hebmu.edu.cn.",
      "zh": "2027 年河北医科大学“一带一路”医学名额及截点请以 iec.hebmu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-xzhmu-belt-road-medical": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full tuition waiver + medical insurance + tiered clinical/graduate stipend (2027 RMB TBC)",
      "zh": "全额学费减免 + 综合医保 + 分档临床研究生生活补助（2027 年具体金额待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "XZHMU Belt & Road specialty window typically runs Jan – May (2027 exact cutoff TBC)",
      "zh": "徐医大“一带一路”医学专项通常于 1–5 月受理申报（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Anesthesiology, Critical Care, Cell Therapy & Public Health",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 麻醉学、重症医学、细胞治疗与公共卫生"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical professionals and graduates from Belt & Road partner states",
      "zh": "来自“一带一路”共建国家的非中国籍临床医师与医学本科毕业生"
    },
    "officialSourceUrl": "https://gjjy.xzhmu.edu.cn/info/1010/2412.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 XZHMU Belt & Road stipend tier, dorm coverage, and deadline on gjjy.xzhmu.edu.cn.",
      "zh": "2027 年徐医大“一带一路”专项生活费标准、住宿及截点请以 gjjy.xzhmu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-ahmu-belt-road-medical": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 一带一路标准：免学费 + 宿舍 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "AHMU Belt & Road postgraduate medical cycle runs Dec – Mar (2027 exact cutoff TBC)",
      "zh": "安医大“一带一路”医学硕博专项通常于 12 月至次年 3 月申请（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Dermatology, Epidemiology, Pharmacology & Clinical Medicine",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 皮肤病与性病学、流行病学、药理学与临床医学"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical candidates from Belt & Road partner countries applying to AHMU",
      "zh": "申报安徽医科大学医学硕博项目的“一带一路”共建国家非中国籍学生"
    },
    "officialSourceUrl": "https://gjy.ahmu.edu.cn/2025/1126/c6038a193883/page.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 AHMU Belt & Road specialty openings and cutoff date on gjy.ahmu.edu.cn.",
      "zh": "2027 年安徽医科大学“一带一路”医学专业目录及截点请以 gjy.ahmu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-fjmu-belt-road-medical": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full tuition waiver + medical insurance + Maritime Silk Road stipend tier (2027 TBC)",
      "zh": "全额学费减免 + 综合医保 + 福建海丝专项分档生活补助（2027 具体额度待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "FJMU Maritime Silk Road intake typically runs Jan – May (2027 exact cutoff TBC)",
      "zh": "福建医大海丝医学专项通常于 1–5 月开放申报（2027 精确截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (<35) / Doctorate (<40) · Clinical Medicine, Stomatology & Medical Technology",
      "zh": "本科 / 硕士（<35岁）/ 博士（<40岁） · 临床医学、口腔医学与医学技术"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Maritime Silk Road and Belt & Road partner countries",
      "zh": "海上丝绸之路及“一带一路”共建国家非中国籍医学申请者"
    },
    "officialSourceUrl": "https://oec.fjmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 FJMU Maritime Silk Road stipend tier, dorm support, and cutoff on oec.fjmu.edu.cn.",
      "zh": "2027 年福建医大海丝专项生活费标准、住宿与截止日请以 oec.fjmu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-gdmu-belt-road-medical": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition waiver + insurance for Belt & Road health trainees (2027 RMB TBC)",
      "zh": "面向“一带一路”医学人才提供全额或部分学费减免及综合医保（2027 细节待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "GDMU Belt & Road medical review runs Feb – Jun (2027 exact cutoff TBC)",
      "zh": "广东医大“一带一路”医学专项随春秋季招生于 2–6 月评定（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (<35) · Clinical Medicine, Tropical Medicine, Nursing & Medical Imaging",
      "zh": "本科 / 硕士（<35岁） · 临床医学、热带医学、护理学与医学影像技术"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road and ASEAN partner countries applying to GDMU",
      "zh": "报考广东医科大学的“一带一路”及东盟国家非中国籍医学生"
    },
    "officialSourceUrl": "https://en.gdmu.edu.cn/info/1025/1265.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 GDMU Belt & Road waiver brackets and deadline on en.gdmu.edu.cn.",
      "zh": "2027 年广东医科大学“一带一路”奖学金减免档位及截止时间请以 en.gdmu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-njmu-belt-road-medical": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 一带一路标准：免学费 + 宿舍 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "NJMU Belt & Road postgraduate medical window typically runs Dec – Mar (2027 cutoff TBC)",
      "zh": "南医大“一带一路”医学硕博专项通常于 12 月至次年 3 月申请（2027 截点待公布）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Reproductive Medicine, Global Public Health & Clinical Surgery",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 生殖医学、全球公共卫生与临床外科学"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical and public-health graduates from Belt & Road countries",
      "zh": "申报南京医科大学重点医学方向的“一带一路”共建国家外籍医学毕业生"
    },
    "officialSourceUrl": "https://xxgk.njmu.edu.cn/zsks/",
    "missingFieldsNote": {
      "en": "Confirm 2027 NJMU Belt & Road agency track and cutoff date on xxgk.njmu.edu.cn.",
      "zh": "2027 年南京医科大学“一带一路”项目通道及截止日请以学校官方招生网为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-sdutcm-belt-road-tcm": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full tuition waiver + insurance + Qilu TCM cooperation allowance (2027 exact RMB TBC)",
      "zh": "全额学费减免 + 综合医保 + 齐鲁中医药合作生活补助（2027 年度标准待官宣）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SDUTCM Belt & Road TCM applications typically run Jan – May (2027 exact cutoff TBC)",
      "zh": "山东中医药大学“一带一路”专项通常于 1–5 月受理申报（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (<35) / Doctorate (<40) · Acupuncture, Tuina, Herbal Formulas & TCM Classics",
      "zh": "本科 / 硕士（<35岁）/ 博士（<40岁） · 针灸推拿、方剂学与中医经典临床"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants from Belt & Road partner countries entering SDUTCM degree tracks",
      "zh": "报考山东中医药大学学历项目的“一带一路”共建国家非中国籍学生"
    },
    "officialSourceUrl": "https://gjjiaoyu.sdutcm.edu.cn/info/1158/2261.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 SDUTCM Belt & Road stipend tier, dorm allocation, and cutoff on gjjiaoyu.sdutcm.edu.cn.",
      "zh": "2027 年山东中医药大学“一带一路”生活费档位、住宿及截点请以 gjjiaoyu.sdutcm.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-zcmu-belt-road-tcm": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full tuition waiver + insurance + Belt & Road clinical/graduate grant (2027 RMB TBC)",
      "zh": "全额学费减免 + 综合医保 + “一带一路”中医药研修补助（2027 标准待公布）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "ZCMU Belt & Road medical window typically runs Jan – May (2027 exact cutoff TBC)",
      "zh": "浙中医大“一带一路”专项通常于 1–5 月开放申报（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (<35) / Doctorate (<40) · Integrative Medicine, Acupuncture & Chinese Materia Medica",
      "zh": "本科 / 硕士（<35岁）/ 博士（<40岁） · 中西医结合、针灸推拿与中药学"
    },
    "nationalityScope": {
      "en": "Non-Chinese students from Belt & Road partner countries admitted to ZCMU Hangzhou",
      "zh": "获浙江中医药大学杭州校区学历项目录取的“一带一路”共建国家外籍学生"
    },
    "officialSourceUrl": "https://iec.zcmu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 ZCMU Belt & Road stipend levels and application deadline on iec.zcmu.edu.cn.",
      "zh": "2027 年浙中医大“一带一路”专项资助额度与截点请以 iec.zcmu.edu.cn 官网为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-hebut-belt-road-tech": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 一带一路标准：免学费 + 宿舍 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "HEBUT Belt & Road engineering cycle typically runs Dec – Mar (2027 exact cutoff TBC)",
      "zh": "河北工大“一带一路”工科专项通常于 12 月至次年 3 月申报（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Smart Grid, Electrical Apparatus, Chemical Tech & Civil Eng",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 智能电网、电器工程、化工工艺与土木工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese engineering graduates from Belt & Road partner countries applying to HEBUT",
      "zh": "报考河北工业大学工科硕博项目的“一带一路”共建国家非中国籍工程师与毕业生"
    },
    "officialSourceUrl": "https://eweb.hebut.edu.cn/admission/InternationalStudents/CI/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 HEBUT Belt & Road technical quota and closing date on eweb.hebut.edu.cn.",
      "zh": "2027 年河北工业大学“一带一路”工科指标与截点请以 eweb.hebut.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-neepu-belt-road-power": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 一带一路标准：免学费 + 宿舍 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "NEEPU Belt & Road power-engineering cycle runs Dec – Mar (2027 exact cutoff TBC)",
      "zh": "东北电力“一带一路”能源电力专项通常于 12 月至次年 3 月开放（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · High-Voltage Transmission, Wind/Solar Grid & Thermal Power",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 高电压输电、风光并网与热能动力工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese electrical and energy engineering applicants from Belt & Road nations",
      "zh": "申报东北电力大学能源电力硕博项目的“一带一路”共建国家非中国籍学生"
    },
    "officialSourceUrl": "https://cie.neepu.edu.cn/zsxx/zsjz.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 NEEPU Belt & Road energy track quota and deadline on cie.neepu.edu.cn.",
      "zh": "2027 年东北电力大学“一带一路”能源电力指标与截点请以 cie.neepu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-sau-belt-road-aero": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition waiver + insurance for Belt & Road aviation engineering entrants (2027 TBC)",
      "zh": "面向“一带一路”航空与无人机工程学生提供全额或部分学费减免及医保（2027 待定）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "SAU Belt & Road technical intake runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "沈航“一带一路”航空技术专项通常于 3–6 月随招生录取评审（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (<35) · Aeronautical Engineering, Avionics, Aircraft Maintenance & UAVs",
      "zh": "本科 / 硕士（<35岁） · 航空宇航工程、航空电子、飞机维修与无人机系统"
    },
    "nationalityScope": {
      "en": "Non-Chinese engineering applicants from Belt & Road partner countries admitted to SAU",
      "zh": "获沈阳航空航天大学航空工程及技术专业录取的“一带一路”沿线国家外籍学生"
    },
    "officialSourceUrl": "https://en.sau.edu.cn/Admission/Programs/Undergraduate_Programs.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 SAU Belt & Road tuition-waiver brackets and deadline on en.sau.edu.cn.",
      "zh": "2027 年沈阳航空航天大学“一带一路”减免档位及截止时间请以 en.sau.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-23"
  },
  "schol-ex2027-cust-belt-road-opto": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 一带一路标准：免学费 + 宿舍 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CUST Belt & Road photonics & engineering cycle runs Dec – Mar (2027 exact cutoff TBC)",
      "zh": "长春理工“一带一路”光电工程专项通常于 12 月至次年 3 月申报（2027 截点待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Optical Engineering, Laser Technology & Precision Instruments",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 光学工程、激光技术与精密仪器"
    },
    "nationalityScope": {
      "en": "Non-Chinese optics and engineering candidates from Belt & Road partner states",
      "zh": "申报长春理工大学光电与仪器硕博项目的“一带一路”共建国家外籍学生"
    },
    "officialSourceUrl": "https://sie.cust.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CUST Belt & Road photonics quota and closing date on sie.cust.edu.cn.",
      "zh": "2027 年长春理工大学“一带一路”光电名额及截点请以 sie.cust.edu.cn 官网为准。"
    },
    "verifiedAt": "2026-12-23"
  }
}

export const SCHOLARSHIP_SHARD_26_EXCELLENCE: Scholarship[] = [
  {
    "id": "schol-ex2027-cnu-freshman-excellence",
    "slug": "schol-ex2027-cnu-freshman-excellence",
    "name": {
      "en": "Capital Normal University International Freshman Excellence Scholarship",
      "zh": "首都师范大学国际本科新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-capital-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://cie.cnu.edu.cn/lhlx/rxsq/index.htm",
    "summary": {
      "en": "Capital Normal University International Freshman Excellence Scholarship hosted by Capital Normal University (首都师范大学). Recognizes top incoming international undergraduates with tiered first-year tuition waivers in education, humanities, and natural sciences; annual renewal depends on first-year academic standing.",
      "zh": "首都师范大学（Capital Normal University）设立的国际本科新生卓越奖学金，面向教育学、人文社科与理科等专业优秀国际新生提供分档首年学费减免，续评依首学年学业成绩与出勤表现审核。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese high school graduates under age 25 applying for first-year bachelor entry at CNU",
        "zh": "25 周岁以下、具备高中毕业学历并申报首都师范大学本科项目的非中国籍新生"
      },
      {
        "en": "Strong secondary academic transcripts and HSK 4+ (Chinese-taught) or equivalent readiness",
        "zh": "高中阶段学业成绩优良，中文授课项目一般需达到 HSK 4 级及以上水平"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-bisu-freshman-excellence",
    "slug": "schol-ex2027-bisu-freshman-excellence",
    "name": {
      "en": "BISU International Freshman Academic Excellence Scholarship",
      "zh": "北京第二外国语学院国际新生学业卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-international-studies-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://admission.bisu.edu.cn/",
    "summary": {
      "en": "BISU International Freshman Academic Excellence Scholarship hosted by Beijing International Studies University (北京第二外国语学院). Rewards high-achieving first-year international entrants in tourism management, hospitality, multilingual translation, and international trade with tiered tuition reductions.",
      "zh": "北京第二外国语学院（Beijing International Studies University）设立的国际新生学业卓越奖学金，面向旅游管理、酒店管理、翻译及国际经贸等专业优秀国际新生给予分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens applying as incoming degree freshmen to BISU without concurrent full CSC/BGS funding",
        "zh": "申报北二外学历新生项目且未同时获得 CSC 或北京市政府全额资助的非中国籍学生"
      },
      {
        "en": "Competitive prior academic record and interview performance in Chinese or English track",
        "zh": "具备优异的前置学历成绩并通过学校中文或英文授课项目入学面试"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-btbu-freshman-excellence",
    "slug": "schol-ex2027-btbu-freshman-excellence",
    "name": {
      "en": "BTBU International Freshman Excellence & Merit Tuition Scholarship",
      "zh": "北京工商大学国际新生卓越学费奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-technology-and-business-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjjy.btbu.edu.cn/docs/2026-03/83c62e89b7684de8b5c71873ab5ba1ac.pdf",
    "summary": {
      "en": "BTBU International Freshman Excellence & Merit Tuition Scholarship hosted by Beijing Technology and Business University (北京工商大学). Supports high-ranking incoming undergraduates in food science, digital commerce, finance, and engineering with tiered first-year tuition waivers.",
      "zh": "北京工商大学（Beijing Technology and Business University）国际新生卓越学费奖学金，面向食品科学、数字商务、金融与工科方向本科新生提供分档首年学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens holding a valid foreign passport and high school diploma under age 25",
        "zh": "持有效外国护照、25 周岁以下且具备高中毕业学历的非中国籍申请者"
      },
      {
        "en": "Meets BTBU language entry benchmark (HSK 4+ or IELTS/TOEFL for English-taught tracks)",
        "zh": "满足北工商对应授课语言要求（中文授课 HSK 4+ 或英文授课相应英语成绩）"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-ecupl-freshman-excellence",
    "slug": "schol-ex2027-ecupl-freshman-excellence",
    "name": {
      "en": "ECUPL International Freshman Excellence Scholarship",
      "zh": "华东政法大学国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-east-china-university-of-political-science-and-law"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://study.ecupl.edu.cn/",
    "summary": {
      "en": "ECUPL International Freshman Excellence Scholarship hosted by East China University of Political Science and Law (华东政法大学). Awards incoming legal and public-policy freshmen demonstrating top secondary or undergraduate GPAs with first-year tuition relief.",
      "zh": "华东政法大学（East China University of Political Science and Law）设立的国际新生卓越奖学金，面向国际法、知识产权及政治学等方向优异新生提供首年学费减免支持。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens newly admitted to ECUPL degree programs without full government sponsorship",
        "zh": "获华东政法大学学历项目录取且未获全额政府奖学金资助的非中国籍新生"
      },
      {
        "en": "Outstanding prior GPA plus HSK 5 (for Chinese-taught law) or IELTS 6.0+ (English LL.M.)",
        "zh": "前置学业成绩优秀，中文法学方向需 HSK 5 级或英文硕士项目达到雅思 6.0 及以上"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-nufe-freshman-excellence",
    "slug": "schol-ex2027-nufe-freshman-excellence",
    "name": {
      "en": "NUFE International Freshman Academic Excellence Scholarship",
      "zh": "南京财经大学国际新生学业卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-nanjing-university-of-finance-and-economics"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://english.nufe.edu.cn/Admission1/International_Student_Admission.htm",
    "summary": {
      "en": "NUFE International Freshman Academic Excellence Scholarship hosted by Nanjing University of Finance and Economics (南京财经大学). Provides competitive first-year tuition reductions to incoming economics, accounting, and business freshmen based on transcript ranking and interview evaluation.",
      "zh": "南京财经大学（Nanjing University of Finance and Economics）面向经管类国际新生设立的学业卓越奖学金，依申请材料与面试表现授予首年学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree applicants meeting NUFE age and academic entry criteria",
        "zh": "符合南京财经大学年龄与入学资格要求的非中国籍学历新生"
      },
      {
        "en": "Demonstrated proficiency in Chinese (HSK 4+) or English for international business tracks",
        "zh": "具备相应中文（HSK 4+）或英文授课项目语言水平且无违纪记录"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-lixin-freshman-excellence",
    "slug": "schol-ex2027-lixin-freshman-excellence",
    "name": {
      "en": "Shanghai Lixin International Freshman Excellence Scholarship",
      "zh": "上海立信会计金融学院国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shanghai-lixin-university-of-accounting-and-finance"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en.lixin.edu.cn/14/list.htm",
    "summary": {
      "en": "Shanghai Lixin International Freshman Excellence Scholarship hosted by Shanghai Lixin University of Accounting and Finance (上海立信会计金融学院). Rewards top-scoring incoming accounting, auditing, and finance undergraduates with partial first-year tuition waivers.",
      "zh": "上海立信会计金融学院（Shanghai Lixin University of Accounting and Finance）国际新生卓越奖学金，鼓励优秀国际本科生修读会计、审计及金融类核心专业，提供首年分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming bachelor applicants aged 18–25 with strong high school math and academic grades",
        "zh": "18–25 周岁、高中数理与综合成绩优良的非中国籍本科新生"
      },
      {
        "en": "Meets HSK 4+ or English-track language criteria and passes Lixin admissions interview",
        "zh": "达到对应语言准入要求并通过上海立信会计金融学院入学面试考核"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-bwu-freshman-excellence",
    "slug": "schol-ex2027-bwu-freshman-excellence",
    "name": {
      "en": "Beijing Wuzi University International Freshman Excellence Scholarship",
      "zh": "北京物资学院国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-wuzi-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://is.bwu.edu.cn/list.jsp?urltype=tree.TreeTempUrl&wbtreeid=1024",
    "summary": {
      "en": "Beijing Wuzi University International Freshman Excellence Scholarship hosted by Beijing Wuzi University (北京物资学院). Supports high-potential incoming undergraduates and postgraduates entering supply-chain management, logistics engineering, and commodities finance with first-year tuition relief.",
      "zh": "北京物资学院（Beijing Wuzi University）国际新生卓越奖学金，重点支持物流工程、供应链管理与期货金融方向优异新生入学，提供首年分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting BWU undergraduate (<25) or master (<35) entry requirements",
        "zh": "符合北京物资学院本科（<25岁）或硕士（<35岁）入学条件的外籍新生"
      },
      {
        "en": "Strong prior academic standing and HSK/English proficiency for the chosen program",
        "zh": "前置学业成绩优秀且满足所报专业中文或英文授课语言标准"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-suibe-freshman-excellence",
    "slug": "schol-ex2027-suibe-freshman-excellence",
    "name": {
      "en": "SUIBE International Freshman Academic Excellence Scholarship",
      "zh": "上海对外经贸大学国际新生学业卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shanghai-university-of-international-business-and-economics"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iso.suibe.edu.cn/",
    "summary": {
      "en": "SUIBE International Freshman Academic Excellence Scholarship hosted by Shanghai University of International Business and Economics (上海对外经贸大学). Awards merit-based first-year tuition reductions to top international entrants in international trade, cross-border finance, and global governance.",
      "zh": "上海对外经贸大学（Shanghai University of International Business and Economics）国际新生学业卓越奖学金，面向国际经贸、跨境金融与全球治理方向优秀新生提供首年学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree students admitted to SUIBE without overlapping full government scholarships",
        "zh": "获上海对外经贸大学录取且未同时享受其他全额政府奖学金的非中国籍新生"
      },
      {
        "en": "High secondary or bachelor GPA plus HSK 4+/5 or English proficiency for EMI tracks",
        "zh": "具备优异成绩单并达到中文（HSK 4/5）或全英文授课项目英语能力要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-sues-freshman-excellence",
    "slug": "schol-ex2027-sues-freshman-excellence",
    "name": {
      "en": "SUES International Freshman Academic Excellence Scholarship",
      "zh": "上海工程技术大学国际新生学业卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4131010856"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://infopub.sues.edu.cn/zwhzbx/",
    "summary": {
      "en": "SUES International Freshman Academic Excellence Scholarship hosted by Shanghai University of Engineering Science (上海工程技术大学). Supports outstanding first-year entrants in rail transit, intelligent manufacturing, aviation engineering, and industrial design with partial first-year tuition waivers.",
      "zh": "上海工程技术大学（Shanghai University of Engineering Science）国际新生学业卓越奖学金，面向轨道交通、智能制造、航空工程与设计类优秀新生提供首年分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting SUES degree admission age and health requirements",
        "zh": "符合上海工程技术大学学历生入学年龄与体检要求的非中国籍新生"
      },
      {
        "en": "Strong STEM or design portfolio credentials and required HSK/English score",
        "zh": "具备良好理工科基础或设计作品集并达到相应中文或英文语言水平"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-sspu-freshman-excellence",
    "slug": "schol-ex2027-sspu-freshman-excellence",
    "name": {
      "en": "SSPU International Freshman Excellence Scholarship",
      "zh": "上海第二工业大学国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4131012044"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://lxs.sspu.edu.cn/zsxx/list.htm",
    "summary": {
      "en": "SSPU International Freshman Excellence Scholarship hosted by Shanghai Polytechnic University (上海第二工业大学). Recognizes top incoming undergraduates in applied engineering, resource recycling, software, and digital commerce with first-year tuition reductions.",
      "zh": "上海第二工业大学（Shanghai Polytechnic University）国际新生卓越奖学金，鼓励优秀国际本科生入读智能制造、环境资源与软件信息等应用型工科，提供首年学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens holding a high school diploma under age 25 applying to SSPU",
        "zh": "25 周岁以下、持有高中毕业证书并报考上海第二工业大学的非中国籍学生"
      },
      {
        "en": "Competitive high school GPA and HSK 4+ or English proficiency for bilingual tracks",
        "zh": "高中成绩优异且满足中文（HSK 4+）或双语项目语言要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-sbs-freshman-excellence",
    "slug": "schol-ex2027-sbs-freshman-excellence",
    "name": {
      "en": "Shanghai Business School International Freshman Excellence Scholarship",
      "zh": "上海商学院国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4131012050"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iec.sbs.edu.cn/Web/List/28",
    "summary": {
      "en": "Shanghai Business School International Freshman Excellence Scholarship hosted by Shanghai Business School (上海商学院). Offers merit-based first-year tuition waivers to top incoming international undergraduates across English- and Chinese-taught commerce programs.",
      "zh": "上海商学院（Shanghai Business School）国际新生卓越奖学金，面向中英文授课国际商务、酒店管理及贸易专业优秀本科新生提供首年分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens newly admitted to SBS full-time bachelor tracks",
        "zh": "被上海商学院全日制本科专业正式录取的非中国籍新生"
      },
      {
        "en": "Outstanding secondary academic record and verified HSK or English proficiency",
        "zh": "高中阶段成绩优异，达到项目要求之汉语或英语水平标准"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-zjsru-freshman-excellence",
    "slug": "schol-ex2027-zjsru-freshman-excellence",
    "name": {
      "en": "Zhejiang Shuren University International Freshman Excellence Scholarship",
      "zh": "浙江树人学院国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4133011842"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://english.zjsru.edu.cn/Admissions/Programs_for_International_Students/Undergraduate_Program.htm",
    "summary": {
      "en": "Zhejiang Shuren University International Freshman Excellence Scholarship hosted by Zhejiang Shuren University (浙江树人学院). Provides competitive first-year tuition waivers for strong incoming undergraduates in cross-border e-commerce, international trade, and health sciences.",
      "zh": "浙江树人学院（Zhejiang Shuren University）设立的国际新生卓越奖学金，面向跨境电商、国际贸易及健康护理等专业优秀国际本科新生给予首年分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese high school graduates under age 25 applying to ZJSRU bachelor tracks",
        "zh": "25 周岁以下、具备高中毕业学历并报考浙江树人学院本科项目的非中国籍学生"
      },
      {
        "en": "Solid academic performance and HSK 4+ (or English readiness where offered)",
        "zh": "学业成绩良好，具备 HSK 4 级及以上或对应英语授课语言证明"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-bua-freshman-excellence",
    "slug": "schol-ex2027-bua-freshman-excellence",
    "name": {
      "en": "BUA International Freshman Academic Excellence Scholarship",
      "zh": "北京农学院国际新生学业卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-moe-4111010020"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://english.bua.edu.cn/lnternational_Students/Admission.htm",
    "summary": {
      "en": "BUA International Freshman Academic Excellence Scholarship hosted by Beijing University of Agriculture (北京农学院). Encourages talented incoming students in urban agriculture, veterinary science, horticulture, and food safety with merit-based first-year tuition reductions.",
      "zh": "北京农学院（Beijing University of Agriculture）国际新生学业卓越奖学金，面向都市农业、动物医学、园林及食品安全等方向优秀新生提供首年分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting BUA degree entry age and academic qualification standards",
        "zh": "符合北京农学院学历生招生年龄与前置学历条件的非中国籍新生"
      },
      {
        "en": "Demonstrated academic merit and required HSK/English proficiency",
        "zh": "学业基础扎实并满足相应中文或英文授课语言要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-hbu-freshman-excellence",
    "slug": "schol-ex2027-hbu-freshman-excellence",
    "name": {
      "en": "Hebei University International Freshman Excellence Scholarship",
      "zh": "河北大学国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-hebei-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://ciee.hbu.edu.cn/en/home/list?did=6&pid=5",
    "summary": {
      "en": "Hebei University International Freshman Excellence Scholarship hosted by Hebei University (河北大学). Supports top first-year international entrants across sciences, engineering, economics, and Chinese studies with merit-based first-year tuition waivers.",
      "zh": "河北大学（Hebei University）设立的国际新生卓越奖学金，面向理学、工科、经济及汉语言等学科优秀新生提供首年分档学费减免支持。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens holding a valid foreign passport and meeting HBU degree admission criteria",
        "zh": "持有效外国护照且符合河北大学本硕新生录取标准的非中国籍学生"
      },
      {
        "en": "Competitive entrance transcripts and required HSK 4+/5 or English proficiency",
        "zh": "入学成绩优良并达到所报专业对应的 HSK 或英语能力标准"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-sdnu-freshman-excellence",
    "slug": "schol-ex2027-sdnu-freshman-excellence",
    "name": {
      "en": "Shandong Normal University International Freshman Excellence Scholarship",
      "zh": "山东师范大学国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shandong-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iso.sdnu.edu.cn/",
    "summary": {
      "en": "Shandong Normal University International Freshman Excellence Scholarship hosted by Shandong Normal University (山东师范大学). Rewards strong incoming international freshmen in education, psychology, sciences, and Chinese literature with first-year tuition waivers.",
      "zh": "山东师范大学（Shandong Normal University）国际新生卓越奖学金，面向教育学、心理学、基础理学与中文学科优异新生给予首年分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese incoming degree applicants under age 25 (bachelor) or 35 (master) at SDNU",
        "zh": "报考山师大本科（<25岁）或硕士（<35岁）学历项目的非中国籍新生"
      },
      {
        "en": "Outstanding prior academic record and verified HSK/English readiness",
        "zh": "前置学业成绩优秀且具备合规的汉语或英语水平证明"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-lnnu-freshman-excellence",
    "slug": "schol-ex2027-lnnu-freshman-excellence",
    "name": {
      "en": "Liaoning Normal University International Freshman Excellence Scholarship",
      "zh": "辽宁师范大学国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-liaoning-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjy.lnnu.edu.cn/info/1044/2066.htm",
    "summary": {
      "en": "Liaoning Normal University International Freshman Excellence Scholarship hosted by Liaoning Normal University (辽宁师范大学). Supports incoming international freshmen in teacher education, psychology, sciences, and Chinese language with merit-based first-year tuition relief.",
      "zh": "辽宁师范大学（Liaoning Normal University）国际新生卓越奖学金，面向教育、心理、理学及汉语言等方向优秀新生提供首年分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens applying as incoming degree freshmen to LNNU without full CSC funding",
        "zh": "申报辽宁师范大学新生学历项目且未获全额政府奖学金的非中国籍公民"
      },
      {
        "en": "Strong secondary or bachelor GPA and HSK 4+ proficiency where Chinese-taught",
        "zh": "前置成绩优异，中文授课专业一般需达到 HSK 4 级及以上水平"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-synu-freshman-excellence",
    "slug": "schol-ex2027-synu-freshman-excellence",
    "name": {
      "en": "Shenyang Normal University International Freshman Excellence Scholarship",
      "zh": "沈阳师范大学国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shenyang-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://cie.synu.edu.cn/zsjz/list.htm",
    "summary": {
      "en": "Shenyang Normal University International Freshman Excellence Scholarship hosted by Shenyang Normal University (沈阳师范大学). Awards high-achieving first-year international students in education, tourism, trade, and natural sciences with first-year tuition reductions.",
      "zh": "沈阳师范大学（Shenyang Normal University）国际新生卓越奖学金，鼓励优秀国际新生就读教育学、旅游管理、经贸与自然科学等专业，给予首年分档学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens meeting SYNU undergraduate (<25) or postgraduate (<35) entry rules",
        "zh": "符合沈阳师范大学本科（<25岁）或硕士（<35岁）招生条件的非中国籍新生"
      },
      {
        "en": "Solid prior academic transcripts and HSK/English readiness for the selected major",
        "zh": "学业成绩良好并具备所报专业要求的汉语或英语能力证明"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-zjnu-freshman-excellence",
    "slug": "schol-ex2027-zjnu-freshman-excellence",
    "name": {
      "en": "Zhejiang Normal University International Freshman Excellence Scholarship",
      "zh": "浙江师范大学国际新生卓越奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-zhejiang-normal-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "none",
      "insurance": false,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iso.zjnu.edu.cn/",
    "summary": {
      "en": "Zhejiang Normal University International Freshman Excellence Scholarship hosted by Zhejiang Normal University (浙江师范大学). Supports high-ranking incoming undergraduates and postgraduates across teacher education, African/area studies, engineering, and business with tiered first-year tuition waivers.",
      "zh": "浙江师范大学（Zhejiang Normal University）国际新生卓越奖学金，面向教育学、区域国别、工科与商科等专业优秀国际新生提供分档首年学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens newly admitted to ZJNU degree programs without concurrent full CSC funding",
        "zh": "获浙江师范大学正式录取且未同时享受 CSC 全额资助的非中国籍新生"
      },
      {
        "en": "Top secondary or undergraduate GPA plus HSK 4+ or English proficiency for EMI majors",
        "zh": "学业排名靠前并达到中文授课（HSK 4+）或英文授课项目语言门槛"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-bit-research-assistantship",
    "slug": "schol-ex2027-bit-research-assistantship",
    "name": {
      "en": "BIT International Graduate Research Assistantship (RA)",
      "zh": "北京理工大学国际研究生助研奖学金（RA）"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-institute-of-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://isc.bit.edu.cn/",
    "summary": {
      "en": "BIT International Graduate Research Assistantship (RA) hosted by Beijing Institute of Technology (北京理工大学). Pairs supervisor-funded laboratory research stipends with institutional graduate tuition support for international Master and PhD researchers in aerospace, robotics, AI, and materials science.",
      "zh": "北京理工大学（Beijing Institute of Technology）国际研究生助研奖学金（RA），面向航空航天、机器人、人工智能与材料学科国际硕博生，由导师课题组助研津贴与学院学费支持协同资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Master (<35) or PhD (<40) candidates admitted to BIT full-time research tracks",
        "zh": "被北京理工大学全日制科研型硕士（<35岁）或博士（<40岁）项目录取的非中国籍学生"
      },
      {
        "en": "Written supervisor endorsement confirming research project duties and lab assistantship slot",
        "zh": "需获得北理工在职研究生导师书面接收确认及课题组助研岗位名额"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-buct-research-assistantship",
    "slug": "schol-ex2027-buct-research-assistantship",
    "name": {
      "en": "BUCT Graduate Research Assistantship in Chemical & Materials Labs",
      "zh": "北京化工大学化工与材料重点实验室研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-university-of-chemical-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en-sie.buct.edu.cn/main.htm",
    "summary": {
      "en": "BUCT Graduate Research Assistantship in Chemical & Materials Labs hosted by Beijing University of Chemical Technology (北京化工大学). Supports full-time international Master and PhD students participating in funded chemical engineering, polymer science, and catalysis research projects.",
      "zh": "北京化工大学（Beijing University of Chemical Technology）化工与材料重点实验室研究生助研奖学金，资助参与化学工程、高分子与绿色催化科研项目的全日制国际硕博生。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens admitted to BUCT graduate research degrees with strong chemistry/engineering background",
        "zh": "具备扎实的化工、材料或生物工程背景并获北化研究生录取的非中国籍申请者"
      },
      {
        "en": "Active laboratory research commitment and supervisor approval for RA stipend allocation",
        "zh": "获北化导师接收并签署实验室科研工作任务及助研津贴审核表"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-bjtu-research-assistantship",
    "slug": "schol-ex2027-bjtu-research-assistantship",
    "name": {
      "en": "BJTU Graduate Research Assistantship in Rail & Information Systems",
      "zh": "北京交通大学轨道交通与信息系统研究生助研奖学金"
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
      "en": "BJTU Graduate Research Assistantship in Rail & Information Systems hosted by Beijing Jiaotong University (北京交通大学). Connects international Master and PhD researchers in smart rail transit, signaling, and communications with faculty-funded RA stipends and graduate tuition support.",
      "zh": "北京交通大学（Beijing Jiaotong University）轨道交通与信息系统研究生助研奖学金，为参与智慧高铁、信号控制与通信科研项目的国际硕博生提供导师助研津贴与学费配套支持。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese full-time graduate applicants in engineering, transportation, or computer science at BJTU",
        "zh": "申报北京交通大学工科、交通运输或计算机方向的全日制非中国籍硕博研究生"
      },
      {
        "en": "Supervisor research-group endorsement and competitive academic/publication record",
        "zh": "获校内导师科研团队接收推荐且具备良好科研潜质或论文发表基础"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-bjut-research-assistantship",
    "slug": "schol-ex2027-bjut-research-assistantship",
    "name": {
      "en": "BJUT Graduate Research Assistantship & Lab Fellowship",
      "zh": "北京工业大学国际研究生助研与实验室津贴"
    },
    "providerType": "university",
    "universityIds": [
      "uni-beijing-university-of-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://isa.bjut.edu.cn/",
    "summary": {
      "en": "BJUT Graduate Research Assistantship & Lab Fellowship hosted by Beijing University of Technology (北京工业大学). Supports international Master and PhD students contributing to municipal infrastructure, photonics, environmental, and computing research under funded faculty grants.",
      "zh": "北京工业大学（Beijing University of Technology）国际研究生助研与实验室津贴，资助参与城市工程、光电技术、环境科学及计算机课题的非中国籍全职硕博生。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Master (<35) or PhD (<40) enrollees admitted to BJUT research-oriented degrees",
        "zh": "被北京工业大学科研型硕士（<35岁）或博士（<40岁）项目录取的非中国籍研究生"
      },
      {
        "en": "Verified research proposal and supervising professor RA budget confirmation",
        "zh": "提交清晰科研计划并获导师经费支持助研津贴发放确认"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-ustb-research-assistantship",
    "slug": "schol-ex2027-ustb-research-assistantship",
    "name": {
      "en": "USTB State Key-Lab International Research Assistantship",
      "zh": "北京科技大学国家重点实验室国际研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-university-of-science-and-technology-beijing"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iscen.ustb.edu.cn/",
    "summary": {
      "en": "USTB State Key-Lab International Research Assistantship hosted by University of Science and Technology Beijing (北京科技大学). Provides lab-funded monthly RA stipends and graduate tuition support for international Master and PhD researchers in metallurgy, advanced materials, and robotics.",
      "zh": "北京科技大学（University of Science and Technology Beijing）国家重点实验室国际研究生助研奖学金，面向冶金、先进材料及机器人领域硕博研究生提供实验室助研津贴与学费支持。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens admitted to USTB full-time Master or PhD programs in STEM disciplines",
        "zh": "获北京科技大学理工类全日制硕博研究生录取资格的非中国籍公民"
      },
      {
        "en": "Supervisor nomination from an active USTB research group or key laboratory",
        "zh": "获北科大在研课题组或重点实验室导师正式提名并核定助研职责"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-cau-research-assistantship",
    "slug": "schol-ex2027-cau-research-assistantship",
    "name": {
      "en": "CAU International Postgraduate Research Assistantship (RA)",
      "zh": "中国农业大学国际研究生助研奖学金（RA）"
    },
    "providerType": "university",
    "universityIds": [
      "uni-china-agricultural-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://admissions.cau.edu.cn/en/",
    "summary": {
      "en": "CAU International Postgraduate Research Assistantship (RA) hosted by China Agricultural University (中国农业大学). Supports international Master and PhD researchers in crop genetics, animal health, food bioengineering, and smart agriculture through faculty-funded RA allowances and tuition support.",
      "zh": "中国农业大学（China Agricultural University）国际研究生助研奖学金（RA），面向作物遗传、动物科学、食品工程与智慧农业硕博生提供导师科研助研补助与学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Master (<35) or PhD (<40) applicants accepted into CAU research degree programs",
        "zh": "被中国农业大学科研型硕士（<35岁）或博士（<40岁）项目录取的非中国籍学生"
      },
      {
        "en": "Pre-admission supervisor consent letter committing project-based RA support",
        "zh": "需提供拟录取导师出具的课题接收及助研资助承诺意向书"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-cumt-research-assistantship",
    "slug": "schol-ex2027-cumt-research-assistantship",
    "name": {
      "en": "CUMT Deep-Earth & Clean Energy Research Assistantship",
      "zh": "中国矿业大学深地工程与清洁能源研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-china-university-of-mining-and-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://sac.cumt.edu.cn/index.htm",
    "summary": {
      "en": "CUMT Deep-Earth & Clean Energy Research Assistantship hosted by China University of Mining and Technology (中国矿业大学). Supports full-time international graduate researchers working in deep underground engineering, clean energy conversion, and safety science labs.",
      "zh": "中国矿业大学（China University of Mining and Technology）深地工程与清洁能源研究生助研奖学金，资助在深地岩土、矿山安全及清洁能源实验室从事科研的国际硕博生。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens admitted to CUMT graduate engineering or earth-science degree tracks",
        "zh": "获中国矿业大学工程或地球科学类硕博学位项目录取的非中国籍学生"
      },
      {
        "en": "Supervisor research-assistant nomination and annual lab performance review",
        "zh": "需获指导教师助研岗位提名并参与实验室年度科研考核"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-hfut-research-assistantship",
    "slug": "schol-ex2027-hfut-research-assistantship",
    "name": {
      "en": "HFUT Intelligent Manufacturing & EV Research Assistantship",
      "zh": "合肥工业大学智能制造与新能源汽车研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-hefei-university-of-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://admission.hfut.edu.cn/",
    "summary": {
      "en": "HFUT Intelligent Manufacturing & EV Research Assistantship hosted by Hefei University of Technology (合肥工业大学). Provides faculty-funded research assistantship allowances and graduate tuition support for international researchers in electric vehicles, robotics, and industrial AI.",
      "zh": "合肥工业大学（Hefei University of Technology）智能制造与新能源汽车研究生助研奖学金，为新能源车辆、机器人与工业智能领域国际硕博生提供科研助研补助与学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens admitted to full-time HFUT Master or PhD engineering programs",
        "zh": "被合肥工业大学全日制工科硕博项目正式录取的非中国籍研究生"
      },
      {
        "en": "Verified engineering research plan and faculty supervisor RA endorsement",
        "zh": "具备明确科研计划并获得合工大导师助研经费配套确认"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-ecust-research-assistantship",
    "slug": "schol-ex2027-ecust-research-assistantship",
    "name": {
      "en": "ECUST Graduate Research Assistantship in Bio-Chemical Engineering",
      "zh": "华东理工大学生物与化学工程国际研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-east-china-university-of-science-and-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://cie.ecust.edu.cn/",
    "summary": {
      "en": "ECUST Graduate Research Assistantship in Bio-Chemical Engineering hosted by East China University of Science and Technology (华东理工大学). Connects international Master and PhD students in chemical engineering, biomanufacturing, and pharmaceutical chemistry with supervisor RA stipends.",
      "zh": "华东理工大学（East China University of Science and Technology）生物与化学工程国际研究生助研奖学金，为化工、生物制造与药物化学方向国际硕博生提供导师课题助研资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Master (<35) or PhD (<40) enrollees admitted to ECUST research tracks",
        "zh": "被华东理工大学科研型硕士（<35岁）或博士（<40岁）项目录取的非中国籍学生"
      },
      {
        "en": "Strong lab background and PI endorsement confirming RA project participation",
        "zh": "具备良好实验科研经历并获华东理工导师助研岗位书面确认"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-hhu-research-assistantship",
    "slug": "schol-ex2027-hhu-research-assistantship",
    "name": {
      "en": "Hohai University Water & Hydropower Graduate Research Assistantship",
      "zh": "河海大学水利水电与海洋工程研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-hohai-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://ie.hhu.edu.cn/",
    "summary": {
      "en": "Hohai University Water & Hydropower Graduate Research Assistantship hosted by Hohai University (河海大学). Supports international Master and PhD researchers in hydraulic engineering, hydrology, and coastal protection with faculty RA stipends and graduate tuition assistance.",
      "zh": "河海大学（Hohai University）水利水电与海洋工程研究生助研奖学金，面向水利水电、水文水资源及海岸工程领域国际硕博生提供导师科研助研津贴与学费减免支持。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens admitted to Hohai full-time postgraduate engineering or earth-science degrees",
        "zh": "获河海大学水利、土木或地学类全日制硕博项目录取的非中国籍公民"
      },
      {
        "en": "Supervisor project endorsement and ongoing compliance with lab research milestones",
        "zh": "获导师课题组接收并完成年度科研进展与实验室考核要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-upc-research-assistantship",
    "slug": "schol-ex2027-upc-research-assistantship",
    "name": {
      "en": "UPC Energy & Subsurface Engineering Research Assistantship",
      "zh": "中国石油大学（华东）油气与新能源研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-china-university-of-petroleum-east-china"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://cie.upc.edu.cn/",
    "summary": {
      "en": "UPC Energy & Subsurface Engineering Research Assistantship hosted by China University of Petroleum (East China) (中国石油大学（华东）). Funds international Master and PhD researchers in petroleum systems, carbon capture, hydrogen, and offshore engineering via lab RA allowances.",
      "zh": "中国石油大学（华东）（China University of Petroleum (East China)）油气与新能源研究生助研奖学金，支持油气工程、碳捕集、氢能及海工方向国际硕博生开展全职科研。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens admitted to UPC full-time Master or PhD energy/engineering tracks",
        "zh": "被中国石油大学（华东）能源或工程类全日制硕博项目录取的非中国籍学生"
      },
      {
        "en": "Supervisor RA sponsorship confirmation and strong STEM academic credentials",
        "zh": "具备优异理工科成绩并获得校内导师助研岗位接收确认"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-cupb-research-assistantship",
    "slug": "schol-ex2027-cupb-research-assistantship",
    "name": {
      "en": "CUPB Clean Energy & Subsurface Research Assistantship",
      "zh": "中国石油大学（北京）能源科学与工程研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-china-university-of-petroleum-beijing"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.cup.edu.cn/overseas/",
    "summary": {
      "en": "CUPB Clean Energy & Subsurface Research Assistantship hosted by China University of Petroleum (Beijing) (中国石油大学（北京）). Provides supervisor-funded RA stipends and graduate tuition assistance for international researchers in geophysics, catalysis, and carbon-neutral energy.",
      "zh": "中国石油大学（北京）（China University of Petroleum (Beijing)）能源科学与工程研究生助研奖学金，为地球物理、油气开发与碳中和方向国际硕博生提供助研补助及学费减免。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Master (<35) or PhD (<40) enrollees admitted to CUPB research tracks",
        "zh": "获中国石油大学（北京）科研型硕士（<35岁）或博士（<40岁）录取的非中国籍学生"
      },
      {
        "en": "Written lab supervisor endorsement and annual research progress verification",
        "zh": "需获校内导师助研书面同意并通过年度科研进展评估"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-cugb-research-assistantship",
    "slug": "schol-ex2027-cugb-research-assistantship",
    "name": {
      "en": "CUGB Earth & Planetary Science Graduate Research Assistantship",
      "zh": "中国地质大学（北京）地球与行星科学研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-china-university-of-geosciences-beijing"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://bm.cugb.edu.cn/gjhzyjl-en/study-in-cugb/admission/",
    "summary": {
      "en": "CUGB Earth & Planetary Science Graduate Research Assistantship hosted by China University of Geosciences (Beijing) (中国地质大学（北京）). Supports international Master and PhD researchers in geology, mineral exploration, remote sensing, and hydrogeology via lab RA stipends.",
      "zh": "中国地质大学（北京）（China University of Geosciences (Beijing)）地球与行星科学研究生助研奖学金，资助地质、矿产勘查、遥感及水文地质方向国际硕博生开展实验室研究。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens admitted to CUGB full-time Master or PhD earth-science degrees",
        "zh": "被中国地质大学（北京）地学类全日制硕博项目录取的非中国籍申请者"
      },
      {
        "en": "Supervisor RA sponsorship confirmation and strong geoscience research proposal",
        "zh": "提交清晰地学研究计划并获指导教师助研资助确认"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-xidian-research-assistantship",
    "slug": "schol-ex2027-xidian-research-assistantship",
    "name": {
      "en": "Xidian University ICT & Microelectronics Research Assistantship",
      "zh": "西安电子科技大学电子信息与微电子研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-xidian-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://sie.xidian.edu.cn/",
    "summary": {
      "en": "Xidian University ICT & Microelectronics Research Assistantship hosted by Xidian University (西安电子科技大学). Pairs supervisor-funded lab RA allowances with graduate tuition support for international Master and PhD researchers in semiconductors, wireless systems, AI, and cybersecurity.",
      "zh": "西安电子科技大学（Xidian University）电子信息与微电子研究生助研奖学金，面向集成电路、无线通信、人工智能与网络空间安全方向国际硕博生提供导师助研津贴与学费支持。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Master (<35) or PhD (<40) candidates admitted to Xidian ICT/CS research programs",
        "zh": "获西电电子信息或计算机类硕士（<35岁）及博士（<40岁）录取的非中国籍学生"
      },
      {
        "en": "Supervisor RA commitment letter and full-time on-campus laboratory participation",
        "zh": "需获导师课题组助研资助承诺并全职在校开展科研工作"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-neu-research-assistantship",
    "slug": "schol-ex2027-neu-research-assistantship",
    "name": {
      "en": "NEU State Key-Lab Automation & Metallurgy Research Assistantship",
      "zh": "东北大学自动化与冶金国家重点实验室研究生助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-northeastern-university-china"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://www.sie.neu.edu.cn/ieenglish/",
    "summary": {
      "en": "NEU State Key-Lab Automation & Metallurgy Research Assistantship hosted by Northeastern University (东北大学). Supports international Master and PhD students conducting funded research in process automation, AI, robotics, and sustainable metallurgy.",
      "zh": "东北大学（Northeastern University）自动化与冶金国家重点实验室研究生助研奖学金，支持流程工业自动化、人工智能、机器人与绿色冶金方向国际硕博生开展科研。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese full-time graduate applicants admitted to NEU engineering or computing schools",
        "zh": "被东北大学工科或计算机类全日制硕博项目录取的非中国籍申请者"
      },
      {
        "en": "Supervisor nomination and documented research background matching key-lab projects",
        "zh": "获导师书面提名且专业背景契合重点实验室在研课题"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-pumc-research-assistantship",
    "slug": "schol-ex2027-pumc-research-assistantship",
    "name": {
      "en": "PUMC Biomedical & Translational Research Assistantship",
      "zh": "北京协和医学院生物医学与转化研究助研奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-peking-union-medical-college"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://mdadmission.pumc.edu.cn/mdweb/site!index",
    "summary": {
      "en": "PUMC Biomedical & Translational Research Assistantship hosted by Peking Union Medical College (北京协和医学院). Supports international Master and PhD researchers across CAMS/PUMC biomedical institutes with PI-funded laboratory stipends and graduate tuition assistance.",
      "zh": "北京协和医学院（Peking Union Medical College）生物医学与转化研究助研奖学金，依托医科院各所院及附属医院科研课题，为国际硕博生提供助研补助与培养费支持。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese Master (<35) or PhD (<40) candidates with medical or life-science degrees",
        "zh": "具有医学或生命科学前置学位并申报协和硕博（硕士<35/博士<40）的非中国籍学生"
      },
      {
        "en": "Supervisor acceptance from a PUMC/CAMS institute and solid laboratory research record",
        "zh": "获协和/医科院导师接收同意并具备良好的医学实验科研基础"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-tmu-belt-road-medical",
    "slug": "schol-ex2027-tmu-belt-road-medical",
    "name": {
      "en": "TMU Belt & Road Clinical & Public Health Medical Scholarship",
      "zh": "天津医科大学“一带一路”临床与公共卫生医学专项奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-tianjin-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://www.tmu.edu.cn/",
    "summary": {
      "en": "TMU Belt & Road Clinical & Public Health Medical Scholarship hosted by Tianjin Medical University (天津医科大学). Supports partner-country physicians and biomedical graduates pursuing Master or PhD training in clinical medicine, oncology, and public health with full CSC-level funding.",
      "zh": "天津医科大学（Tianjin Medical University）“一带一路”临床与公共卫生医学专项奖学金，资助共建国家医疗骨干及医学毕业生攻读临床医学、肿瘤与公共卫生硕博学位，享受全额资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road partner countries holding a recognized MBBS/bachelor medical degree",
        "zh": "持有合规医学本科学位并来自“一带一路”共建国家的非中国籍申请者"
      },
      {
        "en": "Master (<35) or Doctorate (<40) meeting TMU clinical/research language and pre-admission rules",
        "zh": "硕士（<35岁）或博士（<40岁），满足天医临床或科研方向语言及预录取要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-tjutcm-belt-road-tcm",
    "slug": "schol-ex2027-tjutcm-belt-road-tcm",
    "name": {
      "en": "TJUTCM Belt & Road Traditional Chinese Medicine & Acupuncture Scholarship",
      "zh": "天津中医药大学“一带一路”中医药与针灸国际专项奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-tianjin-university-of-traditional-chinese-medicine"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://iec.tjutcm.edu.cn/",
    "summary": {
      "en": "TJUTCM Belt & Road Traditional Chinese Medicine & Acupuncture Scholarship hosted by Tianjin University of Traditional Chinese Medicine (天津中医药大学). Funds international trainees in acupuncture, tuina, TCM internal medicine, and herbal pharmacology with full tuition, housing, insurance, and monthly stipend.",
      "zh": "天津中医药大学（Tianjin University of Traditional Chinese Medicine）“一带一路”中医药与针灸国际专项奖学金，面向沿线国家学生提供针灸推拿、中医内科与中药学全额资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road partner countries meeting TJUTCM academic entry criteria",
        "zh": "来自“一带一路”共建国家并符合天津中医药大学入学条件的非中国籍公民"
      },
      {
        "en": "HSK 4+/5 for Chinese-taught TCM tracks or verified English readiness for EMI programs",
        "zh": "中文授课中医方向需达到 HSK 4–5 级，英文授课项目需提交合格英语证明"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-syphu-belt-road-pharma",
    "slug": "schol-ex2027-syphu-belt-road-pharma",
    "name": {
      "en": "SYPHU Belt & Road Pharmaceutical & Biomanufacturing Scholarship",
      "zh": "沈阳药科大学“一带一路”药学与生物制药专项奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shenyang-pharmaceutical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iso.syphu.edu.cn/",
    "summary": {
      "en": "SYPHU Belt & Road Pharmaceutical & Biomanufacturing Scholarship hosted by Shenyang Pharmaceutical University (沈阳药科大学). Supports partner-country students in pharmaceutics, medicinal chemistry, and regulatory drug science with full tuition waivers and medical insurance.",
      "zh": "沈阳药科大学（Shenyang Pharmaceutical University）“一带一路”药学与生物制药专项奖学金，面向共建国家学生资助药剂学、药物化学与药品监管方向培养，含全额学费减免与医保。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road countries with strong chemistry and biology prerequisites",
        "zh": "具备良好化学与生物学基础的“一带一路”共建国家非中国籍申请者"
      },
      {
        "en": "Meets SYPHU degree admission benchmarks and HSK/English language thresholds",
        "zh": "达到沈阳药科大学学历招生条件及对应授课语种水平要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-dmu-belt-road-medical",
    "slug": "schol-ex2027-dmu-belt-road-medical",
    "name": {
      "en": "DMU Belt & Road Clinical Medicine & Stomatology Scholarship",
      "zh": "大连医科大学“一带一路”临床医学与口腔医学专项奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-dalian-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://www.dmu.edu.cn/",
    "summary": {
      "en": "DMU Belt & Road Clinical Medicine & Stomatology Scholarship hosted by Dalian Medical University (大连医科大学). Enables partner-country physicians and medical graduates to pursue specialist Master and PhD training with full tuition, dormitory, insurance, and living stipend.",
      "zh": "大连医科大学（Dalian Medical University）“一带一路”临床医学与口腔医学专项奖学金，面向共建国家医学毕业生提供全额学费、校内住宿、医保及硕博生活补助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road partner countries holding a recognized medical bachelor degree",
        "zh": "持有认可医学本科学位的“一带一路”共建国家非中国籍临床与科研人才"
      },
      {
        "en": "Master (<35) / PhD (<40) meeting DMU clinical rotation and HSK/English entry rules",
        "zh": "硕士（<35岁）/ 博士（<40岁），满足大医临床培养及相应中英文语言准入要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-hebmu-belt-road-medical",
    "slug": "schol-ex2027-hebmu-belt-road-medical",
    "name": {
      "en": "HEBMU Belt & Road Clinical & Basic Medical Sciences Scholarship",
      "zh": "河北医科大学“一带一路”临床与基础医学专项奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-hebei-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://iec.hebmu.edu.cn/a/2026/01/14/947C4F29558A4E94BFE84686CB048026.html",
    "summary": {
      "en": "HEBMU Belt & Road Clinical & Basic Medical Sciences Scholarship hosted by Hebei Medical University (河北医科大学). Supports Belt & Road medical graduates in cardiovascular medicine, pathology, and forensic medicine with full tuition, housing, medical insurance, and monthly living stipend.",
      "zh": "河北医科大学（Hebei Medical University）“一带一路”临床与基础医学专项奖学金，重点培养共建国家心血管医学、病理与法医学硕博骨干，涵盖全额学费、住宿、医保与生活费。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road countries holding a bachelor degree in medicine or biology",
        "zh": "拥有医学或生物医学本科学位的“一带一路”共建国家非中国籍公民"
      },
      {
        "en": "Satisfies HEBMU graduate age (<35/<40) and clinical/lab supervisor pre-acceptance rules",
        "zh": "符合硕士<35岁/博士<40岁及河北医大附属医院或基础学院导师预接收要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-xzhmu-belt-road-medical",
    "slug": "schol-ex2027-xzhmu-belt-road-medical",
    "name": {
      "en": "XZHMU Belt & Road Anesthesiology & Clinical Medicine Scholarship",
      "zh": "徐州医科大学“一带一路”麻醉学与临床医学专项奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-xuzhou-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjjy.xzhmu.edu.cn/info/1010/2412.htm",
    "summary": {
      "en": "XZHMU Belt & Road Anesthesiology & Clinical Medicine Scholarship hosted by Xuzhou Medical University (徐州医科大学). Leverages XZHMU flagship strengths in anesthesiology, critical care, and translational medicine to support partner-country postgraduates with tuition waivers and insurance.",
      "zh": "徐州医科大学（Xuzhou Medical University）“一带一路”麻醉学与临床医学专项奖学金，依托学校麻醉与重症医学学科优势，为共建国家医学研究生提供全额学费减免与医保资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road countries holding recognized medical bachelor degrees",
        "zh": "持有医学本科学位并来自“一带一路”共建国家的非中国籍青年医师或毕业生"
      },
      {
        "en": "Meets XZHMU postgraduate academic, physical, and HSK/English entry requirements",
        "zh": "达到徐州医科大学研究生学术准入标准与对应授课语种要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-ahmu-belt-road-medical",
    "slug": "schol-ex2027-ahmu-belt-road-medical",
    "name": {
      "en": "AHMU Belt & Road Dermatology, Public Health & Clinical Scholarship",
      "zh": "安徽医科大学“一带一路”皮肤病学与公共卫生医学专项奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-anhui-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://gjy.ahmu.edu.cn/2025/1126/c6038a193883/page.htm",
    "summary": {
      "en": "AHMU Belt & Road Dermatology, Public Health & Clinical Scholarship hosted by Anhui Medical University (安徽医科大学). Supports international Master and PhD trainees in dermatology, epidemiology, and clinical medicine with full tuition, dormitory, medical insurance, and CSC stipend.",
      "zh": "安徽医科大学（Anhui Medical University）“一带一路”皮肤病学与公共卫生医学专项奖学金，面向共建国家医学硕博生提供全额学费、住宿、综合医保及生活津贴资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road partner nations with qualified medical/health bachelor degrees",
        "zh": "拥有医学或公共卫生本科背景的“一带一路”共建国家非中国籍申请者"
      },
      {
        "en": "Master (<35) / PhD (<40) meeting AHMU pre-admission and language benchmarks",
        "zh": "硕士（<35岁）/ 博士（<40岁），满足安医大预录取审核与语言能力要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-fjmu-belt-road-medical",
    "slug": "schol-ex2027-fjmu-belt-road-medical",
    "name": {
      "en": "FJMU Maritime Silk Road Clinical & Dental Sciences Scholarship",
      "zh": "福建医科大学海上丝绸之路临床与口腔医学专项奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-fujian-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://oec.fjmu.edu.cn/",
    "summary": {
      "en": "FJMU Maritime Silk Road Clinical & Dental Sciences Scholarship hosted by Fujian Medical University (福建医科大学). Supports partner-country students across Southeast Asia and the Maritime Silk Road pursuing clinical medicine, stomatology, and medical technology in Fuzhou.",
      "zh": "福建医科大学（Fujian Medical University）海上丝绸之路临床与口腔医学专项奖学金，重点支持东盟及海丝沿线国家学生来榕攻读临床医学、口腔医学与医学技术学位。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Maritime Silk Road or Belt & Road partner countries",
        "zh": "海上丝绸之路或“一带一路”沿线共建国家非中国籍公民"
      },
      {
        "en": "Meets FJMU academic entry grades and Chinese (HSK 4+/5) or English MBBS standards",
        "zh": "学业成绩优良并符合福医大中文或全英文医学项目语言准入要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-gdmu-belt-road-medical",
    "slug": "schol-ex2027-gdmu-belt-road-medical",
    "name": {
      "en": "GDMU Belt & Road Tropical & Clinical Medicine Scholarship",
      "zh": "广东医科大学“一带一路”热带医学与临床科学专项奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-guangdong-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en.gdmu.edu.cn/info/1025/1265.htm",
    "summary": {
      "en": "GDMU Belt & Road Tropical & Clinical Medicine Scholarship hosted by Guangdong Medical University (广东医科大学). Supports partner-country students in tropical medicine, clinical diagnostics, and nursing across Zhanjiang and Dongguan campuses with tuition relief and medical insurance.",
      "zh": "广东医科大学（Guangdong Medical University）“一带一路”热带医学与临床科学专项奖学金，面向东盟及沿线国家学生资助热带医学、临床诊疗与护理学学习，含学费减免与医保。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road partner countries with qualified biology/chemistry grades",
        "zh": "具备良好生物与化学成绩基础的“一带一路”共建国家非中国籍学生"
      },
      {
        "en": "Satisfies GDMU MBBS or graduate medical admissions interview and language standards",
        "zh": "通过广东医科大学本硕医学入学面试及对应中英文语言要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-njmu-belt-road-medical",
    "slug": "schol-ex2027-njmu-belt-road-medical",
    "name": {
      "en": "NJMU Belt & Road Reproductive, Public Health & Clinical Scholarship",
      "zh": "南京医科大学“一带一路”生殖医学与公共卫生专项奖学金"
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
      "en": "NJMU Belt & Road Reproductive, Public Health & Clinical Scholarship hosted by Nanjing Medical University (南京医科大学). Provides full CSC-level funding for partner-country Master and PhD trainees in reproductive medicine, epidemiology, and clinical surgery.",
      "zh": "南京医科大学（Nanjing Medical University）“一带一路”生殖医学与公共卫生专项奖学金，面向共建国家医学与公卫人才攻读生殖医学、流行病学及临床外科硕博学位，提供全额资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road partner states holding a recognized medical or health degree",
        "zh": "持有医学或公共卫生相关本科学位的“一带一路”共建国家非中国籍申请者"
      },
      {
        "en": "Master (<35) / PhD (<40) with supervisor acceptance and verified HSK or English credentials",
        "zh": "硕士（<35岁）/ 博士（<40岁），已获南医大导师接收并符合语言准入标准"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-sdutcm-belt-road-tcm",
    "slug": "schol-ex2027-sdutcm-belt-road-tcm",
    "name": {
      "en": "SDUTCM Belt & Road Acupuncture & Qilu TCM Cooperation Scholarship",
      "zh": "山东中医药大学“一带一路”齐鲁中医药与针灸专项奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shandong-university-of-traditional-chinese-medicine"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://gjjiaoyu.sdutcm.edu.cn/info/1158/2261.htm",
    "summary": {
      "en": "SDUTCM Belt & Road Acupuncture & Qilu TCM Cooperation Scholarship hosted by Shandong University of Traditional Chinese Medicine (山东中医药大学). Supports partner-country trainees in acupuncture, tuina, and Qilu TCM clinical heritage with full tuition waivers and medical insurance.",
      "zh": "山东中医药大学（Shandong University of Traditional Chinese Medicine）“一带一路”齐鲁中医药与针灸专项奖学金，面向共建国家学生资助针灸推拿与中医临床培养，含全额学费与医保。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road partner countries committed to TCM clinical or herbal study",
        "zh": "来自“一带一路”共建国家并志愿研修中医药及针灸推拿的外籍申请者"
      },
      {
        "en": "Meets SDUTCM HSK 4+/5 benchmark (Chinese track) or English-taught TCM prerequisites",
        "zh": "达到学校中文授课 HSK 4–5 级或英文授课项目相应入学语言要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-zcmu-belt-road-tcm",
    "slug": "schol-ex2027-zcmu-belt-road-tcm",
    "name": {
      "en": "ZCMU Belt & Road Integrative Medicine & Herbal Pharmacology Scholarship",
      "zh": "浙江中医药大学“一带一路”中西医结合与中药学专项奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-zhejiang-chinese-medical-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://iec.zcmu.edu.cn/",
    "summary": {
      "en": "ZCMU Belt & Road Integrative Medicine & Herbal Pharmacology Scholarship hosted by Zhejiang Chinese Medical University (浙江中医药大学). Supports international learners from Belt & Road countries in integrative clinical medicine, acupuncture, and Chinese materia medica.",
      "zh": "浙江中医药大学（Zhejiang Chinese Medical University）“一带一路”中西医结合与中药学专项奖学金，面向沿线国家学生资助中西医结合临床、针灸与中药学学位研修。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road partner countries meeting ZCMU degree entry rules",
        "zh": "符合浙江中医药大学学历招生条件的“一带一路”共建国家非中国籍学生"
      },
      {
        "en": "Strong science or health background and verified Chinese/English proficiency",
        "zh": "具备良好自然科学或医学基础并达到项目规定的中英文水平标准"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-hebut-belt-road-tech",
    "slug": "schol-ex2027-hebut-belt-road-tech",
    "name": {
      "en": "HEBUT Belt & Road Smart Grid & Industrial Automation Scholarship",
      "zh": "河北工业大学“一带一路”智能电网与工业自动化专项奖学金"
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
      "en": "HEBUT Belt & Road Smart Grid & Industrial Automation Scholarship hosted by Hebei University of Technology (河北工业大学). Trains partner-country engineers in smart power grids, electrical apparatus, and industrial automation at HEBUT Tianjin campus with full CSC-standard coverage.",
      "zh": "河北工业大学（Hebei University of Technology）“一带一路”智能电网与工业自动化专项奖学金，在天津校区培养沿线国家智能电网、电气与自动化工科硕博人才，享全额资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road countries holding a bachelor or master engineering degree",
        "zh": "持有工科本硕学位的“一带一路”共建国家非中国籍技术人才与毕业生"
      },
      {
        "en": "Master (<35) / PhD (<40) meeting HEBUT supervisor pre-admission and language benchmarks",
        "zh": "硕士（<35岁）/ 博士（<40岁），达到河北工大导师预录取及中英文语言门槛"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-neepu-belt-road-power",
    "slug": "schol-ex2027-neepu-belt-road-power",
    "name": {
      "en": "NEEPU Belt & Road Power Systems & Renewable Energy Scholarship",
      "zh": "东北电力大学“一带一路”电力系统与新能源工程专项奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-northeast-electric-power-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://cie.neepu.edu.cn/zsxx/zsjz.htm",
    "summary": {
      "en": "NEEPU Belt & Road Power Systems & Renewable Energy Scholarship hosted by Northeast Electric Power University (东北电力大学). Equips Belt & Road energy engineers with full Master/PhD funding in high-voltage transmission, renewable grid integration, and thermal power systems.",
      "zh": "东北电力大学（Northeast Electric Power University）“一带一路”电力系统与新能源工程专项奖学金，面向共建国家培养高压输电、新能源并网与动力工程硕博骨干，享全额资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road countries with electrical, energy, or mechanical degrees",
        "zh": "具备电气、能源或机械前置学位的“一带一路”共建国家非中国籍申请者"
      },
      {
        "en": "Master (<35) / Doctorate (<40) meeting NEEPU academic and language entry criteria",
        "zh": "硕士（<35岁）/ 博士（<40岁），满足东北电力大学学术及语言入学要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-sau-belt-road-aero",
    "slug": "schol-ex2027-sau-belt-road-aero",
    "name": {
      "en": "SAU Belt & Road Aviation Maintenance & UAV Technical Scholarship",
      "zh": "沈阳航空航天大学“一带一路”航空维修与无人机技术专项奖学金"
    },
    "providerType": "university",
    "universityIds": [
      "uni-shenyang-aerospace-university"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "partial",
      "accommodation": "unknown",
      "insurance": true,
      "stipendCnyPerMonth": null
    },
    "deadline": null,
    "applicationUrl": "https://en.sau.edu.cn/Admission/Programs/Undergraduate_Programs.htm",
    "summary": {
      "en": "SAU Belt & Road Aviation Maintenance & UAV Technical Scholarship hosted by Shenyang Aerospace University (沈阳航空航天大学). Supports partner-country students pursuing English- and Chinese-taught aviation engineering, avionics, and UAV technology with tuition reductions and insurance.",
      "zh": "沈阳航空航天大学（Shenyang Aerospace University）“一带一路”航空维修与无人机技术专项奖学金，面向共建国家资助航空工程、航电与无人机技术方向本硕培养，含学费减免与医保。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road countries with strong mathematics and physics credentials",
        "zh": "数理基础扎实的“一带一路”共建国家非中国籍航空工程申请者"
      },
      {
        "en": "Satisfies SAU English-taught or Chinese-taught engineering admission thresholds",
        "zh": "满足沈阳航空航天大学英文或中文授课工科专业入学语言标准"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  },
  {
    "id": "schol-ex2027-cust-belt-road-opto",
    "slug": "schol-ex2027-cust-belt-road-opto",
    "name": {
      "en": "CUST Belt & Road Optoelectronics & Laser Engineering Scholarship",
      "zh": "长春理工大学“一带一路”光电信息与激光工程专项奖学金"
    },
    "providerType": "csc",
    "universityIds": [
      "uni-changchun-university-of-science-and-technology"
    ],
    "programIds": [],
    "coverage": {
      "tuition": "full",
      "accommodation": "full",
      "insurance": true,
      "stipendCnyPerMonth": 3000
    },
    "deadline": null,
    "applicationUrl": "https://sie.cust.edu.cn/",
    "summary": {
      "en": "CUST Belt & Road Optoelectronics & Laser Engineering Scholarship hosted by Changchun University of Science and Technology (长春理工大学). Supports Belt & Road postgraduates in optical engineering, laser tech, and precision instrumentation with full tuition, housing, insurance, and stipend.",
      "zh": "长春理工大学（Changchun University of Science and Technology）“一带一路”光电信息与激光工程专项奖学金，面向沿线国家培养光学工程与激光技术硕博人才，提供全额资助。"
    },
    "eligibility": [
      {
        "en": "Non-Chinese citizens from Belt & Road countries holding physics, optics, or electronics degrees",
        "zh": "拥有物理、光电或电子信息前置学位的“一带一路”共建国家非中国籍学生"
      },
      {
        "en": "Master (<35) / PhD (<40) meeting CUST faculty supervision and language requirements",
        "zh": "硕士（<35岁）/ 博士（<40岁），满足长春理工导师接收及中英文语言要求"
      }
    ],
    "sourceIds": [],
    "verifiedAt": "2026-12-23",
    "reviewAfter": "2027-06-30",
    "status": "verified"
  }
]

export const SHARD_ADDITIONS: Scholarship[] = SCHOLARSHIP_SHARD_26_EXCELLENCE
