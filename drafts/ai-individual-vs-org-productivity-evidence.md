---
title: 证据清单：企业 AI「个体提效、组织不提效」
date: 2026-10-20
status: research
tags: [AI, 生产率, 证据清单]
note: 研究素材，非文章稿。所有条目区分「一手已核验」与「推断/二手」。
---

# 证据清单：企业 AI「个体提效、组织不提效」

> **证据分级约定**
> - **【A｜一手已核验】** 我本人打开原始 PDF／机构官网／期刊页，数字与表述逐字取自原文。
> - **【B｜一手但未逐字核】** 原始出处确定、内容经权威转述或多源交叉，但我未打开全文核对逐字表述。
> - **【C｜推断】** 我的推论，或由多个 A 级事实推出的判断，非原文结论。
> - 每条都写明 **sample / method / caveat**，避免「一个数字打天下」。

---

## 一、MIT NANDA《The GenAI Divide: State of AI in Business 2025》

### 1.1 核心发现：95% 的组织「零回报」

- **结论**：在企业生成式 AI 上投入 300–400 亿美元后，报告称 95% 的组织未获得可测回报，仅 5% 的集成式试点在创造数百万美元价值。
- **原文短引**：
  > "Despite $30–40 billion in enterprise investment into GenAI, this report uncovers a surprising result in that **95% of organizations are getting zero return**. … Just 5% of integrated AI pilots are extracting millions in value, while the vast majority remain stuck with no measurable P&L impact."
  > "The 95% failure rate for enterprise AI solutions represents the clearest manifestation of the GenAI Divide."
- **来源**：*The GenAI Divide: State of AI in Business 2025*（MIT NANDA），作者 Aditya Challapally、Chris Pease、Ramesh Raskar、Pradyumna Chari
  - 全文 PDF（镜像）：https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf
  - 另一镜像：https://www.unique.ai/hubfs/white_papers_and_downloadable_material/v0.1_State_of_AI_in_Business_2025_Report.pdf
  - 项目主页（MIT Media Lab）：https://www.media.mit.edu/projects/mit-nanda/overview/ ｜ https://nanda.media.mit.edu/
- **发表时间**：2025 年 7 月（研究期 2025 年 1–6 月）；封面标注 "Preliminary Findings"
- **样本/方法**：系统梳理 **300+ 公开披露的企业 AI 项目** + **52 家机构的结构化访谈** + **153 位高管的问卷**（在四场行业会议上收集）
- **可信度**：**【A】数字取自原文**。但**不是同行评议研究**，是项目组的初步调研。
- **Caveat（务必带上）**：
  1. 报告自陈："These figures are **directionally accurate based on individual interviews rather than official company reporting**. Sample sizes vary by category, and success definitions may differ across organizations."
  2. 「成功」的定义是"用户或高管认为带来显著且持续的生产率/损益影响"，主观裁量空间大。
  3. 观察窗口仅 6 个月（"Six month observation period may be insufficient to fully assess 'successful deployment'"）。
  4. **报告自身有内部数字冲突**（我逐页比对发现）：执行摘要写 "Only 2 of 8 major sectors show meaningful structural change"，正文 3 章写 "Seven of nine sectors show little structural change"，而展板只列 8 个行业；预算占比在 3.4 节 takeaway 写 "50% of GenAI budgets go to sales and marketing"，正文写 "approximately 70 percent"。→ 引用时只用执行摘要口径并注明。
  5. NANDA = Networked Agents And Decentralized Architecture，是 MIT Media Lab 里做 agent 基础设施（MCP / A2A）的项目。报告的处方（"learning-capable systems"、agentic）与其自身技术主张高度一致，存在**利益一致偏差**。

### 1.2 「个体提效、组织不提效」——报告里最直接的一句话

- **结论**：消费级 AI 工具（ChatGPT/Copilot）在个体层广泛使用，但主要提升个人生产率而非损益表现。
- **原文短引**（这段是本论点最锋利的引文之一）：
  > "Tools like ChatGPT and Copilot are widely adopted. Over 80 percent of organizations have explored or piloted them, and nearly 40 percent report deployment. But **these tools primarily enhance individual productivity, not P&L performance.** Meanwhile, enterprise grade systems, custom or vendor sold, are being quietly rejected. Sixty percent of organizations evaluated such tools, but only 20 percent reached pilot stage and just 5 percent reached production."
- **来源/时间/样本**：同上（2025-07）

### 1.3 失败机制：不是模型质量，是「学习缺口」（learning gap）

- **结论**：规模化受阻的首要原因不是基础设施、监管或人才，而是工具不记忆、不学习、不适配工作流。
- **原文短引**：
  > "The core barrier to scaling is not infrastructure, regulation, or talent. **It is learning.** Most GenAI systems do not retain feedback, adapt to context, or improve over time."
  > 一线用户抱怨原话："It doesn't learn from our feedback." / "Too much manual context required each time." / "Can't customize it to our specific workflows." / "Breaks in edge cases and doesn't adapt."
  > 对人的信任边界："AI has already won the war for simple work—70% prefer AI for drafting emails, 65% for basic analysis. But for anything complex or long term, **humans dominate by 9-to-1 margins.**"
- **来源/时间/样本**：同上；52 家机构访谈 + 高管/一线双问卷
- **Caveat**：障碍打分是「出现频率」的主观 1–10 评分，报告自己注明 "reflect reported frequency rather than objective measurement of barrier impact"。

### 1.4 投资偏置：钱去了前台，ROI 在后台

- **结论**：预算偏向可见的前台（销售/营销），高 ROI 的后台自动化反而缺钱；这是「可归因性」偏差，不是价值偏差。
- **关键数据**：
  - 约 50%（正文另一处说 70%）的 GenAI 预算流向销售与营销；
  - 后台收益案例：BPO 替代 **每年 200 万–1000 万美元**；外部创意/内容支出 **降 30%**；金融服务外包风控 **年省 100 万美元**；前台：线索资格判定速度 **快 40%**、客户留存 **+10%**；
  - 报告原话："these gains came **without material workforce reduction**. Tools accelerated work, but did not change team structures or budgets."
- **Caveat**：企业无法真实核算 GenAI 支出，这些是让高管「假设分配 100 美元」得出的**假想配置**，报告自称 sub-category 拆分 "directional at best"。

### 1.5 buy vs build：外部合作部署成功率约为内部自建的 2 倍

- **关键数据**：战略合作/外部采购 **66%** 的部署成功率，内部自建 **33%**；"pilots built via strategic partnerships were **2x as likely** to reach full deployment"；外部工具的**员工使用率接近翻倍**。
- **Caveat（报告自己写的，非常重要）**：
  > "The correlation between external partnerships and success does not necessarily prove causation. … Organizations choosing external partnerships may have different risk tolerance, procurement sophistication, or internal technical capacity."
  > 且 "These percentages reflect our interview sample of **52 organizations** and may not represent broader market patterns."

### 1.6 企业悖论 + 影子 AI

- **企业悖论**：年收入 >1 亿美元的 enterprise 在试点数量上领先，但**试点转规模化率最低**；mid-market 头部玩家从试点到全面上线平均 **90 天**，enterprise 要 **9 个月以上**。
- **影子 AI**：只有 **40%** 的公司购买了正式的 LLM 订阅，但受访公司中 **超过 90%** 的员工报告在日常工作中使用个人 AI 工具。
- **【C｜推断】** 这两条合起来，是「组织级采购/治理管道」与「个体级真实使用」脱节的最直接证据——但它仍是自报数据，不能当作渗透率统计。

