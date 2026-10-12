# 操作日志

格式：`## [YYYY-MM-DD] <op> | <对象>` —— op ∈ `ingest / publish / revise / lint / restructure`。倒序追加。

## [2026-10-12] publish | nobel-econ-2026

定稿《2026 年诺贝尔经济学奖：为宏观稳定政策补上“微观基础”》，`drafts/` → `posts/`。
- 文本修订：重构概念解析（去名词卡称谓，规范经济学术语，有限使用状语）；删除开场宣读段落，紧扣宏观稳定理论脉络；英文手稿 `en.md` 完成严格副词剥离。
- 博客双语：Ghost 中文版（`nobel-econ-2026`）与英文版（`en-nobel-econ-2026`）经 `deploy-blog-post.sh` 正式发布上线（HTTP 200），封面与插图已同步 CDN。
- 微信公众号：经 VPS 固定出口推送草稿箱成功（Draft Media ID: `49CyWFs2Stg5aEnR2L6Lkmc9haM9qVHo3-OBfzuXEq5THxrUupPIiIdcnu5BVEhX`，`wechat-result.json` 与 `wechat.html` 已归档）。
- X thread：基于 `en.md` 拆分 2 条长推实发成功（首条 `https://x.com/i/status/2109616926511210521`，回执已存 `x-result.json`）。
- 知乎：生成 `zhihu.docx`（pandoc 导出，图片内嵌）与 `zhihu.html`，总目 `zhihu-index.md` 与主索引 `index.md` 同步更新登记。

## [2026-10-12] ingest | drafts/nobel-econ-2026/

新稿入库：《2026 年诺贝尔经济学奖：为宏观稳定政策补上“微观基础”》。素材链：yt-dlp 拉取发布会录像（youtu.be/1Ihjr6-GSBA）→ asr-filetrans 百炼 filetrans 转写（119 句，3 说话人，`asr-filetrans/runs/yt-1Ihjr6-GSBA/`）→ 中文译稿为主体成稿，新闻导语 + 三节译稿 + 9 张名词卡（稳定化政策、滞胀、卢卡斯批判、微观基础、霍尔 1978 随机游走、菜单成本、NKPC、《Interest and Prices》、瑞典央行纪念奖）。人名已按真名校对（Ellen Moons / John Hassler / Timo Boppart，ASR 误拼已修）。主题图两张：`images/cover.png`（中文标题版）与 `images/cover-en.png`（英文标题版，供 en.md 用），均为 Fortune India 原图经百炼 qwen-image-3.0 图生图保人像构图、去 F 标与来源水印后重排标题（脚本 `/tmp/qwen_img_edit.py` 未入库）。已过 typography 自检。

## [2026-09-28] publish | the-pacified

定稿《先是生产者，再是消费者，最后是"被安抚者"：AI 时代人的三次退场》，`drafts/` → `posts/`（大纲与生图提示词收 `variants/`）。配图 7 张由百炼 qwen-image-3.0 生成（cover + 六节题图，`image-prompts.md` 清单），封面裁 16:9 Ghost / 2.35:1 公众号。Ghost 已正式发布：`https://blog.contextlm.top/the-pacified/`（HTTP 200）。公众号经 VPS 固定出口推送草稿箱成功，7 张正文图已传微信图床，`wechat-result.json` 已回存，群发待人工点。`index.md` 总目已更新。

## [2026-09-28] revise | drafts/the-pacified/

大纲 → 初稿：《先是生产者，再是消费者，最后是"被安抚者"：AI 时代人的三次退场》，正文约 7.8k 字，六节结构（Muse 钩子 / 旧物理学 / 新物理学 / 分离镜像 / 供给端象限 / 药方天花板 / 开放尾声）。"色情"轴统一改称"擦边"轴；第五节补入第六路药方（agent 信义义务+个人所有权）与 Acemoglu/FALC 反例段。蒂尔仅出现在 4a 垄断论与第四节停滞论两处，结尾按约定不含。已过 typography 自检（盘古之白、弯引号、行尾空格均净）。大纲存 `outline.md`。

## [2026-09-28] ingest | drafts/the-pacified/

