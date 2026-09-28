---
title: 检索精度这件事：RAG 为什么是个"一次读一部分"的运筹问题（产品开发拆解 #1）
slug: retrieval-precision-as-resource-allocation
pillar: dev-journey
cta_primary: CTA-TRIAL
cta_secondary: CTA-DEMO
status: draft
campaign: dev_journey_retrieval
series: 产品开发过程拆解
---

# Retrieval precision: why RAG is a "read one part at a time" resource allocation problem (Product dev deep dive #1)

> **Summary.** Retrieval precision is what lets an LLM understand content at all. This article puts the understanding before the technology and walks the full pipeline of ask, retrieve, recall, and generate:
>
> 1. RAG is not a patch for private knowledge. It is a technique for getting around the LLM context bottleneck. If the whole corpus fits in the context window, stuffing it in beats retrieval every time. When it does not fit, "read one part at a time" is the only option left.
> 2. The window is never big enough, and the effective window is far smaller than the nominal one. The industry often cites a 60% rule of thumb: comprehension starts to slip at about 60% of the stated limit. In coding agents, system prompts, MCP servers, skill directories, memory, and multi-turn traces squeeze the budget further.
> 3. Retrieval is therefore an allocation problem: pick the right part under limited resources. It rests on three pillars: chunking (how to split content), anchors (what to search by), and recall evaluation (how to know the hits are right).
> 4. Each mainstream approach has its limits. Vector retrieval nearly fails on tables and other format-heavy content, and the LIMIT paper from DeepMind and Johns Hopkins gives a theoretical floor for it. Hybrid retrieval depends on the asker producing exact keywords. Knowledge graphs handle cross-document multi-hop questions but cost a lot to build and update. Content indexing (PageIndex, LLM Wiki) is intuitive but burns tokens.
> 5. Context-OS keeps the strengths of each: VGRAG (vector plus ontology graph multi-hop, no graph database, incremental updates) as the base, a full-text keyword channel for exact hits, lightweight document summaries (summary, section tree, metadata) for global understanding, grep for line-level retrieval in text order, GFM-to-DuckDB structured queries for tables, and an agent that composes these tools on its own.
> 6. The first place to look when precision fails is the pipeline, not the model.

A note on why the conclusions sit up front: an analysis of about 1.2 million prompts and responses found ChatGPT citations follow a ski-ramp shape. The first 30% of a page collected roughly 44% of the citations; the last 10% collected 2% to 4%. For AI answer engines, and for impatient readers, a point that is not near the top might as well not exist.

---

## 1. Two common ways to read RAG

Most tutorials treat RAG and knowledge bases as an old, boring, mature technology. Two readings dominate:

- A private-knowledge patch. The LLM never saw your documents, so RAG feeds them to it.
- A way to steer attention. RAG hands the model a focused slice of context and saves tokens and time.

Both readings are simple and match practice. Neither explains how retrieval precision actually improves. Better embeddings? More recall? The answer stays in a black box.

## 2. Another reading: RAG gets around the context bottleneck

Look at the whole ask-retrieve-recall-generate chain at a coarse scale and the picture changes. Supplying private knowledge is only what RAG looks like on the surface. What it really does is get around the LLM context bottleneck.

The reason is plain. Within the limits of LLM technology, the most precise retrieval and the most thorough understanding come from putting all the content into the context window, if the window is big enough. Every major chat interface lets you upload a batch of documents and talk to the model about them, and it usually works better than routing the same documents through RAG. That is the same insight.

The problem is that context windows are much smaller than what we need. As of mid-2026, GPT-4.1 and Gemini 2.5 Pro offer 1M tokens nominally; on the open side Llama 4 claims 10M. Nominal is not effective. Context rot research keeps showing that models degrade well before they hit the stated limit. The 60% rule of thumb mentioned above is the practical version of that finding. A 10M window also carries its own cost: heavy attention compute and a bigger bill.

Coding is the same story, sharper. A mid-size codebase no longer fits in one pass, and an agent has to load system prompts, MCP servers, skill directories, memory, and multi-turn reasoning traces on top. The budget left for the actual target content is thin.

So both for a coding agent pulling the code a task points to, and for a RAG system pulling target content, reading one part at a time is the only option. Choosing that part well becomes an allocation problem: get the most output from limited resources. Retrieval precision measures how well that problem is solved.

## 3. The three pillars of retrieval

The framework above splits retrieval into three questions:

1. Chunking: how should content be split so that a part is a self-contained, searchable unit?
2. Anchors: what do you search by, semantics, keywords, entity relations, or a human-made index?
3. Recall evaluation: what signal tells you the retrieved fragments are actually right?

Industry practice, for the most part, is designed and integrated around these three. The result is four mainstream directions: vector retrieval, hybrid retrieval, knowledge graphs, and content indexing. The sections below cover each in turn.

