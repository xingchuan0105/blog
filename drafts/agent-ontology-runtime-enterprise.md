# Agent 运行时本体与企业两层本体治理

## ——AutoCPQ / DeepTalk / TureVoice 审计与方案

> 日期：2026-10-24
> 方法：本地代码/文档深读 + CLI 搜索 + DeepSeek Search API；外部来源见文末。
> 结论口径：本文把“本体”拆成 **治理本体 / 领域本体 / 任务-角色-交互本体 / 实例上下文** 四层，避免把 ontology 当成一个万能层。

---

## 0. 直接结论

### 0.1 你的方向成立，而且正踩在前沿上

你想做的不是“给 agent 加一点 context”，而是：

> **把本体做成 agent runtime 的一等公民：任务/岗位级本体内置在 agent 里，治理级本体外置在企业平台里，两层通过契约、映射与治理机制兼容。**

这与三条成熟路线同构：

- **Palantir Foundry/AIP**：Ontology 是组织的 operational layer，既有 semantic elements（objects/properties/links），也有 kinetic elements（actions/functions/dynamic security）；AIP agent 直接在本体上读写、受权限/审计约束。这是最接近“本体即运行层”的成熟产品。
- **FAOS（Foundation AgenticOS）**：把企业本体定义为 **Role / Domain / Interaction** 三层，再用 governance constraints 约束；提出 **input-side / process-side / output-side** 三种神经-符号耦合，以及 L0–L5 成熟度模型。生产系统覆盖 22 个行业、650+ agents；1,800 次实验显示本体约束显著提升 Metric Accuracy 与 Role Consistency，且在模型参数知识最弱的领域收益最大（inverse parametric knowledge effect）。
- **Holonic Enterprise / HMAS**：holon 是“既是整体又是部分”的自治-合作单元；企业是一个 holarchy，任务/岗位是子 holon，治理层是 super-holon。它天然支持“保留层次、局部自治、全局协调”。

### 0.2 但要先纠正三个前提

1. **Holon 不是本体原生运行时。** 它是持久 WorkItem 运行时：WorkItem/plan/todo/blocked_by/WaitFor；它提供的是“任务状态本体”的工程原语，不是对象/关系/动作/策略的语义本体。
2. **Pi 不是企业本体运行时。** 在 enterpriseai 的实测里，Pi 是个人/员工 Agent 客户端（`pi-coding-agent`），以及实验性的 `pi-durable`（SQLite 会话/检查点、MCP、JSONL 事件流）；它没有本体层。Holon 才是企业级持久 Agent 内核。
3. **`deeptalk` 的实际工程不在 `/home/chuan/deeptalk`。** 那里只有 `.commandcode/taste`；实际代码在 `/home/chuan/idea/projects/socratic-delphi`（Socratic Delphi），已经有 Holon + dossier + 类型化 Claim/证据链 + 98 个测试。

### 0.3 一句话回答“ontology 放在哪”

> **Agent 内置的是“薄的任务/角色/交互本体 + 类型化状态 + 动作/策略引用”；企业外置的是“治理本体（身份、租户、权限、合规、审计、指标、发布、证据）”。领域本体是共享的只读层；实例/上下文不是本体，是运行时的数据。**

两层不是靠“一个大本体”兼容，而是靠：

> **contract（契约） + mapping（映射） + conservative extension（保守扩展） + exception/escalation（例外/升级） + federated governance（联邦治理）。**

### 0.4 有没有成熟的内置本体 Agent Runtime？

- **最接近的成熟产品：Palantir Foundry/AIP。** 本体是运行层，agent 在本体上读写，权限/审计/动作类型齐全；但它是平台，不是轻量开源 runtime。
- **最接近的研究/生产架构：FAOS。** Role/Domain/Interaction 三层 + 治理约束 + L0–L5；但 output-side validation（L4）与 closed-loop（L5）仍在推进。
- **本轮检索未发现广泛成熟的开源“本体原生 LLM agent runtime”。** Holon 是持久工作运行时，Pi 是个人 Agent 客户端，LangGraph 是 typed state graph + checkpointer，Temporal/Restate/DBOS 是 durable execution；它们都不是本体原生。JADE/Jason/SPADE/FIPA 是本体原生 MAS，但不是 LLM-native。
- **这既是空白，也是机会。** 但不要从零造一个“大本体 runtime”；更现实的是：**在 Holon 这类持久运行时上增加一个薄的 semantic/ontology 层，并把治理本体外置到平台。**

---

## 1. 三个项目的本体审计

### 1.1 AutoCPQ：已经有“隐式三层本体”，缺的是显式化与运行时契约

**已读证据**

- `docs/spec/model.md`：`Money/Quantity/Decimal`、`CharType/Characteristic/Role`、`ConstraintIr`、`FamilyView/MaterialView/BomTemplateItem/Evidence`、`PriceBookEntry/VariantSurcharge/QuantityTier/AgreementPrice/PrecedentPrice/CostBaseline/PricingPolicy`、`Subject/ApprovalLevel/IdentityCertainty/PriceCertainty/Readiness`。
- `docs/design/10-product-index.md`：产品族、特性、约束、变式表、物料表、型号编码、BOM、别名、证据链接、目录版本。
- `docs/spec/calculator.md`：价格瀑布、成本基线、毛利、审批矩阵、来源阶梯、锚点。
- `docs/design/14-quote-workflow.md`：报价案生命周期、需求项/修订/审批/交接状态、工具开放守卫、Agent 工件、Holon 报价员映射。
- `docs/adr/0006-holon-persistent-quote-agent.md`：Holon 只作宿主，报价案事实源在 autocpq；WorkItem 只存报价案编号/目标/计划，不存价格与客户原文。
- `docs/adr/0009-constraint-ir-and-solver-seam.md`：自有约束 IR；求解器是内部实现；`check/solve/explain/coverage` 接口。
- `docs/adr/0010-layered-knowledge-sources.md`：`doc/pack/txn/human` 四类证据；三值匹配；行级确定档位；假设条款；学习回路。
- `taxonomies/cpq-techdocs.json`：文档分面体系（form/subject/property/relation/time）。

