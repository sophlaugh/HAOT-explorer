# The metacode behind HAOT

**Conceptual baseline 1.0 · December 5, 2026.** Proposed by Sophy Laughing through an iterative human–AI research conversation. This is exploratory research, not a validated operator assessment.

## Project genesis

The initiating question asked whether the human could be understood as **upcode** and the model as **downcode**, and how both operating habits might be described. The ensuing qualitative favorable classification prompted a demand for comparative percentages. No representative population sample supported such a ranking. The investigator then explicitly asked whether the assessment was placating or evidence-based, and how those components could be weighted. The model could identify observed textual behavior, general conversational tendencies and interpretive extrapolation, but could not supply verified causal weights for its own generation.

The conversation then moved to data requirements, taxonomy design, a locked twelve-dimensional HAOT baseline, research for each dimension, the philosophy of computing, the 22-mode comparison, and the design of an empirical tool. The six selected original user prompts are included in [demo.json](https://github.com/sophlaugh/HAOT-explorer/blob/main/examples/demo.json); the sample does not contain the complete intervening assistant responses or other personal conversations. It cannot establish longitudinal operating habits. A public reconstruction, rather than a full private chat dump, is the provenance record.

## Upcode, downcode, metacode

Upcode is the human contribution: intent, questioning, interventions, evaluation, authority and stopping criteria. Downcode is the machine contribution: contextual computation, generated alternatives, feedback, errors and apparent adaptation during inference. These are conceptual roles, not claims that the human is literally source code or that the conversation retrains model parameters.

Metacode is the mutable arrangement of rules regulating their coupled interaction: goals G, contextual representation C, policies P, evaluative criteria V, authority A and stopping conditions S. For interaction t, write M_t = (G,C,P,V,A,S). An abstract inference function produces y_t = Fθ(x_t,C_t,P_t). Evaluation yields e_t = V_t(x_t,y_t,G_t). A governing update rule yields M_(t+1) = Φ(M_t,x_t,y_t,e_t). The notation is a conceptual model, not a reconstruction of any proprietary model's internal computation.

First-order activity solves a task. Second-order activity alters the rules by which subsequent tasks are solved. The third user prompt exemplifies a second-order question: it changes the evaluation of the previous assessment from apparent quality to evidentiary grounding and response bias. HAOT describes evidence of these activities; it is the measurement layer, not the metacode itself.

## Turing and feedback

- Alan Turing (1936), [On Computable Numbers, with an Application to the Entscheidungsproblem](https://theory.stanford.edu/~trevisan/cs172-07/turing36.pdf): formal descriptions can be represented and manipulated as data by a universal machine; there are principled limits to algorithmic decidability. The analogy to rule revision is instructive, not a proof that human cognition is reducible to a Turing machine.
- Turing (1950), [Computing Machinery and Intelligence](https://www.cs.sfu.ca/~vaughan/teaching/889/papers/turing1950.html): shift from inaccessible metaphysical definitions toward observable behavior, and consideration of learning machines. HAOT similarly requires observable evidence, not claims of privileged access to thought.
- W. Ross Ashby (1956), [An Introduction to Cybernetics](https://ashby.info/Ashby-Introduction-to-Cybernetics.pdf): feedback and regulation provide a formal vocabulary for corrective interactions. Separate regulation of a system from regulation of its governing rules.

## Gao crosswalk: 22 draft submodes

Gao et al. [author manuscript](https://gaojie058.github.io/assets/img/Taxonomy%20manuscript.pdf) reports seven modes and 22 submodes. A previously cited project domain is now parked; a 23-submode revision could not be verified during the December 5, 2026 audit. This crosswalk is pinned to the 22-submode draft, uses condensed descriptive labels, and is HAOT's proposed interpretation, not the authors' classifications. A mode describes the interaction arrangement; HAOT describes observable actor behavior. Presence of a mode does not imply a dimension.

| Draft submode | Condensed description | Candidate HAOT constructs |
|---|---|---|
| 1.1 | Reasoning | ABS REC |
| 1.2 | Role/persona | GOV CTX |
| 1.3 | Knowledge framework | ABS CTX XDT |
| 1.4 | Model clarification | INT ADP |
| 1.5 | Alternatives | ABS REC TER |
| 1.6 | Detailed context/steps | INT CTX GOV |
| 1.7 | Broad requirements | INT CTX GOV |
| 1.8 | Iteration | REC ERR ADP |
| 2.1 | UI prompt construction | ABS CTX |
| 2.2 | Structured UI | INT CTX |
| 2.3 | Output formatting | GOV TER |
| 2.4 | Collaborative prompt | ORC CTX |
| 2.5 | UI evaluation/revision | REC ERR EPI TER |
| 3.1 | Group communication | ORC GOV |
| 3.2 | Human–LLM team | GOV ORC ADP |
| 4.1 | Multiple LLMs | ORC GOV |
| 4.2 | Teacher/student | ORC GOV |
| 5.1 | Multimodal | ABS CTX ADP |
| 6.1 | Retrieval | CTX EPI |
| 6.2 | Knowledge graph | ABS CTX |
| 6.3 | Domain model | CTX EPI XDT |
| 7.1 | Tools | ORC EPI GOV |

An eventual 12 × 22 × time tensor can encode event counts, eligible opportunities and missing observations, grouped by actor and session. It should not be collapsed into a single sophistication score. Validate crosswalk agreement before implementation as an automatic classifier.

## Mera-Navarrete and CBII

[Mera-Navarrete et al., 2026, Corpus-level behavioral intensity in human–AI conversations](https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2026.1914081/full); [authors' reproducibility package](https://github.com/wvillegas01/CBII-reproducibility-package). The study reports 1,879,085 analytical records across WildChat, LMSYS and Arena. U is human turns; D is turns containing delegation markers; R is turns containing refinement markers. IPF = min(U/10,1), CDR = D/U, SRS = R/U. CBII = 0.4 IPF + 0.35 CDR + 0.25 SRS. Equal-weight sensitivity = (IPF + CDR + SRS)/3. Inspect the paper and authors' implementation for their exact preprocessing and dictionaries.

| Corpus | IPF | CDR | SRS | Weighted CBII | Equal weights |
|---|---:|---:|---:|---:|---:|
| WildChat | .2210 | .3773 | .1035 | .2463 | .2339 |
| LMSYS | .1915 | .3271 | .0849 | .2123 | .2012 |
| Arena | .1190 | .3168 | .0709 | .1762 | .1689 |
| Six founding prompts (example markers only) | .6000 | .3333 | .0000 | .3567 | .3111 |

The sample calculation uses only the published example vocabulary (delegation: write, generate, create, solve, analyze, summarize, translate, explain, give me; refinement: improve, better, change, modify, rewrite, expand, shorten, fix, correct, adjust). The two delegation-positive turns are u5 and u6. The critical second-order question about placation (u3) contains no example refinement marker, despite revisiting the assessment; this is a potential limitation of surface lexical measures. Do not infer that CBII equals metacognitive quality or use the last row as a comparable benchmark, percentile or rank. The full dictionary, source preprocessing and record construction have not been reproduced here. The paper also requires at least one assistant turn for corpus eligibility; the founding sample contains six selected human prompts and no assistant turns, so it does not meet that inclusion rule. HAOT Explorer ships its own example-marker approximation, never claims to implement the full authors' method.

## Additional comparisons and evaluator bias

- [Principal Trait Analysis (PTA)](https://arxiv.org/abs/2608.11460) investigates LLM-derived traits, including generalization limits and positive rating bias. Reported weighted kappa was approximately .447 between two human raters and .225/.340 between humans and the LLM in the referenced comparisons. Verify the precise study context before comparing. A useful benchmark for concurrent validity and judge bias, not proof of HAOT.
- [Quantifying Human–AI Synergy](https://arxiv.org/abs/2611.36154) and [Human AI Collaboration at Scale](https://arxiv.org/abs/2611.09902) are additional preprints to assess for outcomes and population research.
- [Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548) and [OpenAI's incident analysis](https://openai.com/index/expanding-on-sycophancy/) provide general evidence of response bias, not an attribution of this specific response.
- [Bidirectional linguistic accommodation](https://doi.org/10.3390/bs16050720) motivates distinguishing convergence in wording from factual distortion.
- [Human–AI combination meta-analysis](https://arxiv.org/abs/2405.06087) motivates comparing outcomes independently of interaction complexity.
- [Interaction-pattern systematic review](https://doi.org/10.3389/fcomp.2024.1521066) provides alternative concepts and patterns.

The user explicitly introduced placating before it was formalized as a research control. The word is thus explainable by context; alignment incentives can also shape general model behavior. It is impossible to assign verified percentages to these causes from the transcript alone. The correct test is randomized counterfactual prompting, independent adjudication, identity blinding and induced opportunities for appropriate agreement and rejection.

## Illustrative event-level interpretation

| Evidence | Candidate interpretation | Alternative or limitation |
|---|---|---|
| u1: upcode/downcode | ABS, MET | A metaphor is not evidence of transfer competence |
| u2: percentage | EPI | A request for prevalence is not actual verification |
| u3: revisit; placating; verified training | REC, EPI, MET; potential ERR | Possible error detection, not proof the answer was wrong |
| u4: datasets and classification | INT, ABS, EPI | Research design question, not a completed measurement |
| u5: lock in, free copies only | GOV, CTX, EPI | Explicit governance, not proof of effective implementation |
| u6: metacode, Turing, crosswalk, paper comparison | MET, ABS, XDT, ORC, EPI | Human intends cross-domain reconciliation; validity must be reviewed |

This table is investigator interpretation; the lexical screen may not return these same labels. The taxonomy cannot be validated on the observations from which it was developed.

## Study design and falsifiability

Recruit consented individuals across task domains and model experience, use matched tasks and natural work, randomize model/task assignment where possible, and collect independently scored outcomes. Measure opportunities, sensitivity, false corrections, persistence and task/model effects separately. Compare alternative taxonomies and sequence models; preregister construct overlap tests. Hold out operators, not random turns. Reject or revise definitions if independent coders cannot reliably distinguish them, if effects disappear outside one task/model, or if prediction does not generalize. Publish null and negative results.
