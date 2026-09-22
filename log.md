# 操作日志

格式：`## [YYYY-MM-DD] <op> | <对象>` —— op ∈ `ingest / publish / revise / lint / restructure`。倒序追加。

## [2026-09-22] publish | language-is-intelligence

定稿《如何让 LLM 讲人话？从驱逐副词谈起，以及为什么语言就是智能》，`drafts/` → `posts/`。替换 Gemini 生成的专属概念主图（16:9 Ghost / 2:1 公众号，原图归档 `00-cover-source.jpg`）。Ghost 已正式发布上线：`https://blog.contextlm.top/language-is-intelligence/`（HTTP 200，主图已同步 CDN）。公众号经 VPS 固定出口原地更新草稿箱成功（同 draft_id，新封面 thumb_id 已写回 `wechat-result.json`），阅读原文指向 Ghost 博客主站，群发待人工点击。

## [2026-09-20] publish | jev-model-practice-summary

定稿《被营销号吹爆的 JEV 模型，我的实践总结》，`drafts/` → `posts/`。Gemini 生图入库裁双封面（16:9 Ghost / 2.35:1 公众号）。Ghost 已上线：`https://blog.contextlm.top/jev-model-practice-summary/`（HTTP 200，封面已传 CDN）。公众号经 VPS 出口推送成功，草稿箱 media_id 见 `wechat-result.json`，群发待人工点。

## [2026-09-20] ingest | drafts/jev-model-practice-summary.md

新稿入库：以开发者实践日志形式总结 Jev 判定模型及本地变体的实测结果。分析大文档库多约束检索中语义饱和与条件稀释的失效机理，提供十万篇维基语料下的重排序实测数据（@100 从 23.6% 提至 33.4%）及智能体端到端解题验证；客观指出 Jev 依赖供给与关系方向误判等局限，以及本地小模型（Laya 421M、Qwen3.5-4B LoRA）在窗口截断和判别能力上的现实差距。已严格按 `docs/typography.md` 完成盘古之白与全角标点自检。

## [2026-09-17] lint | ai-custom-ime-another-agi + docs/typography.md

按排版最佳实践过稿：三层管线段落改编号列表；全文零空格/标点违规。Ghost 已重发更新，公众号草稿 `--update-draft` 原地更新（同 draft_id）。**沉淀**：`docs/typography.md`（盘古之白、全角标点、弯引号、结构约定、frontmatter 接口、定稿自检清单），接入 writing-standards 与 AGENTS 路由。

## [2026-09-17] publish | ai-custom-ime-another-agi · 公众号

本机 IP（115.205.74.161）白名单未生效，改走 **VPS 固定出口**推送成功：draft 已进公众号草稿箱（回执 `wechat-result.json`，群发需后台人工点）。已把 VPS 出口推送写进 `docs/publishing.md` 作为 40164 的首选解法。

## [2026-09-17] publish | ai-custom-ime-another-agi

定稿《重新调好小狼毫那天，我想到了“另一种 AGI”》，`drafts/` → `posts/`。Ghost 已上线：`https://blog.contextlm.top/ai-custom-ime-another-agi/`（HTTP 200，封面 `00-cover-16x9.jpg` 已传 CDN）。公众号：`wechat.html` 已导出；`--push` 被 40164 拦截（出口 IP 115.205.74.161 不在白名单），待加白后重跑 `wechat-publish.py --push --thumb-id/cover images/00-cover-2x1.jpg`。**注：** 给 `context-osv6/scripts/article_html.py` 的 `parse_blocks` 补了 frontmatter 剥离（本仓手稿均带 YAML 头）。

## [2026-09-17] revise | drafts/ai-custom-ime-another-agi

改写润色：重构为主标题《反向铸模：从私造词库，到提前抵达的“第二种 AGI”》；子标题改用故事性强、隐喻鲜明的小节名；正文通篇剃除状语与情态虚词，行文改为动词与名词主导的硬朗句式。

## [2026-09-17] ingest | drafts/ai-custom-ime-another-agi

新稿起草：小狼毫输入法 + AI 自定义词库 → 延伸「免费软件护城河消失」「另一种 AGI」。证据入 `evidence/`：`~/bin/rime-en/` 两层管线脚本、Rime 配置（2026-07-29 时间戳）、en_custom 词库样例（1818 词）、研究工作轨迹说明。待作者终审。

## [2026-09-17] restructure | 建仓

建立写作主仓 `~/blog`：归集本机（WSL + Windows）全部个人文章 47 篇。

- `posts/` 40 篇 Ghost 已发布（blog.contextlm.top）+ 7 篇仅公众号（智遥咨询推广，已下架存档）。
- 来源：`/home/chuan/articles/`（35 篇公号迁移稿 + 7 推广文）、`context-osv6/docs/{articles,posts}/`（近 4 篇 + 发布产物）、`contextlm-marketing/content/drafts/`（retrieval/deepseek 母稿与过程稿）、`E:\OneDrive\桌面`（封面图、0821 过程稿）、Typora 图床（插图）。
- 手稿统一 `posts/<slug>/index.md`，图片本地化至 `images/`，frontmatter 补 slug/status/tags/channels；每篇生成 `publish.json`。
- 发布链路固化：`docs/publishing.md`（Ghost 直发脚本 / Admin API draft / 公众号草稿箱）；写作要求索引 `docs/writing-standards.md`；管理规范 `docs/repo-conventions.md`。