**它其实已经有三层本体**

| 层 | AutoCPQ 里的对应物 | 说明 |
|---|---|---|
| **产品/配置本体** | `Family`、`Characteristic`、`CharType`、`Domain`、`Role`、`Constraint`、`VariantTable`、`Material`、`BomTemplate`、`OrderingCode` | 这是最典型的领域本体：实体、属性、取值域、关系、约束、身份（料号/型号码） |
| **商务本体** | `PriceBookEntry`、`VariantSurcharge`、`QuantityTier`、`AgreementPrice`、`PrecedentPrice`、`CostBaseline`、`PricingPolicy`、`ApprovalLevel` | 价格/成本/折扣/审批的类型与规则；与产品本体分离，避免商务数据进模型 |
| **治理/运行时本体** | `Release`、`Evidence`、`HumanActor`、`Approval`、`QuoteLifecycle`、`Tenant`、工具守卫、审计 | 发布、证据、角色、权限、状态机、租户隔离 |

**缺口**

1. **本体是隐式的**：散在 Rust 类型、JSON Schema、YAML、Markdown 规格、状态机与守卫里；没有 `ontology/` manifest、版本图、模块边界与 owner。
2. **任务/角色本体不完整**：`AgentSpec` 有 role/objective/tools，但没有 FAOS 那类 `decision_patterns / metrics_focus / communication_style / expertise / approval_authority`。
3. **输出侧校验不足**：`RequirementDraft/TermMappingDraft/ClarificationDraft/NarrativeDraft` 有 Schema 与守卫，但没有“对本体约束/证据/角色一致性”的输出校验。
4. **治理本体与任务本体没有契约**：发布/审批/证据/租户规则在文档与代码里，但没有 machine-readable 的 interface/contract。
5. **Holon WorkItem 没有本体类型**：WorkItem 只存报价案编号/目标/计划；它不是一个 typed object，无法直接被本体查询/校验。

**建议**

- 增加一个薄的 `semantic` 模块（Rust crate 或 `ontology/` 目录），不引入图数据库：
  - `ObjectType`：Family、Characteristic、Constraint、Material、BOM、Quote、Revision、Evidence、Release。
  - `RelationType`：`has_characteristic`、`constrains`、`variant_of`、`requires`、`excludes`、`priced_by`、`evidenced_by`、`approved_by`。
  - `ActionType`：`search`、`model_of`、`solve`、`explain`、`price`、`render`、`request_approval`。
  - `Policy`：角色/必填/审批/商务隔离/租户/证据门槛。
  - 导出 JSON Schema / TypeScript types，供 Agent 工具与运行时使用；内部仍用 Rust 类型与约束 IR。
- **Holon 映射**：`WorkItem = 报价案`；`Task = parse/solve/price/render`；`WaitFor = 客户澄清/审批/timer`；`Agent = quote-desk`；`tools = ActionType`；`evidence = provenance`。
- **两层分离**：quote-desk 内置“产品/商务任务本体”；发布、审批、租户、审计、证据门槛放在平台治理层。Agent 只能提交 typed artifact；签发/审批/写商务库仍由具名人员/控制台执行（现有红线已经正确）。
- **输出侧校验**：每个 Agent artifact 在入库前做本体级校验：术语必须映射到 Characteristic/Value；数量/单位必须符合 Domain；价格/毛利字段不得出现；证据必须逐字可回链；角色不得越权。
- **不要上图数据库**：当前约束 IR + 关系型/文档型存储已经足够；图数据库只在“跨实体多跳查询/多租户知识图谱”成为真实瓶颈时再评估。

### 1.2 TureVoice：已经是“分类/维度/证据/发布治理”的本体骨架

**已读证据**

- `taxonomy/taxonomy.yaml`：CPC 子集，单父、层级、`coverage_note`。
- `taxonomy/dimensions.yaml`：7 个全局正交维度（power/wear/scale/tier/price_band/scenario/channel_ver），值域互斥，类目不得私有化。
- `taxonomy/eval_dimensions.yaml`：内容侧评价维度（舒适、稳定性、噪音、易用、维护成本、续航、App、设计、性价比、售后）。
- `taxonomy/stop-rules.yaml`：分层归类停止阈值。
- `docs/07-classification.md`：单父主干 + 全局正交维度；类目名不得含维度词；实例只在叶类目；`type` 范围带 `dim_scope`。
- `docs/09-hierarchical-compilation.md`：逐层下探、按文档分布剪枝、候选交接、三态取值（present/not_mentioned/unknown）、空结果契约。
- `packages/domain/models.py`：Subject、EvidenceIn、EvidenceLink、ClaimIn、RemedyStep、CaseMeta、CaseIn；`scope_level`、`evidence_level`、`assertion_scope`、`dimension`。
- `packages/domain/states.py`：Case 状态机、`publication_gate`。
- `packages/governance/disputes.py`：品牌回应、事实更正、本人撤回、法定下架；仅追加；PII 校验。
- `packages/compile/pipeline.py`：归类 → 维度 → 闸门 → 聚合 → 渲染 → 发布事务；VOC 画像抑制阈值。

**它其实已经有三层本体**

| 层 | TureVoice 里的对应物 | 说明 |
|---|---|---|
| **领域本体** | CPC 类目主干、7 个全局维度、Subject/instance、class_param | “产品是什么、有哪些属性、实例是谁” |
| **任务本体** | Case/Claim/Evidence/Remedy/Scope/EvidenceLevel/Dimension/VoiceProfile；分类/聚合/查询编译 | “取证、主张、定损、归类、聚合”的任务结构 |
| **治理本体** | 证据等级、断言范围、发布闸门、同意、抑制阈值、异议/更正/撤回、PII | “什么能发布、什么不能、谁负责、怎么审计” |

**缺口**