新选题大纲入库：《先是生产者，再是消费者，最后是"被安抚者"》。论点：企业/消费者二元结构的焊点是工资，AI 与 agent 解绑人的三项功能（劳动、注意力与决策、购买力），人沿"主权消费者→钱包→被安抚对象"降格，回路在企业与 agent 间闭合；结尾开放。附色情×赌场象限图（quadrant.jpg）。蒂尔观点仅用两处（垄断论、停滞论+模仿欲望），不进结尾。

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

## [2026-09-25] zhihu-export | 全部 51 篇

为知乎粘贴分发批量生成 `posts/<slug>/zhihu.html`（浏览器打开 → 全选复制 → 粘进知乎编辑器）：

- 43 篇取 Ghost 线上正文（`cos-article-body`），图片已是 CDN 绝对地址，且是含清理后的最新版
- 8 篇仅公众号的存档文用 `wechat.html` 转换；其中相对路径图片（37 张）已推送 VPS `content/images/zhihu/` 并改写为 CDN 地址（验证 200）
- 索引清单：`zhihu-index.md`（标题 → 文件 → 来源）
- 脚本：`/tmp/gen_zhihu_exports.py`（一次性）

## [2026-09-25] 目录改名 | posts/ 全部 51 篇

`posts/<slug>` → `posts/<YYYY-MM-DD>-<slug>`（日期取 frontmatter，缺者回填总目日期），便于按文件名排序即按发布时间排序：

- 44 个已入库目录走 `git mv`，7 个未入库目录（the-pacified、zhiyao-*、yi-*、yu-zhi、zhe-xue 等）走普通移动
- 同步更新：`index.md`、`zhihu-index.md` 路径列；各篇 `publish.json` 内绝对路径（input/cover/wechat_cover）；`AGENTS.md` 与 `docs/` 三份手册的目录约定
- Git slug 不变，线上 URL 不受影响

## [2026-09-25] zhihu-export 修正 | docx 路线

知乎编辑器不收 HTML 源码。每条 `posts/<slug>/` 下新增 `zhihu.docx`（pandoc 由 index.md 转换，图片内嵌为本地媒体）：

- 51 篇全部转换成功，无失败
- 分发路径改为：创作中心 → 写文章 → 文档导入（docx），原 `zhihu.html` 保留为富文本粘贴备选
- `zhihu-index.md` 使用说明已更新

## [2026-09-29] 新增 X 英文发布链路 | 通道 D

- `context-osv6/scripts/x-publish.py` 新建：`split`（en.md → thread.json，≤280 字符/推，i/N 编号，References 截断）与 `post`（OAuth 1.0a 发 thread，x-result.json 断点续传，--dry-run 预估费用）
- `deploy-blog-post.sh` 扩展：`publish.json` 支持 `tags` 字段，远端直写 `tags`/`posts_tags` 表
- 约定：英文手稿 `posts/<dir>/en.md`、`publish.en.json`（slug `en-` 前缀 + `tags:["English"]`）、`thread.json`、`x-result.json`；英文入口 `/tag/english/`
- X API 现为 pay-per-use：普通推 $0.015/条、含链接 $0.20/条；凭据 X_API_KEY 等四值待用户提供后入 `avrag-rs/.env`
- 试点：`posts/2026-09-22-language-is-intelligence/` 完成 en.md 翻译 + publish.en.json + thread.json（77 推，预估 $1.34）

## [2026-09-29] publish | en-language-is-intelligence

- `deploy-blog-post.sh publish.en.json` 一次跑通：自动建 `English` tag 并挂载；`https://blog.contextlm.top/en-language-is-intelligence/` 200，`/tag/english/` 入口页验证收录
- X 凭据四值入 `avrag-rs/.env`；`GET /2/users/me` 验证签名通过（@cHuaNXiNg105），credit 有余额
- 待：首个 X thread 实发（77 推 ≈ $1.34）

## [2026-09-29] x-thread | en-language-is-intelligence

- 首个 X thread 实发成功：2 条长推（Premium 25k 上限生效，--limit 8000），首条 https://x.com/i/status/2104961248228151330
- 实际花费 ≈ $0.215（1 条普通 + 1 条含链接）
- 账号 @cHuaNXiNg105 `subscription_type=Premium` 已验证生效

## [2026-10-09] publish | en-cheating-intelligence-and-evaluation

