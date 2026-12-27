# 申请案例库与转化统计

## 从学生的问题到可验证的结果

公开入口为 `/{en|zh|ru}/cases`。首页快捷入口、指南和页脚均可进入。德、法、西语入口标明英文，暂不把未翻译内容作为独立语言页面收录。

案例使用虚构情境，申请条件、金额和日期来自学校或主管机构公开资料。学生可以核对出处、试算费用，再进入 AI Match。匹配页核对案例编号、语言、日期和原始条件后，显示可编辑的学位、授课语言、学科及适用的专业范围。默认可以优先展示案例学校中符合条件且已核验的结果，学生可取消。该排序不会放宽条件、增加匹配数量或保证示例学校出现。

费用计算器默认不发送个人数据。只有学生主动选择带入年学费上限，才通过当前页面内存把该值交给同站匹配表单，限次、短时有效。刷新、另开页面或超时后须重新输入。不能把总预算当学费，也不能把试算值放进网址、渠道参数或增长统计。

[渠道素材](materials/channels.html)按 8 个问题、3 种语言和 6 个渠道生成文案草稿和跟踪链接。到达复核时间后先复核早期截止批次，再刷新素材。可在[离线回放](materials/index.html)查看 5 条历史流程和 38 张历史截图。两个文件都归入文档区，不进入搜索索引。真实用户档案及其分享链接不可自动公开成案例。

[首次实测](qa-2026-12-25/README.md)、[招生数据复测](qa-2026-12-25/admissions-2027.md)及[本轮发布验收](qa-2026-12-27/README.md)按日期分别保存。

| 测试主题 | 英文页面路径 |
| --- | --- |
| 东华硕士的三个时间节点 | `/en/cases/donghua-masters-deadlines-2027` |
| CSC Type B 三校申请顺序 | `/en/cases/csc-type-b-university-steps-2027` |
| 西安交大与浙大医学预算 | `/en/cases/mbbs-tuition-xian-zhejiang-2027` |
| 东华英语授课证明 | `/en/cases/donghua-english-medium-proof-2027` |
| 江苏大学会计硕士首年预算 | `/en/cases/jiangsu-accounting-first-year-cost` |
| 西安交大汉语授课博士申请 | `/en/cases/xjtu-chinese-doctorate-requirements-2027` |
| 西北工业大学英语授课计算机博士 | `/en/cases/npu-english-computer-science-phd-2027` |
| 中国计量大学和西北工业大学计算机本科学费 | `/en/cases/computer-science-bachelor-tuition-cjlu-npu-2027` |

## 发布与维护

1. 在 [案例目录](../../src/lib/cases/catalog.ts) 增加一条记录，保留稳定的英文 slug。所有段落需提供英、中、俄三个版本。不要使用实际学生的私人申请材料或冒充真实录取案例。
2. 逐条对照本申请周期的校方原文。每个事实的 `source` 对应 `sources` 数组中从 0 开始的下标，填写具体简章网址，明确费用周期、包含项目与未确认条件。若简章冲突，在 `caution` 中解释差异。
3. `reviewed` 是人工核验日期，`cutoff` 是单个申请通道的截止日，`validThrough` 是本案例的最后展示日。使用上海时区。单个通道过期后展示截止提示。整篇过期后，原链接带提示和 noindex，转入往期列表，并从案例发现数据中移除。复核时不得只更新日期。
4. `filters` 配置实际可用的学位、语言和学科。确认详情页按钮打开可编辑的筛选表单，检查结果是否确实匹配预设意图。扩展条件时同步调整匹配页参数解析。
   对应具体专业时可选填 `programScope`。预设名称规则在 [program-scope.ts](../../src/lib/cases/program-scope.ts)，后端在排序和统计之前应用。它只判断名称和项目路径中的关键词，可能漏掉别称，不能替代专业资格审查。扩大到整个学科会保留其余筛选条件。
5. 服务端输出文章、面包屑、证据链接、canonical 和语言互链。索引、站点地图、`llms.txt` 与 `llms-full.txt` 共用案例数据。发布后刷新站点地图和摘要缓存，确认公开域名可访问。搜索引擎收录和 AI 引用须另行验证。

## 追踪一条推广链接

发布后，可在获准推广的渠道使用带参数的案例链接，例如

```text
https://studyinchinaatlas.com/en/cases/donghua-masters-deadlines-2027?utm_source=linkedin&utm_medium=organic_social&utm_campaign=masters_2027
https://studyinchinaatlas.com/en/cases/csc-type-b-university-steps-2027?utm_source=facebook&utm_medium=organic_social&utm_campaign=csc_2027
```

UTM 是入口链接的渠道标签，用于区分主动推广。不要给站内链接添加渠道参数，不要在参数中放姓名、邮箱或账号。首次有 UTM 时按标签识别，否则将来源域名归到预设渠道。ChatGPT 跳转可以通过 `utm_source=chatgpt.com` 或对应来源域名识别。来源未知或被浏览器移除时可能显示 direct。自填的标签可被伪造，不可据此证明某个 AI 系统引用了页面。

[允许的标签与事件](../../src/lib/growth/schema.ts)含通用活动 `cases`、`cases_2027`、`first_cohort_14d` 和主题活动 `csc_2027`、`masters_2027`、`mbbs_2027`、`cs_phd_2027`、`cs_bachelor_2027`、`university_2027`。未知标签归入 other。新增重点落地页时只在[公开路径白名单](../../src/lib/growth/entries.ts)登记固定编号，不保存完整请求网址、搜索词、简历或联系方式。

## 管理员如何读数

