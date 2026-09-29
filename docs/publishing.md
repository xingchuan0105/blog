# 发布链路手册（已跑通路径）

四条发布通道：**Ghost 博客**（blog.contextlm.top，主阵地）、**微信公众号**（草稿箱）、Ghost Admin API（仅草稿）、**X thread**（英文版全文）。

## 凭据位置（只记位置，不记值）

| 凭据 | 位置 |
|---|---|
| VPS SSH（`VPS_MAIN_HOST/USER/PASSWORD`） | `context-osv6/avrag-rs/.env` |
| 公众号（`WECHAT_APP_ID/APP_SECRET`） | 同上 |
| X API（`X_API_KEY/X_API_SECRET/X_ACCESS_TOKEN/X_ACCESS_TOKEN_SECRET`） | 同上 |
| Ghost Admin API key（`GHOST_ADMIN_API_KEY`，`id:secret`） | `contextlm-marketing/.env` |
| Ghost 后台账号 | `admin@contextlm.com`（2026-05-24 重置过弱密码，登录后先确认/修改；VPS docker-compose 里 `security__staffDeviceVerification=false` 免设备验证） |

后台入口：`https://blog.contextlm.top/ghost/`。

## 通道 A：Ghost 正式发布（首选，已验证）

```bash
cd /home/chuan/context-osv6
bash scripts/deploy-blog-post.sh /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>/publish.json
```

`publish.json` 字段：`input`（手稿绝对路径）、`title`、`slug`、`author`、`excerpt`、`cover`（本地封面绝对路径）、`blog_url`、可选 `tags`（标签名数组，远端自动建 tag 并挂到 post）。本仓每篇 `posts/<YYYY-MM-DD>-<slug>/publish.json` 已按此生成。

脚本做的事（无需手工重复）：
1. `scripts/article_html.py manifest` 列出手稿引用的本地图片 → scp 到 VPS `/data/ghost/content/images/<YYYY>/<MM>/`，正文引用重写为 CDN URL；
2. `article_html.py ghost` 转 Ghost HTML → `/tmp/post_payload.json`；
3. SSH 进 VPS：备份 `ghost.db` → 停 `ghost-blog` 容器 → sqlite 直写 posts 表（按 slug 更新或插入，status=published）→ 起容器；
4. curl 验证 `https://blog.contextlm.top/<slug>/` 返回 200。

**注意**：脚本内图片目录与 CDN 前缀硬编码为 `2026/09`（`CDN_DIR`、`FEATURE_IMAGE_URL`）。跨月发布前先改脚本里的年月，或接受图片归档在 09 目录（URL 仍能访问，无实际影响）。

## 通道 B：Ghost Admin API（仅草稿，营销文流程用）

```bash
cd /home/chuan/contextlm-marketing
set -a && source .env && set +a
python3 pipelines/ghost_push_draft.py /home/chuan/blog/drafts/<file>.md   # 或 posts/<YYYY-MM-DD>-<slug>/index.md
```

规则（来自 `runbooks/publish-gate.md`）：**API/脚本只建 draft，发布按钮只能人点**。配图另有 `pipelines/ghost_upload_image.py`。

## 通道 C：微信公众号草稿箱

```bash
cd /home/chuan/context-osv6
python3 scripts/wechat-publish.py \
  --input /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>/index.md \
  --title "<标题>" --cover <封面图> --digest "<摘要>" \
  --push --result /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>/wechat-result.json
```

