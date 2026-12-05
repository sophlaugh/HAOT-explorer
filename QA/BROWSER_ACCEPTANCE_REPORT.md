# Browser acceptance report (HAOT-QA-003)

## Execution evidence

Latest inspected browser workflow run before current corrections: [47538443461](https://github.com/sophlaugh/HAOT-explorer/actions/runs/47538443461), commit `1936fef05f841ae0640951a1d0399cac00e9f713`. The actual log records **6 passed, 8 failed** across desktop and configured mobile project: desktop navigation failed by clicking the brand link `#main` while expecting `#analyzer`; all seven mobile launches failed because iPhone 13 device settings selected WebKit but the workflow installed Chromium only. These are defects in test configuration/selector, not claimed application defects.

## Corrections

- Navigation uses exact `a[href="#analyzer"]` scoped to the main-navigation landmark.
- Browser projects now explicitly cover desktop Chromium, mobile Chromium, and mobile WebKit. CI installs Chromium and WebKit.
- The acceptance file exercises navigation, sample loading, chart/proxy/evidence rendering, pasted and uploaded JSON, review/status and scope controls, downloads, invalid JSON, clearing, hostile transcript markup and prompt-like text, viewport overflow, keyboard skip link, and unexpected external requests.
- Browser console/page errors fail the test. The tests do not represent a complete WCAG conformance audit.

## Current execution state

The correction commit has just been pushed to `qa/haot-001`; the Actions workflow runs it triggers are pending inspection. Do not mark the corrected suite passed until run logs show final results for desktop Chromium, mobile Chromium, and mobile WebKit. Playwright remains development-only; no runtime package dependencies were added.
