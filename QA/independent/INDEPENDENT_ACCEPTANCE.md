# HAOT-FAT-001 — Independent acceptance review
**Date:** 2026-12-05  
**Reviewer:** Alden (AI assistant), independent verification role; not a human annotator or independent scientific replication.  
**Audited commit:** 34292d54a5ea97dbcd6837a326c8836db642cdfb (qa/haot-001).  
**Original baseline:** b73448432fbe7208ecc2a4bfe98aca18182d7b11 (main).  
**Decision:** Hold final acceptance pending final candidate retest and closure of engineering gates. No change to main or Copilot's branch.

## Execution evidence
All 41 tracked blobs were reconstructed locally and their Git blob hashes verified against the audited commit before documentation edits. Node v24.22.3, Linux. The existing 24-test suite was run with TMPDIR set to a writable workspace, because the execution environment has no /tmp. Result: 23 passed, 1 failed (the expected error regex in the oversized-input test mismatches the correct parser error). The 14 independent synthetic-fixture tests all passed (exit 0). These were executed separately, not added to Copilot's CI. Reproduce from repo root: node --test QA/independent/fixtures.test.cjs. The symlink test requires OS support for symlink creation; local Linux passed. Logs in this directory have the transient local workspace prefix replaced with a relative placeholder to preserve portability.

The independent tests exercised aggregation across sessions, independent overlap of delegation/refinement counts, persistence saturation, user/assistant separation, UTF-16 offset provenance, accepted-status override and denominator invariance, missing denominators, rejected invented evidence, absence of operator rank, deterministic CLI output, character/byte distinctions, semantic counterexamples, non-human annotation accounting, exclusive output and symlink protections, and literal manual markup evidence. The last case verifies the engine only, not browser DOM safety.

## Mathematical and methodological findings
- Founding sample: U=6, D=2, R=0; IPF=0.6, CDR=1/3, SRS=0; weighted=107/300=0.3566666666666667; equal=14/45=0.3111111111111111. Repeated CLI outputs identical. No assistant turns in this selected sample. The original CBII study excludes records without assistant turns; the founding excerpt is not eligible for direct comparison. This additional caveat was added to methodology. The paper's Table 2 and 1,879,085 analytical record count were checked against its open publisher article (https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2026.1914081/full).
- Multi-session rates use total observed user turns, correctly not an average of per-session percentages. Reviewed labels replace candidate labels; C/A/R are review states, not measures of underlying competence. Opportunity rates remain null.
- Lexical counterexample: “I do not request evidence” triggers EPI, whereas “Show me the original published study” does not. The engine is a transparent marker screen and not validated behavioral classification. Do not modify the taxonomy or claim sensitivity/specificity from these two cases.
- All 12 canonical codes, five scopes and definitions remain intact. The crosswalk is a conceptual proposed mapping. Indexed draft sections substantiate seven modes and 22 submodes, and the project mapping reflects the source numbering in its main text. The source contains an apparent 1.5 label inconsistency in a figure; use the numbered definition (1.4 clarification, 1.5 alternatives). Full independent coding agreement across all pairings remains unmeasured.
- Principal Trait Analysis, not Prompt Trait Analysis, is the correct expansion. Indexed paper Table 2 verifies weighted kappa .447 human-human and .225/.340 human-LLM. These numbers are context-specific, not HAOT's reliability.
- Turing 1936/1950 and Ashby primary texts retrieved. The metacode update equations are HAOT's abstract conceptual model, not a reconstruction of model weights or evidence of human computability.
- The origin narrative and six user prompts remain preserved. They cannot act as both discovery and independent validation samples. No private unrelated data published.
- The anti-placation controls (identity blinding, independent raters, counterfactual framing, evidence-grounded adjudication) are proposed experiments, not completed research.

## Research link/metadata work
46 unique URLs checked across research baseline and methodology, 38 relevant destinations retrieved, 1 parked domain, 7 direct retrieval failures. Alternative routes/indexed evidence identified for all 7; full document/download and license checks not all independently performed. See RESEARCH_LINK_REGISTER.md. Corrected reference titles and links for the Gulf of Envisioning and cognitive-forcing studies; corrected cross-domain mapping article title; corrected PTA name; removed parked domain as a live source for 23-submode claim; preserved 22-submode baseline and added CBII eligibility caveat. Regenerated the corresponding HTML. These are bibliographic and evidence-boundary corrections, not taxonomy changes.

