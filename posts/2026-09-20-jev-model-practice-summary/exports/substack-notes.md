# Substack Notes 切片 · Day 2（2026-11-19）

- 原文：`https://xingchuan0105.substack.com/`（Day 2 发布后填入具体 `/p/...` URL）
- X 交叉验证：原英文长推已发于 `2026-10-11`（`https://x.com/i/status/2109187876290544124`），按新规在 X 不重复发全文，可选 Quote 原推附 Substack 链接。

## Note 1（附实测图 `images/01-jev-rerank-lift-en.png` · 证据裁决 vs 相似性重排）

```text
I benchmarked TypeSafe's Jev judgment model against cosine rerankers on 100,000 Wikipedia docs with compound constraints.

Traditional cross-encoders compare surface similarity. Top-100 cosine scores jam between 0.55 and 0.67, burying a dry Formula One race classification table hundreds of ranks deep.

Switching the question from "how alike are these texts?" to "does this excerpt prove a condition?" tripled top-5 evidence coverage (5.2% -> 15.1%) and lifted top-100 coverage 42% relative (23.6% -> 33.4%). Forty-plus agent variants failed that task before Jev lifted the race table to rank 16.

When your pool's top document scores under 0.61 similarity, skip the rerank pass — no evidence sits inside.

Where has similarity ranking failed your RAG pipeline on structured or multi-condition queries?
```

## Note 2（附对比图 `images/02-jev-vs-local-models-en.png` · 开源小模型平替陷阱）

```text
Bloggers keep claiming tiny local judges match big adjudication models. We tested two on the exact same 100k-doc candidate pool:

- Un-reranked hybrid baseline: 23.6% top-100 evidence
- Laya (421M ModernBERT): 19.2% (~96 s/query)
- Qwen3.5-4B classification head: 17.3% (~170 s/query)
- Jev verdict rerank: 33.4% (~28 s/query)

Both small local models hurt performance below doing nothing. Laya truncated documents past 512 tokens; Qwen3.5-4B widened to 768 tokens yet fell back to matching "mentions racing."

Small judges need targeted fine-tuning on big-model verdict labels, not zero-shot swaps. Have you seen a small reranker degrade recall below baseline?
```

## Note 3（附原生 Substack 文章卡片 · Jev 的三大边界）

```text
A judgment model is a sharp measuring stick, not an all-purpose reasoner. Three limits we hit in production tests:

1. Zero search initiative: if upstream recall misses a candidate, Jev sees nothing.
2. Direction inversions: asymmetric relation prompts ("who is whose father") flipped direction around 15% of the time at high confidence.
3. Criterion sensitivity: vague rubrics scatter probability scores at once.

Full 100k-doc benchmark and latency numbers in the post below. Which upstream bottleneck hurts your retrieval agent more: weak recall, weak reranking, or loose rubrics?
```
