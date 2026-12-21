import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 6 (80 programs, universities h–n): 55 English-taught or bilingual programmes
 * from Hainan, Hangzhou, Harbin, Hebei, Hefei, Henan, HKUST (Guangzhou), Huaqiao, Hubei, Hunan, Jiangsu,
 * Jilin, Jinan, Kunming, Liaoning, Nanjing, Nantong, Ningxia, North China, Northeast and Northwest
 * institutions, plus 25 verified English-medium master’s and doctoral programmes at
 * Northwestern Polytechnical University (one or two per school).
 * Every statement is grounded in content/data/programs.json, universities.json and
 * admission-cycles.json. Fees, dates and durations appear only where the verified record states them;
 * missing items are flagged explicitly and no course list, deadline or fee is invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })

const T1: LocalizedText = { en: 'Hainan Normal University (host school not named in the verified record)', zh: '海南师范大学（已核实记录未注明具体承办学院）' }
const T2: LocalizedText = { en: 'Bachelor’s degree (specific degree title not published in the verified record)', zh: '学士学位（已核实记录未公布具体学位授予名称）' }
const T3: LocalizedText = { en: 'Chinese- and English-taught options are listed. The verified record publishes no minimum language score or exemption rule for this programme; confirm accepted tests, minimum scores and exemptions on the official page.', zh: '列出中文和英文两种授课选项。已核实记录未公布本项目的语言成绩下限或豁免规则，接受的考试、最低分数及豁免情形请以官方页面为准。' }
const T4: LocalizedText = { en: 'A reference tuition of CNY 16,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', zh: '2026-2027学年列出的参考学费为16,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。' }
const T5: LocalizedText = { en: 'The 2026-2027 autumn cycle row states that application dates have not been published, so no deadline is given here.', zh: '2026-2027学年秋季周期记录显示申请日期尚未公布，因此此处不给出截止日期。' }
const T6: LocalizedText = { en: 'The verified catalog sources do not list individual courses; confirm the module syllabus and supervisor or research options on the official programme page.', zh: '已核实的目录资料未逐门列出课程清单；具体课程模块与导师或研究方向请以学校官方专业页面为准。' }
const T7: LocalizedText = { en: 'The verified record does not itemise nationality, age, prior-degree or grade requirements for this programme; check the official admission page before applying.', zh: '已核实记录未逐项列出本项目的国籍、年龄、前置学历或成绩要求，申请前请查阅学校官方招生页面。' }
const T8: LocalizedText = { en: 'The verified record does not list a document checklist for this programme; use the official application portal and admission guide for the current list.', zh: '已核实记录未列出本项目的申请材料清单，请以学校官方申请入口和招生简章的最新清单为准。' }
const T9: LocalizedText = { en: 'English-taught. The verified record publishes no minimum language score or exemption rule for this programme; confirm accepted tests, minimum scores and exemptions on the official page.', zh: '英文授课。已核实记录未公布本项目的语言成绩下限或豁免规则，接受的考试、最低分数及豁免情形请以官方页面为准。' }
const T10: LocalizedText = { en: 'Hangzhou Dianzi University (host school not named in the verified record)', zh: '杭州电子科技大学（已核实记录未注明具体承办学院）' }
const T11: LocalizedText = { en: 'Chinese- and English-taught options are listed. Language requirements recorded: A valid IELTS, TOEFL, Duolingo or EF SET result is required; the 2026 guide does not publish one universal minimum score. Confirm accepted tests and exemptions with the university.', zh: '列出中文和英文两种授课选项。记录的语言要求：须提供有效的雅思、托福、多邻国或EF SET成绩；2026年简章未公布统一的最低分数。接受的考试及豁免情形请向学校确认。' }
const T12: LocalizedText = { en: 'Tuition is listed at CNY 18,000 per academic year (confirmed in the 2026-2027 cycle record).', zh: '2026-2027学年记录列出的学费为18,000元（每学年，已确认）。' }
const T13: LocalizedText = { en: 'The 2026-2027 autumn cycle row lists closing 15 June 2026 (status: published); check the official page in case the round has since closed or been replaced.', zh: '2026-2027学年秋季周期记录列出截止日期2026年6月15日（状态：已公布）；该轮次可能已截止或更新，请以官方页面为准。' }
const T14: LocalizedText = { en: 'The cycle note adds that applications may close early when seats are full, and that the CNY 600 charge in the guide is a registration fee, not an application fee.', zh: '周期备注补充：名额满时可能提前截止；简章中的600元为注册费而非申请费。' }
const T15: LocalizedText = { en: 'Evidence of language proficiency in line with the recorded requirement above.', zh: '提交符合上述记录要求的语言水平证明。' }
const T16: LocalizedText = { en: 'Preparatory (foundation) certificate programme (specific degree title not published in the verified record)', zh: '预科（基础）项目（已核实记录未公布具体学位授予名称）' }
const T17: LocalizedText = { en: 'Hebei University of Technology (host school not named in the verified record)', zh: '河北工业大学（已核实记录未注明具体承办学院）' }
const T18: LocalizedText = { en: 'Doctoral degree (specific degree title not published in the verified record)', zh: '博士学位（已核实记录未公布具体学位授予名称）' }
const T19: LocalizedText = { en: 'A reference tuition of CNY 30,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', zh: '2026-2027学年列出的参考学费为30,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。' }
const T20: LocalizedText = { en: 'A reference tuition of CNY 22,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', zh: '2026-2027学年列出的参考学费为22,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。' }
const T21: LocalizedText = { en: 'Master’s degree (specific degree title not published in the verified record)', zh: '硕士学位（已核实记录未公布具体学位授予名称）' }
const T22: LocalizedText = { en: 'The verified record states no tuition figure or application fee for this programme; ask the university for the current fee schedule.', zh: '已核实记录未列出本项目的学费数额或申请费，请向学校索取当前收费标准。' }
const T23: LocalizedText = { en: 'The 2026-2027 autumn cycle row lists closing 16 January 2026 (status: published); check the official page in case the round has since closed or been replaced.', zh: '2026-2027学年秋季周期记录列出截止日期2026年1月16日（状态：已公布）；该轮次可能已截止或更新，请以官方页面为准。' }
const T24: LocalizedText = { en: 'The Hong Kong University of Science and Technology (Guangzhou) (host school not named in the verified record)', zh: '香港科技大学（广州）（已核实记录未注明具体承办学院）' }
const T25: LocalizedText = { en: 'A reference tuition of CNY 28,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', zh: '2026-2027学年列出的参考学费为28,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。' }
const T26: LocalizedText = { en: 'A reference tuition of CNY 18,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', zh: '2026-2027学年列出的参考学费为18,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。' }
const T27: LocalizedText = { en: 'The 2026-2027 unspecified-intake cycle row states that application dates have not been published, so no deadline is given here.', zh: '2026-2027学年入学季未明确周期记录显示申请日期尚未公布，因此此处不给出截止日期。' }
const T28: LocalizedText = { en: 'A reference tuition of CNY 20,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', zh: '2026-2027学年列出的参考学费为20,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。' }
const T29: LocalizedText = { en: 'The 2026-2027 unspecified-intake row keeps closing 1 March 2026 as a previous-cycle reference only; no later deadline is inferred, so confirm the current round with the university.', zh: '2026-2027学年入学季未明确记录仅将截止日期2026年3月1日作为往届周期参考，不据此推断后续截止日期，请向学校确认当前招生轮次。' }
const T30: LocalizedText = { en: 'The cycle note was reviewed on 26 August 2026 and describes a historical cycle only: its listed deadline had already passed and no later deadline is inferred.', zh: '周期备注于2026年8月26日复核，仅为往届周期说明：其列出的截止日期已过，且不据此推断后续截止日期。' }
const T31: LocalizedText = { en: 'Funding note in the record: full tuition is covered under the 2026 CSC route. This is a historical-cycle note, not a promise for the next intake.', zh: '记录中的资助说明：2026年国家公派（CSC）路线可覆盖全额学费。这是往届周期的说明，并非对下一轮招生的承诺。' }
const T32: LocalizedText = { en: 'Jiangsu University of Science and Technology (host school not named in the verified record)', zh: '江苏科技大学（已核实记录未注明具体承办学院）' }
const T33: LocalizedText = { en: 'English-taught. Language requirements recorded: IELTS: 5.5 overall, with each component at least 5.0; TOEFL: 80 (iBT); SAT total score 1030 accepted by the 2026 guide. Confirm accepted tests and exemptions with the university.', zh: '英文授课。记录的语言要求：IELTS：总分5.5，各单项不低于5.0；TOEFL：80分（iBT）；2026年简章接受SAT总分1030。接受的考试及豁免情形请向学校确认。' }
const T34: LocalizedText = { en: 'The 2026-2027 autumn row keeps closing 31 May 2026 as a previous-cycle reference only; no later deadline is inferred, so confirm the current round with the university.', zh: '2026-2027学年秋季记录仅将截止日期2026年5月31日作为往届周期参考，不据此推断后续截止日期，请向学校确认当前招生轮次。' }
const T35: LocalizedText = { en: 'The cycle note says the official guide lists two 2026 application-review windows, 15 January–28 February and 1 April–31 May; the final deadline, tuition and CNY 500 fee are historical only and no 2027 cycle is inferred.', zh: '周期备注称官方简章列出2026年两段申请审核期：1月15日至2月28日、4月1日至5月31日；最终截止日、学费和500元报名费仅作历史记录，不推断2027周期。' }
const T36: LocalizedText = { en: 'A reference tuition of CNY 25,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', zh: '2026-2027学年列出的参考学费为25,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。' }
const T37: LocalizedText = { en: 'Nanjing Forestry University (host school not named in the verified record)', zh: '南京林业大学（已核实记录未注明具体承办学院）' }
const T38: LocalizedText = { en: 'Nanjing University of Posts and Telecommunications (host school not named in the verified record)', zh: '南京邮电大学（已核实记录未注明具体承办学院）' }
const T39: LocalizedText = { en: 'A reference tuition of CNY 26,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', zh: '2026-2027学年列出的参考学费为26,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。' }
const T40: LocalizedText = { en: 'Ningxia Medical University (host school not named in the verified record)', zh: '宁夏医科大学（已核实记录未注明具体承办学院）' }
const T41: LocalizedText = { en: 'North China Electric Power University (host school not named in the verified record)', zh: '华北电力大学（已核实记录未注明具体承办学院）' }
const T42: LocalizedText = { en: 'Northeast Agricultural University (host school not named in the verified record)', zh: '东北农业大学（已核实记录未注明具体承办学院）' }
const T43: LocalizedText = { en: 'The 2026-2027 autumn cycle row lists opening 1 November 2025 and closing 15 March 2026 (status: published); check the official page in case the round has since closed or been replaced.', zh: '2026-2027学年秋季周期记录列出开放日期2025年11月1日、截止日期2026年3月15日（状态：已公布）；该轮次可能已截止或更新，请以官方页面为准。' }
const T44: LocalizedText = { en: 'Northeast Normal University (host school not named in the verified record)', zh: '东北师范大学（已核实记录未注明具体承办学院）' }
const T45: LocalizedText = { en: 'English-taught. Requires IELTS Academic overall 6.5 or above (no less than 5.5 in each band), TOEFL 85 or above (MyBest Scores, iBT Home Edition, Essentials and DI code C317 accepted), Duolingo English Test 120 or above, or PTE Academic 58 or above. Native English speakers applying for English-medium majors are exempt from submitting an English certificate (official country list published by NPU).', zh: '英文授课。须提供雅思学术类总分6.5及以上（单项不低于5.5）、托福85分及以上（接受MyBest拼分、家庭版iBT及Essentials，机构代码C317）、多邻国120分及以上或PTE学术类58分及以上。母语为英语且申请英文授课专业的申请者可免交英语水平证明（以西工大公布的英语国家名单为准）。' }
const T46: LocalizedText = { en: 'Tuition is listed at CNY 33,000 per academic year (confirmed in the 2027-2028 cycle record). The cycle row records an application fee of CNY 600.', zh: '2027-2028学年记录列出的学费为33,000元（每学年，已确认）。周期记录列出的申请费为600元。' }
const T47: LocalizedText = { en: 'The 2027-2028 autumn cycle row lists opening 1 November 2026 and closing 30 April 2027 (status: published); check the official page in case the round has since closed or been replaced.', zh: '2027-2028学年秋季周期记录列出开放日期2026年11月1日、截止日期2027年4月30日（状态：已公布）；该轮次可能已截止或更新，请以官方页面为准。' }
const T48: LocalizedText = { en: '2027-2028 autumn intake runs in four review batches (GMT+8 17:00 cutoffs): Batch 1 (1 Nov–31 Dec 2026), Batch 2 (1 Jan–28 Feb 2027), Batch 3 (1 Mar–31 Mar 2027), and Batch 4 (1 Apr–30 Apr 2027). CSC Type B scholarship deadline is 28 February 2027 (17:00 GMT+8).', zh: '2027-2028学年秋季入学分四批评审（均以北京时间17:00为节点）：第一批2026年11月1日–12月31日，第二批2027年1月1日–2月28日，第三批2027年3月1日–3月31日，第四批2027年4月1日–4月30日。CSC B类奖学金截止时间为2027年2月28日17:00。' }
const T49: LocalizedText = { en: 'This major carries the CSC-Chinese University Program marker in NPU’s 2027 catalogue; self-funded, NPU President Scholarship and Xi’an Belt and Road Scholarship routes are also open.', zh: '本项目在西工大2027年目录中带有“CSC中国政府奖学金高水平研究生项目”标识；同时开放自费、西北工业大学校长奖学金及西安“一带一路”国际学生奖学金申请。' }
const T50: LocalizedText = { en: 'Pre-admitted candidates must pay a CNY 3,000 registration deposit (refunded in a lump sum around December after completing registration, subject to active student status). Official fee notes also list health insurance (CNY 800–1,800/year) and campus double-room accommodation (CNY 7,200/year).', zh: '预录取学生须缴纳3000元注册押金（完成报到并保持在籍状态后预计于当年12月一次性退还）。官方费用说明同时列出医疗保险（800–1800元/年）和双人间校内住宿费（7200元/年）。' }
const T51: LocalizedText = { en: 'Non-Chinese citizen in good physical and mental health (no infectious diseases or conditions interfering with study) holding a valid passport. Former Chinese citizens who immigrated abroad must have held foreign citizenship for at least 4 years with 2 years of actual overseas residence in the past 4 years; applicants with Chinese-citizen parent(s) must provide birth-nationality or nationality-cancellation proof.', zh: '持有效护照、身心健康的非中国籍公民（无传染性疾病及妨碍正常学习的身心疾病）。原中国公民移民海外者须持有外国护照或国籍证明满4年且近4年有2年以上实际境外居住记录；父母一方或双方为中国公民者须提供出生即获外籍或注销中国国籍证明。' }
const T52: LocalizedText = { en: 'Applicants must be under 30 years old and hold a bachelor’s degree by 1 September 2027.', zh: '须在2027年9月1日前取得学士学位，且年龄不超过30周岁。' }
const T53: LocalizedText = { en: 'Previous academic average score requirement: 75% and above (80% and above for CSC scholarship applicants); GRE/GMAT scores may be submitted as supplementary academic evidence.', zh: '前置学业平均成绩须达75%及以上（CSC奖学金申请者须达80%及以上）；可自愿提交GRE或GMAT成绩作为学术能力补充证明。' }
const T54: LocalizedText = { en: 'A supervisor acceptance letter is mandatory for master’s applications to this school at NPU.', zh: '申请西工大该学院硕士项目必须提交导师接收函。' }
const T55: LocalizedText = { en: 'Admission is competitive and based on academic merit; applicants must complete the online application and psychological evaluation in the official NPU portal.', zh: '择优录取；申请者须在西北工业大学官方申请系统内完成在线申请及心理测试评估。' }
const T56: LocalizedText = { en: 'Copy of ordinary passport bio page valid at least until 31 December 2027 (plus current Chinese visa/residence permit if residing in mainland China; national ID is accepted temporarily at application while awaiting passport issuance).', zh: '有效期至少至2027年12月31日的普通护照信息页扫描件（目前在中国大陆居住者须附有效签证或居留许可页；申请时暂无护照者可暂用身份证件代替并尽快补交）。' }
const T57: LocalizedText = { en: 'Bachelor’s degree diploma and complete undergraduate transcripts for every semester/academic year (degrees earned in China require both graduation and degree certificates; graduating students may submit an expected-graduation certificate and supply originals at registration).', zh: '本科学历学位证书及本科全部学期成绩单（境内高校毕业须同时提供毕业证和学位证；应届生可先交预毕业证明，报到时查验原件/公证件）。' }
const T58: LocalizedText = { en: 'Two recommendation letters from professors or associate professors; official study plan following the NPU template; language certificate (unless exempt as an eligible native English speaker); valid 6-month non-criminal record; bank statement with closing balance of at least USD 5,000; and Foreigner Physical Examination Form valid for 6 months (with photo, cross-seal, physician signature and hospital seal).', zh: '两封教授或副教授推荐信；按西工大模板撰写的学习计划；语言水平证明（符合英语母语豁免条件者除外）；6个月内有效的无犯罪记录证明；期末余额不少于5000美元的银行存款证明；6个月内有效的外国人体格检查表（须贴照片并加盖骑缝章、医师签字及医院公章）。' }
const T59: LocalizedText = { en: 'All documents must be in English or Chinese (or accompanied by notarized English/Chinese translations); original hard copies are re-examined on-site at late-August 2027 registration.', zh: '所有申请材料须为英文或中文（其他语种须附公证的英文或中文翻译件）；2027年8月底现场报到时将核验全部原件。' }
const T60: LocalizedText = { en: 'Tuition is listed at CNY 42,000 per academic year (confirmed in the 2027-2028 cycle record). The cycle row records an application fee of CNY 600.', zh: '2027-2028学年记录列出的学费为42,000元（每学年，已确认）。周期记录列出的申请费为600元。' }
const T61: LocalizedText = { en: 'Applicants must be under 35 years old and hold a master’s degree by 1 September 2027.', zh: '须在2027年9月1日前取得硕士学位，且年龄不超过35周岁。' }
const T62: LocalizedText = { en: 'A supervisor acceptance letter is mandatory for doctoral applications at NPU.', zh: '申请西工大博士项目必须提交导师接收函。' }
const T63: LocalizedText = { en: 'Both undergraduate and master’s degree diplomas and complete transcripts for every semester/academic year (degrees earned in China require both graduation and degree certificates; graduating students may submit an expected-graduation certificate and supply originals at registration).', zh: '本科及硕士阶段的学历学位证书及全部学期成绩单（境内高校毕业须同时提供毕业证和学位证；应届生可先交预毕业证明，报到时查验原件/公证件）。' }
const T64: LocalizedText = { en: 'Scientific research achievements (research publications, patents and/or scientific research awards) are mandatory for doctoral applicants.', zh: '博士申请者须提交科研成果证明（已发表学术论文、专利及/或科研获奖证书为必需材料）。' }
const T65: LocalizedText = { en: 'In NPU’s 2027 catalogue, self-funded, NPU President Scholarship and Xi’an Belt and Road International Student Scholarship applicants may apply to all listed majors; CSC-Chinese University Program support is not marked on this specific major row.', zh: '西工大2027年目录注明自费、西北工业大学校长奖学金及西安“一带一路”国际学生奖学金可申请全部目录专业；本专业目录行未标注CSC中国政府奖学金高水平研究生项目标识。' }
const T66: LocalizedText = { en: 'A supervisor acceptance letter is not mandatory for master’s applications to this school, though submitting one serves as a bonus.', zh: '申请该学院硕士项目不强制要求导师接收函，如能提供可作为加分项。' }
const T67: LocalizedText = { en: 'Optional supervisor acceptance letter using the NPU template (bonus point for this school) plus officially recognized awards or research achievements if available.', zh: '按西工大模板出具的导师接收函（本学院为可选加分材料）及科研成果或获奖证明（如有）。' }

