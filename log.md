# 操作日志

格式：`## [YYYY-MM-DD] <op> | <对象>` —— op ∈ `ingest / publish / revise / lint / restructure`。倒序追加。

## [2026-11-18] publish | Day 1 存量搬迁完成（小狼毫 + 作弊与智力评测，三平台上线）

- **昨日（11-17）数据巡检**：CSDN `170916642` 已过审（186 阅读 / 4 赞 / 5 藏）；掘金 `7708701804201426995` 2 展现 / 8 阅读（升至 `LV.1`）；B站 `BV1whsg6FEF3` `state: 0` 公开（40 播放）；Substack `225302381` 0 订阅。
- **Day 1 ①《重新调好小狼毫那天，我想到了“另一种 AGI”》**（新增手写 SVG 管线图 `01-rime-pipeline.{svg,png}` 与英文版 `-en`）：
  - CSDN：`https://blog.csdn.net/chelio0/article/details/170967362`
  - 稀土掘金：`https://juejin.cn/post/7709095657454075930`
  - Substack：`https://xingchuan0105.substack.com/p/the-day-i-finished-configuring-rime`
- **Day 1 ②《作弊是衡量智力的唯一标准》**（新增手写 SVG 责任链对比图 `01-eval-loop.{svg,png}` 与英文版 `-en`）：
  - CSDN：`https://blog.csdn.net/chelio0/article/details/170967687`
  - 稀土掘金：`https://juejin.cn/post/7709320849257938954`
  - Substack：`https://xingchuan0105.substack.com/p/cheating-is-the-sole-measure-of-intelligence`
- **台账与脚手架同步**：回填两篇文章 `index.md` / `en.md` 的 `channels` 字段及主索引 `index.md`；修复 `scripts/adapt_post.py` 解析 YAML 标题末尾引号被误截 Bug，升级 `scripts/ego_publish.mjs` 集成 CSDN 自动批传本地图与 Substack HTML 超链/代码转换；新增 `2026-09-08` Substack Notes 切片 `exports/substack-notes.md`。
- **Day 1 社交补发实证落地**：作者确认已发出《Cheating Is the Sole Measure of Intelligence》Note 1（`xingchuan0105.substack.com/notes`）及《Distill Coworkers》X Substack 链接转发推文（`@cHuaNXiNg105`）。
- **Ghost 与多平台定位升级（Canonical 规范落地）**：明确新文章中文 `index.md` 同步发 Ghost（原版档案、门户 RSS 刷新、图床 CDN、交互沙盘宿主），存量老文章不重发 Ghost；升级 `context-osv6/scripts/deploy-blog-post.sh` 支持读取 `publish.json` 可选 `"canonical_url"` 字段写入 Ghost `posts.canonical_url`（若英文 `en.md` 同步归档 Ghost，则将该字段指向 Substack 原文 URL 防止双英文页 SEO 分权），同步更新 `docs/publishing.md`、`docs/channel-adaptation.md` 与 `docs/repo-conventions.md`。

## [2026-11-17] restructure | 存量 56 篇盘点与四周全平台搬迁计划

- 盘点 `posts/`（56 篇：1 已闭环 + 46 待搬正式文章 + 7 智遥推广下架档 + 2 知乎短答）与 `drafts/`（2 篇待审对比文 + 6 份研究骨架/弹药库），澄清“35 篇含微信外链图”已过时（`wxImg=0`），并完成 Phase 0 三项修复（`2026-09-28-the-pacified` 改为 `status: published` + 补 `channels.ghost`；清理 `2025-01-12` 标题 `&amp;` 与 `2025-06-14` 标题 `\u200b`）。
- 交叉验证 `@cHuaNXiNg105` 线上 26 条主时间线推文与 10 份 `x-result.json`：确认全部 10 篇已有 `en.md` 均已发过 X 英文长推（另 `08-15 RAG` 与 `08-30 DeepSeek 平替` 仅发过中文卡片），据此锁定精选代表作优先级与 X 防重复链接策略。
- 按作者定调定稿 `docs/migration-plan-2026-11.md`：过往文章零多模态配图（仅必要时手写 SVG 示意图）；掘金含《十六种网络效应》同步全搬（共 41 篇存量 + 2 新稿）；Substack 保留勾选电子邮件发送；在 `AGENTS.md` 任务路由接入入口。

## [2026-11-17] restructure | X 分发策略调整为仅转发 Substack 链接 & 拆发 3 条 Substack Notes

