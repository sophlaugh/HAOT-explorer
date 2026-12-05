# HAOT computational verification (QA-002)

## Verification scope and boundary

The engine retains the twelve fixed, nonhierarchical HAOT v1.0 dimensions `INT, ABS, REC, ERR, EPI, CTX, ORC, XDT, MET, GOV, ADP, TER`. It is an English lexical screening engine, not validated semantic classification. Human and assistant events are separately attributed; the five intervention scopes remain A output, B method, C specification, D premise, E operating process. No opportunity-adjusted rate is inferred when its denominator is unavailable.

For the founding sample, the regression contract is `U=6`, `D=2`, `R=0`; `IPF=0.6`, `CDR=2/6`, `SRS=0`; weighted proxy `0.3566666667`, equal-weight proxy `0.3111111111`. These are illustrative marker proxies, not validated CBII values.

## Execution status

At commit `1936fef05f841ae0640951a1d0399cac00e9f713`, the browser workflow's Ubuntu Node suite reported 19/19 passing; the cross-platform run also exposed Windows wildcard expansion failure. Current fixes specify each Node test file explicitly in npm and CI. The complete current-commit Node matrix and browser-to-terminal regression have **not yet completed** and are not claimed passed.

The shared source architecture supports browser/CLI parity. Parity is only accepted after the explicit regression test executes successfully in CI. This audit is implementation verification, not psychometric or scientific validation.
