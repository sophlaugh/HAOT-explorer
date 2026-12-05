# HAOT computational verification (QA-002)

**Scope:** independent code-level review of the HAOT v1.0 analysis engine at the QA branch baseline (`b73448432fbe7208ecc2a4bfe98aca18182d7b11`), plus regression coverage added in `tests/mathematical.test.cjs`.

## Execution status

**No test or CLI was executed for this audit.** The available GitHub tools expose repository contents and commit operations, but not a shell, Node.js runtime, browser, or Actions execution facility. Therefore this document records source inspection and expected regression assertions only. It does not report any test as passed, and the added tests remain unexecuted pending a Node.js 20+ environment. Browser rendering and an actual browser run were also not performed.

## Findings from source inspection

- The engine declares the fixed, nonhierarchical v1.0 dimension set in `docs/core.js`: `INT, ABS, REC, ERR, EPI, CTX, ORC, XDT, MET, GOV, ADP, TER`. The engine and research baseline describe a lexical screening instrument, not validated semantic classification.
- Screening is English regular-expression matching, one first matched substring per actor-turn/dimension. Evidence is literal source text with a UTF-16 offset. This can produce false positives for negation, quotation, ambiguous language, and vocabulary without the construct; a missing marker is not evidence that behavior did not occur.
- Automated screening visits `user` and `assistant` messages separately. User turns feed the illustrative CBII example-marker proxy; assistant candidates are separately summarized and must not be interpreted as human behavior. The machine is not a thirteenth human dimension.
- The five intervention scopes are A output, B method, C specification, D premise, and E operating process. They are review metadata, not a hierarchy or quality score.
- Opportunity-adjusted rates are not estimated from transcript turns. The existing suite asserts that no marker yields a null opportunity-adjusted rate; without an explicit opportunity denominator, a rate must remain missing rather than zero.
- The CBII values are explicitly example-marker proxies, not validated CBII values. For the six founding user turns, the documented marker rules give `U=6`, `D=2`, `R=0`; `IPF=min(U/10,1)=0.6`, `CDR=D/U=1/3`, and `SRS=R/U=0`.
  - Weighted: `0.4*0.6 + 0.35*(2/6) + 0.25*0 = 0.356666666666…` (rounded to the requested `0.3566666667`).
  - Equal weight: `(0.6 + 2/6 + 0)/3 = 0.311111111111…` (rounded to `0.3111111111`).
- Node and browser consume the same `docs/core.js` source; that is source-level evidence of intended computational parity, not a result of a browser execution. The pre-existing test suite contains a VM/browser-source parity check and CLI demonstration check, but neither was run in this audit.

## Regression coverage added (not run)

`tests/mathematical.test.cjs` extends the existing suite with assertions for the exact dimension order, distinct user/assistant candidate classification, all five scopes, null/missing-denominator behavior, and the founding proxy arithmetic and exact U/D/R counts. It also checks the founding sample's shared-engine report against the CLI output when the test is run.

## Required follow-up execution

From the repository root with Node.js 20 or newer:

```sh
node --test tests/*.test.cjs
node haot.cjs demo
```

For actual browser parity, open `docs/index.html`, load the origin sample, and compare the reported founding-proxy values and candidate evidence against the CLI report. Record environment details, exit codes, test counts, and any failures here only after execution. Keep failures and unexecuted checks explicitly distinguished.

## Validation boundary

These checks establish implementation expectations and arithmetic consistency only. They do **not** establish content, construct, criterion, or predictive validity; coder reliability; accurate classification of human or machine behavior; or population reference distributions. HAOT Explorer remains experimental screening, and labels require human review against source evidence.
