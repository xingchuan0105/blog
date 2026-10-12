# AGENTS — 邢川的写作仓库

本仓 = 个人写作的唯一主库：所有文章手稿、发布产物、发布链路操作手册都在此。
写作 → 发布的事实路径已跑通并固化在 `docs/`；agent 按手册执行，不要另造链路。

## 硬规则

- **密钥不落库**。所有凭据只记位置：VPS/微信在 `context-osv6/avrag-rs/.env`，Ghost Admin API key 在 `contextlm-marketing/.env`。需要时去源仓读，永远不把值写进本仓文件。
- **发布走已跑通脚本**（见 `docs/publishing.md`）。Ghost API 只允许创建 draft；正式发布/更新用 `deploy-blog-post.sh`。公众号只进草稿箱，群发由人点。
- **`posts/` 是发布记录**。每篇一个目录，`index.md` 为定稿手稿。修订已发布文章 = 改手稿 + 重跑发布脚本，并在 `log.md` 记录。
- **本仓在 WSL**。文件工具可直接读写 `/home/chuan/blog`；Windows 侧素材（OneDrive 桌面、Typora 图床）经 `/mnt/e`、`/mnt/c` 访问。

## 任务路由

| 任务 | 必读 |
|---|---|
| 发布/更新文章到 Ghost、公众号或 X（英文版） | [docs/publishing.md](docs/publishing.md) |
| 写营销文、选题、口径、渠道切片 | [docs/writing-standards.md](docs/writing-standards.md) |
| 长文定稿/翻译/润色前的编辑门禁（P0 一票否决） | [docs/editorial-gate.md](docs/editorial-gate.md) |
| 成稿适配 X/公众号/博客/知乎的改写排版规则 | [docs/channel-adaptation.md](docs/channel-adaptation.md) |
| 定稿前排版自检 | [docs/typography.md](docs/typography.md) |
| 入库新文章、整理素材、维护索引 | [docs/repo-conventions.md](docs/repo-conventions.md) |
| 查某篇文章的状态/链接/标签 | [index.md](index.md) |

## 仓库地图

- `posts/<YYYY-MM-DD>-<slug>/` — 已发表文章（含 7 篇仅公众号的历史推广文）。`index.md` 手稿 · `images/` 图 · `wechat.html` 公众号排版稿 · `publish.json` Ghost 发布配置 · `variants/` 过程稿。英文版：`en.md` 英文手稿 · `publish.en.json`（slug 加 `en-` 前缀）· `thread.json` X 推文串 · `x-result.json` 发推回执。
- `drafts/` — 未发布草稿。`ideas/` — 一句话选题。
- `index.md` — 全部文章总目（渠道状态、标签、链接）。
- `log.md` — 操作日志，格式 `## [YYYY-MM-DD] <操作> | <对象>`。
- `docs/` — 上面的三份手册。

## 关联仓库（只读引用，不复制内容进来）

- `/home/chuan/context-osv6` — 发布脚本所在产品仓（`scripts/deploy-blog-post.sh`、`wechat-publish.py`、`article_html.py`），VPS/微信凭据在 `avrag-rs/.env`。
- `/home/chuan/contextlm-marketing` — 营销体系仓：弹药库 `arsenal/`、口径 `brand/`、闸门 `runbooks/publish-gate.md`、Ghost draft 推送 `pipelines/ghost_push_draft.py`。
