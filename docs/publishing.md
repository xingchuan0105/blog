# 发布链路手册（五平台连通 + 归档底座）

当前主分发链路覆盖 **Substack（英文）**、**CSDN / 掘金 / Linux.do（中文图文）**、**B站（无露脸无配音视觉短片）**，同时保留 **Ghost（`blog.contextlm.top`）** 作为全网档案母库与图床 CDN 来源。

## 凭据与登录态位置（硬规则：密钥不落库）

| 平台 / 服务 | 鉴权方式 | 凭据/会话位置 |
|---|---|---|
| **Substack / CSDN / 掘金 / B站** | Windows 真实浏览器会话复用 | `ego`（`~/.local/bin/ego`，需 Windows 侧 `ego lite` 运行且已登录各平台） |
| **Linux.do** | 方式一：Discourse API；方式二：`ego` 会话 | API Key 存环境变量或 `~/.config/blog-publish.env`（`LINUXDO_API_KEY`、`LINUXDO_API_USERNAME`）；无 Key 走 `ego` |
| **Ghost（档案母库 & 图床 CDN）** | VPS SSH 直写 SQLite + scp 图片 | `context-osv6/avrag-rs/.env`（`VPS_MAIN_HOST/USER/PASSWORD`） |
| **公众号 / X（降级辅线）** | API 凭据 | `context-osv6/avrag-rs/.env` |

开工前先验证浏览器桥接：
```bash
ego check
```

---

## 第一步：生成多平台适配稿（`scripts/adapt_post.py`）

先将母稿归档为 `posts/<YYYY-MM-DD>-<slug>/`（若先推 Ghost 上线，可自动获取 `https://blog.contextlm.top/content/images/...` 永久 HTTPS 图片地址，彻底避免 CSDN/掘金本地图裂开）。

```bash
cd /home/chuan/blog
python3 scripts/adapt_post.py --post posts/<YYYY-MM-DD>-<slug>
```

脚本自动产出 `posts/<dir>/exports/` 下 4 份成稿：
- `substack.md`（取 `en.md`，自动校验表格兼容并附 Notes 短切片模板）
- `csdn.md`（取 `index.md`，自动剥离公众号残留话术，重写图片为 CDN HTTPS 地址，追加文末规范参考区）
- `juejin.md`（取 `index.md`，保留代码块与工程结构，重写 CDN 图片地址并附标签建议）
- `linuxdo.md`（取 `index.md`，转为 Discourse 紧凑论坛结构：一句话结论 + 对比表 + 局限声明）

可选参数：`--channel substack|csdn|juejin|linuxdo` 单通道导出；`--cdn-month YYYY/MM` 指定 Ghost CDN 路径（默认读取 `publish.json` 或按文章日期 `YYYY/MM` 推算）。

---

## 第二步：推送到各平台草稿箱 / 编辑器

### 通道 1：Substack（英文主阵地）
```bash
node /home/chuan/blog/scripts/ego_publish.mjs --channel substack --post /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>
```
- 行为：通过 `ego` 打开 Substack 创作者后台新建草稿页（使用 `.substack.com` 原生域），检测登录态，注入英文标题与正文，触发保存草稿，在点击最终“Publish / Send email”前暂停并截图交由人确认。

### 通道 2：CSDN（中文搜索底座）
```bash
node /home/chuan/blog/scripts/ego_publish.mjs --channel csdn --post /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>
```
- 行为：打开 `mp.csdn.net/mp_blog/creation/editor` Markdown 编辑器，填入搜索优化标题与 `exports/csdn.md` 正文，点击“保存草稿”。人审封面/分类/标签后点击发布。

### 通道 3：掘金（中文开发者社区）
```bash
node /home/chuan/blog/scripts/ego_publish.mjs --channel juejin --post /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>
```
- 行为：打开 `juejin.cn/editor/drafts/new`，填入标题与 `exports/juejin.md`，自动触发草稿保存，人工选分类与 3–5 个技术标签后发布。

### 通道 4：Linux.do（极客社区，双通道）
- **优先方式 A（Discourse API，适合已申请 User/Admin API Key）**：
  ```bash
  # 先从 ~/.config/blog-publish.env 加载 LINUXDO_API_KEY 与 LINUXDO_API_USERNAME
  python3 /home/chuan/blog/scripts/publish_linuxdo.py \
    --post /home/chuan/blog/posts/<YYYY-MM-DD>-<slug> \
    --category <分类ID> --dry-run
  # 核对无误后加 --publish 实发并写入 linuxdo-result.json
  ```
- **通用方式 B（`ego` 浏览器打开编辑器填稿）**：
  ```bash
  node /home/chuan/blog/scripts/ego_publish.mjs --channel linuxdo --post /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>
  ```
  打开 `linux.do` 新建主题弹窗/草稿，填入标题与 `exports/linuxdo.md`，人工确认版块与标签后点击创建主题。

### 通道 5：B站（无露脸无配音短片）
完整制作流程见 [bilibili-workflow.md](bilibili-workflow.md)。视频渲染为 `video/out.mp4` 后上传草稿/投稿页：
```bash
node /home/chuan/blog/scripts/ego_publish.mjs --channel bilibili --post /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>
```
- 打开 B 站创作中心投稿页（`member.bilibili.com/platform/upload/video/frame`），自动填充标题、简介、标签并触发文件上传与封面选择（或配合 `biliup` CLI 命令行投稿），最终投稿按钮由人确认；**务必勾选 AI 辅助生成声明（如适用）**。

---

## 归档底座：Ghost 博客（`blog.contextlm.top`，提供图床 CDN、交互沙盘与中文原版归档）

```bash
cd /home/chuan/context-osv6
bash scripts/deploy-blog-post.sh /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>/publish.json
```
*注：*
- *先跑 Ghost 发布的好处是图片会自动 scp 至 VPS `/data/ghost/content/images/<YYYY>/<MM>/` 并生成可公开访问的 HTTPS URL，随后运行 `adapt_post.py` 即可让 CSDN/掘金/Substack 直接引用有效图床链接，且 `deploy-blog-post.sh` 会自动重build 官网门户「最新文章」RSS。注意检查 `deploy-blog-post.sh` 内的 `CDN_DIR` 年月参数与文章月份一致。*
- ***中英文同步策略（SEO / Canonical 分权）**：*
  - *存量老文章不重发 Ghost（仓内绝大多数老稿已在线）。*
  - *新文章中文 `publish.json` 照常同步发布 Ghost（自引 canonical、未删改原版归档、交互沙盘宿主）。*
  - *英文 `en.md` 主发 `.substack.com` 原生域（Substack 不支持配置外部 `rel="canonical"`）；若同时用 `publish.en.json` 归档英文至 Ghost，应先发布 Substack，并在 `publish.en.json` 写入 `"canonical_url": "https://xingchuan0105.substack.com/p/<slug>"`，`deploy-blog-post.sh` 会写入 Ghost `posts.canonical_url`（由 Ghost 将 canonical 指向 Substack 并自动排除出 XML sitemap，防止双份英文页面竞争权重）。*

## 降级辅线：公众号与 X（可选顺手同步）
- 公众号草稿箱：`context-osv6/scripts/wechat-publish.py`（走 VPS 固定白名单出口推送）。
- X：`context-osv6/scripts/x-publish.py`（**以后不发文章或长推全文，仅用于转发 Substack 链接** + 1–2 句短导语）。

## 发布后闭环

1. 将回执 URL 填回文章 `index.md` frontmatter 的 `channels` 字段。
2. 更新 `index.md` 总目对应行。
3. 在 `log.md` 追加 `## [YYYY-MM-DD] publish | <slug>`。
