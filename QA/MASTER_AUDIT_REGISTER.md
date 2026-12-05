# QA master audit register

## Branch and scope
- QA branch: `qa/haot-001`
- Main has not been merged or changed by this audit.
- Status: **not release-ready**; acceptance remains pending complete passing automated runs and browser/security evidence.

## QA-001 — Repository and installation audit
- QA branch was created from `main`. The file inventory and installation/demo/test execution state must be recorded only from the actual QA-001 execution report. This API-driven audit session cannot run a shell locally.
- Follow-up execution is tracked in the computational and browser reports below.

## QA-002 — Computational verification
- Report: [`MATHEMATICAL_VERIFICATION.md`](MATHEMATICAL_VERIFICATION.md).
- Commit `ca259b65ecf5ce29af7d5b657e750d06cefbbcb5` added regression assertions. Initial coding-agent execution was unavailable; the test was not claimed passed. It is now included in the repository's Node test glob and awaits Actions verification.

## QA-003 — Browser acceptance
- Report: [`BROWSER_ACCEPTANCE_REPORT.md`](BROWSER_ACCEPTANCE_REPORT.md).
- Commit `555e99dc433a391d492d3af6b09d2e1e2a5d03d2` added Playwright tests as a development-only dependency and a browser workflow.
- Failed run: [Browser acceptance run 47538080287](https://github.com/sophlaugh/HAOT-explorer/actions/runs/47538080287), commit `555e99dc433a391d492d3af6b09d2e1e2a5d03d2`, conclusion `failure`. Actual job log identifies configuration failure before test execution: `actions/setup-node` with `cache: npm` failed because the repository has no supported dependency lockfile (`package-lock.json`, `npm-shrinkwrap.json`, or `yarn.lock`). Browser test count: **0 executed**.
- Correction: removed setup-node npm caching because no lockfile is maintained; added `npm test` to browser CI; updated the existing cross-platform workflow to run the full `tests/*.test.cjs` glob, including mathematical regressions.
- The correction has been committed; new workflow run number/URL and actual test results should be filled after CI completes.

## QA-004 — Security and privacy
- Report: [`SECURITY_AUDIT.md`](SECURITY_AUDIT.md).
- Current findings are source inspection only. No runtime/fuzz/browser security test is reported passed. Remaining exposures include resource exhaustion under pathological JSON/regex inputs, malformed tree fuzzing, prototype-key tests, symlink/path collision behavior, and network-egress verification.

## Current execution ledger

| Check | Commit / workflow | Result |
|---|---|---|
| Existing Node tests at baseline | Run 47538080133, commit `555e99dc433a391d492d3af6b09d2e1e2a5d03d2` | Workflow reported success; it ran the prior CI workflow matrix command, which only named `tests/core.test.cjs`. This does not verify the later mathematical test file or browser suite. |
| Browser acceptance initial attempt | Run 47538080287, commit `555e99dc433a391d492d3af6b09d2e1e2a5d03d2` | Failed before tests; npm cache demanded absent lockfile. 0 browser tests executed. |
| Full Node regression tests | New workflow configuration commit | Pending Actions execution; not claimed passed. |
| Playwright desktop/mobile tests | New workflow configuration commit | Pending Actions execution; not claimed passed. |

Do not treat a workflow configuration change, an Actions trigger, or a successful unrelated job as evidence that the full acceptance criteria pass. Record final counts and log-linked remediation only after inspecting the resulting workflow jobs.