## 4. The four mainstream approaches

### 4.1 Vector retrieval: the default, with a blind spot for tables

Chunking: documents are split into chunks by fixed window or semantic boundary. Each chunk is embedded into a vector and stored in a vector store with an ANN (approximate nearest neighbor) index.

Anchors: the query is embedded the same way, and cosine similarity or inner product finds the nearest chunks. The anchor is semantic similarity, not logical equivalence and not ontology membership.

Recall evaluation: chunks are ranked by similarity score and cut at top-k; hit rate and recall@k measure the result. The catch: a similarity score only says "looks like," not "is right."

Vector retrieval is the base config of most RAG systems, which makes its near-failure case more interesting: tables. A table encodes hidden semantics and logic in the relative positions of its cells. For a human or a multimodal model that is compact and efficient. For vector retrieval, which has to flatten the table formatting symbols into the same vector space as the surrounding prose, it is a computational disaster. The same problem spreads to any text that carries heavy formatting.

The theoretical side is worse. Researchers at Google DeepMind and Johns Hopkins built LIMIT (arXiv:2508.21038), a benchmark for the limits of single-vector embedding retrieval. They constructed worst-case relevance structures with heavy overlap and cross-pairing between documents and queries. With only 46 relevant documents, in a small version with no distractors at all, the strongest embedding models failed at recall@10. Semantic similarity has a structural ceiling.

### 4.2 Hybrid retrieval: complementary, but only if you can name the terms

Chunking: the same chunks as vector retrieval, plus an inverted index of terms with term frequency and inverse document frequency.

Anchors: two anchors. The vector path searches by semantics; the keyword path (dense plus BM25-style sparse retrieval) searches by literal terms, matching each query word against the inverted index and scoring by term frequency. RRF or a similar mechanism merges the two lists.

Recall evaluation: the two paths are checked against each other. The semantic path catches "phrased differently"; the keyword path catches exact terms, entity names, and identifiers. The merged result is scored as a whole.

Keyword retrieval gives vector retrieval what it lacks: exact hits on exact terms. Ask "2023 revenue growth rate" and the vector path may return vague paragraphs about results and growth, while the keyword path locks onto the words themselves. The precision has a condition, though: the keywords have to come from an exact description by the asker, and the relevant knowledge has to exist in the LLM pretraining. When the source uses invented or private vocabulary, or in cross-language and abbreviation cases, neither the asker nor the LLM can produce the right terms, and the keyword path dies. That is exactly why the two paths complement each other. One is good at paraphrases; the other is good at exact strings.

On my private test set, with little optimization, multi-round hybrid retrieval lands at around 80% accuracy, which nearly matches the 0.80 Recall@15 baseline of our internal evaluation pipeline. The number looks fine, and two problems remain:

- The experience bar sits at 90%. Above 90%, users usually get a decent answer within two rounds of follow-up. At 80% the experience still falls short.
- Complex reasoning lacks context. For questions that need multi-step reasoning or whole-corpus understanding, hybrid retrieval still returns fragments, and fragments cannot support the reasoning.

### 4.3 Knowledge graphs: the multi-hop promise, and the engineering weight

Chunking: no text chunks. Entity-relation triplets are extracted and the document content becomes a graph, possibly with community summaries.

Anchors: the graph itself. Seed entities are located first, then expanded along relation edges for multiple hops, pulling out a subgraph as evidence.

Recall evaluation: the question is whether the multi-hop paths and cross-document links hit the structure the reasoning needs. This is where graphs shine: "what is the relation between A and B," "which option has the longer cost chain," questions that cross documents and need several hops.

The costs are just as clear. Triplet extraction and community summaries depend on LLMs or neural networks and take time and compute. Traditional setups need a graph database, which is heavy infrastructure. Incremental updates to an established graph are an engineering headache of their own.

### 4.4 Content indexing: a human craft, and a token furnace

I group PageIndex-style vectorless RAG and LLM Wiki together, which some may dispute. Both are attempts to escape vector retrieval, and both have a first-principles charm. Humans never vectorize when they search documents. They read tables of contents, stick bookmarks, write notes, and highlight. Why should an LLM need more?

Chunking: the whole document is read and reorganized into a structured index: a table-of-contents tree, tags, section summaries, key sentences.

Anchors: the index entries themselves. The LLM reads the index first, then follows it to the original text.

Recall evaluation: whether the index covers the question depends on how well the organizer, the LLM, understood the document. The wish is nice and the reality is not. Reading a document through and reorganizing it costs a wild number of tokens. I imported research notes and company files into an LLM Wiki once, and building the index burned through my GPT Pro weekly limit. People say the method fits "high-value documents" only, which raises the maintenance bar. And since the index and the summaries come from an LLM, retrieving from LLM-generated material and answering from it amplifies the errors at every step.

