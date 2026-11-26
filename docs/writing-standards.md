# 写作要求索引

两条写作线，标准不同，别混用：

## A. 个人创作（主线定位：草根实战派 × 一线业务与 AI 构建者）

身份锚点：**不做履历背书，不端宏大旁观架子；以“干过企业流程咨询、自己拿 AI 写脚本搭工具的实战观察者”说话。**

- **高确定性题材优先序**：
  1. **工具实测、API 比价与工程避坑**（DeepSeek 替代接入点、Rime 输入法 AI 词库、RAG/JEV 检索实测、NotebookLM/Notion 选型边界）→ 直通 **CSDN / 掘金 / Linux.do / Substack**，并可顺手切 **B站** 动效短片。
  2. **一线企业 AI 落地批判与组织经济学**（MIT 95% 零回报拆解、员工聊天记录蒸馏“赛博算命”、管理咨询与价值捕获）→ 切入 **Substack** 专栏与 **B站** 单点反直觉短片，在中文社区讲“业务真话”。
  3. **长篇政经/文化随笔**（后就业时代、被安抚者、Palantir、日本右翼）→ 留存 **Ghost 母库** 与 **Substack** 深度连载；若进 B 站，必须拆出单一具体命题浓缩为 110–160 秒视觉短片。
- **Ghost 标签体系**：沿用 `观点` / `合集` / `分享`，发布时按此归类。
- **封面惯例**：
  - 博客/Substack：16:9 主图；
  - B 站视频封面：**1146×717**（16:10）或 **1920×1080**，核心大字 ≤8 字、单行 ≤6 字、≥24 号粗体，手机小图清晰可读。
- **体例与门禁**：长文真源保留 `# 主标题：副标题` → `>` 引语破题 → 小节制推进；但进入 CSDN / 掘金 / Linux.do / B站 时，遵循 [channel-adaptation.md](channel-adaptation.md) 反转开头位置（结论前置）。
- **排版规范**：手稿字距/标点/结构/frontmatter 细则见 [typography.md](typography.md)，定稿前过一遍自检清单。

## B. ContextLM 营销文（产品转化线）

权威体系在营销仓，**写营销文前必读**：

- 体系总纲：`/home/chuan/contextlm-marketing/arsenal/README.md`（弹药库 v2，唯一权威）
- 关键约束（简版，细节看原文）：
  - **双锚**：每条主张指回 ①产品仓可核验事实 或 ②创始人口述亲历；指不回的句子删。
  - **JTBD 人群**，不按职业；场景见 `arsenal/scenarios/`。
  - 机检：`python3 pipelines/lint_cta.py <稿>` 必须 PASS（禁“零幻觉/颠覆”话术、禁编造竞品数据、禁效果承诺）。
  - 人审闸门：`runbooks/publish-gate.md`——过闸才进 `content/approved/`，Ghost 只建 draft。
- 母稿归档：定稿后按 [repo-conventions.md](repo-conventions.md) 收入本仓 `posts/`，营销仓只留过程件。

## 历史素材边界

- 7 篇智遥咨询推广文（`posts/*zhiyao*`、`*course-*`、`*camp-*`、`*chain-partner-model-teardown`）是 2026-05 从公众号迁移时下架的档案；引用其业务细节前先去推广话术。
- 旧文 `index.md` 正文保留的公众号引导语（“点击上方蓝字关注我们”“原文链接”行）在跑 `scripts/adapt_post.py` 时会自动剥离，禁止把公号话术带入 Substack / CSDN / 掘金 / Linux.do。