- **X 策略修订**：按作者指示明确「X 以后不发文章（含长推全文），仅用于转发 Substack 链接（配 1–2 句短导语）」，同步更新 `AGENTS.md`、`docs/channel-adaptation.md`、`docs/publishing.md`。
- **Substack Notes 切片就绪**：从英文版拆出 3 条独立英文 Notes（均过 L2 零 `-ly` 副词检查）并归档至 `posts/2026-11-13-distill-coworkers-cyber-fortune-telling/exports/substack-notes.md`：
  - Note 1（附原生文章卡片 `feeding-employees-chat-logs-to-ai`）已填入 Substack Note 发布弹窗并留人工发布闸；
  - Note 2（机制与叙事谬误 + `01-distill-coworkers.jpg`）与 Note 3（企业 AI 三范式 + `02-cyber-divination.jpg`）已存入 Substack Notes 草稿箱，便于错峰发出。
- **X 转发预填**：已按新规打开 `x.com/intent/post` 预填本篇 Substack 链接短评并留发布确认闸。

## [2026-11-17] publish | distill-coworkers-cyber-fortune-telling（CSDN、掘金 & Substack 发文上线）

- **CSDN**：已发布（审核中）→ `https://blog.csdn.net/chelio0/article/details/170916642`；针对外部图床转存失败问题，通过 CSDN Markdown 编辑器 Vue `upLoadImg` 上传 3 张本地配图至 `i-blog.csdnimg.cn/direct/*.jpeg` 并清理重粘全篇后提交。
- **稀土掘金**：已发布上线 → `https://juejin.cn/post/7708701804201426995`（分类`人工智能`，标签`人工智能`）。
- **Linux.do**：因邀请制按作者指令放弃，已关闭 `pub-linuxdo-20261117` 浏览器任务空间。
- **Substack**：作者已开通原生专栏 `https://xingchuan0105.substack.com`（「chuan 的 Substack」，Publication ID `12344756`）；已注入英文稿 `exports/substack.md`（3 张 Ghost CDN 配图自动转存 `substackcdn.com`），经作者确认后正式发布上线 → `https://xingchuan0105.substack.com/p/feeding-employees-chat-logs-to-ai`（标签 `AI`，`13:48`）。
- **分发脚本适配**：同步更新 `scripts/ego_publish.mjs`（修复 `page.evaluate` 单对象传参；适配 CSDN PageDown `pre.editor__inner`、掘金 CodeMirror、Substack React `post-title` + TipTap ProseMirror HTML 粘贴与默认 `.substack.com` 发文地址）。
- **台账同步**：更新 `posts/2026-11-13-distill-coworkers-cyber-fortune-telling/index.md`、`en.md` 与 `index.md`。

## [2026-11-17] publish | distill-coworkers-cyber-fortune-telling（B站视频首发 & 品牌头像）

首条 Three.js + SVG + GSAP 一镜到底知识短片完成配音混音、压制并投稿 B 站（账号「智遥洞察-商业-AI」，UID `326798093`）：
- **B站回执**：`https://www.bilibili.com/video/BV1whsg6FEF3/`（`BV1whsg6FEF3`，投稿时间 `2026-11-17 12:16:40`，状态：转码完成 · 审核中），已勾选「含AI生成内容」声明，分区「知识」，回执存 `posts/2026-11-13-distill-coworkers-cyber-fortune-telling/bilibili-result.json`。
- **引擎与产线升级**：`scripts/render_bili_video.mjs` 新增 WebGL 探测/本地 HTTP 托管、`--contact-sheet` 4×4 网格检查及 `loudnorm` + `sidechaincompress` 侧链压低混音；本地落盘 `scripts/vendor/`（`three@0.180.0` + `gsap@3.15.0`）；新增 `scripts/scene_engine/`（`iso_core.js` / `cyber_stations.js` / `cyber_divination_scene.js`）与 104 BPM 纯音乐生成脚本 `scripts/gen_bgm.py`（产出 `assets/bgm/editorial-pulse-104bpm.mp3`）。
- **配音与成片**：`tts_sync.py` 合成 5 幕克隆音色并对齐时长（`96.05s`），输出 1080p/30fps 成片 `video/out.mp4`（`15 MB`）与 1146×717 封面 `video/cover.jpg`。
- **频道视觉资产**：绘制 `assets/brand/bilibili-avatar.svg` 与 800×800 `assets/brand/bilibili-avatar.png`，已上传至 B 站头像更换页。
- **台账同步**：`posts/2026-11-13-distill-coworkers-cyber-fortune-telling/index.md` `channels.bilibili` 与主索引 `index.md` 已更新。

## [2026-11-15] restructure | 五平台分发与 B 站代码动画产线交接

