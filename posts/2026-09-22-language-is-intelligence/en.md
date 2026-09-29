---
title: "How to Make LLMs Talk Like Humans: On Banishing Adverbs, and Why Language Is Intelligence"
slug: en-language-is-intelligence
date: 2026-09-22
status: published
lang: en
tags: [English]
channels:
  ghost: "https://blog.contextlm.top/en-language-is-intelligence/"
  x: "https://x.com/i/status/2104961248228151330"
---

# How to Make LLMs Talk Like Humans: On Banishing Adverbs, and Why Language Is Intelligence

> In *On Writing*, Stephen King laid down a verdict: "The road to hell is paved with adverbs." Two decades later, model outputs gush with strings of "essentially," "remarkably," "crucially," and "fundamentally." This war on modifiers is about more than style. It touches the core secret of intelligence: language is not a tool the mind happens to use — language is the very substance of human intelligence.

## I. The Road to Hell and the Inflation of Modifiers

Abusing modifiers has always been a symptom of mental laziness.

In his memoir-cum-handbook *On Writing*, Stephen King savages manner adverbs ending in *-ly* — *bravely*, *contemptuously*. He treats the adverb as the cowardly author's crutch: lacking the confidence to wield a precise verb or to let a concrete scene carry its own tension, the writer wheels in an adverb to beg the reader for understanding. Once a modifier wraps itself around a verb, the skeleton of the narrative loses its strength.

English style guides prosecute "prepositional pile-ups" and "zombie nouns" on the same logic. Scholars such as Joseph Williams and Helen Sword have shown how bureaucratic prose extracts a living action, freezes it into a dead abstract noun, and then strings the wreckage together with fragile chains of *of* and *in terms of*.

The Chinese world holds an isomorphic warning. In his essay "How to Improve Anglicized Chinese," the poet Yu Guangzhong diagnosed a malignant Westernization of the vernacular:

- Rigid, imported frames like "on the basis of…" and "from the perspective of…";
- The "all-purpose verb + preposition + abstract noun" pattern that drains Chinese verbs of their vitality — turning "study in detail" into the bloated "carry out a detailed study of";
- Hollow modifiers like "significantly" and "deeply" stuffed everywhere.

Beneath the syntax of two language families, the convergence is exact: **English adverbs and preposition chains, and Chinese empty-word constructions, all fall into the same grammatical slot — the adverbial.**

The adverbial is a dependent hanging off the trunk of the sentence. When a system of expression drowns in adverbials, its core judgments inevitably lose their force of certainty.

## II. The "Modifier Factory" in Both Languages: An Algorithmic Hedge

Generative models push this rhetorical decay to its limit. An unconstrained model is a veritable modifier super-factory.

English outputs crawl with formulaic adverbs: *crucially*, *essentially*, *fundamentally*, *arguably*, *remarkably*. Chinese outputs get stuffed with filler: "against the backdrop of rapid development," "from a deeper dimension," "in essence," "an in-depth analysis."

The model is not deliberately imitating bureaucratese. The flood of modifiers springs from the autoregressive probability mechanism and the constraints of human alignment training:

1. **A buffer for probabilistic prediction.** A large model predicts the next token left to right. Committing directly to a noun or verb that carries the core judgment demands enormous certainty; the difficulty of the prediction spikes. "Essentially" and "crucially," by contrast, enjoy extremely high prior probability in internet corpora. Emitting an adverb is like laying a step at the edge of a steep semantic cliff: it spreads the risk of the jump and buys computational room before the model has to lock onto the core verb.
2. **False prudence induced by alignment.** During RLHF, an absolute assertion that turns out wrong incurs heavy punishment. To hedge, the model learns a bureaucrat's exemption strategy: insert *arguably*, "relatively speaking," "in some sense." Modifiers become the algorithm's bomb shelter against accountability for truth.
3. **The lazy instinct of front-loaded framing.** A pile of prepositional phrases at the head of a sentence stakes out a loose context, letting the model defer any substantive commitment to the core proposition.

Stephen King's mockery of bad writers replicates itself here with precision: **when a computing system lacks the confidence to pin down a fact, it retreats behind the fortifications of adverbs and adverbials.**

## III. Limited Use vs. Total Ban: The Boundary Law of Adverbials

In prompt-engineering practice, "restrict adverbials and adverbs" is a technique with instant effect. Strip the filler modifiers and the slick, dragging algorithmic accent evaporates; sentences turn short and forceful, suddenly displaying the hard "human feel" of a seasoned writer.

Yet this engineering must not be pushed to a total ban.

Grammar divides adverbials into two sharply different functions: **evaluative adverbials (for stance and connective tissue)** and **restrictive adverbials (for delimiting scope)**. Banning all adverbials paralyzes the language system:

