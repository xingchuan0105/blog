# AGENTS — 邢川的写作与分发仓库

本仓 = 个人内容创作与跨平台分发的唯一主库：母稿、渠道导出稿、B 站无声视觉短片工程与发布脚本全部在此维护。

## 阵地战略（2026-11 定型）

- **英文主阵地**：**Substack**（使用原生 `.substack.com` 域名；长文沉淀 + Notes 同温层互推）。
- **中文主阵地**：
  - **CSDN + 掘金 + Linux.do**：技术实测、API 比价、工具选型与工程踩坑底座（吃搜索长尾与社区刚需）。
  - **B站**：不露脸、不配音的高密度视觉动效短片（110–160 秒，Swiss-Grid / 数据图表动效 + BGM 卡点）。
- **母库与降级阵地**：
  - **Ghost（`blog.contextlm.top`）**：保留为全网原文档案、交互沙盘宿主与 GEO 权威信源（不再承担冷启动发现）。
  - **公众号 / 知乎（仅回答体）/ X**：降级为顺手同步或辅线容器，不再作为精力重心；**X 以后不发文章（含长推全文），仅用于转发 Substack 链接**。

## 硬规则

- **密钥不落库**。所有凭据只记位置：VPS/微信/X 在 `context-osv6/avrag-rs/.env`，Ghost Admin API key 在 `contextlm-marketing/.env`，Linux.do API key 在 `~/.config/blog-publish.env` 或环境变量（`LINUXDO_API_KEY` / `LINUXDO_API_USERNAME`）。Web 平台（Substack / CSDN / 掘金 / Linux.do 网页端 / B站创作中心）统一复用 Windows 侧 `ego` 已登录浏览器档案，不把 Cookie/Token 写进本仓。
- **发布留人工确认闸**。脚本负责生成导出稿、渲染视频、填入草稿箱或编辑器；最终面向公网用户的“群发/发布”按钮由人确认后触发。
- **`posts/` 是发布记录**。每篇一个目录，`index.md` 为中文真源，`en.md` 为英文真源。修订已发布文章 = 改母稿 + 重跑 `scripts/adapt_post.py` + 同步更新对应渠道，并在 `log.md` 记录。
- **本仓在 WSL**。文件工具可直接读写 `/home/chuan/blog`；Windows 侧素材经 `/mnt/e`、`/mnt/c` 访问；`ego` 调用 Windows 侧真实浏览器。

## 任务路由

| 任务 | 必读 |
|---|---|
| 连通与发布到 Substack / CSDN / 掘金 / Linux.do / B站 / Ghost | [docs/publishing.md](docs/publishing.md) |
| B站“不露脸、不配音”多维对标拆解与视频生产工作流 | [docs/bilibili-workflow.md](docs/bilibili-workflow.md) |
| 写草根实战派内容、选题定位、口径与营销边界 | [docs/writing-standards.md](docs/writing-standards.md) |
| 长文定稿/翻译/润色前的编辑门禁（P0 一票否决） | [docs/editorial-gate.md](docs/editorial-gate.md) |
| 成稿适配 Substack / CSDN / 掘金 / Linux.do / B站 改写规则 | [docs/channel-adaptation.md](docs/channel-adaptation.md) |
| 定稿前排版自检 | [docs/typography.md](docs/typography.md) |
| 入库新文章、维护 `exports/` 与 `video/` 目录 | [docs/repo-conventions.md](docs/repo-conventions.md) |
| 接手视频产线 / 排查断点 | [docs/handoff-2026-11-15-bilibili-motion.md](docs/handoff-2026-11-15-bilibili-motion.md) |
| 存量 56 篇内容盘点与四周全平台搬迁排期 | [docs/migration-plan-2026-11.md](docs/migration-plan-2026-11.md) |
| 查某篇文章的状态/链接/标签 | [index.md](index.md) |

## 仓库地图

- `posts/<YYYY-MM-DD>-<slug>/` — 已发表文章：`index.md` 中文真源 · `en.md` 英文真源 · `images/` 配图 · `exports/` 各渠道适配稿（`substack.md`、`csdn.md`、`juejin.md`、`linuxdo.md`）· `video/` B 站短片工程（`storyboard.json`、`scene.html`、`out.mp4`、`cover.jpg`）· `publish.json` Ghost 配置 · `variants/` 过程稿。
- `scripts/` — 本仓连通与制作工具：`adapt_post.py`（一键生成四平台适配稿）、`publish_linuxdo.py`（Discourse API 发帖）、`ego_publish.mjs`（经 `ego` 推送 Substack/CSDN/掘金/Linux.do/B站草稿）、`init_bili_video.py` & `render_bili_video.mjs`（B 站无声视觉短片生成器）。
- `drafts/` — 未发布草稿。`ideas/` — 一句话选题。
- `index.md` — 全部文章总目（渠道状态、标签、链接）。
- `log.md` — 操作日志，格式 `## [YYYY-MM-DD] <操作> | <对象>`。
- `docs/` — 全部写作、门禁、适配、视频与发布手册。

## 关联仓库（只读引用，不复制内容进来）

- `/home/chuan/context-osv6` — 历史 Ghost / 微信 / X 发布脚本所在产品仓（`scripts/deploy-blog-post.sh`、`wechat-publish.py`、`x-publish.py`），凭据在 `avrag-rs/.env`。
- `/home/chuan/contextlm-marketing` — 营销体系仓：弹药库 `arsenal/`、口径 `brand/`、闸门 `runbooks/publish-gate.md`。