## Security/UX defect and follow-up register
| ID | Priority | Evidence | Required disposition |
|---|---|---|---|
| IND-01 | High release gate | GitHub repository metadata has_pages=false; intended Pages URL not retrieved | Enable and independently verify branded hosted site; authenticated owner setting required. |
| IND-02 | Medium | Oversize pasted text uses UTF-16 length; CLI/file caps use bytes. A 10+ million é input passes core parse but exceeds byte limit. | Define and document explicit unit limits; separate boundary tests. |
| IND-03 | Medium | Browser file upload handler catches failed reads/oversize and only updates status; previous report may remain visible. Invalid JSON hides results but leaves prior hidden DOM until clear/new render. Source-level finding, not browser reproduction. | Clear or explicitly label stale output and clear old sensitive DOM when analysis fails. Add browser regression. |
| IND-04 | Medium | Original browser XSS case tests a lexical marker, so malicious markup may never reach the rendering sink. Independent engine test proves full manual annotation evidence persists as data, not DOM safety. | Pass malicious manual annotation/message IDs/reviewer through actual browser DOM and verify no execution or egress; check full-flow network interception. |
| IND-05 | Medium | Ledger caps display at 500; no pagination, search by message, or full in-browser review beyond that limit. Handbook states manual missing-label entry. | Add pagination/filter including conversation/message or clearly document how to review remaining rows via annotated JSON. |
| IND-06 | Medium | normalize uses linear find for every annotation; repeated evidence filtering plus very large message sets may burden UI. No stress thresholds, cancellation, or measured bounds. | Instrument representative and adversarial bounded inputs; avoid promising all files below cap will complete promptly. |
| IND-07 | Low | package devDependency ranges; npm install --no-package-lock. | Pin dev dependency/lockfile and npm ci for repeatable CI, while retaining zero runtime dependencies. |
| IND-08 | Low | Some cited papers have alternate access only; draft 23-mode claim had parked link. | Bibliographic corrections on independent branch; remaining direct link and paper version checks prior to release. |

The source shows no direct fetch/XHR or executable transcript sink in app.js; local CLI exclusive creation protected same input, existing output and symlink target in independent test. This is bounded evidence, not certification of full application security. Local browser engines unavailable: Playwright package is present, but its Chromium, Firefox and WebKit executables are absent; Chromium wrapper also lacks its binary. Existing GitHub desktop workflow evidence was reviewed; live browser independent execution, accessibility across devices and full offline/network checks remain outstanding.

## Gates and handoff
| FAT | Disposition |
|---|---|
| 01 repository integrity | Frozen snapshot verified against all 41 blobs; main unchanged |
| 05 math | 14 independent fixture checks passed, baseline 23/24 |
| 06 taxonomy | 12 codes and scope invariants verified; no theoretical change |
| 09 UX | Source and prior desktop logs reviewed; live browser retest needed |
| 12 security | Partial, local adversarial engine/CLI tests passed; browser/stress outstanding |
| 13 privacy | Source inspection only plus prior partial browser evidence; complete runtime egress verification outstanding |
| 15 research | Primary-source targeted verification and all-link inventory completed; unresolved direct access/metadata cases flagged |
| 16 history/method | reviewed; CBII eligibility caveat added |
| 17 documentation | targeted corrections and reconstructed first-run CLI; graphical first-run outstanding |
| 18 deployment | blocked; has_pages=false |
| 19 CI | latest frozen candidate failed; Copilot owns remediation |
| 20 final acceptance | pending final candidate freeze and full verification |
| 21 release | author approval required |

No approval to merge or release has been granted by this report. The independent tests and documentation corrections are isolated from Copilot's branch for subsequent integration and exact-candidate rerun.

### GH-001 corrective specification

IND-02: the engine now applies the same 20 MiB (20 × 1024² UTF-8 bytes) cap to pasted text as to uploaded files and CLI input. Inputs of exactly 20 MiB are accepted if valid JSON; larger inputs are rejected before parsing. The original finding above is retained as historical evidence. Acceptance requires the security, independent fixture and browser regression suites to pass.
