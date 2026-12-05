# Investigator handbook and build register

## Start in under a minute
Browser: download [the repository ZIP](https://github.com/sophlaugh/HAOT-explorer/archive/refs/heads/main.zip), extract it, open docs/index.html in a current browser (do not open inside compressed archive). Select Load origin sample. No server, package installation, account, API key or internet required for analysis; research links need internet. Alternatively use GitHub Pages after the repository owner enables Pages from main /docs.

Terminal: use Node.js 20 or later, obtainable from [nodejs.org](https://nodejs.org/en/download). Extract the repository or clone using Git. From its root:
```sh
node haot.cjs --help
node haot.cjs demo
node haot.cjs analyze examples/demo.json --out report.json
node --test tests/*.test.cjs
```
On Windows PowerShell, use the same commands, or for tests use node --test tests/core.test.cjs. No npm install. Output paths must not already exist, protecting prior reports. Running the browser and CLI on the same JSON produces the same report.

## Import, review, export
1. Prefer a direct transcript export. For an LLM-prepared sample, use [the prompt](export-prompt.txt) and manually compare with source. Never ask the model to reconstruct unavailable history.
2. Accept native HAOT JSON or a ChatGPT conversations.json array with mapping/current_node. Only the active branch and textual parts are imported; inactive alternatives and unsupported content are not measured. Split files larger than 20 MiB.
3. Analyze. Validate IDs, roles, schema and annotation evidence. Review candidate labels with a pseudonymous ID and scope. Add missed labels using the JSON schema manually.
4. Export the report for metrics or annotated input for future review. The report includes exact excerpts; it is not a full transcript. The annotated input contains the source transcript. Browser results are local in memory, not automatically saved. Review exports retain reviewer ID. Preserve the original export separately for provenance.
5. To replicate, record input hash independently, engine version, taxonomy version, task domain, model/version, project and sampling method. No private input should be committed to a public repository.

## Privacy and security
No analytics, external libraries, network calls, tracking pixels, API credentials or remote transcript processing in the analyzer. Browser analysis treats input as inert data and renders evidence as text. GitHub Pages itself is a hosted service; network access for loading the site and following research links is distinct from local analysis. Browser extensions, shared computers, OS/browser history and downloaded files have their own privacy risks. Downloaded reports can expose exact quotes and identifiers. Do not submit sensitive transcripts in public issues. Use consent, pseudonyms, minimization, independent approval and a controlled-access study environment for institutional datasets.

## Full development register

| Workstream | Foundation in this repository | Required follow-on |
|---|---|---|
| Brand and landing page | HAOT Explorer responsive static interface, navigation, methods and accessible text | Accessibility audit and user testing; custom domain optional |
| Project history | Public reconstruction; six original prompts; thematic timeline | Consented complete project-specific transcripts where appropriate, versioned archive |
| Literature | Full baseline by 12 dimensions, datasets, open-copy links | Systematic search, screening log, link checks, bibliographic verification |
| Philosophy/metacode | Turing, Ashby, equations, actor distinctions | Peer review and formal operational definitions |
| Codebook | 12 fixed constructs, 5 scopes, examples, exclusions, opportunities | Independent pilot, ambiguity rules, reliability, frozen codebook |
| Gao comparison | Version-specific 22-row draft crosswalk | Verify 23-mode update, empirical crosswalk agreement |
| CBII | Paper results, example-marker proxy, weighted/equal sensitivity | Reproduce full dictionary with permission and preprocessing, compare exact results |
| Input and provenance | Schema, direct JSON, ChatGPT active branch, export prompt | More vendors, time/project/task fields, checksums, branch/multimodal support |
| Analyzer | Shared browser/CLI deterministic screen and exact evidence | Semantic and sequence analysis, model/actor-specific validation, uncertainty |
| Review | Candidate/accept/reject, scope, reviewer, exports | Independent concurrent annotations, adjudication, opportunity labels |
| Statistics | Descriptive candidate/review counts and proxy | Opportunity rates, mixed-effects models, confidence intervals, distributions, longitudinal effects |
| Benchmarks | Dataset register and recruitment strategy | Consent protocol, licensed downloads, matched tasks, reference cohort |
| Anti-placation | Counterfactual protocol, no rankings | Blinded randomized evaluator study, calibration and negative controls |
| Outcomes | Research design distinguishes frequency from efficacy | Ground-truth tasks, human-only/AI-only/dyad outcomes, time and cost |
| Reproducibility | Zero runtime packages, shared core, test suite, sample | CI monitoring on Windows/macOS/Linux; versioned releases, archival DOI |
| Distribution | Static docs and CLI | Enable GitHub Pages, verify public URL, release ZIP and changelog |
| Governance | Contribution/security guidelines, study limitations | Maintainer review, privacy/ethics board as applicable, dataset license registry |
| Reporting | Local report JSON with per-conversation evidence | CSV, visual sequences, reproducible notebooks, cohort comparisons after validation |
| Investigator UX | Sample, controls, evidence ledger, error messages | Usability sessions, pagination and large-file/performance testing, multilingual accessibility |

## Versioning
Taxonomy 1.0 is the locked conceptual baseline; software 0.1.0 is an experimental screen. Change the software version for algorithm changes and document them. Do not compare reports generated by different engines without checking changes. Do not silently update the 22-submode crosswalk to a different draft.

## Troubleshooting
- Blank page: extract all files together and open docs/index.html, not a lone copied HTML file. Enable JavaScript.
- Invalid JSON: export plain JSON without markdown fences; validate message IDs and exact evidence.
- No candidate labels: lexical absence is not behavioral absence. Review the codebook and annotate manually.
- No human turns: frequencies and CBII proxy are undefined (null), not zero.
- Existing report: choose another filename. No automatic overwrite.
- Large export: split at conversation boundaries. Never split a branched conversation by arbitrary character count.
