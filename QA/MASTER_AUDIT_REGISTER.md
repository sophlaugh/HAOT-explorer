# QA master audit register

## Branch / release gate
- Branch: `qa/haot-001`; **not merged** to `main`.
- Release readiness: **blocked** until full reruns pass on all configured platforms and both browser engines, and security acceptance is reviewed.
- HAOT v1.0 taxonomy remains unchanged. Playwright is a development-only dependency; runtime package dependency count remains zero.

## QA-001 — Repository and installation
Execution is recorded only where an Actions log exists; no local shell execution is available through the repository tools in this session. See related reports and workflow ledger below.

## QA-002 — Computational verification
Report: [`MATHEMATICAL_VERIFICATION.md`](MATHEMATICAL_VERIFICATION.md). Added founding-sample arithmetic, dimension, actor separation, scope, null denominator and parity regression coverage. Earlier run at commit `1936fef05f841ae0640951a1d0399cac00e9f713` did **not** execute all explicit tests across platforms; Windows failed wildcard expansion. Complete cross-platform rerun is pending.

## QA-003 — Browser acceptance
Report: [`BROWSER_ACCEPTANCE_REPORT.md`](BROWSER_ACCEPTANCE_REPORT.md).
- Initial browser run [47538080287](https://github.com/sophlaugh/HAOT-explorer/actions/runs/47538080287), commit `555e99dc433a391d492d3af6b09d2e1e2a5d03d2`: failed setup before browser tests due npm cache requiring an absent lockfile (0 tests executed).
- Run [47538443461](https://github.com/sophlaugh/HAOT-explorer/actions/runs/47538443461), commit `1936fef05f841ae0640951a1d0399cac00e9f713`: actual Playwright outcome **6 passed, 8 failed** (14 total across projects). One real navigation selector defect: branding link targeted `#main` instead of nav's `#analyzer`. Seven mobile failures were browser launch errors: iPhone device config selected WebKit while only Chromium was installed.
- Corrections committed after that run: exact nav-scoped `a[href="#analyzer"]`; distinct mobile Chromium/WebKit projects; CI installs both engines; adversarial browser content stays inert.
- Rerun after corrections is pending; no passing claim yet.

## QA-004 — Security/privacy
Report: [`SECURITY_AUDIT.md`](SECURITY_AUDIT.md). Added automated cases for prototype-like input keys, prompt-injection strings as data, cyclic/broken import ancestry, parser size limit, and existing CLI destination preservation. These tests are not yet executed at the correction commit. No external network or code execution guarantee should be inferred until browser run succeeds.

## QA-007 — Workflow execution
- Run [47538443538](https://github.com/sophlaugh/HAOT-explorer/actions/runs/47538443538), commit `1936fef05f841ae0640951a1d0399cac00e9f713`, cross-platform workflow: Windows shell reported `Could not find ... tests\*.test.cjs`; Ubuntu test job log in the browser run recorded **19 tests, 19 passed** before browser tests. `fail-fast` had not been disabled.
- Run [47538443461](https://github.com/sophlaugh/HAOT-explorer/actions/runs/47538443461), same commit: browser tests recorded 6 passed / 8 failed as detailed above.
- Remediation in current QA commit: invoke three Node test files explicitly in both npm and CI; add matrix `fail-fast: false`; run Chromium desktop/mobile and WebKit mobile, and install both browser engines; correct navigation selector; increase adversarial security regression coverage.
- Current correction SHA and resulting Actions run URLs/results must be recorded after the push-triggered runs complete. No current-commit pass count is available yet.

| Acceptance area | Last observed actual result | Current status |
|---|---|---|
| Node matrix | Windows wildcard failure; other matrix results require reviewing each job | Fix committed; rerun pending |
| Node tests | 19/19 pass on Ubuntu in browser workflow before Playwright stage | Added security tests; rerun pending |
| Browser desktop | Navigation assertion failed; other reported tests passed | Selector fixed; rerun pending |
| Browser mobile Chromium | Was not actually Chromium; attempted missing WebKit executable | Separate Chromium project configured; rerun pending |
| Browser mobile WebKit | Missing installed executable | WebKit installation added; rerun pending |
| Security adversarial tests | Not run on current correction commit | Pending |
| Merge/release | Not satisfied | Do not merge; not release-ready |
