# CIN & LLPIN Checker

Check Indian company and domestic LLP identifiers locally in the browser. Paste one per line and select **Check identifiers** or press Ctrl/Command + Enter. **Try sample** fills an empty input with examples.

```text
L17110MH1973PLC019786
AAA-1234
AAA1234
U12345ZZ2020PTC123456
```

The first example encodes a listed public limited company in Maharashtra incorporated in 1973. The second is an LLPIN. The third is missing its hyphen. The last needs review because the jurisdiction is unrecognised.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Stop the dev server before reinstalling dependencies on Windows.

## Verification

After `npm ci`, install the Playwright browsers once and again after Playwright upgrades.

```sh
npx playwright install chromium firefox webkit
npm run check:all
```

| Command | Purpose |
| --- | --- |
| `npm test` | Run Vitest engine and React rendering tests once |
| `npm run test:watch` | Rerun Vitest tests while editing |
| `npm run typecheck` | Check TypeScript, including browser tests |
| `npm run lint` | Lint source, benchmark and tests |
| `npm run build` | Build static assets in `dist/` |
| `npm run check` | Type-check, lint, run Vitest and build |
| `npm run test:e2e` | Build and run Playwright against the production assets |
| `npm run check:all` | Run `check` and Playwright, building once |
| `npm run bench` | Measure validation only in Node.js |

Playwright starts and stops its own Vite preview. Leave port 4173 free. The shared tests cover Chromium, Firefox and WebKit, including axe scans. Keyboard clipboard tests and the 400-page traversal run in headless Chromium with browser clipboard permissions. Mobile emulation and automated accessibility checks cannot establish physical device or screen reader compatibility.

## How it works

- [The TypeScript engine](src/core/validate.ts) preserves order, duplicates and physical line numbers, ignores blank lines and normalizes ASCII case and surrounding whitespace.
- Company and LLP checks run separately. An error takes priority over a reference warning. A well-formed entry with an uncertain code needs review.
- [The form](src/App.tsx) runs validation on request and removes stale results when edited. [Results](src/Results.tsx) uses the full batch summary and shows 25 rows at a time. CSS adapts the same rows for small screens.

Inputs are processed in memory without a registry lookup, analytics or persistent storage. Format checks cannot establish registration, current listing or operating status. See [reference sources and limitations](REFERENCES.md).