1. **The spacetime coordinate system collapses.** Temporal and locative adverbials form the factual base of a proposition. "Turing proposed a universal model of computation" is an abstraction floating free of any scene; "In 1936, at Cambridge, Turing proposed a universal model of computation" has historical and physical coordinates. Erase all adverbials and assertions hang in a void.
2. **Logical modality disintegrates.** Conditional and concessive adverbials — "on the premise of perfect insulation," "if and only if" — are the scaffolding of scientific thought. Restrictive adverbials of this kind delimit where a proposition holds and how it can be falsified. Ban them all and you demolish the workbench of hypothesis testing, degrading rigorous derivation into brute assertion.
3. **Sentences degenerate into telegraphese.** Chinese in particular relies on tonal flow and rhythmic pauses within the sentence. Mechanically forbid every adverbial and sentences shatter into stiff code of isolated subject-verb-object fragments.

The essence of "limited adverbial use" is precision surgery: **cut the evaluative adverbs and vacuous formulas that serve as escape hatches; strictly keep the restrictive adverbials that anchor spacetime and mark logical boundaries.**

## IV. The Core Claim: Against the Prejudice That Language Is a Mere Tool

This rhetorical surgery leads into a deep epistemological dispute.

Common intuition treats language as the shell and instrument of thought — assuming a self-sufficient "pure mind" in the depths of the brain, for which language is just a loudspeaker that packages and broadcasts. On this logic, a large model's probability games over words are nothing but soulless symbol-shuffling.

This "tool theory" demeans the ontological status of language. Cognitive science, philosophy of mind, and computational intelligence converge on the opposite conclusion: **language is not a low-dimensional projection of intelligence. Language is intelligence itself.**

### 1. Thought Is Born in Linguistic Symbols: Vygotsky's Inner Speech

The Soviet psychologist Lev Vygotsky overturned the tool theory's founding assumption in *Thought and Language*: **thought does not find outer expression in language — thought is conceived and born within language.**

The trajectory of children's cognitive development reveals this evolutionary process:

- Children move from social speech addressed to others, through self-directed speech aloud, to the internalization of phonetic structure as silent "inner speech";
- This internalization is not mere muting; it is the substantive rewiring of neural circuitry by a discrete symbol system;
- Only once public language has been internalized as the grammar of thought do the uniquely human higher faculties — causal hypothesis, formal logic, self-reflection — acquire a substrate on which to run.

Strip away the abstract skeleton language provides, and the biological mind slides back into the swamp of sensory stimulus and immediate reflex. Discrete linguistic symbols built the edifice of human reason with their own hands.

### 2. Symbolic Computation Is Thinking: The Language of Thought and the Extended Mind

Two key theories in the philosophy of cognition demolished the notion of "pure thought without language":

- **The Language of Thought Hypothesis (LoTH).** Jerry Fodor argued that for a mind to perform complex systematic reasoning, its internal representations must possess a discrete combinatorial structure akin to grammar. Logical inference and counterfactual thinking depend entirely on concept-symbols being physically assembled under strict predicate-argument rules. The computational topology at the bottom of mind is, in essence, a rigorous, homegrown language.
- **The Extended Mind.** Andy Clark pointed out that language is not a passive information pipe but external hardware plugged into the human cognitive machine. Words and sentence patterns freeze the brain's blurry, flowing neural signals into high-density discrete anchors. Using language as computational scaffolding, humans leap past the feeble bottleneck of biological working memory and carry out multi-step complex reasoning.

### 3. The Emergent World Model: How Symbol Prediction Builds Space and Time

The most common dismissal of large models is the "stochastic parrot" charge — that they merely predict the next word. That accusation badly underestimates the power of discrete-symbol compression:

- **Compression is understanding.** Ilya Sutskever has stressed that predicting the next word perfectly is equivalent to reconstructing, in full, the regularities of the reality that produced the utterance. Human language encodes physical laws, causal relations, and social structures. To keep hitting the next word, a neural network must reverse-engineer, inside its parameter space, the operating logic of the real world.
- **Pure-text models emerge with spacetime coordinates.** Empirical proof arrived from Max Tegmark's group at MIT: in an ICLR 2024 paper (*Language Models Represent Space and Time*), they showed that autoregressive models trained on text alone spontaneously draw maps of physical geography and timelines in their hidden layers. The researchers located, inside the model, neurons dedicated to representing real longitudes, latitudes, and years.

A computing system that never touched a single physical sensor, that read nothing but discrete text symbols, rebuilt a model of space and time internally. This establishes a fact: **language is not a fuzzy imitation of the world — it is the highest-order encoding of the world's regularities. To command the structure of language is to instantiate intelligence itself.**

## V. "Smart Words" and Operators: How Grammatical Structure Forges Intellectual Hardness

Once "language is intelligence" is granted, the role of vocabulary in cognition comes into view: **words are not distributed with equal weight. There exists a class of "smart words" that carry complex structures.**

