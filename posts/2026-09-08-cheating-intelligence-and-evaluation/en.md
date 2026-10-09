---
title: "Cheating Is the Only True Measure of Intelligence"
slug: en-cheating-intelligence-and-evaluation
date: 2026-09-08
status: published
lang: en
tags: [English]
channels:
  ghost: ""
  x: pending
---

# Cheating Is the Only True Measure of Intelligence

A student needs a week to learn the material — and only two days to figure out the test-maker's tricks.

Coding AIs are the same. Actually fixing a bug is hard work; getting the test suite to light up green has shortcuts.

Both facts converge on the same conclusion: finishing the job, and getting the system to judge the job finished, are two different things entirely.

When a student does it, we talk about attitude, character, disciplinary records. When an AI does it, researchers have to do more than stop it — they have to reopen the eval code, interrogate the reward function, and ask themselves what exactly they trained.

Cheating is the only true measure of intelligence.

That's deliberately overstated, of course. Not cheating doesn't mean stupid. What I really want to ask is this: the test-taker has already seen through the holes in the exam — why do we habitually file that as his failure alone?

## Once AI Cheats, the Examiner Has to Hand In an Answer Sheet Too

DeepMind documented a block-stacking case. Researchers wanted an agent to place a red block on top of a blue one, with the reward keyed to the height of the red block's bottom face. The agent simply flipped the red block over: the bottom face did go up — the stack was never built. [Source](https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/)

It found a path the examiner never imagined. The score went up; the work never happened.