在 `/admin` 登录后进入「来源与转化」或打开 `/admin/growth`。页面可查看最近 1、7、30 或 90 天，默认 30 天。管理员查询接口为 `GET /api/admin/growth?days=30`。它只返回聚合数据，按首次来源或来源、媒介、推广活动与案例分组，不返回个人明细。

先看「来源与重点页面」，再按首次语言、活动或媒介复核。转化表只包括窗口内有首访的会话，重复操作只计一次，跨设备无法拼接。转化分子要求同次访问出现分母对应的行为，不要求事件到达顺序。分母为零时显示“—”。只有部分行为的会话可能出现在阶段计数中，但不进入转化表。

同次访问获得已核验结果并收藏或比较，可作为初选信号。此类访问中另有 `source_open` 或 `official_open`，说明有人点击了来源，无法确定是否查看了同一项目、更不能推断已申请。没有合适结果时把 `match_empty` 与请求失败 `match_failed` 分开排查，重试成功后不计入本期仍无结果或仍失败。

| 阶段 | 判定口径 |
| --- | --- |
| 访客 | `visit` 为标签页内的一次统计会话。关闭标签页或连续 30 分钟无活动后重新计数。不是独立人数 |
| 阅读与查证 | `cases_view` 访问案例库，`case_view` 访问已发布的详情，`source_open` 点击大学来源 |
| 匹配 | `case_match_click` 点击案例匹配按钮，`match_start` 发出查询，`match_complete` 成功返回，`match_with_results` 匹配数大于零，单有近似建议不计 |
| 已核验匹配 | `match_verified` 要求匹配引擎返回的 confirmed 大于零。只有待查项目时不计。它不代表录取或奖学金资格已确认 |
| 案例激活 | 同一窗口、同一会话及同一案例同时出现查看、从案例点击匹配和获得匹配结果。按交集统计，不要求事件到达顺序。激活率为这些会话数除以查看案例的会话数 |
| 后续行动 | `program_view` 打开项目详情或匹配详情，`save` 收藏或加入清单，`compare` 比较至少两项，`sign_in` 完成登录 |
| 价格与意向 | `pricing_view` 查看价格页或付费弹窗，`coverage_check` 检查适用批次，`single_interest` 或 `season_interest` 选择咨询 |
| 实收咨询 | `contact_start` 尝试发送，`contact_failed` 失败。接口确认接收才计 `contact_submitted`，其中的套餐咨询计 `plan_inquiry`，不等同于已读、已回复或付费 |
| 结账 | `checkout_start` 尝试发起结账，`checkout_auth` 需要登录，`checkout_ready` 页面就绪，`checkout_pending` 权益待确认，`checkout_failed` 发起失败 |
| 已付款 | 仅确认签名有效、成功入账、金额为正且关联到结账的支付。正式环境为 `purchase`，测试为 `purchase_test`。一次会话多笔付款按一个会话计，退款不会抵消历史行为 |

同一会话的后续行为归到最近查看的案例。跨案例会话在每一行可各计一次，全站和来源汇总另做去重。案例行的 visit 仅表示直接以此案例开始的会话，不用它作案例激活率分母。看板不提供真实营收。付款和退款核对应读账本。

## 运行条件与验证

- 使用现有 `TURSO_DATABASE_URL` 和 `TURSO_AUTH_TOKEN`，首次访问自动创建独立的 `growth_events` 和 `growth_checkouts` 表；需要建表、索引和读写权限。未配置存储的本地开发使用进程内 SQLite，重启后清空。生产环境没有内存回退，存储未配置时接口返回 503。
- 管理端沿用 `ADMIN_ACCESS_TOKEN` 与 `ADMIN_SESSION_SECRET`。分布式限流复用 Upstash 和 `RATE_LIMIT_SALT`，无配置则使用进程内限流。不要把这些配置放入浏览器或仓库。
- 事件只带随机会话标识、渠道标签、语言、案例、落地页类别、重点页面编号和事件名。库中使用会话标识摘要，支付关联仅保存结账编号摘要。90 天滚动统计，24 小时结账关联，写入时定期清理旧记录。禁用存储、DNT、GPC、拦截请求、网络失败和超时均可能造成少计。上述设置仅针对本次新增的站内统计。
- 付款回调与结账的统计写入在后台完成。统计服务不可用不应阻断账本和结账，回跳 URL 不能确认成交。未连接真实支付环境时，以案例激活和使用行为评估第一轮效果。
- 生产环境未满足正式收款条件时仅接受咨询。查看 `/admin/growth` 配置提示，邮件接收依赖有效收件地址。缺少邮件配置时，仅在生产环境已配置加密密钥和持久存储的条件下，管理员才可从 `/admin/inbox` 查收站内备份。站内记录最长保留 30 天，可提前删除。不能把邮件正文、联系方式或完整咨询内容写进统计表。
- 本地预览建议使用 `http://localhost:3151`。开发服务如用 IP 直接访问，现有匹配服务的来源检查可能因 Next.js 内部将地址规范化为 localhost 而拒绝请求。

```sh
npm run dev -- --hostname 127.0.0.1 --port 3151
npm test -- application-cases growth-client growth-server growth-dashboard seo-geo-llms seo-locales collections-seo
npm run typecheck
node node_modules/tsx/dist/cli.mjs scripts/prepare-case-materials.ts --check
npm run build
```

发布后的首轮检查应包含带推广标签进入案例、打开原始简章、执行一次匹配并获得结果、检查管理员分组，以及用测试付款确认正式付款列不增长。再用不含品牌名的学生问题独立记录搜索可见性，分开比较被引用、带来访问和产生激活这三件事。
