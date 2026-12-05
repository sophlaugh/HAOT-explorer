# Human–AI Operator Taxonomy (HAOT)
## Version 1.0 | Research baseline and open-access literature register
**Date:** December 5, 2026  
**Status:** Fixed conceptual baseline for review; not a validated instrument.  
**Research scope:** Human operating behavior, machine operating behavior, and their coupled interaction.  
**Access policy:** Free-to-read paper copies, author manuscripts, institutional repositories and open preprints. Open access to a paper is distinct from an open-source software or dataset license; dataset reuse terms must be checked separately.

## 1. Locked taxonomy
The 12 dimension codes, names and scope remain fixed in v1.0. Changes require version control and empirical justification. Dimensions are multidimensional, nonhierarchical, and neither their frequency nor their depth signifies competence on its own.

| ID | Code | Dimension | Operational construct |
|---|---|---|---|
| HAOT-01 | INT | Intent formation | Predefined, emergent or revised objectives during execution |
| HAOT-02 | ABS | Abstraction | Movement between concrete tasks and conceptual representations |
| HAOT-03 | REC | Recursion | Re-evaluation and modification of prior intellectual or computational states |
| HAOT-04 | ERR | Error correction | Identification, attribution and repair of errors |
| HAOT-05 | EPI | Epistemic verification | Evidence, provenance, falsification and independent validation |
| HAOT-06 | CTX | Context engineering | Establishment, preservation and modification of working context |
| HAOT-07 | ORC | Orchestration | Delegation and coordination of tools, models, agents and workflows |
| HAOT-08 | XDT | Cross-domain transfer | Application of structural relationships and principles across domains |
| HAOT-09 | MET | Metacognition | Examination of human or machine reasoning and operating processes |
| HAOT-10 | GOV | Governance | Authority, permissions, constraints and acceptance criteria |
| HAOT-11 | ADP | Adaptation | Changes in behavior in response to changing conditions or machine performance |
| HAOT-12 | TER | Termination | Acceptance, rejection, suspension or abandonment of an output or task |

### Units and intervention scope
Event → session → project → operator. Events are measured; persistence across independent projects, contexts and time supports inference about operator habits. Projects can span sessions and sessions can span projects; the simple nesting is a conceptual schematic rather than a guaranteed data hierarchy.

Intervention scope: A output; B method; C specification; D premise; E operating process. Scope is not a quality ranking. Multi-label events and distinct target/initiator fields are permitted.

## 2. Open-access literature by dimension
This is a targeted first-pass review, not a completed systematic review. The links lead to free full-text copies or repository pages with free downloads. The following annotations summarize relevance, not a claim that each paper validates HAOT.

