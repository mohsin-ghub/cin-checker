# CIN & LLPIN Checker

**[Open the live checker](https://cin-checker-ruby.vercel.app/)** · [![CI on main](https://github.com/mohsin-ghub/cin-checker/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/mohsin-ghub/cin-checker/actions/workflows/ci.yml)

Check a mixed list of Indian company and partnership identifiers in your browser. Chartered accountants, lawyers and business owners can find copying mistakes, spot repeated entries and read the information encoded in each identifier.

A **CIN** is a company's 21-character Corporate Identity Number. An **LLPIN** is a Limited Liability Partnership Identification Number. This checker supports the eight-character domestic LLPIN format.

**A valid format does not prove registration.** The checker does not contact the Ministry of Corporate Affairs (MCA) or confirm whether an entity exists or is active.

![Desktop checker with a multiline input, sample action and format examples](docs/images/initial-desktop.png)

## Check a list

1. Paste one identifier per line or select **Try sample** with an empty input.
2. Select **Check identifiers** or press **Ctrl+Enter** or **⌘+Enter**. The checker detects each format automatically. Editing the input clears old results.
3. Read the summary and corrections. Each message refers to the original input line. Blank lines are skipped but still count toward line numbers.
4. A single valid or review entry opens its profile automatically. In a batch, select **View details** or **Hide details** on individual rows. Use **Previous** and **Next** to move through 25 rows at a time.
5. **Copy CIN** or **Copy LLPIN** copies the normalized identifier with leading zeros intact. The button briefly shows **Copied** on success. If the browser blocks access, select the identifier and copy it manually.

### Example batch

| Line | Input | Summary category | What to check |
| --- | --- | --- | --- |
| 1 | `L17110MH1973PLC019786` | Valid | Listed indicator, Maharashtra, 1973, public limited company |
| 2 | `AAA-1234` | Valid | Series AAA and sequence 1234 |
| 3 | `aaa-1234` | Duplicates | Same identifier as line 2 |
| 4 | `AAA1234` | Invalid | Add a hyphen after the first three letters |
| 5 | `U12345ZZ2020PTC123456` | Needs review | Check the unrecognized state code ZZ |
| 6 | `U30007KA1996PT C019630` | Invalid | Remove the space inside the company type code |
| 7 | `AAA-1234,` | Invalid | Remove the trailing comma |

**7 checked = 2 valid + 3 invalid + 1 needing review + 1 duplicate.**

- **Valid** means all local checks passed.
- **Invalid** means a format or year check failed. Independent errors appear together when fields still align. A definite error takes priority over a reference warning.
- **Needs review** means the structure passed but a reference code is unknown, provisional or disputed.
- **Duplicates** counts every occurrence after the first match, even on later pages. Each repeat keeps its format badge, errors, warnings and first-line reference. Only the first occurrence counts toward its format category.

Matching trims surrounding whitespace and uppercases English letters. It preserves internal spaces, punctuation and leading zeros. The original input and its order remain intact. Each new check starts with an empty duplicate map.

<details>
<summary>See a ten-line batch with duplicates and corrections</summary>

![Results with three valid entries, four invalid entries, one review and two duplicates](docs/images/mixed-desktop.png)

</details>

## Read a profile

A CIN encodes a listing indicator, five-digit industry code, state or registrar jurisdiction, incorporation year, company classification and six-digit registration number. The checker rejects year 0000 and years later than the current year in India.

![Company profile showing the six decoded CIN fields and Copy CIN action](docs/images/company-desktop.png)

A domestic LLPIN contains three letters, a standard hyphen and four digits. It does not encode location, industry or incorporation year. Company type and listing status do not apply.

The **Understanding CIN & LLPIN** guide is available before and after a check. Select a tab to explore each character group. Use the arrow keys, Home and End to switch tabs. The controls support keyboard navigation, and a live region announces the summary.

<details>
<summary>Explore the CIN and LLPIN guides</summary>

![CIN breakdown and common company classifications](docs/images/cin-desktop.png)

![LLPIN prefix, separator and sequence](docs/images/llpin-desktop.png)

</details>

<details>
<summary>See the mobile input and stacked result layout</summary>

<img src="docs/images/initial-mobile.png" alt="Mobile input and sample formats" width="320">
<img src="docs/images/mixed-mobile.png" alt="Mobile duplicate row pointing to line 1 with copy and details controls" width="320">

</details>

## Architecture

```mermaid
flowchart TD
    A[User enters CIN or LLPIN] --> B[Check identifiers]
    B --> C[Clean input and separate lines]
    C --> D{Duplicate entry?}
    D -->|Yes| E[Show original line number]
    D -->|No| F{Identify format}
    F -->|CIN| G[Validate CIN]
    F -->|LLPIN| H[Validate LLPIN]
    F -->|Unknown| I[Show correction message]
    G --> J{Valid format?}
    H --> J
    J -->|Yes| K[Extract available information]
    J -->|No| I
    K --> L[Check reference codes for CINs]
    L --> M[Display results and summary]
    E --> M
    I --> M
```

All [processing](src/core/validate.ts) happens locally in your browser. No backend, database or external API is required.

The checker skips blank lines, trims surrounding spaces and ignores letter case when comparing identifiers. For CINs, it uses [reference tables](src/core/reference.ts) to interpret state and company classification codes. For LLPINs, it reads the series and sequence number.

- **Valid** means the identifier passed all local checks.
- **Invalid** means a format or year check failed. The message explains what to correct on that line.
- **Needs review** means the format passed, but a CIN code is unknown, provisional or disputed.
- **Duplicate** means the identifier appeared earlier. It keeps its validation details and line number and points to the first occurrence.

## Privacy and limits

The application performs all checks locally, sends no identifiers to a lookup service and saves no persistent validation history. A static frontend is sufficient because the checks use fixed character groups and local tables. Copying writes to the device clipboard, whose history is controlled by the operating system.

There is no company name, address or live registration lookup. Historical jurisdiction codes and conflicting classifications can require review. An encoded listing indicator cannot establish current listing or ownership. Industry classification versions vary, so the app displays the code without guessing the company's current business. See [reference tables, sources and limitations](REFERENCES.md).

## Get started

Use Git, Node.js 24.x and npm 11. From a parent directory, run

```sh
git clone https://github.com/mohsin-ghub/cin-checker.git
cd cin-checker
npm ci
npm run dev
```

Open the local address printed by Vite. Stop the server with Ctrl+C. No API keys, environment files, database or backend setup are required.

To build and preview the production files locally, run

```sh
npm run build
npx vite preview
```

Vite writes static files to `dist/`. The public site runs on Vercel. Use HTTPS or localhost for clipboard access.

## Testing and continuous integration

Install the Playwright browsers once and after Playwright upgrades. Stop any running preview and leave port 4173 free.

```sh
npx playwright install chromium firefox webkit
npm run check:all
npm run bench
```

| Command | Coverage |
| --- | --- |
| `npm run check` | Strict TypeScript, Oxlint, Vitest and a production build |
| `npm run test:e2e` | Production build and Playwright browser tests |
| `npm run check:all` | All checks with a single build |
| `npm run bench` | Median engine timings for mixed, repeated, distinct and malformed inputs, excluding browser rendering |

The application uses React, TypeScript, Vite and responsive CSS. Vitest covers validation and React rendering. [Generated input tests](src/core/mutations.test.ts) exercise deterministic insertions, deletions, substitutions and paste errors. [Playwright](e2e/) checks Chromium, Firefox and WebKit, including responsive resizing, keyboard navigation, duplicate references and axe-core accessibility scans. Chromium also covers native clipboard behavior, Undo, Redo and 10,000-row pagination. Emulation and automated scans cannot establish physical-device or screen-reader compatibility.

[GitHub Actions](.github/workflows/ci.yml) runs the complete checks on pushes to main. At [ff49fce](https://github.com/mohsin-ghub/cin-checker/commit/ff49fce80bffc500bc0c24c8a0d305d14750ca86), 142 Vitest tests and 54 browser executions passed. One Vitest test covered 1,272 generated inputs within that count.

## AI-assisted development

AI assisted with format research, implementation, testing and documentation. The application uses no AI service at runtime.
