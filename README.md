# reachability-demo

A small Parcel browser app used to test the scanner's reachability stage (Jelly).
It is built so that every `reachability_detail` field gets a value.

| File | Why it is here | Field it fills |
|---|---|---|
| `package.json` | lodash 4.17.20 (CVE-2021-23337) and minimist 1.2.5 (CVE-2021-44906); Parcel in `scripts` | `frameworks: ["parcel"]` |
| `src/js/index.js` | entry file (loaded by `src/index.html`) | `entrypoint` |
| `src/js/greeting.js` | calls `_.template()`, the vulnerable function of CVE-2021-23337 | `vulnerable_symbol`, `call_site`, `call_path`, `level: FUNCTION` |
| `src/js/plugins.js` | dynamic `import()` Jelly cannot follow | `coverage_gaps` |
| minimist | installed but never imported | `evidence: "not-reached"` |
| `vex/openvex.json` | OpenVEX statement for CVE-2021-23337 | `vex_status`, `vex_justification`, `vex_statement_id` |

## Expected result

CVE-2021-23337 (lodash):
- status `REACHABLE`, level `FUNCTION`, confidence `MEDIUM`, runtime_context `BROWSER`
- call_path `src/js/index.js` → `renderGreeting (src/js/greeting.js:4)` → `lodash.template`
- call_site `src/js/greeting.js:5:20`
- coverage_gaps `dynamic import Jelly cannot follow in src/js/plugins.js:4`
- `analysis_complete` is `false` because of that coverage gap
- `evidence` is `null`: the scanner never sets it on a REACHABLE Jelly result

CVE-2021-44906 (minimist):
- status `POTENTIALLY_REACHABLE`, level `PACKAGE`, evidence `not-reached`

## VEX

The scanner does not read VEX from the repository. Set the environment variable
`VEX_FILE` to the path of `vex/openvex.json` (as the scanner container sees it) before
the scan, otherwise the `vex_*` fields stay `null`.