---

## 二、Brynjolfsson–Rock–Syverson《The Productivity J-Curve》

- **结论**：通用技术（GPT）需要大量**互补性无形投资**（流程共创、产品/商业模式再设计、组织重构、培训），这些投资不计入国民账户；于是新技术早期测到的生产率**被低估**，后期无形资本收益兑现时又**被高估**——形成 J 形曲线。
- **原文短引（摘要逐字）**：
  > "General purpose technologies (GPTs) like AI enable and require significant complementary investments. These investments are often intangible and poorly measured in national accounts. We develop a model that shows how this can lead to **underestimation of productivity growth in a new GPT's early years** and, later, when the benefits of intangible investments are harvested, **productivity growth overestimation**. We call this phenomenon the Productivity J-curve. We apply our method to US data and find that adjusting for intangibles related to computer hardware and software yields a **TFP level that is 15.9 percent higher** than official measures by the end of 2017."
- **来源**：
  - NBER Working Paper 25148：https://www.nber.org/papers/w25148 （2018 年 10 月）
  - 正式发表：*American Economic Journal: Macroeconomics* 13(1), 2021 年 1 月, pp. 333–372, DOI 10.1257/mac.20180386 — https://www.aeaweb.org/articles?id=10.1257%2Fmac.20180386
- **样本/方法**：理论模型 + 美国宏观数据校准；用计算机硬件/软件相关的无形资本调整官方 TFP
- **可信度**：**【A】**（摘要逐字核自 AEA 官方页面；NBER 页确认发表信息）
- **Caveat**：
  1. 15.9% 是对**计算机与软件**历史数据的度量修正估计，**不是对 AI 的预测**；把这个数字直接搬到 AI 上属于延伸。
  2. 模型依赖无形投资资本化率、折旧率等假设，学界对具体幅度有争议（可核验的是「方向与机制」，不是「15.9% 这个数」）。
  3. 该文为「早期看不到生产率」提供了**可辩护的解释**，但**不是证明**当前 AI 处于 J 形曲线的谷底——那一步是推断。

- **配套**：同一作者群早前文章把「AI 与生产率悖论」明确成"预期与统计的冲突"：Brynjolfsson, Rock, Syverson, "Artificial Intelligence and the Modern Productivity Paradox: A Clash of Expectations and Statistics," NBER WP 24001。【B】

---

## 三、企业层面的 AI 采用与生产率/利润实证

### 3.1 Acemoglu：任务模型下的宏观上限

- **结论**：在任务可自动化比例有限、成本节约有限的前提下，AI 十年内对 TFP 的总效应不超过 0.66%。
- **原文短引**：
  > "This calculation implies that **total factor productivity (TFP) effects within the next 10 years should be no more than 0.66% in total—or approximately a 0.064% increase in TFP** [growth]."
- **来源**：Daron Acemoglu, "The Simple Macroeconomics of AI," NBER WP 32487 (2024)；正式版 *Economic Policy* 40(121), 2025, pp. 13–58
  - https://www.nber.org/papers/w32487 ｜ PDF: https://www.nber.org/system/files/working_papers/w32487/w32487.pdf
- **方法**：任务基础模型 + Hulten 定理，把微观任务层成本节约汇总成宏观 TFP；暴露度用 Eloundou et al. 的评估
- **可信度**：**【A】**（TFP 数字逐字核自 NBER 工作论文 PDF 摘引；发表信息核自 NBER 页）
- **Caveat**：这是**刻意保守的下界式估计**，模型不擅长刻画新产品/新任务创造与需求侧扩张；用它证明「AI 注定无用」是误用，用它证明「宏观总量效应可能远小于微观体感」是恰当的。
  - 同作者更早的立场文：Acemoglu & Restrepo 的任务模型（"The Race Between Man and Machine", AER 2018）【B】。

### 3.2 美国人口普查局 BTOS / 美联储 FEDS Note：到底多少企业在用

- **结论**：企业层 AI 采用率远低于媒体印象——2025 年底约 18% 的企业在用；但按就业加权则高达 78%。
- **关键数据（Table 1，逐字）**：

| 范围 | 来源 | 时间 | 单位 | 加权方式 | 估计 |
|---|---|---|---|---|---|
| AI | BTOS（Census） | 2025-12 | 企业 | 企业加权 | **18%** |
| AI | SBU（Atlanta Fed） | 2025-11 | 企业 | 就业加权 | **78%** |
| GenAI/LLM | RPS | 2025-11 | 个人 | 劳动力占比 | **41%** |
| GenAI/LLM | SBU | 2025-11 | 企业 | 就业加权 | **54%** |

- **另一组关键数字**：RPS 里"工作中使用 GenAI"=40.7%，但**每天使用只有 12%**，上周至少用一次 35.2% → "Daily usage is less than a third of the overall rate."
- **来源**：Jeffrey S. Allen, "Monitoring AI Adoption in the U.S. Economy," *FEDS Notes*, 美联储理事会, 2026 年 4 月 3 日
  - https://www.federalreserve.gov/econres/notes/feds-notes/monitoring-ai-adoption-in-the-u-s-economy-20260403.html
- **样本/方法**：三套调查交叉比对。BTOS：每两周一轮、每轮约 20 万家企业的全国代表性调查（2025 年末四轮平均约 2 万份回复）；RPS：全国代表性住户调查，GenAI 模块每季 5,000–6,000 份；SBU：亚特兰大联储企业高管调查，2025 年 11 月 1,032 份回复
- **可信度**：**【A】**（表格与数字逐字取自 FEDS Note 正文）
- **Caveat**：
  1. 2025 年 11 月 BTOS 把问题从"用于生产商品/服务"改成"用于任何业务职能"，口径变化使前后不可直接比较（作者明确提示 "Prior to a methodological change in late 2025…"）。
  2. 18% vs 78% 的差距主要来自**抽样分布与加权单位**，不是谁造假；引用时必须写明加权方式，否则会得出相反结论。
  3. 作者自己指出存在社会赞许性偏差，且方向近年在变（"firm representatives, especially senior leaders, may face pressure to report AI usage as an efficiency initiative"）。
- **补充原始论文**：Bonney, Breaux, Buffington, Dinlersoz, Foster, Goldschlag, Haltiwanger, Kroff, Savage, "Tracking Firm Use of AI in Real Time: A Snapshot from the BTOS," NBER WP 32319 (2024) — https://www.nber.org/papers/w32319

### 3.3 McKinsey《The State of AI in 2025》：88% 在用，39% 有 EBIT 影响，6% 是高手

