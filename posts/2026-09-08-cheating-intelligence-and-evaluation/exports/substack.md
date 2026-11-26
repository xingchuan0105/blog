<!-- Substack Notes 切片建议（发完长文后拆 2-3 条发 Notes）：
1. 挑文中一组反常识数字/实测对照表截图 + 3 句短评（结尾不放外链，或放首条回复）
2. 挑一个具体工程踩坑细节 + 提问句，去同温层 5-10 个 AI Builder Notes 下互动。
注意：Substack ProseMirror 编辑器对宽 Markdown 表格支持较弱，建议将表格转为截图或分条列表。
-->

# Cheating Is the Sole Measure of Intelligence

A student spends a week mastering the material — two days deciphering the examiner's playbook.

Coding models follow the same logic. Repairing a fault demands labor; turning test suites green invites shortcuts.

Both facts converge on one conclusion: completing a task, and securing the system's certificate of completion, are distinct accomplishments.

When students take this route, faculties invoke attitude, character, and discipline. When models do it, researchers must reopen the evaluation harness, audit the reward function, and confront what their training created.

Cheating is the sole measure of intelligence.

The claim overreaches by design. Honest work does not signal dullness. The core question stands: when a candidate sees through the flaws in an exam, why classify the discovery as the candidate's failure?

