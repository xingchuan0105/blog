#!/usr/bin/env python3
"""Publish exports/linuxdo.md to Linux.do via Discourse REST API (dry-run by default)."""
import argparse
import json
import os
import re
import sys
from pathlib import Path

import requests


def load_env_file(path: Path):
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"\''))


def extract_title_and_body(md_text: str, fallback_title: str):
    lines = md_text.splitlines()
    title = fallback_title
    out_lines = []
    for line in lines:
        m = re.match(r'<!--\s*Linux\.do.*?发帖标题：(.+?)\s*-->', line)
        if m:
            title = m.group(1).strip()
            continue
        if line.startswith("<!--") and line.endswith("-->"):
            continue
        out_lines.append(line)
    return title, "\n".join(out_lines).strip()


def main():
    ap = argparse.ArgumentParser(description="Publish adapted markdown to Linux.do Discourse API")
    ap.add_argument("--post", required=True, help="Post directory (e.g. posts/2026-11-13-...)")
    ap.add_argument("--category", type=int, default=0, help="Discourse category ID (use --list-categories to inspect)")
    ap.add_argument("--tags", nargs="*", default=[], help="Discourse tags")
    ap.add_argument("--base-url", default="https://linux.do")
    ap.add_argument("--list-categories", action="store_true", help="Fetch and print category IDs")
    ap.add_argument("--publish", action="store_true", help="Actually POST to Discourse (default is dry-run)")
    args = ap.parse_args()

    load_env_file(Path.home() / ".config" / "blog-publish.env")
    load_env_file(Path("/home/chuan/context-osv6/avrag-rs/.env"))

    api_key = os.environ.get("LINUXDO_API_KEY", "").strip()
    api_user = os.environ.get("LINUXDO_API_USERNAME", "").strip()

    if args.list_categories:
        headers = {}
        if api_key and api_user:
            headers = {"Api-Key": api_key, "Api-Username": api_user}
        r = requests.get(f"{args.base_url}/categories.json", headers=headers, timeout=15)
        r.raise_for_status()
        cats = r.json().get("category_list", {}).get("categories", [])
        for c in cats:
            print(f"{c['id']:4d} | {c['name']} ({c.get('slug', '')})")
        return

    post_dir = Path(args.post).resolve()
    md_path = post_dir / "exports" / "linuxdo.md"
    if not md_path.exists():
        print(f"Error: {md_path} not found. Run scripts/adapt_post.py first.", file=sys.stderr)
        sys.exit(1)

    title, raw_body = extract_title_and_body(md_path.read_text(encoding="utf-8"), post_dir.name)
    payload = {
        "title": title,
        "raw": raw_body,
    }
    if args.category > 0:
        payload["category"] = args.category
    if args.tags:
        payload["tags"] = args.tags

    if not args.publish:
        print("=== DRY-RUN Linux.do Discourse Payload ===")
        print(f"Endpoint : {args.base_url}/posts.json")
        print(f"Title    : {title}")
        print(f"Category : {args.category or '(unset - pass --category <id>)'}")
        print(f"Tags     : {args.tags}")
        print(f"Body len : {len(raw_body)} chars")
        print(f"API Auth : {'configured' if (api_key and api_user) else 'MISSING (use ego_publish.mjs --channel linuxdo or set LINUXDO_API_KEY)'}")
        print("\n--- First 400 chars ---\n" + raw_body[:400])
        return

    if not (api_key and api_user):
        print("Error: LINUXDO_API_KEY and LINUXDO_API_USERNAME required for --publish. Alternatively use scripts/ego_publish.mjs --channel linuxdo.", file=sys.stderr)
        sys.exit(1)
    if args.category <= 0:
        print("Error: --category <id> is required for --publish (run with --list-categories to inspect).", file=sys.stderr)
        sys.exit(1)

    resp = requests.post(
        f"{args.base_url}/posts.json",
        headers={
            "Api-Key": api_key,
            "Api-Username": api_user,
            "Content-Type": "application/json",
        },
        json=payload,
        timeout=20,
    )
    if resp.status_code >= 400:
        print(f"Error HTTP {resp.status_code}: {resp.text[:500]}", file=sys.stderr)
        sys.exit(1)

    data = resp.json()
    topic_id = data.get("topic_id")
    topic_url = f"{args.base_url}/t/topic/{topic_id}" if topic_id else ""
    result = {
        "topic_id": topic_id,
        "post_id": data.get("id"),
        "url": topic_url,
        "title": title,
    }
    res_path = post_dir / "linuxdo-result.json"
    res_path.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Published: {topic_url}")
    print(f"Receipt  : {res_path}")


if __name__ == "__main__":
    main()