- **结论**：几乎人人都在用 AI，但只有约三分之一开始规模化；能说出企业级 EBIT 影响的是少数，且多数影响 <5% EBIT。
- **关键数据（逐字核自 PDF）**：
  - "**88 percent** report regular AI use in at least one business function, compared with 78 percent a year ago."
  - "Nearly two-thirds of respondents say their organizations have **not yet begun scaling** AI across the enterprise."（约 1/3 已开始规模化）
  - 智能体：62% 至少在做实验；**23%** 在某处规模化 agentic 系统；"in any given business function, **no more than 10 percent** of respondents say their organizations are scaling AI agents."
  - "**just 39 percent report EBIT impact at the enterprise level**"，且其中多数 "say that **less than 5 percent** of their organization's EBIT is attributable to AI use."
  - 高绩效者（EBIT 影响 ≥5% 且自评"显著价值"）= **约 6%** 的受访者。
  - 区分因子："high performers are also **nearly three times as likely** as others to say their organizations have **fundamentally redesigned individual workflows**… this intentional redesigning of workflows has **one of the strongest contributions** to achieving meaningful business impact of all the factors tested."
  - **80%** 表示把「效率」设为 AI 目标，但"Approaching AI solely through the lens of efficiency, our survey suggests, **is not enough**."
  - 51% 的用 AI 组织至少经历过一次负面后果；近三分之一报告"AI 不准确"造成的后果。
- **来源**：*The state of AI in 2025: Agents, innovation, and transformation*，McKinsey Global Survey，2025 年 11 月
  - https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025
  - PDF：https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/november%202025/the-state-of-ai-2025-agents-innovation_cmyk-v1.pdf
- **样本/方法**：线上问卷，2025 年 6 月 25 日–7 月 29 日，**1,993 位受访者、105 个国家**；38% 来自年收入 >10 亿美元组织；按各国对全球 GDP 贡献加权
- **可信度**：**【A】**
- **Caveat**：① 自报 + 高管视角，EBIT 归因本身不可能精确；② 样本是 McKinsey 客户/读者池，非概率抽样；③ 2024 与 2025 的题项与样本有变化，同比需谨慎。

### 3.4 Gartner：失败率与 ROI 的三条官方预测/调查

1. **「到 2025 年底，至少 30% 的生成式 AI 项目将在 PoC 之后被放弃」**
   - 原文："At least 30% of generative AI projects will be abandoned after proof of concept by the end of 2025, due to **poor data quality, inadequate risk controls, escalating costs or unclear business value**."
   - 分析师原话（Rita Sallam）："After last year's hype, executives are impatient to see returns on GenAI investments, yet organizations are struggling to prove and realize value."
   - 来源/时间：Gartner Press Release, 2024-07-29 — https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025
   - 可信度：**【A】**（原文经 ICTbusiness 逐字转载核对：https://www.ictbusiness.biz/analysis/30-of-genai-projects-to-be-abandoned-after-poc-by-end-of-2025）
   - **Caveat：这是「预测」，不是「观测统计」**。写文章时必须写"Gartner 预测"，不能写"研究显示已有 30% 失败"。
2. **「到 2027 年底，超过 40% 的 agentic AI 项目会被取消」**
   - 原文："Over 40% of agentic AI projects will be canceled by the end of 2027, due to **escalating costs, unclear business value or inadequate risk controls**."
   - 关键补充："Gartner estimates **only about 130 of the thousands of agentic AI vendors are real**."（"agent washing"）
   - 来源/时间：Gartner Press Release, 2025-06-25 — https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027
   - 可信度：**【A】**（全文经 Machine Learning Times 逐字转载核对：https://www.predictiveanalyticsworld.com/machinelearningtimes/gartner-predicts-over-40-of-agentic-ai-projects-will-be-canceled-by-end-of-2027/13875/）
   - **Caveat**：同样是预测；Gartner 官网当时抓取超时，我用的是其官方转载版本。
3. **「只有 48% 的数字化举措达到或超过目标业务结果」**
   - 来源/时间：Gartner Survey, 2024-10-22 — https://www.gartner.com/en/newsroom/press-releases/2024-10-22-gartner-survey-reveals-that-only-48-percent-of-digital-initiatives-meet-or-exceed-their-business-outcome-targets
   - 调查规模：**4,200+ 位业务与技术高管，2024 年末**
   - 可信度：**【B】**（我核到的是 MIT Sloan Management Review 2026 年 3 月社论对该调查的引用与链接，未直接打开 Gartner 原页）

### 3.5 BCG：从 2019 到 2025，同一结论反复出现

| 时间 | 报告 | 样本 | 关键数字 |
|---|---|---|---|
| 2019-10-15 | *Winning With AI*（MIT SMR × BCG） | 2,500+ 高管 + 17 场专家访谈 | **"Seven out of 10 companies surveyed report minimal or no impact from AI so far."** 在已投入 AI 的 90% 公司里，过去三年有业务收益的不到 2/5；即使只看"重大投资"的公司，也有 40% 没有收益 |
| 2024-10-24 | *Where's the Value in AI?* | 1,000 CXO/高管，59 国，10 大行业 | 25% 基本没做；49% 仍停留在 PoC；**22%** 越过 PoC 产生一些价值；**仅 4%** 在创造实质价值 |
| 2025-01-15 | *From Potential to Profit: Closing the AI Impact Gap* | **1,800+** 高管 | 只有约 **1/4** 高管称公司从 AI 获得了显著价值；**不到 1/3** 的公司对 1/4 员工做过 AI 再培训；"**Most companies do not track financial KPIs** of their AI initiatives" |
| 2025-09-30 | *The Widening AI Value Gap* | 全球企业调研 | **5%** 是 "future-built"，35% 在规模化，**60% 几乎没有实质收益** |

- **来源**：
  - https://sloanreview.mit.edu/projects/winning-with-ai/
  - https://www.bcg.com/publications/2024/wheres-value-in-ai
  - https://www.bcg.com/publications/2025/closing-the-ai-impact-gap
  - https://www.bcg.com/publications/2025/are-you-generating-value-from-ai-the-widening-gap
- **可信度**：**【A】**（四份页面数字均逐字取自官网；2019 那份是 MIT SMR 官网原文）
- **可引用的 BCG 定性表述**：
  - "Winning with AI is a **sociological challenge as much as a technological one**. The soft stuff—reimagining workflows, upskilling talent, and driving organizational change—turns out to be the hard stuff."（2025-01）
  - "**10-20-70 principle**"：10% 算法、20% 数据与技术、**70% 人、流程与文化转型**（2025-01）
- **Caveat**：BCG 是咨询公司，其报告结论指向「需要转型服务」，存在商业动机偏差；但四年四份独立样本方向一致，作为「趋势证据」可用。

### 3.6 Workday：省下来的时间被「返工」吃掉近四成

- **结论**：AI 确实省时间（85% 员工每周省 1–7 小时），但近 40% 的时间又被用于修 AI 的错；只有 14% 的人稳定获得净正收益。
- **关键数据（逐字）**：
  - "While **85% of employees report saving one to seven hours per week** using AI, much of that time is offset by **rework** on low-quality AI-generated content — creating a false sense of productivity and ROI."
  - "**Nearly 40% of AI time savings are lost to rework** … **Only 14% of employees consistently get clear, positive net outcomes from AI.**"
  - "**77%** review AI-generated work just as carefully as work done by humans, if not more."（每日使用者）
  - "**In most organizations (89%), fewer than half of roles have been updated** to reflect AI capabilities. **Employees are using 2025 tools inside 2015 job structures.**"
  - 省下的时间投向：技术 39% > 员工发展 30%；还有 **32% 只是增加了工作量**。