1. **没有单一 ontology manifest/version graph**：taxonomy/dimensions/eval_dimensions/state machine/disputes 分散在 YAML、Pydantic、代码、文档里；版本关系不显式。
2. **`ProductCluster` 是隐含的**：它其实是 `class × form dimensions × instance set` 的派生视图；不应再建一棵“产品簇树”，但应显式定义为 derived type。
3. **发布策略不是 first-class ontology**：`publication_gate` 是代码 + 文档；证据门槛/抑制/同意/撤回规则没有 machine-readable policy 模块。
4. **`packages/agents` 在当前工作树未见到**：README 声称有，但目录里没有；入口编排更多在 `apps/intake`/`packages/intake`。如果这是未提交/未落地部分，建议补齐。
5. **运行时本体薄**：入口状态机是代码；没有把“访谈/取证/追问”的任务本体作为 runtime 类型。

**建议**

- 建 `ontology/manifest.yaml`：
  - modules: `taxonomy`、`dimensions`、`eval_dimensions`、`domain`、`task`、`governance`。
  - 每 module：version、owner、imports、constraints、change policy。
  - `ProductCluster` 定义为 derived view：`class_code + form_dims(wear/power) + canonical subjects`；不新增类目树。
- 把 `publication_gate` 提升为 `PublicationPolicy`：
  - evidence_level + assertion_scope + scope_level + suppression + consent + dispute + PII。
  - 版本化、可测试、`policy-lint`。
- 把 `taxonomy-lint` 扩展为 `ontology-lint`：单父/维度词/实例挂载/维度全局性/证据门槛/发布策略引用完整性。
- 运行时：入口 session state machine 作为 task/interaction ontology；compile/publish 作为 governance ontology；两层通过 Claim/Evidence/Scope 映射。
- 不要为“产品簇”再建本体：它已经是 taxonomy + dimensions + instance 的派生结果；显式定义比新增树更好。

### 1.3 DeepTalk / Socratic Delphi：已经有“任务/角色/交互本体 + Holon runtime”，缺的是显式 ontology 层

**路径纠正**

- `/home/chuan/deeptalk` 只有 `.commandcode/taste`，没有代码。
- 实际工程：`/home/chuan/idea/projects/socratic-delphi`；RFC：`/home/chuan/idea/ideas/1-incubating/rfc-socratic-delphi-interview.md`。
- 状态：Phase 0 + Phase 1A/1B 增量完成；98 tests；Holon 事件内核 + dossier + 类型化 Claim/证据链；Pi JSONL Turn 适配层已接但默认不调用。

**已读证据**

- `README.md`：Holon 控制面 + dossier 内容面 + 类型化证据链；WorkItem 持久，Turn 瞬态，WaitFor 零消耗等待；方法论是产品；LLM 不得直接改状态。
- `packages/domain/models.py`：`WorkItem/WaitKind/TrustLevel/Authority/TopicLifecycle/SessionState/ClaimType/ClaimStatus/EvidenceGrade/Hypothesis/EvidenceLink/Claim/Turn/Session/Topic/TopicBrief/IssueLeaf/IssueBranch/IssueTree/Question/SessionPlan/Conflict/ClosureAttack/ClosureProposal/ClosureReview/ClosureDecision`。
- `docs/06-event-kernel.md`：WorkItem/Turn/WaitFor/因果切片/信任拓扑；`untrusted_evidence` 永远不能升级为 `operator`。
- `docs/02-architecture.md`：三个面（交互/控制/内容/执行）、五个不变量、WorkItem 树、Turn 时序、动态输入流。
- `docs/adr/0004-interview-autonomy-and-safety.md`：有界自主；LLM 提议、策略裁决；轮次/追问/敏感度/疲劳硬上限；参与者可跳过/暂停/撤回。
- `docs/adr/0005-privacy-and-aggregation.md`：默认聚合、显式引用同意、小样本抑制、目的限定、保留期、审计。
- `docs/adr/0006-holon-event-kernel.md`：Holon 是控制面事实源；文档是内容面事实源；一个议题一个 Holon Agent；四种 WaitFor；因果切片；信任拓扑；结项靠论证。

**它其实已经有四层本体**

| 层 | DeepTalk 里的对应物 | 说明 |
|---|---|---|
| **任务本体** | WorkItem/Topic/Session/Turn/IssueTree/Hypothesis/Question/SessionPlan/Conflict/Closure | 访谈/议题/证据/结项的任务结构 |
| **角色本体** | sponsor/participant/interviewer/analyst/critic；`SessionPlan.role`、`source_roles` | 有角色，但没有 FAOS 式 decision patterns/metrics/authority |
| **交互本体** | Turn、probe、sponsor proposal→confirmation、WaitFor、closure decision | 已事件化/状态化，但没有 machine-readable handoff/approval matrix |
| **治理本体** | trust/authority、consent/privacy、aggregation、retention、no-performance-use、audit | 主要在 ADR/AGENTS/代码守卫里，未成为显式 ontology |

**缺口**

1. **没有 `ontology/` 模块**：类型是 Pydantic，但不是显式 semantic contract；没有 manifest/version/imports/owners。
2. **角色本体薄**：`SessionPlan.role` 只是字符串；没有决策模式、指标偏好、沟通风格、专业领域、审批权限。
3. **交互本体散在事件/WaitFor/ADR**：没有一张 machine-readable 的 handoff/approval/escalation 矩阵。
4. **治理本体不可机读**：隐私/聚合/保留/禁止绩效使用是 ADR/AGENTS 文本；不是 runtime 可校验的 policy。
5. **输出侧校验是 rule + LLM Critic**：不是 ontology-level validation；ClosureCritic 攻击的是论证，不是本体约束/角色一致性/隐私策略。

**建议**

- 建 `ontology/` manifest，模块：
  - `core`：WorkItem/Turn/Event/Trust/Authority/WaitFor。
  - `task`：Topic/IssueTree/Hypothesis/Question/Claim/Evidence/Conflict/Closure。
  - `role`：sponsor/participant/interviewer/analyst/critic + decision patterns/metrics/communication style/expertise/approval authority。
  - `interaction`：turn/probe/sponsor proposal/confirmation/closure/handoff/escalation。
  - `governance`：consent/privacy/aggregation/retention/no-performance-use/audit。
