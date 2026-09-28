# 仓库管理规范（写作仓最佳实践落地版）

## 结构：folder-per-post

```
posts/<YYYY-MM-DD>-<slug>/
  index.md        # 手稿（YAML frontmatter + 正文），发布脚本的 input
  images/         # 本篇全部图：封面、插图。相对引用 images/xx.jpg
  publish.json    # Ghost 发布配置（deploy-blog-post.sh 的参数文件）
  wechat.html     # 公众号排版产物（wechat-publish.py --export）
  ghost.html      # （少数篇有）Ghost HTML 产物
  *-result.json   # 推送回执（draft media_id / 验证结果）
  variants/       # 本篇的过程稿：初稿、润色稿、公众号改写版
```

- **一篇一目录，图随文走**。图片永远相对引用 `images/<file>`，不放公共图床目录，不引用 `E:\`、`C:\`、`/home/chuan/...` 等机器绝对路径（历史稿里的 `mp.weixin.qq.com` 远程图是例外：那是迁移遗留，见"已知缺口"）。
- **slug 即主键**：目录名 = Ghost slug（拼音/英文 kebab-case）。未上过 Ghost 的用短英文自造 slug。改名 = 改线上 URL，慎重。
- **frontmatter 字段**：`title, author, date, source(原公号链接,如有), slug, status, tags, channels.ghost, channels.wechat`。新稿至少写 `title/date/slug/status: draft`。
- **`posts/` = 已发表记录**，内容应与线上对齐；修改手稿意味着要重发（见 publishing.md）。过程稿一律进 `variants/` 或 `drafts/`，不与定稿混。

## 流转：ideas → drafts → posts

1. `ideas/` 一句话选题，一行一条，攒着不展开。
2. `drafts/<slug>.md`（图多时也可成目录）写作中稿件，`status: draft`。
3. 发布：手稿定稿 → 补 frontmatter + `publish.json` → 按 publishing.md 发 Ghost/公众号 → **移入** `posts/<YYYY-MM-DD>-<slug>/`，过程稿收进 `variants/`。
4. 每次入库/发布/大改：`index.md` 更新对应行 + `log.md` 追加一行。

## 素材管理

- **封面与插图源**通常在 Windows 侧：`E:\OneDrive\桌面`（AI 出图集散地）、Typora 图床 `C:\Users\xingc\AppData\Roaming\Typora\typora-user-images`。入库动作 = **复制**进 `posts/<YYYY-MM-DD>-<slug>/images/` 并把引用改相对路径——源文件日后可能被清理，仓内必须自足。
- **素材即证据**：手稿引用的每张图都要在 images/ 里找得到；收稿时缺图先补（桌面/Typora/CDN 回抓）。
- 外部引用（原文链接、资料页）留在 frontmatter `source` 或正文链接，不复制第三方全文进仓。

## 索引与日志

- `index.md`：全量总目，一行一篇：`日期 | 标题 | slug | 标签 | ghost | 公众号 | 备注`。发布状态以 Ghost 线上为准（查询命令见 publishing.md）。
- `log.md`：追加式，倒序，`## [YYYY-MM-DD] <op> | <对象>`，op ∈ `ingest / publish / revise / lint / restructure`。
- 定期 lint：孤立 post（index 漏登）、缺图、frontmatter 缺字段、`drafts/` 里超期未发的稿——顺手修或写进 log 提醒作者。

## 已知缺口（接手者注意）

- 35 篇迁移稿正文仍引用 `mp.weixin.qq.com` 图片（45 处）——线上 Ghost HTML 已是本地化图，手稿是抓取原貌；若重发这些篇，先用线上 HTML 或按 publishing.md 通道 A 重跑图片本地化。
- `publish.json` 里 `cover` 为空的篇目表示线上无 feature image。
- 近期 5 篇的 `publish.json` 为本仓重生成版本（input 指向本仓路径），与 context-osv6 里原文件路径不同——效果等价。