- **来源**：Workday, *Beyond Productivity: Measuring the Real Value of AI*，新闻稿 2026-01-14 — https://newsroom.workday.com/2026-01-14-New-Workday-Research-Companies-Are-Leaving-AI-Gains-on-the-Table
- **样本/方法**：Workday 委托 Hanover Research 于 **2025 年 11 月**执行；**3,200 名受访者**，北美/亚太/欧洲中东非；全部为 **年收入 1 亿美元以上组织的全职员工且是 AI 活跃使用者**
- **可信度**：**【A】**（数字逐字取自官方新闻稿）
- **Caveat**：① 样本限定为"已在使用 AI 的人"，是条件样本，不能推断全体员工；② Workday 是 HR/财务 SaaS 厂商，结论指向"投资于人"与其产品叙事一致；③ 「返工时间」为自报估计。

### 3.7 PwC《2026 Global AI Jobs Barometer》：生产率分化，但注意口径

- **关键数据（逐字）**：
  - 最 AI 暴露行业 2025 年劳动生产率相对 2018 年 **+34%**，最不暴露的 **+24%**；
  - 最暴露企业中**前 20%** 平均劳动生产率相对 2018 年 **+163%**（约为整体暴露企业的 5 倍）；
  - AI 技能工资溢价 **62%**（上年 57%）；
  - 头部企业 headcount **+52%** vs 尾部 **+36%**。
- **来源/时间**：PwC 新闻稿，**2026 年 6 月 15 日** — https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html
- **样本/方法**：分析 **10 亿+ 招聘广告、27 个国家和地区**，结合企业财务与职业任务数据
- **可信度**：**【A】**（数字逐字核自新闻稿）
- **Caveat（重要）**：
  1. 这是**行业 AI 暴露度**与生产率增长的**相关性**，不是企业采用 AI 的因果效应；高暴露行业本身可能同时受别的因素驱动。
  2. 招聘广告 + 财务数据的构造对"生产率"的定义不同于官方统计。
  3. PwC 有商业动机。→ 只可作为"分化在扩大"的旁证，不能作为核心因果证据。

### 3.8 Stanford AI Index 2026：采用率、消费者剩余与"收益只在可测量处"

- **关键数据（逐字核自官方章节页）**：
  - 组织 AI 采用率：**55%（2023）→ 88%（2025）**；GenAI 至少在一个业务职能中被使用：**70%** 的组织。
  - "**AI agent deployment was in the single digits across nearly all business functions.**"
  - **消费者剩余**：美国 GenAI 消费者剩余 2026 年初达 **每年 1,720 亿美元**（一年前 1,120 亿），中位用户价值一年内翻三倍；"Most of these tools remain **free or close to it**."
  - "**Productivity gains from AI are largest in structured, measurable work where outputs are easy to monitor.**" 具体：客服 **14–15%**、软件开发 **26%**、营销产出 **50%**；"Gains are smaller in tasks requiring deeper reasoning."
  - 22–25 岁软件开发岗位就业自 2024 年下降近 **20%**。
- **来源**：*The 2026 AI Index Report*, Chapter 4: Economy，Stanford HAI — https://hai.stanford.edu/ai-index/2026-ai-index-report/economy
- **可信度**：**【A】**（官方章节页要点逐字）
- **Caveat**：AI Index 是二手汇总（把各家研究并置），采用率数据多来自 McKinsey 等问卷；消费者剩余是估算模型（Brynjolfsson 等的方法），不是会计数字。

### 3.9 Acemoglu–Autor–Hazell–Restrepo：企业层招聘有反应，就业/工资无反应

- **结论**：AI 暴露度高的机构在减少非 AI 岗位招聘，但在职业或行业层面看不到就业与工资增长的系统性变化。
- **原文短引**：
  > "AI-exposed establishments are **reducing hiring in non-AI positions**. We find **no discernible relationship between AI exposure and employment or wage growth** at the occupation or industry level, however, implying that AI is currently substituting for humans in a subset of tasks but it is **not yet having detectable aggregate labor market consequences**."
- **来源**：NBER WP 28257 (2020)，正式版 *QJE* 2022 — https://www.nber.org/papers/w28257 ｜摘要：https://ideas.repec.org/p/nbr/nberwo/28257.html
- **样本/方法**：2010 年起美国**近全量**在线招聘广告，机构级面板
- **可信度**：**【A】**（摘要逐字核自 RePEc）
- **Caveat**：数据截至 2018，"AI"主要指当时的机器学习/自动化，不是生成式 AI；推广到 2025 需谨慎。

---

## 四、个体层面提效的经典证据（含效应量与边界）

### 4.1 Brynjolfsson, Li & Raymond《Generative AI at Work》：14% / 34%

- **结论**：AI 助手让客服人均每小时解决问题数提升 14%；新手与低技能员工提升 34%，资深/高技能员工几乎无提升。
- **原文短引（NBER 摘要）**：
  > "…using data from **5,179 customer support agents**. Access to the tool increases productivity, as measured by issues resolved per hour, by **14% on average, including a 34% improvement for novice and low-skilled workers but with minimal impact on** [experienced and high-skilled workers]."
- **来源**：
  - NBER WP 31161（2023 年 4 月）：https://www.nber.org/papers/w31161
  - 正式发表：*The Quarterly Journal of Economics* 140(2), 2025, pp. 889–942, DOI 10.1093/qje/qjae044
- **样本/方法**：某公司 5,179 名客服代表， staggered introduction（分阶段上线）的准实验；结果变量为每小时解决工单数；另发现 AI 通过"传播高绩效员工的行为模式"起作用、并降低离职率
- **可信度**：**【A】**
- **Caveat**：① 单一公司、单一 AI 助手、2020–21 年部署；② 工单处理速度 ≠ 企业利润（该文未测 P&L）；③ 14% 是**个体产出**指标，把它直接读成"公司生产率 +14%"是常见误用。

### 4.2 Dell'Acqua et al.《Navigating the Jagged Technological Frontier》：+12.2% / −25.1% / +40%，以及 −19pp

- **结论**：在 AI 能力边界**之内**的任务上，顾问完成数 +12.2%、速度快 25.1%、质量高 40%；在边界**之外**的任务上，用 AI 的人正确率反而低 19 个百分点。
- **原文/官方表述**：
  > HBS AI Institute 摘要："For tasks within the AI frontier, ChatGPT-4 significantly increased performance, boosting **speed by over 25%, human-rated performance by over 40%, and task completion by over 12%**."
  > 论文摘要（工作论文版）："On a complex managerial task selected to be **outside** the frontier, however, consultants using AI were **19 percentage points less likely** to produce correct solutions compared to those without AI."
- **来源**：
  - HBS Working Paper 24-013（2023 年 9 月）：https://www.hbs.edu/faculty/Pages/item.aspx?num=64700
  - 正式发表：*Organization Science*，2026-03-11 在线，DOI 10.1287/orsc.2025.21838 — https://pubsonline.informs.org/doi/10.1287/orsc.2025.21838
  - 官方摘要页：https://aiinstitute.hbs.edu/navigating-the-jagged-technological-frontier/
- **样本/方法**：与 BCG 合作的预注册随机对照"实验室中的田野实验"；**758 名顾问**（约占该公司个人贡献者劳动力的 7%），18 类真实咨询任务
- **可信度**：**【A】**
- **Caveat**：① 任务是设计的、非真实客户项目；② 单一咨询公司、GPT-4 时代（2023）；③ "jagged frontier" 本身说明**收益高度任务依赖**，这正是"个体提效不等于组织提效"的微观机制。

