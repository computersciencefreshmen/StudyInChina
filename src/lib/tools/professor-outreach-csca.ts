import type { LaunchLocale } from '@/i18n/config'

export type OutreachLang = 'en' | 'zh'

export type OutreachDisciplineId =
  | 'cs-ai'
  | 'ee-me'
  | 'civil-arch'
  | 'medicine-mbbs'
  | 'bio-pharmacy'
  | 'business-econ'
  | 'materials-chem'
  | 'math-physics'
  | 'law-ir'
  | 'design-media'

export interface BilingualText {
  en: string
  zh: string
}

export interface EmailTemplateContent {
  subject: string
  body: string
}

export interface OutreachDisciplineTemplate {
  id: OutreachDisciplineId
  shortLabel: BilingualText
  label: BilingualText
  degreeFocus: BilingualText
  attachmentHint: BilingualText
  en: EmailTemplateContent
  zh: EmailTemplateContent
}

export interface FollowUpStep {
  day: BilingualText
  title: BilingualText
  guidance: BilingualText
}

export interface VettingChecklistItem {
  id: string
  label: BilingualText
  detail: BilingualText
}

export type CscaPrepFamilyId =
  | 'engineering-cs'
  | 'science-math-physics'
  | 'medicine-life'
  | 'materials-chem'
  | 'economics-business'
  | 'humanities-law-arts'

export interface CscaPrepTimelineStep {
  window: BilingualText
  title: BilingualText
  action: BilingualText
}

export interface CscaPrepFamily {
  id: CscaPrepFamilyId
  label: BilingualText
  englishSubjects: readonly BilingualText[]
  chineseSubjects: readonly BilingualText[]
  optionalOrCheck: BilingualText
  focusTopics: readonly BilingualText[]
  prepNote: BilingualText
  exemptionNote: BilingualText
  timeline: readonly CscaPrepTimelineStep[]
}

export const OUTREACH_FOLLOWUP_CADENCE: readonly FollowUpStep[] = [
  {
    day: { en: 'Day 0', zh: '第 0 天' },
    title: { en: 'Send concise initial email', zh: '发送精简首封邮件' },
    guidance: {
      en: 'Keep it under 180 words, attach one merged PDF (CV + transcript summary), and reference one specific paper or lab topic from the faculty page.',
      zh: '正文控制在 180–250 字以内，附上单个合并 PDF（简历 + 成绩摘要），并点明导师主页上的一项具体论文或研究方向。',
    },
  },
  {
    day: { en: 'Day 7', zh: '第 7 天' },
    title: { en: 'One polite follow-up', zh: '一次礼貌跟进' },
    guidance: {
      en: 'Reply in the same email thread on a weekday morning (China time, UTC+8). Add one brief update (new test score, thesis draft, or code/portfolio link).',
      zh: '在原邮件线程中回复，建议选择北京时间工作日早间发送，可补充一项最新进展（如语言成绩、论文初稿或作品集链接）。',
    },
  },
  {
    day: { en: 'Day 14', zh: '第 14 天' },
    title: { en: 'Close gently & move on', zh: '礼貌收尾并联系备选导师' },
    guidance: {
      en: 'If there is still no response, send a short 2-line closing note and shift outreach to another suitable faculty member. Avoid spamming multiple professors in the same lab at once.',
      zh: '若仍无回复，可简短两行礼貌致谢并转向其他匹配导师；避免同一天群发同一课题组的多位教授。',
    },
  },
]

export const OUTREACH_VETTING_CHECKLIST: readonly VettingChecklistItem[] = [
  {
    id: 'active-faculty',
    label: {
      en: 'Verify an active official .edu.cn faculty page',
      zh: '核实 .edu.cn 官网在职导师主页',
    },
    detail: {
      en: 'Confirm current academic title, department email domain (.edu.cn), and whether the professor is accepting international graduate students this cycle.',
      zh: '确认导师当前职称、官方院系邮箱后缀（.edu.cn）以及本申请季是否招收国际研究生。',
    },
  },
  {
    id: 'recent-pubs',
    label: {
      en: 'Check publications from the past 2–3 years',
      zh: '查看近 2–3 年论文或科研项目',
    },
    detail: {
      en: 'Mentioning a real recent paper or grant proves you read their work instead of sending a mass-mailed template.',
      zh: '提及近期真实论文或课题，能直接证明你的研究匹配度，避免群发模板石沉大海。',
    },
  },
  {
    id: 'english-capacity',
    label: {
      en: 'Confirm English supervision capacity (if applying to English track)',
      zh: '确认全英文指导能力（英文授课项目）',
    },
    detail: {
      en: 'Some labs list Chinese-only supervision even inside universities with English degrees. Ask politely if the research group works in English.',
      zh: '部分高校虽设英文项目，但个别课题组仅以中文指导；建议在邮件中礼貌确认组内工作语言。',
    },
  },
  {
    id: 'letter-policy',
    label: {
      en: 'Check whether the school uses an official acceptance form',
      zh: '核查目标院校是否提供官方预接收函模板',
    },
    detail: {
      en: 'Some universities (e.g., CSC Type B portals) publish a downloadable Provisional Acceptance Form that must carry department or supervisor signature.',
      zh: '部分院校在招生简章中提供统一格式的《导师预接收函》，需按官方要求填写并签字盖章。',
    },
  },
  {
    id: 'never-pay',
    label: {
      en: 'Never pay for acceptance letters or guaranteed seats',
      zh: '绝不付费购买接收函或“保录名额”',
    },
    detail: {
      en: 'Legitimate Chinese university professors never charge money to issue an acceptance letter. Walk away immediately from paid brokers or personal bank transfer requests.',
      zh: '正规中国高校导师绝不会收取任何费用开具接收函；凡涉及“付费内推”“个人账户转账”或“包拿 CSC”均属诈骗风险。',
    },
  },
]

