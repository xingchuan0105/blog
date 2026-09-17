#!/usr/bin/env python3
"""从个人语料挖掘英文词，生成 Rime 雾凇拼音的个人英文词库 en_custom.dict.yaml。

用法:
  mine_en_words.py [--repo DIR]... [--min-count N] [--dry-run]

默认挖 /home/chuan/context-osv6（git ls-files，自动尊重 .gitignore），
与 melt_eng 现有词库（en.dict.yaml / en_ext.dict.yaml）求差集后写入
Rime 用户目录 en_dicts/en_custom.dict.yaml，并确保 melt_eng.dict.yaml
的 import_tables 挂载了 en_custom（雾凇升级后重跑本脚本即可恢复挂载）。

手工排除词: 在 Rime 用户目录建 en_dicts/en_custom_exclude.txt，每行一个词。
"""
import argparse
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path

RIME_DIR = Path("/mnt/c/Users/xingc/AppData/Roaming/Rime")
EN_DICTS = RIME_DIR / "en_dicts"
OUT_DICT = EN_DICTS / "en_custom.dict.yaml"
EXCLUDE_FILE = EN_DICTS / "en_custom_exclude.txt"
MELT_DICT = RIME_DIR / "melt_eng.dict.yaml"

# 代码/文档类后缀；锁文件、压缩产物在 git ls-files 里也要跳过
TEXT_EXTS = {
    ".rs", ".py", ".ts", ".tsx", ".js", ".jsx", ".go", ".java", ".c", ".h",
    ".cpp", ".hpp", ".cs", ".rb", ".sh", ".bash", ".zsh", ".sql", ".lua",
    ".md", ".markdown", ".txt", ".rst", ".yaml", ".yml", ".toml", ".json",
    ".jsonl", ".xml", ".html", ".css", ".scss", ".vue", ".proto",
}
SKIP_NAMES = {
    "package-lock.json", "yarn.lock", "pnpm-lock.yaml", "cargo.lock",
    "poetry.lock", "go.sum", "composer.lock",
}
MAX_FILE_BYTES = 2 * 1024 * 1024

IDENT_RE = re.compile(r"[A-Za-z][A-Za-z0-9_]*")
CAMEL_RE = re.compile(r"[A-Z]+(?![a-z0-9])|[A-Z][a-z0-9]*|[a-z]+[0-9]*")
WORD_RE = re.compile(r"^[a-z]{3,30}$")


def split_token(tok: str):
    """snake_case / camelCase / ALLCAPS 拆成原子词: getHTTPResponse -> get/http/response"""
    out = []
    for part in tok.split("_"):
        out.extend(CAMEL_RE.findall(part))
    return out


def load_existing_vocab():
    """melt_eng 现有词库第一列（忽略注释/表头），用于求差集。"""
    vocab = set()
    for name in ("en.dict.yaml", "en_ext.dict.yaml"):
        path = EN_DICTS / name
        if not path.exists():
            continue
        for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
            if not line or line.startswith(("#", "-", " ")):
                continue
            vocab.add(line.split("\t")[0].strip().lower())
    return vocab


def load_exclusions():
    if not EXCLUDE_FILE.exists():
        return set()
    return {
        ln.strip().lower()
        for ln in EXCLUDE_FILE.read_text(encoding="utf-8", errors="ignore").splitlines()
        if ln.strip() and not ln.startswith("#")
    }


def weight_of(count: int) -> int:
    if count >= 200: return 100
    if count >= 50:  return 70
    if count >= 20:  return 50
    if count >= 8:   return 30
    return 15


def iter_repo_files(repo: Path):
    files = subprocess.run(
        ["git", "-C", str(repo), "ls-files"],
        capture_output=True, text=True, check=True,
    ).stdout.splitlines()
    for rel in files:
        p = repo / rel
        if p.suffix.lower() not in TEXT_EXTS or p.name.lower() in SKIP_NAMES:
            continue
        try:
            if p.stat().st_size > MAX_FILE_BYTES:
                continue
        except OSError:
            continue
        yield p


def mine(repos, min_count: int):
    counter: Counter = Counter()
    for repo in repos:
        n_files = 0
        for p in iter_repo_files(repo):
            n_files += 1
            text = p.read_text(encoding="utf-8", errors="ignore")
            for tok in IDENT_RE.findall(text):
                for w in split_token(tok):
                    w = w.lower()
                    if WORD_RE.match(w):
                        counter[w] += 1
        print(f"[mine] {repo}: {n_files} files", file=sys.stderr)
    return {w: c for w, c in counter.items() if c >= min_count}


def ensure_import_mount():
    """确保 melt_eng.dict.yaml 的 import_tables 顶部挂载 en_custom（幂等）。"""
    lines = MELT_DICT.read_text(encoding="utf-8").splitlines()
    entry = "  - en_dicts/en_custom"
    if any("en_dicts/en_custom" in ln for ln in lines):
        return False
    for i, ln in enumerate(lines):
        if re.match(r"\s+-\s+en_dicts/", ln):
            lines.insert(i, entry + "  # 个人词库（mine_en_words.py 生成，置于最上权重最高）")
            MELT_DICT.write_text("\n".join(lines) + "\n", encoding="utf-8")
            return True
    print("[mount] 未找到 import_tables 插入点，请手工检查 melt_eng.dict.yaml", file=sys.stderr)
    return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", action="append", default=[],
                    help="要挖的 git 仓库，可多次指定（默认 /home/chuan/context-osv6）")
    ap.add_argument("--min-count", type=int, default=4)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    repos = [Path(r) for r in (args.repo or ["/home/chuan/context-osv6"])]
    mined = mine(repos, args.min_count)
    existing = load_existing_vocab() | load_exclusions()
    fresh = {w: c for w, c in mined.items() if w not in existing}
    print(f"[mine] 语料词 {len(mined)}，已在官方词库 {len(mined) - len(fresh)}，新增 {len(fresh)}",
          file=sys.stderr)

    entries = sorted(fresh.items(), key=lambda kv: (-kv[1], kv[0]))
    body = "\n".join(f"{w}\t{w}\t{weight_of(c)}" for w, c in entries)
    header = (
        "# Rime dictionary\n# encoding: utf-8\n#\n"
        "# 个人英文词库 —— 由 mine_en_words.py 从个人语料挖掘生成，请勿手改\n"
        "# 手工排除: en_dicts/en_custom_exclude.txt（每行一词）后重跑本脚本\n"
        "---\nname: en_custom\nversion: \"1\"\nsort: by_weight\nuse_preset_vocabulary: false\n...\n\n"
    )
    if args.dry_run:
        print(header + body)
        return
    OUT_DICT.write_text(header + body + "\n", encoding="utf-8")
    print(f"[write] {OUT_DICT} ({len(entries)} 词)", file=sys.stderr)
    if ensure_import_mount():
        print("[mount] 已在 melt_eng.dict.yaml 挂载 en_dicts/en_custom", file=sys.stderr)
    print("[done] 请重新部署（WeaselDeployer.exe /deploy）后生效", file=sys.stderr)


if __name__ == "__main__":
    main()