- 角色本体可以直接借 FAOS 的 `r_i = ⟨id, δ_i, μ_i, σ_i, ε_i, α_i⟩`：
  - δ 决策模式（战略/数据驱动/风险规避）；
  - μ 指标焦点（覆盖率/证据等级/参与度/公平性）；
  - σ 沟通风格（发起者/参与者/评审者）；
  - ε 专业领域；
  - α 审批权限。
- 交互本体把 `WaitFor`、`proposal→confirmation`、`ClosureCritic`、`escalation` 变成 typed interaction，而不是散落的事件。
- 治理本体把 `ADR-0004/0005` 的规则变成 machine-readable policy；runtime 在输入/过程/输出三侧校验。
- **Holon 映射**：WorkItem=Topic/Session/Analysis/FollowUp/ClosureCritic；Turn=一次 agent-host 执行；WaitFor=operator/external/timer/task_result；因果切片=context；dossier=content/provenance。
- **DeepTalk 最适合先验证“agent 内置任务/角色本体 + 企业外置治理本体”**：它已经有 Holon runtime、类型化领域模型和清晰的治理红线；只差显式 ontology 层。

### 1.4 EnterpriseAI / Holon / Pi：运行时事实

**Holon**

- 定位：local workbench for agents handling ongoing work；WorkItem（objective/plan/todo/blocked_by）、Task、WaitFor/wake、Workspace/worktree、Origin/brief。
- 它提供的是**任务状态本体**：目标、计划、待办、阻塞、等待、完成；不是对象/关系/动作/策略的语义本体。
- 在 AutoCPQ / DeepTalk 里，Holon 只作宿主/控制面，不存业务事实；这是正确的。

**Pi**

- enterpriseai 实测：Pi 是 `@earendil-works/pi-mono`（MIT，Node/TS）；`pi-agent-core` 可作运行时、`pi-durable` 实验性持久化、`pi-coding-agent` 是个人/员工 Agent 客户端；有 MCP、JSONL 事件流、SQLite 会话/检查点。
- **不是 ontology-native**：没有 object/relation/action/policy 层；持久化是 session/checkpoint，不是 semantic constraints。
- 在 enterpriseai 的定位：个人 Agent 客户端（人类员工）经 agentgateway 接入；企业级持久 Agent 由 Holon 托管。两者是协作关系，不是同一个运行时。

**AgentSpec**

- `kind`（enterprise/personal）、`host`（holon/pi-client）、`owner`、`risk`、`models`、`tools`、`delegation`、`budget`、`release_gate`。
- 这其实已经是一个**治理本体**的雏形：身份、归属、风险、模型、工具、委托、预算、发布门禁。
- 建议增加：`ontology_refs`（domain/task/role/interaction/governance）、`role`、`domain`、`output_contract`、`evidence_policy`、`approval_matrix`。
- 治理层外置：Casdoor 身份、agentgateway 工具/模型收权、Laminar 观测、registry 发布门禁；Agent 内部只拿 task/role ontology 的薄切片。

---

## 2. 本体在 Agent Runtime 的层与位置

### 2.1 Runtime primitives：本体不是一个“context 字段”

一个本体原生的 runtime，至少要有这些一等公民：

| 原语 | 作用 | 参考 |
|---|---|---|
| `ObjectType` | 世界中有哪些对象 | Palantir object types |
| `RelationType` | 对象之间有哪些合法关系 | Palantir link types |
| `ActionType` | 能对对象做什么、前置/后置条件、权限 | Palantir action types |
| `Function` | 业务逻辑/计算 | Palantir functions |
| `Policy` | 谁在什么条件下能做什么 | Palantir dynamic security；FAOS governance constraints |
| `Role` | 角色如何决策/看什么指标/什么权限 | FAOS Role Ontology |
| `Interaction` | handoff/approval/escalation | FAOS Interaction Ontology |
| `WorkItem/Task` | 持久目标/计划/待办/等待 | Holon |
| `Event` | 类型化输入，带 trust/authority | DeepTalk event kernel |
| `Evidence/Provenance` | 事实来源、置信、审计 | Palantir/DeepTalk |
| `Memory/Outcome` | 情景/语义记忆、结果 | AOW |

**关键判断**：ontology 在 runtime 里不是“塞进 prompt 的一段文本”，而是**类型系统 + 动作系统 + 策略系统 + 证据系统**。Prompt 只是它的一个投影。

Ontology 作为理念是“先定义世界，再处理信息”；作为 runtime 必须是 artifact：类型、约束、动作、策略、证据。**只有理念没有 artifact，就是 prompt；只有 artifact 没有理念，就是数据库 schema。** 两者都要。

AOW（Agentic Ontology of Work）给了一个可借的最小实体集：**Agents、Skills、Intents、Contexts、Policies、Memory、Confidence、Outcomes**。它把“工作”拆成意图-计划-任务-动作-结果-治理，适合做任务级 runtime ontology 的骨架；但它不是 runtime，需要你把它映射到 Holon/AgentSpec/事件模型。

### 2.2 三层（+1）位置

| 层 | 位置 | 谁拥有 | 内容 |
|---|---|---|---|
| **L0 治理本体** | 企业平台/控制面 | 治理委员会/平台团队 | 身份、租户、角色、权限、合规、审计、指标、发布、证据门槛 |
| **L1 领域本体** | 共享语义层 | 领域 owner | 产品、订单、客户、案件、分类、维度、指标定义 |
| **L2 任务/角色/交互本体** | Agent runtime 内部 | Agent/业务团队 | 目标、问题、假设、计划、handoff、审批、例外、UI 词汇 |
| **L3 实例/上下文** | Runtime 数据 | Agent/系统 | 具体对象、事实、事件、检索结果；不是 ontology |