export const OUTREACH_DISCIPLINES: readonly OutreachDisciplineTemplate[] = [
  {
    id: 'cs-ai',
    shortLabel: { en: 'CS / AI', zh: '计算机 / AI' },
    label: { en: 'Computer Science & AI', zh: '计算机科学与人工智能' },
    degreeFocus: { en: 'Master / PhD · Research Lab', zh: '硕士 / 博士 · 科研实验室' },
    attachmentHint: {
      en: 'Attach: 1–2 page CV (with GitHub/Google Scholar links) + unofficial transcripts',
      zh: '建议附件：1–2 页学术简历（含 GitHub / 学术主页链接）+ 成绩单',
    },
    en: {
      subject: 'Prospective [Target Degree] Applicant ([Intake Year]) – Interest in [Specific Lab Topic] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I am writing to express my strong interest in joining your research group at [University Name] as a [Master's / PhD] student for the [Intake Term, e.g., Fall 2027] intake ([CSC / University Scholarship / Self-funded]).

I recently completed my [Current Degree] in [Your Major] at [Your Home University] (GPA: [Your GPA/Scale]). While reviewing your [Department Name] faculty page, I read your work on "[Paper Title or Project Name]" ([Year]) and was particularly drawn to your approach to [Specific Method, e.g., multimodal reasoning / edge inference / graph neural networks].

In my own project on [Brief Project Title], I worked with [Tools/Frameworks, e.g., PyTorch, CUDA, transformer fine-tuning] and achieved [Concise Result or Metric]. I would be grateful to know whether you expect to supervise international [Master's / PhD] students in English for [Intake Year] and whether my background aligns with your lab's ongoing directions.

I have attached my CV and transcript summary for your reference (code/demo: [GitHub or Portfolio URL]). Thank you very much for your time.

Best regards,
[Your Full Name]
[Your Current University / Country]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级[硕士/博士]申请咨询 – 关注[具体研究方向] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是[您的姓名]，毕业于/现就读于[毕业院校及专业]（GPA：[成绩/满分]），计划申请贵校[学院名称][入学年份]级[硕士/博士]项目（[CSC 奖学金 / 校级奖学金 / 自费]），希望能有机会申请进入您的课题组学习。

近期在阅读贵院系官网时，我重点学习了您[发表年份]年关于“[论文标题或项目名称]”的研究，对其中[具体方法，如多模态推理 / 端侧部署 / 图神经网络]的思路非常感兴趣。此前我在[项目名称]中主要使用[工具框架，如 PyTorch / C++ / CUDA]，完成了[简短成果或指标]。

想礼貌向您咨询：[入学年份]学年您是否有招收国际[硕士/博士]研究生的名额，以及课题组是否支持[全英文/中文]指导？随信附上我的个人简历与成绩单摘要（代码主页：[GitHub 链接]），供您审阅。

感谢您在百忙之中拨冗阅信，祝您工作顺利！

此致
敬礼！

[您的姓名]
[国籍 / 毕业院校]
[联系邮箱]`,
    },
  },
  {
    id: 'ee-me',
    shortLabel: { en: 'EE / ME', zh: '电子 / 机械' },
    label: { en: 'Electrical & Mechanical Engineering', zh: '电子信息与机械工程' },
    degreeFocus: { en: 'Master / PhD · Lab & Hardware', zh: '硕士 / 博士 · 实验与硬件' },
    attachmentHint: {
      en: 'Attach: CV (CAD/MATLAB/embedded skills) + concise project summary PDF',
      zh: '建议附件：简历（突出 CAD / MATLAB / 嵌入式技能）+ 项目摘要 PDF',
    },
    en: {
      subject: 'Inquiry for [Intake Year] [Master\'s/PhD] Supervision – [Research Focus, e.g., Control/Power] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I hope this message finds you well. I am a prospective [Master's / PhD] applicant from [Your Country], planning to apply to the [Department Name] at [University Name] for [Intake Term] ([Funding Track, e.g., CSC Type B / University Scholarship]).

I hold a [Current Degree] in [Your Major] from [Your Home University] (GPA: [Your GPA/Scale]). Your recent publication on "[Paper Title or System Name]" ([Year]) closely matches my interest in [Specific Area, e.g., power electronics / robotic control / thermal systems].

My hands-on experience includes [Software/Equipment, e.g., MATLAB/Simulink, SolidWorks, ANSYS, STM32/FPGA] applied to [Brief Project Description], resulting in [Measurable Outcome or Prototype]. Could you kindly share whether you are accepting international graduate students under [English / Chinese] supervision for [Intake Year]?

My CV and transcript summary are attached for your review. If my profile fits your lab, I would greatly appreciate your guidance on next steps or an interview opportunity.

Sincerely,
[Your Full Name]
[Your Home University / Country]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级[硕士/博士]导师接收咨询 – [控制/电力/机器人方向] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是来自[国家]的[您的姓名]，拥有/即将获得[毕业院校][专业][学士/硕士]学位（GPA：[成绩/满分]），计划申请[入学年份]年贵校[学院名称][硕士/博士]项目（[CSC 奖学金 / 校级奖学金]）。

我仔细查阅了您在官网发表的“[论文或课题名称]”（[年份]）成果，对您在[电力电子 / 机器人控制 / 热管理与结构优化]方面的研究非常向往。我的本科/硕士科研聚焦于[项目简述]，熟练使用[MATLAB/Simulink、SolidWorks、ANSYS 或 STM32/FPGA]，并完成了[实验结果或样机指标]。

冒昧向您请教：您[入学年份]学年是否招收国际[硕士/博士]生，且是否可以提供[英文/中文]指导？随信附上我的简历和成绩单摘要，如我的背景与课题组需求相符，非常希望能获得进一步沟通或线上面试的机会。

衷心感谢您的时间与考虑！

此致
敬礼！

[您的姓名]
[国家 / 毕业院校]
[联系邮箱]`,
    },
  },
  {
    id: 'civil-arch',
    shortLabel: { en: 'Civil / Arch', zh: '土木 / 建筑' },
    label: { en: 'Civil Engineering & Architecture', zh: '土木工程与建筑设计' },
    degreeFocus: { en: 'Master / PhD · Studio / Structural Lab', zh: '硕士 / 博士 · 结构实验/设计工作室' },
    attachmentHint: {
      en: 'Attach: CV + lightweight PDF portfolio / structural project sheet (<10 MB)',
      zh: '建议附件：简历 + 压缩版 PDF 作品集/工程项目页（建议小于 10 MB）',
    },
    en: {
      subject: 'Prospective [Master\'s/PhD] Student ([Intake Year]) – [Structural / Urban Design Focus] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I am writing to inquire about [Master's / PhD] supervision opportunities in your group at [School/Department Name], [University Name], for the [Intake Term] cycle ([CSC / Provincial / Self-funded]).

I earned my [Current Degree] in [Civil Engineering / Architecture / Urban Planning] from [Your Home University] (GPA: [Your GPA/Scale]). I was impressed by your research on "[Paper or Built Project Title]" ([Year]), especially its insights into [Specific Topic, e.g., seismic resilience / low-carbon concrete / sustainable urban morphology].

In my academic and studio work, I used [Tools, e.g., ABAQUS, ETABS, Revit, Rhino/Grasshopper, GIS] to examine [Brief Project Summary]. I have attached my CV and a concise project/portfolio extract (under 10 MB) for your convenience.

Would you be open to supervising an international student in [English / Chinese] for [Intake Year]? Thank you very much for your consideration.

Best regards,
[Your Full Name]
[Portfolio URL, if applicable]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级[硕士/博士]申请咨询 – [结构抗震/低碳建筑/城市更新] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是[您的姓名]，来自[国家]，[毕业院校][土木工程/建筑学/城乡规划]专业[学士/硕士]（GPA：[成绩/满分]）。我计划申请贵校[学院名称][入学年份]级[硕士/博士]项目（[CSC / 省政府奖学金 / 自费]）。

拜读了您关于“[论文或代表工程名称]”（[年份]）的成果，我尤其受到您在[结构抗震韧性 / 低碳混凝土 / 可持续城市形态]方面研究思路的启发。在过往课题与设计课中，我运用[ABAQUS / ETABS / Revit / Rhino / GIS]完成了[简述项目内容及结论]。

请问您[入学年份]学年是否计划招收国际[硕士/博士]生，并支持[英文/中文]指导？附件为我的简历与精简项目/作品集摘要（小于 10 MB）。感谢您在百忙中审阅，期待您的回复！

此致
敬礼！

[您的姓名]
[作品集链接（如有）]
[联系邮箱]`,
    },
  },
  {
    id: 'medicine-mbbs',
    shortLabel: { en: 'Medicine', zh: '临床医学' },
    label: { en: 'Clinical Medicine & MBBS Track', zh: '临床医学与医学研究' },
    degreeFocus: { en: 'Master / PhD · Clinical or Research', zh: '硕士 / 博士 · 临床/基础研究' },
    attachmentHint: {
      en: 'Attach: Academic CV + medical license/internship summary + research outline',
      zh: '建议附件：学术简历 + 实习/执业经历摘要 + 研究设想简表',
    },
    en: {
      subject: 'Prospective Medical [Master\'s/PhD] Applicant ([Intake Year]) – [Specialty Area] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I am writing to respectfully inquire about joining your team in the [Department/Affiliated Hospital Name] at [University Name] for the [Intake Term] [Master's (Academic/Clinical) / PhD] program ([CSC / University Scholarship / Self-funded]).

I completed my [MBBS / MD / Bachelor of Medicine] at [Your Home University] (GPA: [Your GPA/Scale]) and completed [X months] of clinical rotations in [Rotation Specialty]. Your recent work on "[Paper Title]" ([Year]) strongly aligns with my research focus on [Specialty Topic, e.g., oncology biomarkers / cardiovascular outcomes / infectious disease].

My previous clinical or laboratory project involved [Brief Study Description, e.g., retrospective cohort analysis, SPSS/R, PCR]. Please note my current Chinese level is [HSK Level / Beginner], so I am specifically seeking confirmation on whether your program accepts [English-medium research / Chinese clinical track] applicants this cycle.

My CV and transcript summary are attached. Thank you for your valuable time and guidance.

Respectfully,
[Your Full Name], [MBBS/MD if earned]
[Country / Home Institution]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级医学[硕士/博士]导师咨询 – [具体专科方向] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是[您的姓名]，毕业于[毕业院校]临床医学/MBBS专业（GPA：[成绩/满分]），并已完成[X]个月的[科室名称]临床实习。我计划申请贵校[学院/附属医院][入学年份]级[学术型硕士 / 专业型硕士 / 博士]项目（[CSC / 校级奖学金 / 自费]）。

我认真阅读了您[年份]年发表的“[论文标题]”，对您在[肿瘤标志物 / 心血管预后 / 感染性疾病]领域的研究非常感兴趣。我此前参与过[回顾性队列分析 / 分子实验等简述]，熟悉[SPSS / R / PCR 等工具]。我目前中文水平为[HSK 等级/零基础]，因此想向您确认贵科室/课题组本年度是否招收[全英文学术型 / 中文临床型]国际研究生？

随信附上个人简历与成绩单摘要，诚挚希望能得到您的指导与回复！

此致
敬礼！

[您的姓名]
[国家 / 毕业院校]
[联系邮箱]`,
    },
  },
  {
    id: 'bio-pharmacy',
    shortLabel: { en: 'Bio / Pharm', zh: '生物 / 药学' },
    label: { en: 'Biology, Biotech & Pharmacy', zh: '生物科学、生物技术与药学' },
    degreeFocus: { en: 'Master / PhD · Wet Lab / Bioinformatics', zh: '硕士 / 博士 · 湿实验/生信' },
    attachmentHint: {
      en: 'Attach: CV listing verified lab assays / bioinformatics pipelines + transcripts',
      zh: '建议附件：列出实验技术/生信流程的简历 + 成绩单摘要',
    },
    en: {
      subject: 'Prospective [Master\'s/PhD] Applicant ([Intake Year]) – [Lab Focus, e.g., Drug Delivery] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I am reaching out to express my interest in your laboratory in the [School of Life Sciences / Pharmacy] at [University Name] for the [Intake Term] [Master's / PhD] intake ([CSC / University Scholarship / Self-funded]).

I hold a [Current Degree] in [Biology / Biotechnology / Pharmacy] from [Your Home University] (GPA: [Your GPA/Scale]). Reading your [Year] study "[Paper Title]" deepened my interest in [Specific Topic, e.g., targeted drug delivery / protein engineering / microbiome bioinformatics].

During my thesis/internship on [Brief Topic], I gained hands-on experience in [Techniques, e.g., Western blot, flow cytometry, HPLC, or Python/R RNA-seq analysis]. I would be grateful to know whether you have an opening for an international graduate student working in [English / Chinese] for [Intake Year].

I have attached my CV and transcript summary. Thank you for considering my inquiry.

Best regards,
[Your Full Name]
[Your Home University / Country]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级[生物/药学][硕士/博士]申请咨询 – [具体实验方向] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是[您的姓名]，[毕业院校][生物技术/药学/生命科学]专业[学士/硕士]（GPA：[成绩/满分]），计划申请[入学年份]年贵校[生命科学/药学院][硕士/博士]项目（[CSC / 校级奖学金 / 自费]）。

阅读您[年份]年发表的“[论文标题]”后，我对贵实验室在[靶向递药 / 蛋白质工程 / 微生物组生信分析]方面的成果产生了浓厚兴趣。在毕业课题/实习中，我围绕[简短题目]掌握了[Western blot、流式细胞术、HPLC 或 Python/R 转录组分析等]技能。

想礼貌询问您[入学年份]学年是否仍有招收国际[硕士/博士]研究生的计划，以及组内是否接受[全英文/中文]指导？随信附上简历与成绩单摘要，盼复！

此致
敬礼！

[您的姓名]
[国家 / 毕业院校]
[联系邮箱]`,
    },
  },
  {
    id: 'business-econ',
    shortLabel: { en: 'Business / Econ', zh: '商科 / 经济' },
    label: { en: 'Business, Finance & Economics', zh: '商科、金融与经济学' },
    degreeFocus: { en: 'Master / PhD · Empirical / Policy', zh: '硕士 / 博士 · 实证/政策研究' },
    attachmentHint: {
      en: 'Attach: CV + quantitative sample / writing excerpt (if research track)',
      zh: '建议附件：简历 + 实证研究摘要或写作样本（学术型项目推荐）',
    },
    en: {
      subject: 'Prospective [Master\'s/PhD] Applicant ([Intake Year]) – Interest in [Research Area] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I am writing to express my strong interest in applying to the [School of Economics / Business] at [University Name] as a [Master's / PhD] student for [Intake Term] ([CSC / University Scholarship / Self-funded]).

I graduated with a [Current Degree] in [Economics / Finance / Management] from [Your Home University] (GPA: [Your GPA/Scale]). Your paper "[Paper Title]" ([Year]) strongly resonates with my interest in [Topic, e.g., green finance / Belt and Road trade / corporate governance / supply-chain resilience].

In my previous empirical project on [Brief Topic], I worked with [Tools, e.g., Stata, R, Python, econometrics / panel data] and tested [Concise Finding]. I would appreciate knowing whether you are supervising international graduate students in [English / Chinese] for [Intake Year].

My CV and transcript summary are attached for your consideration. Thank you very much for your time.

Best regards,
[Your Full Name]
[Your Home University / Country]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级[经济/管理][硕士/博士]导师咨询 – [研究方向] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是[您的姓名]，毕业于[毕业院校][经济学/金融学/管理学]专业（GPA：[成绩/满分]），计划申请贵校[经济/商学院][入学年份]级[硕士/博士]项目（[CSC / 校级奖学金 / 自费]）。

我仔细学习了您[年份]年发表的“[论文标题]”，对您在[绿色金融 / 国际贸易 / 公司治理 / 供应链韧性]领域的研究非常感兴趣。我曾围绕[题目]运用[Stata / R / Python / 面板数据计量模型]开展实证分析，并得出了[简短结论]。

想礼貌向您确认：[入学年份]学年您是否招收国际[硕士/博士]生，以及是否支持[全英文/中文]论文指导？随信附上个人简历与成绩单摘要，感谢您的时间与指点！

此致
敬礼！

[您的姓名]
[国家 / 毕业院校]
[联系邮箱]`,
    },
  },
  {
    id: 'materials-chem',
    shortLabel: { en: 'Materials / Chem', zh: '材料 / 化学' },
    label: { en: 'Materials Science & Chemistry', zh: '材料科学与化学工程' },
    degreeFocus: { en: 'Master / PhD · Synthesis / Characterization', zh: '硕士 / 博士 · 合成与表征' },
    attachmentHint: {
      en: 'Attach: CV (SEM/XRD/DFT or synthesis methods) + publications list (if any)',
      zh: '建议附件：简历（突出表征/合成/DFT 技能）+ 已发表论文清单（如有）',
    },
    en: {
      subject: 'Prospective [Master\'s/PhD] Applicant ([Intake Year]) – [Catalysis / Battery / Polymer] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I hope you are doing well. I am a prospective [Master's / PhD] candidate planning to apply to the [School of Materials / Chemistry] at [University Name] for [Intake Term] ([CSC / University Scholarship / Self-funded]).

I hold a [Current Degree] in [Materials Science / Chemistry / Chemical Engineering] from [Your Home University] (GPA: [Your GPA/Scale]). Your [Year] article "[Paper Title]" caught my attention because of its advances in [Topic, e.g., solid-state electrolytes / photocatalysis / polymer composites].

In my research on [Brief Project], I gained hands-on experience with [Instruments/Methods, e.g., XRD, SEM/TEM, XPS, electrochemistry, or DFT/VASP]. I would be honored to learn whether you have openings for international graduate students under [English / Chinese] supervision for [Intake Year].

Please find my CV and transcript summary attached. Thank you for your time and consideration.

Best regards,
[Your Full Name]
[Your Home University / Country]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级[材料/化学][硕士/博士]申请咨询 – [电池/催化/高分子] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是[您的姓名]，[毕业院校][材料/化学/化工]专业[学士/硕士]（GPA：[成绩/满分]），计划申请[入学年份]年贵校[材料/化学学院][硕士/博士]项目（[CSC / 校级奖学金 / 自费]）。

拜读了您[年份]年发表的“[论文标题]”，我对贵团队在[固态电解质 / 光催化 / 功能高分子复合材料]上的突破十分关注。我的过往研究聚焦于[项目简述]，熟悉[XRD、SEM/TEM、XPS、电化学测试或 DFT 计算]等表征与分析手段。

请问您[入学年份]学年是否招收国际[硕士/博士]研究生，课题组是否支持[全英文/中文]指导？随信附上我的简历与成绩单摘要，诚盼回复！

此致
敬礼！

[您的姓名]
[国家 / 毕业院校]
[联系邮箱]`,
    },
  },
  {
    id: 'math-physics',
    shortLabel: { en: 'Math / Physics', zh: '数学 / 物理' },
    label: { en: 'Mathematics, Statistics & Physics', zh: '数学、统计与物理学' },
    degreeFocus: { en: 'Master / PhD · Theory / Computation', zh: '硕士 / 博士 · 理论与计算' },
    attachmentHint: {
      en: 'Attach: CV + thesis abstract or arXiv/GitHub link (if available)',
      zh: '建议附件：简历 + 毕业论文摘要或预印本/代码链接（如有）',
    },
    en: {
      subject: 'Prospective [Master\'s/PhD] Applicant ([Intake Year]) – [Specific Field, e.g., PDEs / Optics] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I am writing to inquire about [Master's / PhD] supervision in the [Department of Mathematics / Physics] at [University Name] for the [Intake Term] intake ([CSC / University Scholarship / Self-funded]).

I completed my [Current Degree] in [Mathematics / Applied Math / Physics] at [Your Home University] (GPA: [Your GPA/Scale]). I recently read your work on "[Paper Title]" ([Year]) and was particularly interested in your methods involving [Specific Area, e.g., stochastic PDEs / quantum optics / condensed matter modeling].

My undergraduate/master's thesis examined [Thesis Topic] using [Tools, e.g., LaTeX, MATLAB, Python/C++, symbolic computation]. Could you please let me know if you are accepting international students in [English / Chinese] for [Intake Year]?

I have attached my CV and transcript summary for your reference. Thank you very much for your time.

Sincerely,
[Your Full Name]
[Your Home University / Country]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级[数学/物理][硕士/博士]导师咨询 – [具体理论/计算方向] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是[您的姓名]，来自[国家]，毕业于[毕业院校][数学/应用数学/物理学]专业（GPA：[成绩/满分]），计划申请[入学年份]年贵校[数学/物理学院][硕士/博士]项目（[CSC / 校级奖学金 / 自费]）。

我近期阅读了您[年份]年关于“[论文标题]”的研究，对其中涉及的[随机偏微分方程 / 量子光学 / 凝聚态数值模拟]方法尤为感兴趣。我的毕业论文主要研究[论文题目]，熟悉[MATLAB / Python / C++ / LaTeX]及理论推导与数值计算。

想礼貌向您请教：[入学年份]学年您是否有招收国际[硕士/博士]生的计划，且课题组是否支持[全英文/中文]指导？随信附上简历和成绩单摘要，感谢您在百忙中阅信！

此致
敬礼！

[您的姓名]
[国家 / 毕业院校]
[联系邮箱]`,
    },
  },
  {
    id: 'law-ir',
    shortLabel: { en: 'Law / IR', zh: '法学 / 国关' },
    label: { en: 'Law & International Relations', zh: '法学与国际关系' },
    degreeFocus: { en: 'LL.M. / Master / PhD · Policy & Thesis', zh: '法学硕士 / 硕士 / 博士' },
    attachmentHint: {
      en: 'Attach: CV + 1–2 page research proposal concept note + language score summary',
      zh: '建议附件：简历 + 1–2 页研究计划概要 + 语言成绩说明',
    },
    en: {
      subject: 'Prospective [LL.M. / Master\'s / PhD] Applicant ([Intake Year]) – [Topic] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I am writing to express my interest in your supervision at the [School of Law / International Studies], [University Name], for the [Intake Term] [LL.M. / Master\'s / PhD] intake ([CSC / University Scholarship / Self-funded]).

I hold a [LL.B. / B.A. / Master's] in [Law / International Relations / Political Science] from [Your Home University] (GPA: [Your GPA/Scale]). Reading your publication "[Article or Book Title]" ([Year]) strongly informed my interest in [Topic, e.g., cross-border arbitration / international trade law / Asia-Pacific diplomacy].

My tentative research topic explores [1-sentence research question], drawing on [Methodology, e.g., comparative treaty analysis / qualitative case studies]. I would be grateful to know whether you plan to supervise international students in [English / Chinese] for [Intake Year] and whether my topic fits your department's focus.

My CV and a brief research outline are attached. Thank you very much for your time.

Respectfully,
[Your Full Name]
[Your Home University / Country]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级[法学/国际关系][硕士/博士]导师咨询 – [具体议题] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是[您的姓名]，毕业于[毕业院校][法学/国际关系/政治学]专业（GPA：[成绩/满分]），计划申请贵校[法学院/国际关系学院][入学年份]级[LL.M./硕士/博士]项目（[CSC / 校级奖学金 / 自费]）。

阅读您[年份]年的著作/论文“[文章或专著标题]”后，我对[跨境仲裁 / 国际贸易法 / 亚太区域外交]议题产生了深入思考。我初步拟定的研究问题聚焦于“[一句话研究问题]”，计划采用[比较法/条约文本分析/案例研究]方法。

想向您礼貌咨询：[入学年份]学年您是否招收国际[硕士/博士]生，以及是否支持[全英文/中文]论文指导？随信附上个人简历与简短研究设想，诚盼指教！

此致
敬礼！

[您的姓名]
[国家 / 毕业院校]
[联系邮箱]`,
    },
  },
  {
    id: 'design-media',
    shortLabel: { en: 'Design / Media', zh: '设计 / 传媒' },
    label: { en: 'Design, Film & Media Studies', zh: '艺术设计、影视与新闻传播' },
    degreeFocus: { en: 'MFA / Master / PhD · Portfolio & Research', zh: '艺术硕士 / 硕士 / 博士' },
    attachmentHint: {
      en: 'Attach: CV + compressed PDF portfolio (<10 MB) or stable Behance/Vimeo link',
      zh: '建议附件：简历 + 压缩版作品集 PDF（<10 MB）或稳定的在线作品集链接',
    },
    en: {
      subject: 'Prospective [MFA / Master\'s / PhD] Applicant ([Intake Year]) – [Design/Media Focus] – [Your Name]',
      body: `Dear Professor [Professor Last Name],

I am writing to respectfully inquire about joining your studio or research group at the [School of Design / Journalism & Communication], [University Name], for [Intake Term] ([CSC / University Scholarship / Self-funded]).

I hold a [Current Degree] in [Graphic Design / Industrial Design / Media / Communication] from [Your Home University] (GPA: [Your GPA/Scale]). I admire your work on "[Exhibition, Film, or Paper Title]" ([Year]), particularly its perspective on [Specific Area, e.g., interactive heritage design / digital storytelling / human-centered UX].

My portfolio explores [Brief Theme] using [Tools/Mediums, e.g., Figma, Blender, Adobe Suite, qualitative audience research]. You can view selected works at [Portfolio URL] (and a compressed PDF extract is attached). Could you kindly confirm whether you are supervising international students in [English / Chinese] for [Intake Year]?

Thank you very much for your time and creative inspiration.

Best regards,
[Your Full Name]
[Portfolio URL]
[Email Address]`,
    },
    zh: {
      subject: '[入学年份]级[设计/传媒][硕士/博士]导师咨询 – [研究/创作方向] – [您的姓名]',
      body: `尊敬的[导师姓氏]教授：

您好！我是[您的姓名]，[毕业院校][视觉传达/工业设计/新闻传播/新媒体]专业[学士/硕士]（GPA：[成绩/满分]），计划申请贵校[设计/新闻传播学院][入学年份]级[MFA/学术硕士/博士]项目（[CSC / 校级奖学金 / 自费]）。

我非常欣赏您[年份]年的代表作品/论文“[展览/影片/论文名称]”，尤其对您在[交互式文化遗产设计 / 数字叙事 / 以人为本体验设计]方面的探索印象深刻。我的个人作品集围绕[创作主题]展开，主要使用[Figma / Blender / Adobe / 质性研究等]工具。

想礼貌询问您[入学年份]学年是否招收国际[硕士/博士]生，以及是否支持[全英文/中文]指导？随信附上个人简历与压缩版作品集摘要（在线链接：[作品集网址]），期待您的回复！

此致
敬礼！

[您的姓名]
[作品集链接]
[联系邮箱]`,
    },
  },
]


export const CSCA_PREP_FAMILIES: readonly CscaPrepFamily[] = [
  {
    id: 'engineering-cs',
    label: {
      en: 'Engineering, CS & AI',
      zh: '工学、计算机与人工智能',
    },
    englishSubjects: [
      { en: 'Mathematics (English paper)', zh: '数学（英文卷）' },
      { en: 'Physics (English paper)', zh: '物理（英文卷）' },
    ],
    chineseSubjects: [
      { en: 'Professional Chinese (STEM paper)', zh: '专业中文（理工科卷）' },
      { en: 'Mathematics (Chinese paper)', zh: '数学（中文卷）' },
      { en: 'Physics (Chinese paper)', zh: '物理（中文卷）' },
    ],
    optionalOrCheck: {
      en: 'Check whether your specific department (e.g., Automation, Biomedical Eng., or New Energy) also requests Chemistry.',
      zh: '请向目标学院确认部分交叉专业（如自动化、生物医学工程、新能源）是否同时要求化学成绩。',
    },
    focusTopics: [
      { en: 'Functions, calculus foundations, vectors, probability & algebra', zh: '函数、微积分基础、向量、概率与代数' },
      { en: 'Mechanics, electromagnetism, waves & basic thermodynamics', zh: '力学、电磁学、波动与基础热力学' },
      { en: 'Technical Chinese reading comprehension (Chinese-taught only)', zh: '科技汉语专业阅读理解（仅中文授课项目）' },
    ],
    prepNote: {
      en: 'Prioritize timed problem-solving in Mathematics and Physics before practicing the official exam interface. Confirm exact subject codes on your target university .edu.cn brochure.',
      zh: '优先强化数学与物理的限时解题训练，再熟悉机考/线上监考界面；报名前务必核对目标高校 .edu.cn 简章要求的具体科目代码。',
    },
    exemptionNote: {
      en: 'Fully English-taught programs generally do not require the Professional Chinese paper, but still require Mathematics and track science papers.',
      zh: '全英文授课项目通常免考“专业中文”，但仍需提交数学及对应理科科目成绩。',
    },
    timeline: [
      {
        window: { en: '12–16 weeks before target test window', zh: '目标考期前 12–16 周' },
        title: { en: 'Confirm required subjects & baseline test', zh: '核对目标科目并做摸底测评' },
        action: { en: 'Check campuschina.org and target .edu.cn brochures for exact paper codes and test language.', zh: '核查 campuschina.org 与目标高校简章确认科目组合与考试语种。' },
      },
      {
        window: { en: '8–12 weeks out', zh: '考前 8–12 周' },
        title: { en: 'Core concept review (Math + Physics)', zh: '数学与物理核心模块复习' },
        action: { en: 'Close high-school gaps in mechanics, electricity, functions, and probability.', zh: '查漏补缺高中阶段力学、电学、函数与概率统计模块。' },
      },
      {
        window: { en: '4–8 weeks out', zh: '考前 4–8 周' },
        title: { en: 'Timed mixed drills + Chinese terminology', zh: '限时综合刷题与专业术语积累' },
        action: { en: 'Build pacing under exam timing; add STEM Chinese reading if applying to Chinese-taught tracks.', zh: '提升答题速度；中文授课申请者同步强化理工专业汉语阅读。' },
      },
      {
        window: { en: 'Final 2–4 weeks', zh: '考前 2–4 周' },
        title: { en: 'Registration check & mock conditions', zh: '核验准考信息与全真模拟' },
        action: { en: 'Verify passport ID, photo rules, device/network setup (if remote), and official score delivery window.', zh: '核对护照证件、电子照片、设备网络环境及成绩单寄送周期。' },
      },
    ],
  },
  {
    id: 'science-math-physics',
    label: {
      en: 'Pure Science, Math & Physics',
      zh: '理科基础（数学 / 物理）',
    },
    englishSubjects: [
      { en: 'Mathematics (English paper)', zh: '数学（英文卷）' },
      { en: 'Physics (English paper)', zh: '物理（英文卷）' },
    ],
    chineseSubjects: [
      { en: 'Professional Chinese (STEM paper)', zh: '专业中文（理工科卷）' },
      { en: 'Mathematics (Chinese paper)', zh: '数学（中文卷）' },
      { en: 'Physics (Chinese paper)', zh: '物理（中文卷）' },
    ],
    optionalOrCheck: {
      en: 'Applied Chemistry, Astronomy, or Atmospheric Science tracks may require Chemistry in addition to or instead of Physics.',
      zh: '应用化学、天文或大气科学等方向可能要求加考或改考化学，请以官网最新简章为准。',
    },
    focusTopics: [
      { en: 'Algebraic manipulation, trigonometry, analytic geometry & sequences', zh: '代数运算、三角函数、解析几何与数列' },
      { en: 'Classical mechanics, fields, optics & introductory modern physics', zh: '经典力学、场论基础、光学与近代物理入门' },
      { en: 'Structured proof/derivation reading in Chinese (Chinese-taught only)', zh: '中文数理表述与推导阅读（仅中文授课）' },
    ],
    prepNote: {
      en: 'Top research universities often evaluate Mathematics heavily for pure science admissions. Aim for accuracy first, then speed.',
      zh: '研究型高校理学专业高度看重数学单科表现，复习时建议先保证基础题正确率，再提升综合题速度。',
    },
    exemptionNote: {
      en: 'CSC undergraduate applicants must check both scholarship-level and university-level CSCA requirements before registration closes.',
      zh: 'CSC 本科奖学金申请人须同时核查国家奖学金与目标高校两层级的 CSCA 科目要求。',
    },
    timeline: [
      {
        window: { en: '12–16 weeks before target test window', zh: '目标考期前 12–16 周' },
        title: { en: 'Syllabus alignment', zh: '对照考纲梳理薄弱章节' },
        action: { en: 'Map your high-school curriculum (A-Level, IB, AP, or national) to CSCA Math & Physics topics.', zh: '将自身高中课程体系（A-Level / IB / AP / 本国高考）与 CSCA 考纲逐项映射。' },
      },
      {
        window: { en: '8–12 weeks out', zh: '考前 8–12 周' },
        title: { en: 'Math depth & derivation practice', zh: '数学深度与公式推导训练' },
        action: { en: 'Practice multi-step geometry, functions, and probability problems without relying solely on memorized shortcuts.', zh: '重点强化几何、函数与概率综合题，减少对死记硬背的依赖。' },
      },
      {
        window: { en: '4–8 weeks out', zh: '考前 4–8 周' },
        title: { en: 'Physics problem sets', zh: '物理综合专题突破' },
        action: { en: 'Drill units, vector decomposition, circuits, and wave interference questions under strict timing.', zh: '针对受力分析、电路与光学干涉等高频题型进行限时强化。' },
      },
      {
        window: { en: 'Final 2–4 weeks', zh: '考前 2–4 周' },
        title: { en: 'Error log & official session check', zh: '错题复盘与官方考期核对' },
        action: { en: 'Review recurring mistakes and confirm exact test release notices on campuschina.org.', zh: '集中复盘错题本，并关注 campuschina.org 公布的正式考期通知。' },
      },
    ],
  },
  {
    id: 'medicine-life',
    label: {
      en: 'Clinical Medicine, MBBS & Pharmacy',
      zh: '临床医学、MBBS 与药学',
    },
    englishSubjects: [
      { en: 'Mathematics (English paper)', zh: '数学（英文卷）' },
      { en: 'Chemistry (English paper)', zh: '化学（英文卷）' },
    ],
    chineseSubjects: [
      { en: 'Professional Chinese (STEM paper)', zh: '专业中文（理工科卷）' },
      { en: 'Mathematics (Chinese paper)', zh: '数学（中文卷）' },
      { en: 'Chemistry (Chinese paper)', zh: '化学（中文卷）' },
    ],
    optionalOrCheck: {
      en: 'Some medical schools also request Physics or Biology-equivalent high-school transcripts / interviews alongside CSCA.',
      zh: '部分医学院除 CSCA 外还可能审核物理或高中生物成绩并安排线上面试。',
    },
    focusTopics: [
      { en: 'General & inorganic chemistry, stoichiometry, equilibrium & acid-base', zh: '普通与无机化学、化学计量、化学平衡与酸碱反应' },
      { en: 'Introductory organic chemistry functional groups & reactions', zh: '基础有机化学官能团与常见反应' },
      { en: 'Core mathematics: functions, logarithms, statistics & probability', zh: '基础数学：函数、指数对数、统计与概率' },
    ],
    prepNote: {
      en: 'Chemistry is the defining science paper for Medicine and Pharmacy. Start organic nomenclature and chemical equilibrium early, and separately verify home-country medical council recognition for MBBS.',
      zh: '化学是医学与药学类的核心科目，建议尽早攻克平衡计算与有机命名；MBBS 申请人另须核查本国医学委员会认证名单。',
    },
    exemptionNote: {
      en: 'Even for English-taught MBBS, remember universities typically enforce separate HSK graduation requirements before clinical internships.',
      zh: '即便英文授课 MBBS 入学可免考专业中文，毕业前及临床实习阶段仍通常设有独立的 HSK 等级门槛。',
    },
    timeline: [
      {
        window: { en: '12–16 weeks before target test window', zh: '目标考期前 12–16 周' },
        title: { en: 'Verify medical school & Chemistry rules', zh: '确认医学院要求与化学科目' },
        action: { en: 'Check whether your target university requires Physics in addition to Math + Chemistry.', zh: '核查目标医学院是否除数学和化学外额外要求物理。' },
      },
      {
        window: { en: '8–12 weeks out', zh: '考前 8–12 周' },
        title: { en: 'Chemistry foundations & stoichiometry', zh: '化学基础与计算专项' },
        action: { en: 'Master molar calculations, redox equations, thermodynamics, and solution equilibria.', zh: '夯实摩尔计算、氧化还原、反应热与溶液平衡基础。' },
      },
      {
        window: { en: '4–8 weeks out', zh: '考前 4–8 周' },
        title: { en: 'Organic chem + Math accuracy', zh: '有机基础与数学准确率提升' },
        action: { en: 'Review organic naming and functional groups alongside Math probability/statistics drills.', zh: '系统梳理有机官能团反应，并完成数学概率统计限时练习。' },
      },
      {
        window: { en: 'Final 2–4 weeks', zh: '考前 2–4 周' },
        title: { en: 'Timed review & score upload readiness', zh: '全真模考与材料上传准备' },
        action: { en: 'Complete full timed sets and monitor campuschina.org for exact session and score release dates.', zh: '完成整套限时模考，关注 campuschina.org 官方考期与出分通知。' },
      },
    ],
  },
  {
    id: 'materials-chem',
    label: {
      en: 'Materials, Chemical & Energy',
      zh: '材料、化工与能源工程',
    },
    englishSubjects: [
      { en: 'Mathematics (English paper)', zh: '数学（英文卷）' },
      { en: 'Chemistry (English paper)', zh: '化学（英文卷）' },
      { en: 'Physics (frequently requested — check brochure)', zh: '物理（多所高校常见要求，请核对简章）' },
    ],
    chineseSubjects: [
      { en: 'Professional Chinese (STEM paper)', zh: '专业中文（理工科卷）' },
      { en: 'Mathematics (Chinese paper)', zh: '数学（中文卷）' },
      { en: 'Chemistry &/or Physics (Chinese paper)', zh: '化学及/或物理（中文卷）' },
    ],
    optionalOrCheck: {
      en: 'Top engineering schools may require BOTH Physics and Chemistry for Materials Science, Chemical Engineering, or Battery/Energy tracks.',
      zh: '头部工科院校的材料科学、化学工程或新能源方向可能要求同时提供物理与化学两门成绩。',
    },
    focusTopics: [
      { en: 'Chemical bonding, states of matter, kinetics & equilibrium', zh: '化学键、物质结构、反应速率与化学平衡' },
      { en: 'Thermodynamics, electricity & mechanics fundamentals', zh: '热力学基础、电学与力学核心概念' },
      { en: 'Functions, algebra, exponential/logarithmic calculations', zh: '函数、代数与指对数计算' },
    ],
    prepNote: {
      en: 'Plan extra lead time if your target major requests all three fundamental papers (Math + Physics + Chemistry).',
      zh: '若目标专业同时要求数学、物理、化学三科，建议至少提前 16 周启动分科复习。',
    },
    exemptionNote: {
      en: 'Exact subject combinations vary by university faculty — always save a screenshot or PDF of the official .edu.cn notice.',
      zh: '不同院校对“双科还是三科”规定不一，建议保存目标高校 .edu.cn 招生简章页面作为核验依据。',
    },
    timeline: [
      {
        window: { en: '12–16 weeks before target test window', zh: '目标考期前 12–16 周' },
        title: { en: 'Lock subject count (2 vs 3 papers)', zh: '锁定考试科目数量（2 科或 3 科）' },
        action: { en: 'Confirm whether both Physics and Chemistry are required by every school on your shortlist.', zh: '逐校确认目标清单是否均要求物理与化学同时参加。' },
      },
      {
        window: { en: '8–12 weeks out', zh: '考前 8–12 周' },
        title: { en: 'Build cross-subject foundations', zh: '搭建立体数理化基础框架' },
        action: { en: 'Pair thermodynamics/gas laws review across both Chemistry and Physics to save study time.', zh: '打通化学与物理中的热力学、气体定律与能量守恒知识点，提升效率。' },
      },
      {
        window: { en: '4–8 weeks out', zh: '考前 4–8 周' },
        title: { en: 'Timed multi-paper stamina', zh: '多科连续限时训练' },
        action: { en: 'Practice switching cleanly between Math calculations and Chemistry/Physics conceptual items.', zh: '适应数学与理化题目之间的切换节奏。' },
      },
      {
        window: { en: 'Final 2–4 weeks', zh: '考前 2–4 周' },
        title: { en: 'Formula sheet recall & portal check', zh: '高频公式回顾与官网考期确认' },
        action: { en: 'Drill units/conversions and re-check campuschina.org for officially announced exam windows.', zh: '核验单位换算细节，并关注 campuschina.org 最新考务公告。' },
      },
    ],
  },
  {
    id: 'economics-business',
    label: {
      en: 'Economics, Finance & Business',
      zh: '经济学、金融与工商管理',
    },
    englishSubjects: [
      { en: 'Mathematics (English paper)', zh: '数学（英文卷）' },
    ],
    chineseSubjects: [
      { en: 'Professional Chinese (Humanities/Arts paper)', zh: '专业中文（文科/商科卷）' },
      { en: 'Mathematics (Chinese paper)', zh: '数学（中文卷）' },
    ],
    optionalOrCheck: {
      en: 'Quantitative Finance, Financial Engineering, or Data Economics tracks may require higher Math thresholds or university interviews.',
      zh: '量化金融、金融工程或数据经济方向可能对数学单科有更高要求或附加院系面试。',
    },
    focusTopics: [
      { en: 'Functions, inequalities, sequences, probability & basic statistics', zh: '函数、不等式、数列、概率与基础统计' },
      { en: 'Reading data tables, growth rates & logical word problems', zh: '数据图表阅读、增长率计算与逻辑应用题' },
      { en: 'Business/humanities Chinese reading (Chinese-taught only)', zh: '文商科专业汉语阅读理解（仅中文授课）' },
    ],
    prepNote: {
      en: 'Because Mathematics carries the main academic weight for English-taught business majors, avoid careless arithmetic errors and practice word problems under strict time limits.',
      zh: '英文授课商科通常以数学为核心考试科目，复习重点在于减少计算失误、提高应用题与概率题得分率。',
    },
    exemptionNote: {
      en: 'Verify whether non-quantitative management majors at your target university waive Physics/Chemistry (most do) and check HSK rules for Chinese-taught tracks.',
      zh: '多数非量化管理专业不要求物理或化学；若申请中文授课项目，则需同步关注专业中文及 HSK 要求。',
    },
    timeline: [
      {
        window: { en: '12–16 weeks before target test window', zh: '目标考期前 12–16 周' },
        title: { en: 'Verify quantitative track rules', zh: '核查目标院校数学与语言要求' },
        action: { en: 'Check campuschina.org and business school brochures for Math-only vs. Professional Chinese requirements.', zh: '在 campuschina.org 与商学院简章中确认是否仅考数学或加考专业中文。' },
      },
      {
        window: { en: '8–12 weeks out', zh: '考前 8–12 周' },
        title: { en: 'Core Math & statistics refresh', zh: '数学核心函数与统计复习' },
        action: { en: 'Rebuild fluency in algebra, logarithms, combinatorics, and probability distributions.', zh: '巩固代数、对数、排列组合与基础概率计算。' },
      },
      {
        window: { en: '4–8 weeks out', zh: '考前 4–8 周' },
        title: { en: 'Word problems & Chinese comprehension', zh: '应用题训练与文科汉语阅读' },
        action: { en: 'Practice speed-reading charts and economic passages (add Humanities Chinese for Chinese-taught tracks).', zh: '提升图表与应用题审题速度；中文项目同步练习文科专业中文阅读。' },
      },
      {
        window: { en: 'Final 2–4 weeks', zh: '考前 2–4 周' },
        title: { en: 'Speed & accuracy mock runs', zh: '限时准确率冲刺与注册复核' },
        action: { en: 'Run timed Math mocks and confirm official test session release dates before finalizing applications.', zh: '进行限时模考并留意官方正式考期发布。' },
      },
    ],
  },
  {
    id: 'humanities-law-arts',
    label: {
      en: 'Humanities, Law, Chinese & Design',
      zh: '人文社科、法学、汉语言与设计',
    },
    englishSubjects: [
      { en: 'Mathematics (check target school — some arts/design waivers exist)', zh: '数学（请核对目标院校，部分艺术/设计专业可能存在豁免或替代考核）' },
    ],
    chineseSubjects: [
      { en: 'Professional Chinese (Humanities/Arts paper)', zh: '专业中文（文科卷）' },
      { en: 'Mathematics (verify if waived by target major)', zh: '数学（请核对目标专业是否要求或豁免）' },
    ],
    optionalOrCheck: {
      en: 'Design, Film, Architecture, and Fine Arts typically require a portfolio or creative test in addition to CSCA rules.',
      zh: '设计、影视、美术类专业除 CSCA 要求外，通常仍需提交作品集或参加院系专业加试。',
    },
    focusTopics: [
      { en: 'Academic Chinese reading comprehension & vocabulary (Chinese-taught)', zh: '人文社科汉语阅读理解与书面表达（中文授课）' },
      { en: 'Foundational reasoning & core Mathematics (where required)', zh: '基础逻辑与通用数学模块（按院校要求）' },
      { en: 'Portfolio, statement of purpose & interview readiness', zh: '作品集、个人陈述与面试准备' },
    ],
    prepNote: {
      en: 'Do not assume humanities or arts majors are completely exempt from CSCA for CSC undergraduate funding — confirm directly with your target university admissions office.',
      zh: '切勿假设文科或艺术类 CSC 本科申请人完全免考 CSCA——报名前务必向目标高校招生办核实当年具体科目清单。',
    },
    exemptionNote: {
      en: 'Applicants to Chinese Language majors presenting valid HSK 4+ scores may qualify for Professional Chinese exemptions at participating institutions (verify officially).',
      zh: '部分高校对持有有效 HSK 4 级及以上成绩的汉语言本科申请人设有专业中文免考政策，请以官网最新通知为准。',
    },
    timeline: [
      {
        window: { en: '12–16 weeks before target test window', zh: '目标考期前 12–16 周' },
        title: { en: 'Confirm CSCA + portfolio requirements', zh: '确认 CSCA 科目与作品集要求' },
        action: { en: 'Check campuschina.org and target .edu.cn notices for Humanities Chinese exemptions (e.g., HSK 4).', zh: '核查官网是否存在文科/汉语言专业 HSK 免考规则及作品集规范。' },
      },
      {
        window: { en: '8–12 weeks out', zh: '考前 8–12 周' },
        title: { en: 'Reading & portfolio draft', zh: '专业中文阅读与作品集初稿' },
        action: { en: 'Build academic Chinese reading fluency and outline core portfolio/writing samples.', zh: '积累人文社科词汇与阅读速度，同时推进作品集或写作样本。' },
      },
      {
        window: { en: '4–8 weeks out', zh: '考前 4–8 周' },
        title: { en: 'Core Math review (if required) + mock reading', zh: '基础数学复习（如需）与模拟阅读' },
        action: { en: 'Complete timed reading drills and refresh basic math reasoning where listed on your brochure.', zh: '进行限时阅读与基础数学题型巩固。' },
      },
      {
        window: { en: 'Final 2–4 weeks', zh: '考前 2–4 周' },
        title: { en: 'Finalize test notice & materials', zh: '核对考务公告与申请材料' },
        action: { en: 'Monitor campuschina.org for official session announcements and keep portfolio PDFs under size limits.', zh: '关注 campuschina.org 正式考期公告并整理符合大小限制的作品集 PDF。' },
      },
    ],
  },
]

export interface OutreachCscaUiCopy {
  quickJumpLabel: string
  jumpOutreach: string
  jumpCsca: string
  outreach: {
    badge: string
    title: string
    subtitle: string
    disciplineLabel: string
    langToggleLabel: string
    subjectLabel: string
    copySubject: string
    copyFullEmail: string
    copiedFeedback: string
    copyFailedFeedback: string
    placeholderTip: string
    cadenceHeading: string
    checklistHeading: string
    checklistProgress: string
  }
  csca: {
    badge: string
    title: string
    subtitle: string
    ruleNoticeTitle: string
    ruleNoticeBody: string
    datesDisclaimer: string
    majorFamilyLabel: string
    teachingLanguageLabel: string
    englishTrack: string
    chineseTrack: string
    requiredHeading: string
    checkDepartmentHeading: string
    focusTopicsHeading: string
    prepNoteHeading: string
    exemptionHeading: string
    timelineHeading: string
    officialSourceLabel: string
    cscGuideCta: string
  }
}

const EN_UI_COPY: OutreachCscaUiCopy = {
  quickJumpLabel: 'Additional applicant kits',
  jumpOutreach: '5. Professor Outreach Kit',
  jumpCsca: '6. CSCA 2026/27 Prep Guide',
  outreach: {
    badge: 'Tool 05 · 10 Disciplines · EN / ZH',
    title: 'Professor Acceptance Letter Outreach Kit',
    subtitle:
      'Pick your discipline, toggle English or Chinese, replace the bracketed [placeholders], and copy a concise cold email tailored for Chinese university supervisors.',
    disciplineLabel: 'Select discipline template (10 majors)',
    langToggleLabel: 'Template language',
    subjectLabel: 'Email subject line',
    copySubject: 'Copy subject',
    copyFullEmail: 'Copy full email',
    copiedFeedback: 'Copied!',
    copyFailedFeedback: 'Select text to copy',
    placeholderTip: 'Replace every [bracketed placeholder] before sending. Remove unused hints.',
    cadenceHeading: 'Follow-up cadence (Day 0 / Day 7 / Day 14)',
    checklistHeading: 'Supervisor-vetting checklist (tick before emailing)',
    checklistProgress: 'checked',
  },
  csca: {
    badge: 'Tool 06 · Undergraduate 2026/27',
    title: 'CSCA 2026/27 Exam Prep & Subject Mapping Guide',
    subtitle:
      'Explore typical CSCA subject combinations by major family, track your relative preparation window, and verify official CSC undergraduate rules before registering.',
    ruleNoticeTitle: 'Official CSC Undergraduate Rule Notice (2026/27 Cycle)',
    ruleNoticeBody:
      'The China Scholastic Competency Assessment (CSCA) held its first exam in December 2025 and is mandatory for CSC undergraduate (bachelor’s) applicants starting from the 2026/27 admission cycle. Master’s and PhD applicants do not take the CSCA.',
    datesDisclaimer:
      'Exact upcoming 2027 exam session dates and registration deadlines are NOT listed here because they are subject to official CSC / campuschina.org release.',
    majorFamilyLabel: '1. Select undergraduate major family',
    teachingLanguageLabel: '2. Teaching language',
    englishTrack: 'English-taught',
    chineseTrack: 'Chinese-taught',
    requiredHeading: 'Typical required / core papers',
    checkDepartmentHeading: 'Verify with target department',
    focusTopicsHeading: 'Key preparation focus areas',
    prepNoteHeading: 'Study priority note',
    exemptionHeading: 'Language & exemption note',
    timelineHeading: 'Relative preparation timeline (no fixed 2027 dates)',
    officialSourceLabel: 'Official source: campuschina.org',
    cscGuideCta: 'View CSC 2027 Deadlines & Rules',
  },
}

const ZH_UI_COPY: OutreachCscaUiCopy = {
  quickJumpLabel: '进阶申请工具',
  jumpOutreach: '5. 导师套磁信模板库',
  jumpCsca: '6. CSCA 2026/27 备考指南',
  outreach: {
    badge: '工具 05 · 10 大学科 · 中英双语',
    title: '导师预接收函套磁信工具包',
    subtitle:
      '选择目标学科，切换中/英文版本，替换方括号 [占位符]，一键复制结构清晰、精简得体的中国高校导师联系邮件。',
    disciplineLabel: '选择学科模板（共 10 个方向）',
    langToggleLabel: '模板语言',
    subjectLabel: '邮件主题',
    copySubject: '复制主题',
    copyFullEmail: '一键复制全文',
    copiedFeedback: '已复制！',
    copyFailedFeedback: '请手动选中复制',
    placeholderTip: '发送前请务必替换所有 [方括号占位符]，删除未使用的提示词。',
    cadenceHeading: '跟进节奏建议（第 0 / 7 / 14 天）',
    checklistHeading: '联系前导师核验清单（勾选确认）',
    checklistProgress: '项已核验',
  },
  csca: {
    badge: '工具 06 · 本科 2026/27 申请季',
    title: 'CSCA 2026/27 备考与科目映射指南',
    subtitle:
      '按本科专业大类查看常见 CSCA 考试科目组合、相对备考时间轴，并在报名前核对 CSC 官方本科必考规则。',
    ruleNoticeTitle: 'CSC 本科必考规则提示（2026/27 申请季起）',
    ruleNoticeBody:
      '来华留学本科入学学业水平测试（CSCA）首次考试于 2025 年 12 月举行，自 2026/27 申请季起对申请中国政府奖学金（CSC）本科项目的学生实行必考要求。硕士及博士申请人无需参加 CSCA。',
    datesDisclaimer:
      '2027 年具体考试场次与报名截止日期目前以 CSC / campuschina.org 官方最新公告为准，本站不虚构未公布的精确日期。',
    majorFamilyLabel: '1. 选择本科专业大类',
    teachingLanguageLabel: '2. 授课语言',
    englishTrack: '英文授课',
    chineseTrack: '中文授课',
    requiredHeading: '常见必考 / 核心科目',
    checkDepartmentHeading: '需向目标院系二次核实',
    focusTopicsHeading: '核心复习考点',
    prepNoteHeading: '备考优先级建议',
    exemptionHeading: '语种与免考说明',
    timelineHeading: '相对备考时间轴（不含未公布固定日期）',
    officialSourceLabel: '官方信息源：campuschina.org',
    cscGuideCta: '查看 CSC 2027 截止时间与规则',
  },
}

export function getOutreachCscaUiCopy(locale: LaunchLocale): OutreachCscaUiCopy {
  if (locale === 'zh') return ZH_UI_COPY
  if (locale === 'ru') {
    return {
      ...EN_UI_COPY,
      quickJumpLabel: 'Дополнительные инструменты',
      jumpOutreach: '5. Письма профессорам',
      jumpCsca: '6. Подготовка к CSCA 2026/27',
      outreach: {
        ...EN_UI_COPY.outreach,
        copySubject: 'Копировать тему',
        copyFullEmail: 'Копировать письмо',
        copiedFeedback: 'Скопировано!',
      },
      csca: {
        ...EN_UI_COPY.csca,
        officialSourceLabel: 'Официальный источник: campuschina.org',
      },
    }
  }
  if (locale === 'de') {
    return {
      ...EN_UI_COPY,
      quickJumpLabel: 'Weitere Bewerbungstools',
      jumpOutreach: '5. Professoren-Anschreiben',
      jumpCsca: '6. CSCA 2026/27 Guide',
      outreach: {
        ...EN_UI_COPY.outreach,
        copySubject: 'Betreff kopieren',
        copyFullEmail: 'E-Mail kopieren',
        copiedFeedback: 'Kopiert!',
      },
      csca: {
        ...EN_UI_COPY.csca,
        officialSourceLabel: 'Offizielle Quelle: campuschina.org',
      },
    }
  }
  if (locale === 'fr') {
    return {
      ...EN_UI_COPY,
      quickJumpLabel: 'Outils complémentaires',
      jumpOutreach: '5. Kit emails professeurs',
      jumpCsca: '6. Guide CSCA 2026/27',
      outreach: {
        ...EN_UI_COPY.outreach,
        copySubject: 'Copier l’objet',
        copyFullEmail: 'Copier l’email',
        copiedFeedback: 'Copié !',
      },
      csca: {
        ...EN_UI_COPY.csca,
        officialSourceLabel: 'Source officielle : campuschina.org',
      },
    }
  }
  if (locale === 'es') {
    return {
      ...EN_UI_COPY,
      quickJumpLabel: 'Herramientas adicionales',
      jumpOutreach: '5. Kit de correos a profesores',
      jumpCsca: '6. Guía CSCA 2026/27',
      outreach: {
        ...EN_UI_COPY.outreach,
        copySubject: 'Copiar asunto',
        copyFullEmail: 'Copiar correo',
        copiedFeedback: '¡Copiado!',
      },
      csca: {
        ...EN_UI_COPY.csca,
        officialSourceLabel: 'Fuente oficial: campuschina.org',
      },
    }
  }
  return EN_UI_COPY
}
