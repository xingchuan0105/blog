#!/usr/bin/env python3
"""Adapt a post directory (index.md / en.md) into exports/{substack,csdn,juejin,linuxdo}.md."""
import argparse
import json
import os
import re
import sys
import urllib.request
from pathlib import Path

try:
    import yaml
except ImportError:
    yaml = None


def parse_frontmatter(text: str):
    if not text.startswith("---"):
        return {}, text
    parts = text.split("---", 2)
    if len(parts) != 3:
        return {}, text
    raw_fm, body = parts[1], parts[2]
    fm = {}
    if yaml is not None:
        fm = yaml.safe_load(raw_fm) or {}
    else:
        for line in raw_fm.splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                fm[k.strip()] = v.strip().strip('"\'')
    return fm, body.lstrip("\n")


def strip_leading_h1(body: str):
    lines = body.splitlines()
    title = ""
    if lines and lines[0].startswith("# "):
        title = lines[0][2:].strip()
        lines = lines[1:]
        while lines and not lines[0].strip():
            lines = lines[1:]
    return title, "\n".join(lines)


def clean_wechat_legacy(body: str) -> str:
    body = re.sub(r'^>\s*作者:\s*.*?\|\s*发布时间:.*?\n+', '', body, flags=re.M)
    body = body.replace("点击上方蓝字关注我们", "")
    return body.strip()


def fetch_live_ghost_images(ghost_url: str) -> dict:
    """Best-effort fetch of already-uploaded Ghost CDN image URLs by basename."""
    if not ghost_url:
        return {}
    try:
        req = urllib.request.Request(ghost_url, headers={"User-Agent": "blog-adapt/1.0"})
        with urllib.request.urlopen(req, timeout=8) as resp:
            html = resp.read().decode("utf-8", errors="ignore")
        urls = re.findall(r'https://blog\.contextlm\.top/content/images/[^"\')\s>]+', html)
        mapping = {}
        for u in urls:
            mapping[os.path.basename(u)] = u
            # Also map suffix after `<slug>-`
            if "-" in os.path.basename(u):
                mapping[u] = u
        return mapping
    except Exception:
        return {}


def resolve_cdn_month(fm: dict, post_dir: Path) -> str:
    date_str = str(fm.get("date", "")).strip('"\'')
    if not date_str:
        m = re.match(r"(\d{4}-\d{2})-\d{2}-", post_dir.name)
        if m:
            date_str = m.group(1) + "-01"
    if date_str >= "2026-11-01":
        return date_str[:7].replace("-", "/")
    return "2026/09"


def rewrite_images(body: str, slug: str, cdn_month: str, live_map: dict, post_dir: Path):
    warnings = []

    def repl(match):
        alt, rel = match.group(1), match.group(2).strip()
        if rel.startswith("http://") or rel.startswith("https://"):
            return match.group(0)
        base = os.path.basename(rel)
        local_exists = (post_dir / rel).exists()
        if not local_exists:
            warnings.append(f"Missing local image: {rel}")
        # Check live Ghost HTML first
        expected_dest = f"{slug}-{base}"
        if expected_dest in live_map:
            url = live_map[expected_dest]
        else:
            matched = [v for k, v in live_map.items() if k.endswith(base)]
            if matched:
                url = matched[0]
            else:
                url = f"https://blog.contextlm.top/content/images/{cdn_month}/{expected_dest}"
                if not live_map:
                    warnings.append(f"Image mapped by convention (verify CDN uploaded): {url}")
        return f"![{alt}]({url})"

    new_body = re.sub(r'!\[([^\]]*)\]\(([^)\s]+)\)', repl, body)
    return new_body, warnings


def split_references(body: str):
    m = re.search(r'\n(#{2,3}\s*(?:引用与素材|引用与参考|参考与素材|References).*)$', body, re.S)
    if not m:
        return body, ""
    return body[:m.start()].strip(), m.group(1).strip()


