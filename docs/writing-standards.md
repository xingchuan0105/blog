# 写作要求索引

两条写作线，标准不同，别混用：

## A. 个人创作（博客主线）

定位：**"邢川 - 创作者博客"**（blog.contextlm.top）——个人观点长文，非营销腔。

- 题材坐标（从已有 40 篇归纳）：商业/经济评论（预制菜、诺贝尔经济学奖、商业老登）、技术与人（Palantir、Karp、AI 记忆、后就业时代）、方法论合集（十六种网络效应系列 = tag `合集`）、读书/资料分享（tag `分享`），其余 `观点`。
- Ghost 标签只有三个：`观点` / `合集` / `分享`，发布时按此归类。
- 封面惯例：16:9 主图（Ghost feature image）+ 2:1 裁切（公众号封面）；图多为 AI 生成（grok/Gemini/Codex 出图），入库放 `posts/<YYYY-MM-DD>-<slug>/images/`。
- 体例（近 5 篇定型）：`# 主标题：副标题` → 开头 1–2 段 `>` 引语式破题 → 小节制（##）推进 → 结尾回扣。长文 5k–15k 字。
- **排版规范**：手稿字距/标点/结构/frontmatter 细则见 [typography.md](typography.md)，定稿前过一遍自检清单。

## B. ContextLM 营销文（产品转化线）

权威体系在营销仓，**写营销文前必读**：

- 体系总纲：`/home/chuan/contextlm-marketing/arsenal/README.md`（弹药库 v2，2026-08-15 起唯一权威）
- 关键约束（简版，细节看原文）：
  - **双锚**：每条主张指回 ①产品仓可核验事实 或 ②创始人口述亲历；指不回的句子删。
  - **JTBD 人群**，不按职业；场景见 `arsenal/scenarios/`。
  - 机检：`python3 pipelines/lint_cta.py <稿>` 必须 PASS（禁"零幻觉/颠覆"话术、禁编造竞品数据、禁效果承诺）。
  - 人审闸门：`runbooks/publish-gate.md`——过闸才进 `content/approved/`，Ghost 只建 draft。
- 口径/CTA/UTM：`contextlm-marketing/brand/{voice,cta,utm}.md`
- 生产流：brief(`content/briefs/`) → 母稿（`pipelines/draft_from_brief.py`）→ lint → 人审 → 切片（`pipelines/slice_channels.py`）→ 各渠道。
- 母稿归档：定稿后按 `docs/repo-conventions.md` 收入本仓 `posts/`，营销仓只留过程件。

## 历史素材边界

- 7 篇智遥咨询推广文（`posts/zhiyao-*`、`course-*`、`camp-*`、`chain-partner-model-teardown`）是 2026-05 从公众号迁移时**被判定不合博客定位而下架**的，保留作档案；引用其内容前先确认是否仍要外传。
- 旧文 `index.md` 正文保留公众号抓取痕迹（"点击上方蓝字关注我们"、"原文链接"行）；Ghost 线上版是清理后的版本——**以 Ghost 线上 HTML 为准的重发要重跑清理**，别把手稿里的公号话术再发出去。