### 4.3 Noy & Zhang：写作任务时间 −40%、质量 +18%（且压缩不平等）

- **结论**：ChatGPT 让中等专业写作任务的耗时下降 40%、质量评分上升 18%，且**基线能力越低的人提升越大**，从而压缩了组内差距。
- **原文短引**：
  > "In a preregistered online experiment, we assigned occupation-specific, incentivized writing tasks to **453 college-educated professionals** and randomly exposed half of them to ChatGPT. … the average **time taken decreased by 40% and output quality rose by 18%**."
- **来源**：*Science* 381(6654), 2023-07-13, pp. 187–192 — https://www.science.org/doi/10.1126/science.adh2586 ｜工作论文版（444 人）：https://economics.mit.edu/sites/default/files/inline-files/Noy_Zhang_1.pdf
- **样本/方法**：预注册在线实验，两轮任务（写作 + 编辑），按职业定制、有偿
- **可信度**：**【A】**（摘要逐字核自 Science 页面）
- **Caveat**：① 单次短任务，非真实组织情境；② 样本量为 453（发表版）/444（工作论文版），引用时注意版本；③ 40%/18% 是**任务层**效应。

### 4.4 Peng et al.：GitHub Copilot 让开发者快 55.8%

- **结论**：在用 Copilot 完成一个标准化的 HTTP server 任务时，实验组比对照组快 55.8%。
- **来源**：*The Impact of AI on Developer Productivity: Evidence from GitHub Copilot*，arXiv:2302.06590，2023 年 2 月 — https://arxiv.org/abs/2302.06590
- **样本/方法**：**95 名开发者**的随机对照实验；任务为用 JavaScript 实现一个 HTTP server，越快越好
- **可信度**：**【B】**（**arXiv 预印本，未见同行评议**；作者来自 GitHub/Microsoft）
- **Caveat**：① 单一、高度标准化的小任务；② 有厂商利益；③ 55.8% 常被媒体直接读成"程序员效率提升 56%"，属过度外推。

### 4.5 Bick, Blandin & Deming：自报省下的时间是「总工时的 1.4%」

- **结论**：把个体自报的时间节省加总到全国，只相当于总工作时间的 1.4%——个体层面的"大幅提效"在宏观尺度上很小。
- **原文短引**：
  > "Between **1% and 7%** of all work hours are currently assisted by genAI, and respondents report **time savings equivalent to 1.4% of total work hours**."
- **来源**：*The Rapid Adoption of Generative AI*，NBER WP 32966 (2024)；*Management Science* 72(10), 2026, pp. 8440–8456 — https://www.nber.org/papers/w32966 ｜ https://pubsonline.informs.org/doi/full/10.1287/mnsc.2025.02523
- **样本/方法**：美国首个全国代表性的 GenAI 工作/生活使用调查（Real-Time Population Survey，2024 年 8 月与 11 月两轮合并）
- **可信度**：**【A】**
- **Caveat**：① "时间节省"是自报；② **时间不等于产出**——省下的时间可能被返工、被新任务、被更松的节奏吸收（与 Workday 的 40% 返工正好互证）。

---

## 五、反面／限制证据（收益边界、组织约束、试点到规模化）

### 5.1 收益高度集中在低技能/新手，资深员工收益小

- **Brynjolfsson, Li & Raymond**：14% 平均，**34% 新手**，资深"minimal impact"（见 4.1）。
- **Noy & Zhang**：基线能力越低的写作者提升越大，**组内不平等缩小**（见 4.3）。
- **Humlum & Vestergaard（2026）** 的机制解释："these patterns align with experimental evidence that AI chatbots provide the **greatest productivity benefits to workers with less prior expertise**"。
- **【C｜推断】** 若企业的人力结构以资深员工为主，则"个体提效"折成组织产出时会被大幅稀释——这条推论成立，但需要结合自己公司的人员结构算，不能当普适结论。

### 5.2 「组织不提效」最干净的一份实证：丹麦 25,000 人，工资与工时精确为零

- **结论**：在 AI 高暴露的 11 个职业里，聊天机器人采用者相对同类非采用者，**工资与工时没有可测差异**，并可在统计上排除大于 2% 的平均效应——即便对每天使用、每天省 1 小时以上的人也一样。
- **原文短引**：
  > "We surveyed **25,000 Danish workers in 11 occupations** highly exposed to AI and linked their answers to monthly administrative records through December 2024. We find **precise null effects of AI chatbots on earnings and hours**, both for workers who use the tools and for the workplaces that adopt them, **ruling out average effects larger than 2%**."
  > "These null results hold even for **daily chatbot users**, for **workers who save more than an hour a day**…"
  > "**98% of adopters** … report that AI chatbots have not affected their earnings."
- **同时给出的「组织内部在变」的证据**：
  - 43% 的员工所在雇主**明确鼓励**使用，仅 6% 被禁止；
  - 在"鼓励 + 企业级工具 + 培训"三者齐备的场所：**93%** 用过 AI、**28%** 每天用、**19%** 每天省 1 小时以上；
  - **85%** 的人把省下的时间用于**其他工作任务**（而非少干或休息）；
  - 唯一动的是**职业流动**：采用者向新职业迁移，转换者收入增长比其他丹麦工人快 **12 个百分点**。
- **来源**：
  - NBER WP 33777（2025）：https://www.nber.org/papers/w33777
  - 作者自述版（Brookings，2026-10-06）：https://www.brookings.edu/articles/still-waters-rapid-currents-early-labor-market-transformation-under-generative-ai/
- **样本/方法**：2024 年轮次约 **25,000 份有效完整回复、覆盖 7,000 个工作场所**，抽样自丹麦人口登记，可链接月度行政记录（收入/工时/职业）；双重差分，ChatGPT 发布（2022-11）前后逐月追踪
- **可信度**：**【A】**（数字与表述逐字核自 Brookings 作者自述文；NBER 页确认工作论文与版本）
- **Caveat**：① **null ≠ 无效应**，作者自己用 J 形曲线解释："Our data open a window into **the trough of the productivity J-curve**"；② 丹麦制度（工资刚性、强工会）与美国不同，作者也承认"rigid wages"是一种解释；③ 数据截至 2024 年 12 月，仍属早期；④ 这是"劳动力市场结果"的零，不是"企业利润"的零。
- **为什么这条是本论点最硬的证据**：它同时给出了"个体确实在省时间"（19% 每天省 >1 小时）与"市场层面看不到任何工资/工时变化"，且样本量与精度足以排除 2% 以上的效应。

### 5.3 试点到规模化失败：不是模型问题，是流程与人的问题

- **MIT NANDA**：核心障碍是 learning gap；内部自建失败率约为外部采购的 2 倍（见 1.3、1.5）。
- **Gartner**：30% 的 GenAI 项目在 PoC 后被放弃，原因是**数据质量差、风控不足、成本失控、业务价值不清**；40%+ 的 agentic 项目预计到 2027 年底被取消。
- **McKinsey**：约 2/3 仍未开始规模化；高绩效者与低绩效者的第一分水岭是**是否根本性重设计工作流**（3 倍概率差）。
- **BCG**：10-20-70，70% 的功夫在人与流程。
- **MIT SMR（2019 原始出处）**：7/10 公司称 AI 至今几乎没有实质影响（见 3.5）——说明这不是生成式 AI 才有的新问题，而是数字化投资的长期规律。

