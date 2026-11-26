# Substack Notes 切片 · Day 2（2026-11-19）

- 原文：`https://xingchuan0105.substack.com/`（Day 2 发布后填入具体 `/p/...` URL）
- X 交叉验证：原英文长推已发于 `2026-10-11`（`https://x.com/i/status/2109187839800078729`），按新规在 X 不重复发全文，可选 Quote 原推附 Substack 链接。

## Note 1（附架构图 `images/01-context-space-layers-en.png` · Total Recall 陷阱）

```text
Diffing Claude Fable 5.0 against 5.1 reveals where agent engineering is moving: hundreds of lines of `<memory_filesystem>` rules, paired with `<forbidden_memory_phrases>` banning "I remember..." phrasing.

Serious knowledge work does not want chatty recall. Memory solves coreference continuity: "What about 2020 vs 2019?" or "Which option did we drop earlier?"

Dumping every past chat slab into prompts triggers attention drift, stale-claim hallucinations, and token bloat. We isolate workspaces from tasks, keep a 2–3 turn default window, and let the agent call `conversation_history_load` when a pronoun fails to anchor.

How many prior turns do you inject by default before context noise degrades tool calls?
```

## Note 2（附基准图 `images/02-coreference-benchmark-en.png` + 原生 Substack 文章卡片）

```text
When an AI workflow keeps stale project history in prompt headers, yesterday's overturned assumption pollutes today's answer.

On our 13-task blind coreference suite (2 to 6 turns, crossing topic switches and 4 unrelated file jumps), the agent scored 13/13 under dual checks — verifying both resolved anaphora and zero hallucination by pulling deep history via `conversation_history_load` on demand.

Full breakdown of Anthropic's 5.1 prompt shift and ContextOS's layered memory design attached below. What broke first when you tested multi-turn memory in production?
```