- Ghost 英文版发布：`https://blog.contextlm.top/en-cheating-intelligence-and-evaluation/`（HTTP 200），挂载 `English` tag
- 英文手稿完成严格副词剥离（0 个 -ly 副词，0 个常见语气副词）

## [2026-10-09] x-thread | en-cheating-intelligence-and-evaluation

- X thread 发布完成：2 条长推（--limit 8000），首条 https://x.com/i/status/2108510928715309486
- 实际花费 ≈ $0.215

## [2026-10-09] publish | en-the-pacified

- Ghost 英文版发布：`https://blog.contextlm.top/en-the-pacified/`（HTTP 200），正文 7 张插图自动上传 CDN 并改写引用
- 英文手稿完成严格副词剥离（1 个 -ly 专有名词，0 个常见语气副词）

## [2026-10-09] x-thread | en-the-pacified

- X thread 发布完成：3 条长推（--limit 8000），首条 https://x.com/i/status/2108511072454082631
- 实际花费 ≈ $0.230

## [2026-10-09] status | zhihu 同步记录

- 记录 `the-pacified` 与 `cheating-intelligence-and-evaluation` 中文版已发布知乎（channels.zhihu: true）

## [2026-10-10] status | zhihu 核对修正（以创作中心截图为准）

- 知乎实际已发 3 条：回答「黄仁勋 vs 辛顿」（229 阅读）、文章 `language-is-intelligence`（09-29，73 阅读）、文章 `the-pacified`（09-29，2 阅读）
- 修正：`cheating-intelligence-and-evaluation` 未发知乎，撤回 channels.zhihu 标记；`language-is-intelligence` 补标 zhihu: true
- 归档：知乎回答稿 `drafts/zhihu-answers/hinton-vs-huang.md` → `posts/2026-09-29-hinton-vs-huang-zhihu/`（type: zhihu-answer）

## [2026-10-10] publish | en-post-employment-era（后就业时代英译）

- Ghost 英文版发布：`https://blog.contextlm.top/en-post-employment-era/`（HTTP 200），11 张插图上传 CDN，`English` 标签挂载
- X thread 发布完成：3 条长推（--limit 8000），首条 https://x.com/i/status/2108755921560281389
- 实际花费 ≈ $0.415（2 条含链接 + 1 条普通长推）

## [2026-10-10] publish | 知乎回答「AI 时代核心竞争力」

- 知乎回答发布（STE 改写稿），原稿 `drafts/zhihu-answers/ai-age-core-competence.md` 归档为 `posts/2026-10-10-ai-age-core-competence-zhihu/`

## [2026-10-11] publish | en-agent-memory-fable-5-1 与 en-jev-model-practice-summary

- Ghost 英文版发布：`https://blog.contextlm.top/en-agent-memory-fable-5-1/`、`https://blog.contextlm.top/en-jev-model-practice-summary/`（均 HTTP 200，`English` 标签挂载，封面上传 CDN）
- X thread 发布完成：各 2 条长推，首条 https://x.com/i/status/2109187839800078729 、 https://x.com/i/status/2109187876290544124
- 实际花费 ≈ $0.43（2 个 thread 各 2 条）

## [2026-10-11] status | cheating-intelligence 知乎已发

- 确认《作弊是衡量智力的唯一标准》已在知乎发布，补标 channels.zhihu: true

## [2026-10-11] status | hou-jiu-ye-shi-dai 知乎已发

- 确认《后就业时代》已在知乎发布，补标 channels.zhihu: true

## [2026-10-11] docs | 新增编辑门禁 editorial-gate.md

- 语料短板评估（15 条）落成四组门禁：结构 S1–S5、文体 L1–L5、论证 A1–A4、读者 R1–R4
- P0 一票否决 6 条、P1 应改 8 条、P2 建议 3 条；含可机检命令表，供后续写 lint

## [2026-10-11] docs | 新增渠道适配规则 channel-adaptation.md

- 成稿到 X/公众号/博客/知乎 四平台的改写与排版规则，基于各平台阅读场景与检索到的排版最佳实践
- X：前两行钩子/1–3 句段/链接仅末条；公众号：≤5 行段/每屏一粗体；博客：H2 判断式/块引用配额；知乎：文章版与回答版分轨、术语白话解释、链接 ≤3