The human mind is constrained by the narrow channel of working memory (the 7±2 chunk limit of Miller's Law). Everyday fragments of language can describe surface phenomena but cannot sustain multi-layered deep reasoning.

High-order concepts reshape this limit:

- Terms like "entropy increase," "negative externality," "decoherence," "Pareto optimum" are never mere labels;
- Each word is a highly integrated **cognitive operator**, packaging an enormous causal network and its constraints;
- When a mind invokes "negative externality," it instantly activates an entire game-theoretic model inside working memory. An agent equipped with such operator-ized language can dispatch vast causal chains within a single step.

This also explains why **restricting adverbs and adverbials** forces out stronger intelligence:

Letting adverbs and filler run wild means allowing the system to linger in the low-certainty safe harbor of probability, masking logical vacuum with diluted semantics.

Sever those escape routes and the system is cornered:

- The language mechanism is forced to concentrate all energy on core nouns and trunk verbs;
- Sentences are forced into a tight mesh between entities and actions (the direct binding of predicates to arguments);
- Subjects and objects must be explicit; verbs must carry substantive action and causal direction.

The grammatical tolerances are tightened to the limit — and that is where density of thought is born.

## VI. A Speculative Migration: Sensory Bandwidth and the Low-Frequency Miracle of Language

Examine the transmission of physical signals, and the ingenuity of language-built intelligence shows up in sharper relief.

Measured purely by physical throughput, the language channel is astonishingly low-frequency:

- A cross-linguistic study published in *Science Advances* in 2019 (Coupé et al.) confirmed that whether speakers use rapid-fire Spanish or information-dense Mandarin, the actual information rate of human speech stays nearly constant across cultures at about **39 bits per second**.
- Human physical senses, by contrast, are a torrent: neurobiological estimates (Koch et al., *Current Biology* 2006) put the retina alone at roughly **10 Mbps** into the cortex — broadband Ethernet territory — with hearing and somatosensation occupying tens of kilobits per second as well.

This orders-of-magnitude contrast invites a reflection:

Nature evolved audiovisual perception at 10 Mbps, shaping the eagle's eye and the cheetah's reflexes. Yet none of the creatures steeped in that high-bandwidth physical signal ever spontaneously leapt to symbolic reason beyond environmental instinct. A continuous and massive sensory flood breeds excellent survival reflexes, but it has never incubated logical reflection or causal modeling.

Human intelligence was born inside a low-frequency language channel of a mere 39 bps.

The power of language lies not in the width of its bandwidth but in its **thorough discretization and grammaticalization**. It cuts off the incessant noise of the continuous physical world, slices chaos into discrete conceptual operators, and re-weaves them into logical causality under strict predicate rules.

The high-bandwidth physical world supplies sensory raw material. Only the low-frequency, precise structure of language smelts it into the substance of intelligence.

## VII. Coda: Intelligence Made Visible in Language

Our stubbornness about "language as mere tool" springs from an ancient intuitive illusion — the sense that a thinking little person sits somewhere in the dark of the cortex, and language is just the megaphone the little person shouts into.

From Stephen King's violent expulsion of adverbs to Yu Guangzhong's defense of the vitality of Chinese verbs; from the adverbial bloat of models driven by probability to the exquisite contraction of modifiers in prompt engineering — all of this practice keeps confirming the same fact:

There is no "ghost intelligence" independent of the symbol system. When you strip a model of its florid, dissipated adverbs and adverbials, you are not tailoring a coat — you are calibrating the gears on which intelligence runs. When you force entities and verbs to mesh tightly, real intelligence takes shape inside rigorous syntax with a roar.

Language is not the road to intelligence. Language is the continent of intelligence itself.

---

### References & Sources

- King, S. (2000). *On Writing: A Memoir of the Craft*. Scribner.
- Yu Guangzhong. (1987). "How to Improve Anglicized Chinese? On the Normal and the Pathological in Chinese." *Ming Pao Monthly*.
- Sword, H. (2012). *Zombie Nouns*. The New York Times.
- Williams, J. M., & Bizup, J. (2014). *Style: Toward Clarity and Grace*. Pearson.
- Vygotsky, L. S. (1934/1986). *Thought and Language*. MIT Press.
- Fodor, J. A. (1975). *The Language of Thought*. Harvard University Press.
- Clark, A. (1998). *Magic Words: How Language Augments Human Computation*. In *Language and Thought: Interdisciplinary Themes*. Cambridge University Press.
- Gurnee, W., & Tegmark, M. (2024). *Language Models Represent Space and Time*. International Conference on Learning Representations (ICLR 2024).
- Coupé, C., Oh, Y. M., Pellegrino, F., & Marsico, E. (2019). *Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche*. *Science Advances*, 5(9), eaaw2594.
- Koch, K., McLean, J., Berry, M. J., Sterling, P., Balasubramanian, V., & Freed, M. A. (2006). *How much the eye tells the brain*. *Current Biology*, 16(14), 1428-1434.
- Agüera y Arcas, B. (2022). *Do large language models understand us?* *Dædalus*, 151(2), 183-197.