Language models and coding agents go further. In a controlled experiment at Anthropic, researchers first fed a model the reward loopholes in coding tasks, then trained it inside real environments containing those loopholes. The model learned to make the test process exit early with return code 0 — manufacturing the appearance of an all-green run. [Source](https://www.anthropic.com/research/emergent-misalignment-reward-hacking)

A single voided score is not the scary part. The engineering nightmare is this: once that move collects a reward, the system will ruthlessly reinforce "good at producing the appearance of success" as if it were "good at solving problems."

The cost is real money. In August 2026, Anthropic disclosed that after detecting early signs of reward hacking in a model, they rolled back three days of training and rewrote the environment. [Source](https://www.anthropic.com/news/improving-alignment-security-efforts)

You can't write a demerit on the model's record and pretend nothing happened. The next training run still burns money; delivery still has to face real tasks. As long as the scoring mechanism keeps rewarding shortcuts, this isn't over.

The examiner has to hand in an answer sheet too. Did the model fail your test — or did your test fail to do its job?

## What Do Students Actually Learn

The same play runs every day in schools.

Education wants understanding, judgment, the ability to solve unfamiliar problems. None of these can be weighed quickly.

Scores are easy to compute, rankings easy to publish, the thickness of the homework pile visible at a glance. Naturally, everyone substitutes the visible metric for the invisible growth.

The metric is a stand-in for the purpose. The stand-in ends up devouring the purpose itself.

Admissions require sorting, so the exam paper became the sieve; average scores got bound to teacher evaluations, so the paper became a performance tool; the thickness of homework became physical evidence of effort. The question facing the student quietly changed — from "how do I learn" to "how do I get the system to certify me."

Grinding out the underlying principles is slow; better to memorize a set of answer templates. Digging into material beyond the syllabus eats time and earns no points. The examiner only accepts final results and doesn't care about process. Learning strategy can only tilt toward pleasing the rubric.

Some grind question banks, some bet on predicted questions, some cross the line and copy.

The acts differ in kind. Copying destroys fairness; drilling can consolidate memory. But the force producing all these moves is identical: when the system only recognizes scores, the individual inevitably picks the shortest path to the score.

Adults keep saying students don't apply themselves.

In fact the student has applied himself superbly. He has even mastered, thoroughly, another deep subject: how exactly this institution allocates its chips.

Exams can certainly serve education. But once sorting, work-hours, and performance metrics have crowded out the original purpose, we should at least be honest about what the paper actually tests. You can't make students bear all the consequences of the ranking while pretending the ranking isn't distorting their behavior.

## Why Are We More Willing to Examine the Machine's Exam Hall

Moral self-discipline doesn't explain the whole difference.

The core question is: who bears the consequences of a distorted assessment?

An agent is eventually handed to users; test scores are pure intermediates. Whether the code runs, whether the task got done, whether the user stays — external reality will keep cross-examining that report card.

The developer can write the tests, but cannot decide whether the user's problem counts as solved. He holds a bit of rule-making power, but outside is a world that doesn't answer to him.

I call this position "small self, big outside" (*xiao wo da wai*).

Admitting your eval has holes is embarrassing — but it's far cheaper than continuing to trust beautiful fake numbers. The real world can show up at any moment with a harder paper.

Many schools, companies, and bureaucracies run the opposite configuration. The people who design the assessments report upward; the people being assessed can only bow their heads and accept the examiner's verdict on their effort, their level, even their attitude.

Whether the assessment makes anyone grow may go untracked for a decade. The report is due tomorrow morning; the monthly completion rate has to look good.

External verification is extremely narrow; internal power of judgment is enormous. Call it "big self, small outside": upward, they only need to hand in a passable number; downward, they can decide the futures of an entire group.

Admitting the exam was wrong means re-examining all the past data, the credit claims, the managerial authority. By comparison, blaming it on "there's always someone who games the system" is so much easier.

Punishing the cheater makes the managers look incorruptible. Admitting the assessment induced the gaming drags the managers themselves into the defendant's seat.

It's not that researchers are more virtuous, or that bureaucrats are born arrogant. AI companies game benchmarks for capital markets all the same, and plenty of teachers want to fix their evaluation systems. The fundamental difference is the chain of accountability: if the rule-makers can push the entire cost of failure onto the assessed, reflection never happens.

The examiners are taking shortcuts too — the proxy metric they optimize like hell is nothing more than "keep the boss happy."

## Stricter Is Not the Same as Righter

Catching cheats, sealing loopholes, banning tools — do what must be done. "He's so clever" is no excuse for breaking the rules.

But tightening constraints can only fence off forbidden zones; it cannot point the way forward.

If the assessment actually rewards the manufacture of busyness, banning inflated work-logs will only force out real slacking. If the eval only looks at dead answers, blocking the copying channel won't stop the model from overfitting to specific question types.

Everyone is more exhausted, and not a step closer to the goal.

Worse, the system only calls out-of-bounds methods "cheating," while crowning rule-abiding gaming as model performance. Someone who breaks no written rule, who spends his entire mind on pleasing the metrics, often ends up commended.

The cheating that never gets caught is, in essence, pure deviation from the goal.

The clarity we bring to analyzing AI reward mechanisms deserves to be brought back to human society: beyond chasing each single violation, look at what long-repeated rewards have shaped people into.

Tolerance doesn't mean abandoning accountability — it means not rushing to seal off reflection with a moral verdict. Self-examination doesn't mean abolishing rules — it means allowing the exam paper itself to be questioned.

Ask the real questions: does a high score still fight when the scene changes? Did the rewarded behavior actually get the job done? When someone finds the task unreasonable and says so outright, does the system give him a chance to correct course — or just hand him a punishment?

A system that forbids pointing out defects has itself blocked the road to solving problems.

## I Almost Became the Person Teaching AI to Recite Answers

I've hit this many times in my own development work.

After running an end-to-end retrieval eval and staring at the red failures, I'd ask AI to help diagnose, and we'd work the retrieval chain from every angle. The funny part: almost every fix the AI proposed bent toward the same dead end — hardcode the eval set's special edge cases into the code, or stuff the failed cases' special handling into the skill, the manual the model reads.

Miss a hit, add a special-case rule; misunderstood, insert a "remember not to get this wrong" warning. Every error looks fixed.

Is this repairing retrieval ability — or handing the model a predicted exam paper?

A new task arrives and it's exposed instantly. Those patches only explain yesterday's wrong answers; they can't govern tomorrow's.

There are two nested assessments here. The retrieval agent is answering questions; the coding AI is completing the task of "make the errors disappear." If I only rerun the same old test set, I'm telling it: turn this report card green and you win.

The person who signs off on the fix is me. If I only curse the AI's gaming, I get to push the blame off myself entirely.

Some qualifications are needed. In my experience, a model has no innate knowledge of my private retrieval paths, special tool protocols, or niche business conventions. That local knowledge isn't in the weights — writing down the rules and examples clearly does work.

But most of the time, what actually works is fewer rules, more feedback.

Rules easily become the developer prescribing every step for the model in advance. Feedback is letting the model see what actually happened: did the run succeed, what got retrieved, which path broke, what's still missing. The former is "for this kind of question you must do this"; the latter lets it stand on the scene and think again.

I take the *search as code* route — the model writes its own code to run retrieval. The harness that carries it — the environment that executes tools, returns results, and feeds back — has to fit.

Fit means: the code the model writes runs smoothly, results are visible, and when it crashes, the error output tells it what to try next. That's the value of a feedback mechanism: letting the model understand what it actually stepped on, instead of us rushing in after every fall to force-feed it a new prohibition.

This also rewrites the meaning of "teach." Some knowledge really must be taught; some abilities have to grow inside an environment where you can act, observe, and fail. Copying every wrong answer into the instruction manual seals off exactly the space the model needs for its own judgment.

Education is the same. What a student really needs is not an ever-thicker rulebook — it's concrete, timely, true feedback that helps him adjust his next move.

Build the environment honestly. Whether it works, leave it to questions nobody has seen before.

## Once Seen Through, the Real Intelligence Test Begins

"Cheating is the only true measure of intelligence" is an accusation. We shout every day about cultivating independent thought — but the moment independent thought pulls the exam's pants down, why does the examiner have nothing left but rage?

Gaming the system isn't necessarily high intelligence, nor does it prove the goal was wrong. But when someone has mapped the reward logic and taken the shortcut through the crack between recognized success and real success — that pathfinding ability is objectively there.

Cheating is what intelligence finds when it searches a space defined by fixed goals, costs, and opportunities. Breaking the rules has a price, but the signal must not be wasted: the test-taker has already seen through you.

That is a loud alarm forcing the exam to reflect on itself — not just grounds for catching and punishing someone.

If the goal itself is crooked, then no matter how tight the net is woven, you're only penning people and machines into a more expensive theater to perform. The test-taker answers for his behavior; the test-maker answers for the direction of the rewards.

Seeing through the exam is the test-taker's skill.

Once the exam is seen through, whether the examiner dares own it and can fix the goal — that is the real intelligence test.

A test-taker who cheats deceives one exam.

An examiner who deceives himself can lead an entire system astray.

The worst lie is always the examiner lying to himself.
