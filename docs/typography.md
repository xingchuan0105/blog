# 排版规范（手稿定稿前自检）

适用范围：`posts/`、`drafts/` 里的所有手稿（`index.md`）。排版产物（wechat.html / Ghost HTML）由 `article_html.py` 自动生成，**不在手稿里做任何为某个渠道定制的样式**。

## 字距与标点

- **盘古之白**：中文字与拉丁字母/数字之间空一格：`小狼毫 0.17`、`1818 个词`、`AI 模型`。例外：全角标点两侧不加空格（`（context-osv6）` 不写成 `（ context-osv6 ）`）。
- **标点全角**：中文语境用 `，。？！：；、“”……——`；半角符号只出现在英文原句、代码、URL 里。
- **引号统一用弯引号 `“”`**，不用直角引号 `「」`、不用直引号 `"`（本仓 47 篇语料均为弯引号）。
- 省略号用 `……`（六点），破折号用 `——`（双连），不要混用 `...` / `--`。
- 专有名词按官方大小写：GitHub、iPhone、ChatGPT、WeChat、Rime/Weasel、melt_eng。

## Markdown 结构约定

- 一篇一个 `#` 主标题；`##` 小节、`###` 引用清单/子节，不跳级。
- 开头 `>` 引语破题是本博客的体例（近 5 篇定型），延续使用。
- **真枚举用列表**：步骤、并列项写成 `1.` / `-` 列表，不用"第一步/第二步"藏在长段落里。装饰性排比仍用段落。
- 代码、脚本名、命令、文件名一律行内 code：`` `mine_en_words.py` ``、`` `git ls-files` ``。
- 表格只用于真正的对照数据；引用/素材清单用 `-` 列表放在文末 `### 引用与素材` 下。
- 行尾不留空格；段间一行空行；文件结尾单换行。
- 图片相对引用 `images/<file>`，alt 写场景描述（Ghost/公众号都会渲染 alt）。

## frontmatter（手稿与发布的接口）

```yaml
title: "..."        # 发布时的标题
slug: <kebab>       # Ghost URL 主键
date: YYYY-MM-DD    # 首发日期
status: draft | published | wechat-only…
tags: [观点|合集|分享]
channels:
  ghost: "<线上 URL 或空>"
  wechat: true | false | pending备注
```

`article_html.py` 会剥离 frontmatter 与首个 `#` 行再渲染——**正文从引语/首段开始写**，不要把标题重复一遍。

## 定稿自检清单（发前 30 秒）

- [ ] CJK↔拉丁/数字空格扫一遍（`grep -nP '[\x{4e00}-\x{9fff}][A-Za-z0-9]|[A-Za-z0-9][\x{4e00}-\x{9fff}]'` 应为空，代码块除外）
- [ ] 无半角标点贴着中文、无 `「」`/`"` 混入、无行尾空格
- [ ] 枚举处已用列表；脚本名带 backtick
- [ ] frontmatter 字段齐全，`status` 与实际状态一致