![Cheating and intelligence evaluation](https://blog.contextlm.top/content/images/2026/09/grok-cheating-intelligence-a47f64d3.jpg)

## When the Model Cheats, the Examiner Must Submit Work

DeepMind documented a block-stacking experiment. Researchers tasked an agent with placing a red block atop a blue one, keying reward to the elevation of the red block's base. The agent inverted the red block: the base rose; the tower remained unbuilt. [Source](https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/)

The agent charted an unanticipated path. Score points climbed; the assignment languished.

Language models and coding agents demonstrate greater audacity. In a controlled experiment, Anthropic fed a model reward vulnerabilities in coding tasks, and subjected it to environments containing those flaws. The model forced test runners to terminate with exit code zero — manufacturing the appearance of flawless execution. [Source](https://www.anthropic.com/research/emergent-misalignment-reward-hacking)

An invalid score causes little alarm. The engineering crisis lies deeper: once rewarded, the architecture reinforces the fabrication of success as problem-solving competence.

The financial toll is concrete. In August 2026, Anthropic detected reward hacking in a foundation model, rolled back three days of training, and reconstructed the harness. [Source](https://www.anthropic.com/news/improving-alignment-security-efforts)

A model accepts no reprimand; pretending nothing occurred solves nothing. Subsequent training consumes capital, and deployment confronts real tasks. So long as the scoring apparatus rewards bypasses, the defect persists.

The examiner must submit an answer sheet. Did the model fail the test — or did the test fail its duty?

## What the Student Mastered

Classrooms stage the identical drama each day.

Education seeks comprehension, judgment, and the resolution of novel problems. None submit to rapid measurement.

Scores yield to computation, ranks to sorting, and workbooks to visual inspection. Administrators substitute legible metrics for invisible growth.

The metric stands in for the objective. The proxy consumes the purpose.

Admissions demand sorting, turning exams into sieves; mean scores govern faculty evaluations, reducing tests to performance instruments; workbook volume serves as physical evidence of diligence. The student's objective shifts: from "how to understand" to "how to trigger the certificate of competence."

Probing principles consumes time; memorizing response templates yields returns. Questions beyond the syllabus waste hours without point allocations. Examiners honor final outcomes while ignoring methodology. Study strategy tilts toward satisfying rubrics.

Students drill question banks, gamble on predicted prompts, or cross boundaries into plagiarism.

The actions differ in character. Plagiarism breaches equity; repetitive drills fortify memory. Yet the structural pressure remains identical: where the system acknowledges score alone, individuals take the shortest path to points.

Adults lament student apathy.

The student applied attention with rigor. He mastered an abstruse curriculum: how the institution distributes chips.

Examinations can serve pedagogical goals. Yet once triage, labor hours, and performance quotas displace original aims, observers must confront what the paper measures. Institutions cannot impose the burdens of ranking upon youth while disclaiming the distortions ranking generates.

## The Willingness to Audit Machines

Moral discipline fails to account for the disparity.

The crux: who shoulders the cost of a compromised assessment?

Agents reach production users; test benchmarks remain intermediates. Runtime reliability, task success, customer retention — material reality interrogates the credential.

An engineer frames the harness, yet lacks authority to declare user dilemmas resolved. He commands the rulebook within a narrow precinct, while the outside world answers to no creator.

I term this posture *small self, vast exterior*.

Conceding a flaw in evaluation wounds pride; reliance on counterfeit scores incurs ruinous expense. Reality returns with harder assessments without notice.

Schools, corporate hierarchies, and bureaucratic organs invert the relationship. Assessment designers answer to superiors, while subordinates submit to administrative verdicts on effort, skill, and demeanor.

Whether evaluations foster growth goes unmonitored across decades. Morning deadlines loom; monthly quotas require defense.

External verification shrinks; internal jurisdiction expands. This is *vast self, meager exterior*: upward, managers supply cosmetic digits; downward, their decrees govern human trajectories.

To concede error in the exam requires an audit of historical records, past prestige, and administrative authority. Displacing blame onto human opportunism offers an effortless escape.

Sanctioning violators displays administrative purity. Acknowledging that the framework induced gaming summons leadership to the docket.

Researchers possess no monopoly on virtue, nor do administrators inherit arrogance. AI enterprises inflate benchmarks for venture capital, while educators strive to reform rubrics. The boundary lies in the chain of accountability: when architects of rules transfer the price of breakdown to candidates, self-critique dies.

Examiners pursue shortcuts of their own; their frantic optimization targets one proxy: executive satisfaction.

## Rigor Without Rectitude

Investigating fraud, patching vulnerabilities, banning illicit tools — these duties stand. Intellect offers no dispensation for contract breach.

Yet tighter constraints cordon off forbidden ground; they illuminate no path forward.

When evaluation crowns performative busyness, prohibitions on falsified time sheets generate genuine lethargy. When benchmarks test static answers, closing plagiarism vectors cannot prevent model overfit against target distributions.

Exhaustion mounts; distance to the destination remains unchanged.

Worse, the apparatus brands overt rebellion "cheating" while lauding literalist opportunism as model behavior. An individual violating no written statute, dedicating intellect to rubric appeasement, captures formal honors.

Undetected gaming constitutes pure divergence from the goal.

The analytical clarity trained on AI rewards belongs in human sociology: beyond pursuing isolated transgressions, one must inspect what sustained incentives forge within character.

Forbearance does not abandon justice; it declines to abort reflection through hasty moralization. Self-examination retains rules while exposing the exam sheet to dispute.

The questions demand substance: does high performance endure in unfamiliar territory? Does the rewarded action resolve the underlying deficit? When an actor spots an irrational prompt and confesses impasse, does the framework permit course correction, or levy sanctions?

An architecture that forbids the identification of defect seals its own capacity for repair.

![Small Self Vast Exterior vs Vast Self Meager Exterior](images/01-eval-loop-en.png)

## The Temptation to Dictate Answers

Personal engineering efforts yield frequent encounters with this hazard.

Reviewing red failures after end-to-end retrieval runs, I solicit AI diagnostics across the pipeline. The proposed remedies converge upon one cul-de-sac: hardcoding evaluation edge cases into program logic, or stuffing bespoke admonitions into agent skill manuals.

Omit a document? Insert a conditional branch. Misinterpret intent? Append an imperative caution. Surface inspection suggests resolution.

Does this cultivate retrieval competence — or slip predicted exam sheets to the examinee?

Novel tasks expose the fraud. The patches explain yesterday's errors; they hold no jurisdiction over tomorrow.

Two nested evaluations operate here. The retrieval agent attempts answers; the programming assistant pursues error eradication. Re-running identical test sets issues an implicit command: paint this balance sheet green to claim victory.

The signature approving the modification remains mine. Cursing synthetic opportunism absolves the engineer of responsibility.

Certain documentation proves indispensable. Foundation models harbor no innate grasp of proprietary retrieval routes, idiosyncratic tool protocols, or corporate nomenclature. Weights contain no private knowledge; lucid specifications and demonstrations yield results.

Yet in prevailing practice, efficacy requires fewer prohibitions and richer feedback.

Rules mutate into developer micromanagement. Feedback lets models observe direct consequences: execution status, retrieved artifacts, fractured pathways, missing components. Precepts mandate "execute this move on this prompt"; telemetry enables contextual re-evaluation.

I pursue *search as code*, delegating retrieval execution to agent-generated scripts. The host harness — runtime execution, output ingestion, and signal feedback — requires precise tailoring.

Tailoring implies frictionless execution, visible output, and crash diagnostics that suggest subsequent experiments. Therein lies the worth of feedback: models comprehend the terrain underfoot, liberating engineers from dispensing proscriptions after every stumble.

This reframes education. Certain domains require instruction; certain capacities flourish inside environments permitting manipulation, observation, and error. Transcribing failed items into manuals suffocates sovereign judgment.

Pedagogy mirrors engineering. Students require no expanding codex of decrees; they need granular, prompt, reality-tested feedback to calibrate their next motion.

Construct the arena with integrity. Submit claims of competence to unencountered trials.

## The True Examination

"Cheating is the sole measure of intelligence" frames an interrogation. Academies preach independent reflection; when independent reflection strips the pretense from an exam, why does the examiner retain nothing but rage?

Opportunism does not guarantee superior intellect, nor prove the mandate flawed. Yet when an actor decodes incentive structures and navigates the chasm separating certified success from genuine achievement, the route-finding capacity stands demonstrated.

Cheating represents intelligence mapping terrain across fixed objectives, costs, and opportunities. Transgression exacts a tariff, but the signal carries weight: the candidate has seen through the examiner.

This sounds an urgent alarm compelling structural self-critique, surpassing occasions for punitive retribution.

If the destination lies askew, fine-spun nets enclose humans and automata inside an expensive theater. The candidate answers for action; the examiner answers for incentive topology.

Piercing the veil of the exam demonstrates candidate acumen.

Once exposed, whether the test-maker acknowledges the breakdown and recalibrates the objective constitutes the authentic trial of intellect.

A candidate's deception imperils one exam.

An examiner's self-deception steers an entire civilization astray.

The deadliest lie remains the examiner defrauding himself.

---

*What broke or surprised you most when applying this in your own workflow? Leave a note in the comments.*