def adapt_csdn(title: str, body: str, fm: dict) -> str:
    main, refs = split_references(body)
    excerpt = ""
    # Extract blockquote hook as TL;DR
    m_q = re.match(r'(^>\s*.*(?:\n>\s*.*)*)\n+', main)
    if m_q:
        quote_text = re.sub(r'^>\s?', '', m_q.group(1), flags=re.M).replace("\n", " ").strip()
        excerpt = quote_text
        rest = main[m_q.end():].strip()
    else:
        rest = main
    header = [
        f"<!-- CSDN 适配版 | 建议标题格式：[核心技术/痛点] {title} -->",
        f"<!-- 建议标签：{', '.join(fm.get('tags', [])) if isinstance(fm.get('tags'), list) else fm.get('tags', '')} -->",
        "",
        f"> **核心导读**：{excerpt or '本文基于真实工程与业务实践拆解核心机制与选型边界，结论与实测数据置于前段。'}",
        "",
        "",
    ]
    footer = []
    if refs:
        footer = ["", "---", "", refs.replace("### ", "## ")]
    ghost_url = (fm.get("channels") or {}).get("ghost", "") if isinstance(fm.get("channels"), dict) else ""
    if ghost_url:
        footer += ["", f"> 原文归档与完整勘误：`{ghost_url}`"]
    return "\n".join(header) + rest + "\n" + "\n".join(footer) + "\n"


def adapt_juejin(title: str, body: str, fm: dict) -> str:
    main, refs = split_references(body)
    tags = fm.get("tags", [])
    if isinstance(tags, list):
        tag_hint = ", ".join(str(t) for t in tags) or "人工智能, Agent, 大模型"
    else:
        tag_hint = str(tags) or "人工智能, Agent, 大模型"
    header = [
        f"<!-- 掘金适配版 | 推荐标签：{tag_hint} -->",
        f"# {title}",
        "",
    ]
    out = "\n".join(header) + main
    if refs:
        out += "\n\n---\n\n" + refs
    return out + "\n"


def adapt_linuxdo(title: str, body: str, fm: dict) -> str:
    main, refs = split_references(body)
    m_q = re.match(r'(^>\s*.*(?:\n>\s*.*)*)\n+', main)
    tldr = ""
    if m_q:
        tldr = re.sub(r'^>\s?', '', m_q.group(1), flags=re.M).replace("\n", " ").strip()
        rest = main[m_q.end():].strip()
    else:
        rest = main
    lines = [
        f"<!-- Linux.do Discourse 适配版 | 发帖标题：{title} -->",
        "## TL;DR",
        tldr or "（补充一句核心结论：解决了什么痛点 / 实测节省或提升多少 / 适用与不适用边界）",
        "",
        "---",
        "",
        rest,
    ]
    if refs:
        lines += ["", "---", "", refs]
    return "\n".join(lines) + "\n"


def adapt_substack(title: str, en_body: str, fm: dict) -> str:
    main, refs = split_references(en_body)
    # Warn if wide Markdown tables exist (Substack ProseMirror flattens/breaks complex tables)
    has_table = bool(re.search(r'^\|.+\|\s*\n\|[-: |]+\|', main, re.M))
    note_hint = (
        "<!-- Substack Notes 切片建议（发完长文后拆 2-3 条发 Notes）：\n"
        "1. 挑文中一组反常识数字/实测对照表截图 + 3 句短评（结尾不放外链，或放首条回复）\n"
        "2. 挑一个具体工程踩坑细节 + 提问句，去同温层 5-10 个 AI Builder Notes 下互动。\n"
        "注意：Substack ProseMirror 编辑器对宽 Markdown 表格支持较弱，建议将表格转为截图或分条列表。\n"
        "-->\n\n"
    )
    if has_table:
        note_hint = "<!-- [ALERT] 检测到 Markdown 表格：粘贴进 Substack 编辑器前建议转为图片或精简列表。 -->\n" + note_hint
    out = note_hint + f"# {title}\n\n" + main
    if refs:
        out += "\n\n---\n\n" + refs
    out += "\n\n---\n\n*What broke or surprised you most when applying this in your own workflow? Leave a note in the comments.*\n"
    return out