**你的“两层”可以精确化为：L2 内置 + L0 外置；L1 共享只读；L3 是运行数据。**

### 2.3 运行时耦合：输入 / 过程 / 输出 / 闭环

FAOS 的耦合分类非常有用：

| 耦合 | 做什么 | 例子 | 成熟度 |
|---|---|---|---|
| **Input-side** | 本体注入上下文、过滤工具、治理阈值 | three-layer context injection；tool discovery filtering | 大多数系统在 L1–L2 |
| **Process-side** | 状态机、autonomy gates、审批、升级 | Holon WaitFor；DeepTalk bounded autonomy | L3 |
| **Output-side** | 输出对本体约束/权限/合规做校验 | FAOS 提出的 OntologyValidator；AutoCPQ 的 schema/guards 可扩展 | L4，前沿 |
| **Closed-loop** | 从 agent 经验提出本体扩展，人审后合并 | FAOS L5；TureVoice 的 taxonomy 变更 | L5，少数 |

**FAOS 的核心洞察：asymmetric neurosymbolic coupling。** 大多数企业系统严格约束输入（context、tool、governance thresholds），但不校验输出；agent 可以拿到完美上下文，却输出违反约束的结论。你的治理层必须补 **output-side validation**，否则“两层本体”只有输入侧，没有闭环。

**另一个关键洞察：inverse parametric knowledge effect。** 本体 grounding 在模型参数知识最弱的地方收益最大；在模型已经很强的领域，过度注入反而可能“context displacement”导致性能下降。因此：

> **不要把所有本体塞进每个 prompt；要 adaptive injection：模型缺什么，注入什么；治理约束则始终在 runtime 强制。**

这对 DeepTalk 的“薄本体”尤其重要：访谈 agent 不需要知道整个企业本体，只需要当前议题/假设/角色/证据边界；治理约束（隐私/同意/聚合）由外部 runtime 强制，不靠 prompt。

### 2.4 成熟运行时对照

| Runtime/平台 | 本体原生？ | 核心原语 | 适合 | 缺口 |
|---|---|---|---|---|
| **Palantir Foundry/AIP** | **是** | object/link/action/function/interface/dynamic security | 企业级本体运行层、agent grounded、权限/审计 | 平台重、专有、成本高 |
| **FAOS** | **是（Role/Domain/Interaction）** | 三层本体、context injection、tool filtering、governance thresholds、autonomy gates | 受监管行业、多行业 agent | L4/L5 仍在推进；平台非开源 |
| **Holon** | 否（任务状态本体） | WorkItem/plan/todo/blocked_by/WaitFor | 持久 agent 工作、审批挂起、跨天任务 | 无对象/关系/动作/策略语义 |
| **Pi** | 否 | session/checkpoint、MCP、JSONL | 个人/员工 Agent 客户端 | 无本体、durable 实验性 |
| **LangGraph** | 否（typed state） | StateGraph、checkpointer、thread/store | 可嵌入 Pydantic/JSON Schema 本体 | 无语义本体、无治理本体 |
| **Temporal/Restate/DBOS** | 否 | durable execution | 可靠工作流 | 无 agent 语义/本体 |
| **JADE/Jason/SPADE/FIPA** | **是** | FIPA ACL、ontology、interaction protocols | 经典 MAS、本体原生通信 | 非 LLM-native、工程重 |
| **AOW（Skan AI）** | 本体标准 | Agents/Skills/Intents/Contexts/Policies/Memory/Confidence/Outcomes | agentic work 的共同语言 | 不是 runtime |
| **Stardog/Ontotext/TopBraid/PoolParty** | 语义层 | ontology/KG/ reasoning | 企业语义层 | 不是 agent runtime |

**结论**：如果你要“内置本体 runtime”，最现实的路不是自研一个通用 runtime，而是：

> **Holon（持久工作原语） + 薄 semantic layer（Object/Relation/Action/Policy） + 外置 governance service（身份/权限/审计/发布） + 可选 OWL/SHACL 校验。**

---

## 3. 企业两层本体治理：成熟思路与套路

### 3.1 七种可借鉴模式

| 模式 | 全局层 | 局部层 | 兼容机制 | 成熟度 |
|---|---|---|---|---|
| **FAOS Role/Domain/Interaction** | Role/Domain/Interaction + governance constraints | 行业/租户定制 | 三层组合、context injection、tool filtering | 高（生产 22 行业/650+ agents） |
| **Upper/Domain/Application ontology** | BFO/DOLCE/SUMO/YAMATO 上层 | 领域/应用本体 | 上层对齐、模块化、imports | 高（学术/语义网） |
| **Task ontology vs domain ontology** | 领域本体（世界知识） | 任务本体（问题求解结构） | 任务本体引用领域角色/知识角色 | 高（Mizoguchi 传统） |
| **OBDA / 虚拟知识图** | 全局本体 | 本地数据源 + 声明式 mapping | 全局查询重写到本地源 | 高（数据集成） |
| **Data mesh / federated governance** | 全局策略/契约 | 领域数据产品/owner | 数据契约、联邦计算治理 | 高（数据平台） |
| **Ontology Governance Framework (OGF)** | 治理机制/生命周期/角色/资源 | 项目/模块 | RACI、版本、评审、模块化 | 高（本体治理） |
| **Holonic Enterprise / HMAS** | super-holon（企业/治理） | holon（任务/岗位/团队） | 自治+合作、递归嵌套、holarchy | 高（组织/ MAS 理论） |
| **Subsidiarity / polycentric governance** | 中央约束/争议裁决 | 局部决策 | 最低层级决策、升级机制 | 高（治理理论） |

OGF 的四个组件值得直接借：**Governance Mechanisms**（原则/要求/指南）、**Ontology Lifecycle**（需求/开发/集成/使用/维护）、**Roles & Responsibilities**（ontology engineer/domain expert/system developer/end user/governance body，可配 RACI）、**Resources**（文档/标识/模块/版本）。它解决的是“谁在什么阶段做什么决定”，正好补你两层治理的“治理流程”缺口。