export const PROGRAM_DETAIL_SHARD_6: Record<string, ProgramDetails> = {
  'gap-mew-scws-hainnu-international-journalism-bachelor-bachelor': {
    faculty: T1,
    overview: t('International Journalism and Communication is a bachelor’s programme at Hainan Normal University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48 months (4 years).', '国际新闻与传播是海南师范大学开设的本科项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T4,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mew-scws-hainnu-mechanical-automation-bachelor-bachelor': {
    faculty: T1,
    overview: t('Mechanical Engineering and Automation Technology is a bachelor’s programme at Hainan Normal University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '机械工程及自动化技术是海南师范大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T4,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-hdu-business-management-bachelor-2026-bachelor': {
    faculty: T10,
    overview: t('Business Management is a bachelor’s programme at Hangzhou Dianzi University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48 months (4 years).', '工商管理是杭州电子科技大学开设的本科项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T11,
    curriculumHighlights: [
      T12,
      T13,
      T14,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
      T15,
    ],
  },
  'gap-prog-hdu-digital-economy-bachelor-2026-bachelor': {
    faculty: T10,
    overview: t('Digital Economy (Digital Trade) is a bachelor’s programme at Hangzhou Dianzi University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48 months (4 years).', '数字经济（数字贸易方向）是杭州电子科技大学开设的本科项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T11,
    curriculumHighlights: [
      T12,
      T13,
      T14,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
      T15,
    ],
  },
  'harbin-institute-of-technology-pre-university-english-18-week-foundation': {
    faculty: t('Harbin Institute of Technology (host school not named in the verified record)', '哈尔滨工业大学（已核实记录未注明具体承办学院）'),
    overview: t('English-Taught Pre-University Program — 18 Weeks is a foundation / preparatory programme at Harbin Institute of Technology. The verified record lists English as the teaching language. The programme record lists a standard duration of 4–5 months (4 months to 5 months, depending on route or progress).', '英文授课预科项目（18周）是哈尔滨工业大学开设的预科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为4–5个月（4个月至5个月，视学习路径或进度而定）。'),
    qualification: T16,
    studyMode: 'full-time',
    languagePolicy: t('English-taught. Language requirements recorded: A relevant certificate proving English proficiency is required; the official guide does not publish a numeric minimum; Non-Chinese citizen in good physical and mental health, holding a high-school diploma or equivalent and normally age 18–28; applicants under 18 must provide the required guardian documentation. Confirm accepted tests and exemptions with the university.', '英文授课。记录的语言要求：须提供相关英语水平证明；官方简章未公布具体数值要求；非中国籍公民，身心健康，持高中毕业证书或同等学历，一般年龄为18–28周岁；未满18周岁者须提供规定的监护人文件。接受的考试及豁免情形请向学校确认。'),
    curriculumHighlights: [
      t('Tuition is listed at CNY 18,000 for the whole programme (confirmed in the 2025-2026 cycle record). The cycle row records an application fee of CNY 400.', '2025-2026学年记录列出的学费为18,000元（整个项目合计，已确认）。周期记录列出的申请费为400元。'),
      t('The 2025-2026 spring row keeps closing 31 January 2026 as a previous-cycle reference only; no later deadline is inferred, so confirm the current round with the university.', '2025-2026学年春季记录仅将截止日期2026年1月31日作为往届周期参考，不据此推断后续截止日期，请向学校确认当前招生轮次。'),
      t('English-taught 18-week spring route requiring a relevant English-proficiency certificate; the cycle note records CNY 18,000 tuition and a CNY 400 application fee, and the 31 January 2026 deadline is closed.', '英文授课18周春季路线，须提供相关英语能力证明；周期备注记录学费18000元、申请费400元，2026年1月31日截止，目前已关闭。'),
      T6,
    ],
    eligibility: [
      t('Non-Chinese citizen in good physical and mental health, holding a high-school diploma or equivalent and normally age 18–28; applicants under 18 must provide the required guardian documentation.', '非中国籍公民，身心健康，持高中毕业证书或同等学历，一般年龄为18–28周岁；未满18周岁者须提供规定的监护人文件。'),
      t('Other nationality, age, prior-degree or grade conditions are not itemised in the verified record; check the official admission page.', '其他国籍、年龄、前置学历或成绩条件未在已核实记录中逐项列出，请查阅学校官方招生页面。'),
    ],
    applicationMaterials: [
      T8,
      T15,
    ],
  },
  'gap-prog-mew-nss-hebut-electrical-engineering-doctorate-doctorate': {
    faculty: T17,
    overview: t('Electrical Engineering is a doctoral programme at Hebei University of Technology. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '电气工程是河北工业大学开设的博士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T18,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T19,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-nss-hebut-electronic-science-technology-bachelor-bachelor': {
    faculty: T17,
    overview: t('Electronic Science and Technology is a bachelor’s programme at Hebei University of Technology. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '电子科学与技术是河北工业大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T4,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-ecs-hfut-civil-engineering-bachelor-bachelor': {
    faculty: t('Hefei University of Technology (host school not named in the verified record)', '合肥工业大学（已核实记录未注明具体承办学院）'),
    overview: t('Civil Engineering is a bachelor’s programme at Hefei University of Technology. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '土木工程是合肥工业大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T20,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mew-csw-henu-finance-master-master': {
    faculty: t('Henan University (host school not named in the verified record)', '河南大学（已核实记录未注明具体承办学院）'),
    overview: t('Finance is a master’s programme at Henan University. The verified record lists English as the teaching language. The programme record lists a standard duration of 36 months (3 years).', '金融学是河南大学开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为36个月（3年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T22,
      T23,
      t('The official English-taught catalogue lists this three-year Finance master’s; the 2026/27 High-Level Postgraduate guide confirms current international recruitment and the 16 January deadline recorded in the cycle row.', '官方英文授课目录列出这一三年制金融学硕士；2026/27高水平研究生指南确认当期国际招生及周期记录中的1月16日截止日期。'),
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mew-csw-henu-traditional-chinese-sports-doctorate-doctorate': {
    faculty: t('Henan University (host school not named in the verified record)', '河南大学（已核实记录未注明具体承办学院）'),
    overview: t('Traditional Chinese Sports is a doctoral programme at Henan University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '民族传统体育学是河南大学开设的博士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T18,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T22,
      T23,
      t('The official international catalogue lists Traditional Chinese Sports as a four-year English-taught doctorate; the 2026/27 scholarship guide confirms current doctoral recruitment.', '官方国际项目目录列出四年制英文授课民族传统体育学博士；2026/27奖学金指南确认当期博士招生。'),
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'vm-hkust-gz-mfa-computational-arts-master': {
    faculty: T24,
    overview: t('Master of Fine Arts in Computational Arts is a master’s programme at The Hong Kong University of Science and Technology (Guangzhou). The verified record lists English as the teaching language. The programme record lists a standard duration of 24 months (2 years).', '计算艺术艺术硕士是香港科技大学（广州）开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为24个月（2年）。'),
    qualification: t('Master of Fine Arts in Computational Arts', '计算艺术艺术硕士'),
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      t('Tuition is listed at CNY 360,000 for the whole programme (confirmed in the 2027-2028 cycle record).', '2027-2028学年记录列出的学费为360,000元（整个项目合计，已确认）。'),
      t('The 2027-2028 autumn cycle row lists opening 1 August 2026 and closing 15 June 2027 (status: published); check the official page in case the round has since closed or been replaced.', '2027-2028学年秋季周期记录列出开放日期2026年8月1日、截止日期2027年6月15日（状态：已公布）；该轮次可能已截止或更新，请以官方页面为准。'),
      t('The cycle note states that only explicitly reviewed dates and CNY fees are structured; unknown fees and application charges stay empty rather than estimated.', '周期备注说明仅结构化经明确复核的日期及人民币学费；未知学费及申请费保持为空，不做估算。'),
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'vm-hkust-gz-mphil-computational-media-arts-master': {
    faculty: T24,
    overview: t('Master of Philosophy in Computational Media and Arts is a master’s programme at The Hong Kong University of Science and Technology (Guangzhou). The verified record lists English as the teaching language. The verified programme record does not state a standard duration; confirm the length of study on the official programme page.', '计算媒体与艺术哲学硕士是香港科技大学（广州）开设的硕士项目。已核实记录列出的授课语言为英语。已核实的项目记录未载明标准学制，学习年限请以学校官方专业页面为准。'),
    qualification: t('Master of Philosophy in Computational Media and Arts', '计算媒体与艺术哲学硕士'),
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T22,
      t('The 2027-2028 autumn cycle row states that application dates have not been published, so no deadline is given here.', '2027-2028学年秋季周期记录显示申请日期尚未公布，因此此处不给出截止日期。'),
      t('The cycle note states that only explicitly reviewed dates and CNY fees are structured; this row lists no tuition, duration or application dates, and none are estimated here.', '周期备注说明仅结构化经明确复核的日期及人民币学费；本项目未列出学费、学制或申请日期，此处亦不做估算。'),
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave5-hqu-business-administration-english-bachelor-bachelor': {
    faculty: t('Huaqiao University (host school not named in the verified record)', '华侨大学（已核实记录未注明具体承办学院）'),
    overview: t('Business Administration Category (English-taught Bachelor) is a bachelor’s programme at Huaqiao University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '工商管理类（全英文授课本科）是华侨大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T25,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave5-hqu-economics-english-bachelor-bachelor': {
    faculty: t('Huaqiao University (host school not named in the verified record)', '华侨大学（已核实记录未注明具体承办学院）'),
    overview: t('Economics Category (English-taught Bachelor) is a bachelor’s programme at Huaqiao University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '经济学类（全英文授课本科）是华侨大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T25,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave5-hqu-international-business-english-bachelor-bachelor': {
    faculty: t('Huaqiao University (host school not named in the verified record)', '华侨大学（已核实记录未注明具体承办学院）'),
    overview: t('International Business (English-taught Bachelor) is a bachelor’s programme at Huaqiao University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '国际商务（全英文授课本科）是华侨大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T25,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave8-hubu-international-economics-trade-bachelor-bachelor': {
    faculty: t('Hubei University (host school not named in the verified record)', '湖北大学（已核实记录未注明具体承办学院）'),
    overview: t('International Economics and Trade is a bachelor’s programme at Hubei University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48 months (4 years).', '国际经济与贸易是湖北大学开设的本科项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T26,
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave8-hubu-management-philosophy-master-master': {
    faculty: t('Hubei University (host school not named in the verified record)', '湖北大学（已核实记录未注明具体承办学院）'),
    overview: t('Management Philosophy (Master\'s Program) is a master’s programme at Hubei University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 36 months (3 years).', '管理哲学硕士项目是湖北大学开设的硕士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为36个月（3年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T28,
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave8-hubu-nanomaterials-devices-master-master': {
    faculty: t('Hubei University (host school not named in the verified record)', '湖北大学（已核实记录未注明具体承办学院）'),
    overview: t('Nanomaterials and Devices (Master\'s Program) is a master’s programme at Hubei University. The verified record lists English as the teaching language. The programme record lists a standard duration of 36 months (3 years).', '纳米材料与器件硕士项目是湖北大学开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为36个月（3年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T20,
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'hunan-university-applied-economics-master': {
    faculty: t('Hunan University (host school not named in the verified record)', '湖南大学（已核实记录未注明具体承办学院）'),
    overview: t('Applied Economics is a master’s programme at Hunan University. The verified record lists English as the teaching language. The verified programme record does not state a standard duration; confirm the length of study on the official programme page.', '应用经济学是湖南大学开设的硕士项目。已核实记录列出的授课语言为英语。已核实的项目记录未载明标准学制，学习年限请以学校官方专业页面为准。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T22,
      T29,
      T30,
      T6,
    ],
    eligibility: [
      t('The cycle note records the route requirements as: a bachelor’s degree, age under 35, and HSK Level 4 (Chinese-taught) or IELTS 6.0 / TOEFL 80 (English-taught) depending on teaching language.', '周期备注记录的路线要求为：须具备学士学位、年龄在35岁以下，并按授课语言提供HSK 4级（中文授课）或雅思6.0/托福80（英文授课）。'),
      T31,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'hunan-university-business-administration-master': {
    faculty: t('Hunan University (host school not named in the verified record)', '湖南大学（已核实记录未注明具体承办学院）'),
    overview: t('Business Administration is a master’s programme at Hunan University. The verified record lists English as the teaching language. The verified programme record does not state a standard duration; confirm the length of study on the official programme page.', '工商管理是湖南大学开设的硕士项目。已核实记录列出的授课语言为英语。已核实的项目记录未载明标准学制，学习年限请以学校官方专业页面为准。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T22,
      T29,
      T30,
      T6,
    ],
    eligibility: [
      t('The cycle note records the route requirements as: a bachelor’s degree, age under 35, HSK Level 4 for the Chinese-taught route or IELTS 6.0 / TOEFL 80 for the English-taught route.', '周期备注记录的路线要求为：须具备学士学位、年龄在35岁以下；中文授课路线须HSK 4级，英文授课路线须雅思6.0或托福80。'),
      T31,
    ],
    applicationMaterials: [
      t('Per the cycle note, the route asks for a study plan and two recommendation letters; the verified record gives no further itemised checklist.', '周期备注显示该路线需提交学习计划和两封推荐信；已核实记录未给出更详细的材料清单。'),
    ],
  },
  'gap-wave8-2-hutb-international-business-master-master': {
    faculty: t('Hunan University of Technology and Business (host school not named in the verified record)', '湖南工商大学（已核实记录未注明具体承办学院）'),
    overview: t('International Business (English-taught Master\'s Program) is a master’s programme at Hunan University of Technology and Business. The verified record lists English as the teaching language. The programme record lists a standard duration of 36 months (3 years).', '国际商务（英文授课硕士）是湖南工商大学开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为36个月（3年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: t('English-taught. Language requirements recorded: IELTS: 5.5; TOEFL: 50; Equivalent English certificate or proof of English-medium high-school study. Confirm accepted tests and exemptions with the university.', '英文授课。记录的语言要求：IELTS：5.5；TOEFL：50；同等英语证书，或英语授课高中学习证明。接受的考试及豁免情形请向学校确认。'),
    curriculumHighlights: [
      t('Tuition is listed at CNY 24,000 per academic year (confirmed in the 2026-2027 cycle record).', '2026-2027学年记录列出的学费为24,000元（每学年，已确认）。'),
      t('The 2026-2027 autumn cycle row lists closing 30 June 2026 (status: published); check the official page in case the round has since closed or been replaced.', '2026-2027学年秋季周期记录列出截止日期2026年6月30日（状态：已公布）；该轮次可能已截止或更新，请以官方页面为准。'),
      t('The cycle note stresses that the official CNY 500 charge is a registration fee, not an application fee, so no application fee is stated here.', '周期备注强调官网500元费用为注册费而非申请费，因此此处不列申请费。'),
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
      T15,
    ],
  },
  'jiangsu-university-business-administration-master': {
    faculty: t('Jiangsu University (host school not named in the verified record)', '江苏大学（已核实记录未注明具体承办学院）'),
    overview: t('Business Administration is a master’s programme at Jiangsu University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 36 months (3 years).', '工商管理是江苏大学开设的硕士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为36个月（3年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: t('English-taught track: meet ONE condition — IELTS above 6.0, TOEFL above 80, or Duolingo English Test above 100 (the official wording is “above”, not “at least”). No English waiver or score-validity period was found in the reviewed sources; confirm any exemption with the university. The Chinese Level 3 attached to the foreign-language track is a graduation requirement, not an entry HSK 3 certificate.', '英语授课路线：须满足以下任一条件——雅思高于6.0、托福高于80或多邻国英语测试高于100（官方措辞为“高于”而非“不低于”）。所审阅资料未发现英语豁免条款或成绩有效期，如需豁免请向学校确认。外语授课路线配套的汉语三级是毕业要求，而非入学HSK三级证书。'),
    curriculumHighlights: [
      t('Tuition is listed at CNY 22,000 per academic year (confirmed in the 2027 cycle record). The cycle row records an application fee of CNY 200.', '2027学年记录列出的学费为22,000元（每学年，已确认）。周期记录列出的申请费为200元。'),
      t('The 2027 spring cycle row lists opening 1 November 2026 and closing 25 December 2026 (status: published); check the official page in case the round has since closed or been replaced.', '2027学年春季周期记录列出开放日期2026年11月1日、截止日期2026年12月25日（状态：已公布）；该轮次可能已截止或更新，请以官方页面为准。'),
      t('The cycle note describes this as ordinary 2027 spring master admission with registration on 3–5 March 2027, application fee CNY 200 and a separate first-year registration fee of CNY 400; a conditional presidential scholarship is not deducted from the listed tuition.', '周期备注将其描述为2027年春季普通硕士招生：注册时间为2027年3月3–5日，申请费200元，另有首年注册费400元；有条件的校长奖学金不从所列学费中扣除。'),
      t('The five selected academic master programmes at this university are distinct from the separately listed two-year MBA.', '该校所选的五个学术型硕士项目与另行列出的两年制MBA为不同项目。'),
      T6,
    ],
    eligibility: [
      t('Hold a bachelor’s degree (the central master rule says bachelor’s or equivalent; equivalence cases need university review) with an academic score above 70%, or B, or an equivalent; no GPA conversion is supplied.', '须具有学士学位（学校总则为学士学位或同等学历，同等学历情形须学校个案审核），学业成绩高于70%、B或同等水平；未提供GPA换算。'),
      t('Be a non-Chinese citizen in good physical and mental health with a strong academic background, comply with Chinese laws and university rules, and respect local customs.', '须为非中国籍公民，身心健康，学业背景良好，遵守中国法律和学校规定，尊重当地风俗。'),
      t('Central age wording is that applicants should principally not exceed 30, with discretion preserved; no fixed date-of-birth cutoff is published.', '学校总则的年龄表述为一般不超过30岁并保留裁量权；未公布固定的出生日期截止线。'),
      t('Admission is sequential: the academic school first reviews the materials, then the student must obtain supervisor acceptance before advancing; this is not a supervisor letter required at initial submission.', '录取流程为递进式：先由学院审核材料，再须取得导师接收后方可进入下一阶段；这不是首次提交申请时必须附上的导师信。'),
    ],
    applicationMaterials: [
      t('Passport cover and main page scans, plus prior Chinese visa or residence records where applicable. Passport-validity wording differs between central rules (at least six months remaining at enrollment) and programme materials (valid beyond 30 September 2026); confirm with the university.', '护照封面和个人信息页扫描件，如有来华经历须附此前的中国签证或居留记录。护照有效期表述在学校总则（入学时至少剩余六个月）与项目材料（2026年9月30日后有效）之间不一致，请向学校确认。'),
      t('Original or notarized degree certificates and complete transcripts from undergraduate level onward; a chronological CV from undergraduate level including all previous study in China; and a research proposal of at least 800 words.', '学位证书原件或公证件及自本科起的完整成绩单；自本科起按时间顺序的简历（含所有在华学习经历）；不少于800词的研究计划书。'),
      t('IELTS, TOEFL or Duolingo score copy; two Chinese or English recommendation letters signed by associate professors or professors in a relevant field; a Foreigner Physical Examination Form with results valid for six months; and a valid non-criminal-record certificate.', '雅思、托福或多邻国成绩单复印件；两封由相关领域副教授或教授签署的中文或英文推荐信；结果在六个月有效期内的外国人体格检查表；有效的无犯罪记录证明。'),
      t('Financial statement based on family deposits, property or parent/guardian income (USD 5,000 or equivalent is a recommended value, not a mandatory minimum), and a list and abstracts of published academic papers where applicable.', '以家庭存款、财产或父母/监护人收入为依据的经济证明（5000美元或等值金额为建议值，而非强制最低额），以及已发表学术论文的清单与摘要（如有）。'),
    ],
  },
  'gap-mve-jzh-just-energy-power-master-master': {
    faculty: T32,
    overview: t('Energy and Power is a master’s programme at Jiangsu University of Science and Technology. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 24 months (2 years).', '能源动力是江苏科技大学开设的硕士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为24个月（2年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T28,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-jzh-just-naval-architecture-master-master': {
    faculty: T32,
    overview: t('Naval Architecture and Ocean Engineering is a master’s programme at Jiangsu University of Science and Technology. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 36 months (3 years).', '船舶与海洋工程是江苏科技大学开设的硕士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为36个月（3年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T28,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave8-jlu-pharmacy-bachelor-bachelor': {
    faculty: t('Jilin University (host school not named in the verified record)', '吉林大学（已核实记录未注明具体承办学院）'),
    overview: t('Pharmacy (Bachelor\'s Program) is a bachelor’s programme at Jilin University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '药学本科项目是吉林大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T25,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'jinan-university-accounting-bachelor': {
    faculty: t('Jinan University (host school not named in the verified record)', '暨南大学（已核实记录未注明具体承办学院）'),
    overview: t('Accounting is a bachelor’s programme at Jinan University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '会计学是暨南大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T33,
    curriculumHighlights: [
      t('A reference tuition of CNY 32,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university. The cycle row records an application fee of CNY 500.', '2026-2027学年列出的参考学费为32,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。周期记录列出的申请费为500元。'),
      T34,
      T35,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
      T15,
    ],
  },
  'jinan-university-finance-bachelor': {
    faculty: t('Jinan University (host school not named in the verified record)', '暨南大学（已核实记录未注明具体承办学院）'),
    overview: t('Finance is a bachelor’s programme at Jinan University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '金融学是暨南大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T33,
    curriculumHighlights: [
      t('A reference tuition of CNY 28,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university. The cycle row records an application fee of CNY 500.', '2026-2027学年列出的参考学费为28,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。周期记录列出的申请费为500元。'),
      T34,
      T35,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
      T15,
    ],
  },
  'gap-local-kmmu-mbbs-preparatory-foundation': {
    faculty: t('Kunming Medical University (host school not named in the verified record)', '昆明医科大学（已核实记录未注明具体承办学院）'),
    overview: t('Clinical Medicine (MBBS) Preparatory Program is a foundation / preparatory programme at Kunming Medical University. The verified record lists English as the teaching language. The verified programme record does not state a standard duration; confirm the length of study on the official programme page.', '临床医学（MBBS）预科项目是昆明医科大学开设的预科项目。已核实记录列出的授课语言为英语。已核实的项目记录未载明标准学制，学习年限请以学校官方专业页面为准。'),
    qualification: T16,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T22,
      t('The 2026-2027 unspecified-intake cycle row lists closing 31 July 2026 (status: published); check the official page in case the round has since closed or been replaced.', '2026-2027学年入学季未明确周期记录列出截止日期2026年7月31日（状态：已公布）；该轮次可能已截止或更新，请以官方页面为准。'),
      t('The official 2026 page explicitly names this English-taught MBBS preparatory programme; the general 2026 admission guide gives 31 July 2026 as the self-funded application deadline, but the verified page exposes no programme-specific duration or tuition.', '官方2026年页面明确列出该英文授课MBBS预科项目；2026年总招生简章给出自费生申请截止日期为2026年7月31日，但已核实页面未公布项目专属学制或学费。'),
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave4-depth-lnu-finance-master-english-master': {
    faculty: t('Liaoning University (host school not named in the verified record)', '辽宁大学（已核实记录未注明具体承办学院）'),
    overview: t('Finance (English-taught Master) is a master’s programme at Liaoning University. The verified record lists English as the teaching language. The programme record lists a standard duration of 24 months (2 years).', '金融（英文授课硕士）是辽宁大学开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为24个月（2年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T36,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave4-depth-lnu-international-business-master-english-master': {
    faculty: t('Liaoning University (host school not named in the verified record)', '辽宁大学（已核实记录未注明具体承办学院）'),
    overview: t('International Business (English-taught Master) is a master’s programme at Liaoning University. The verified record lists English as the teaching language. The programme record lists a standard duration of 24 months (2 years).', '国际商务（英文授课硕士）是辽宁大学开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为24个月（2年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T36,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-ecma-njfu-forest-genetics-master-master': {
    faculty: T37,
    overview: t('Forest Genetics and Tree Breeding is a master’s programme at Nanjing Forestry University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 36–48 months (3 years to 4 years, depending on route or progress).', '林木遗传育种是南京林业大学开设的硕士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为36–48个月（3年至4年，视学习路径或进度而定）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      t('A reference tuition of CNY 27,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', '2026-2027学年列出的参考学费为27,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。'),
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-ecma-njfu-wood-science-bachelor-bachelor': {
    faculty: T37,
    overview: t('Wood Science and Engineering is a bachelor’s programme at Nanjing Forestry University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48–72 months (4 years to 6 years, depending on route or progress).', '木材科学与工程是南京林业大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48–72个月（4年至6年，视学习路径或进度而定）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      t('A reference tuition of CNY 16,500 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', '2026-2027学年列出的参考学费为16,500元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。'),
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-ecs-njtech-chemical-engineering-bachelor-bachelor': {
    faculty: t('Nanjing Tech University (host school not named in the verified record)', '南京工业大学（已核实记录未注明具体承办学院）'),
    overview: t('Chemical Engineering and Technology is a bachelor’s programme at Nanjing Tech University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '化学工程与工艺是南京工业大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T4,
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-ecs-njtech-chemical-engineering-doctorate-doctorate': {
    faculty: t('Nanjing Tech University (host school not named in the verified record)', '南京工业大学（已核实记录未注明具体承办学院）'),
    overview: t('Chemical Engineering is a doctoral programme at Nanjing Tech University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '化学工程是南京工业大学开设的博士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T18,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T25,
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-ecs-njtech-pharmacology-master-master': {
    faculty: t('Nanjing Tech University (host school not named in the verified record)', '南京工业大学（已核实记录未注明具体承办学院）'),
    overview: t('Pharmacology is a master’s programme at Nanjing Tech University. The verified record lists English as the teaching language. The programme record lists a standard duration of 36 months (3 years).', '药理学是南京工业大学开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为36个月（3年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T20,
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'nanjing-university-master-of-international-relations-china-and-global-af': {
    faculty: t('Nanjing University (host school not named in the verified record)', '南京大学（已核实记录未注明具体承办学院）'),
    overview: t('Master of International Relations: China and Global Affairs is a master’s programme at Nanjing University. The verified record lists English as the teaching language. The verified programme record does not state a standard duration; confirm the length of study on the official programme page.', '国际关系：中国与全球事务是南京大学开设的硕士项目。已核实记录列出的授课语言为英语。已核实的项目记录未载明标准学制，学习年限请以学校官方专业页面为准。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T22,
      t('No admission-cycle record with application dates is attached to this programme in the verified data.', '已核实数据中，本项目暂无附带申请日期的招生周期记录。'),
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'nanjing-university-master-of-resources-and-environment-smart-environment': {
    faculty: t('Nanjing University (host school not named in the verified record)', '南京大学（已核实记录未注明具体承办学院）'),
    overview: t('Master of Resources and Environment: Smart Environment is a master’s programme at Nanjing University. The verified record lists English as the teaching language. The programme record lists a standard duration of 24 months (2 years).', '资源与环境：智慧环境是南京大学开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为24个月（2年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      t('The cycle row records an application fee of CNY 600.', '周期记录列出的申请费为600元。'),
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave8-nufe-business-administration-bachelor-bachelor': {
    faculty: t('Nanjing University of Finance and Economics (host school not named in the verified record)', '南京财经大学（已核实记录未注明具体承办学院）'),
    overview: t('Business Administration (BBA) is a bachelor’s programme at Nanjing University of Finance and Economics. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '工商管理本科（BBA）是南京财经大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      t('A reference tuition of CNY 17,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', '2026-2027学年列出的参考学费为17,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。'),
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-jzh-njupt-bba-bachelor-bachelor': {
    faculty: T38,
    overview: t('Business Administration is a bachelor’s programme at Nanjing University of Posts and Telecommunications. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '工商管理是南京邮电大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T26,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-jzh-njupt-business-administration-master-master': {
    faculty: T38,
    overview: t('Business Administration is a master’s programme at Nanjing University of Posts and Telecommunications. The verified record lists English as the teaching language. The programme record lists a standard duration of 24 months (2 years).', '工商管理硕士是南京邮电大学开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为24个月（2年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T20,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-local-strong-ntu-b-computer-science-en-bachelor': {
    faculty: t('Nantong University (host school not named in the verified record)', '南通大学（已核实记录未注明具体承办学院）'),
    overview: t('Computer Science and Technology is a bachelor’s programme at Nantong University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '计算机科学与技术是南通大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T4,
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-ecs-ntu-pharmacy-bachelor-bachelor': {
    faculty: t('Nantong University (host school not named in the verified record)', '南通大学（已核实记录未注明具体承办学院）'),
    overview: t('Pharmacy is a bachelor’s programme at Nantong University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48 months (4 years).', '药学是南通大学开设的本科项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T20,
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-mve-ecs-ntu-stomatology-bachelor-bachelor': {
    faculty: t('Nantong University (host school not named in the verified record)', '南通大学（已核实记录未注明具体承办学院）'),
    overview: t('Dentistry and Surgery is a bachelor’s programme at Nantong University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 60 months (5 years).', '口腔医学是南通大学开设的本科项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为60个月（5年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T39,
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-nnw-nxmu-clinical-medicine-master-master': {
    faculty: T40,
    overview: t('Clinical Medicine is a master’s programme at Ningxia Medical University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 36 months (3 years).', '临床医学是宁夏医科大学开设的硕士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为36个月（3年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      t('A reference tuition of CNY 34,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', '2026-2027学年列出的参考学费为34,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。'),
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-nnw-nxmu-mbbs-english-bachelor-bachelor': {
    faculty: T40,
    overview: t('Clinical Medicine (MBBS, English-taught) is a bachelor’s programme at Ningxia Medical University. The verified record lists English as the teaching language. The programme record lists a standard duration of 72 months (6 years).', '临床医学（MBBS，英文授课）是宁夏医科大学开设的本科项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为72个月（6年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      t('A reference tuition of CNY 29,800 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', '2026-2027学年列出的参考学费为29,800元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。'),
      T27,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-nss-ncepu-electrical-engineering-doctorate-doctorate': {
    faculty: T41,
    overview: t('Electrical Engineering is a doctoral programme at North China Electric Power University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48–96 months (4 years to 8 years, depending on route or progress).', '电气工程是华北电力大学开设的博士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48–96个月（4年至8年，视学习路径或进度而定）。'),
    qualification: T18,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      t('A reference tuition of CNY 35,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', '2026-2027学年列出的参考学费为35,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。'),
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-nss-ncepu-new-energy-science-engineering-bachelor-bachelor': {
    faculty: T41,
    overview: t('New Energy Science and Engineering is a bachelor’s programme at North China Electric Power University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48–72 months (4 years to 6 years, depending on route or progress).', '新能源科学与工程是华北电力大学开设的本科项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48–72个月（4年至6年，视学习路径或进度而定）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T20,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-nss-ncepu-power-engineering-thermophysics-master-master': {
    faculty: T41,
    overview: t('Power Engineering and Engineering Thermophysics is a master’s programme at North China Electric Power University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 36–48 months (3 years to 4 years, depending on route or progress).', '动力工程及工程热物理是华北电力大学开设的硕士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为36–48个月（3年至4年，视学习路径或进度而定）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T19,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-ne-neau-animal-husbandry-doctorate-doctorate': {
    faculty: T42,
    overview: t('Animal Husbandry is a doctoral programme at Northeast Agricultural University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48 months (4 years).', '畜牧学是东北农业大学开设的博士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T18,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T22,
      T43,
      t('The 2026 official catalogue lists this four-year doctorate in Animal Husbandry with Chinese and English teaching options.', '2026年官方目录列出这一四年制畜牧学博士，提供中文和英文授课选项。'),
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'northeast-agricultural-university-food-science-doctorate': {
    faculty: T42,
    overview: t('Food Science is a doctoral programme at Northeast Agricultural University. The verified record lists English as the teaching language. The verified programme record does not state a standard duration; confirm the length of study on the official programme page.', 'Food Science是东北农业大学开设的博士项目。已核实记录列出的授课语言为英语。已核实的项目记录未载明标准学制，学习年限请以学校官方专业页面为准。'),
    qualification: T18,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      T22,
      T43,
      t('The university’s 2026 official scholarship catalogue lists a four-year Food Science doctorate available in Chinese or English.', '学校2026年官方奖学金目录列出四年制食品科学博士，可选中文或英文授课。'),
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-nnw-neepu-computer-science-bachelor-bachelor': {
    faculty: t('Northeast Electric Power University (host school not named in the verified record)', '东北电力大学（已核实记录未注明具体承办学院）'),
    overview: t('Computer Science and Technology is a bachelor’s programme at Northeast Electric Power University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48 months (4 years).', '计算机科学与技术是东北电力大学开设的本科项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T2,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      t('A reference tuition of CNY 19,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', '2026-2027学年列出的参考学费为19,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。'),
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-ne-nefu-ecology-master-master': {
    faculty: t('Northeast Forestry University (host school not named in the verified record)', '东北林业大学（已核实记录未注明具体承办学院）'),
    overview: t('Ecology is a master’s programme at Northeast Forestry University. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The verified programme record does not state a standard duration; confirm the length of study on the official programme page.', '生态学是东北林业大学开设的硕士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。已核实的项目记录未载明标准学制，学习年限请以学校官方专业页面为准。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T36,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave3-depth-nenu-environmental-engineering-doctorate-english-doctorate': {
    faculty: T44,
    overview: t('Environmental Engineering (English-taught Doctorate) is a doctoral programme at Northeast Normal University. The verified record lists English as the teaching language. The programme record lists a standard duration of 48 months (4 years).', '环境工程（英文授课博士）是东北师范大学开设的博士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为48个月（4年）。'),
    qualification: T18,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      t('A reference tuition of CNY 29,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', '2026-2027学年列出的参考学费为29,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。'),
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-wave3-depth-nenu-wetland-science-master-english-master': {
    faculty: T44,
    overview: t('Wetland Science (English-taught Master) is a master’s programme at Northeast Normal University. The verified record lists English as the teaching language. The programme record lists a standard duration of 36 months (3 years).', '湿地科学（英文授课硕士）是东北师范大学开设的硕士项目。已核实记录列出的授课语言为英语。项目记录列出的标准学制为36个月（3年）。'),
    qualification: T21,
    studyMode: 'full-time',
    languagePolicy: T9,
    curriculumHighlights: [
      t('A reference tuition of CNY 23,000 per academic year is listed for 2026-2027; it is marked as a reference figure rather than a confirmed charge, so verify the current fee with the university.', '2026-2027学年列出的参考学费为23,000元（每学年）；该数字仅为参考值而非已确认收费，请向学校核实当前收费标准。'),
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'gap-prog-mew-nnw-nwupl-law-doctorate-doctorate': {
    faculty: t('Northwest University of Political Science and Law (host school not named in the verified record)', '西北政法大学（已核实记录未注明具体承办学院）'),
    overview: t('Law is a doctoral programme at Northwest University of Political Science and Law. Both Chinese and English teaching options are listed in the verified record; it does not say which track a given cohort follows. The programme record lists a standard duration of 48–72 months (4 years to 6 years, depending on route or progress).', '法学是西北政法大学开设的博士项目。已核实记录同时列出中文和英文两种授课选项，但未说明具体各届学生适用哪一种。项目记录列出的标准学制为48–72个月（4年至6年，视学习路径或进度而定）。'),
    qualification: T18,
    studyMode: 'full-time',
    languagePolicy: T3,
    curriculumHighlights: [
      T39,
      T5,
      T6,
    ],
    eligibility: [
      T7,
    ],
    applicationMaterials: [
      T8,
    ],
  },
  'npu-master-a0d0156720a6': {
    faculty: t('School of Aeronautics', '航空学院'),
    overview: t('Flight Vehicle Design is an English-taught master’s programme offered by the School of Aeronautics at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '飞行器设计是西北工业大学航空学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T54,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T59,
    ],
  },
  'npu-doctorate-e6750d560c99': {
    faculty: t('School of Astronautics', '航天学院'),
    overview: t('Aeronautical and Astronautical Science and Technology is an English-taught doctoral programme offered by the School of Astronautics at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '航空宇航科学与技术是西北工业大学航天学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-44c5482dd398': {
    faculty: t('School of Automation', '自动化学院'),
    overview: t('Control Science and Engineering is an English-taught master’s programme offered by the School of Automation at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '控制科学与工程是西北工业大学自动化学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T54,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T59,
    ],
  },
  'npu-doctorate-ab42b9815fb7': {
    faculty: t('School of Chemistry and Chemical Engineering', '化学与化工学院'),
    overview: t('Chemistry is an English-taught doctoral programme offered by the School of Chemistry and Chemical Engineering at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '化学是西北工业大学化学与化工学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-6f531c82add0': {
    faculty: t('School of Civil Aviation', '民航学院'),
    overview: t('Aeronautical and Astronautical Science and Technology is an English-taught master’s programme offered by the School of Civil Aviation at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '航空宇航科学与技术是西北工业大学民航学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T54,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T59,
    ],
  },
  'npu-doctorate-1b1430808351': {
    faculty: t('School of Computer Science and Technology', '计算机学院'),
    overview: t('Computer Science and Technology is an English-taught doctoral programme offered by the School of Computer Science and Technology at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '计算机科学与技术是西北工业大学计算机学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-8dcb390e990b': {
    faculty: t('School of Cybersecurity', '网络空间安全学院'),
    overview: t('Cybersecurity is an English-taught master’s programme offered by the School of Cybersecurity at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '网络空间安全是西北工业大学网络空间安全学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T66,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      T67,
      T59,
    ],
  },
  'npu-doctorate-0b8eaedc106f': {
    faculty: t('School of Electronics and Information', '电子信息学院'),
    overview: t('Information and Communication Engineering is an English-taught doctoral programme offered by the School of Electronics and Information at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '信息与通信工程是西北工业大学电子信息学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-a7de09fc9d74': {
    faculty: t('School of Flexible Electronics', '柔性电子学院'),
    overview: t('Materials Science is an English-taught master’s programme offered by the School of Flexible Electronics at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '材料学是西北工业大学柔性电子学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T54,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T59,
    ],
  },
  'npu-doctorate-52f4034d014c': {
    faculty: t('School of Foreign Studies', '外国语学院'),
    overview: t('Foreign Linguistics and Literature is an English-taught doctoral programme offered by the School of Foreign Studies at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '外国语言文学是西北工业大学外国语学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-a4e61f78d56c': {
    faculty: t('School of Life Science and Technology', '生命科学与技术学院'),
    overview: t('Biology is an English-taught master’s programme offered by the School of Life Science and Technology at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '生物学是西北工业大学生命科学与技术学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T54,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T59,
    ],
  },
  'npu-doctorate-a9a02ab5e5e7': {
    faculty: t('School of Management', '管理学院'),
    overview: t('Management Science and Engineering is an English-taught doctoral programme offered by the School of Management at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '管理科学与工程是西北工业大学管理学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      t('Previous academic average score requirement: 80% and above required by the School of Management for doctoral applicants (general NPU baseline is 75%+, or 80%+ for CSC scholarship applicants).', '前置学业平均成绩要求：管理学院要求博士申请者平均成绩达80%及以上（西工大一般基准为75%及以上，CSC奖学金申请者为80%及以上）。'),
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-4c5a3382f738': {
    faculty: t('School of Marine Science and Technology', '航海学院'),
    overview: t('Naval Architecture and Ocean Engineering is an English-taught master’s programme offered by the School of Marine Science and Technology at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '船舶与海洋工程是西北工业大学航海学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T66,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      T67,
      T59,
    ],
  },
  'npu-doctorate-9ca2c3c9c48c': {
    faculty: t('School of Materials Science and Engineering', '材料学院'),
    overview: t('Materials Processing Engineering is an English-taught doctoral programme offered by the School of Materials Science and Engineering at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '材料加工工程是西北工业大学材料学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-65a1c876c258': {
    faculty: t('School of Mathematics and Statistics', '数学与统计学院'),
    overview: t('Mathematics is an English-taught master’s programme offered by the School of Mathematics and Statistics at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '数学是西北工业大学数学与统计学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T66,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      T67,
      T59,
    ],
  },
  'npu-doctorate-2fad5b7f2274': {
    faculty: t('School of Mechanical Engineering', '机电学院'),
    overview: t('Mechanical Engineering is an English-taught doctoral programme offered by the School of Mechanical Engineering at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '机械工程是西北工业大学机电学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-0cabb0c7320f': {
    faculty: t('School of Mechanics and Transportation Engineering', '力学与交通运载工程学院'),
    overview: t('Mechanics is an English-taught master’s programme offered by the School of Mechanics and Transportation Engineering at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '力学是西北工业大学力学与交通运载工程学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T66,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      T67,
      T59,
    ],
  },
  'npu-doctorate-3d20b579d43d': {
    faculty: t('School of Physical Science and Technology', '物理科学与技术学院'),
    overview: t('Physics is an English-taught doctoral programme offered by the School of Physical Science and Technology at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '物理学是西北工业大学物理科学与技术学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-a1282aa358c3': {
    faculty: t('School of Power and Energy', '动力与能源学院'),
    overview: t('Power Engineering and Engineering Thermalphysics is an English-taught master’s programme offered by the School of Power and Energy at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '动力工程及工程热物理是西北工业大学动力与能源学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T66,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      T67,
      T59,
    ],
  },
  'npu-doctorate-cf359889295b': {
    faculty: t('School of Public Policy and Administration', '公共政策与管理学院'),
    overview: t('Public Administration is an English-taught doctoral programme offered by the School of Public Policy and Administration at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '公共管理是西北工业大学公共政策与管理学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-b78a31be3a50': {
    faculty: t('School of Software', '软件学院'),
    overview: t('Software Engineering is an English-taught master’s programme offered by the School of Software at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '软件工程是西北工业大学软件学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T66,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      T67,
      T59,
    ],
  },
  'npu-doctorate-cbb834b4134b': {
    faculty: t('School of Aeronautics', '航空学院'),
    overview: t('Flight Vehicle Design is an English-taught doctoral programme offered by the School of Aeronautics at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '飞行器设计是西北工业大学航空学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-657e4daf6c66': {
    faculty: t('School of Computer Science and Technology', '计算机学院'),
    overview: t('Computer Science and Technology is an English-taught master’s programme offered by the School of Computer Science and Technology at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '计算机科学与技术是西北工业大学计算机学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T66,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      T67,
      T59,
    ],
  },
  'npu-doctorate-6401aaf898b8': {
    faculty: t('School of Cybersecurity', '网络空间安全学院'),
    overview: t('Cybersecurity is an English-taught doctoral programme offered by the School of Cybersecurity at Northwestern Polytechnical University. The programme record lists a standard duration of 48 months (4 years).', '网络空间安全是西北工业大学网络空间安全学院开设的英文授课博士项目。项目记录列出的标准学制为48个月（4年）。'),
    qualification: t('Doctoral degree', '博士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T60,
      T47,
      T48,
      T65,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T61,
      T53,
      T62,
      T55,
    ],
    applicationMaterials: [
      T56,
      T63,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T64,
      T59,
    ],
  },
  'npu-master-c2404289c271': {
    faculty: t('School of Materials Science and Engineering', '材料学院'),
    overview: t('Materials Processing Engineering is an English-taught master’s programme offered by the School of Materials Science and Engineering at Northwestern Polytechnical University. The programme record lists a standard duration of 30 months (2.5 years).', '材料加工工程是西北工业大学材料学院开设的英文授课硕士项目。项目记录列出的标准学制为30个月（2.5年）。'),
    qualification: t('Master’s degree', '硕士学位'),
    studyMode: 'full-time',
    languagePolicy: T45,
    curriculumHighlights: [
      T46,
      T47,
      T48,
      T49,
      T50,
      T6,
    ],
    eligibility: [
      T51,
      T52,
      T53,
      T54,
      T55,
    ],
    applicationMaterials: [
      T56,
      T57,
      T58,
      t('Mandatory supervisor acceptance letter using the NPU template.', '按西工大模板出具的导师接收函（必需材料）。'),
      T59,
    ],
  },
}
