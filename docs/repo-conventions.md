# 仓库管理规范（写作仓落地版）

## 结构：folder-per-post

```
posts/<YYYY-MM-DD>-<slug>/
  index.md        # 中文真源（YAML frontmatter + 正文）
  en.md           # 英文真源（如有英文版）
  images/         # 本篇全部配图：封面、插图，手稿内一律相对引用 images/xx.jpg
  exports/        # 渠道适配导出产物（由 scripts/adapt_post.py 自动生成）
    substack.md   # Substack 英文发文稿 + Notes 切片建议
    csdn.md       # CSDN 发文稿（CDN 图床链接 + 搜索向结构）
    juejin.md     # 掘金发文稿（工程向标签提示 + CDN 图床链接）
    linuxdo.md    # Linux.do Discourse 论坛发帖稿
  video/          # B站无声视觉短片工程（由 init_bili_video.py / render_bili_video.mjs 生成）
    storyboard.json  # 分镜与卡点字幕脚本（110–160s）
    scene.html       # 独立 HTML5 Canvas 动效引擎页
    out.mp4          # 渲染成品（1920×1080 60fps + BGM）
    cover.jpg        # B站封面（1146×717 或 1920×1080，≤8 字大字）
  publish.json    # Ghost 中文发布配置
  publish.en.json # Ghost 英文发布配置（可选；如与 Substack 双发应配 canonical_url 指向 Substack）
  *-result.json   # 各平台推送回执（linuxdo-result.json / bilibili-result.json 等）
  variants/       # 过程稿：初稿、润色稿、历史抓取备份
```

- **一篇一目录，图随文走**。手稿里图片永远相对引用 `images/<file>`；对外分发到 CSDN/掘金/Substack 时，由 `scripts/adapt_post.py` 自动按 Ghost CDN 映射重写为 HTTPS 地址（确保图片已随 Ghost 部署上传 CDN，或手动上传图床）。
- **slug 即主键**：目录名 `<YYYY-MM-DD>-<slug>` 中的 slug 为全仓库唯一主键。
- **frontmatter 字段**：
  ```yaml
  title: "..."
  author: "邢川"
  date: "YYYY-MM-DD"
  slug: "<kebab-case>"
  status: draft | published
  tags: [观点|合集|分享|技术]
  channels:
    substack: ""          # Substack URL 或 pending
    csdn: ""              # CSDN URL 或 pending
    juejin: ""            # 掘金 URL 或 pending
    linuxdo: ""           # Linux.do 帖子 URL 或 pending
    bilibili: ""          # B站 BV 号/URL 或 pending
    ghost: ""             # 档案母库 URL（blog.contextlm.top/<slug>/）
    wechat: ""            # 辅线状态
  ```
- **`posts/` = 已定稿发布记录**；过程草稿统一放在 `drafts/` 或对应文章的 `variants/`。

## 流转：ideas → drafts → posts → exports / video

1. `ideas/` 一句话选题，一行一条，攒着不展开。
2. `drafts/<slug>.md` 写作中稿件，`status: draft`，需先过 [editorial-gate.md](editorial-gate.md)（长文线）与 [typography.md](typography.md)。
3. 入库与档案化：定稿移入 `posts/<YYYY-MM-DD>-<slug>/`，配图归入 `images/`，优先推 Ghost 母库（使图片上线 CDN 获得稳定 HTTPS 链接）。
4. 渠道适配：运行 `python3 scripts/adapt_post.py --post posts/<dir>` 生成 `exports/` 四端成稿。
5. 分发推送：经 `publish_linuxdo.py` 或 `ego_publish.mjs` 推至 Substack / CSDN / 掘金 / Linux.do。
6. 视频转化（精选篇目）：运行 `init_bili_video.py` 与 `render_bili_video.mjs` 生成 B 站无声视觉短片并经 `ego` 上传。
7. 台账同步：每次入库/发布/修订，更新 `index.md` 对应行 + `log.md` 追加记录。

## 历史遗留说明

- 历史文章中的 `wechat.html`、`zhihu.docx`、`zhihu.html`、`thread.json`、`x-result.json` 保留原位不删，作为档案证据。
- 早期公众号迁移稿（`01–42`）本地 `images/` 均已就位（正文已无 `mp.weixin.qq.com` 远程图片链接）；但重发到 CSDN 时会拒绝 `blog.contextlm.top` 外链（提示“外链图片转存失败”），需经 `ego_publish.mjs` 内置上传链路把本地图直传 CSDN 图床。
