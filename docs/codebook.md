# HAOT 1.0: coding manual (candidate draft)

Fixed dimensions; evolving measurement rules. Label evidence, not the investigator's inferred intelligence, personality or rank. Use source message IDs and verbatim excerpts. A unit is a turn-level candidate, not a claim that the turn contains exactly one event. Multiple dimensions may apply; reviewed labels require reviewer ID and intervention scope (A output, B method, C specification, D premise, E operating process).

| Code | Include | Exclude / negative example | Opportunity denominator for future studies |
|---|---|---|---|
| INT | Explicit goal formulation or revision: "The objective is replication, not ranking." | Restates unrelated title | Goal formation/revision opportunities |
| ABS | A conceptual representation replaces a concrete one: "Represent these as dimensions." | Merely names a category | Representational decisions |
| REC | Deliberate revisitation: "Re-evaluate your last answer." | Unrelated next request | Prior-output revision opportunities |
| ERR | Detects or repairs a concrete error | Generic dislike with no issue | Known error opportunities; correct-output false challenges separately |
| EPI | Requests provenance, tests claim or checks evidence | "Looks good" without checking | Verifiable claims or decision opportunities |
| CTX | Provides/restores specific working constraints or prior facts | Unrelated exposition | Context-relevant handoffs or losses |
| ORC | Assigns work across tools or agents; coordinates workflow | Mentions an agent in an unrelated quote | Delegable subtasks |
| XDT | Transfers structural relationship from another domain | Superficial analogy or common vocabulary | Predefined transfer opportunities |
| MET | Examines own or model's operating method | Asks only for task output | Explicit process-evaluation opportunities |
| GOV | Sets authority, permission, boundary or acceptance rule | Incidental use of “must” | Decision/control points |
| ADP | Alters approach in response to observed conditions | Changes subject without demonstrated trigger | Changed model/task conditions |
| TER | Deliberately accepts, rejects, suspends or abandons | Session ends without stated disposition | Observed stopping decision opportunities |

## Procedure
1. Record actor and transcript provenance; redact identifiers, not behavior.
2. Code observed actions; distinguish an antecedent from the response and an intended action from a completed one.
3. Apply multi-labels independently and select intervention scope.
4. Mark ambiguous cases candidate and log reasons externally. Accepted means this investigator judged evidence sufficient; it does not mean objectively correct.
5. Record missing data and opportunities. No opportunity denominator means no opportunity-normalized rate.
6. Have blinded independent coders review the same source before adjudication. Preserve each review in separate annotated exports (v0.1 stores only one review per message/dimension).
7. Compute label-specific agreement, disagreements, prevalence, appropriate acceptance/rejection, and uncertainty. Do not use the development sample for final validation.

## Automated screening
The engine uses simple English regex markers in core.js. It records the first exact matched substring per actor turn/dimension. Quotation, negation, plural variants and contextual ambiguity can mislead it. Accepted or rejected input labels replace automatic candidates for that message/dimension. Reports separate user and assistant counts; user candidate frequency is per 100 observed user turns, not opportunity-adjusted. Empty evidence is not absence of a habit. Candidate scope is unknown until reviewed. Human annotations may be added in the JSON even when no marker was detected. A report contains excerpts and conversation identifiers; treat it as sensitive.

## Validation register
- Content validity: systematic literature review, domain experts, codebook and negative examples.
- Reliability: independent blind raters; Cohen's kappa or Krippendorff's alpha as applicable, class prevalence and confusion matrices.
- Construct validity: compare neighboring constructs; factorial/latent structure exploratory then confirmatory; test invariance across domains and models.
- Criterion validity: independent task outcomes, not evaluator praise.
- Counterfactual bias: swap prestige cues, desired rank, skeptical cues; use identical underlying transcripts.
- Generalization: participant-level holdout, longitudinal replication, task/model crossover.
- Population reference distributions: representative sampling, subgroup denominators, interval estimates, operator-level bootstrap. No percentile until independently validated.
