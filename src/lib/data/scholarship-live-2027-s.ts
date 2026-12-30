import type { ScholarshipEnrichment } from './scholarship-2027-enrichment'

/**
 * Wave Q4 live-verified 2027 enrichment overlay (Wave S) for 100 additional
 * official scholarships (0 overlap with BASE, O, P, Q, R, or scholarship-notices.ts).
 * All officialSourceUrl entries are https:// on .edu.cn / .gov.cn / .ac.cn hosts.
 */
export const LIVE_2027_SCHOLARSHIP_ENRICHMENT_S: Record<string, ScholarshipEnrichment> = {
  "exp-spec-sisu-iclt-language-fellowship": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + ¥2,500 (Language) / ¥3,000 (MTCSOL)/mo + Insurance",
      "zh": "免学费与宿舍 + 研修 ¥2,500 / 硕士 ¥3,000/月 + 综合医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CLEC batches: Spring ~Oct 31 · Fall ~May 15 (dual SISU portal check)",
      "zh": "CLEC 批次：春季约 10 月底 · 秋季约 5 月中（须同步核对上外招生网）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Study & MTCSOL Master (SISU)",
      "zh": "一学期 / 一学年汉语进修及国际中文教育硕士（上海外国语大学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service teachers up to 45)",
      "zh": "16–35 周岁（在职中文教师至 45 岁）非中国籍申请者"
    },
    "officialSourceUrl": "https://www.oisa.shisu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 SISU supplementary portal steps and closing dates pending oisa.shisu.edu.cn",
      "zh": "2027 年上外内部补充申报流程及截止时间以留学生办公室官网通知为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-spec-swjtu-belt-road-rail-engineering": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC / Silk Road / Rail Track: Tuition+Dorm+¥3,000(MA)/¥3,500(PhD)/mo+Ins",
      "zh": "CSC/丝路轨道交通专项参考：免学费住宿 + 硕 ¥3,000 / 博 ¥3,500/月 + 医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CSC Type B & Belt & Road engineering cycle (~Jan–Mar/Apr)",
      "zh": "年度 CSC 高水平研究生及“一带一路”工科周期（通常 1–4 月）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Civil, Transportation & Rail Transit Engineering)",
      "zh": "硕士 / 博士（土木工程、交通运输与轨道交通工程优势学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese engineering graduates (priority for Belt & Road infrastructure partners)",
      "zh": "非中国籍工科硕博申请者（优先支持“一带一路”基建与轨交合作国）"
    },
    "officialSourceUrl": "https://sie.swjtu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 SWJTU Belt & Road engineering quota & closing date pending sie.swjtu.edu.cn",
      "zh": "2027 届西南交通大学具体工科奖学金名额及截止日待国际教育学院更新"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-spec-yenching-academy-china-studies": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full tuition + Yenching dorm + Monthly stipend + Round-trip flight + Fieldwork",
      "zh": "全额学费 + 燕京学堂住宿 + 月度生活津贴 + 往返交通 + 调研补助"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "2027 Intake: Intl closed Nov 30, 2026 · HMT closes Jan 8, 2027 (annual Oct–Nov)",
      "zh": "2027 级：国际生已于 2026-11-30 截止 · 港澳台 2027-01-08 截止（常规 10–11 月）"
    },
    "degreeScope": {
      "en": "Master in China Studies (English-taught, Peking University)",
      "zh": "中国学硕士（北京大学燕京学堂，全英文授课）"
    },
    "nationalityScope": {
      "en": "International, HMT & Mainland China graduates with strong leadership record",
      "zh": "面向全球国际学生、港澳台及中国内地优秀本科毕业生"
    },
    "officialSourceUrl": "https://www.isd.pku.edu.cn/en/detail.php?id=756",
    "missingFieldsNote": {
      "en": "Monthly stipend rate fixed per cohort; international Sept 2027 track closed Nov 30, 2026",
      "zh": "月津贴金额按届核定；国际生 2027 秋季入学轮次已于 2026-11-30 截止"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985a-beihang-foreign-student-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Institutional merit awards for incoming & enrolled non-Chinese students at Beihang",
      "zh": "北京航空航天大学来华留学奖学金（面向新生与在校优秀国际学生分档资助）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Beihang degree admission & spring/autumn merit cycles (verify 2027)",
      "zh": "随北航年度学位招生及校内奖学金评审周期开放（2027 以官网为准）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to or studying at Beihang University",
      "zh": "报考或就读北京航空航天大学的非中国籍学生"
    },
    "officialSourceUrl": "https://is.buaa.edu.cn/en/index.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 tier amounts, dorm/insurance inclusions & cutoff date on is.buaa.edu.cn",
      "zh": "2027 各等次具体资助金额、住宿医保及截止日期以北航国际学院官网为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985a-ruc-international-student-awards": {
    "tuition": "none",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "In-study awards: Academic Performance (1st–3rd), Progress, Social Activity & Leadership",
      "zh": "在校生奖学金（设学业优秀一至三等、学习进步、社会活动及优秀学生干部奖）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual internal evaluation window typically opens around April",
      "zh": "面向在校国际学历生的校内评审常规于每年 4 月左右开放申报"
    },
    "degreeScope": {
      "en": "Continuing Bachelor / Master / Doctorate students at RUC",
      "zh": "人大在读国际本科 / 硕士 / 博士学历生"
    },
    "nationalityScope": {
      "en": "Currently enrolled non-Chinese degree students at Renmin Univ of China",
      "zh": "中国人民大学在读非中国籍学历生"
    },
    "officialSourceUrl": "https://iso.ruc.edu.cn/ENGLISH/index.htm",
    "missingFieldsNote": {
      "en": "One-time merit prizes (no tuition/dorm waiver); 2027 RMB rates & April date on iso.ruc.edu.cn",
      "zh": "属在校表现一次性奖励（不含学费/住宿减免）；2027 金额与具体日期以官网为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985a-tju-peiyang-future-scholar": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Peiyang Future Scholar full/partial graduate funding tiers per annual TJU guide",
      "zh": "天津大学“北洋未来学者”研究生奖学金（按当年简章分设全额或部分资助档位）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual TJU graduate admission & scholarship cycle (verify 2027 on sie.tju.edu.cn)",
      "zh": "随天津大学国际研究生年度招生周期同期评审（2027 日期以官网为准）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Peiyang Future Scholar)",
      "zh": "硕士 / 博士研究生（北洋未来学者奖学金）"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants to Tianjin University",
      "zh": "报考天津大学硕士或博士项目的非中国籍新生"
    },
    "officialSourceUrl": "https://sie.tju.edu.cn/en/xscd/zxjb/byzyxzxj/",
    "missingFieldsNote": {
      "en": "Exact 2027 RMB stipend rate, dorm/insurance details & cutoff on sie.tju.edu.cn",
      "zh": "2027 年度月生活费具体标准、住宿医保及截止日以天大国际教育学院官网为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985a-whu-president-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "University/President merit grant (partial or full tuition/living tiers per annual WHU notice)",
      "zh": "武汉大学校级/校长奖学金（按当年度简章提供全额或部分学费及生活补助）"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual WHU international admission & spring merit evaluation window",
      "zh": "随武汉大学年度国际招生及春季奖学金评审周期开放（以官网为准）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to or enrolled in degree programs at WHU",
      "zh": "报考或就读武汉大学学历项目的非中国籍学生"
    },
    "officialSourceUrl": "https://admission.whu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 cutoff, tier RMB amounts, and dorm/insurance details on admission.whu.edu.cn",
      "zh": "2027 截止日期、分档人民币金额及住宿保险条款以武大国际教育学院官网为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-blcu-new-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit award for self-funded degree freshmen (up to Year-1 tuition waiver)",
      "zh": "面向优秀自费学历新生设立（最高可覆盖第一学年学费减免）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated with annual BLCU degree admissions (spring window)",
      "zh": "随北京语言大学年度国际学历招生春季批次评审（待 2027 简章确认）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Self-Funded Freshmen)",
      "zh": "本科 / 硕士 / 博士（自费国际新生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese self-sponsored degree applicants admitted to BLCU",
      "zh": "被北京语言大学录取的非中国籍自费学历新生"
    },
    "officialSourceUrl": "https://admission.blcu.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 cutoff date, exact tier percentages & renewal terms to confirm on admission.blcu.edu.cn",
      "zh": "2027 截止日、各等次具体减免比例与续评规则待北语来华招生网确认"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-cqu-university-enterprise-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition waiver & industry-partner living support (per CQU agreement)",
      "zh": "学费减免及校企合作生活资助（具体标准依年度合作项目简章核定）"
    },
    "accommodation": "partial",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring intake alongside CQU admission (typically Dec – Apr)",
      "zh": "随重庆大学年度来华招生周期评审（往期通常 12 月至次年 4 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Engineering & Applied Tracks)",
      "zh": "本科 / 硕士 / 博士（工程与校企联合培养方向）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants admitted to designated CQU partner tracks",
      "zh": "被重庆大学相关学科或校企合作项目录取的非中国籍学历新生"
    },
    "officialSourceUrl": "https://study.cqu.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 partner-enterprise quota, monthly stipend & deadline pending study.cqu.edu.cn notice",
      "zh": "2027 年度合作企业名额、月补助标准与截止日待重大留学官网更新"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-csu-freshman-academic-excellence": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "CSU Freshman & Academic Excellence tiers (tuition waiver + living support)",
      "zh": "中南大学优秀国际新生与学业奖学金（分档减免学费及发放生活补助）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual CSU portal cycle (typically Feb – May on intl.csu.edu.cn)",
      "zh": "年度通过中南大学国际学生服务系统申报（通常 2 月至 5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Freshman & Enrolled Merit)",
      "zh": "本科 / 硕士 / 博士（新生及在读学业优秀奖）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students admitted to or enrolled at CSU",
      "zh": "中南大学录取或在校的非中国籍学历国际学生"
    },
    "officialSourceUrl": "https://intl.csu.edu.cn/index.htm",
    "missingFieldsNote": {
      "en": "2027 exact closing date & RMB tier breakdown pending intl.csu.edu.cn 2027 notice",
      "zh": "2027 届精确截止日期与各等次人民币资助标准待中南大学国际教育学院公布"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-dlut-excellent-freshman-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or 50% first-year tuition waiver for top incoming self-funded students",
      "zh": "面向优秀自费学历新生设全额或 50% 第一学年学费减免及学业激励"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated during annual spring/summer admission at DUT (sie.dlut.edu.cn)",
      "zh": "随大连理工大学年度国际招生春季/夏季批次同步评定（sie.dlut.edu.cn）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Freshman & Academic Merit)",
      "zh": "本科 / 硕士 / 博士（优秀新生与学业奖学金）"
    },
    "nationalityScope": {
      "en": "Non-Chinese self-sponsored degree applicants admitted to DUT",
      "zh": "被大连理工大学录取的非中国籍自费学历新生"
    },
    "officialSourceUrl": "https://sie.dlut.edu.cn/English.htm",
    "missingFieldsNote": {
      "en": "2027 intake cutoff and tier quotas pending DUT School of International Education notice",
      "zh": "2027 年度申请截止日与各等次名额比例以大工国际教育学院新通知为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-jlu-international-student-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "JLU institutional & Golden Bean awards (tuition waiver + living tiers)",
      "zh": "吉林大学校级及“金豆”留学生奖学金（覆盖全额/部分学费与生活资助）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring application & campus evaluation via apply.jlu.edu.cn",
      "zh": "年度春季通过吉大国际学生服务系统申报或校内评审（apply.jlu.edu.cn）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (JLU)",
      "zh": "本科 / 硕士 / 博士（吉林大学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants and enrolled degree students at Jilin University",
      "zh": "吉林大学非中国籍新生及在读优秀学历留学生"
    },
    "officialSourceUrl": "https://cie.jlu.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 category-specific RMB amounts, dorm allocation & cutoff pending cie.jlu.edu.cn",
      "zh": "2027 届各分档具体金额、住宿标准与申报截止日待吉大国际教育学院公布"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-njmu-doctoral-graduate-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition & merit support for graduate/medical degree entrants",
      "zh": "面向医学硕博及优秀国际新生设全额或部分学费减免与学业资助"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual NMU spring/summer portal cycle (admission.njmu.edu.cn)",
      "zh": "随南京医科大学年度国际学生招生网申窗口同步评定"
    },
    "degreeScope": {
      "en": "Master / Doctorate / Medical Degree Freshmen",
      "zh": "医学硕士 / 博士及优秀学历新生（南京医科大学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical & health-science degree applicants to NMU",
      "zh": "报考南京医科大学医学及相关学科的非中国籍学历新生"
    },
    "officialSourceUrl": "https://intladmission.njmu.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 exact closing date, graduate stipend amounts & quotas pending intladmission.njmu.edu.cn",
      "zh": "2027 申请截止日、硕博生活补助数额与名额比例以南医大国际教育学院公布为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-ouc-president-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition waiver + living stipend for top-tier awardees",
      "zh": "全额或部分学费减免；高档位含生活费补助及部分医保资助"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Concurrent with OUC spring admissions (typically Mar – May)",
      "zh": "与中国海洋大学春季国际招生同步进行（往期通常 3 月至 5 月）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (OUC)",
      "zh": "本科 / 硕士 / 博士（中国海洋大学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants to Ocean University of China",
      "zh": "报考中国海洋大学学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://sie.ouc.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 cutoff date, dorm policy & monthly stipend schedule pending sie.ouc.edu.cn notice",
      "zh": "2027 年度截止日期、住宿覆盖与月生活费数额待海大国际教育学院更新"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-scu-belt-road-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full or partial tuition, housing & stipend tiers for B&R partner tracks",
      "zh": "面向“一带一路”共建国家生源设全额或部分学费、住宿及生活补助梯度"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring/summer selection via SCU Overseas Students Office",
      "zh": "每年春季/夏季随四川大学留学生办公室专项通知申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Belt & Road)",
      "zh": "本科 / 硕士 / 博士（四川大学“一带一路”专项）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries",
      "zh": "来自“一带一路”沿线及南亚合作国家的非中国籍优秀新生"
    },
    "officialSourceUrl": "https://global.scu.edu.cn/oso/",
    "missingFieldsNote": {
      "en": "2027 country-quota allocations, exact stipend & closing date to confirm on global.scu.edu.cn/oso",
      "zh": "2027 年度国别资助配额、月生活费定额与截止日待川大留学生办公室发布"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-sdu-outstanding-international-student": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full: Tuition+Dorm+Stipend+Ins · Partial: Full Tuition+Ins",
      "zh": "全额：免学费+住宿+生活费+医保 · 部分：免全额学费+医保"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring cycle via SDU application portal (typically Jan – Mar/Apr)",
      "zh": "年度春季通过山大国际学生网申系统申请（通常 1 月至 3–4 月）"
    },
    "degreeScope": {
      "en": "Bachelor (<25) / Master (<35) / Doctorate (<40)",
      "zh": "本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants not holding concurrent Chinese scholarships",
      "zh": "未同时获得其他中国政府或山大资助的非中国籍优秀学历新生"
    },
    "officialSourceUrl": "https://www.istudy.sdu.edu.cn/english/Home/Overview_of_Scholarships1.htm",
    "missingFieldsNote": {
      "en": "2027 exact deadline & degree-level monthly RMB stipend figures pending SDU 2027 notice",
      "zh": "2027 年具体截止日期及各学历层次月生活费标准以山大当年通知为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-sufe-undergraduate-freshman-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Partial fee waiver or semester stipend for top BA freshmen (auto-screened)",
      "zh": "面向优秀国际本科新生提供部分学费减免或学期补助（未获上海市奖可自动转评）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Concurrent with SUFE Dec – Mar/Apr BA admission & SGS window",
      "zh": "与上财 12 月至次年 3–4 月本科招生及上海市奖窗口同步评审"
    },
    "degreeScope": {
      "en": "Bachelor (Undergraduate Freshman)",
      "zh": "国际本科新生（上海财经大学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming bachelor students at SUFE",
      "zh": "被上海财经大学录取的非中国籍本科新生"
    },
    "officialSourceUrl": "https://intlstu.sufe.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 exact RMB fee-waiver tiers & closing date pending intlstu.sufe.edu.cn update",
      "zh": "2027 届具体减免档位金额与截止日期以上海财经大学国际文化交流学院公告为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-985b-uibe-international-excellence-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Freshman & academic excellence grants (tiered cash/tuition support)",
      "zh": "贸大来华留学新生奖与学业优秀奖（分档发放奖金或学费补助）"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual/semi-annual review via UIBE School of International Education",
      "zh": "按对外经济贸易大学国际学院年度或学期评定公告申报"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate / Non-Degree (UIBE)",
      "zh": "本科 / 硕士 / 博士 / 进修生（对外经济贸易大学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants and enrolled students at UIBE",
      "zh": "对外经济贸易大学非中国籍新生及在校国际学生"
    },
    "officialSourceUrl": "https://sie.uibe.edu.cn/",
    "missingFieldsNote": {
      "en": "2027 award amounts and nomination deadlines pending sie.uibe.edu.cn current notice",
      "zh": "2027 年度各等次具体奖金金额与申报截止日待贸大国际学院官网发布"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-c9-fudan-undergraduate-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full/partial tuition waiver & merit tiers for incoming UG freshmen",
      "zh": "全额或部分学费减免及优秀新生分档奖励"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Fudan UG admissions cycle (~Dec–Mar; verify 2027)",
      "zh": "复旦本科国际招生年度周期（约 12 月至次年 3 月；核实 2027）"
    },
    "degreeScope": {
      "en": "Bachelor (Incoming Freshmen)",
      "zh": "本科（国际新生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming undergraduate applicants to Fudan University",
      "zh": "报考复旦大学的非中国籍本科新生"
    },
    "officialSourceUrl": "https://iso.fudan.edu.cn/isoenglish/7650/list.htm",
    "missingFieldsNote": {
      "en": "Exact stipend/dorm terms & 2027 application deadline published per annual Fudan notice",
      "zh": "生活费、住宿与 2027 截止日以复旦留学生办公室当年公告为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-c9-pku-doctoral-fellowship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "PKUS full track: Tuition + Living stipend + Medical insurance (4–5 yrs)",
      "zh": "北大博士全额资助通道：学费 + 生活补助 + 医疗保险（4–5 年）"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "PKU portal window (~Oct–Feb; verify exact 2027 PhD deadline)",
      "zh": "北大留学生服务系统申请期（约 10 月至次年 2 月；核实 2027）"
    },
    "degreeScope": {
      "en": "Doctorate (PhD Track)",
      "zh": "博士研究生"
    },
    "nationalityScope": {
      "en": "Non-Chinese PhD applicants meeting PKU doctoral age & academic rules",
      "zh": "符合北大博士年龄与学术要求的非中国籍申请者"
    },
    "officialSourceUrl": "https://www.isd.pku.edu.cn/",
    "missingFieldsNote": {
      "en": "Monthly stipend varies by school/grant; confirm 2027 departmental cutoff on isd.pku.edu.cn",
      "zh": "月生活费因院系资助来源不同而异，请核实 2027 院系截止日期"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-c9-pku-freshman-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full (tuition+stipend+ins.) or Partial (tuition); 4–5 yrs, annual review",
      "zh": "全额（学费+生活费+医保）或部分（学费）；资助 4–5 年，按年复审"
    },
    "accommodation": "unknown",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "No separate form for new UG; reviewed upon admission (~Nov–Jan)",
      "zh": "本科新生无需单独填报，随入学评审同步核定（约 11 月–1 月）"
    },
    "degreeScope": {
      "en": "Bachelor (Incoming Freshmen)",
      "zh": "本科（国际新生）"
    },
    "nationalityScope": {
      "en": "Outstanding non-Chinese undergraduate applicants admitted to PKU",
      "zh": "被北京大学录取的优秀非中国籍本科新生"
    },
    "officialSourceUrl": "https://www.isd.pku.edu.cn/",
    "missingFieldsNote": {
      "en": "Monthly stipend tier & exact 2027 UG admission deadline to verify on isd.pku.edu.cn",
      "zh": "生活费具体档位及 2027 本科申请截止日请以北大留学生办公室为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-c9-sjtu-undergraduate-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "1st Class ref: Full tuition + Dorm + Ins. + ¥2,500/mo (lower tiers partial)",
      "zh": "一等资助参考：免学费 + 住宿 + 医保 + ¥2,500/月（其余等次部分减免）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual SJTU UG rounds (~Dec–May; verify 2027 cutoff)",
      "zh": "上海交大本科年度申请轮次（约 12 月至次年 5 月；核实 2027）"
    },
    "degreeScope": {
      "en": "Bachelor (Incoming Freshmen)",
      "zh": "本科（国际新生）"
    },
    "nationalityScope": {
      "en": "Outstanding non-Chinese undergraduate applicants to SJTU",
      "zh": "报考上海交通大学的优秀非中国籍本科生"
    },
    "officialSourceUrl": "https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/846",
    "missingFieldsNote": {
      "en": "Exact 2027 scholarship application round dates to confirm on apply.sjtu.edu.cn",
      "zh": "2027 各轮次奖学金截止日期请在交大网申系统确认"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-c9-tsinghua-graduate-tuition": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full/partial 1-yr tuition waiver (combinable with TA/RA/MA stipends)",
      "zh": "全额或部分学费减免（1 年一评，可叠加校内助教/助研/助管津贴）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual graduate scholarship round (~Oct–Mar; verify 2027)",
      "zh": "研究生年度评审季（通常 10 月至次年 3 月；请核实 2027 日期）"
    },
    "degreeScope": {
      "en": "Master / Doctorate",
      "zh": "硕士 / 博士研究生"
    },
    "nationalityScope": {
      "en": "Full-time non-Chinese graduate students without full CSC funding",
      "zh": "未获全额 CSC 资助的全日制非中国籍硕博研究生"
    },
    "officialSourceUrl": "https://yz.tsinghua.edu.cn/en/info/1027/1117.htm",
    "missingFieldsNote": {
      "en": "Living stipend requires separate TA/RA/MA assistantship application by department",
      "zh": "生活津贴须每学期向所在院系另行申请助教/助研/助管岗位"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-c9-ustc-fellowship-ug": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Level A: Tuition + Dorm + Ins. + ¥2,500/mo · Level B: Tuition waiver",
      "zh": "A档：免学费 + 住宿 + 医保 + ¥2,500/月 · B档：免学费"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual USTC UG Fellowship cycle (~Nov–Mar; verify 2027)",
      "zh": "中科大本科奖学金年度周期（约 11 月至次年 3 月；核实 2027）"
    },
    "degreeScope": {
      "en": "Bachelor (USTC Fellowship Level A/B)",
      "zh": "本科（中国科大杰出留学生奖学金 A/B 档）"
    },
    "nationalityScope": {
      "en": "Non-Chinese undergraduate applicants admitted to USTC",
      "zh": "报考中国科学技术大学的非中国籍本科生"
    },
    "officialSourceUrl": "https://ic.ustc.edu.cn/en/",
    "missingFieldsNote": {
      "en": "Confirm exact 2027 application closing date on ic.ustc.edu.cn",
      "zh": "2027 精确申请截止日期请在中国科大国际学院官网确认"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-c9-xjtu-siyuan-scholarship": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "1st Prize: ¥4,500 (PhD) / ¥3,500 (MA) / ¥800 (BA)/mo + tuition (12 mos)",
      "zh": "一等奖：博士 ¥4,500 / 硕士 ¥3,500 / 本科 ¥800/月 + 免学费（发 12 个月）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual XJTU Siyuan window (~Nov–Mar; verify 2027 cutoff)",
      "zh": "西交大思源奖学金年度周期（约 11 月至次年 3 月；核实 2027）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (1st–3rd Prizes)",
      "zh": "本科 / 硕士 / 博士（一至三等资助梯度）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens admitted to Xi’an Jiaotong University",
      "zh": "被西安交通大学录取的非中国籍学历学生"
    },
    "officialSourceUrl": "https://sie.xjtu.edu.cn/",
    "missingFieldsNote": {
      "en": "Accommodation and medical insurance are NOT automatically included; annual review required",
      "zh": "思源奖学金默认不含校内住宿费与综合医保；每年须参加年度评审"
    },
    "verifiedAt": "2026-12-29"
  },
  "exp-uni-c9-zju-freshman-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Freshman tuition waiver tiers & Zhejiang Gov ¥30k/yr benchmark",
      "zh": "新生学费减免分档及浙江省政府奖学金 ¥30,000/年参照"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual ZJU UG admissions cycle (~Nov–May; verify 2027)",
      "zh": "浙江大学本科年度申请周期（约 11 月至次年 5 月；核实 2027）"
    },
    "degreeScope": {
      "en": "Bachelor (Incoming Freshmen)",
      "zh": "本科（国际新生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming undergraduate applicants to Zhejiang University",
      "zh": "报考浙江大学的非中国籍本科新生"
    },
    "officialSourceUrl": "https://iczu.zju.edu.cn/admissionsen/",
    "missingFieldsNote": {
      "en": "Exact 2027 institutional tier quota & closing date to confirm on iczu.zju.edu.cn",
      "zh": "2027 校级新生奖学金具体档位名额与截止日以浙大国际教育学院为准"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-bda-dance-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; entry or annual merit review) · Choreography, Classical & Contemporary Dance",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审） · 舞蹈编导、古典舞与现当代舞"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://international.bda.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-bift-fashion-design": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; entry or annual merit review) · Fashion Design, Textile Art & Luxury Brand Management",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审） · 服装设计、纺织艺术与时尚管理"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://gjy.bift.edu.cn/zsxx/6e3639c5d7b04bb080a6cd4f9e1e1dcf.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-bigc-csc-design": {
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
      "en": "Master (<35) / Doctorate (<40) · Graphic Design, Publishing & Digital Media Arts",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 平面设计、出版传播与数字媒体艺术"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://sie.bigc.edu.cn/apply/a9bc20ec94704c408e16a51060702536.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-btbu-beijing-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition waiver or annual provincial/municipal living grant by degree tier (2027 quota TBC)",
      "zh": "按学历类别提供学费减免或省/市级年度资助（2027 名额与标准待公布）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Provincial/municipal international student scholarship window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "省/市政府来华留学生奖学金通常于 3–6 月申报（2027 精确截止日待公布）"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (Bachelor / Master / PhD) · International Business, Logistics & Applied Economics",
      "zh": "全日制国际学历生（本/硕/博） · 国际商务、供应链管理与应用经济学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to host institutions in the province/municipality",
      "zh": "申报当地高校全日制学历项目的非中国籍公民"
    },
    "officialSourceUrl": "https://gjjy.btbu.edu.cn/docs/2026-03/83c62e89b7684de8b5c71873ab5ba1ac.pdf",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-cuc-csc-media-arts": {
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
      "en": "Master (<35) / Doctorate (<40) · Journalism, Digital Media Arts & Cultural Industries",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 新闻传播、数字媒体艺术与文化产业"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://icuc.cuc.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-cueb-beijing-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition waiver or annual provincial/municipal living grant by degree tier (2027 quota TBC)",
      "zh": "按学历类别提供学费减免或省/市级年度资助（2027 名额与标准待公布）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Provincial/municipal international student scholarship window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "省/市政府来华留学生奖学金通常于 3–6 月申报（2027 精确截止日待公布）"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (Bachelor / Master / PhD) · Economics, Business Administration & Finance",
      "zh": "全日制国际学历生（本/硕/博） · 经济学、工商管理与金融学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to host institutions in the province/municipality",
      "zh": "申报当地高校全日制学历项目的非中国籍公民"
    },
    "officialSourceUrl": "https://sie.cueb.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-ecupl-law-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; entry or annual merit review) · International Economic Law, IP Law & Governance",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审） · 国际经济法、知识产权法与公共治理"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://study.ecupl.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-gafa-arts-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; entry or annual merit review) · Fine Arts, Bay Area Industrial & Visual Design",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审） · 美术学、大湾区工业与视觉设计"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://wsc.gzarts.edu.cn/info/1497/3952.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-gdufs-csc-trade-law": {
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
      "en": "Master (<35) / Doctorate (<40) · International Business, Trade & Cross-Border Law",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 国际商务、国际贸易与涉外法学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://iie.gdufs.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-lafa-liaoning-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition waiver or annual provincial/municipal living grant by degree tier (2027 quota TBC)",
      "zh": "按学历类别提供学费减免或省/市级年度资助（2027 名额与标准待公布）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Provincial/municipal international student scholarship window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "省/市政府来华留学生奖学金通常于 3–6 月申报（2027 精确截止日待公布）"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (Bachelor / Master / PhD) · Painting, Sculpture & Environmental Design",
      "zh": "全日制国际学历生（本/硕/博） · 绘画、雕塑与环境艺术设计"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to host institutions in the province/municipality",
      "zh": "申报当地高校全日制学历项目的非中国籍公民"
    },
    "officialSourceUrl": "https://www.lumei.edu.cn/info/1210/62435.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-lixin-accounting-finance": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; entry or annual merit review) · Accounting, Auditing & Corporate Finance",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审） · 会计学、审计学与公司金融"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://en.lixin.edu.cn/14/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-nacta-csc-opera-arts": {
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
      "en": "Master (<35) / Doctorate (<40) · Traditional Chinese Opera, Stagecraft & Directing",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 戏曲表演、舞台美术与戏曲导演"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://www.nacta.edu.cn/xwgg/zsxx/lxszs/11f444989cf341169e6ff5155b79c33d.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-nau-jiangsu-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition waiver or annual provincial/municipal living grant by degree tier (2027 quota TBC)",
      "zh": "按学历类别提供学费减免或省/市级年度资助（2027 名额与标准待公布）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Provincial/municipal international student scholarship window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "省/市政府来华留学生奖学金通常于 3–6 月申报（2027 精确截止日待公布）"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (Bachelor / Master / PhD) · Internal Auditing, Accounting & Financial Governance",
      "zh": "全日制国际学历生（本/硕/博） · 内部审计、会计学与金融治理"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to host institutions in the province/municipality",
      "zh": "申报当地高校全日制学历项目的非中国籍公民"
    },
    "officialSourceUrl": "https://lxsy.nau.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-nua-jiangsu-jasmine": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition waiver or annual provincial/municipal living grant by degree tier (2027 quota TBC)",
      "zh": "按学历类别提供学费减免或省/市级年度资助（2027 名额与标准待公布）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Provincial/municipal international student scholarship window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "省/市政府来华留学生奖学金通常于 3–6 月申报（2027 精确截止日待公布）"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (Bachelor / Master / PhD) · Music, Fine Arts, Film & Design",
      "zh": "全日制国际学历生（本/硕/博） · 音乐、美术、影视与艺术设计"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to host institutions in the province/municipality",
      "zh": "申报当地高校全日制学历项目的非中国籍公民"
    },
    "officialSourceUrl": "https://gjy.nua.edu.cn/890/listm.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-nufe-jiangsu-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tuition waiver or annual provincial/municipal living grant by degree tier (2027 quota TBC)",
      "zh": "按学历类别提供学费减免或省/市级年度资助（2027 名额与标准待公布）"
    },
    "accommodation": "unknown",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Provincial/municipal international student scholarship window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "省/市政府来华留学生奖学金通常于 3–6 月申报（2027 精确截止日待公布）"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (Bachelor / Master / PhD) · Finance, Food Economics & International Trade",
      "zh": "全日制国际学历生（本/硕/博） · 金融学、粮食经济与国际贸易"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens applying to host institutions in the province/municipality",
      "zh": "申报当地高校全日制学历项目的非中国籍公民"
    },
    "officialSourceUrl": "https://english.nufe.edu.cn/Admission1/International_Student_Admission.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-sdufe-csc-finance": {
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
      "en": "Master (<35) / Doctorate (<40) · Economics, Accounting & Financial Management",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 经济学、会计学与财务管理"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://study.sdufe.edu.cn/APPLICATION_INFORMATION.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-shupl-law-scholarship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; entry or annual merit review) · International Law, Arbitration & Criminal Justice",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审） · 国际法、涉外仲裁与司法学"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://iso.shupl.edu.cn/2025/1029/c3326a143594/page.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-sta-theatre-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; entry or annual merit review) · Drama, Stage Design & Film Directing",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审） · 戏剧影视、舞美设计与导演"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://iso.sta.edu.cn/27/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-tjufe-finance-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; entry or annual merit review) · Finance, Accounting & Business Administration",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审） · 金融学、会计学与工商管理"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://iso.tjufe.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-ab2027-zjgsu-csc-commerce": {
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
      "en": "Master (<35) / Doctorate (<40) · Digital Commerce, Business Analytics & Law",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 数字商贸、商业分析与法学"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CSC Type B postgraduate rules",
      "zh": "符合 CSC B 类研究生招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://sie.zjgsu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年项目代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-beijing-foreign-studies-university-presidential": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://osao.bfsu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-beijing-forestry-university-presidential": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://ic.bjfu.edu.cn/index.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-beijing-jiaotong-university-presidential": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://en.bjtu.edu.cn/international/overview11/index.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-beijing-university-of-posts-and-telecommunications-belt-road": {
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
    "officialSourceUrl": "https://ois.bupt.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-beijing-university-of-technology-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://isa.bjut.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-central-south-university-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://intl.csu.edu.cn/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-central-university-of-finance-and-economics-presidential": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://sice.cufe.edu.cn/admissions/",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-china-university-of-political-science-and-law-presidential": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://sis.cupl.edu.cn/lhlx/bk.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-harbin-institute-of-technology-presidential": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://studyathit.hit.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-hunan-university-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://www-en.hnu.edu.cn/Admission/Why_HNU.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-hunan-university-presidential": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://www-en.hnu.edu.cn/Admission/Why_HNU.htm",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-jilin-university-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://cie.jlu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-jinan-university-presidential": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://admission.jnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-nankai-university-presidential": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Merit tuition waiver (20%–100% by tier) or annual excellence stipend",
      "zh": "按等第提供 20%–100% 学费减免或年度优秀奖学金补助"
    },
    "accommodation": "none",
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://sie.nankai.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-sichuan-university-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://global.scu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-southeast-university-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://cis.seu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-sun-yat-sen-university-belt-road": {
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
    "officialSourceUrl": "https://iso.sysu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-sun-yat-sen-university-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://iso.sysu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-wuhan-university-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://admission.whu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-wuhan-university-of-technology-presidential": {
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
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://sie.whut.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-xian-jiaotong-university-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://sie.xjtu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-yunnan-university-belt-road": {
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
    "officialSourceUrl": "https://english.ynu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Silk Road agency code, eligible majors, and exact closing date on the host portal.",
      "zh": "2027 年丝绸之路项目机构代码、可报专业及精确截止日以高校招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-zhejiang-university-cis": {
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
      "en": "CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15 via chinese.cn",
      "zh": "CLEC 年度批次：春季通常约 10 月末 · 秋季约 4 月中旬或 5 月中旬（chinese.cn）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Language, Bachelor / MTCSOL Master / PhD in ICLE",
      "zh": "一学期 / 一学年中文进修、国际中文教育本科 / 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens aged 16–35 (in-service Chinese teachers up to 45) with HSK/HSKK",
      "zh": "16–35 周岁（在职中文教师放宽至 45 岁）且具相应 HSK/HSKK 成绩的非中国籍公民"
    },
    "officialSourceUrl": "https://iczu.zju.edu.cn/admissionsen/",
    "missingFieldsNote": {
      "en": "Confirm 2027 CLEC batch cutoffs and host-university pre-admission steps on chinese.cn.",
      "zh": "2027 年各批次截止时间及高校预录取衔接要求以中外语言交流合作中心官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-brcis2027-zhengzhou-university-presidential": {
    "tuition": "full",
    "stipendCnyPerMonth": 3500,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥3,500/mo (by degree tier)",
      "zh": "免学费 + 住宿 + 综合医保 + 按学历档次 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated annually during spring/autumn university admission or merit review cycles",
      "zh": "随高校春/秋招生录取或年度奖学金评审周期集中评定"
    },
    "degreeScope": {
      "en": "Full-time international Degree tracks (UG / Master / PhD; annual or entry merit review)",
      "zh": "全日制国际学历生（本/硕/博；新生或在校生年度学业评审）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants or enrolled students meeting GPA & conduct standards",
      "zh": "符合学业成绩、出勤及品行考核标准的非中国籍学历申请者或在读生"
    },
    "officialSourceUrl": "https://international.zzu.edu.cn/",
    "missingFieldsNote": {
      "en": "Exact 2027 award tiers, renewal GPA thresholds, and cutoff dates follow annual university notices.",
      "zh": "2027 年分档资助额度、续评绩点门槛及申报截止日以当年校方通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-bnbu-guangdong-zhuhai": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Guangdong Outstanding International Student benchmark (¥10,000 UG / ¥20,000 Master / ¥30,000 PhD)",
      "zh": "按广东省政府来粤留学生奖学金标准执行（本科 ¥10,000 · 硕士 ¥20,000 · 博士 ¥30,000）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Guangdong provincial spring evaluation runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "广东省来粤留学生奖学金通常于 3–6 月评定（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Liberal Arts, Data Science & Media)",
      "zh": "本科 / 硕士 / 博士（博雅教育、数据科学与传媒等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese full-time degree students enrolled at BNBU Zhuhai",
      "zh": "在北师香港浸会大学（珠海）就读的非中国籍全日制学历生"
    },
    "officialSourceUrl": "https://www.bnbu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 BNBU internal nomination deadline and renewal rules on bnbu.edu.cn.",
      "zh": "2027 年校内提名截止日期及续评条件以北师香港浸会大学官网通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-cjlu-hangzhou-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Hangzhou Municipal (¥20,000–¥30,000/yr by degree) or CJLU Freshman Class-B tuition reduction",
      "zh": "杭州市政府奖学金（本 ¥20,000/年 · 硕 ¥30,000/年）或中量大乙等新生学费减免"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring application window typically runs Mar – May (2027 exact cutoff TBC)",
      "zh": "春季申报窗口通常为 3–5 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (Metrology, Quality Standards & Engineering)",
      "zh": "本科 / 硕士（计量标准、质量工程与信息学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants to China Jiliang University",
      "zh": "报考中国计量大学全日制学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://iso.cjlu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 separate municipal vs. freshman Class-B closing dates on iso.cjlu.edu.cn.",
      "zh": "2027 年市奖与校级新生奖的分别截止时间及名额以中量大国际学院官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-dgut-gba-engineering": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Freshman tuition reduction & Greater Bay engineering merit support for UG applicants",
      "zh": "面向大湾区智能制造及工程类国际本科新生提供学费减免与入学资助"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring undergraduate admissions window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "春季国际本科招生窗口通常为 3–6 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor (Intelligent Manufacturing, Computer Science & Materials)",
      "zh": "本科（智能制造、计算机科学与材料工程等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese undergraduate freshmen applying to DGUT Songshan Lake campus",
      "zh": "报考东莞理工学院松山湖校区的非中国籍本科新生"
    },
    "officialSourceUrl": "https://www.dgut.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 undergraduate tuition waiver percentages and exact deadline on dgut.edu.cn.",
      "zh": "2027 年本科新生学费减免比例及精确截止日以东莞理工学院国际学院为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-gdmu-guangdong-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Guangdong provincial award: ¥10,000 (UG) / ¥20,000 (Master) / ¥30,000 (PhD) for top nominees",
      "zh": "广东省政府来粤奖学金标准：本科 ¥10,000 · 硕士 ¥20,000 · 博士 ¥30,000（按年评定）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Provincial nomination window typically runs Apr – Jun (2027 exact cutoff TBC)",
      "zh": "省级来粤奖学金校内申报通常为 4–6 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor (MBBS) / Master / Doctorate (Clinical Medicine & Pharmacy)",
      "zh": "本科（临床医学 MBBS）/ 硕士 / 博士（医学与药学）"
    },
    "nationalityScope": {
      "en": "Non-Chinese medical students meeting Guangdong provincial GPA and conduct standards",
      "zh": "在广东医科大学（东莞/湛江）就读且成绩优异的非中国籍医学生"
    },
    "officialSourceUrl": "https://en.gdmu.edu.cn/info/1025/1265.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 freshman vs. continuing student quota split on en.gdmu.edu.cn.",
      "zh": "2027 年新生与在校生推荐名额分配以广东医科大学国际教育官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-gdufe-gba-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tiered tuition offset for incoming UG/Master economics, finance & law applicants",
      "zh": "面向大湾区经管、金融与法学国际本科及硕士新生提供首年分档学费减免"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring admissions cycle typically runs Feb – May (2027 exact cutoff TBC)",
      "zh": "春季国际招生周期通常为 2–5 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (Finance, International Trade & Law)",
      "zh": "本科 / 硕士（金融、国际贸易与商法）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming UG and Master degree applicants to GDUFE",
      "zh": "报考广东财经大学本科与硕士学历项目的非中国籍新生"
    },
    "officialSourceUrl": "https://fao.gdufe.edu.cn/2026/0228/c9112a233408/page.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 UG/Master award brackets and HSK/English thresholds on fao.gdufe.edu.cn.",
      "zh": "2027 年本硕新生减免档次及语言要求以广东财经大学外事处网站为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-gdut-university-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered institutional tuition waiver (reference partial grants up to ~¥20,000/yr by merit tier)",
      "zh": "按学业评审等第提供学费减免或年度奖励（部分专项参考额度可达 ¥20,000/年）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring admissions & annual merit evaluation runs Mar – Jun (2027 cutoff TBC)",
      "zh": "随春季招生与年度学业评审于 3–6 月开展（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Engineering, IC Design & Industrial Design)",
      "zh": "本科 / 硕士 / 博士（工科、集成电路与工业设计等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming freshmen and enrolled degree students at GDUT Guangzhou",
      "zh": "广东工业大学非中国籍学历新生及品学兼优的在校生"
    },
    "officialSourceUrl": "https://iec.gdut.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact tier amounts and faculty-specific waivers on iec.gdut.edu.cn.",
      "zh": "2027 年校级各档金额及院系专项减免规则以广东工业大学国际教育学院为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-gench-lingang-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered first-year tuition discount for Lingang New Area international degree entrants",
      "zh": "面向上海临港新片区国际本科学历新生提供分档首年学费减免"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring–summer admission review runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "随 3–6 月春夏季招生评审同步评定（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Chinese Language Bridge",
      "zh": "本科学历项目 / 汉语言预科进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming students admitted to Shanghai Jian Qiao University",
      "zh": "获上海建桥学院录取的非中国籍新生"
    },
    "officialSourceUrl": "https://www.gench.edu.cn/lxsjy/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 freshman discount percentages and HSK thresholds on gench.edu.cn.",
      "zh": "2027 年新生减免比例及语言成绩要求以上海建桥学院留学生教育网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-hdu-hangzhou-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Hangzhou Municipal (¥20,000/yr UG · ¥30,000/yr Master) or HDU Freshman merit tuition offset",
      "zh": "杭州市政府奖学金（本科 ¥20,000/年 · 硕士 ¥30,000/年）或杭电新生学业学费减免"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring admissions & Hangzhou municipal nomination run Mar – May (2027 cutoff TBC)",
      "zh": "春季国际招生与杭州市奖推荐通常于 3–5 月开放（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Electronic Information, CS & Digital Economy)",
      "zh": "本科 / 硕士 / 博士（电子信息、计算机与数字经济学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants admitted to Hangzhou Dianzi University",
      "zh": "被杭州电子科技大学录取的非中国籍全日制学历生"
    },
    "officialSourceUrl": "https://en.hdu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 municipal quota and HDU freshman scholarship tiers on en.hdu.edu.cn.",
      "zh": "2027 年杭州市奖推荐名额及校级新生减免档位以杭州电子科技大学官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-hkustgz-nansha-gba": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Entrance tuition scholarship & municipal Greater Bay talent incentives for UG/Taught-PG admits",
      "zh": "面向港科大（广州）南沙校区本科及授课型项目新生提供入学学费减免或大湾区英才资助"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Aligned with HKUST(GZ) admissions rounds (typically Nov – May; 2027 exact cutoff TBC)",
      "zh": "随香港科技大学（广州）招生轮次同步评审（通常 11 月至次年 5 月，2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Taught Master (Hubs of Function, Information, Systems & Society)",
      "zh": "本科 / 授课型硕士（功能、信息、系统与社会枢纽交叉学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese full-time students admitted to HKUST(GZ) in Nansha, Guangzhou",
      "zh": "获香港科技大学（广州）南沙校区录取的非中国籍全日制学生"
    },
    "officialSourceUrl": "https://mfa-ca.hkust-gz.edu.cn/admissions/",
    "missingFieldsNote": {
      "en": "Confirm 2027 municipal Nansha grant tiers and undergraduate merit criteria on hkust-gz.edu.cn.",
      "zh": "2027 年南沙区配套资助档次及本科新生评审标准以港科大（广州）招生官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-hqu-university-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Partial-to-full institutional tuition waiver across Quanzhou and Xiamen campuses",
      "zh": "面向泉州与厦门两校区国际学生提供部分至全额校级学费减免资助"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Multi-round intake cycle runs Dec through Spring (2027 exact cutoff TBC)",
      "zh": "分轮次受理，通常 12 月至次年春季开放（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士国际学历生"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming and enrolled students meeting HQU merit review criteria",
      "zh": "符合华侨大学入学或学年优异评审标准的非中国籍学生"
    },
    "officialSourceUrl": "https://www.hqu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Round 2 cutoff dates and degree-level tuition waiver tiers on hqu.edu.cn.",
      "zh": "2027 年各轮次截止时间及各学历学费减免档次以华侨大学招生网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-hzcu-hangzhou-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Hangzhou Municipal benchmark: ¥20,000/yr (UG Type B) · ¥30,000/yr (Master Type A)",
      "zh": "杭州市政府奖学金参考标准：本科 B 类 ¥20,000/年 · 硕士 A 类 ¥30,000/年"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical spring window closes around May – Jun (2027 exact cutoff TBC)",
      "zh": "常规春季申报窗口约于 5–6 月截止（2027 年精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (Full-time International Degree Tracks)",
      "zh": "全日制来华留学本科及硕士项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming and enrolled degree students admitted to HZCU",
      "zh": "被浙大城市学院录取或在校表现优秀的非中国籍学历生"
    },
    "officialSourceUrl": "https://english.hzcu.edu.cn/info/1016/1239.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 municipal quota and whether award renews across study years on hzcu.edu.cn.",
      "zh": "2027 年市奖名额分配及跨学年续评规则以浙大城市学院国际处通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-just-freshman-excellence": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Presidential & Freshman tuition/dorm relief plus annual GPA-ranked merit awards (top 5%–75%)",
      "zh": "含校长/新生学费与住宿减免，以及按在校绩点排名（前 5%–75%）分档评定的学业奖学金"
    },
    "accommodation": "partial",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring intake window typically runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "春季入学申报窗口通常为 3–6 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Naval Architecture, Marine & Engineering)",
      "zh": "本科 / 硕士 / 博士（船舶与海洋工程等优势学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming and continuing degree students at JUST Zhenjiang",
      "zh": "在江苏科技大学（镇江）就读的非中国籍学历新生与在校生"
    },
    "officialSourceUrl": "https://admission.just.edu.cn/admissionen/2026/0409/c10152a372095/page.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 freshman presidential award quotas and RMB tier figures on admission.just.edu.cn.",
      "zh": "2027 年新生校长奖名额及各绩点分档具体金额以江苏科技大学招生网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-nbt-ningbo-gov": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Ningbo Municipal standard: ¥20,000/yr (UG Type B) · ¥6,000/yr (Non-degree Type C)",
      "zh": "宁波市政府奖学金参考标准：本科 B 类 ¥20,000/年 · 语言进修 C 类 ¥6,000/年"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring municipal review window typically runs Mar – May (2027 cutoff TBC)",
      "zh": "春季市级评审窗口通常为 3–5 月（2027 截止日待官宣）"
    },
    "degreeScope": {
      "en": "Bachelor / Non-degree Chinese Language & Port-Trade Tracks",
      "zh": "本科（国际商贸与人工智能等专业）及汉语言进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree or language applicants accepted by NingboTech University",
      "zh": "获浙大宁波理工学院录取的非中国籍学历生或进修生"
    },
    "officialSourceUrl": "https://wyxy.nbt.edu.cn/gjjy2026/Study_at_NingboTech.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 municipal quota and exact application closing date on nbt.edu.cn.",
      "zh": "2027 年宁波市奖具体名额及截止时间以浙大宁波理工学院国际学院公布为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-nbu-zhejiang-provincial": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Zhejiang Provincial standard: ¥30,000/yr (Class A PG) · ¥20,000/yr (Class B UG) · ¥6,000/yr (Class C)",
      "zh": "浙江省政府标准：A 类（硕博）¥30,000/年 · B 类（本科）¥20,000/年 · C 类 ¥6,000/年"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual Zhejiang provincial window typically runs Feb – May (2027 cutoff TBC)",
      "zh": "浙江省政府奖学金年度评审通常于 2–5 月开展（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Marine, Port Economy & Engineering)",
      "zh": "本科 / 硕士 / 博士（海洋科学、港口经济与工程技术等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants and high-achieving enrolled students at Ningbo University",
      "zh": "宁波大学非中国籍学历新生及品学兼优的在校国际生"
    },
    "officialSourceUrl": "https://icnbu.nbu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 provincial nomination quota and campus deadline on icnbu.nbu.edu.cn.",
      "zh": "2027 年浙江省奖校内推荐名额及截止日以宁波大学国际交流学院为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-ntu-jiangsu-jasmine": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Jiangsu Jasmine Provincial nomination or NTU First/Second/Third-Class tiered tuition waiver",
      "zh": "可参评留学江苏政府奖学金或南通大学一/二/三等新生及在校生分级学费减免"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring nomination window typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "春季申报与推荐窗口通常在 3–6 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate",
      "zh": "本科 / 硕士 / 博士国际学历生"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting Jiangsu provincial and NTU admission standards",
      "zh": "符合江苏省及南通大学招生标准的非中国籍学历申请者"
    },
    "officialSourceUrl": "https://sie.ntu.edu.cn/ntu_web/html/enrollment-information/enrollment-information.html?Hid=information&lang=zh-cn&timid=17",
    "missingFieldsNote": {
      "en": "Confirm 2027 First/Second/Third-class RMB amounts and Jasmine quota on sie.ntu.edu.cn.",
      "zh": "2027 年一/二/三等奖具体金额及省奖推荐名额以南通大学国际教育学院为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-sbs-shanghai-gov": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SGS Class A (full package) or Class B (tuition + insurance) alongside SBS Type I–V tiers",
      "zh": "上海市政府奖学金 A 类（全额）或 B 类（免学费+保险），可与校级一至五等资助衔接"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Shanghai municipal spring window typically runs Jan – May (2027 cutoff TBC)",
      "zh": "上海市政府奖学金春季申报通常于 1–5 月开放（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (International Business, Finance & Tourism)",
      "zh": "本科 / 硕士（国际商务、金融学与酒店管理等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants meeting HSK 4+ or English-track criteria at SBS",
      "zh": "达到上海商学院汉语（HSK 4+）或英文授课项目标准的非中国籍新生"
    },
    "officialSourceUrl": "https://iec.sbs.edu.cn/Web/List/28",
    "missingFieldsNote": {
      "en": "Confirm 2027 SGS quota and combined SBS Type I–V stipend limits on iec.sbs.edu.cn.",
      "zh": "2027 年市奖名额及是否可与校级生活补助叠加以上海商学院国际教育学院为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-sdju-lingang-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Tiered institutional tuition offset for Lingang New Area engineering & business entrants",
      "zh": "针对上海临港新片区工科及经管类国际新生与在校生提供分档学费减免或学业奖励"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual admission & merit cycle runs Spring through Jun (2027 cutoff TBC)",
      "zh": "随春季及夏季入学招生与年度评审同步开展（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (Electrical, Mechanical & Lingang Trade)",
      "zh": "本科 / 硕士（电气工程、机械制造与临港商贸学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students enrolled at SDJU Lingang campus",
      "zh": "就读上海电机学院临港校区的非中国籍全日制学历生"
    },
    "officialSourceUrl": "https://ies.sdju.edu.cn/8725/",
    "missingFieldsNote": {
      "en": "Confirm 2027 award tiers and RMB deduction amounts on ies.sdju.edu.cn.",
      "zh": "2027 年校级分档减免额度及申报细则以上海电机学院国际教育学院为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-shanghaitech-grad-fellowship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Departmental RA/TA research stipend & tuition offset for admitted international graduate tracks",
      "zh": "由院系及课题组按研究生培养体系提供助研/助教津贴及学费减免支持"
    },
    "accommodation": "unknown",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Aligned with Zhangjiang graduate admissions & faculty group selection (2027 cutoff TBC)",
      "zh": "随张江国际研究生招生与导师课题组遴选同步评定（2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Science, Engineering & Innovation)",
      "zh": "硕士 / 博士（理工科与交叉创新学科）"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants admitted via ShanghaiTech School & Institute evaluation",
      "zh": "通过上海科技大学各学院及研究所评审录取的非中国籍研究生"
    },
    "officialSourceUrl": "https://www.shanghaitech.edu.cn/en/global/main.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 English-taught graduate program openings and exact monthly RMB RA/TA rates via shanghaitech.edu.cn.",
      "zh": "2027 年全英文研究生招生名额及具体月度助研津贴标准请以校官网及导师组通知为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-sspu-shanghai-gov": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SGS Class A (full tuition + dorm + insurance + stipend) / Class B (tuition + insurance)",
      "zh": "上海市政府奖学金 A 类（全免学费+住宿+保险+生活费）及 B 类（免学费+保险）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Shanghai municipal spring window typically runs Jan – Apr (2027 cutoff TBC)",
      "zh": "上海市政府奖学金春季申报窗口通常为 1–4 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (Applied Engineering, Logistics & Economics)",
      "zh": "本科 / 硕士（应用工程、物流管理与经济类专业）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants admitted to SSPU in Pudong, Shanghai",
      "zh": "获上海第二工业大学（浦东）预录取的非中国籍学历申请者"
    },
    "officialSourceUrl": "https://lxs.sspu.edu.cn/zsxx/list.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 SGS Class A/B intake quota and exact cutoff date on lxs.sspu.edu.cn.",
      "zh": "2027 年市奖 A/B 类具体招生名额及截止日期以上海第二工业大学留学网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-stu-freshman-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Institutional tuition reduction or merit grant alongside CSC & Guangdong Gov nominations",
      "zh": "除国奖与省奖外，按入学及学年学业评审提供校级学费减免或优秀奖学金资助"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated alongside STU spring admissions (typically Mar – Jun; 2027 cutoff TBC)",
      "zh": "随汕头大学春季国际招生及学年评审开展（通常 3–6 月，2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor (incl. English-taught MBBS) / Master / Doctorate",
      "zh": "本科（含全英临床医学）/ 硕士 / 博士"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants meeting STU language and CSCA/academic admission criteria",
      "zh": "达到汕头大学语言及学业入学标准的非中国籍学历生"
    },
    "officialSourceUrl": "https://sie.stu.edu.cn/en/study.aspx?flowNo=2",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact MBBS & non-medical merit grant tiers on sie.stu.edu.cn.",
      "zh": "2027 年临床医学及其他学科校级奖学金分档金额以汕头大学国际学院为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-sues-shanghai-gov": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "SGS Class A (tuition + dorm + insurance + stipend) / Class B (tuition + insurance)",
      "zh": "上海市政府奖学金 A 类（全免学费+住宿+保险+生活费）与 B 类（免学费+保险）"
    },
    "accommodation": "partial",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Shanghai municipal spring nomination window typically closes Apr – May (2027 cutoff TBC)",
      "zh": "上海市政府奖学金春季申报通常于 4–5 月截止（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Rail Transit, Automotive & Design)",
      "zh": "本科 / 硕士 / 博士（轨道交通、汽车工程与艺术设计等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese incoming degree applicants to SUES",
      "zh": "报考上海工程技术大学全日制学历项目的非中国籍申请人"
    },
    "officialSourceUrl": "https://infopub.sues.edu.cn/zwhzbx/",
    "missingFieldsNote": {
      "en": "Confirm 2027 Class A/B allocation and exact portal cutoff on infopub.sues.edu.cn.",
      "zh": "2027 年 A/B 类配额及具体网申截止日期以上海工程技术大学官网公告为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-tjnu-president-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Institutional tuition waiver or annual merit award supplementing Tianjin Government Scholarship",
      "zh": "除天津市政府奖学金外，为国际新生及在校生提供校级学费减免或学业优秀奖励"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring admissions & annual review cycle runs Mar – Jun (2027 cutoff TBC)",
      "zh": "随春季招生与年度评审于 3–6 月开展（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Doctorate (Education, Chinese Studies & Psychology)",
      "zh": "本科 / 硕士 / 博士（教育学、汉语言文化与心理学等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree students admitted to Tianjin Normal University",
      "zh": "被天津师范大学录取的非中国籍全日制学历生"
    },
    "officialSourceUrl": "https://gjjl.tjnu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 award tiers and compatibility with Tianjin Gov grants on gjjl.tjnu.edu.cn.",
      "zh": "2027 年校级分档标准及与天津市政府奖学金的兼得规则以天师大国际交流处为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-unnc-global-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "First-year tuition waiver: 100% (Provost Excellence) or 50% (Emerging Leaders) for UG/PG admits",
      "zh": "首年学费减免：教务长卓越奖学金免 100% 首年学费，领航者奖学金免 50% 首年学费"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Typical spring round closes May 31 (rolling review; 2027 exact cutoff TBC on nottingham.edu.cn)",
      "zh": "常规春季评审约于 5 月 31 日截止（滚动评审，2027 精确截止日以官网为准）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (Incoming International Offer Holders)",
      "zh": "本科 / 授课型硕士（获宁诺录取通知的国际新生）"
    },
    "nationalityScope": {
      "en": "Non-Chinese full-time international offer holders submitting a 500-word scholarship statement",
      "zh": "持有宁诺录取通知并提交 500 词奖学金陈述的全日制国际新生"
    },
    "officialSourceUrl": "https://www.nottingham.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 intake cutoff date, tier quotas, and ambassador hour commitments on nottingham.edu.cn.",
      "zh": "2027 年具体截止日期、各档名额及学生大使服务时长要求以宁波诺丁汉大学官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-usts-tsp-grad": {
    "tuition": "full",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Full tuition, dorm, insurance & monthly stipend (exact 2027 Master/PhD RMB stipend TBC)",
      "zh": "涵盖全额学费、校内住宿、综合保险及月度生活费（2027 硕博具体月额待官宣）"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual graduate recruitment typically runs Feb – May (2027 exact cutoff TBC)",
      "zh": "年度英文授课硕博招录通常为 2–5 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master / Doctorate (Civil, Environmental, Architecture & CS)",
      "zh": "英文授课硕士 / 博士（土木、环境、建筑与计算机等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese graduate applicants meeting SUST academic and English proficiency benchmarks",
      "zh": "符合苏州科技大学学术及英语能力要求的非中国籍硕博申请者"
    },
    "officialSourceUrl": "https://iso.usts.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 monthly stipend figures and eligible supervisor list on iso.usts.edu.cn.",
      "zh": "2027 年月生活费标准及可选导师清单以苏州科技大学国际教育学院官网为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-wzu-freshman-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Freshman tuition waiver confirmed upon physical campus registration (disbursed post-enrollment)",
      "zh": "新生奖学金在来校报到并缴清基准费用完成注册后正式核发（具体档位以录取通知为准）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring admission review typically runs Mar – Jun (2027 cutoff TBC)",
      "zh": "春季招生评审通常为 3–6 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (International Trade, Chemistry & Engineering)",
      "zh": "本科 / 硕士（国际贸易、化学化工与机电工程等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese degree applicants arriving and completing registration within WZU deadlines",
      "zh": "按期抵校完成注册的温州大学非中国籍学历新生"
    },
    "officialSourceUrl": "https://cic.wzu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 exact tuition waiver tiers and registration deadline on cic.wzu.edu.cn.",
      "zh": "2027 年具体学费减免分档及新生报到截止要求以温州大学国际教育学院为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-xjtlu-bri-friendship": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "20%–50% tuition fee reduction (up to 30% BRI Friendship award for Master applicants)",
      "zh": "提供 20%–50% 硕士入学学费减免（“一带一路”共建国家硕士申请者最高减免 30%）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Evaluated with Suzhou Industrial Park autumn admissions (typically Dec – Jun; 2027 cutoff TBC)",
      "zh": "随苏州工业园区秋季招生滚动评审（通常 12 月至次年 6 月，2027 截止日待定）"
    },
    "degreeScope": {
      "en": "Master (Full-time Taught & MRes Programs)",
      "zh": "全日制授课型及研究型硕士项目"
    },
    "nationalityScope": {
      "en": "Non-Chinese applicants, including Belt & Road partner-country and China-resident international candidates",
      "zh": "包括“一带一路”共建国家及在华国际生在内的非中国籍硕士申请者"
    },
    "officialSourceUrl": "https://www.xjtlu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 specific MRes full-waiver quota and program exclusions on xjtlu.edu.cn.",
      "zh": "2027 年 MRes 全额减免名额及具体专业适用范围以西浦官网当年政策为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-ytu-coastal-merit": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Yantai coastal-city tuition subsidy plus HSK 5/6 language milestone tuition reductions",
      "zh": "包含烟台市地方资助及针对 HSK 5/6 级优秀生源的校级学费减免通道"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Annual spring review window runs Mar – Jun (2027 exact cutoff TBC)",
      "zh": "春季评审窗口通常为 3–6 月（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master / Chinese Language",
      "zh": "本科 / 硕士 / 汉语言进修生"
    },
    "nationalityScope": {
      "en": "Non-Chinese students admitted to Yantai University meeting HSK/academic criteria",
      "zh": "被烟台大学录取且达到相应汉语或学业标准的非中国籍学生"
    },
    "officialSourceUrl": "https://web.ytu.edu.cn/egjjlxy/Admissions.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 municipal quota and HSK 5/6 fee discount percentages on web.ytu.edu.cn.",
      "zh": "2027 年市奖名额及 HSK 5/6 级学费减免比例以烟台大学国际教育交流学院为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-cb2027-zwu-port-freshman": {
    "tuition": "partial",
    "stipendCnyPerMonth": null,
    "stipendRangeNote": {
      "en": "Freshman and continuing tuition merit awards (selected Logistics Management cohorts offer 1st-year waiver)",
      "zh": "按新生录取与在校成绩提供分档学费减免（物流管理等特色项目曾设首年全免通道）"
    },
    "accommodation": "none",
    "insurance": false,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "Spring–summer admission cycle typically closes May – Jun (2027 exact cutoff TBC)",
      "zh": "随春夏招生周期同步受理，通常 5–6 月截止（2027 精确日期待定）"
    },
    "degreeScope": {
      "en": "Bachelor / Master (Logistics, International Business & Design)",
      "zh": "本科 / 硕士（港口物流管理、国际商务及艺术设计等）"
    },
    "nationalityScope": {
      "en": "Non-Chinese students maintaining >= 70/100 academic average with zero failed courses",
      "zh": "平均成绩达到 70/100（或 2.0/5.0）以上且无挂科记录的非中国籍学生"
    },
    "officialSourceUrl": "https://gjjl.zwu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 cohort-specific waiver tiers and renewal terms on gjjl.zwu.edu.cn.",
      "zh": "2027 年各专业具体新生减免比例及续评要求以学院最新招生简章为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-clec2027-ahu-cis": {
    "tuition": "full",
    "stipendCnyPerMonth": 2500,
    "stipendRangeNote": {
      "en": "Full tuition + Dorm + Insurance + ¥2,500/mo (1-Sem/1-Yr/BTCSOL) or ¥3,000/mo (MTCSOL)",
      "zh": "免学费 + 校内住宿 + 综合医保 + 一学期/一学年/本科 ¥2,500/月，硕士 ¥3,000/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CLEC regular cycles typically close ~Apr 15 / May 15 (Fall) and ~Oct 31 (Spring); 2027 exact cutoffs TBC",
      "zh": "CLEC 常规批次通常于 4 月中/5 月中（秋季）及 10 月 31 日（春季）截止（2027 精确日期待官宣）"
    },
    "degreeScope": {
      "en": "1-Semester / 1-Year Chinese Study, BTCSOL & MTCSOL (ages 16–35; in-service teachers to 45)",
      "zh": "一学期 / 一学年研修、国际中文教育本科与硕士（16–35 周岁，在职教师放宽至 45 岁）"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens meeting CLEC language benchmarks and Anhui University rules",
      "zh": "满足 CLEC 语言要求及安徽大学国际教育学院招生标准的非中国籍公民"
    },
    "officialSourceUrl": "https://sie.ahu.edu.cn/",
    "missingFieldsNote": {
      "en": "Confirm 2027 AHU CIS quota, HSKK minimums, and deadline on sie.ahu.edu.cn.",
      "zh": "2027 年安徽大学 CIS 名额、HSKK 要求及截止日期请以 sie.ahu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-29"
  },
  "schol-clec2027-bfu-belt-road-forestry": {
    "tuition": "full",
    "stipendCnyPerMonth": 3000,
    "stipendRangeNote": {
      "en": "CSC Silk Road / Belt-Road std: Full tuition + Dorm + Insurance + ¥3,000/mo Master / ¥3,500/mo PhD",
      "zh": "CSC 丝绸之路/一带一路专项标准：免学费 + 校内住宿 + 综合医保 + 硕士 ¥3,000/月 / 博士 ¥3,500/月"
    },
    "accommodation": "full",
    "insurance": true,
    "deadline2027": null,
    "cycleWindowHint": {
      "en": "CSC Silk Road & Belt-Road university tracks typically run Jan – Apr (2027 exact cutoff TBC)",
      "zh": "CSC 丝绸之路与一带一路专项高校通道通常于 1–4 月受理（2027 精确截止日待定）"
    },
    "degreeScope": {
      "en": "Master (<35) / Doctorate (<40) · Ecological Restoration, Soil Conservation & Forestry",
      "zh": "硕士（<35岁）/ 博士（<40岁） · 生态修复、水土保持与林业工程"
    },
    "nationalityScope": {
      "en": "Non-Chinese citizens from Belt & Road partner countries applying to Beijing Forestry University",
      "zh": "申报北京林业大学生态与林业方向的“一带一路”共建国家非中国籍公民"
    },
    "officialSourceUrl": "https://ic.bjfu.edu.cn/index.htm",
    "missingFieldsNote": {
      "en": "Confirm 2027 BFU Belt & Road forestry/ecology quota and closing date on ic.bjfu.edu.cn.",
      "zh": "2027 年北京林业大学“一带一路”生态林业专项名额及截止日请以 ic.bjfu.edu.cn 为准。"
    },
    "verifiedAt": "2026-12-29"
  }
}
