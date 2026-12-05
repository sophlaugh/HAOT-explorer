# Security and privacy audit (HAOT-QA-004)

## Execution status

Prior browser run [47538443461](https://github.com/sophlaugh/HAOT-explorer/actions/runs/47538443461), commit `1936fef05f841ae0640951a1d0399cac00e9f713`, executed six browser tests successfully but failed the navigation assertion and could not launch the configured mobile browser. Its passing XSS rendering test is limited evidence only, not a full security certification. The newly added adversarial Node tests have not yet run at their correction commit.

## Adversarial regressions added

`tests/security.test.cjs` adds checks that prototype-like JSON properties do not pollute `Object.prototype`, prompt-injection instructions remain ordinary transcript data, cyclic/broken ChatGPT ancestry and invalid current nodes are rejected, oversized JSON is rejected by the engine's 20 MiB input cap, and CLI output creation does not overwrite existing output. Browser acceptance additionally tests hostile image/event-handler markup and prompt-like transcript content without executable rendering. These tests must pass in the next CI run before claims of remediation.

## Source-reviewed safeguards and remaining exposure

Transcript JSON is parsed as data; browser output uses text nodes/textContent rather than HTML interpolation in reviewed application code. The engine is shared JavaScript with no runtime package dependencies. The parser enforces a 20 MiB string limit; ChatGPT ancestry traversal tracks visited node IDs; CLI output uses exclusive creation (`wx`) and rejects direct input/output path equality.

Not yet verified: robust CPU/memory behavior at the size boundary, deeply nested JSON resource use, filesystem symlink edge cases and platform-specific path semantics, all browser egress routes, accessibility beyond automated keyboard/landmark checks, and broad fuzzing of malformed schemas/tree mappings. These must remain documented limitations even if current regression tests pass. No test not actually run is described as passed.