### 5.4 「AI 不能修复坏流程」——MIT Sloan 的权威表述

- **Ransbotham, "Don't Let Artificial Intelligence Supercharge Bad Processes," MIT Sloan Management Review, 2018-03-20**
  > "**AI is agnostic and can benefit both good and bad processes.** As such, a less dramatic but perhaps more insidious risk than the doomsday scenario is that **AI gives new life to clunky or otherwise poorly conceived processes**."
  > 举例：医疗行业用 AI 做图像识别去优化传真流程——"this improved image processing is a **pyrrhic victory**."
  - https://sloanreview.mit.edu/article/dont-let-artificial-intelligence-supercharge-bad-processes/
  - 可信度：**【A】**
- **Abbie Lundberg, "AI Won't Fix This," MIT Sloan Management Review, 2026-03-03**（社论）
  > "**Organizations fail at digital transformation not because their technology is weak but because they haven't prepared their people to use it well.**"
  > 并援引：Gartner 2024 年末对 4,200+ 位业务与技术高管的调查，**只有 48%** 的数字化举措达到或超过目标业务结果；BCG 2025 全球调查中 **60%** 的受访者称其 AI 投资"几乎没有带来实质性价值"（收入或成本）。
  - https://sloanreview.mit.edu/article/ai-wont-fix-this/
  - 可信度：**【A】**（原文逐字）；其中转引的两个调查为 **【B】**
- **配套机制（McKinsey）**：真正拉开差距的是"根本性重设计个人工作流"，且这是所有被测因素中贡献最大的之一；只把"效率"设为目标的公司拿不到企业级结果。

### 5.5 返工与"生产率幻觉"（组织层的隐性漏损）

- **Workday**：近 40% 的时间节省被返工吃掉；只有 14% 的人稳定净正；89% 的组织"不到一半的岗位因 AI 更新过"（见 3.6）。
- **McKinsey**：51% 的用 AI 组织至少经历过一次负面后果，近 1/3 报"不准确"。
- **【C｜推断】** 「个体提效」在组织层被三类东西吃掉：返工、协调成本（更多产出需要更多人审）、以及没有相应改变的岗位与考核。这条是有多来源支撑的推断，不是任何单一研究的结论。

### 5.6 数据/组织/流程/激励的具体约束（可引用的清单）

| 约束 | 证据 |
|---|---|
| 数据质量 | Gartner：PoC 后放弃的首要原因之一是 poor data quality（2024-07-29） |
| 岗位与考核没变 | Workday：89% 组织更新过的岗位不到一半；32% 的人是"省了时间但活更多"（2026-01-14） |
| 没有财务口径 | BCG："Most companies do not track financial KPIs of their AI initiatives"（2025-01-15） |
| 领导层不参与 | McKinsey：高绩效者"three times more likely"称高管对 AI 举措有明确 ownership（2025-11） |
| 只追效率 | McKinsey："Approaching AI solely through the lens of efficiency … is not enough"；BCG：领先者把 >80% 的 AI 投资放在重塑关键职能与新业务，而非小规模效率项目（2025-01） |
| 信任与流程适配 | MIT NANDA：学习缺口 + 工作流不适配是首要障碍（2025-07） |

---

## 六、「效率不等于价值」的经济学支撑

### 6.1 Solow 悖论（原始出处）

- **原文**：
  > "**You can see the computer age everywhere but in the productivity statistics.**"
- **来源**：Robert M. Solow, "We'd Better Watch Out," *The New York Times Book Review*, **1987 年 7 月 12 日**, p. 36
  - 原文影印：http://digamo.free.fr/solow87.pdf
  - 引文考据：https://standupeconomist.com/solows-computer-age-quote-a-definitive-citation/
- **可信度**：**【A】**
- **Caveat**：这是书评里的一句评论，不是论文；它描述的是**度量现象**，不构成"技术无用"的论证。用它时必须同时给出解释（J 形曲线 / 度量滞后 / 收益分配），否则会被当作情绪化引用。

### 6.2 Baumol 成本病（为什么"效率提升"不会自动变成"价值提升"）

- **核心机制**：两部门模型中，若进步部门生产率快速上升而工资在全经济范围趋同，则**停滞部门的单位成本相对无限上升**；即使停滞部门自身效率没变差，它的相对价格也会持续上涨，最终在总支出中占比越来越大。
- **原始文献**：William J. Baumol, "Macroeconomics of Unbalanced Growth: The Anatomy of Urban Crisis," *American Economic Review* 57(3), 1967, pp. 415–426
  - JSTOR：https://www.jstor.org/stable/1812111 ｜全文 PDF 镜像：http://piketty.pse.ens.fr/files/Baumol1967.pdf
  - 前作：Baumol & Bowen, *Performing Arts: The Economic Dilemma*, 1966【B】
- **可信度**：**【B】**（模型与结论是标准经济学常识，多源一致；但我抓取原 PDF 时超时，**未逐字核对原文语句**，故不给直接引号）
- **对本论点的用法（【C｜推断】）**：AI 让"可测量的任务"变便宜，但组织里真正耗时的部分（协调、审批、责任归属、例外处理）往往是 Baumol 式停滞部门；因此**平均效率提升会被结构性成本上升抵消一部分**。这是推论，需自己标注。

### 6.3 消费者剩余 ≠ 企业利润：IT 的第一代实证

- **Bresnahan (1986)**：1958–1972 年间，美国金融服务企业为计算服务支付约 **6,800 万美元**，获得的收益估计为 **2 亿–4 亿美元**——**绝大部分剩余流向了使用者/客户，而不是技术供给方或采纳方**。
  - 来源：Timothy F. Bresnahan, "Measuring the Spillovers from Technical Advance: Mainframe Computers in Financial Services," *American Economic Review* 76(4), 1986
  - 数字核验（NIST 报告转述）：https://nvlpubs.nist.gov/nistpubs/gcr/1997/gcr97-708.pdf
  - 可信度：**【B】**（数字来自权威机构对该文的转述，未逐字核原文）
- **Hitt & Brynjolfsson (1996)**：把 IT 价值拆成三个不同度量——**生产率、消费者剩余、企业盈利能力**——并指出三者可以背离；该文被广泛引用为"IT 提升生产率与消费者价值，但对 business profitability 影响不显著"。
  - 来源：Lorin M. Hitt & Erik Brynjolfsson, "Productivity, Business Profitability, and Consumer Surplus: Three Different Measures of Information Technology Value," *MIS Quarterly* 20(2), 1996, pp. 121–142
  - https://www.jstor.org/stable/249475 ｜ https://misq.umn.edu/misq/article/20/2/121/1194/
  - 可信度：**【B】**。摘要开头可核到："while productivity, consumer value, and business profitability are related…"；**但我未打开全文核对结论段的逐字表述**，引用时建议写"该文的核心论点是三把尺子会给出不同答案"，不要伪造引号。
- **AI 时代的对应数字（A 级）**：Stanford AI Index 2026 —— 美国 GenAI **消费者剩余 1,720 亿美元/年**（2026 年初），且"Most of these tools remain free or close to it"。
  - **【C｜推断】** 把 1,720 亿的消费者剩余与 AI 供给方的收入规模并置，是"价值创造 ≠ 价值捕获"最直观的当代版本；但两者口径不同，不宜直接相减。

### 6.4 价值创造 vs 价值捕获（理论的精确表述）

