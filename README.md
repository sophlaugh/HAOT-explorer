# ◈ HAOT Explorer
**Human–AI Operator Taxonomy | Research baseline v1.0 | Experimental Explorer v0.1.0**

A reproducible tool for examining one's AI interaction history, visualizing observed operating behaviors and contributing to the empirical evaluation of HAOT. The project investigates upcode, downcode and the metacode governing their coupled interaction.

**Research stage:** conceptual framework and local-first candidate screening. No validated psychometric results, operator percentiles, claims of rarity, or competence ratings.

## Start here
- **Browser:** [Download ZIP](https://github.com/sophlaugh/HAOT-explorer/archive/refs/heads/main.zip), extract, open `docs/index.html`, choose **Load origin sample**. No installation, account, server or API key. Static hosting source: `docs/` (GitHub Pages main /docs).
- **Terminal:** install [Node.js 20+](https://nodejs.org/en/download) if not installed. Run from the extracted repository root:
  ```sh
  node haot.cjs demo
  node haot.cjs analyze examples/demo.json --out report.json
  node --test tests/core.test.cjs
  ```
- Both routes use exactly the same deterministic engine. No npm install, Python environment, packages or API usage. Browser data stays local; report JSON contains sensitive excerpts.
- [Investigator handbook](docs/handbook.md) · [Transcript export prompt](docs/export-prompt.txt) · [JSON schema](docs/schema.json) · [Origin example](examples/demo.json)

## Research library
| Document | Coverage |
|---|---|
| [HAOT 1.0 research baseline](docs/research-baseline.md) | All twelve dimensions, free-to-read papers, data, metrics and anti-placation |
| [Origins, metacode and comparative frameworks](docs/methodology.md) | Founding dialogue, Turing, Ashby, 22 draft submodes, CBII, PTA, origin coding |
| [Draft codebook](docs/codebook.md) | Positive/negative examples, opportunity denominators, review and validation |
| [Handbook and comprehensive build register](docs/handbook.md) | Installation, import, privacy, planned work and milestones |

## How the explorer works
Import transcripts; verify exact evidence; inspect candidate counts by human versus assistant; review scope and labels; download report/annotated source. The lexical screen is designed to expose evidence for investigation, not to infer stable traits. The CBII proxy uses published example markers only, not the full study dictionaries. It cannot be compared directly with published population estimates.

Taxonomy: INT intent formation · ABS abstraction · REC recursion · ERR error correction · EPI epistemic verification · CTX context engineering · ORC orchestration · XDT cross-domain transfer · MET metacognition · GOV governance · ADP adaptation · TER termination.

## Repository map
```
docs/            Static site, shared engine, schema, research and guide
haot.cjs         Node terminal interface
examples/        Founding-prompt example
prompts/         LLM preparation prompt
tests/           Deterministic tests
.github/         CI and contribution templates
```
See [CONTRIBUTING](CONTRIBUTING.md), [SECURITY](SECURITY.md), [CHANGELOG](CHANGELOG.md), [CITATION](CITATION.cff), and [license](LICENSE). Literature remains under its authors' terms; no third-party datasets or full papers are bundled. Do not publish your confidential transcript or report in an issue.