- 仅导出不推送：把 `--push` 换成 `--export out.html`（产出可直接粘贴进公众号编辑器的内联样式 HTML，本仓 `posts/*/wechat.html` 即此物）。
- `--update-draft <media_id>` 原地更新已有草稿；`--thumb-id` 复用已传封面。
- **IP 白名单**：`errcode 40164` = 当前出口 IP 不在公众号后台白名单。**本机 IP 容易变，VPS IP 固定且已加白——优先走 VPS 出口推送**：
  ```bash
  # 在本仓所在 WSL 执行；凭据经环境变量注入，不落 VPS 磁盘
  cd /home/chuan/context-osv6 && set -a && source avrag-rs/.env && set +a
  S="$VPS_MAIN_USER@$VPS_MAIN_HOST"
  sshpass -p "$VPS_MAIN_PASSWORD" ssh -o StrictHostKeyChecking=no "$S" "mkdir -p /tmp/wpub"
  sshpass -p "$VPS_MAIN_PASSWORD" scp -o StrictHostKeyChecking=no \
    scripts/wechat-publish.py scripts/article_html.py \
    /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>/index.md \
    /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>/images/00-cover-2x1.jpg "$S:/tmp/wpub/"
  sshpass -p "$VPS_MAIN_PASSWORD" ssh "$S" \
    "cd /tmp/wpub && WECHAT_APP_ID='$WECHAT_APP_ID' WECHAT_APP_SECRET='$WECHAT_APP_SECRET' \
     python3 wechat-publish.py --input index.md --title '<标题>' --digest '<摘要>' \
     --cover 00-cover-2x1.jpg --push --result wechat-result.json && cat wechat-result.json"
  # 回存回执
  sshpass -p "$VPS_MAIN_PASSWORD" scp "$S:/tmp/wpub/wechat-result.json" \
    /home/chuan/blog/posts/<YYYY-MM-DD>-<slug>/wechat-result.json
  ```
- 推送只进**草稿箱**；群发/发布在公众号后台由人操作。

## 通道 D：X thread（英文全文）

约定：英文手稿 `posts/<dir>/en.md`，Ghost 配置 `publish.en.json`（`slug` 统一 `en-<原slug>`，`tags: ["English"]`），thread 定义 `thread.json`，发推回执 `x-result.json`。英文文章入口 = `https://blog.contextlm.top/tag/english/`。

```bash
cd /home/chuan/context-osv6
# 1. Ghost 发英文全文（同通道 A）
bash scripts/deploy-blog-post.sh /home/chuan/blog/posts/<dir>/publish.en.json

# 2. 拆分 thread 并预览
python3 scripts/x-publish.py split \
  --input /home/chuan/blog/posts/<dir>/en.md \
  --output /home/chuan/blog/posts/<dir>/thread.json \
  --title "<英文标题>" --link "https://blog.contextlm.top/en-<slug>/"

# 3. 干跑：逐条看推文与费用
python3 scripts/x-publish.py post \
  --thread /home/chuan/blog/posts/<dir>/thread.json \
  --result /home/chuan/blog/posts/<dir>/x-result.json --dry-run

# 4. 实发（去掉 --dry-run）
```

- **拆分规则**：按 markdown 块→段落→句→词逐级贪心装填，≤280 字符/推（非会员上限），`i/N` 前缀编号，跨块续接加 `…` 标记；`References/引用` 标题后内容不进 thread；文内链接被剥掉（含 URL 的推 $0.20/条，普通推 $0.015/条），博客链接只在末条。
- **断点续传**：每条发完即写 `x-result.json`；中断/余额不足（HTTP 402）后重跑自动从断条继续。thread.json 改动后 hash 不匹配则从头发。
- **节奏**：批量发布每天 1–2 个 thread，避免新号触发风控；`--interval` 控制条间间隔（默认 2s）。
- X API 为 pay-per-use：credit 在 developer.x.com 预购；干跑输出预估费用。

## VPS 事实

- 主机：`VPS_MAIN_HOST`（43.161.220.253），Ghost 跑在 docker `ghost-blog`，数据 `/data/ghost/`（独立挂载 40G 盘），DB = `/data/ghost/content/data/ghost.db`（SQLite）。
- Nginx 反代 + Let's Encrypt SSL；配置源在 `context-osv6/deploy/nginx/ghost.conf`，站点部署走 `scripts/deploy-public-sites.sh`。
- 查线上文章元数据（只读）：
  ```bash
  cd /home/chuan/context-osv6 && set -a && source avrag-rs/.env && set +a
  sshpass -p "$VPS_MAIN_PASSWORD" ssh "$VPS_MAIN_USER@$VPS_MAIN_HOST" \
    "sqlite3 /data/ghost/content/data/ghost.db 'SELECT slug,title,published_at FROM posts WHERE type=\"post\"'"
  ```

## 发布后

- 更新 `index.md` 对应行（渠道状态、URL）。
- `log.md` 追加 `## [YYYY-MM-DD] publish | <slug>`。