- **Brandenburger & Stuart (1996)**：给出"企业与其供应商、买方共同创造的价值"的精确定义，并定义企业的 "added value"；在若干条件下，**added value 构成企业可捕获价值的上限**。企业要获得正的 added value，必须存在**与其他企业之间的不对称性**。
  > "This paper offers an exact definition of the value created by firms together with their suppliers and buyers. The 'added value' of a firm is similarly defined, and shown under certain conditions to **impose an upper bound on how much value the firm can capture**. The key to a firm's achieving a positive added value is the existence of **asymmetries** between the firm and other firms."
- **来源**：Adam M. Brandenburger & Harborne W. Stuart Jr., "Value-based Business Strategy," *Journal of Economics & Management Strategy* 5(1), 1996, pp. 5–24
  - https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1430-9134.1996.00005.x ｜全文 PDF：https://www.columbia.edu/~hws7/VBBS.pdf
- **可信度**：**【A】**（摘要逐字核自 Columbia 商学院页面与 JEMS 摘要）
- **对本论点的意义**：如果每家竞争对手都能买到同一个模型、同一套 Copilot，那么"效率提升"不构成 asymmetry → 不构成 added value → 收益会被竞争让渡给买方。**这是把"AI 人人都能用"翻译成"AI 不构成竞争优势"的标准理论桥梁。**

### 6.5 竞争把超额回报压回：Porter

- **核心表述（框架层，非逐字）**：行业中**五种竞争力量**（现有竞争者、新进入者、替代品、供应商、买方）共同决定该行业的**长期盈利能力**；其中现有竞争者之间的 rivalry 会持续把价格与回报压向竞争水平，技术带来的效率优势若可被模仿，就难以沉淀为行业利润。
- **来源**：
  - Michael E. Porter, "How Competitive Forces Shape Strategy," *Harvard Business Review*, 1979
  - Michael E. Porter, "The Five Competitive Forces That Shape Strategy," *Harvard Business Review*, 2008 年 1 月 — https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy
  - HBS 条目："Porter's explication of the five forces that **determine the long-run profitability of any industry**" — https://www.hbs.edu/faculty/Pages/item.aspx?num=34522
- **可信度**：**【B】**（框架与定位可核；**我未取得逐字引文，请勿加引号**）
- **补充（可选，未核）**：Porter, "What Is Strategy?" HBR 1996 —— 运营有效性（operational effectiveness）不是战略，因为效率前沿会随竞争不断外移。这条与论点高度契合，用前请自行核对原文。

---

## 七、最值得在文章中使用的 5 条「硬证据」

> 选取标准：一手可核验 + 样本/方法经得起追问 + 直接支撑"个体提效 ≠ 组织提效" + 有清晰 caveat 可交代。

### ① 丹麦 25,000 人：个体在省时间，工资与工时精确为零
- **一句话**：在 AI 高暴露的 11 个职业里，25,000 名员工的行政记录显示，采用聊天机器人对**工资和工时没有任何可测影响**，可在统计上排除 >2% 的平均效应——即使 19% 的人每天省下 1 小时以上。
- **为什么最硬**：不是问卷自报"我感觉更快了"，而是**行政记录 + 双重差分 + 高精度零结果**；并且它同时证明了"个体确实获益"与"组织/市场层面看不到"。
- **必须带上的 caveat**：null ≠ 无效应，作者自己说这可能正是 J 形曲线的谷底；丹麦劳动力市场制度特殊；数据截至 2024 年底。
- 来源：NBER WP 33777 / Brookings 2026-10-06

### ② 14% / 34%：收益几乎全部流向新手，资深员工几乎为零
- **一句话**：5,179 名客服的准实验显示，AI 助手平均提升 14% 的每小时工单解决量，**新手 +34%，资深员工几乎没有提升**。
- **为什么最硬**：这是"个体提效"最经典的因果证据，而它自带的**异质性**恰好说明：企业整体产出提升幅度取决于人员结构，而不是工具本身。
- **必须带上的 caveat**：单一公司、单一工具；工单速度 ≠ 利润；不要把 14% 读成公司生产率。
- 来源：NBER WP 31161 / QJE 140(2) 2025

### ③ McKinsey 2025：88% 在用，39% 有 EBIT 影响，6% 是高手，分水岭是「重设计工作流」
- **一句话**：88% 的组织在至少一个职能用 AI，只有约三分之一开始规模化，**只有 39% 能说出任何企业级 EBIT 影响（且多数 <5% EBIT）**；而高绩效者与其他人最大的区别是**根本性重设计工作流**（3 倍概率差）。
- **为什么最硬**：1,993 人、105 国的年度同一口径追踪，是"采用率高 / 影响率低"最权威的量化锚点，且自带机制解释（流程而非模型）。
- **必须带上的 caveat**：自报、非概率样本、咨询公司商业动机；EBIT 归因本身不可精确。
- 来源：McKinsey, *The state of AI in 2025*, 2025-11

### ④ Workday 2026：省下的时间有近 40% 又被返工吃掉
- **一句话**：85% 的员工每周因 AI 省 1–7 小时，但**近 40% 的时间节省被返工（修错、重写、复核）抵消**，只有 14% 的人稳定获得净正收益；89% 的组织里，因 AI 更新过的岗位不到一半。
- **为什么最硬**：它把"个体提效为什么不变成组织提效"的**会计漏损**直接量化了——不是抽象地说"协同成本"，而是"40% 被返工吃掉"。
- **必须带上的 caveat**：样本是"AI 活跃使用者"（条件样本）；HR SaaS 厂商；返工时间为自报。
- 来源：Workday, *Beyond Productivity*, 2026-01-14

### ⑤ Bresnahan 1986 + AI Index 2026：效率提升以「消费者剩余」形式流出企业
- **一句话**：1958–72 年，金融服务业为计算支付约 6,800 万美元，拿到 2–4 亿美元收益——**绝大部分剩余归了使用者与客户**；今天美国 GenAI 的消费者剩余已达 **1,720 亿美元/年**，而工具"大多仍然免费或接近免费"。
- **为什么最硬**：它把"效率不等于利润"从口号变成**可测量的历史事实 + 当下的量级**，并且和 Brandenburger–Stuart 的"added value 上限"理论严丝合缝。
- **必须带上的 caveat**：Bresnahan 的数字是学界转述（我未逐字核原文）；1,720 亿是模型估算且口径与"企业利润"不可直接相减。
- 来源：Bresnahan, AER 76(4) 1986；Stanford AI Index 2026, Ch.4

**备选第 6 条（如果篇幅允许）**：J 形曲线（AEJ:Macro 2021）——为"早期看不到"提供可辩护的理论解释，避免文章陷入"AI 无用论"。它的作用是**给反面证据一个不反智的解释**，而不是当主证据。

---

## 八、明确区分：已核验的一手事实 vs 推断