新增 `docs/handoff-2026-11-15-bilibili-motion.md`，固化本轮工程状态：分发链路与音频链路已实测通过（克隆音色 `status: OK`、双轨混音 2 秒冒烟通过），代码动画引擎（Three.js + SVG + GSAP）待实现。
- 交接内容：一页纸摘要 / 关键决策与依据（平台取舍、B 站赛道、音色选型）/ 已交付文件清单含实测状态 / 下一步三层叠合引擎架构与强制约束 / WebGL 启动参数与联系表改造点 / 首条试验片五段一镜到底分镜 / 环境凭据与七个已知坑 / 复现命令 / 待作者确认三事项。
- `AGENTS.md` 任务路由表新增“接手视频产线 / 排查断点”一行指向该文档。

## [2026-11-15] restructure | 五大主阵地重构与 B 站无声视觉短片流水线

根据内容调性与草根实战派定位重构仓库分发体系：英文主阵地 **Substack**，中文主阵地 **CSDN + 掘金 + Linux.do + B站**（Ghost 博客退为档案母库与图床 CDN 底座，公众号/知乎/X 降级辅线）。
- 规范与规则更新：`AGENTS.md`、`docs/writing-standards.md`、`docs/channel-adaptation.md`、`docs/repo-conventions.md`、`docs/publishing.md`，新增 `docs/bilibili-workflow.md`（涵盖头部/腰部无配音短片六维拆解与 110–160 秒创作标准）。
- 平台连通脚本（`scripts/`）：
  - `adapt_post.py`：一键生成 `exports/{substack,csdn,juejin,linuxdo}.md` 并自动映射 Ghost CDN 图片 HTTPS 链接；已针对 `2026-11-13-distill-coworkers-cyber-fortune-telling` 实跑验证。
  - `publish_linuxdo.py`：Linux.do Discourse REST API 发帖脚本（支持 `--dry-run`）。
  - `ego_publish.mjs`：通过 Windows 侧已登录 `ego` 浏览器打开并填充 Substack / CSDN / 掘金 / Linux.do / B站 投稿编辑器，停在发布前人工确认闸。
- B 站无露脸无配音视觉短片引擎：`init_bili_video.py` + `render_bili_video.mjs`（Swiss-Grid 纸墨风 Canvas 动效引擎 + Headless Chrome 逐帧推流 FFmpeg 压制 1080p MP4），已完成 2s 冒烟渲染验证。
- B 站本人音色克隆与“以音定画”双轨扩展：`voice_clone.py`（阿里云百炼声音复刻 HTTP API + `enable_aigc_tag` 合规标识）+ `tts_sync.py`（分幕合成、ffprobe 测时长同步回写 `storyboard.json` 并拼接 `narration.wav`）+ `render_bili_video.mjs`（支持 `--narration` 与 `--bgm` 双轨自动混音）。

## [2026-11-13] ingest | context-os-vs-notebooklm & context-os-vs-notion-ai

起草首批 Context OS 对比长尾文章，存放于 `drafts/`（`status: draft`，待人审配图后走 `deploy-blog-post.sh` 发布）：
- `drafts/context-os-vs-notebooklm.md`：对比 Gemini Notebook（原 NotebookLM）的访客强制登录、无官方 API/MCP 与本地数据限制，附 GLP-1 公开示例库与三问选型清单。
- `drafts/context-os-vs-notion-ai.md`：对比 Notion AI 的协作页定位、席位计费与独立资料检索库分工，附 Ontology 公开示例库与三句选型准则。
- 两篇均过 `editorial-gate.md`（S1/S2/S3/A3/L2/L3）与 `typography.md` 机检（L2 副词 0、CJK↔拉丁空格 0、粗体 1 处、弯引号）。

## [2026-11-13] publish | distill-coworkers-cyber-fortune-telling

《把员工的聊天记录喂给 AI，只是一场包装华丽的赛博算命》确认后全渠道发布。
- Ghost 中文：`distill-coworkers-cyber-fortune-telling` 经 `deploy-blog-post.sh` 正式发布（HTTP 200）；图片归档至 `content/images/2026/11/`（脚本 CDN_DIR 已由 2026/09 改档）。
- Ghost 英文：`en-distill-coworkers-cyber-fortune-telling` 发布；`en.md` 落地后两处副词改写（actively/intelligently），重发对齐线上（英文 L2 副词清零）。
- X：英文长推 1 条实发（首条 https://x.com/i/status/2120946961742549475），`thread.json` / `x-result.json` 已归档。
- 知乎：`zhihu.docx`（pandoc 图片内嵌，文档导入用）与 `zhihu.html`（复制粘贴备选）已生成；`zhihu-index.md` 与主索引 `index.md` 已登记；知乎端导入发布由人操作。
- frontmatter 状态 `status: published`，`channels.ghost` 已填。

## [2026-11-13] ingest | distill-coworkers-cyber-fortune-telling