def main():
    ap = argparse.ArgumentParser(description="Adapt post into exports/{substack,csdn,juejin,linuxdo}.md")
    ap.add_argument("--post", required=True, help="Post directory path (e.g. posts/2026-11-13-...)")
    ap.add_argument("--channel", default="all", choices=["all", "substack", "csdn", "juejin", "linuxdo"])
    ap.add_argument("--cdn-month", default="", help="Override Ghost CDN YYYY/MM (default auto)")
    ap.add_argument("--no-live", action="store_true", help="Skip querying live Ghost page for CDN image URLs")
    args = ap.parse_args()

    post_dir = Path(args.post).resolve()
    idx_path = post_dir / "index.md"
    if not idx_path.exists():
        print(f"Error: {idx_path} not found", file=sys.stderr)
        sys.exit(1)

    raw_zh = idx_path.read_text(encoding="utf-8")
    fm, body_zh = parse_frontmatter(raw_zh)
    h1_title, body_zh = strip_leading_h1(body_zh)
    title = str(fm.get("title") or h1_title or post_dir.name).strip()
    slug = str(fm.get("slug") or post_dir.name[11:]).strip()
    body_zh = clean_wechat_legacy(body_zh)

    cdn_month = args.cdn_month or resolve_cdn_month(fm, post_dir)
    ghost_url = ""
    if isinstance(fm.get("channels"), dict):
        ghost_url = str(fm["channels"].get("ghost") or "").strip()
    live_map = {} if args.no_live else fetch_live_ghost_images(ghost_url)

    body_zh_cdn, warnings = rewrite_images(body_zh, slug, cdn_month, live_map, post_dir)

    exports_dir = post_dir / "exports"
    exports_dir.mkdir(exist_ok=True)

    channels = ["substack", "csdn", "juejin", "linuxdo"] if args.channel == "all" else [args.channel]
    written = []

    if "csdn" in channels:
        p = exports_dir / "csdn.md"
        p.write_text(adapt_csdn(title, body_zh_cdn, fm), encoding="utf-8")
        written.append(str(p))

    if "juejin" in channels:
        p = exports_dir / "juejin.md"
        p.write_text(adapt_juejin(title, body_zh_cdn, fm), encoding="utf-8")
        written.append(str(p))

    if "linuxdo" in channels:
        p = exports_dir / "linuxdo.md"
        p.write_text(adapt_linuxdo(title, body_zh_cdn, fm), encoding="utf-8")
        written.append(str(p))

    if "substack" in channels:
        en_path = post_dir / "en.md"
        if en_path.exists():
            raw_en = en_path.read_text(encoding="utf-8")
            fm_en, body_en = parse_frontmatter(raw_en)
            h1_en, body_en = strip_leading_h1(body_en)
            en_title = str(fm_en.get("title") or h1_en or title).strip()
            en_slug = str(fm_en.get("slug") or f"en-{slug}").strip()
            en_ghost = (fm_en.get("channels") or {}).get("ghost", "") if isinstance(fm_en.get("channels"), dict) else ""
            en_live = {} if args.no_live else fetch_live_ghost_images(en_ghost)
            if not en_live and live_map:
                en_live = live_map
            body_en_cdn, warn_en = rewrite_images(body_en, en_slug, cdn_month, en_live, post_dir)
            warnings.extend(warn_en)
            p = exports_dir / "substack.md"
            p.write_text(adapt_substack(en_title, body_en_cdn, fm_en), encoding="utf-8")
            written.append(str(p))
        else:
            print(f"Note: {en_path} not found; skipped exports/substack.md", file=sys.stderr)

    print("Generated:")
    for w in written:
        print(f"  - {w}")
    if warnings:
        print("Warnings:")
        for w in sorted(set(warnings)):
            print(f"  ! {w}")


if __name__ == "__main__":
    main()