## 5. What I chose: the Context-OS retrieval architecture

None of the four approaches wins alone, so the architecture I settled on for Context-OS does not pick a side. It keeps the strength of each mechanism and exposes them as tools an agent can schedule.

```mermaid
flowchart TD
    Q[用户提问] --> A[Agent 自主调度<br/>决定用哪些工具、怎么组合]
    A --> D[VGRAG 向量+本体图<br/>语义检索 + 图多跳扩展]
    A --> B[关键词检索<br/>全文检索/词频评分]
    A --> S[轻量文档摘要<br/>总结/章节结构/元信息]
    A --> G[grep 行级检索<br/>按文本顺序定位]
    A --> T[struct_query<br/>表格→GFM→DuckDB 结构化查询]
    D --> F[证据融合与排序]
    B --> F
    G --> F
    T --> F
    F --> C[合成 → 带引用答案]
```

WeChat layout version of the same diagram:

```text
用户提问
   |
   v
Agent 自主调度 ── 决定工具与组合
   |---> VGRAG：语义向量 + 本体图多跳（主力）
   |---> 关键词检索：全文检索，补精确命中
   |---> 轻量文档摘要：总结/章节/元信息（全局理解）
   |---> grep：行级、按文本顺序（补切块断裂）
   +---> struct_query：表格→GFM→DuckDB（结构化查询）
   |
   v
证据融合 → 合成 → 带引用答案
```

The division of labor:

VGRAG is the base. It provides vector retrieval and vectorized retrieval over ontology graph relations. During ingestion, entity-relation triplets are extracted and vectorized. At query time, semantic vectors locate seed entities, which expand along relation edges for a few hops (2 by default in production), and the graph evidence fuses with the vector evidence before ranking. Two engineering wins: the graph lives in a relational database, so no graph database is needed, and the graph grows incrementally as documents are ingested, so updates need no rebuild. Compared with pure vector retrieval, VGRAG adds multi-hop reasoning over the ontology graph. On my private document test set the overall accuracy only improves slightly, because most questions are routine retrieval and the multi-hop, cross-document ones are a minority. For those questions the improvement is fundamental, not incremental. On an internal 81-question multi-hop eval, 78 passed, and the gap was entirely in structure-dependent questions.

The keyword channel backs VGRAG up. For text-heavy, noun-and-fact style questions that do not need complex reasoning, the two channels together cover more than 90% of cases.

Lightweight document summaries provide a document-level summary for global understanding, a section tree for ordering, and metadata (language, genre, era, subject) that helps the LLM produce better search terms. I consider them necessary for global-understanding and complex-retrieval questions. For most documents (papers, reports), a lightweight model generates all of it in about 40 seconds, which balances speed and quality.

grep retrieves by text order at the line level. It can cover the semantic breaks that chunking creates, for example when the answer straddles the boundary of two adjacent chunks.

Tables go through structured queries. Tables are parsed into GFM and imported into DuckDB, where restricted SQL does filtering, aggregation, statistics, counting, and deduplication. Data sheets and financial reports go through this channel instead of vector retrieval.

All of these are exposed as tools, and the agent composes them on its own, aiming for results no single path can reach. How the agent calls these tools and how it runs is a topic for another post.

## 6. Closing

Back to the opening claim: RAG is a technique for getting around the context bottleneck, and retrieval is an allocation problem of picking the right part under limited resources. That view explains why precision failures usually live in the pipeline, in chunking, channels, concurrency, and evidence thickness, rather than in the model.

I am Xing Chuan, the developer of ContextLM and Context-OS. The series will continue with how evidence gets verified (verify and citation), how the sandbox resists escapes, how evaluation avoids false greens, and how the agent composes the retrieval tools. All of these are pits we actually fell into while building Context-OS.

## References

- On the Theoretical Limitations of Embedding-Based Retrieval (Google DeepMind x Johns Hopkins, arXiv:2508.21038): https://arxiv.org/abs/2508.21038 ; code: https://github.com/google-deepmind/limit
- Context rot and effective context: https://redis.io/blog/context-rot/
- ChatGPT citation position analysis (Growth Memo, about 1.2 million prompts and responses): https://dev.to/alifar/chatgpt-citations-cluster-near-the-top-of-pages-raising-governance-questions-16kg
- PageIndex (vectorless RAG, open source): https://github.com/VectifyAI/PageIndex

---

**Next steps**

- [Start a free team trial](https://app.contextlm.top/login?next=%2Fdashboard&utm_source=blog&utm_medium=article&utm_campaign=dev_journey_retrieval&utm_content=post_end)
- Want to check if it fits first? Email [hello@contextlm.top](mailto:hello@contextlm.top?subject=Context-OS%20团队演示预约) to book a 15-minute demo