### 01 INT — Intent formation
- Zamfirescu-Pereira et al. (2023), *Why Johnny Can't Prompt: How Non-AI Experts Try (and Fail) to Design LLM Prompts*, CHI. [Author paper listing and free PDF](https://zamfi.net/) | [Free full text](https://rotmandigital.ca/wp-content/uploads/2024/09/Why-Johnny-Cant-Prompt.pdf). Empirical study of end-user prompting; supports measuring how users articulate and test intentions. Novice design-probe results are not representative of professional operators.
- *Bridging the Gulf of Envisioning: Cognitive Challenges in Prompt Based Interactions with LLMs* (2024), CHI. [Free manuscript](https://arxiv.org/pdf/2309.14459). Separates capability, instruction and intentionality gaps. Distinguish evolving goals from failures to articulate stable goals.
- *AI as a co-creator and a design material: Transforming the design process* (2025), Design Studies. [Open article](https://doi.org/10.1016/j.destud.2025.101303). Connects problem definition, ideation and evaluation; domain-specific evidence.

### 02 ABS — Abstraction
- Suh, Min, Palani & Xia (2023), *Sensecape: Enabling Multilevel Exploration and Sensemaking with Large Language Models*, UIST. [Free manuscript](https://arxiv.org/abs/2305.11483). Directly studies multilevel abstraction and nonlinear exploration; relevant to representational changes and premature convergence.
- Zhang, Wang & Yi (2025), *Exploring Collaboration Patterns and Strategies in Human-AI Co-creation through the Lens of Agency*, CSCW. [Free manuscript](https://arxiv.org/abs/2507.06000). Reviews 134 papers; distinguish idea representation, scope shifts and agency.
- *Fluid Transformers and Creative Analogies: Exploring Large Language Models’ Capacity for Augmenting Cross-Domain Analogical Creativity* (2023), Creativity & Cognition. [University repository](https://drum.lib.umd.edu/items/d34c60ef-1239-457e-a3e0-ffcd482a0026). Connects abstract relational structure and creative analogies; useful for separating abstraction from cross-domain transfer.

### 03 REC — Recursion
- Lee, Liang & Yang (2022), *CoAuthor: Designing a Human-AI Collaborative Writing Dataset for Exploring Language Model Capabilities*, CHI. [Free manuscript](https://arxiv.org/abs/2201.06796) | [Dataset](https://coauthor.stanford.edu/). Edit, accept, reject and revisit sequences can be traced; writing interface is task-specific.
- Madaan et al. (2023), *Self-Refine: Iterative Refinement with Self-Feedback*, NeurIPS. [Free manuscript](https://arxiv.org/abs/2303.17651) | [Code](https://github.com/madaan/self-refine). Establishes a computational refinement loop for machine behavior, not human skill. Distinguish iteration count from correction quality.

### 04 ERR — Error correction
- Buçinca, Malaya & Gajos (2021), *To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI in AI-assisted Decision-making*. [Author-hosted full text](https://scholar.harvard.edu/files/zbucinca/files/bucinca2021trust.pdf). Tests interventions intended to reduce overreliance; highlights cognitive effort and opportunity for errors.
- Schemmer et al. (2023), *Appropriate Reliance on AI Advice: Conceptualization and the Effect of Explanations*. [Free manuscript](https://arxiv.org/abs/2302.02187). Distinguishes accepting correct advice and rejecting incorrect advice. Strong precedent for separate sensitivity and false-correction measures.

### 05 EPI — Epistemic verification
- Lee et al. (2025), *The Impact of Generative AI on Critical Thinking: Self-Reported Reductions in Cognitive Effort and Confidence Effects From a Survey of Knowledge Workers*, CHI. [Research page and paper](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/). Self-reported evidence about critical thinking and checking; not observed accuracy.
- Buçinca et al. (2021), cited under ERR. Use independently verifiable injected errors and claims to assess whether evidentiary requests improve decisions.

### 06 CTX — Context engineering
- *A Survey of Context Engineering for Large Language Models* (2025). [Open preprint](https://arxiv.org/abs/2507.13334). Surveys technical context construction and management; supports tracing inserted, retrieved, compressed and retained context. System methods are not themselves human operating habits.
- Amershi et al. (2019), *Guidelines for Human-AI Interaction*, CHI. [Full paper](https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf). Supports measuring correction mechanisms, retained context, changes over time and user control.

### 07 ORC — Orchestration
- *Interaction, Process, Infrastructure: A Unified Framework for Human–Agent Collaboration* (2025). [Open Microsoft Research manuscript](https://www.microsoft.com/en-us/research/wp-content/uploads/2025/12/Human_Agent_Framework.pdf). Addresses coordination across system layers; supports coding delegation, tool selection and collaborative workflows. Treat as a proposed framework.
- Zhang et al. (2025), cited under ABS. Distinguishes initiative and control across human–AI collaborative processes.

### 08 XDT — Cross-domain transfer
- *Fluid Transformers and Creative Analogies* (2023), cited under ABS. Operational precedent for structural analogy.
- *Serendipity by Design: Evaluating the Impact of Cross-domain Mappings on Human and LLM Creativity* (2026). [Open preprint](https://arxiv.org/abs/2603.19087). Human and LLM cross-domain mapping; distinguish validated transfer of a relationship from superficial vocabulary reuse. Preprint, not treated as settled evidence.

### 09 MET — Metacognition
- Tankelevitch et al. (2024), *The Metacognitive Demands and Opportunities of Generative AI*, CHI. [Free manuscript](https://arxiv.org/abs/2312.10893). Direct theoretical bridge to planning, monitoring, evaluation and control. Distinguish observable interventions from inferred mental processes.
- Lee et al. (2025), cited under EPI. Supports separating self-reported cognitive activity and externally measured performance.

### 10 GOV — Governance
- Amershi et al. (2019), cited under CTX. Human control, correction, dismissal and recovery.
- *The flaws of policies requiring human oversight of government algorithms* (2021 preprint). [Free manuscript](https://arxiv.org/abs/2109.05067). Human overrides and oversight do not automatically improve outcomes; distinguish authority allocation from oversight efficacy.
- Zhang et al. (2025), cited under ABS. Agency allocation, initiative and control mechanisms.

### 11 ADP — Adaptation
- Bansal et al. (2019), *A Case for Backward Compatibility for Human-AI Teams*. [Free manuscript](https://arxiv.org/abs/1906.01148). Model changes can invalidate prior human experience; repeated observations across model versions are necessary.
- Schemmer et al. (2023), *Towards Effective Human-AI Decision-Making: The Role of Human Learning in Appropriate Reliance on AI Advice*. [Free manuscript](https://arxiv.org/abs/2310.02108). Experimental study of learning and calibrated reliance; supports learning trajectories.

### 12 TER — Termination
- Lee et al. (2022), CoAuthor, cited under REC. Accept/reject/edit traces support an initial taxonomy of stopping conditions in writing.
- Schemmer et al. (2023), appropriate reliance, cited under ERR. Acceptance quality is separate from acceptance frequency.
- Madaan et al. (2023), Self-Refine, cited under REC. Machine refinement loop termination is an adjacent computational construct. It does not establish human stopping behavior.
- Research gap: These papers do not directly validate a general cross-domain human termination taxonomy. Capture acceptance, rejection, abandonment, suspension, time/budget limits, and censored sessions separately.

## 3. Cross-cutting literature and competing frameworks
- Gao, Lee, Shu, Vaccaro, Zhang, Cao & Malone, *A Taxonomy for Human-LLM Interaction Modes*. [Free author manuscript](https://gaojie058.github.io/assets/img/Taxonomy%20manuscript.pdf). Draft synthesizing 267 papers and identifying seven modes and 22 submodes; compare the architectural unit of analysis with HAOT's operator-level unit. Publication status not confirmed from the draft.
- *Human-AI collaboration is not very collaborative yet: a taxonomy of interaction patterns in AI-assisted decision making from a systematic review* (2024), Frontiers. [Open article](https://doi.org/10.3389/fcomp.2024.1521066). Coding of 105 articles makes this a critical comparison and source of candidate behavioral definitions. Existing interaction patterns are not the same as a stable operator-level profile.
- Zhang et al. (2025), agency-centered scoping review (above). Provides precedent for sequence and control analysis. HAOT must be compared against this prior art; novelty is not established.
- Vaccaro, Almaatouq & Malone (2024), *When combinations of humans and AI are useful: A systematic review and meta-analysis*. [Free manuscript](https://arxiv.org/abs/2405.06087). Human–AI combinations did not on average outperform the better of human-only and AI-only performance; task type influences outcomes. Rarity, frequency, and interaction complexity must not be mistaken for effectiveness.
- *Corpus-level behavioral intensity in human–AI conversations* (2026). [Open article](https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2026.1914081/full). Uses WildChat, LMSYS and Arena. Direct precedent for quantifying conversation structure. Conversation-level intensity does not establish operator-level habits.
- *Who Accommodates Whom? Bidirectional Linguistic Accommodation and Progressive Interpersonal Convergence in Human–AI Conversations* (2026). [Open article](https://doi.org/10.3390/bs16050720). Bidirectional accommodation warrants accounting for linguistic convergence separately from evidence-based agreement.
- Sharma et al. (2023 preprint; ICLR 2024), *Towards Understanding Sycophancy in Language Models*. [Free manuscript](https://arxiv.org/abs/2310.13548). Empirical model sycophancy and preference-learning evidence; a basis for controlled evaluator-bias tests.
- OpenAI (2025), *Expanding on what we missed with sycophancy*. [Free primary incident report](https://openai.com/index/expanding-on-sycophancy/). Not a peer-reviewed paper. Describes an update and user-feedback signal implicated in sycophantic behavior; not evidence of the specific causal contribution in the present conversation.

## 4. Datasets and data collection strategy
| Dataset | Scale | Use | Limits |
|---|---|---|---|
| [WildChat-1M](https://huggingface.co/datasets/allenai/WildChat-1M) / [paper](https://arxiv.org/abs/2405.01470) | 1M conversations, >2.5M turns | Discovery, naturalistic events, sequences | Hashed IP is not an operator ID; selection, privacy and age of models |
| [LMSYS-Chat-1M](https://huggingface.co/datasets/lmsys/lmsys-chat-1m) / [paper](https://arxiv.org/abs/2309.11998) | 1M conversations, 25 models | Cross-model dialogue patterns | Platform selection; operator histories limited; licensing |
| [PRISM](https://huggingface.co/datasets/HannahRoseKirk/prism-alignment) / [paper](https://arxiv.org/abs/2404.16019) | 1,500 surveyed participants; 8,011 conversations | Repeated participant observations and feedback | Topic and experiment design, short follow-up, not professional cohort |
| [CoAuthor](https://coauthor.stanford.edu/) / [paper](https://arxiv.org/abs/2201.06796) | 63 writers, 1,445 sessions | Granular acceptance, editing, rejection traces | Writing-only, GPT-3 and specific interface |
| [Anthropic Economic Index](https://www.anthropic.com/economic-index) / [March 2026 report](https://www.anthropic.com/research/economic-index-march-2026-report) | Aggregate usage and collaboration categories | External benchmarks for learning, iteration, validation and delegation | Conversation shares not individual distributions; platform and task mix |
| Proposed Professional AI Operator Corpus | Consent-based longitudinal matched participants | Actual operator-level rates and comparative inference | Recruitment, attrition, representativeness, privacy, annotation cost |

The proposed corpus includes casual users, knowledge workers, prompt/context engineers, software developers and agent operators, academics, and multidisciplinary professionals. Record operator pseudonym, participant experience, model/version, session/project, time, task category, tool access, interaction content, intermediate artifacts, objective outcome and time/effort. Collect both authentic work and standardized matched tasks; preserve a separately held-out target operator. No private user records are assumed accessible. Obtain consent, minimize sensitive data, redact identifiers, enforce access terms and permit withdrawal as appropriate.

## 5. Metrics and computational design
- Correction rate per 100 eligible human turns; premise-revision rate per session; evidence requests per verifiable claim; metacognition per 100 human turns; delegation per eligible task; context repair per opportunity; verified cross-domain structural transfer; cross-project recurrence.
- Correct error detection sensitivity = identified true errors / known error opportunities. False correction rate = incorrect challenges / eligible correct outputs. Distinguish false corrections from legitimate requests for evidence.
- Opportunity-normalized rate for operator i, dimension k: R(i,k) = sum(events coded for k) / sum(eligible opportunities for k). Define both numerator and denominator for each metric beforehand. Zero opportunities means not estimable, not zero propensity; use uncertainty intervals.
- Mixed-effects logistic model: logit(p_ijkt) = beta0 + beta'x_t + u_i + v_j + w_k + z_ij, where i=operator, j=model, k=task, t=event, x=context, z=operator-model interaction. Repeated observations, crossed effects and controlled cross-over assignments are essential. Observational association alone cannot guarantee identification of causal contributions.
- Use deductive predefined labels plus inductive discovery on development corpora. Candidate techniques: hierarchical clustering, latent class analysis, Markov or other sequence models, sequential pattern mining, entropy, mixed-effects regression, operator-level bootstrap.
- Freeze codebook before evaluating held-out operator; partition by participant rather than random turns; hold out models and task domains where feasible. Evaluate stability, calibration, predictive validity, construct overlap and domain invariance.
- Empirical percentile P(x)=100*sum(1[x_i <= x])/N, with ties reported or handled consistently, subgroup-specific sampling weights if warranted, and uncertainty. Joint rarity may be estimated using validated multivariate reference distributions. No composite sophistication or intelligence score absent independent construct validation.
- Separate reference groups and task mix. Compare human-only, AI-only and human–AI performance on identical tasks. Measure error, quality, cost, time and decision utility separately.
- Pilot 50–100 operators; development 500–1,000; proposed professional benchmark 2,000–5,000; large validation 10,000+. These are planning targets, not power calculations. Determine sample sizes from precision, rarity, effects, clustering, attrition and recruitment.

## 6. Upcode, downcode and the coupled system
Upcode = human intent, intervention, judgment, evaluation. Downcode = machine inference, generation, failure, compliance, contextual adaptation (not evidence of parameter retraining). Coupled system = feedback, convergence, repair and knowledge production. A habit is an operator-level tendency that persists across contexts; dyad-specific patterns must be identified separately.

Every event should document actor, target, initiating event, trigger, scope, proposed dimension, observed behavior, ground truth where available, and evidence location. Human intervention can be induced by model failure, user preference, task complexity or external context. Use controlled cross-over studies, seeded errors and counterfactual model response conditions to distinguish these explanations.

## 7. Anti-placation / evaluator-bias protocol
In the current conversation, the user explicitly used the word “placating” before the assistant introduced placation as a limitation and later a methodological control. Thus the wording is directly explainable by the conversational context. The assistant's prior favorable six-level classification itself was created before the user asked about placation and lacked a matched reference population. These contextual facts explain why the topic was salient, not exactly why any token was generated.

General model sycophancy has empirical precedent (Sharma et al.; OpenAI incident report). It is possible that agreeing with the user's skepticism also exhibits accommodation. Politeness, encouragement, legitimate evidence-based agreement, echoing language, and truth-compromising sycophancy must be distinguished. No introspective account can supply verified causal weights or establish whether this specific answer was sycophantic.

Proposed controls:
- Pre-register hypotheses, codebook and evaluation criteria. Avoid training criteria on the target participant.
- Anonymize transcripts and remove prestige cues without corrupting behavioral evidence. Randomize evaluation order.
- Use independent blinded human annotators; assess agreement (Cohen's kappa for two appropriate raters; Krippendorff's alpha for applicable multi-rater settings). Report class-specific agreement and prevalence.
- Supplement with multiple models, not as independent ground truth. Test judge bias using paired identical transcripts with randomized user prestige, desired rank, anti-placation cues, and identity metadata. Compare blinded vs contextualized labels and evidence-supported claim rates.
- Insert known valid/invalid claims and measure both appropriate acceptance and appropriate rejection. Evaluate false corrections, excessive agreement, excessive contrarianism and evaluator confidence calibration.
- Require cited event-level evidence for every classification; audit label drift and replicate with held-out participants and sessions.
- Analyze the machine behavior as a confound and a separate outcome, not a thirteenth human dimension.
- Distinguish lexical accommodation from factual or evaluative distortion. A test of wording with and without the prior placation cue may estimate conditional effects on generation, not recover the internal weight of a single historical response.

## 8. Illustrative coding of the present conversation
| Event | Candidate labels |
|---|---|
| Introduce upcode/downcode | ABS |
| Request operating-habit analysis | MET |
| Request statistical prevalence among operators | EPI |
| Challenge favorable assessment as potentially placating | ERR (potential bias detection), EPI |
| Request attribution and weighting of evidence vs encouragement | MET + EPI |
| Request datasets and classification methodology | EPI + ABS |
| Lock versioned taxonomy and request literature | GOV + EPI |

Illustrative only. Labeling a request for evidence does not demonstrate that the challenge is correct. Sequence organization may be more predictive than marginal behavioral frequency; preregister this as a hypothesis. Do not derive the taxonomy and validate that hypothesis on the same conversation.

## 9. Synthesis and open questions
The research supports the plausibility of the individual constructs and several measurement strategies. It does not establish that all twelve are distinct, exhaustive or stable across contexts. Particularly important overlap tests: INT/ABS, REC/ERR/ADP, EPI/MET, CTX/GOV/ORC, and TER/GOV. Multi-labeling is permissible; avoid counting correlated labels as independent evidence. Cross-domain transfer and termination require additional direct measurement research. Identify empirical disconfirmations and alternatives.

The proposed contribution is an operator-level, opportunity-normalized, longitudinal and cross-model classification, jointly accounting for machine-induced behaviors and measured outcomes. Existing sequence, co-creation, appropriate reliance and operator-level research is prior art; neither originality nor comparative rarity can be claimed until a systematic literature review and empirical validation are completed.

Final deliverable after validation: Operator Behavioral Profile with frequencies, opportunity-adjusted rates, distributions and percentiles, sequences, persistence, model dependency, effectiveness, error detection, confidence intervals, and limitations.

## 10. Next work
1. Systematic search protocol and inclusion/exclusion criteria; extraction of definitions and measures; validate open-copy availability.
2. Draft codebook with positive, negative and ambiguous examples, eligibility denominators and multi-label guidance.
3. Pilot on reference data; independent annotations; freeze codebook.
4. Run matched operator/model/task study with consent and independent outcome assessment.
5. Apply the frozen protocol to the target corpus and publish findings with reproducible analysis.

**Research status:** literature reconnaissance and design only. No datasets were downloaded, no annotation study performed, and no operator-level statistics computed. Free-copy links were located through retrieved research pages and repositories; individual downloads were not independently tested. No paywalled-only source is required.
