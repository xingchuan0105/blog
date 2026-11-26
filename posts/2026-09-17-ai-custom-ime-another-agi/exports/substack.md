<!-- Substack Notes 切片建议（发完长文后拆 2-3 条发 Notes）：
1. 挑文中一组反常识数字/实测对照表截图 + 3 句短评（结尾不放外链，或放首条回复）
2. 挑一个具体工程踩坑细节 + 提问句，去同温层 5-10 个 AI Builder Notes 下互动。
注意：Substack ProseMirror 编辑器对宽 Markdown 表格支持较弱，建议将表格转为截图或分条列表。
-->

# The Day I Finished Configuring Rime, I Saw "Another Kind of AGI"

> The input method knows your machine better than any other software. Every character you type passes through it before reaching the screen — and for twenty years, we left that seat to free tools that live on data and advertising.

![Weasel local Rime lexicon and another kind of AGI](https://blog.contextlm.top/content/images/2026/09/ai-custom-ime-another-agi-00-cover-16x9.jpg)

## A Compromise We Tolerated for Twenty Years

Choosing an input method on PC once cost me real deliberation.

The big-vendor products, Sogou and Baidu among them, win on out-of-box ease: vast lexicons, sharp cloud prediction. The price stands in the open — pop-ups, resident background processes, news pushes, built-in storefronts. By design, an input method holds the entire typing trace of a person; handing that record to a company monetized on traffic and ads never sat well with me. For two decades, many of us accepted the trade for a few milliseconds of candidate ranking.

Microsoft's bundled Pinyin stays clean yet falls a breath short: professional terms rank wrong, technical names and English abbreviations demand page-flipping, and the rhythm of long-form input keeps breaking.

Weasel — the Windows build of Rime — is the perfect answer in theory: open source, local-first, offline, no telemetry, engine and lexicon under user control. Its barrier is the cost of entry. Configuration runs through YAML files, logic through Lua, dictionaries and frequency tuning through a private weight syntax. "Configurable" reads as "unusable until you go deep." Two years ago I installed it, wrestled the documentation for half an hour, and quit.

## AI Finished in Thirty-Five Minutes What I Had Abandoned

On the noon of July 29 this year, I took Weasel out again.

This time I skipped the official manual and handed the configuration task to AI. From 11:43 to a working deployment at 12:31, the job took about thirty-five minutes.

The base remained a mature open-source stack: Weasel 0.17, the rime-ice schema set, and the melt_eng English engine. What changed was a three-tier lexicon pipeline AI built around my own working corpus:

1. **Mining a private vocabulary.** AI wrote a Python script (`mine_en_words.py`) that walks my product repository (context-osv6) via `git ls-files`, splits every variable, function name, and identifier across code and docs into atomic words, and counts frequency. It diffs the harvest against the official English dictionary, assigns five weight tiers by occurrence, and emits a personal dictionary `en_custom.dict.yaml` of 1,818 words. The list fits my working day: `avrag`, `axum`, `milvus`, `mineru`, `oklch`, `pnpm`, `radix`, `faithfulness`, `codegen` — terms I once typed letter by letter, or watched the engine mis-correct, now rank first.
2. **Online learning.** A small Lua script (`en_learn.lua`) hooks the commit event and logs the English I type; a companion merge script (`merge_en_learn.py`) folds any word typed more than twice into the personal dictionary and recompiles it.
3. **Boundary control.** The configuration keeps rime-ice's default ratio — pinyin weight 1.2, English 1.1 — and honors melt_eng's rule against English auto-frequency, so English candidates never crowd out common Chinese characters. For "Amazon," which pinyin kept guessing as a nonsense Chinese phrase, a custom phrase rule pins the right word to the top slot.

![Three-Tier Personal Rime Lexicon Pipeline](images/01-rime-pipeline-en.png)

Pitfalls that once demanded hours of forum digging were filled inside half an hour. For the first time the input method follows the hand: no ads, nothing sent to the cloud, and my own working context baked in.

## The Convenience Moat Fails: Free Software Squeezed From Both Ends

The experience pushed me to reconsider how traditional free software survives.

For a long time the model ran on a fixed track: distribute free to seize the device entry point, build habit through preinstalls and defaults, accumulate user data, then cash out through pop-up ads and traffic resale. Open-source projects like Weasel existed for twenty years without posing a commercial threat to the big vendors, because a wall of complex configuration kept ordinary users out. For most people the cognitive cost of tinkering exceeded the pain of the bargain, and "free convenience" won by default.

AI has torn down that wall.

The first breach is delivery cost. Open-source communities solved ninety percent of the generic engineering; AI supplies the last ten percent — the adaptation to personal habit. When a user describes a need in natural language and receives a working local configuration in return, the moat dug in the name of convenience stops holding water.

Distribution loses its economics at the same time. Legacy software depends on app-store bidding, search keywords, and bundling deals. As AI chat displaces the search box, the hunt for tools shifts from "click through to a download site" to "take the optimal answer with a configuration plan attached." Gartner predicted in 2024 that traditional search volume would shrink by a quarter through 2026; companies like Chegg, built on organic search traffic, have blamed the cliff on AI interception in public.

When a better open-source answer costs almost nothing and the old gateways dry up, the business chain of "occupy the entry point, sell the ads" drains from both ends at once.

## Language Flows Backward: Not Machines Sounding Human, but Humans Sounding Like Machines

While sorting the lexicon, I noticed a detail more interesting — and more unsettling — than the tooling itself.

In the high-frequency list AI extracted, `workspace`, `prompt`, `retrieval`, `deploy` sat at the top. The reason: much of what I type each day consists of instructions to large models. To make the model parse my intent, I had adjusted my vocabulary and sentence patterns long ago. Before the tool learned to follow my hand, I had learned to speak in the machine's tongue.

The case extends past one keyboard.

A team at the Max Planck Institute for Human Development analyzed over 730,000 hours of podcast audio and 360,000 videos. After ChatGPT's release, verbs and adjectives that models favor — `delve`, `meticulous`, `showcase`, `intricate` — surged in unscripted human speech. In controlled follow-up tests, one short session with a chatbot left subjects adopting the same words, and the habit held after they left the lab. While machines ingest human corpora, their phrasing flows back into the world.

Researchers at Florida State University reproduced the trend across a 22.1-million-word corpus of spoken language and named it the reverse transmission of "model misalignment": the registers of education and academic writing converge on the model's generation preferences at visible speed.

The deeper problem is homogenized expression. A 2026 study in *Nature Human Behaviour* spanning 880,000 texts found that LLM-polished writing loses 21 to 50 percent of its variance in complexity: the model preserves logic while ironing out the folds of style. Cornell's study of 370,000 admissions essays described a matching "semantic separation" — surface vocabulary grows richer, yet the core ideas and reasoning patterns converge to a striking degree.

Language never serves as a neutral code; it shapes the boundaries of thought in the dark. When more people think in one grammatical structure and one mild, balanced tone, the rough edges that marked human thought — radical prejudice, intense emotion, untamed aesthetic instinct — get cut as redundant noise.

The picture turns ironic: the AGI the world awaited for half a century may arrive through an unexpected door. Not machines gaining a rich humanity, but humans — through daily alignment and collaboration — reformatting themselves into a shape models process with ease: neat expression, steady emotion, middle-of-the-road opinion.

Researchers labor to give AI memory and personality, to make it more like a living person. Between "humans growing homogeneous" and "machines granted humanity," the lesser evil may be the machine with human warmth — not the human degraded into a cold machine.

## Keep a Few Rough Edges in Your Own Language

Configuring an input method is a trivial chore.

The lesson it left me is concrete enough: the monopoly of tools can break — anyone can use AI to reclaim a share of digital sovereignty — and the exchange between person and machine never runs one way.

The more technology favors smooth, standard, ready-made answers, the more vigilance matters. Under your own keyboard, guarding a raw corpus and an independent input rhythm is the simplest way to keep some roughness — and some self — in your language.

---

### References

- Yakura et al., *Empirical Evidence of Large Language Model's Influence on Human Spoken Communication*, arXiv:2409.01754 (Max Planck Institute; podcast and YouTube corpora, plus preregistered experiments)
- Juzek et al., *Model Misalignment and Language Change*, arXiv:2508.00238 / AIES 2025 (FSU; 22.1M words of unscripted speech)
- *The shrinking landscape of linguistic diversity in the age of large language models*, Nature Human Behaviour, 2026 (880K texts; writing-complexity variance down 21–50%)
- *The Link Between Diverse Words and Original Ideas Is Weakening in the AI-Era College Admissions* (Cornell; 370K admission essays, semantic separation)
- Local pipeline scripts: `mine_en_words.py`, `merge_en_learn.py`, `en_learn.lua`, and 1,818-word `en_custom.dict.yaml`

---

*What broke or surprised you most when applying this in your own workflow? Leave a note in the comments.*
