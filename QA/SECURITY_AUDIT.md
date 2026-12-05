# Security and privacy audit (HAOT-QA-004)

## Status and scope

This is source-level review of the JSON import, shared analysis engine, browser rendering and CLI output paths. **No runtime, browser, fuzz, or adversarial test was executed in this environment.** The Playwright acceptance workflow includes an inert-markup and no-external-request check, but has not been run; it is not represented as a passing security test.

## Source review observations

- JSON is parsed as data via `JSON.parse`; the application does not evaluate transcript strings or dynamically execute uploaded data. Browser-rendered text observed in `docs/app.js` uses `textContent` and created DOM nodes rather than assigning transcript text to `innerHTML`. This substantially mitigates ordinary markup/script injection at those rendering sites, but requires execution testing to confirm all paths.
- The analysis engine uses built-in JavaScript and regular expressions. No runtime package dependencies are declared. Network access is not needed for analysis; actual browser network behavior remains unverified.
- ChatGPT tree import follows parent links from the selected `current_node` and has a seen-node cycle check and a broken-branch check. This appears to reject cycles and missing ancestry links, but malformed-shape fuzz testing was not run.
- CLI writes output with exclusive `wx` creation and rejects an output path resolving exactly to the input path. Exclusive creation normally refuses existing destinations; symlink and platform-specific edge cases were not executed here.
- Input caps are present at 20 MiB in CLI/core and browser file paths. This limits file size but does not prove bounded CPU/memory under worst-case parse and regex inputs.
- Parsed JSON objects are not recursively merged into application configuration in the reviewed paths; prototype-pollution resistance has not been dynamically verified. Prototype-like keys and hostile strings should remain covered by future regression cases.

## Exposure and required follow-up

1. Run browser and Node regression suites, including the new HTML injection and network interception tests, in a real environment.
2. Add adversarial tests for `__proto__`, `constructor`, deeply nested JSON, oversized strings, malformed/cyclic conversation graphs, and output path collisions/symlinks.
3. Review any future rendering or object-merge changes for unsafe HTML sinks and prototype-sensitive operations. Keep report downloads explicitly user-initiated and transcripts local by default.
4. Check external resources in the HTML and deployment configuration once browser network instrumentation is available; source inspection alone cannot certify offline/local-only behavior.

## Conclusion

No verified exploitable vulnerability is reported from source review alone. The code paths inspected show data parsing and text rendering patterns intended to avoid execution, plus explicit size/branch guards. Runtime safety, network isolation, resource-exhaustion bounds, and file overwrite behavior remain **unverified**, not passed.