### 3.2 你的“两层”最像哪一种？

最接近的是 **FAOS 的 Role/Domain/Interaction + governance constraints**，加上 **Holonic Enterprise** 的递归 holon 结构：

- **任务/岗位级本体** = 一个 holon：有自己的目标、角色、计划、局部词汇、局部例外；它既是整体（自己完成任务），又是上级 holon 的部分（向治理层负责）。
- **治理级本体** = super-holon：定义身份、权限、合规、审计、指标、发布、证据门槛；它不替子 holon 做所有决策，但设定不可违反的约束与升级路径。
- **两层之间** = contract/mapping：子 holon 的概念必须映射到治理层的概念；子 holon 可以扩展，但不能违反治理层不变量；冲突升级到治理层。

这就是“**保留层次、局部自治、全局协调**”的 holonic 结构。Koestler 的 holon 定义就是“同时具有自治与合作能力的实体”；Holonic MAS 把它形式化为递归的 whole-part 结构。你的两层本体不是拍脑袋，而是有组织理论/ MAS 理论支撑的。

### 3.3 两层兼容的六个机制

1. **Contract（契约）**：治理层定义 interface、identity、permission、evidence、audit、metrics；任务层实现/扩展。契约是 machine-readable 的，不是文档口号。
2. **Conservative extension（保守扩展）**：任务层可以新增子类/属性/规则，但不能否定治理层的硬约束；新增概念必须能映射到治理层概念。
3. **Mapping/alignment（映射/对齐）**：任务层的 `Task/Project/Decision` 映射到治理层的 `WorkItem/Outcome/Policy`；用 explicit mapping 表，不靠 LLM 猜。
4. **Exception registry（例外登记）**：局部例外必须显式、带 owner、带期限、带审批；不能静默绕过治理层。
5. **Escalation（升级）**：跨域冲突/无法对齐的概念，升级到治理委员会/ontology owner；有 SLA、有裁决记录。
6. **Versioning（版本）**：治理层语义版本；任务层声明兼容版本；变更走 proposal→review→migration；不允许“模型升级导致语义漂移”。

### 3.4 冲突消解：ontology 不能消灭政治，只能让冲突可裁决

“本体可以消融矛盾”要加一个限定：

> **Ontology 可以消融“术语/结构/映射”的矛盾；不能消融“利益/权限/价值”的矛盾。后者需要治理裁决。**

两层冲突的处理顺序：

1. **术语冲突** → 用 mapping/alignment 解决；无法对齐 → 升级。
2. **结构冲突** → 用 subsumption/conservative extension 解决；无法兼容 → 模块化隔离。
3. **权限冲突** → 治理层硬约束优先；任务层不能绕过。
4. **价值冲突** → 不是 ontology 能解决的；进入治理委员会/发起者裁决。
5. **例外** → 显式登记、期限、审批、审计；到期自动回收。

**治理层的权威来自“可审计的规则”，不是“title/地位”。** 这与前面“provenance over authority”一致：本体治理的合法性来自规则、版本、审计与争议记录，而不是某个专家的头衔。

### 3.5 运行时执行矩阵

| 层 | Input | Process | Output | Closed-loop |
|---|---|---|---|---|
| **L0 治理** | 身份/租户/权限/合规策略注入 | autonomy gates、审批、升级 | 合规/权限/审计校验 | 治理规则版本化 |
| **L1 领域** | 领域本体切片、工具过滤 | 领域约束检查 | 术语/指标/范围校验 | 领域本体演化 |
| **L2 任务/角色/交互** | role/task/interaction context | 状态机、handoff、probe budget | 任务完成条件/角色一致性 | 任务本体演化 |
| **L3 实例/上下文** | 检索/因果切片 | 执行 | 证据/结果 | 反馈到 L2/L1 |

**原则**：治理层始终在 runtime 强制；领域层按需注入；任务层内置；实例层不持久化为本体。

---

## 4. 三个项目的落地建议

### 4.1 AutoCPQ：先把“隐式本体”变成“显式契约”

**第一步（最小）**

- 新增 `ontology/README.md` + `ontology/manifest.yaml`：
  - modules: `product`、`commercial`、`quote-task`、`governance`。
  - 每 module: version、owner、source of truth（Rust type / spec / YAML）、consumers。
- 新增 `crates/semantic`（或 `crates/model/src/ontology.rs`）：
  - `ObjectType/RelationType/ActionType/Policy` 的薄定义；不引入图数据库。
  - 从 `model`/`catalog`/`quote` 导出 JSON Schema，供 Agent 工具校验。
- 给 `AgentSpec` 增加 `role`、`ontology_refs`、`output_contract`、`evidence_policy`。
- 给 `quote-desk` 定义 role ontology：decision patterns（match vs configure）、metrics（coverage/margin/lead time）、authority（no numbers/no signing）、expertise（product family）。
- 输出侧：在 `quote_submit/quote_resolve/quote_render` 前增加 ontology validation；拒绝未映射术语、越权动作、裸数字、无证据结论。

**第二步（运行时）**

- Holon WorkItem 用 ontology type 标注：`QuoteWorkItem`、`SessionWorkItem`、`ClosureWorkItem`。
- `WorkItem` 的 `objective`/`checklist`/`acceptance` 映射到 quote-task ontology；`WaitFor` 映射到客户澄清/审批/timer。
- `ActionType` 与 MCP 工具签名一一对应；agentgateway 的 tool policy 以 ontology `ActionType` 为白名单。
- 治理层：release/approval/tenant/audit 不放 agent；由 platform 校验。

**不要做**

- 不要上图数据库；不要重写约束 IR；不要把商务本体塞进 Agent 上下文。
- 不要把“ontology”做成一个独立的大服务；先做薄契约，随第二个用例扩展。

### 4.2 TureVoice：把“分类/维度/证据/发布”收敛成一个 manifest

**第一步**