### 8.1 已核验的一手事实（可直接引用，附 caveat）
1. MIT NANDA 报告的存在、作者、时间、方法（300+ 项目 / 52 访谈 / 153 问卷）与 95%/5%、40% vs 90% 影子 AI、66% vs 33% buy-build 等数字。【A】
2. J 形曲线的摘要原文与 15.9% TFP 修正。【A】
3. Acemoglu 的 0.66% / 10 年 TFP 上限原文。【A】
4. 美联储 FEDS Note 的 18% / 78% / 41% / 12% 采用率表。【A】
5. McKinsey 2025 的 88% / 2/3 未规模化 / 39% EBIT / 6% 高绩效 / 3 倍工作流重设计。【A】
6. BCG 四份报告的 7/10、22%/4%、1/4、5%/35%/60%。【A】
7. Workday 的 85% / 40% 返工 / 14% 净正 / 89% 岗位未更新。【A】
8. Gartner 的 30% PoC 放弃、40%+ agentic 取消、48% 数字化达标（后者 B 级）。【A/B】
9. PwC 的 34% vs 24%、163%、62% 溢价（注意：相关非因果）。【A】
10. Stanford AI Index 的 88%/70%、agent 单位数、1,720 亿消费者剩余、14–15%/26%/50%。【A】
11. BLiR 的 5,179 人、14%、34%。【A】
12. Jagged Frontier 的 758 人、12.2%/25.1%/40%、−19pp。【A】
13. Noy & Zhang 的 453 人、−40%、+18%。【A】
14. Peng et al. 的 95 人、55.8%（预印本）。【B】
15. Bick/Blandin/Deming 的 1.4% 工时节省。【A】
16. Humlum & Vestergaard 的 25,000 人、零结果、排除 >2%、19% 每天省 >1 小时、85% 转投他务、98% 称收入未变。【A】
17. Solow 1987 的原文与出处（NYT Book Review, 1987-07-12, p.36）。【A】
18. Brandenburger & Stuart 的 added value 上限表述。【A】
19. MIT SMR 两句关键引文（"AI is agnostic…" / "Organizations fail… not because their technology is weak…"）。【A】

### 8.2 推断（必须标注，不可伪装成事实）
- **I1**：AI 目前大概率处在 J 形曲线的**谷底区间**。→ 依据是机制（无形投资未资本化）+ 零结果，但**没有任何研究直接测出"当前时点处在曲线的哪一段"**。
- **I2**：企业层"看不到提升"的三大漏损是**返工 + 协调/审核成本 + 岗位与考核未变**。→ 三个来源各自支撑一部分，但没有一篇论文把这三项加总成一个会计恒等式。
- **I3**：因为模型能力对所有竞争者同时可得，AI 效率提升难以形成 Brandenburger–Stuart 意义上的 **asymmetry**，因此更可能被竞争让渡给买方。→ 理论推论，需要结合具体行业结构判断；在存在数据/流程/渠道壁垒的行业可能不成立。
- **I4**：Baumol 逻辑意味着"可测量任务的效率提升"会被"不可测量的协调成本"部分抵消。→ 类比推论，尚无 AI 场景下的直接实证。
- **I5**：如果把 14%（BLiR）这类个体效应乘以一家公司的实际人员结构（资深员工占比高、审核环节多），折算后的组织产出提升会远小于 14%。→ 算术推论，需要企业自己的数据验证。

### 8.3 我没能核到 / 不要写成事实的东西
- **Acemoglu 论文中的 GDP 区间数字**：我只逐字核到 TFP 0.66%/10 年（≈0.064%/年）。常被引用的 GDP 区间我**未核到原文表述**，不要写。
- **Hitt & Brynjolfsson (1996) 的结论句**：我核到摘要开头与大量二手转述，**未打开全文**，不要加引号。
- **Baumol (1967) 的逐字引文**：PDF 抓取超时，只给文献与机制，**不给引号**。
- **Porter 的逐字引文**：只给框架与出处，**不给引号**。
- **MIT 官方新闻稿**：**未找到** MIT 或 MIT Media Lab 就该报告发布的官方新闻稿；可核的是 MIT Media Lab 项目主页（https://www.media.mit.edu/projects/mit-nanda/overview/）与多份 PDF 镜像。→ 引用时写"MIT NANDA 项目报告"，不要写"MIT 官方研究"。

---

## 九、引用风险清单（写文章时的红线）

| 常见写法 | 问题 | 建议改法 |
|---|---|---|
| "MIT 研究证明 95% 的 AI 项目失败" | 不是同行评议、不是"项目"、不是"证明" | "MIT NANDA 2025 年 7 月的初步调研称，其样本中约 95% 的组织未获得可测回报" |
| "Gartner 数据显示 40% 的 AI 项目已失败" | 那是**预测**（到 2027 年底） | "Gartner 预测到 2027 年底逾 40% 的 agentic AI 项目会被取消" |
| "PwC 研究发现 AI 让生产率提升 34%" | 是**行业暴露度**与生产率增长的相关性 | "PwC 发现最 AI 暴露行业的劳动生产率增速显著高于最不暴露行业（34% vs 24%，相对 2018 年）" |
| "Copilot 让程序员效率提升 56%" | 预印本、单一标准化任务 | "一项 95 人、单一任务的实验发现使用 Copilot 完成该任务快 55.8%" |
| "AI 提升客服生产率 14%，所以公司利润 +14%" | 个体产出 ≠ 企业利润 | 只报 14%/34%，并说明这是"每小时解决工单数" |
| "研究表明 AI 对工资没有影响" | 只有丹麦、截至 2024 年底 | "丹麦 25,000 人的行政记录显示，截至 2024 年底工资与工时无可测变化，可在统计上排除 >2% 的效应" |
| 把 NANDA 的 "2 of 8 sectors" 与 "7 of 9 sectors" 混用 | 报告内部就不一致 | 二选一并注明页码/章节 |
| 把 J 形曲线的 15.9% 说成"AI 的生产率被低估了 15.9%" | 那是计算机软硬件的度量修正 | "对计算机软硬件相关无形资本的修正，使 2017 年底的 TFP 水平比官方高 15.9%（不是对 AI 的估计）" |

---

## 十、一页速查：论点 → 证据映射

| 论点 | 主力证据 | 强度 |
|---|---|---|
| 个体层确实提效 | BLiR 14%/34%；Jagged Frontier +12.2%/−25.1%/+40%；Noy & Zhang −40%/+18%；Workday 85% 每周省 1–7 小时 | 强（多个 RCT/准实验） |
| 但个体提效在宏观尺度很小 | Bick/Blandin/Deming：净时间节省 = 总工时 1.4% | 强 |
| 组织层看不到财务影响 | McKinsey 39% EBIT / 6% 高手；BCG 22%+4% / 5%+35%+60%；MIT SMR-BCG 7/10 无影响 | 强（多来源同向） |
| 市场层看不到工资/工时变化 | Humlum & Vestergaard：25,000 人，排除 >2% | 很强（行政记录） |
| 为什么看不到：度量与互补投资 | J 形曲线 15.9%；85% 时间转投他务；89% 岗位未更新 | 强（机制） |
| 为什么看不到：返工与流程 | Workday 40% 返工；MIT SMR "AI 不挑流程好坏"；McKinsey 工作流重设计 3 倍 | 中强 |
| 为什么看不到：收益分配 | Bresnahan 1986；Hitt & Brynjolfsson 1996；AI Index 1,720 亿消费者剩余；Brandenburger & Stuart 上限 | 中强（理论与历史） |
| 为什么失败：试点到规模化 | NANDA learning gap；Gartner 30%/40%；BCG 10-20-70 | 中（多为预测与自报） |
| 谁受益：新手 > 资深 | BLiR 34% vs minimal；Noy & Zhang 压缩差距 | 强（两个独立研究同向） |
