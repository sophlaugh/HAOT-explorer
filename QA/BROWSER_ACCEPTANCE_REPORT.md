# Browser acceptance report (HAOT-QA-003)

## Execution status

**Browser tests have not been executed in this session.** This environment provides repository read/write operations but no shell, Node.js process, live browser, or Playwright runner. No genuine end-to-end pass, desktop/mobile visual result, accessibility audit, or console-clean result is claimed. A GitHub Actions workflow has been added to run the suite on pushes and pull requests using Chromium in desktop and mobile emulation. Its results are pending a workflow run.

## Automation added

- Playwright is a `devDependency` only; no runtime package dependencies were added. The web application continues to load the shared local JavaScript engine without npm packages.
- `playwright.config.cjs` starts Python's standard-library HTTP server for `docs/`, and defines desktop Chromium and iPhone 13 viewport/device projects.
- `tests/browser/acceptance.spec.cjs` covers in-page navigation and landmarks, origin sample analysis, pasted and uploaded JSON, chart/evidence rendering, scope assignment, evidence acceptance, report and annotated-input downloads, invalid JSON feedback, clearing data, transcript markup inertness, viewport overflow, keyboard skip-link access, external requests, and browser console/page errors.
- `.github/workflows/browser-acceptance.yml` installs the development tool and Chromium in CI and uploads test artifacts on completion.

## Defects and limitations

No defect has been declared reproducible because the browser application could not be launched here. The test suite is a proposed automated acceptance gate and must itself be verified in Actions before its assertions are treated as reliable. Automated keyboard/landmark checks are not a complete WCAG conformance audit; screen-reader testing, color-contrast review, and manual desktop/mobile interaction remain follow-up work.

## How to execute

With Node.js 20+, Python 3, and npm available:

```sh
npm install
npx playwright install chromium
npm run test:browser
```

Inspect the `Browser acceptance` workflow run and artifacts. Record the exact workflow URL, commit, test counts, browser version, and any failures here after a real run. Do not mark checks as passed based only on workflow configuration.