- `ontology/manifest.yaml`：
  - `taxonomy`（CPC 主干）、`dimensions`（7 全局）、`eval_dimensions`（内容评价）、`domain`（Subject/Claim/Evidence）、`task`（Case/Remedy/VoiceProfile）、`governance`（evidence/scope/suppression/consent/dispute）。
  - 每 module 的 version、owner、imports、lint rules。
- `ProductCluster` 定义为 derived view：`class_code + form_dims + canonical subjects`；不要新增类目树。
- `PublicationPolicy` 从 `states.py` 提升为版本化 policy：evidence level + assertion scope + scope level + suppression + consent + dispute + PII。
- `taxonomy-lint` 扩展为 `ontology-lint`：单父/维度词/实例挂载/维度全局性/策略引用完整性/证据门槛。
- 给 `packages/agents` 补齐（如果确实缺失）：intake agent 的 task/interaction ontology；否则把 `apps/intake` 的编排显式标注为 task layer。

**第二步**

- 入口 runtime：`Session` 状态机 + `Gap/Orientation` + `Claim/Evidence` 作为 task ontology；发布/治理外置。
- 输出侧：`publication_gate` 前做 ontology validation：claim scope/evidence/consent/dimension 完整性。
- 产品簇：用 `ProductCluster` 派生视图，不要建第二棵树；聚合阈值是 governance policy。

### 4.3 DeepTalk：最适合先验证“薄任务本体 + 外置治理本体”

**第一步**

- 新增 `ontology/manifest.yaml`：
  - `core`: WorkItem/Turn/Event/Trust/Authority/WaitFor。
  - `task`: Topic/IssueTree/Hypothesis/Question/Claim/Evidence/Conflict/Closure。
  - `role`: sponsor/participant/interviewer/analyst/critic + FAOS 五元组（decision patterns/metrics/style/expertise/authority）。
  - `interaction`: turn/probe/proposal/confirmation/closure/handoff/escalation。
  - `governance`: consent/privacy/aggregation/retention/no-performance-use/audit。
- 把 `ADR-0004/0005` 的规则变成 machine-readable policy；runtime 在 input/process/output 三侧执行。
- 角色本体：`sponsor`（决策/批准）、`participant`（证据/撤回）、`interviewer`（提问/追问/复述）、`analyst`（抽取/冲突）、`critic`（攻击/加严）。
- 交互本体：把 `WaitFor`/`proposal→confirmation`/`ClosureCritic`/`escalation` 变成 typed interaction，而不是散落事件。
- 输出侧：ClosureProposal 校验引用/证据/角色/隐私；unsupported sentence = 0；role consistency；privacy constraints。

**第二步**

- Holon 继续作控制面；dossier 继续作内容面；ontology 作为二者之间的 typed contract。
- `WorkItem.type` 映射到 task ontology；`WaitKind` 映射到 interaction ontology；`TrustLevel/Authority` 映射到 governance ontology。
- 不需要把整个企业本体塞进 agent；只给当前议题/角色/证据边界；治理层外置。

**为什么 DeepTalk 最适合先做？**

- 它已经有 Holon 持久运行时、类型化领域模型、清晰治理红线、98 个测试；只差显式 ontology 层。
- 它是“任务/角色/交互本体 + 治理本体”的天然试验田；AutoCPQ 更偏领域/约束本体，TureVoice 更偏分类/发布本体。
- 先用 DeepTalk 验证“薄本体 + 外置治理”的模式，再复用到 AutoCPQ/TureVoice。

### 4.4 EnterpriseAI：把 AgentSpec 升级为治理本体入口

- `AgentSpec` 增加：
  - `ontology_refs: {domain, task, role, interaction, governance}`
  - `role: {decision_patterns, metrics, style, expertise, approval_authority}`
  - `output_contract`（artifact schema + ontology constraints）
  - `evidence_policy`（来源/等级/引用）
  - `approval_matrix`（风险/权限/升级）
- 平台层：Casdoor 身份、agentgateway 工具/模型收权、Laminar 观测、registry 发布门禁，都是 governance ontology 的执行点。
- Holon：只作工作项/等待/恢复；不存 ontology 事实；WorkItem 引用 `ontology_refs`。
- Pi：个人 Agent 客户端；不承担 ontology；通过 agentgateway 接入，受平台治理。

---

## 5. 最佳实践与反模式

### 5.1 十二条最佳实践

1. **治理薄、任务厚。** 治理层只定义不变量/身份/权限/证据/审计；任务层保留局部词汇与例外。
2. **Minimum viable ontology。** 从一个窄用例开始，不建“大统一本体”。
3. **Ontology 是契约，不是百科全书。** 只定义会影响行动/权限/审计/评估的概念。
4. **显式 owner + RACI。** 每个 module 有 owner、reviewer、变更流程。
5. **版本化 + 兼容性 + 迁移。** 语义版本；任务层声明兼容的治理版本。
6. **Conservative extension。** 任务层可扩展，不能否定治理层硬约束。
7. **Mapping/alignment 显式化。** 不靠 LLM 猜；映射表可审计。
8. **例外登记 + 升级。** 例外必须带 owner/期限/审批；跨域冲突升级治理。
9. **输出侧校验。** 不要只约束输入；agent 输出必须对本体/权限/合规校验。
10. **Provenance/confidence/audit。** 每个事实带来源/时间/置信/权限。
11. **Adaptive injection。** 模型缺什么注入什么；治理约束始终强制；避免 context displacement。
12. **Governance-as-code。** lint/测试/策略引擎；不要只写文档。

### 5.2 七个反模式

1. **Ontology 宇航员**：建大统一本体，没有用例，最后无人使用。
2. **Ontology 即数据库**：把本体当图数据库/知识图谱，忽略动作/权限/治理。
3. **Ontology 即 prompt**：把本体当一段提示词；没有 runtime 校验。
4. **只约束输入，不校验输出**：FAOS 说的 asymmetric coupling；agent 输入完美，输出违规。
5. **Ontology 无 owner**：定义权分散，冲突无人裁决，最后变成政治妥协。
6. **过度刚性**：本体消灭地方知识/例外；Scott 的 mētis 被压掉，业务绕行。
7. **模型升级导致语义漂移**：没有版本化/评测/迁移；换模型后业务语义变了。

