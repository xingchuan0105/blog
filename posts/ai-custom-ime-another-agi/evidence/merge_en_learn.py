#!/usr/bin/env python3
"""把 en_learn.lua 记录的上屏英文（en_learn_log.txt）并入 en_custom 词库并部署。

流程:
  1. 统计 Rime 用户目录 en_learn_log.txt 的词频
  2. 出现 >= --min-count 次、且不在 melt_eng 现有词库的词并入 en_custom.dict.yaml
  3. 清空 en_learn_log.txt
  4. 调 WeaselDeployer.exe /deploy 重新部署

用法: merge_en_learn.py [--min-count 2] [--no-deploy] [--dry-run]
可挂 Windows 计划任务每周运行: wsl -e /home/chuan/bin/rime-en/merge_en_learn.py
"""
import argparse
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path

RIME_DIR = Path("/mnt/c/Users/xingc/AppData/Roaming/Rime")
EN_DICTS = RIME_DIR / "en_dicts"
EN_CUSTOM = EN_DICTS / "en_custom.dict.yaml"
EXCLUDE_FILE = EN_DICTS / "en_custom_exclude.txt"
LOG_FILE = RIME_DIR / "en_learn_log.txt"
DEPLOYER = "/mnt/c/Program Files/Rime/weasel-0.17.0/WeaselDeployer.exe"

WORD_RE = re.compile(r"^[a-z]{3,30}$")
ENTRY_RE = re.compile(r"^([^\t#]+)\t[^\t]+\t(\d+)\s*$")


def weight_of(count: int) -> int:
    if count >= 200: return 100
    if count >= 50:  return 70
    if count >= 20:  return 50
    if count >= 8:   return 30
    return 15


def load_vocab_file(path: Path):
    """返回 {word: weight}（无权重列的词权重记 0）。"""
    vocab = {}
    if not path.exists():
        return vocab
    for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
        if not line or line.startswith(("#", "-", " ")):
            continue
        m = ENTRY_RE.match(line)
        if m:
            vocab[m.group(1).strip().lower()] = int(m.group(2))
        else:
            vocab[line.split("\t")[0].strip().lower()] = 0
    return vocab


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--min-count", type=int, default=2,
                    help="上屏次数达到该值才入词库（默认 2）")
    ap.add_argument("--no-deploy", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    if not LOG_FILE.exists() or LOG_FILE.stat().st_size == 0:
        print("[merge] en_learn_log.txt 为空，无新词", file=sys.stderr)
        return

    counts = Counter(
        w for w in (ln.strip().lower() for ln in
                    LOG_FILE.read_text(encoding="utf-8", errors="ignore").splitlines())
        if WORD_RE.match(w)
    )
    known = set()
    for name in ("en.dict.yaml", "en_ext.dict.yaml"):
        known |= set(load_vocab_file(EN_DICTS / name))
    custom = load_vocab_file(EN_CUSTOM)
    if EXCLUDE_FILE.exists():
        known |= {ln.strip().lower() for ln in
                  EXCLUDE_FILE.read_text(encoding="utf-8", errors="ignore").splitlines()
                  if ln.strip() and not ln.startswith("#")}

    added = 0
    for w, c in counts.items():
        if c < args.min_count or w in known or w in custom:
            continue
        custom[w] = weight_of(c)
        added += 1
    print(f"[merge] 日志 {sum(counts.values())} 条上屏记录，{len(counts)} 个不同词，新增入库 {added}",
          file=sys.stderr)

    if args.dry_run:
        for w in sorted(custom, key=lambda w: (-custom[w], w))[:20]:
            print(f"{w}\t{custom[w]}")
        return

    header = (
        "# Rime dictionary\n# encoding: utf-8\n#\n"
        "# 个人英文词库 —— mine_en_words.py 挖掘 + merge_en_learn.py 上屏学习，请勿手改\n"
        "# 手工排除: en_dicts/en_custom_exclude.txt（每行一词）后重跑对应脚本\n"
        "---\nname: en_custom\nversion: \"1\"\nsort: by_weight\nuse_preset_vocabulary: false\n...\n\n"
    )
    body = "\n".join(f"{w}\t{w}\t{wt}" for w, wt in
                     sorted(custom.items(), key=lambda kv: (-kv[1], kv[0])))
    EN_CUSTOM.write_text(header + body + "\n", encoding="utf-8")
    LOG_FILE.write_text("", encoding="utf-8")
    print(f"[write] {EN_CUSTOM}（共 {len(custom)} 词），日志已清空", file=sys.stderr)

    if not args.no_deploy:
        print("[deploy] WeaselDeployer.exe /deploy ...", file=sys.stderr)
        r = subprocess.run([DEPLOYER, "/deploy"], capture_output=True, text=True, timeout=300)
        print(r.stdout + r.stderr, file=sys.stderr)
        print(f"[deploy] exit={r.returncode}（部署为异步，日志见 Temp/rime.weasel）", file=sys.stderr)


if __name__ == "__main__":
    main()