定稿排版《把员工的聊天记录喂给 AI，只是一场包装华丽的赛博算命》，Windows 桌面原稿入库 → `posts/2026-11-13-distill-coworkers-cyber-fortune-telling/`（原稿存 `variants/source-desktop.txt`）。
- 排版：补 frontmatter、`>` 破题引语（新拟，抛问题不宣判）、六个编号小节、三种范式真枚举列表、文末 `### 引用与素材`（Hinton 知识蒸馏论文、塔勒布《黑天鹅》、“蒸馏同事”项目）；盘古之白与标点全角化，`的/地` 归一；typography 机检通过（CJK↔拉丁空格、行尾空格、弯引号均净）。编辑门禁仅作体检不改写：L2 残留副词 3 处（着实/完全/往往，第 20/36/46 行），留作者定夺。
- 配图 3 张由百炼 qwen-image-3.0 生成（`oo connector run qwen -a generate_image`）：封面 `00-cover-16x9.jpg`（蒸馏器+水晶球，1920×1080）与正文插图 2 张；公众号封面居中裁 2:1（`00-cover-2x1.jpg`）。
- 微信公众号：经 VPS 固定出口推送草稿箱成功（Draft Media ID: `49CyWFs2Stg5aEnR2L6LktGoTS9Ou8-OxWdGrDVtPN4Bff_YtyQewNdJTujtl0JT`，3 张正文图已传微信图床），`wechat.html` 与 `wechat-result.json` 已归档；群发待人工确认后点。
- 待办（待作者确认草稿后）：Ghost 正式发布（`publish.json` 已备）、知乎产物（zhihu.docx/html）、X 英文 thread（en.md 待译）、`index.md` 总目登记。

## [2026-10-14] publish | ai-era-join-if-you-cant-beat-them

定稿《古典的殉道者，还是矩阵的合伙人？从凯奇拒签到黑客帝国分红，AI 时代的生存契约》，Windows 素材入库 → `posts/2026-10-14-ai-era-join-if-you-cant-beat-them/`。
- 标题迭代：确立正式标题《古典的殉道者，还是矩阵的合伙人？从凯奇拒签到黑客帝国分红，AI 时代的生存契约》（英文：Classical Martyrs or Matrix Partners? From Nicolas Cage's Defiance to The Matrix Royalties）。
- 文本润色与门禁：消除工程黑话与口语大白话，有限使用状语（主干直陈，大幅压缩状语从句与修饰衬字）；过编辑门禁（S1 结论不提前宣判、S2 反方古典抵抗者伦理完整出场、S3 纽约漫展与动作捕捉真实场景、S4 结尾禁空洞口号回扣黑客帝国同化意象、S5 插入北京互联网法院可识别性司法标准拉平强度、L2 中英文副词全部清零、R2 交付演艺数据资产化四维契约框架、R3 作者现身）。
- 主题图与配图：生成 16:9 核心主题图（史密斯特工同化墨菲斯，绿色代码雨与液态数据吞噬意象，`00-cover-16x9.jpg`），居中裁切 2:1 公众号封面（`00-cover-2x1.jpg`）；搭配凯奇《暗影蜘蛛侠》黑色侦探剧照、邹兆龙《黑客帝国 2》塞拉夫茶馆剧照、保时捷 vs 小米对比图、基努·里维斯真人电影海报共 5 张配图。
- 博客双语正式发布与同步更新：Ghost 中文版（`ai-era-join-if-you-cant-beat-them`）与英文版（`en-ai-era-join-if-you-cant-beat-them`）经 `deploy-blog-post.sh` 部署上线与原地更新（HTTP 200 验证），图片同步 VPS CDN。
- 微信公众号草稿箱原地更新：经 VPS 固定白名单出口更新成功（Draft Media ID: `49CyWFs2Stg5aEnR2L6LklvIZRYXwwLLPH8QYorEfeS1PzFmut4WSpYzBYr8tUbF`），更新排版稿 `wechat.html`。
- X thread 与知乎产物：更新切片 `thread.json`；重新导出 `zhihu.docx`（pandoc 图片内嵌）与 `zhihu.html`，总目 `zhihu-index.md` 与主索引 `index.md` 同步登记。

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

## [2026-10-13] publish | en-another-agi（《另一种 AGI》英译）

- Ghost 英文版发布：`https://blog.contextlm.top/en-another-agi/`（HTTP 200），封面复用中文版 16x9，`English` 标签挂载
- 英文手稿完成严格副词剥离（0 个 -ly 副词；残留 -ly 词根仅 July/daily/monopoly 非副词）
- X thread 发布完成：2 条长推（--limit 8000），首条 https://x.com/i/status/2109923378740318598
- 实际花费 ≈ $0.215（1 条普通长推 + 1 条含链接长推）