---

## 6. 结论与下一步

### 6.1 结论

> **你的“两层本体”思路是成立的，而且与 Palantir/FAOS/Holonic Enterprise 同构；但要把它精确化为“治理层外置 + 任务/角色/交互层内置 + 领域层共享 + 实例层运行数据”，并用 contract/mapping/conservative extension/exception/escalation/versioning 连接两层。**

> **Ontology 不是 agent 的“上下文附件”，而是 runtime 的类型系统/动作系统/策略系统/证据系统；不是“大统一知识库”，而是“可治理的契约”。**

> **没有成熟的开源本体原生 LLM agent runtime；Palantir 最接近产品，FAOS 最接近研究/生产架构；Holon/Pi 不是本体原生。你的机会不是造一个通用 runtime，而是在 Holon 这类持久运行时上做薄 semantic layer + 外置 governance。**

### 6.2 下一步（建议顺序）

1. **DeepTalk 先做 ontology manifest + role ontology + governance policy**：它已有 Holon/类型/测试，最适合验证两层模式。
2. **AutoCPQ 做 semantic contract + output validation**：它已有约束 IR/商务隔离，最容易证明“本体即校验”。
3. **TureVoice 做 ontology manifest + PublicationPolicy**：它已有 taxonomy/证据/发布治理，最容易证明“本体即治理”。
4. **EnterpriseAI 扩展 AgentSpec**：把 `ontology_refs/role/output_contract/evidence_policy` 变成平台级治理入口。
5. **共用一个薄 core**：`ObjectType/RelationType/ActionType/Policy/Evidence/Provenance`；不要共用一个大领域本体。

---

## 7. 参考来源

### 本地项目

- AutoCPQ：`/home/chuan/autocpq`；`docs/spec/model.md`、`docs/design/10-product-index.md`、`docs/design/14-quote-workflow.md`、`docs/adr/0006`、`0009`、`0010`。
- TureVoice：`/home/chuan/turevoice`；`taxonomy/*.yaml`、`docs/07-classification.md`、`docs/09-hierarchical-compilation.md`、`packages/domain/models.py`、`packages/domain/states.py`、`packages/governance/disputes.py`。
- DeepTalk / Socratic Delphi：`/home/chuan/idea/projects/socratic-delphi`；`README.md`、`docs/02-architecture.md`、`docs/06-event-kernel.md`、`packages/domain/models.py`、`docs/adr/0004`、`0005`、`0006`；RFC `/home/chuan/idea/ideas/1-incubating/rfc-socratic-delphi-interview.md`。
- EnterpriseAI：`/home/chuan/enterpriseai/agent-base`；`README.md`、`docs/2026-10-11-Holon实例化规范-v0.1.md`、`docs/2026-10-11-Agent平台基座建设计划-v0.6.md`、`docs/adr/ADR-0010-运行时与隔离.md`、`tests/b0-selection/RESULTS-B0.2b-Pi.md`、`RESULTS-B0.2c-Holon.md`。

### 外部来源

- Palantir Foundry Ontology overview：https://www.palantir.com/docs/foundry/ontology/overview
- Palantir AIP：https://www.palantir.com/docs/foundry/aip/overview/
- FAOS：*Ontology-Constrained Neural Reasoning in Enterprise Agentic Systems: A Neurosymbolic Architecture for Domain-Grounded AI Agents*，arXiv:2604.00555。https://arxiv.org/abs/2604.00555
- Holon：https://github.com/holon-run/holon ；WorkItem RFC：https://github.com/holon-run/holon/blob/main/docs/rfcs/work-item-runtime-model.md
- LangGraph persistence：https://docs.langchain.com/oss/python/langgraph/persistence ；checkpointers：https://docs.langchain.com/oss/python/langgraph/checkpointers
- JADE/FIPA ontology：https://jade.tilab.com/technical-description/ ；https://www.iro.umontreal.ca/~vaucher/ARCHIVES/Agents/Jade/Ontologies.htm
- Ontology Governance Framework (OGF)：https://oeg-upm.github.io/Ontology-governance-framework/
- OBDA / ontology-based data access：https://www.sciencedirect.com/science/article/pii/S0950705125012572
- Data mesh / federated governance：https://www.datamesh-governance.com/ ；https://www.beehivestrategy.com/blog/articles/data-mesh-federated-governance-enterprise
- Task ontology / Mizoguchi：https://www.researchgate.net/profile/Riichiro-Mizoguchi/publication/235425738_Task_Ontology_Design_for_Intelligent_EducationalTraining_Systems/links/5553fbe008ae980ca6086fb3/Task-Ontology-Design-for-Intelligent-Educational-Training-Systems.pdf
- Holonic MAS：https://link.springer.com/chapter/10.1007/978-3-642-17348-6_11 ；Holonic Enterprise：http://theimpactinstitute.org/Projects/FIPA/Holonic-Enterprise-Final.pdf
- Agentic Ontology of Work (AOW)：https://skandotai.github.io/agentic-ontology-of-work/
- Upper ontology BFO/DOLCE/YAMATO：https://www.palantir.com/docs/foundry/ontology/overview（Palantir 不直接用 BFO，但上层本体参考）；FAOS 论文引用 BFO/DOLCE；YAMATO：http://hozo.jp/onto_library/upperOnto.htm
- 数据契约/语义层：dbt Semantic Layer、Cube、AtScale 等（作为工程实践，不逐一列 URL）。

---

## 8. 一句话交接

> **Agent 内置薄的任务/角色/交互本体，企业外置治理本体；两层用契约/映射/保守扩展/例外/升级/版本连接；领域本体共享只读；实例上下文是运行数据。Ontology 不是 context，而是 runtime 的类型系统、动作系统、策略系统、证据系统。**
