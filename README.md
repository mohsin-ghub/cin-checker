# CIN & LLPIN Checker

**[Production demo on main](https://cin-checker-ruby.vercel.app/)**

[![CI on main](https://github.com/mohsin-ghub/cin-checker/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/mohsin-ghub/cin-checker/actions/workflows/ci.yml)

Check a mixed list of Indian company and partnership identifiers in the browser. Chartered accountants, lawyers and business owners can spot copying errors and read the details encoded in a Corporate Identity Number (CIN) or a domestic Limited Liability Partnership Identification Number (LLPIN).

**A format match does not prove registration.** The checker cannot confirm issuance, current listing or operating status with the Ministry of Corporate Affairs (MCA).

## Profiles and guide on this branch

The production link and original screenshots below describe the main branch. Run this branch locally to review the enhancements.

- Check one CIN or LLPIN to open its decoded profile automatically. With multiple entries, use **View details** on any valid or review row. **Hide details** closes that row. Invalid entries keep their error messages. The page size stays at 25.
- **Copy CIN** and **Copy LLPIN** write the uppercase identifier, including leading zeros, to the system clipboard. Use HTTPS or localhost. If permission is unavailable, select the identifier and copy manually. The clipboard and any history it maintains are controlled by your device.
- **Understanding CIN & LLPIN** works before and after checking. Select a tab or use Left, Right, Home and End while a tab has focus.
- Profiles show the encoded fields and local interpretations only. The app makes zero record requests. It has no registry snapshot or record date. Names, addresses, registration status, actual ownership, exact incorporation dates and industry descriptions require separate evidence. An LLPIN supplies only the series and number. See [source assessment](REFERENCES.md#record-availability) for the limitations.

## Try a batch

Paste one identifier per line and select **Check identifiers** or press **Ctrl/⌘ + Enter**. With the field empty, **Try sample** loads examples. Editing the input clears outdated results.

| Input | Result | Interpretation |
| --- | --- | --- |
| `L17110MH1973PLC019786` | Valid format | Company · Listed · Maharashtra · 1973 · Public limited company |
| `AAA-1234` | Valid format | LLP · State and year are absent. Listing and company type do not apply. |
| `AAA1234` | Invalid format | Add a hyphen after the first three letters on line 3. Example: AAA-1234. |
| `U12345ZZ2020PTC123456` | Format valid — needs review | The state code ZZ on line 4 is not recognized. Please check it. |

### Duplicates and corrections

**Total checked = Valid + Invalid + Needs review + Duplicates.** The first occurrence counts toward its format category. Each later match counts only as a duplicate. All rows keep their format badge, details and any corrections. A duplicate points to the first physical line, even across pages. Blank lines still count for line numbering.

For example, enter `AAA-1234`, ` aaa-1234 ` and `AAA1234` on separate lines. The summary shows three checked, one valid, one invalid and one duplicate. The second entry matches line 1. The third needs a hyphen. Internal spaces and punctuation remain significant. Each check starts fresh.

Corrections name the input line and describe what to change. For example, `AAA-1234,` on line 6 gives “Remove the comma (,) at the end of the identifier on line 6.” The checker never replaces lookalike letters and digits automatically. The form explains the MCA verification limit once, without repeating a registration label on each profile.

![Desktop results for a synthetic batch with valid, invalid and uncertain entries](docs/images/mixed-desktop.png)

<details>
<summary>See the same batch on mobile</summary>

![Mobile layout with the details stacked under each identifier](docs/images/mixed-mobile.png)

</details>

## Run locally

Use Node.js 24.x with npm 11 and Git. From a parent directory, run

```sh
git clone https://github.com/mohsin-ghub/cin-checker.git
cd cin-checker
npm ci
npm run dev
```

Open the address Vite prints. Stop the server with Ctrl+C. To preview a production build, run

```sh
npm run build
npx vite preview
```

The build produces static files in `dist/` for hosting at the site root. No environment variables, API keys or route rewrites are required. Stop the preview before running browser tests.

## Validation rules

The checker skips blank lines, trims surrounding whitespace and uppercases ASCII letters. It preserves input order, duplicates, physical line numbers and leading zeros. Internal spaces, Unicode lookalikes and incorrect separators are never silently repaired.

| CIN positions | Field | Expected value |
| --- | --- | --- |
| 1 | Listing | `L` listed or `U` unlisted |
| 2–6 | Industry | Five digits |
| 7–8 | Jurisdiction | Two letters |
| 9–12 | Incorporation year | Four digits, from 0001 through the current year in India |
| 13–15 | Company classification | Three letters |
| 16–21 | Registration number | Six digits |

A domestic LLPIN has three letters, a standard hyphen and four digits. Both formats use ASCII letters and digits. The LLPIN series and serial do not supply company details.

- **Valid format** means all local checks passed.
- **Invalid format** means a structural or year check failed. Independent errors appear together when fields still align. A definite error takes priority over any warning.
- **Format valid — needs review** means only reference warnings remain. These cover unknown codes, provisional aliases and conflicting definitions such as `FLC`.

Historical jurisdiction codes are preserved. Coverage is incomplete. See [reference tables, sources and policy decisions](REFERENCES.md).

## Architecture

```mermaid
flowchart TD
    A[One entry per line] --> B[Normalize each nonblank line]
    B --> I{First occurrence in batch?}
    I -->|Yes| C{Detect identifier}
    I -->|No| J[Reuse diagnosis and reference first line]
    J --> G
    C -->|CIN| D[Check company fields]
    R[Local reference tables] --> D
    C -->|LLPIN| E[Check series, hyphen and serial]
    C -->|Unclear| F[Explain expected formats]
    D --> G[Structured results and summary]
    E --> G
    F --> G
    G --> H[Responsive results in React]
```

The checks use fixed field positions and local tables, so a backend and database would add no information. Identifiers stay in browser memory. The app neither sends them over the network nor stores a persistent history.

- [src/core/](src/core/) contains the independent TypeScript engine, reference data, result types and tests. `validateBatch` accepts text and an optional reference year. It returns each line's original and normalized text, format status, optional `duplicateOf` line, details, errors and warnings, plus totals for the batch.
- [App.tsx](src/App.tsx) controls input and submission. [Results.tsx](src/Results.tsx) renders the summary and rows with React and React DOM. [CSS](src/style.css) stacks fields on narrow screens. Labels, keyboard controls, announced totals and text statuses support accessible use.
- [e2e/](e2e/) exercises the built app. [bench/](bench/) measures the engine separately.

Validation takes approximately linear time in the input size. A batch-local Map stores each normalized value’s first line and diagnosis. Code lookups are direct and totals accumulate as each line is checked. The full batch stays in memory, but React renders only 25 results per page. Large pastes can still take time on the browser's main thread.

## Verification

After `npm ci`, install the Playwright browsers once and again after Playwright upgrades. Leave port 4173 free for the test preview.

```sh
npx playwright install chromium firefox webkit
npm run check:all
npm run bench
```

[CI](.github/workflows/ci.yml) runs on pushes to `main` and `feature/company-profile-enhancements` and on manual dispatch. The same `check:all` command runs strict TypeScript checks, Oxlint, Vitest engine and React rendering tests, a single Vite build and Playwright tests against that build.

Chromium, Firefox and WebKit cover validation, responsive layouts, keyboard interaction and automated axe accessibility scans. Chromium also checks clipboard editing regressions and traversal of a 10,000-entry batch. Emulation and automated scans cannot establish real-device or screen reader compatibility.

Use `npm run check` for checks through the build or `npm run test:e2e` to rebuild and run just the browser suite. [Profile.tsx](src/Profile.tsx) presents validated data and handles per-row clipboard feedback. [Education.tsx](src/Education.tsx) reads shared labels. Tests include native Chromium clipboard reads on desktop and touch emulation, controlled permission failures, independent duplicate rows, tab navigation and axe checks. No additional configuration, account, API key or service is required.

The separate Node.js benchmark reports median validation times for mixed batches, 10,000 identical and distinct entries, and one long malformed line. Run `npm test -- src/core/mutations.test.ts` for deterministic edits and duplicate checks. Browser tests verify both acceptance batches, including exact messages, live resizing and duplicates across pages. It excludes browser interaction and rendering. Timings depend on the machine.

## AI collaboration

AI assisted with research, implementation, testing and documentation. Genuine, unedited conversation exports are planned for [ai-chats/](ai-chats/) as part of the FileSure submission.
