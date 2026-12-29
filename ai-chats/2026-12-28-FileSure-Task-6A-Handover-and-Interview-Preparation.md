## User | 2026-12-28T14:27:26.592Z

I have reviewed your Task 5E production verification report.

I have also personally tested the deployed website on my
physical mobile device and confirmed that it works correctly.

The application implementation, design, automated testing,
GitHub Actions and Vercel deployment are approved.

We are now moving to Task 6A — complete project understanding
and final GitHub synchronization.

Repository:
https://github.com/mohsin-ghub/cin-checker

Live website:
https://cin-checker-ruby.vercel.app/

Previous verified commit:
6eb1cb2a5b27f7ce9d2dca8a17f745046d093e08

Act as a senior software engineer and technical mentor
who is handing over a completed production application
to a junior developer.

I want to understand exactly what we built, how it works,
why we made each important decision, what problems occurred
and how we solved them.

I am a final-year Computer Science student specializing
in Artificial Intelligence.

Explain everything in simple, beginner-friendly English
while maintaining technical accuracy.

Assume that I need to independently explain this project
during a technical interview and make live modifications
using AI assistance.

Do not simply summarize the README.

Inspect the actual source code, tests, configuration files,
Git history and implementation before explaining anything.

==================================================
PART 1 — FINAL PROJECT AND GITHUB SYNCHRONIZATION
==================================================

Before explaining the project, verify that all legitimate
project changes are correctly synchronized with GitHub.

Inspect:

- Current Git branch.
- Git status.
- Local commit.
- Remote commit.
- Untracked files.
- Modified files.
- Repository structure.
- GitHub Actions status.
- README and documentation.
- Source code and test files.

Continue working directly on main only.

Do not create additional branches or worktrees.

I authorize committing and pushing any remaining legitimate
application code, automated tests, configuration files,
documentation and required project assets that have not
yet been pushed.

IMPORTANT EXCLUSIONS:

Do not add, stage, commit, push, generate, reconstruct
or modify AI conversation exports.

Leave the ai-chats directory and all conversation
history files untouched.

We will handle those separately after I completely
understand the project.

Also exclude:

- Credentials and tokens.
- Environment files containing private information.
- Assignment PDFs.
- Personal files.
- node_modules.
- Generated production build output.
- Temporary debugging scripts.
- Temporary screenshots.
- Generated browser test reports.
- Unrelated files.

Review individual files before staging.

Do not blindly stage everything using git add .

Do not discard unrelated local changes.

Do not force push or rewrite Git history.

If everything is already synchronized, do not create
an unnecessary empty commit.

Run the appropriate verification commands before pushing
any changes.

If changes are pushed:

- Verify GitHub Actions completes successfully.
- Verify local main and origin/main synchronization.
- Verify that the public website remains functional
  following any automatic Vercel deployment.
- Report the final commit hash.

Provide a short repository synchronization report.

==================================================
PART 2 — PROJECT OVERVIEW
==================================================

Explain the complete project from scratch.

Cover:

1. What problem does the application solve?
2. Who are its intended users?
3. What exactly did FileSure request?
4. What are CIN and LLPIN?
5. Why would someone use this application?
6. What does the application accept as input?
7. What does it produce as output?
8. What information can and cannot be extracted?
9. What is the difference between format validation
   and official registration verification?
10. What are the limitations of our application?

Start with a simple real-world example before introducing
technical concepts.

==================================================
PART 3 — TECHNOLOGY STACK
==================================================

Inspect the actual dependencies and explain every
important technology used.

Include:

- React.
- TypeScript.
- JavaScript.
- HTML.
- CSS.
- Vite.
- Node.js.
- npm.
- Vitest.
- Playwright.
- axe-core.
- ESLint.
- Git.
- GitHub.
- GitHub Actions.
- Vercel.

For each technology explain:

- What it is.
- What it does in this specific project.
- Why we selected it.
- What problem it solves.
- What alternatives were available.
- Whether it is required during development,
  testing, deployment or runtime.

Clearly distinguish runtime dependencies from
development dependencies.

Explain why Node.js is installed on my laptop even
though our deployed application has no Node.js backend.

Explain how TypeScript becomes browser-compatible
JavaScript.

Avoid generic textbook explanations disconnected
from this project.

==================================================
PART 4 — COMPLETE SYSTEM ARCHITECTURE
==================================================

Explain the actual implemented architecture.

Create clear Mermaid diagrams for:

1. Overall application architecture.
2. User input to displayed result.
3. CIN validation workflow.
4. LLPIN validation workflow.
5. Automated testing workflow.
6. GitHub Actions and Vercel deployment workflow.

Explain each component and the connections between them.

Explain:

- Why we selected frontend-only architecture.
- Where the business logic executes.
- How reference data is stored and accessed.
- Why a database is unnecessary.
- Why a backend is unnecessary.
- How multiple users can access the application.
- How user privacy is maintained.
- What happens when the website is refreshed.
- What happens when an internet connection is lost
  after the application has loaded.
- Under what future requirements we would need a backend.

Explain the difference between:

- Frontend.
- Backend.
- Business logic.
- Database.
- Hosting server.
- Development server.
- Production build.
- CI/CD.

Relate every concept to our actual application.

==================================================
PART 5 — COMPLETE FOLDER AND FILE EXPLANATION
==================================================

Inspect the actual repository and provide its current
folder structure.

Explain every important project file.

Include files such as the following where they actually
exist:

- package.json
- package-lock.json
- index.html
- vite.config files
- TypeScript configuration files
- ESLint configuration
- playwright.config.ts
- main.tsx
- App.tsx
- Results.tsx
- CSS files
- Validation engine files
- Reference data files
- Type definition files
- Unit test files
- Integration test files
- Browser automation files
- Benchmark files
- GitHub Actions workflow files
- README.md
- REFERENCES.md
- .gitignore

For each important file explain:

1. What is its responsibility?
2. Why is it necessary?
3. Which other files use it?
4. What information does it receive?
5. What does it return or produce?
6. What would happen if it were removed?
7. When would I need to modify it?

Use a table for the overview.

Then explain the most important source files in detail.

Use actual filenames, function names and relevant line
references from the existing code.

Do not invent functions or files.

==================================================
PART 6 — UNDERSTAND THE ACTUAL CODE
==================================================

Walk me through the important implementation functions
in their execution order.

Start from the moment a user opens the website.

Explain:

- How index.html loads the application.
- How the React application starts.
- How App.tsx controls the application.
- How textarea input is captured.
- How React state is maintained.
- How button interactions work.
- How keyboard shortcuts work.
- How input is passed to validateBatch().
- How results are returned.
- How results are displayed.
- How pagination works.
- How clearing and editing reset relevant state.

For each important function:

- Show a focused excerpt from the existing code.
- Explain its parameters.
- Explain its return value.
- Explain the logic in simple English.
- Show an example input.
- Show the resulting output.
- Explain why the implementation was chosen.

Explain relevant programming concepts when they appear:

- Functions.
- Objects.
- Arrays.
- Types.
- Interfaces.
- Union types.
- Conditional statements.
- String operations.
- Regular expressions.
- Array transformations.
- React components.
- Props.
- State.
- Hooks actually used.
- Event handlers.
- Conditional rendering.

Do not copy entire files unnecessarily.

Focus on understanding the code that controls application
behaviour.

==================================================
PART 7 — COMPLETE CIN VALIDATION WALKTHROUGH
==================================================

Use the official example:

L17110MH1973PLC019786

Trace this identifier through the actual implemented
functions step by step.

Explain the six components:

L
17110
MH
1973
PLC
019786

For each component explain:

- Position.
- Meaning.
- Extraction method.
- Validation rule.
- Reference lookup.
- Displayed interpretation.

Explain how string indexing and slicing work in the
actual implementation.

Show the intermediate data structures.

Show the final structured result returned by the engine.

Explain how the React interface transforms that result
into visible information.

Then trace the invalid example:

X12A45ZZ0000XYZ12B456

Explain why it produces multiple errors and warnings.

Explain why definitive errors take precedence over
reference-data uncertainty.

==================================================
PART 8 — COMPLETE LLPIN VALIDATION WALKTHROUGH
==================================================

Use:

AAA-1234

Explain:

- Alphabetic prefix.
- Hyphen.
- Numeric suffix.
- Expected length.
- ASCII character requirements.
- Leading zeros.
- Entity detection.
- Returned information.

Explain why state and incorporation year cannot be
extracted from an LLPIN.

Then explain the behaviour for:

AAA1234
AA-1234
AAA-123
AAA-12A4
123-4567
AAA-0000

Trace how the application decides whether the input
is a malformed LLPIN or an unknown identifier.

==================================================
PART 9 — BULK PROCESSING AND ERROR HANDLING
==================================================

Use this exact input:

L17110MH1973PLC019786
AAA-1234
u72900ka2020ptc123456
AAA1234
X12A45ZZ0000XYZ12B456
U12345ZZ2020PTC123456
123456789012345678901

Explain how the application:

- Splits the input into lines.
- Preserves original line numbers.
- Handles blank lines.
- Normalizes surrounding whitespace.
- Converts lowercase ASCII letters.
- Detects identifier types.
- Processes each identifier independently.
- Preserves duplicates.
- Collects errors and warnings.
- Generates summary counts.
- Returns structured results.

Show how we obtain:

Total: 7
Valid: 3
Invalid: 3
Needs review: 1

Explain the three result categories.

Explain why we introduced a review category.

Explain how malformed inputs are prevented from
interrupting the complete batch.

==================================================
PART 10 — REFERENCE DATA AND DOMAIN RESEARCH
==================================================

Explain how we researched CIN and LLPIN formats.

Review REFERENCES.md and the implemented reference data.

Explain:

- Listing indicators.
- Recognized jurisdiction mappings.
- Historical jurisdiction codes.
- Provisional jurisdiction codes.
- Company classifications.
- FLC interpretation uncertainty.
- Incorporation year rules.
- Leading-zero handling.
- Unsupported reference values.

Distinguish official evidence from application-level
decisions.

Explain why we avoided arbitrary restrictions.

Show where I would modify the code if FileSure asked
me to add a newly recognized company classification
or jurisdiction code.

==================================================
PART 11 — UI AND RESPONSIVE DESIGN
==================================================

Explain the actual UI implementation.

Cover:

- Page structure.
- Colour choices and their intended purposes.
- Typography.
- Spacing.
- Visual hierarchy.
- Desktop results layout.
- Mobile results layout.
- Responsive CSS.
- Media queries and breakpoints.
- Status indicators.
- Empty states.
- Error messages.
- Accessible labels.
- Keyboard navigation.
- Pagination.
- Long identifier expansion.

Explain how the website automatically adapts when
opened on mobile, tablet and desktop.

Explain why users do not need a separate mobile
application.

Show relevant CSS excerpts and explain them.

Explain how accessibility is implemented and what
the automated accessibility checks cannot guarantee.

==================================================
PART 12 — PERFORMANCE AND OPTIMIZATION
==================================================

Explain every meaningful optimization implemented
in the project.

Include:

- Linear input processing.
- Direct reference lookups.
- Avoiding unnecessary repeated validation.
- Pagination with 25 results per page.
- Handling 10,000 identifiers.
- Handling 100,000-character malformed lines.
- Limiting rendered results.
- Native clipboard handling.
- Avoiding unnecessary dependencies.
- Production bundle optimization.

Explain time complexity and space complexity in
simple language using examples.

Explain the difference between:

- Input insertion time.
- Validation processing time.
- React rendering time.
- Network loading time.
- Pagination response time.

Explain why processing 10,000 identifiers and rendering
10,000 results are separate performance problems.

Use actual verified benchmark results where available.

Explain the measurement limitations honestly.

==================================================
PART 13 — AUTOMATED TESTING
==================================================

Explain our complete testing strategy.

Cover:

- Unit testing.
- Integration testing.
- End-to-end testing.
- Regression testing.
- Data-driven testing.
- Cross-browser testing.
- Responsive testing.
- Accessibility testing.
- Performance benchmarking.

Explain the purpose of:

npm ci
npm run dev
npm test
npm run test:watch
npm run typecheck
npm run lint
npm run build
npm run check
npm run test:e2e
npm run check:all
npm run bench

Explain how Vitest works in our application.

Explain how Playwright opens real browser engines and
simulates users.

Explain how axe-core checks accessibility.

Show examples from our actual test files.

Explain what an assertion is.

Explain the difference between expected and actual output.

Explain why independently defined expected values are
important.

Explain the previously reported:

- 129 Vitest tests.
- 28 Playwright test executions.
- 157 total automated test executions.

Verify the current counts and explain any changes.

Clarify why passing automated tests cannot guarantee
a completely defect-free application.

==================================================
PART 14 — GENUINE BUGS AND AI CORRECTIONS
==================================================

Review available Git history, regression tests and
previous development conversation evidence.

Explain genuine defects that occurred during development.

Include:

1. Multiple validation errors initially being hidden.

2. Random 21-digit numbers incorrectly classified
   as companies.

3. Large clipboard paste breaking Undo.

4. Chromium multiline Redo behaviour.

5. Pagination retaining an outdated page after
   revalidation.

6. Phone-like numeric text incorrectly classified
   as an LLPIN.

For each genuine defect explain:

- What happened.
- Why the original implementation was incorrect.
- How the defect was discovered.
- How to reproduce it.
- The actual root cause.
- What was changed.
- Why the correction works.
- Which regression test protects the behaviour.
- What engineering lesson I should understand.

Where available, show focused before-and-after code
excerpts using Git history.

Distinguish confirmed historical evidence from inference.

Do not invent mistakes or reconstruct missing
conversation history.

Help me understand these examples so I can explain
them independently during my interview.

==================================================
PART 15 — GIT, GITHUB AND VERCEL
==================================================

Explain our complete development and deployment workflow.

Teach me:

- What Git is.
- What GitHub is.
- What a repository is.
- What main means.
- What local and remote repositories are.
- What a commit is.
- What a commit hash represents.
- What origin/main means.
- What git status shows.
- What staging means.
- What push, pull and fetch do.

Explain the commands actually relevant to our workflow.

Explain our GitHub Actions configuration.

Walk through the actual workflow YAML file.

Explain:

- What triggers the workflow.
- How dependencies are installed.
- How tests are executed.
- How production builds are verified.
- What happens when a check fails.
- How to inspect a failed workflow.

Explain how our manual Vercel deployment works.

Cover:

- GitHub repository connection.
- Production branch.
- Vite framework detection.
- Build command.
- dist output directory.
- Static hosting.
- Production URL.
- Automatic deployment after pushing to main.
- How users receive the application through their browser.

Explain the difference between GitHub Actions CI and
Vercel automatic deployment.

Clarify whether a passing CI workflow is actually
configured as a deployment prerequisite.

==================================================
PART 16 — LIVE INTERVIEW MODIFICATION PRACTICE
==================================================

FileSure may ask me to modify the application during a
30-minute technical interview while sharing my screen.

Teach me how I would approach the following hypothetical
changes:

1. Add a new company classification code.
2. Add a new jurisdiction mapping.
3. Change pagination from 25 to 50 results.
4. Change a validation error message.
5. Add a new validation rule.
6. Display the industry code.
7. Show only invalid identifiers.
8. Add a copy-results action.
9. Change the primary button colour.
10. Modify a mobile breakpoint.
11. Add a new automated regression test.
12. Change the handling of duplicate identifiers.

For each scenario explain:

- Which existing file I should open.
- Which function or component is relevant.
- What logic needs to change.
- What existing functionality could be affected.
- What test should be added.
- How I should verify the modification.

These are hypothetical interview exercises only.

Do not implement any of these features.

==================================================
PART 17 — TECHNICAL INTERVIEW PREPARATION
==================================================

Prepare 20 realistic technical interview questions based
on our actual project.

Organize them into:

- Basic project understanding.
- Architecture and design decisions.
- Validation and error handling.
- Performance and optimization.
- Testing and debugging.
- GitHub and deployment.
- AI-assisted development.

Provide concise conceptual explanations so I can study
and answer using my own understanding.

Include challenging follow-up questions.

Focus on why we made decisions and what alternatives
we considered.

Do not generate a memorized presentation script.

Do not write a demonstration video narration.

The assignment explicitly requires me to explain the
project naturally in my own words.

==================================================
PART 18 — IMPORTANT DECISIONS AND TRADE-OFFS
==================================================

Summarize the important engineering decisions using a
table with the following columns:

- Decision.
- Alternative considered.
- Reason for our choice.
- Benefit.
- Limitation.
- When we would reconsider it.

Include:

- Frontend-only architecture.
- React and TypeScript.
- Local format validation.
- Reference mappings.
- No database.
- No external MCA integration.
- Three result categories.
- Native clipboard behaviour.
- Pagination.
- Automated testing.
- GitHub Actions.
- Vercel hosting.

==================================================
PART 19 — TEACHING AND OUTPUT FORMAT
==================================================

The main objective is for me to genuinely understand
the project.

Use:

- Beginner-friendly explanations.
- Clear headings.
- Small code excerpts.
- Tables.
- Real examples.
- Actual project file references.
- Simple Mermaid diagrams.
- Step-by-step execution walkthroughs.

Explain technical terminology when it first appears.

Do not overwhelm me with unexplained jargon.

Organize the explanation into manageable chapters.

If the complete explanation is too large for one
response, divide it into clearly numbered parts without
omitting important topics.

At the end of each major chapter, provide two or three
short self-assessment questions to check my understanding.

Keep all project-understanding and interview preparation
material in this conversation.

Do not add personal study notes, interview answers,
learning guides or presentation preparation material
to the public GitHub repository.

==================================================
PART 20 — FINAL STATUS AND STOPPING POINT
==================================================

After repository synchronization and project explanation,
provide:

1. Final GitHub repository status.
2. Current main commit hash.
3. Local and remote synchronization.
4. Current automated test results.
5. GitHub Actions status.
6. Live website availability.
7. Confirmation that AI conversation exports were
   excluded.
8. Remaining FileSure submission requirements.

Do not add new application features.

Do not unnecessarily modify working code.

Do not export or modify AI conversation history.

Do not generate a demonstration video script.

Do not submit the assignment.

Stop after completing repository synchronization and
project understanding.

## Codex | 2026-12-28T14:27:30.025Z

I’ll read the attached request and check the project files it refers to.

## Codex | 2026-12-28T14:28:45.892Z

Local `main` matches GitHub, the latest CI run passed, and the live site returned HTTP 200. There’s nothing to push. I also found two details that differ from the prompt. The project uses Oxlint, and the current Vitest run passed 130 tests. I’ll check the history for the extra test.

## Codex | 2026-12-28T14:30:11.143Z

The extra test came from commit `d68b542`, which added the `TZ` mapping for Coimbatore. The seven-line example also returned the expected 3 valid, 3 invalid and 1 review. I’m rerunning the browser suite with access to the installed Playwright browsers because the sandbox used a different cache directory.

## Codex | 2026-12-28T14:33:42.252Z

I found QA logs that document the pagination and Redo failures. The earliest Git commit already handles multiple errors and random 21-digit numbers correctly, so I’ll distinguish those reported issues from fixes we can trace in a diff. The browser rerun was interrupted before it produced a final result, so I’ll verify that part separately.

## Codex | 2026-12-28T14:35:12.232Z

The browser checks are running now. I also found the earlier production timing log and checked how it measured paste, Check and Next. I’ll keep those numbers separate from today’s benchmark, which measures only the validation engine.

## Codex | 2026-12-28T14:48:11.307Z

# Task 6A — Project Handover and Technical Interview Preparation

**The application is complete, synchronized with GitHub, and passing all 158 current automated test executions.**

I inspected the actual implementation, configuration, dependencies, Git history, reference data, regression tests, previous testing reports and production performance measurements. I also reran the verification checks.

There are two important corrections to your earlier understanding.

- The project uses **Oxlint**, rather than ESLint.
- The current automated test count is **158**, increased from 157 after adding support for the Coimbatore jurisdiction.

Everything below is study material for you. I have kept it in this conversation, without adding it to your public repository.

---

# Chapter 1 — Final repository synchronization

## 1.1 Verification report

| Check | Result |
|---|---|
| Current branch | `main` |
| Local working directory | Clean |
| Modified tracked files | None |
| Untracked, non-ignored files | None |
| Unpushed commits | 0 |
| Missing remote commits | 0 |
| TypeScript verification | Passed |
| Oxlint | Passed |
| Vitest | 130 passed |
| Playwright | 28 passed |
| Production build | Passed |
| GitHub Actions | Successful |
| Live website | HTTP 200 |
| New commit required | No |
| AI conversation exports | Untouched |

**Final commit**

```text
6eb1cb2a5b27f7ce9d2dca8a17f745046d093e08
```

I independently checked the remote GitHub branch using `git ls-remote`. It matches both your local `HEAD` and `origin/main`.

### Project links

- [GitHub repository](https://github.com/mohsin-ghub/cin-checker)
- [Live application](https://cin-checker-ruby.vercel.app/)
- [Verified commit](https://github.com/mohsin-ghub/cin-checker/commit/6eb1cb2a5b27f7ce9d2dca8a17f745046d093e08)
- [Successful GitHub Actions run](https://github.com/mohsin-ghub/cin-checker/actions/runs/52308446789)

The production HTML references the same generated JavaScript and CSS filenames as the current local production build.

The initial browser test attempt encountered a Windows sandbox limitation that prevented Playwright from locating its installed browsers. After resolving the execution environment and preview-server conflict, all 28 browser tests passed.

No application changes were necessary. I created no commits, branches or worktrees and performed no push.

## 1.2 Your Git history

Your repository currently contains four commits.

| Commit | Purpose |
|---|---|
| `d509a13` | Initial functioning validation application and responsive interface |
| `1559896` | Clipboard, pagination and identifier detection corrections, together with browser testing |
| `d68b542` | Documentation, Coimbatore jurisdiction support and CI verification |
| `6eb1cb2` | Verified live application link in README |

These form the historical evidence available for understanding how the application evolved.

**Self-assessment**

1. Why was a new commit unnecessary?
2. What is the difference between a clean working directory and a synchronized repository?

---

# Chapter 2 — Understanding the project from scratch

## 2.1 Start with a real-world problem

Imagine you work at a chartered accountancy firm.

A client sends you a spreadsheet containing company identifiers for 500 businesses. You need to prepare a report.

Some entries look like this.

```text
L17110MH1973PLC019786
AAA-1234
AAA1234
U12345ZZ2020PTC123456
```

You have several questions.

- Which entries represent companies?
- Which represent limited liability partnerships?
- Has someone accidentally omitted a character?
- Which company identifiers indicate Maharashtra?
- Which companies were incorporated in 1973?
- Which entries require additional investigation?

Checking every character manually would be slow and error-prone.

Our application allows you to paste the complete list, press **Check identifiers**, and immediately receive an interpretation of each entry.

That is the practical problem your project solves.

## 2.2 What did FileSure request?

Based on the assignment requirements reflected in the implementation, assignment-specific tests and your supplied context, the central task was to build an application capable of:

- Accepting Indian CINs and LLPINs.
- Identifying their formats.
- Validating their structures.
- Extracting meaningful encoded information.
- Explaining invalid inputs.
- Handling multiple identifiers.
- Providing a usable web interface.

The implementation also includes responsive design, automated testing, accessibility checks, deployment and documented reference research.

I have not inspected an assignment PDF or reconstructed previous conversations. Consequently, I cannot independently certify the original assignment's exact wording or distinguish every mandatory requirement from improvements introduced during development.

## 2.3 What is a CIN?

**CIN means Corporate Identity Number.**

It is a 21-character identifier associated with an Indian company.

Consider:

```text
L17110MH1973PLC019786
```

It contains six meaningful sections.

```text
L | 17110 | MH | 1973 | PLC | 019786
```

| Section | Meaning |
|---|---|
| `L` | Listed |
| `17110` | Industry code |
| `MH` | Maharashtra |
| `1973` | Incorporation year |
| `PLC` | Public limited company |
| `019786` | Registration number |

The structure allows software to extract information using fixed character positions.

## 2.4 What is an LLPIN?

**LLPIN means Limited Liability Partnership Identification Number.**

The domestic format supported by this project looks like:

```text
AAA-1234
```

It contains:

| Section | Meaning |
|---|---|
| `AAA` | Alphabetic series |
| `-` | Separator |
| `1234` | Numeric serial |

Unlike the CIN format, this string does not provide dedicated positions for a state, incorporation year, listing status or company classification.

The checker therefore avoids claiming that information.

## 2.5 Intended users

| User | Potential use |
|---|---|
| Chartered accountant | Check client identifiers before preparing reports |
| Lawyer | Find copying mistakes in corporate documents |
| Business owner | Understand information encoded in a CIN |
| Compliance employee | Review a large list of identifiers |
| Data-entry operator | Identify formatting errors |
| Software developer | Understand or reuse validation logic |

## 2.6 Input and output

### Input

Plain text containing one identifier per line.

```text
L17110MH1973PLC019786
AAA-1234
AAA1234
```

### Output

A summary followed by individual results.

| Line | Identifier | Status | Entity |
|---|---|---|---|
| 1 | L17110MH1973PLC019786 | Valid format | Company |
| 2 | AAA-1234 | Valid format | LLP |
| 3 | AAA1234 | Invalid format | Unknown |

The actual interface also provides listing status, jurisdiction, year, company type and applicable diagnostic messages.

## 2.7 What can the application determine?

| Information | CIN | LLPIN |
|---|---|---|
| Expected format | Yes | Yes |
| Likely entity type | Yes | Yes |
| Listing indicator | Yes | No |
| Industry code | Extracted internally | No |
| Jurisdiction | Where recognized | No |
| Incorporation year | Yes | No |
| Company classification | Where recognized | No |
| Registration number | Extracted internally | No |
| Series and serial | No | Extracted internally |
| Actual company name | No | No |
| Current operating status | No | No |
| Genuine registration | No | No |
| Directors or partners | No | No |

Notice that the validation engine extracts some details that the current user interface does not display.

This distinction will become important during interview modification exercises.

## 2.8 Format validation versus registration verification

This is probably the most important conceptual distinction in your project.

Suppose I invent:

```text
U12345MH2020PTC123456
```

It has a valid-looking structure.

- `U` is recognized.
- `12345` contains five digits.
- `MH` is recognized.
- `2020` is plausible.
- `PTC` is recognized.
- `123456` contains six digits.

Your application will classify it as **Valid format**.

That does not establish that the Ministry of Corporate Affairs issued it.

| Format validation | Official verification |
|---|---|
| Examines the supplied string | Consults authoritative records |
| Executes locally | Requires access to external information |
| Checks characters and positions | Checks actual issuance and registration |
| Can work after the page loads offline | Generally requires registry access |
| Cannot establish current company status | May establish current status using appropriate records |

This is why your application explicitly displays:

> Checked locally in your browser. Registration is not verified against MCA records.

## 2.9 Limitations

The current application:

- Does not connect to MCA.
- Cannot establish that an identifier exists.
- Does not retrieve company names.
- Does not verify current listing or operating status.
- Has incomplete reference mappings.
- Does not interpret every industry code's business activity.
- Supports the specified domestic LLPIN format.
- Does not provide persistent history.
- Processes input on the browser's main execution thread.
- Can become slower with extremely large amounts of text.

These limitations follow from the scope and architecture.

**Self-assessment**

1. Can a completely invented CIN pass the checker?
2. Why can we extract Maharashtra from a CIN but not an LLPIN?
3. What additional information would official verification require?

---

# Chapter 3 — Technology stack

## 3.1 The complete stack

Your project has three broad groups of technologies.

```mermaid
flowchart TD
    A[Development tools] --> B[Production build]
    B --> C[Browser application]
    D[Testing tools] --> B

    A --> A1[Node.js and npm]
    A --> A2[TypeScript and Vite]
    A --> A3[Oxlint]

    C --> C1[React and React DOM]
    C --> C2[JavaScript]
    C --> C3[HTML and CSS]

    D --> D1[Vitest]
    D --> D2[Playwright]
    D --> D3[axe-core]
```

## 3.2 Actual installed dependencies

I verified these using `npm ls --depth=0`.

| Package | Installed version | Category |
|---|---:|---|
| `react` | 19.3.1 | Runtime |
| `react-dom` | 19.3.1 | Runtime |
| `typescript` | 5.9.3 | Development |
| `vite` | 8.4.6 | Development |
| `vitest` | 4.1.12 | Testing |
| `@playwright/test` | 1.66.1 | Testing |
| `@axe-core/playwright` | 4.14.1 | Accessibility testing |
| `oxlint` | 1.99.0 | Code quality |
| `@types/node` | 24.19.5 | Type information |
| `@types/react` | 19.3.4 | Type information |
| `@types/react-dom` | 19.3.0 | Type information |

The installed version and the version range written in `package.json` can differ. The lockfile records the resolved versions used by reproducible installations.

## 3.3 Runtime dependencies versus development dependencies

Open [package.json](C:/Users/admin/Desktop/cin-checker/package.json).

You will find:

```json
"dependencies": {
  "react": "^19.2.0",
  "react-dom": "^19.2.0"
}
```

These packages supply functionality used by the delivered application.

The other packages are under `devDependencies`.

A useful analogy is building a house.

- React and React DOM become part of the finished house.
- TypeScript, Vite and testing tools are construction and inspection equipment.
- The person living inside the house does not need the construction equipment.

The browser receives the compiled application bundle containing the necessary runtime code.

## 3.4 React

### What is it?

React is a JavaScript library for building interactive interfaces from reusable components.

A component is a function that describes part of the interface.

Your components include:

```text
App
Results
Row
FullInput
Icon
```

For example:

```tsx
<Results
  batch={batch}
  start={start}
  onPage={setStart}
/>
```

This tells React to display results using the supplied batch and current page.

### Why React was useful

Your interface must change when someone:

- Types.
- Loads sample data.
- Validates identifiers.
- Clears the input.
- Changes pages.
- Expands a long identifier.

React connects these changes to application state.

Without React, you could manually create and update HTML elements using JavaScript. That would also work, though coordinating the different interface states would require more manual code.

**Alternatives:** Vanilla JavaScript, Vue, Svelte, Angular.

**Used during:** Development and browser runtime.

## 3.5 React DOM

React describes the interface. React DOM connects that description to the browser's Document Object Model, commonly called the **DOM**.

The DOM is the browser's in-memory representation of the webpage.

In `main.tsx`:

```tsx
createRoot(root).render(<App />)
```

React DOM places your application inside the HTML element named `root`.

It also updates the relevant HTML elements when application state changes.

## 3.6 JavaScript

JavaScript is the programming language executed by the browser.

Your application ultimately uses JavaScript to:

- Process strings.
- Evaluate regular expressions.
- Look up reference codes.
- Build result objects.
- Handle clicks and keyboard events.
- Update the interface.

You primarily write TypeScript, which is transformed into JavaScript before production delivery.

## 3.7 TypeScript

TypeScript adds compile-time type checking to JavaScript.

Consider:

```ts
type Status = 'valid' | 'invalid' | 'review'
```

This defines three permitted status values.

If you accidentally write:

```ts
const status: Status = 'successful'
```

TypeScript will report an error.

That prevents inconsistent status values from silently spreading through the application.

Another example:

```ts
function edit(next: string, inputType?: string)
```

This tells us:

- `next` must be text.
- `inputType` is optional.
- If supplied, `inputType` must also be text.

TypeScript is particularly useful when you are making AI-assisted changes because the compiler can identify incompatible modifications.

**Alternatives:** JavaScript with JSDoc, JavaScript without static checking.

**Used during:** Development, testing and build verification.

## 3.8 HTML

HTML defines the structure and meaning of the webpage.

Examples in your application include:

```html
<form>
<textarea>
<button>
<table>
<thead>
<tbody>
<nav>
```

These native elements already support useful browser behaviour.

For example, the native textarea supports selection, pasting, Undo and keyboard interaction.

Using meaningful HTML also improves accessibility.

## 3.9 CSS

CSS controls visual presentation.

Your [style.css](C:/Users/admin/Desktop/cin-checker/src/style.css) determines:

- Colours.
- Typography.
- Margins and padding.
- Button appearance.
- Responsive layouts.
- Status badges.
- Focus indicators.
- Desktop tables.
- Mobile result cards.

The application uses ordinary CSS without a styling framework.

**Alternatives:** Tailwind CSS, CSS Modules, Bootstrap, styled-components.

Plain CSS keeps this relatively small application straightforward to inspect and modify.

## 3.10 Vite

Vite is your development server and production build tool.

When you run:

```bash
npm run dev
```

Vite starts a local development server.

When you save source changes, it can update the development page automatically.

When you run:

```bash
npm run build
```

Vite processes the project's HTML, TypeScript, TSX and CSS and produces optimized browser files.

Your verified build produced:

```text
dist/
├── index.html
├── identifier.svg
└── assets/
    ├── index-CfI3ljw7.js
    └── index-DfPSAtwE.css
```

The generated filenames include content-related hashes so changed assets can receive new URLs.

**Alternatives:** Webpack, Parcel, Rollup-based configurations.

**Used during:** Development and production building.

There is no custom `vite.config.ts` in your project. Vite's default configuration is sufficient.

## 3.11 Node.js

Node.js allows JavaScript to run outside a browser.

Your laptop uses Node.js to run:

- npm-related tooling.
- Vite.
- TypeScript checks.
- Vitest.
- Playwright.
- The benchmark.

The verified local Node.js version is `24.13.1`.

### Why is Node.js installed if there is no backend?

Because Node.js has two possible roles.

It can run a backend server, and it can run development tools.

Your application uses the second role.

```mermaid
flowchart LR
    A[Your laptop] --> B[Node.js runs Vite]
    B --> C[Production files]
    C --> D[Vercel]
    D --> E[User's browser]
    E --> F[Local validation]
```

The end user does not install Node.js.

## 3.12 npm

npm is a package manager and script runner.

It reads `package.json`, installs dependencies and executes project commands.

For example:

```bash
npm run build
```

Looks up:

```json
"build": "vite build"
```

Then runs Vite.

**Alternatives:** pnpm, Yarn, Bun.

## 3.13 Vitest

Vitest executes automated tests written alongside your TypeScript and React code.

It checks questions such as:

- Does `MH` decode correctly?
- Is an invalid year rejected?
- Are duplicates preserved?
- Does the summary contain correct totals?
- Does the interface safely display HTML-like input?

**Alternatives:** Jest, Node's built-in test runner.

## 3.14 Playwright

Playwright automates real browser engines.

It can:

- Navigate to the application.
- Enter text.
- Press buttons.
- Use keyboard shortcuts.
- Resize the browser.
- Inspect displayed results.
- Test clipboard interactions.

Your project covers Chromium, Firefox and WebKit.

**Alternatives:** Cypress, Selenium, WebdriverIO.

## 3.15 axe-core

Your project uses:

```text
@axe-core/playwright
```

This integrates the axe accessibility engine into Playwright.

It examines rendered pages for automatically detectable accessibility problems, including certain colour contrast, labelling and semantic issues.

It supplements keyboard and responsive testing.

## 3.16 Oxlint and ESLint

A **linter** examines source code for suspicious patterns and coding mistakes.

Your actual script is:

```json
"lint": "oxlint src bench e2e playwright.config.ts"
```

Oxlint checks application code, tests, benchmarks and Playwright configuration.

ESLint is a widely used alternative, but your project does not contain ESLint as a direct dependency or an ESLint configuration file.

There is also no custom Oxlint configuration in the tracked files.

## 3.17 Git, GitHub, GitHub Actions and Vercel

| Technology | Specific responsibility | Alternative | Stage |
|---|---|---|---|
| Git | Tracks source history | Other version-control systems | Development |
| GitHub | Hosts your remote repository | GitLab, Bitbucket | Collaboration |
| GitHub Actions | Automatically verifies commits | GitLab CI, Jenkins | Continuous integration |
| Vercel | Builds and hosts the application | Netlify, Cloudflare Pages | Deployment and hosting |

The alternatives throughout this chapter are reasonable engineering options. The available history does not establish that every alternative was formally evaluated during development.

## 3.18 How TypeScript becomes JavaScript

Your source might contain:

```ts
const year: number = 2020
```

The browser-compatible result conceptually becomes:

```js
const year = 2020
```

The type annotation is removed.

Similarly:

```tsx
<App />
```

is transformed into JavaScript instructions for creating React elements.

Your workflow separates two responsibilities:

```text
tsc --noEmit
    Checks TypeScript correctness.

vite build
    Transforms and bundles browser assets.
```

`--noEmit` means the TypeScript compiler checks your code without generating output files. Vite handles the production transformation.

**Self-assessment**

1. Why does the production browser need JavaScript but no TypeScript installation?
2. What is the difference between React and Vite?
3. Which tool checks your types, and which checks suspicious coding patterns?

---

# Chapter 4 — Complete system architecture

## 4.1 Overall architecture

Your application is a **frontend-only, client-side web application**.

Client-side means the user's browser performs the processing.

```mermaid
flowchart TD
    A[User] --> B[Web browser]
    C[Vercel static hosting] -->|HTML CSS JavaScript| B

    subgraph Browser
        B --> D[React App]
        D --> E[Textarea and controls]
        E --> F[validateBatch]
        F --> G[interpret]
        G --> H[readCin]
        G --> I[readLlpin]
        G --> J[Unknown identifier]
        K[Local reference mappings] --> H
        H --> L[Results and summary]
        I --> L
        J --> L
        L --> M[Results component]
        M --> N[Responsive interface]
    end
```

Everything inside the browser section operates on the user's device.

The application does not submit the identifier list to Vercel for processing.

## 4.2 User input to result

```mermaid
flowchart TD
    A[Type or paste identifiers] --> B[React text state]
    B --> C{Submit}
    C -->|Button| D[check]
    C -->|Keyboard shortcut| D
    D --> E[validateBatch]
    E --> F[Split and normalize lines]
    F --> G[Interpret each identifier]
    G --> H[Collect details and diagnostics]
    H --> I[Calculate summary]
    I --> J[Set batch state]
    J --> K[Reset page offset]
    K --> L[Render Results]
```

The main architectural separation is:

| Layer | Purpose |
|---|---|
| Input layer | Capture what the user enters |
| Validation layer | Decide whether identifiers satisfy rules |
| Reference layer | Interpret known codes |
| Presentation layer | Display results |
| Styling layer | Adapt appearance to screen size |

## 4.3 Frontend

The frontend is everything the user interacts with in their browser.

Your frontend includes:

```text
App.tsx
Results.tsx
Icon.tsx
style.css
```

The validation engine also runs on the client, although it is separated from the interface code.

## 4.4 Backend

A backend is software running on a server that handles application requests.

For example, a future backend might accept a CIN, query an authorized registry and return company information.

Your current application has no such backend.

## 4.5 Business logic

Business logic consists of the application-specific rules that determine what should happen.

Examples include:

- A CIN must have 21 characters.
- A jurisdiction field must contain two letters.
- An LLPIN requires a standard hyphen.
- An unknown classification should produce a warning.
- A definite error takes priority over a warning.

These rules reside primarily in:

```text
src/core/validate.ts
src/core/cin.ts
src/core/llpin.ts
src/core/reference.ts
```

Keeping business logic separate from React makes it possible to test the validator without loading a webpage.

## 4.6 Database

A database stores and retrieves persistent information.

A database would be useful if we needed to store:

- User accounts.
- Saved validation histories.
- Verified registry records.
- Frequently changing reference datasets.
- Shared customer records.

Our current reference tables are small and change relatively infrequently.

A JavaScript object is sufficient.

```ts
{
  MH: 'Maharashtra',
  KA: 'Karnataka',
  DL: 'Delhi'
}
```

The application can retrieve a label directly:

```ts
jurisdictions['MH']
```

Result:

```text
Maharashtra
```

Introducing a database would add infrastructure and maintenance without supplying additional authoritative information by itself.

## 4.7 Hosting server versus development server

| Concept | Your implementation |
|---|---|
| Development server | Vite on your laptop |
| Hosting server | Vercel's infrastructure |
| Production build | Generated `dist/` files |
| Backend application server | None |
| Database server | None |

When you run the local development server, Vite helps you develop the application.

Vercel makes the finished application available on the internet.

## 4.8 How multiple users can use the application

Imagine three users open your website simultaneously.

```mermaid
flowchart TD
    A[Vercel] --> B[User A browser]
    A --> C[User B browser]
    A --> D[User C browser]

    B --> E[User A validates 50 entries]
    C --> F[User B validates 500 entries]
    D --> G[User C validates 10000 entries]
```

Each browser receives its own application instance.

Each instance maintains its own:

- Input.
- React state.
- Results.
- Pagination.
- Validation processing.

The users' identifiers are not shared through your application.

## 4.9 Privacy

The application does not intentionally:

- Upload submitted text.
- Save identifiers in a database.
- Save validation history in local storage.
- Place identifiers in URL parameters.
- Log submitted identifiers to the console.

The Playwright privacy test checks several of these behaviours directly.

Normal website requests still reach the hosting provider when the page loads. Browser extensions, device clipboard history and other software operate outside the application's control.

## 4.10 What happens on refresh?

React state is held in memory.

When the application starts, the textarea state is initialized with:

```tsx
useState('')
```

Refreshing creates a new application instance, initializing the application state again.

Your browser test verifies that the field is empty after reloading.

## 4.11 What happens if the internet disconnects?

If the required application assets have already loaded, validation can continue because the rules and mappings are available locally.

However:

- A fresh navigation may fail.
- Refreshing offline is not guaranteed.
- The project has no dedicated service worker or offline installation mechanism.

It is locally processing software delivered through a website.

## 4.12 When would we need a backend?

| New requirement | Why a backend would help |
|---|---|
| Authoritative MCA verification | Access authorized external records |
| Login and individual accounts | Authenticate users |
| Saved validation history | Persist user-specific data |
| Shared reporting | Make results available across devices |
| Private API credentials | Keep secrets away from browser code |
| Large, changing registry data | Maintain centrally updated data |
| Central audit records | Record application activity |

**Self-assessment**

1. Where does `validateBatch()` execute when someone uses the live website?
2. Why can two users validate different lists independently?
3. Would adding a database automatically establish that a CIN is genuine?

---

# Chapter 5 — Folder structure and file responsibilities

## 5.1 Actual tracked repository structure

```text
cin-checker/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── bench/
│   └── validate.ts
│
├── docs/
│   └── images/
│       ├── mixed-desktop.png
│       └── mixed-mobile.png
│
├── e2e/
│   ├── browser.ts
│   ├── checker.e2e.ts
│   └── clipboard.e2e.ts
│
├── public/
│   └── identifier.svg
│
├── src/
│   ├── core/
│   │   ├── cin.ts
│   │   ├── llpin.ts
│   │   ├── reference.ts
│   │   ├── types.ts
│   │   ├── validate.ts
│   │   └── validate.test.ts
│   │
│   ├── App.tsx
│   ├── Icon.tsx
│   ├── Results.tsx
│   ├── Results.test.tsx
│   ├── main.tsx
│   └── style.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.ts
├── README.md
├── REFERENCES.md
└── tsconfig.json
```

Your local workspace additionally contains directories such as `node_modules`, `dist`, `reports`, `tmp` and `test-results`.

These are development or generated materials outside the tracked application structure.

The `ai-chats` directory has been left untouched.

## 5.2 Important file overview

The following table combines responsibility, inputs, outputs, dependencies, removal consequences and modification situations.

| File | Responsibility and data flow | Removal consequence | Modify when |
|---|---|---|---|
| [package.json](C:/Users/admin/Desktop/cin-checker/package.json) | Defines dependencies and commands used by npm and CI | Normal installation and scripts break | Adding dependencies or scripts |
| [package-lock.json](C:/Users/admin/Desktop/cin-checker/package-lock.json) | Records resolved packages for npm installations | `npm ci` cannot reproduce the installation | Normally updated by npm |
| [index.html](C:/Users/admin/Desktop/cin-checker/index.html) | Supplies page structure and root element to Vite and React | Main entry page disappears | Changing title, icon or metadata |
| [tsconfig.json](C:/Users/admin/Desktop/cin-checker/tsconfig.json) | Provides TypeScript checking rules | Existing type-check setup breaks | Adjusting compiler settings |
| [playwright.config.ts](C:/Users/admin/Desktop/cin-checker/playwright.config.ts) | Defines browser projects, server and test discovery | Existing browser workflow loses configuration | Adding browsers or changing test settings |
| [.gitignore](C:/Users/admin/Desktop/cin-checker/.gitignore) | Tells Git which untracked files to ignore | Generated and private files may appear as candidates for staging | Adding excluded directories or file patterns |
| [main.tsx](C:/Users/admin/Desktop/cin-checker/src/main.tsx) | Finds HTML root and renders App | React does not start | Changing application initialization |
| [App.tsx](C:/Users/admin/Desktop/cin-checker/src/App.tsx) | Receives user input and returns the main interface | Application interface breaks | Changing input controls or application state |
| [Results.tsx](C:/Users/admin/Desktop/cin-checker/src/Results.tsx) | Receives batch and page offset, produces result rows | Results cannot render | Adding columns, filters or pagination changes |
| [Icon.tsx](C:/Users/admin/Desktop/cin-checker/src/Icon.tsx) | Receives an icon name and returns SVG | Existing imports and icons break | Adding an interface icon |
| [style.css](C:/Users/admin/Desktop/cin-checker/src/style.css) | Supplies visual and responsive rules | Import breaks until removed, interface loses styling | Changing colours, sizing or layouts |
| [types.ts](C:/Users/admin/Desktop/cin-checker/src/core/types.ts) | Defines shared result structures and status labels | Type imports and status rendering break | Changing the result data model |
| [reference.ts](C:/Users/admin/Desktop/cin-checker/src/core/reference.ts) | Supplies lookup dictionaries to `readCin` | Company code interpretation breaks | Updating recognized codes |
| [validate.ts](C:/Users/admin/Desktop/cin-checker/src/core/validate.ts) | Receives text and returns the complete batch | Main validation operation unavailable | Changing normalization, detection or summaries |
| [cin.ts](C:/Users/admin/Desktop/cin-checker/src/core/cin.ts) | Receives an aligned CIN and collects company details and diagnostics | CIN validation breaks | Changing company-specific rules |
| [llpin.ts](C:/Users/admin/Desktop/cin-checker/src/core/llpin.ts) | Receives an LLPIN candidate and returns its details | LLPIN validation breaks | Changing partnership-specific rules |
| [validate.test.ts](C:/Users/admin/Desktop/cin-checker/src/core/validate.test.ts) | Tests engine outputs against expected values | Engine regression coverage disappears | Adding validation cases |
| [Results.test.tsx](C:/Users/admin/Desktop/cin-checker/src/Results.test.tsx) | Converts engine results into test HTML | Rendering regression coverage disappears | Changing displayed information |
| [browser.ts](C:/Users/admin/Desktop/cin-checker/e2e/browser.ts) | Extends Playwright with browser-error monitoring | Browser suites lose their shared fixture | Changing browser error detection |
| [checker.e2e.ts](C:/Users/admin/Desktop/cin-checker/e2e/checker.e2e.ts) | Exercises application behaviour in three browser engines | Main cross-browser verification disappears | Changing workflows or layouts |
| [clipboard.e2e.ts](C:/Users/admin/Desktop/cin-checker/e2e/clipboard.e2e.ts) | Exercises native paste, Undo, Redo and 10,000 entries | Clipboard and large-batch coverage disappears | Changing input editing or pagination |
| [bench/validate.ts](C:/Users/admin/Desktop/cin-checker/bench/validate.ts) | Generates input and prints median validation times | Benchmark command fails | Measuring optimization changes |
| [ci.yml](C:/Users/admin/Desktop/cin-checker/.github/workflows/ci.yml) | Instructs GitHub Actions to install and verify the project | Automatic CI verification stops | Changing continuous integration |
| [identifier.svg](C:/Users/admin/Desktop/cin-checker/public/identifier.svg) | Provides browser tab icon | Favicon request fails | Changing branding |
| `docs/images/*.png` | Supplies README interface screenshots | README images disappear | Updating documentation visuals |
| [README.md](C:/Users/admin/Desktop/cin-checker/README.md) | Explains setup, usage and architecture | Repository becomes harder to evaluate | Changing usage or setup |
| [REFERENCES.md](C:/Users/admin/Desktop/cin-checker/REFERENCES.md) | Documents field meanings, sources and policy decisions | Important evidence and reasoning are lost | Changing reference rules |

## 5.3 Understanding file extensions

| Extension | Meaning |
|---|---|
| `.ts` | TypeScript |
| `.tsx` | TypeScript containing React JSX |
| `.css` | Stylesheet |
| `.html` | Webpage structure |
| `.json` | Structured configuration data |
| `.yml` | YAML configuration |
| `.md` | Markdown documentation |
| `.svg` | Scalable vector image |
| `.png` | Raster image |

## 5.4 Why there are no custom Vite and ESLint files

You should be prepared for an interviewer to ask about configuration files.

There is no:

```text
vite.config.ts
eslint.config.js
```

Vite works with its defaults, and this project uses Oxlint through its command-line script.

You do not need a separate configuration file for every installed tool.

## 5.5 Most important five files to remember

If you only have time to understand five implementation files first, prioritize:

1. `src/App.tsx`
2. `src/core/validate.ts`
3. `src/core/cin.ts`
4. `src/core/llpin.ts`
5. `src/Results.tsx`

Then study `reference.ts`, `types.ts` and `style.css`.

These files collectively explain almost all observable application behaviour.

**Self-assessment**

1. Where would you change a jurisdiction name?
2. Which file decides whether a row is valid or needs review?
3. Which file determines how many results appear on one page?

---

# Chapter 6 — Understanding the actual execution flow

This chapter follows the application from startup to displayed results.

## 6.1 Step 1 — The browser opens `index.html`

[Open index.html](C:/Users/admin/Desktop/cin-checker/index.html)

The important source lines are:

```html
<div id="root"></div>
<script type="module" src="/src/main.tsx"></script>
```

The first line creates an empty container.

The second identifies the application entry module during development and building.

In production, Vite replaces the source reference with the generated JavaScript bundle.

The browser does not execute your raw TSX source directly from the deployed site.

## 6.2 Step 2 — `main.tsx` starts React

[Open main.tsx](C:/Users/admin/Desktop/cin-checker/src/main.tsx), lines 1–7.

```tsx
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './style.css'

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')
createRoot(root).render(<App />)
```

### Explanation

`import` makes functionality from another module available.

```ts
document.getElementById('root')
```

Finds the empty HTML container.

```ts
if (!root)
```

Checks whether the required container is missing.

```ts
throw new Error(...)
```

Stops initialization with a clear explanation if the HTML structure is incorrect.

```tsx
createRoot(root).render(<App />)
```

Starts the React application.

### Input and output

| Input | Output |
|---|---|
| Existing HTML root element | Interactive application mounted inside it |

## 6.3 Step 3 — React runs `App()`

[Open App.tsx](C:/Users/admin/Desktop/cin-checker/src/App.tsx), starting at line 9.

```tsx
export function App() {
```

A function is a reusable block of instructions.

A React component is a function that returns a description of the interface.

`export` allows `main.tsx` to import this component.

## 6.4 Understanding React state

The important declarations are:

```tsx
const input = useRef<HTMLTextAreaElement>(null)
const [text, setText] = useState('')
const redo = useRef('')
const [batch, setBatch] =
  useState<ReturnType<typeof validateBatch>>()
const [start, setStart] = useState(0)
```

React state is information that React remembers between renders.

A render is React executing a component to determine what the interface should currently display.

| Variable | Initial value | Purpose |
|---|---|---|
| `text` | `''` | Current textarea contents |
| `batch` | `undefined` | Current validation results |
| `start` | `0` | Index of first result on the page |
| `input` | `null` initially | Reference to the textarea |
| `redo` | `''` | Temporary previous value for Redo handling |

### `useState`

```tsx
const [text, setText] = useState('')
```

This creates two things.

- `text` contains the remembered current value.
- `setText` asks React to update that value.

For example:

```tsx
setText('AAA-1234')
```

React schedules an update and renders the new interface.

### `useRef`

A ref stores information between renders without automatically causing a render when its `.current` value changes.

The application uses refs to:

- Focus the textarea.
- Remember a previous Undo value.
- Focus and scroll to the results heading.

These are the two React hooks used by the application.

There is no unnecessary `useEffect`, `useMemo` or external state-management library.

## 6.5 Understanding the textarea

In `App.tsx`, around lines 52–62:

```tsx
<textarea
  id="ids"
  ref={input}
  rows={6}
  value={text}
  spellCheck={false}
  onChange={event =>
    edit(
      event.target.value,
      (event.nativeEvent as InputEvent).inputType
    )
  }
/>
```

The actual element includes additional attributes and keyboard handling.

This is called a **controlled textarea** because React state controls its displayed value.

When someone types:

```text
AAA
```

the browser fires an input event.

The event contains the new text.

```ts
event.target.value
```

returns:

```text
AAA
```

That value is passed to `edit()`.

## 6.6 The `edit()` function

`App.tsx`, lines 18–25.

```tsx
function edit(next: string, inputType?: string) {
  if (inputType === 'historyRedo' && !next)
    next = redo.current

  redo.current = inputType === 'historyUndo' ? text : ''

  setText(next)
  setBatch(undefined)
}
```

### Parameters

| Parameter | Meaning |
|---|---|
| `next` | New textarea contents |
| `inputType` | Optional description of the browser editing operation |

### Return value

It does not return calculated data. It updates React state and a ref.

### Example

Suppose the user has validated:

```text
AAA-1234
```

They change it to:

```text
AAA-1235
```

The important operations become:

```tsx
setText('AAA-1235')
setBatch(undefined)
```

The old results disappear.

### Why?

Otherwise, the interface could display results calculated for an identifier that is no longer present.

The Undo and Redo code addresses a separate Chromium editing issue explained in Chapter 14.

## 6.7 The `replaceInput()` function

`App.tsx`, lines 27–30.

```tsx
function replaceInput(value: string) {
  edit(value)
  input.current?.focus()
}
```

This function is used by **Try sample** and **Clear**.

### Example

```tsx
replaceInput('')
```

- Clears the text.
- Removes existing results.
- Returns keyboard focus to the textarea.

The `?.` operator is called optional chaining.

It calls `focus()` only when `input.current` exists.

## 6.8 The sample button

The sample is constructed from an array.

```tsx
const sample = [
  'L17110MH1973PLC019786',
  'AAA-1234',
  'U72900KA2020PTC123456',
  'AAA1234',
  'U12345ZZ2020PTC123456'
].join('\n')
```

An **array** is an ordered collection of values.

`.join('\n')` combines the array entries into one string with a newline between them.

The button condition is:

```tsx
!text.trim()
```

This is true when the field is empty or contains only surrounding whitespace.

Consequently, the sample button disappears once meaningful text exists.

## 6.9 The Check button

The form includes:

```tsx
<form onSubmit={event => {
  event.preventDefault()
  check()
}}>
```

Normally, submitting an HTML form can navigate or reload the page.

`preventDefault()` stops that default action.

The application then invokes `check()` locally.

## 6.10 Keyboard shortcuts

The textarea checks:

```tsx
if (event.key === 'Enter' &&
    (event.ctrlKey || event.metaKey)) {
  event.preventDefault()
  check()
}
```

| Key combination | Behaviour |
|---|---|
| Enter | Insert a new line |
| Ctrl + Enter | Validate |
| Command + Enter | Validate |
| Tab | Move keyboard focus |
| Ctrl/Command + Z | Native Undo |
| Platform Redo shortcut | Native Redo with app correction |

`||` means logical OR.

The condition succeeds when the user presses Enter together with either supported modifier.

## 6.11 The `check()` function

`App.tsx`, lines 32–37.

```tsx
function check() {
  const checked = validateBatch(text)
  setBatch(checked)
  setStart(0)

  if (!checked.summary.total)
    input.current?.focus()
}
```

This is the connection between the React interface and the validation engine.

### Example input

```text
AAA-1234
AAA1234
```

### Simplified result

```ts
{
  results: [
    { status: 'valid' },
    { status: 'invalid' }
  ],
  summary: {
    total: 2,
    valid: 1,
    invalid: 1,
    review: 0
  }
}
```

`setBatch(checked)` stores the result.

`setStart(0)` ensures the application begins at the first result.

An empty submission returns focus to the textarea.

## 6.12 Understanding TypeScript objects

An object is a collection of named properties.

For example:

```ts
const summary = {
  total: 7,
  valid: 3,
  invalid: 3,
  review: 1
}
```

You can access a property using:

```ts
summary.valid
```

Result:

```text
3
```

You can also access a property dynamically.

```ts
const status = 'invalid'
summary[status]
```

Result:

```text
3
```

Your validation engine uses dynamic property access when incrementing totals.

## 6.13 Understanding the application's types

[Open types.ts](C:/Users/admin/Desktop/cin-checker/src/core/types.ts).

### Union types

Line 1:

```ts
export type Status = 'valid' | 'invalid' | 'review'
```

A union means a value can belong to one of several permitted possibilities.

The `Details` type, starting at line 22, follows the same idea.

```ts
export type Details =
  | Company
  | { entity: 'LLP', series: string, serial: string }
  | { entity: 'Unknown' }
```

The result can contain company details, LLP details or an unknown entity.

The `entity` property helps TypeScript determine which fields are available.

This is commonly called a discriminated union.

### Result structure

```ts
export type Result = {
  original: string
  normalized: string
  line: number
  status: Status
  errors: string[]
  warnings: string[]
  details: Details
}
```

`string[]` means an array of strings.

For example:

```ts
errors: [
  'Incorporation year cannot be 0000.'
]
```

### Types versus interfaces

An interface describes the expected shape of an object.

TypeScript type aliases can also describe object shapes and additionally express unions.

This project uses `type` declarations for its application data structures.

### `Record`

```ts
export type Summary =
  Record<Status | 'total', number>
```

This requires numeric values for:

```text
valid
invalid
review
total
```

It helps ensure that no summary field is forgotten.

## 6.14 Conditional rendering

Near the bottom of `App.tsx`:

```tsx
{batch && batch.summary.total > 0
  ? <Results batch={batch} start={start} onPage={setStart} />
  : <section className="guide">
      ...
    </section>}
```

The middle `?` and `:` form a conditional expression.

If there is a non-empty batch, React displays the results.

Otherwise, it displays the format guide.

## 6.15 React props

Props are values passed from one component to another.

```tsx
<Results
  batch={batch}
  start={start}
  onPage={setStart}
/>
```

Here:

- `batch` supplies the validation data.
- `start` supplies the current offset.
- `onPage` supplies a function that changes the offset.

The child component can request a page change while `App` retains ownership of the state.

## 6.16 The `Results()` component

[Open Results.tsx](C:/Users/admin/Desktop/cin-checker/src/Results.tsx), starting at line 53.

```tsx
export function Results({ batch, start, onPage }: ResultsProps) {
  const { results, summary } = batch
  const title = useRef<HTMLHeadingElement>(null)
  const end = Math.min(start + size, summary.total)
```

The curly braces extract properties from an object. This is called destructuring.

Instead of repeatedly writing:

```ts
batch.results
batch.summary
```

the code can use:

```ts
results
summary
```

`Math.min()` selects the smaller number.

If there are 27 entries and the page starts at index 25:

```ts
Math.min(25 + 25, 27)
```

returns `27`.

This prevents the last page from claiming there are more results than actually exist.

## 6.17 Pagination

At line 5:

```ts
const size = 25
```

At line 72:

```tsx
{results.slice(start, end).map(
  result => <Row result={result} key={result.line} />
)}
```

Two important array operations appear here.

### `.slice()`

Returns part of an array.

```ts
results.slice(0, 25)
```

Returns indexes 0 through 24.

### `.map()`

Transforms each selected result into a React component.

```tsx
result => <Row result={result} />
```

The original physical line number becomes the React key, keeping duplicate identifiers distinguishable.

### Example pagination

For 60 results:

| Page | `start` | `end` | Displayed result positions |
|---|---:|---:|---|
| 1 | 0 | 25 | 1–25 |
| 2 | 25 | 50 | 26–50 |
| 3 | 50 | 60 | 51–60 |

The original source line numbers can differ if blank lines were skipped.

## 6.18 The `navigate()` function

`Results.tsx`, lines 57–61.

```tsx
function navigate(next: number) {
  onPage(next)
  title.current?.focus()
  title.current?.scrollIntoView({ block: 'start' })
}
```

It:

1. Changes the page offset.
2. Moves focus to the results heading.
3. Scrolls the results heading into view.

This helps keyboard users understand where the new page begins.

## 6.19 The `Row()` component

`Results.tsx`, starting at line 16.

```tsx
const company =
  details.entity === 'Company' ? details : undefined

const llp = details.entity === 'LLP'

const display =
  status === 'invalid' ? original : normalized

const messages = [...errors, ...warnings]
```

This determines:

- Whether company details are available.
- Whether the result represents an LLP.
- Which text should be displayed.
- Which messages should appear.

The spread syntax `...` combines the two arrays.

Errors appear first, followed by warnings.

Invalid identifiers display their original text so the user can inspect the actual mistake.

Valid and review entries display normalized text.

**Self-assessment**

1. Why does editing the textarea remove old results?
2. Why is the pagination offset stored in `App`?
3. What is the difference between a component's state and its props?

---

# Chapter 7 — Complete CIN validation walkthrough

## 7.1 CIN validation workflow

```mermaid
flowchart TD
    A[Normalized input] --> B{Recognizable CIN structure}
    B -->|No| C[Consider LLPIN or Unknown]
    B -->|Yes| D{21 aligned characters}
    D -->|No| E[Length error]
    D -->|Yes| F[readCin]
    F --> G[Extract six fields]
    G --> H[Check listing]
    H --> I[Check industry]
    I --> J[Check jurisdiction]
    J --> K[Check year]
    K --> L[Check classification]
    L --> M[Check registration number]
    M --> N{Any errors}
    N -->|Yes| O[Invalid]
    N -->|No| P{Any warnings}
    P -->|Yes| Q[Needs review]
    P -->|No| R[Valid format]
```

## 7.2 Start with the supplied example

```text
L17110MH1973PLC019786
```

The initial call is:

```ts
validateBatch('L17110MH1973PLC019786')
```

The validator:

1. Splits the text.
2. Trims surrounding whitespace.
3. Normalizes lowercase ASCII letters.
4. Creates empty error and warning arrays.
5. Calls `interpret()`.

## 7.3 How the application recognizes a CIN

[Open validate.ts](C:/Users/admin/Desktop/cin-checker/src/core/validate.ts), around lines 22–26.

```ts
const looksLikeCin = value.length >= 12 && (
  /^[LU][0-9]{4}/.test(value) ||
  /[A-Z]{2}[0-9]{4}[A-Z]{3}/.test(
    value.slice(5, 16)
  ) ||
  /[A-Z]{3}[0-9]{5,6}$/.test(value)
)
```

This is deliberately a flexible detection step.

It looks for recognizable evidence of a CIN in the beginning, middle or end.

### Why use multiple clues?

A user might accidentally damage the first character.

Consider:

```text
X17110MH1973PLC019786
```

The first character is incorrect, but the rest is recognizable.

We want the checker to explain the listing error instead of responding with a generic unknown identifier message.

**Detection asks which format the user probably attempted. Validation checks whether the attempted format satisfies its rules.**

Those are separate decisions.

## 7.4 Understanding regular expressions

A regular expression, frequently called a regex, describes a text pattern.

Example:

```ts
/^[0-9]{5}$/
```

| Symbol | Meaning |
|---|---|
| `/.../` | Regular expression |
| `^` | Beginning of text |
| `[0-9]` | One ASCII digit |
| `{5}` | Exactly five repetitions |
| `$` | End of text |

Examples:

```ts
/^[0-9]{5}$/.test('17110')
```

Returns:

```ts
true
```

```ts
/^[0-9]{5}$/.test('17A10')
```

Returns:

```ts
false
```

Your project uses several small expressions because they make field-specific errors possible.

## 7.5 Calling `readCin()`

[Open cin.ts](C:/Users/admin/Desktop/cin-checker/src/core/cin.ts), starting at line 5.

```ts
export function readCin(
  value: string,
  year: number,
  errors: string[],
  warnings: string[]
): Company
```

### Parameters

| Parameter | Meaning |
|---|---|
| `value` | Normalized 21-character CIN candidate |
| `year` | Maximum permitted incorporation year |
| `errors` | Array into which definite errors are added |
| `warnings` | Array into which uncertain interpretations are added |

### Return value

A `Company` object containing extracted fields and available interpretations.

The arrays are shared with the caller, so adding a message inside `readCin()` makes it available to `validateBatch()`.

## 7.6 Understanding string indexing

Humans normally count positions from 1.

JavaScript string indexing starts from 0.

```text
Character   L  1  7  1  1  0  M  H  1  9  7  3  P  L  C  0  1  9  7  8  6
Index       0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20
Position    1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21
```

The implementation extracts the fields using:

```ts
const listingCode = value.charAt(0)
const industryCode = value.slice(1, 6)
const jurisdictionCode = value.slice(6, 8)
const incorporationYear = value.slice(8, 12)
const classificationCode = value.slice(12, 15)
const registrationNumber = value.slice(15)
```

The second argument of `slice` is excluded.

For example:

```ts
value.slice(6, 8)
```

includes indexes 6 and 7.

It returns:

```text
MH
```

## 7.7 Six components in detail

| Position | Extracted value | Code | Validation | Interpretation |
|---|---|---|---|---|
| 1 | `L` | `charAt(0)` | Recognized listing code | Listed |
| 2–6 | `17110` | `slice(1,6)` | Five digits | Industry code |
| 7–8 | `MH` | `slice(6,8)` | Two letters and reference lookup | Maharashtra |
| 9–12 | `1973` | `slice(8,12)` | Four digits, nonzero, no later than reference year | 1973 |
| 13–15 | `PLC` | `slice(12,15)` | Three letters and reference lookup | Public limited company |
| 16–21 | `019786` | `slice(15)` | Six digits | Registration number |

### Component 1 — Listing

```ts
const listingStatus = listing[listingCode]
```

In `reference.ts`:

```ts
export const listing: Labels = {
  L: 'Listed',
  U: 'Unlisted'
}
```

Therefore:

```ts
listing['L']
```

returns:

```text
Listed
```

If the lookup fails:

```ts
if (!listingStatus)
  errors.push('Position 1 must be L (listed) or U (unlisted).')
```

The listing indicator has a definite accepted set in the application's rules.

### Component 2 — Industry

```ts
if (!/^[0-9]{5}$/.test(industryCode)) {
  errors.push(
    'Industry code (positions 2–6) must contain five digits.'
  )
}
```

The exact example passes because `17110` contains five digits.

The engine retains the code as text. It does not assign a business activity description.

### Component 3 — Jurisdiction

```ts
const jurisdiction =
  jurisdictions[jurisdictionCode] ??
  provisional[jurisdictionCode]
```

`??` is the nullish coalescing operator.

The application first tries the recognized dictionary. If no value is available, it tries the provisional dictionary.

For `MH`:

```ts
jurisdictions['MH']
```

returns:

```text
Maharashtra
```

There are three possibilities.

| Input | Outcome |
|---|---|
| `MH` | Recognized Maharashtra |
| `ZZ` | Structurally acceptable, unrecognized code warning |
| `M1` | Invalid field containing a digit |

### Component 4 — Incorporation year

The implementation checks:

```ts
if (!/^[0-9]{4}$/.test(incorporationYear)) {
  // Four-digit requirement
} else if (incorporationYear === '0000') {
  // Zero-year error
} else if (Number(incorporationYear) > year) {
  // Future-year error
}
```

For `1973`:

- Four digits pass.
- It is not `0000`.
- It is earlier than the current reference year.

The output retains the string `"1973"`.

`Number()` is used for comparison.

### Component 5 — Company classification

```ts
const companyType = classifications[classificationCode]
```

For `PLC`:

```ts
classifications['PLC']
```

returns:

```text
Public limited company
```

The classification is separate from the listing field.

A public limited company can have an unlisted indicator.

### Component 6 — Registration number

```ts
if (!/^[0-9]{6}$/.test(registrationNumber)) {
  errors.push(
    'Registration number (positions 16–21) must contain six digits.'
  )
}
```

`019786` contains six digits.

It must remain a string.

Converting it to a number would produce:

```text
19786
```

The leading zero would disappear.

Identifiers are labels, even when their characters are numeric.

## 7.8 Intermediate data structure

After extraction:

```ts
{
  listingCode: 'L',
  industryCode: '17110',
  jurisdictionCode: 'MH',
  incorporationYear: '1973',
  classificationCode: 'PLC',
  registrationNumber: '019786'
}
```

After reference lookups:

```ts
{
  listingStatus: 'Listed',
  jurisdiction: 'Maharashtra',
  companyType: 'Public limited company'
}
```

Diagnostics:

```ts
errors = []
warnings = []
```

## 7.9 Final structured result

The following represents the actual result shape, consistent with the full-object assertion in `validate.test.ts`.

```ts
{
  results: [
    {
      line: 1,
      original: 'L17110MH1973PLC019786',
      normalized: 'L17110MH1973PLC019786',
      status: 'valid',
      errors: [],
      warnings: [],
      details: {
        entity: 'Company',
        listingCode: 'L',
        listingStatus: 'Listed',
        industryCode: '17110',
        jurisdictionCode: 'MH',
        jurisdiction: 'Maharashtra',
        incorporationYear: '1973',
        classificationCode: 'PLC',
        companyType: 'Public limited company',
        registrationNumber: '019786'
      }
    }
  ],
  summary: {
    total: 1,
    valid: 1,
    invalid: 0,
    review: 0
  }
}
```

## 7.10 How the interface displays this

`Results.tsx` selects:

```tsx
<td data-label="Listing">
  {company.listingStatus}
</td>
```

It similarly accesses the jurisdiction, year and company type.

The user sees:

| Field | Display |
|---|---|
| Status | Valid format |
| Entity | Company |
| Listing | Listed |
| Jurisdiction | Maharashtra |
| Year | 1973 |
| Company type | Public limited company |

The industry code and registration number remain available internally.

## 7.11 Invalid CIN walkthrough

Now consider:

```text
X12A45ZZ0000XYZ12B456
```

Split it into fields:

```text
X | 12A45 | ZZ | 0000 | XYZ | 12B456
```

The middle contains recognizable CIN structure, so it reaches `readCin()`.

| Component | Value | Problem | Type |
|---|---|---|---|
| Listing | `X` | Unsupported listing indicator | Error |
| Industry | `12A45` | Contains `A` | Error |
| Jurisdiction | `ZZ` | Unknown jurisdiction | Warning |
| Year | `0000` | Zero year | Error |
| Classification | `XYZ` | Unknown classification | Warning |
| Registration | `12B456` | Contains `B` | Error |

The diagnostic arrays become:

```ts
errors = [
  'Position 1 must be L (listed) or U (unlisted).',
  'Industry code (positions 2–6) must contain five digits.',
  'Incorporation year cannot be 0000.',
  'Registration number (positions 16–21) must contain six digits.'
]
```

```ts
warnings = [
  'Unrecognised jurisdiction code "ZZ" at positions 7–8.',
  'Unrecognised company classification "XYZ" at positions 13–15.'
]
```

The engine still extracts:

```ts
{
  entity: 'Company',
  listingCode: 'X',
  listingStatus: undefined,
  industryCode: '12A45',
  jurisdictionCode: 'ZZ',
  jurisdiction: undefined,
  incorporationYear: '0000',
  classificationCode: 'XYZ',
  companyType: undefined,
  registrationNumber: '12B456'
}
```

The result is definitively invalid.

The interface shows the original identifier, all six messages and unavailable company details.

## 7.12 Why errors take precedence

The final status is calculated using:

```ts
const status = errors.length
  ? 'invalid'
  : warnings.length
    ? 'review'
    : 'valid'
```

| Errors | Warnings | Status |
|---:|---:|---|
| 0 | 0 | Valid |
| 0 | 1 or more | Review |
| 1 or more | 0 | Invalid |
| 1 or more | 1 or more | Invalid |

An unknown mapping cannot cancel a definite structural failure.

The four errors prove the identifier fails the implemented format rules, even if better reference data eventually resolves the two warnings.

**Self-assessment**

1. Why does `slice(12, 15)` extract exactly three characters?
2. Why is `ZZ` treated differently from `M1`?
3. Why do the registration number and year remain strings in the returned object?

---

# Chapter 8 — Complete LLPIN validation walkthrough

## 8.1 Expected structure

```text
AAA-1234
```

| Position | Expected value |
|---|---|
| 1–3 | Three ASCII letters |
| 4 | Standard hyphen |
| 5–8 | Four ASCII digits |

ASCII letters here mean English letters A through Z after normalization.

ASCII digits mean `0` through `9`.

## 8.2 LLPIN validation workflow

```mermaid
flowchart TD
    A[Identifier candidate] --> B{Contains a letter}
    B -->|No| C[Unknown]
    B -->|Yes| D{Looks like an LLPIN}
    D -->|No| C
    D -->|Yes| E[readLlpin]
    E --> F{Missing standard hyphen pattern}
    F -->|Yes| G[Missing hyphen error]
    F -->|No| H{Hyphen position and length acceptable}
    H -->|No| I[Structure error]
    H -->|Yes| J[Extract series and serial]
    J --> K[Validate letters separator and digits]
    K --> L{Errors present}
    L -->|Yes| M[Invalid]
    L -->|No| N[Valid LLP]
```

## 8.3 Detection

The relevant part of `interpret()` is:

```ts
/[A-Z]/.test(value) && (
  /^[A-Z0-9]{1,5}-/.test(value) ||
  /^[A-Z]{3}[0-9]{3,5}$/.test(value) ||
  /^[A-Z]{3}.[0-9]{4}$/.test(value)
)
```

It checks that some alphabetic evidence exists and that the entry resembles an LLPIN or a common malformed version.

The patterns are intentionally permissive at this stage.

This allows the application to provide targeted explanations.

## 8.4 The `readLlpin()` function

[Open llpin.ts](C:/Users/admin/Desktop/cin-checker/src/core/llpin.ts), starting at line 3.

```ts
export function readLlpin(
  value: string,
  errors: string[]
): Details
```

### Input

```text
AAA-1234
```

### Step 1 — Find the separator

```ts
const separator = value.indexOf('-')
```

Result:

```ts
3
```

Index 3 is human position 4.

### Step 2 — Check for missing hyphen

```ts
/^[A-Z]{3}[0-9]{4}$/.test(value)
```

This detects cases such as:

```text
AAA1234
```

The supplied valid example already contains a hyphen.

### Step 3 — Check length and alignment

The expected length is eight characters.

```ts
if (errors.length)
  return { entity: 'Unknown' }
```

When fundamental alignment errors exist, the function avoids extracting potentially shifted fields.

### Step 4 — Extract sections

```ts
const series = value.slice(0, 3)
const serial = value.slice(4)
```

Result:

```ts
series = 'AAA'
serial = '1234'
```

### Step 5 — Validate individual sections

```ts
if (!/^[A-Z]{3}$/.test(series))
  errors.push('LLPIN positions 1–3 must contain three letters.')

if (value[3] !== '-')
  errors.push('Use a standard hyphen (-) at LLPIN position 4.')

if (!/^[0-9]{4}$/.test(serial))
  errors.push('LLPIN positions 5–8 must contain four digits.')
```

All checks pass.

### Step 6 — Return details

```ts
return {
  entity: 'LLP',
  series,
  serial
}
```

## 8.5 Complete result

```ts
{
  line: 1,
  original: 'AAA-1234',
  normalized: 'AAA-1234',
  status: 'valid',
  errors: [],
  warnings: [],
  details: {
    entity: 'LLP',
    series: 'AAA',
    serial: '1234'
  }
}
```

The interface displays an explanatory note that state and year are absent and company-specific listing and classification fields do not apply.

## 8.6 All requested LLPIN examples

| Input | Detection | Returned entity | Status | Explanation |
|---|---|---|---|---|
| `AAA-1234` | LLPIN | LLP | Valid | Correct structure |
| `AAA1234` | Malformed LLPIN | Unknown | Invalid | Missing hyphen |
| `AA-1234` | Malformed LLPIN | Unknown | Invalid | Only two letters before separator |
| `AAA-123` | Malformed LLPIN | Unknown | Invalid | Seven characters instead of eight |
| `AAA-12A4` | LLPIN candidate | LLP | Invalid | Serial contains a letter |
| `123-4567` | Unknown | Unknown | Invalid | No alphabetic evidence |
| `AAA-0000` | LLPIN | LLP | Valid | Four permitted digits |

There is a subtle implementation detail here.

`AAA-12A4` has the correct overall alignment. The application can extract `AAA` and `12A4`, identify the attempted entity and report a serial error.

`AA-1234` is structurally misaligned. The function returns `Unknown` before extracting the fields.

The status and entity are separate concepts.

## 8.7 Why accept `AAA-0000`?

The serial meets the four-digit structural requirement.

The implemented reference policy does not establish that all-zero serials must be rejected.

The absence of an authoritative exclusion is important. Adding an invented restriction could incorrectly reject an acceptable format.

## 8.8 Unicode lookalikes

These may appear visually convincing:

```text
AAA–1234
AAA—1234
AAA-１２３４
```

They contain different underlying characters.

The first two use alternative dash characters. The last uses full-width digits.

The checker requires a standard ASCII hyphen and ASCII digits.

It reports the problem instead of silently changing meaningful characters.

**Self-assessment**

1. Why is `123-4567` classified as unknown?
2. Why does `AAA-12A4` still return LLP details?
3. Does `AAA-0000` passing the format check establish that it was issued?

---

# Chapter 9 — Bulk processing and error handling

## 9.1 The exact seven-line batch

```text
L17110MH1973PLC019786
AAA-1234
u72900ka2020ptc123456
AAA1234
X12A45ZZ0000XYZ12B456
U12345ZZ2020PTC123456
123456789012345678901
```

I ran the actual validation engine against this batch during the current verification.

It returned:

```ts
{
  total: 7,
  valid: 3,
  invalid: 3,
  review: 1
}
```

The same batch is independently checked through the browser tests.

## 9.2 The central function

[Open validate.ts](C:/Users/admin/Desktop/cin-checker/src/core/validate.ts), starting at line 58.

```ts
export function validateBatch(
  input: string,
  year = Number(indiaYear.format(new Date()))
) {
```

### Parameters

- `input` is the entire textarea string.
- `year` is an optional reference year.

If no year is supplied, the application determines the current year in India.

Automated tests can pass a fixed year to make their results predictable.

## 9.3 Initialize the results

```ts
const results: Result[] = []

const summary: Summary = {
  total: 0,
  valid: 0,
  invalid: 0,
  review: 0
}
```

Initially, there are no processed entries.

## 9.4 Split the lines

```ts
const lines = input.split(/\r\n?|\n/)
```

Different operating systems and input sources can use different newline representations.

| Representation | Meaning |
|---|---|
| `\n` | Line feed |
| `\r\n` | Carriage return followed by line feed |
| `\r` | Carriage return |

The regular expression handles all three.

The result is an array.

```ts
[
  'L17110MH1973PLC019786',
  'AAA-1234',
  'u72900ka2020ptc123456',
  'AAA1234',
  'X12A45ZZ0000XYZ12B456',
  'U12345ZZ2020PTC123456',
  '123456789012345678901'
]
```

## 9.5 Process each line

```ts
for (const [index, original] of lines.entries()) {
```

`.entries()` supplies the array index and its value.

For the first entry:

```ts
index = 0
original = 'L17110MH1973PLC019786'
```

The physical line number is:

```ts
index + 1
```

because users count lines starting at one.

## 9.6 Trim whitespace

```ts
const trimmed = original.trim()
if (!trimmed) continue
```

Example:

```text
   AAA-1234
```

becomes:

```text
AAA-1234
```

`continue` skips the remaining instructions for a blank line and moves to the next iteration.

### Why preserve physical line numbers?

Suppose the input is:

```text
AAA-1234

AAA1234
```

The results show:

```text
Line 1
Line 3
```

This makes locating the incorrect entry easier.

## 9.7 Normalize ASCII letters safely

```ts
const normalized = /\P{ASCII}/u.test(trimmed)
  ? trimmed.replace(/[a-z]+/g, letters => letters.toUpperCase())
  : trimmed.toUpperCase()
```

For:

```text
u72900ka2020ptc123456
```

the normalized result is:

```text
U72900KA2020PTC123456
```

### Why the extra Unicode check?

Some Unicode characters can change into ASCII-looking letters during uppercasing.

For example, the dotless lowercase `ı` can uppercase to `I`.

Automatically accepting that conversion would hide unsupported characters.

The implementation therefore takes additional care when the input contains non-ASCII characters.

It converts lowercase ASCII letters while leaving unsupported characters available for detection.

## 9.8 Create independent diagnostics

For every nonblank line:

```ts
const errors: string[] = []
const warnings: string[] = []
```

Every line receives new arrays.

An error from line 4 cannot accidentally become an error on line 5.

## 9.9 Interpret the identifier

```ts
const details = interpret(
  normalized,
  year,
  errors,
  warnings
)
```

`interpret()` is responsible for deciding which validation path to use.

Its major checks are:

1. Detect multiple identifiers accidentally placed on one line.
2. Reject excessively long entries.
3. Consider recognizable CIN structures.
4. Detect unsupported characters and internal whitespace.
5. Call the CIN reader when appropriate.
6. Otherwise consider the LLPIN reader.
7. Return an unknown result when neither structure is recognizable.

### Multiple identifiers on one line

Example:

```text
AAA-1234 BBB-4567
```

The application identifies this as an input arrangement problem.

```text
Enter one identifier per line.
```

It checks this before its general excessive-length diagnostic.

### Unexpected characters

Example:

```text
L17110 MH1973PLC019786
```

The message identifies internal whitespace at position 7.

The application avoids generating misleading shifted-field errors for this input.

### Excessively long input

For an entry longer than 22 characters, after the combined-identifier check, the validator returns a concise excessive-length diagnostic.

This avoids unnecessary detailed field analysis of an obviously oversized entry.

## 9.10 Assign a status

```ts
const status = errors.length
  ? 'invalid'
  : warnings.length
    ? 'review'
    : 'valid'
```

This produces exactly one category per processed line.

## 9.11 Append the result

```ts
results.push({
  original,
  normalized,
  line: index + 1,
  status,
  details,
  errors,
  warnings
})
```

`.push()` adds an item to the end of an array.

Because the application processes entries in sequence, their order remains unchanged.

## 9.12 Update the summary

```ts
summary.total++
summary[status]++
```

`++` increases a number by one.

If the status is `'review'`:

```ts
summary.review++
```

is effectively performed.

## 9.13 Trace all seven entries

| Line | Interpretation | Errors | Warnings | Result |
|---|---|---:|---:|---|
| 1 | Listed public company, Maharashtra, 1973 | 0 | 0 | Valid |
| 2 | LLP, series AAA, serial 1234 | 0 | 0 | Valid |
| 3 | Unlisted private company, Karnataka, 2020 | 0 | 0 | Valid |
| 4 | Missing LLPIN hyphen | 1 | 0 | Invalid |
| 5 | Recognizable CIN with multiple problems | 4 | 2 | Invalid |
| 6 | Unknown jurisdiction `ZZ` | 0 | 1 | Review |
| 7 | Unrecognized numeric text | 1 | 0 | Invalid |

### Running totals

| After line | Total | Valid | Invalid | Review |
|---|---:|---:|---:|---:|
| 1 | 1 | 1 | 0 | 0 |
| 2 | 2 | 2 | 0 | 0 |
| 3 | 3 | 3 | 0 | 0 |
| 4 | 4 | 3 | 1 | 0 |
| 5 | 5 | 3 | 2 | 0 |
| 6 | 6 | 3 | 2 | 1 |
| 7 | **7** | **3** | **3** | **1** |

A useful invariant is:

```text
total = valid + invalid + review
```

Here:

```text
7 = 3 + 3 + 1
```

An invariant is a condition that should always remain true.

## 9.14 Why introduce Needs review?

A two-category model would force the application to make an unnecessarily confident decision about entries such as:

```text
U12345ZZ2020PTC123456
```

The structure is acceptable.

The mapping for `ZZ` is unavailable.

There are several possible explanations.

- The user made a typing mistake.
- The identifier uses a code missing from our dataset.
- A jurisdiction mapping changed.
- The identifier is invented.

Local validation cannot distinguish those possibilities reliably.

The review category communicates that uncertainty.

This is especially relevant to your AI background. A reliable system should communicate uncertainty when the available evidence cannot support a confident classification.

The checker achieves that using deterministic rules.

## 9.15 Duplicate handling

Input:

```text
AAA-1234
AAA-1234
AAA-1234
```

Output:

```ts
{
  total: 3,
  valid: 3,
  invalid: 0,
  review: 0
}
```

The implementation does not remove duplicates.

This preserves row correspondence with the user's source document.

## 9.16 Why malformed entries do not interrupt the batch

Ordinary malformed inputs are represented as result objects containing errors.

They are expected data conditions.

The engine does not throw an exception merely because an identifier is malformed.

Once the current line receives a result, the loop continues.

This provides isolation between ordinary input errors. An unexpected programming exception or device memory exhaustion could still interrupt processing.

**Self-assessment**

1. Why do we use `index + 1`?
2. Why does the invalid CIN with two warnings count only as invalid?
3. Why do we preserve duplicate identifiers?

---

# Chapter 10 — Domain research and reference data

## 10.1 Where the research is documented

Two files should be studied together.

- [REFERENCES.md](C:/Users/admin/Desktop/cin-checker/REFERENCES.md)
- [src/core/reference.ts](C:/Users/admin/Desktop/cin-checker/src/core/reference.ts)

`REFERENCES.md` explains evidence and interpretation.

`reference.ts` contains the values that the application actually uses.

## 10.2 How the evidence was used

The documented research uses several categories of sources.

| Source category | What it helps establish |
|---|---|
| Government manuals | Field layout and interpretations |
| MCA publications | Examples of issued identifier formats |
| Gazette records | Examples of codes in actual use |
| Regulatory filings | Historical and jurisdiction-specific evidence |
| Secondary guidance | Supplementary mappings where official evidence is incomplete |

For example, I independently checked the [Annual Survey of Industries manual](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=24), which describes CIN structure and classification interpretations.

The project's [FIU FINGate reference](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) supplies another documented interpretation of relevant fields.

Published examples can demonstrate that a code exists without proving the complete universe of permissible codes.

## 10.3 Listing indicators

`reference.ts`, line 4.

```ts
export const listing: Labels = {
  L: 'Listed',
  U: 'Unlisted'
}
```

The implementation treats these as the supported listing indicators.

An unsupported listing indicator produces a definite error.

## 10.4 Recognized jurisdictions

There are 39 recognized jurisdiction mappings in the current implementation.

| Code | Interpretation | Code | Interpretation |
|---|---|---|---|
| AN | Andaman and Nicobar Islands | MH | Maharashtra |
| AP | Andhra Pradesh | ML | Meghalaya |
| AR | Arunachal Pradesh | MN | Manipur |
| AS | Assam | MP | Madhya Pradesh |
| BR | Bihar | MZ | Mizoram |
| CH | Chandigarh | NL | Nagaland |
| CT | Chhattisgarh | OR | Odisha |
| DD | Daman and Diu area | PB | Punjab |
| DN | Dadra and Nagar Haveli area | PN | Maharashtra, Pune jurisdiction |
| DL | Delhi | PY | Puducherry |
| GA | Goa | RJ | Rajasthan |
| GJ | Gujarat | SK | Sikkim |
| HP | Himachal Pradesh | TG | Telangana |
| HR | Haryana | TN | Tamil Nadu |
| JH | Jharkhand | TR | Tripura |
| JK | Jammu and Kashmir | TS | Telangana |
| KA | Karnataka | TZ | Tamil Nadu, Coimbatore jurisdiction |
| KL | Kerala | UP | Uttar Pradesh |
| LD | Lakshadweep | UR | Uttarakhand |
| LH | Ladakh | WB | West Bengal |

The code contains **39 entries**. The table above has 40 cells of mappings if counted by paired positions, but each populated code should be counted directly from the dictionary. In particular, the dictionary includes the separate `PN` and `TZ` registrar jurisdictions alongside ordinary state codes.

The key engineering concept is that a jurisdiction code can represent something more specific than a modern state abbreviation.

### Pune and Coimbatore

The application recognizes:

```ts
PN: 'Maharashtra (Pune jurisdiction)'
TZ: 'Tamil Nadu (Coimbatore jurisdiction)'
```

This is why assuming every Maharashtra company uses only `MH` would be unsafe.

The Coimbatore addition is documented in commit `d68b542` and in the project's reference notes, including a [SEBI-hosted prospectus](https://www.sebi.gov.in/sebi_data/attachdocs/1287469544689.pdf#page=117).

## 10.5 Historical jurisdiction codes

Examples include:

- `OR` for Odisha.
- `UR` for Uttarakhand.
- `DD` for the Daman and Diu area.
- `DN` for the Dadra and Nagar Haveli area.

Political boundaries or names changing does not prove that every historical identifier was rewritten.

The application preserves these historical interpretations.

It also retains both `TG` and `TS` mappings for Telangana.

## 10.6 Provisional mappings

`reference.ts`, lines 22–24.

```ts
export const provisional: Labels = {
  OD: 'Odisha',
  UT: 'Uttarakhand',
  CG: 'Chhattisgarh'
}
```

These mappings provide a possible interpretation while producing a review warning.

| Code | Interpretation | Status consequence |
|---|---|---|
| OD | Odisha | Review |
| UT | Uttarakhand | Review |
| CG | Chhattisgarh | Review |

For example:

```text
U12345OD2020PTC123456
```

can display Odisha while explaining that the mapping is provisional.

## 10.7 Company classifications

`reference.ts`, starting at line 26.

| Code | Application interpretation |
|---|---|
| PLC | Public limited company |
| PTC | Private limited company |
| OPC | One Person Company |
| GOI | Central government company |
| SGC | State government company |
| NPL | Non-profit company under Section 8 or former Section 25 |
| FTC | Private limited subsidiary of a foreign company |
| FLC | Public company, possibly foreign-owned, with conflicting definitions |
| ULL | Public company with unlimited liability |
| ULT | Private company with unlimited liability |
| GAP | Public guarantee or association company |
| GAT | Private guarantee or association company |
| PLN | Nidhi company |

There are 13 implemented classification mappings.

## 10.8 Why FLC receives a warning

The available documents describe `FLC` differently.

The [ASI manual](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=25) associates it with a foreign public company incorporated in India.

The [FIU guidance](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) associates it with financial leasing.

The application therefore contains:

```ts
FLC: 'Public company, possibly foreign-owned (definitions differ)'
```

And a dedicated warning in `cin.ts`:

```ts
else if (classificationCode === 'FLC') {
  warnings.push(
    'FLC has conflicting official definitions for foreign ownership and financial leasing.'
  )
}
```

An interviewer may find this interesting because it demonstrates that you considered conflicting evidence and designed the software to communicate that limitation.

## 10.9 Incorporation year rules

The application accepts:

- Exactly four ASCII digits.
- A value other than `0000`.
- A value no later than the current year in India.

The time-zone formatter is defined in `validate.ts`:

```ts
const indiaYear = new Intl.DateTimeFormat(
  'en-IN',
  {
    timeZone: 'Asia/Kolkata',
    year: 'numeric'
  }
)
```

This avoids using a user's local year when the user is located in another time zone.

The test suite even checks the transition to a new year in India.

### Why no minimum such as 1956?

Historical companies can predate modern corporate legislation.

The documented [MCA historical company list](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) provides evidence relevant to older incorporation dates and leading zeros.

The application accepts `0001` as a structural boundary case because it has no justified stricter lower boundary.

That does not establish that such an incorporation year is historically realistic.

## 10.10 Why avoid arbitrary restrictions?

A developer could invent several additional rules.

- Every registration number must be greater than zero.
- Every industry code must belong to one current industry dictionary.
- Every incorporation year must be after a particular modern date.
- Every company must use an abbreviation matching current geography.

These assumptions could introduce false negatives.

The implemented strategy is to enforce supported structural and plausibility checks and communicate unresolved reference uncertainty.

## 10.11 Where to add a new code

For a recognized company classification:

```text
src/core/reference.ts
    classifications
```

For a recognized jurisdiction:

```text
src/core/reference.ts
    jurisdictions
```

For an uncertain jurisdiction:

```text
src/core/reference.ts
    provisional
```

Also update the corresponding tests and documented evidence.

You normally do not need to change the extraction logic when the new code has the existing expected width.

**Self-assessment**

1. Why should historical jurisdiction codes remain supported?
2. What evidence would justify promoting a provisional mapping?
3. Why is FLC handled differently from PLC?

---

# Chapter 11 — UI, responsive design and accessibility

## 11.1 Existing interface

These are the committed application screenshots used by your README.

### Desktop

![Desktop CIN and LLPIN checker](C:/Users/admin/Desktop/cin-checker/docs/images/mixed-desktop.png)

### Mobile

![Mobile CIN and LLPIN checker](C:/Users/admin/Desktop/cin-checker/docs/images/mixed-mobile.png)

## 11.2 Page structure

The application is organized into:

1. Header and application title.
2. Short purpose description.
3. Input form.
4. Sample-loading action.
5. Textarea.
6. Check and Clear actions.
7. Local-processing explanation.
8. Format guide or results.
9. Summary counters.
10. Results and pagination.

This hierarchy makes the primary task visible immediately.

The user can begin without reading separate instructions.

## 11.3 Colour system

[Open style.css](C:/Users/admin/Desktop/cin-checker/src/style.css), lines 1–10.

```css
:root {
  font: 16px/1.5 "Segoe UI", system-ui, sans-serif;
  color: #101c35;
  background: #f6f8fc;
  --blue: #1d4ed8;
  --muted: #52627b;
  --line: #dce3ee;
  --mono: Consolas, "Liberation Mono", monospace;
}
```

The `--` declarations are CSS custom properties, sometimes called CSS variables.

| Colour | Purpose |
|---|---|
| `#101c35` | Main readable dark text |
| `#f6f8fc` | Light page background |
| `#1d4ed8` | Main action and branding |
| `#52627b` | Secondary explanatory information |
| `#dce3ee` | Borders and separation |

The status colours are defined around lines 76–78.

```css
.valid {
  color: #04734f;
  --tint: #e5f8ef;
}

.invalid {
  color: #ae2727;
  --tint: #fff0f0;
}

.review {
  color: #8c450b;
  --tint: #fff4d6;
}
```

- Green indicates successful validation.
- Red indicates definite problems.
- Amber indicates uncertainty requiring review.

Icons and written labels reinforce the colours.

Users can understand the statuses without relying solely on colour perception.

## 11.4 Typography

The interface uses system fonts such as Segoe UI.

Benefits include:

- No external font-service dependency.
- Familiar appearance.
- Reduced external network requirements.

Identifiers use monospace fonts.

A monospace font gives characters consistent widths, making identifier strings easier to inspect.

## 11.5 Spacing and hierarchy

```css
main {
  padding: 0 24px;
  margin: 60px auto;
  max-width: 1192px;
}
```

`max-width` prevents the content from unnecessarily stretching across a large monitor.

```css
header, form, .guide {
  max-width: 856px;
  margin-inline: auto;
}
```

The input area remains relatively narrow and focused.

The results can occupy a wider area because they contain eight columns.

## 11.6 Desktop layout

The results use a semantic HTML table.

Its headings are defined in `Results.tsx`.

```ts
const headings = [
  'Line',
  'Identifier',
  'Status',
  'Entity',
  'Listing',
  'Jurisdiction',
  'Year',
  'Company type'
]
```

Each result uses its own `<tbody>`.

This allows the identifier row and its associated diagnostic messages to remain grouped.

## 11.7 Responsive design

Responsive design means using the same webpage and adapting its layout to the available screen width.

Your project has three main CSS breakpoints.

| Width | Behaviour |
|---|---|
| Above 1100px | Desktop results table |
| 1100px and below | Stacked result cards |
| 760px and below | Smaller mobile form and two-column summary |
| 365px and below | Additional narrow-screen adjustments |

These breakpoints are implemented at `style.css` lines 99, 114 and 134.

## 11.8 The 1100px breakpoint

```css
@media (max-width: 1100px) {
  table, tbody, tr, td, th {
    display: block;
  }
}
```

The media query applies when the viewport width is at most 1100 CSS pixels.

The table elements become visually stacked blocks.

The individual result groups receive card-like styling.

```css
tbody {
  border-radius: 12px;
  background: white;
  border: 1px solid var(--line);
  padding: 16px;
}
```

There is no separate mobile validation implementation.

The same results are presented in a different arrangement.

## 11.9 How mobile field labels appear

In React:

```tsx
<td data-label="Jurisdiction">
  {company.jurisdiction ?? company.jurisdictionCode}
</td>
```

In CSS:

```css
[data-label]::before {
  content: attr(data-label);
  color: var(--muted);
}
```

CSS retrieves the `data-label` attribute and visually places the label before the value.

This makes the mobile result understandable even when the desktop heading row is visually hidden.

## 11.10 The 760px breakpoint

The code reduces padding and changes several layouts.

```css
@media (max-width: 760px) {
  main {
    margin: 30px auto;
    padding: 0 16px;
  }

  .primary {
    flex: 1;
  }

  small {
    display: none;
  }
}
```

The primary button expands to use available space.

The desktop keyboard shortcut hint is hidden to conserve mobile screen space.

The summary becomes a two-column grid.

## 11.11 The 365px breakpoint

```css
@media (max-width: 365px) {
  h1 {
    font-size: 1.32rem;
  }

  .sample svg, .primary svg {
    display: none;
  }

  nav {
    flex-wrap: wrap;
    font-size: .8rem;
  }
}
```

On especially narrow screens, some decorative icons disappear and navigation can wrap.

This preserves the useful text and controls.

## 11.12 Why no separate mobile application?

Mobile browsers already support:

- HTML.
- CSS.
- JavaScript.
- React.
- Touch interaction.
- Responsive layout.

The required functionality does not depend on a native mobile-only capability.

One responsive web application therefore serves desktop, tablet and mobile users.

Your own physical mobile verification provides additional evidence beyond automated viewport simulation.

## 11.13 Accessibility implementation

Accessibility means designing software so people with different abilities and interaction methods can use it.

Your application includes several meaningful measures.

### Associated label

```tsx
<label htmlFor="ids">
  Enter identifiers
</label>
```

Associated with:

```tsx
<textarea id="ids" />
```

This gives the field an accessible name.

### Input explanation

```tsx
aria-describedby={empty ? 'hint error' : 'hint'}
```

Assistive technologies can associate the hint and applicable error with the textarea.

### Empty submission

```tsx
<p role="alert">
  Enter at least one CIN or LLPIN to check.
</p>
```

A dynamic alert can be announced by assistive technologies.

### Results announcement

```tsx
<div role="status" className="sr">
```

The application supplies an announcement such as:

```text
7 checked. 3 valid, 3 invalid, 1 need review.
```

The `.sr` class visually conceals this additional text while keeping it available to accessibility tools.

### Keyboard focus

```css
:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
```

Keyboard users can see which control is active.

### Button sizes

The base button styling uses:

```css
min-height: 46px;
```

The sample button uses a minimum of 44px.

Browser tests verify that buttons meet the tested minimum height.

### Decorative icons

`Icon.tsx` returns:

```tsx
<svg aria-hidden="true">
```

This prevents decorative icons from adding unnecessary content to screen reader output.

## 11.14 Long identifier expansion

In `Results.tsx`, identifiers longer than 64 characters are abbreviated.

```tsx
display.length <= 64
  ? display
  : display.slice(0, 60) + '…'
```

For longer text, the component provides:

```tsx
<FullInput original={original} />
```

The `FullInput` implementation starts at line 8.

```tsx
function FullInput({ original }: { original: string }) {
  const [open, setOpen] = useState(false)

  return <details
    onToggle={event => setOpen(event.currentTarget.open)}
  >
    <summary>Full input</summary>
    {open && <pre tabIndex={0}>{original}</pre>}
  </details>
}
```

The browser initially avoids creating the full text element.

When the user expands the control, React renders the original input inside a scrollable `<pre>` element.

When the control is collapsed, that element is removed again.

## 11.15 What accessibility tests cannot guarantee

Automated accessibility checks cannot fully establish:

- Whether explanations are understandable.
- Whether every screen reader announces changes naturally.
- Whether keyboard interaction feels comfortable.
- Whether every mobile device behaves identically.
- Whether all users can read and interpret the layout easily.
- Full WCAG compliance.

They identify many detectable problems and support additional manual testing.

**Self-assessment**

1. What changes at 1100px?
2. How does a mobile result receive its visible field labels?
3. Why do status indicators contain both colours and text?

---

# Chapter 12 — Performance and optimization

## 12.1 Understanding the different performance problems

Suppose a user pastes 10,000 identifiers.

Several independent operations must occur.

```mermaid
flowchart LR
    A[Download website] --> B[Insert pasted text]
    B --> C[Validate identifiers]
    C --> D[Create result objects]
    D --> E[Render first 25 results]
    E --> F[View subsequent pages]
```

Optimizing one operation does not automatically optimize the others.

## 12.2 Linear input processing

The validation engine processes each input line sequentially.

```ts
for (const [index, original] of lines.entries()) {
  // Process the current line
}
```

If you roughly double the amount of similar input, you generally expect the validation work to approximately double.

This is called **linear time complexity**.

It is commonly written as:

```text
O(n)
```

A more accurate definition for your application is:

- Let `N` represent the total characters in the input.
- Let `M` represent the number of processed identifiers.

Splitting, normalization and validation require approximately linear work in the amount of supplied text.

For fixed-width identifiers, this is also approximately linear in the number of identifiers.

## 12.3 Direct reference lookups

The application uses:

```ts
jurisdictions[jurisdictionCode]
```

rather than manually looping through all jurisdiction records for every identifier.

Direct object-property access generally provides approximately constant-time lookup.

This is commonly described as:

```text
O(1)
```

for an individual dictionary lookup.

## 12.4 Avoiding repeated validation

The application does not run the complete validator on every typed character.

Typing calls:

```ts
edit(...)
```

Submission calls:

```ts
check()
```

This is important when handling large inputs.

The application also avoids revalidating when someone presses Next or Previous.

Pagination uses the already calculated results.

A repeated explicit Check does run validation again.

## 12.5 Processing versus rendering

Consider 10,000 identifiers.

The engine creates 10,000 structured results.

Rendering 10,000 result groups would require the browser to create and manage a very large number of HTML elements.

Each result can contain:

- Table cells.
- Status badges.
- SVG elements.
- Explanatory messages.
- Additional headings.

The browser would need to calculate positions, styles and screen painting for them.

Instead:

```tsx
results.slice(start, end)
```

limits each page to 25 entries.

| Total identifiers | Processed identifiers | Maximum displayed per page | Pages |
|---:|---:|---:|---:|
| 10 | 10 | 10 | 1 |
| 25 | 25 | 25 | 1 |
| 100 | 100 | 25 | 4 |
| 1,000 | 1,000 | 25 | 40 |
| 10,000 | 10,000 | 25 | 400 |

Processing every entry is necessary to calculate the complete summary.

Displaying every entry simultaneously is unnecessary.

## 12.6 Space complexity

Space complexity describes how memory usage changes as input grows.

Your application holds:

- Textarea contents.
- Split input lines.
- Original and normalized text.
- Result objects.
- Extracted details.
- Error and warning arrays.

Therefore, memory requirements generally grow with input size.

The overall space requirement is approximately:

```text
O(N + M)
```

Pagination reduces displayed HTML elements. It does not remove the underlying 10,000 result objects from memory.

## 12.7 Handling a 100,000-character line

Imagine somebody accidentally pastes a large paragraph into the identifier field.

The validator performs an excessive-length check.

```ts
if (value.length > 22) {
  errors.push(
    `Entry too long (${value.length} characters). Expected a 21-character CIN or an 8-character LLPIN.`
  )
  return unknown
}
```

The application:

- Provides one concise explanation.
- Avoids detailed field diagnostics.
- Continues to later lines.
- Displays an abbreviated version.
- Creates full expanded text only when requested.

The original text still needs to be stored and normalized, so processing cost does not become completely independent of input length.

## 12.8 Native clipboard handling

An earlier implementation manually inserted large pastes to improve insertion speed.

That optimization interfered with editing behaviour.

The current application relies on native browser paste handling and processes subsequent changes through `onChange`.

This preserves important browser features such as selection and Undo.

Paste performance and editing correctness must be considered together.

## 12.9 Avoiding unnecessary dependencies

The application does not require a separate:

- Form framework.
- Data-table package.
- State management framework.
- UI component library.
- HTTP client.
- Icon dependency.
- Backend SDK.

The validation rules use native JavaScript capabilities.

The icons are implemented with SVG paths in `Icon.tsx`.

This reduces the amount of application infrastructure you must understand and maintain.

## 12.10 Production build measurements

The current verified Vite production build generated:

| Asset | Uncompressed | Estimated gzip |
|---|---:|---:|
| HTML | 0.47 kB | 0.30 kB |
| CSS | 6.21 kB | 2.20 kB |
| JavaScript | 230.50 kB | 73.29 kB |
| **Combined listed assets** | **237.18 kB** | **75.79 kB** |

The favicon is additional.

Vite processes modules, optimizes output and generates production assets.

The gzip figures are build estimates. Actual network transfer depends on server compression, caching and connection conditions.

## 12.11 Current verified benchmark

I reran:

```bash
npm run bench
```

### Environment

| Property | Value |
|---|---|
| CPU | Intel Core i7-8665U |
| Processor base description | 1.90GHz |
| Platform | Windows x64 |
| Node.js | 24.13.1 |

### Results

| Batch | Median validation time |
|---|---:|
| 1 identifier | 0.0042 ms |
| 10 identifiers | 0.0199 ms |
| 100 identifiers | 0.1618 ms |
| 1,000 identifiers | 1.6259 ms |
| 10,000 identifiers | **16.3940 ms** |
| One malformed 100,000-character line | **0.1476 ms** |

These are actual results from the current engine benchmark.

### What does the benchmark measure?

[Open bench/validate.ts](C:/Users/admin/Desktop/cin-checker/bench/validate.ts).

The benchmark first performs warm-up calls.

```ts
for (let i = 0; i < 5; i++)
  validateBatch(input)
```

Then it collects 15 timing samples.

It uses:

```ts
performance.now()
```

to measure elapsed time.

The samples are sorted:

```ts
samples.sort((a, b) => a - b)
```

The middle sample is selected.

```ts
samples[7]
```

This is the median of 15 samples.

The median reduces the influence of occasional unusually slow measurements.

## 12.12 Previously recorded production performance

I also inspected the existing production performance log and the measurement code associated with it.

The historical Chrome measurements recorded the following medians over five trials.

| Input | Paste interaction | First Check | Repeated Check | Next page |
|---|---:|---:|---:|---:|
| 1 | 13.27 ms | 28.70 ms | 22.30 ms | — |
| 10 | 15.44 ms | 25.00 ms | 22.70 ms | — |
| 100 | 18.41 ms | 27.80 ms | 11.80 ms | 31.70 ms |
| 1,000 | 37.83 ms | 25.90 ms | 16.40 ms | 31.00 ms |
| 10,000 | **207.59 ms** | **65.00 ms** | **41.10 ms** | **32.40 ms** |
| One 100,000-character entry | 50.10 ms | 35.70 ms | 33.50 ms | — |

The historical log also recorded a first-paint measurement of about 548 ms during that particular production navigation.

These are previous production observations, distinct from today's Node.js benchmark.

## 12.13 Why the browser measurement is higher

| Measurement | Includes |
|---|---|
| Engine benchmark | Validation function execution |
| Paste interaction | Browser editing, keyboard automation and input handling |
| Check interaction | Validation, React updates and browser frame scheduling |
| Rendering | DOM updates, layout and painting |
| Network loading | Downloading application resources |
| Next page | Changing state, rendering the next rows, focus and scrolling |

The historical browser measurement waited for two animation-frame callbacks after clicking.

It therefore includes frame scheduling overhead and is not a pure isolated React rendering measurement.

The engine and production browser benchmarks also use different input mixtures and environments.

You should not subtract their measurements and claim the exact difference is React overhead.

## 12.14 Current performance limitations

The present implementation performs validation synchronously on the main browser thread.

For much larger workloads, possible future improvements include:

- Web Workers.
- Processing in chunks.
- Virtualized result lists.
- Streaming input processing.
- Explicit resource limits.

A Web Worker would allow expensive calculations to run separately from the main interface thread.

For the current verified 10,000-entry workload, the existing architecture has demonstrated effective behaviour.

**Self-assessment**

1. Why can 10,000 identifiers be validated quickly while rendering 10,000 rows could still cause problems?
2. Does pagination reduce the number of result objects in memory?
3. Why is the 16.3940 ms measurement different from the 65.00 ms measurement?

---

# Chapter 13 — Automated testing

## 13.1 Current verified test results

| Test category | Executions | Result |
|---|---:|---|
| Validation engine Vitest tests | 127 | Passed |
| React rendering Vitest tests | 3 | Passed |
| Chromium browser executions | 12 | Passed |
| Firefox browser executions | 8 | Passed |
| WebKit browser executions | 8 | Passed |
| **Total** | **158** | **Passed** |

Type checking, linting and production building also passed. Those checks are additional to the test execution count.

## 13.2 Why the count increased

Your previous report listed:

```text
129 Vitest
28 Playwright
157 total
```

The Git diff for commit `d68b542` shows that the following jurisdiction case was added:

```ts
['TZ', 'Tamil Nadu (Coimbatore jurisdiction)']
```

This was added to a data-driven test.

Each data row becomes an individual Vitest test case.

Therefore:

```text
129 + 1 = 130 Vitest tests

130 + 28 = 158 total executions
```

The browser test count is unchanged.

## 13.3 Testing workflow

```mermaid
flowchart TD
    A[Application source] --> B[TypeScript verification]
    B --> C[Oxlint]
    C --> D[Vitest]
    D --> E[Engine tests]
    D --> F[React rendering tests]
    E --> G[Vite production build]
    F --> G
    G --> H[Vite preview server]
    H --> I[Playwright]
    I --> J[Chromium]
    I --> K[Firefox]
    I --> L[WebKit]
    J --> M[Accessibility and workflow checks]
    K --> M
    L --> M
    J --> N[Clipboard and 10000 entries]
```

## 13.4 Unit testing

Unit testing examines a relatively small unit of functionality.

In your project, most engine tests call the public `validateBatch()` function.

This tests individual validation rules through the engine's external interface.

Some tests also exercise several internal functions together, so the suite includes integration-like coverage.

### Example

From [validate.test.ts](C:/Users/admin/Desktop/cin-checker/src/core/validate.test.ts):

```ts
test('random numbers do not identify a company', () => {
  expect(
    check('123456789012345678901').details.entity
  ).toBe('Unknown')
})
```

The input is a random 21-digit number.

The expected entity is `Unknown`.

## 13.5 What is an assertion?

An assertion compares what actually happened against what should have happened.

```ts
expect(actual).toBe(expected)
```

Example:

```ts
expect(result.status).toBe('valid')
```

If the result is `'valid'`, the assertion passes.

If the result is `'invalid'`, the assertion fails.

A failed assertion provides evidence that an implementation or test expectation requires investigation.

## 13.6 The test helper

Near the beginning of `validate.test.ts`:

```ts
function check(input: string) {
  const { results } = validateBatch(input, 2026)
  expect(results).toHaveLength(1)
  return results[0]!
}
```

This helper:

1. Validates with a fixed reference year.
2. Ensures exactly one result exists.
3. Returns that result.

Using a fixed year prevents unrelated calendar changes from breaking a test.

The final `!` is a TypeScript non-null assertion, indicating that the preceding length assertion establishes that the first result exists.

## 13.7 Data-driven testing

Consider the classification tests.

```ts
test.each([
  ['PTC', 'Private limited company'],
  ['OPC', 'One Person Company'],
  ['GOI', 'Central government company']
])('%s classification', (code, companyType) => {
  // Check the selected classification
})
```

`test.each()` runs the same test logic using multiple independently specified input and expected-output pairs.

This reduces repeated test code.

It also makes adding another case straightforward.

## 13.8 Why independently defined expectations matter

Imagine this poor test:

```ts
expect(result.details.jurisdiction)
  .toBe(jurisdictions['MH'])
```

Suppose somebody accidentally changes the application dictionary to:

```ts
MH: 'Karnataka'
```

The application and the test could both use the same incorrect value.

The test may still pass.

A stronger expectation is:

```ts
expect(result.details.jurisdiction)
  .toBe('Maharashtra')
```

Now an accidental dictionary change can be caught.

This is one of the most valuable lessons when working with AI-generated tests. Expected values should be derived from the requirement or an independent reference.

## 13.9 Integration testing

[Open Results.test.tsx](C:/Users/admin/Desktop/cin-checker/src/Results.test.tsx).

The helper uses:

```tsx
renderToStaticMarkup(
  <Results
    batch={validateBatch(text, 2026)}
    start={0}
    onPage={() => {}}
  />
)
```

This passes genuine engine output into the React results component.

The test can then inspect the generated HTML.

The three rendering tests cover:

1. Correct outcomes, physical line numbers and messages.
2. Escaping markup and deferring long text.
3. Limiting the first page while preserving the full summary.

This does not mean your production application performs server-side rendering. `react-dom/server` is being used as a testing facility.

## 13.10 Regression testing

A regression occurs when previously working behaviour stops working after a change.

A regression test captures a situation that must continue to work.

For example:

```ts
test('independent errors take precedence over both warnings', () => {
  const result = check('X12A45ZZ0000XYZ12B456')

  expect(result.status).toBe('invalid')
  expect(result.errors).toHaveLength(4)
  expect(result.warnings).toHaveLength(2)
})
```

If a future modification returns only one error, this test fails.

## 13.11 Browser automation with Playwright

[Open playwright.config.ts](C:/Users/admin/Desktop/cin-checker/playwright.config.ts).

The configuration uses:

```ts
const baseURL = 'http://127.0.0.1:4173'
```

The preview-server command is:

```ts
'npm exec -- vite preview --host 127.0.0.1 --port 4173 --strictPort'
```

This serves the generated production build locally for browser verification.

Two workers are configured, allowing up to two test workers to operate concurrently.

The browser projects are:

```ts
{ name: 'chromium', use: { browserName: 'chromium' } }
```

along with Firefox and WebKit projects limited to the main checker suite.

### Why test multiple engines?

Browsers can differ in:

- Clipboard behaviour.
- Keyboard event handling.
- CSS rendering.
- Textarea editing.
- Focus handling.
- Accessibility behaviour.

Testing several engines helps identify compatibility problems that would be invisible in one browser.

WebKit testing provides useful engine coverage, though it does not reproduce every characteristic of Safari on a physical iPhone.

## 13.12 The eight main browser tests

[Open checker.e2e.ts](C:/Users/admin/Desktop/cin-checker/e2e/checker.e2e.ts).

| Starting line | Test purpose |
|---:|---|
| 23 | Empty submission, sample, editing and clearing |
| 47 | Seven-line acceptance batch |
| 71 | Keyboard interaction, blank lines, duplicates and repeated checks |
| 94 | Privacy and inert text handling |
| 113 | Long input expansion and collapse |
| 127 | Pagination and fresh submissions |
| 153 | Responsive layouts and accessible controls |
| 175 | Automated accessibility scans |

These eight tests run on three engines.

```text
8 × 3 = 24 executions
```

## 13.13 The four additional Chromium tests

[Open clipboard.e2e.ts](C:/Users/admin/Desktop/cin-checker/e2e/clipboard.e2e.ts).

| Test | Purpose |
|---|---|
| Desktop native paste | Cursor, selection, newline, Undo and Redo |
| Mobile-emulated native paste | Same editing workflow under mobile emulation |
| Intentional deletion Redo | Prevent accidentally restoring deleted content |
| 10,000 mixed entries | Check all 400 pages and their order |

Therefore:

```text
24 + 4 = 28 browser executions
```

The clipboard suite is Chromium-specific because it uses the isolated clipboard and permission behaviour configured for those tests.

## 13.14 How Playwright simulates a user

The application test helper contains:

```ts
async function submit(page: Page, value: string) {
  await input(page).fill(value)
  await check(page).click()
}
```

`async` indicates a function performing asynchronous operations.

`await` waits for an operation to finish before continuing.

The test locates controls using meaningful roles.

```ts
page.getByRole('textbox', {
  name: 'Enter identifiers'
})
```

This also checks that the input has the expected accessible name.

After submission:

```ts
await expect(page.getByRole('status'))
  .toHaveText(
    '7 checked. 3 valid, 3 invalid, 1 need review.'
  )
```

Playwright examines the actual rendered application.

## 13.15 Browser-error monitoring

[Open browser.ts](C:/Users/admin/Desktop/cin-checker/e2e/browser.ts).

The shared fixture monitors:

```ts
page.on('pageerror', ...)
page.on('console', ...)
page.on('response', ...)
```

It collects:

- Unhandled page exceptions.
- Browser console errors.
- HTTP responses with error status codes.

At the end:

```ts
expect(failures).toEqual([])
```

The test expects no collected failures.

This helps detect situations where the interface seems visually correct but the browser has encountered a hidden error.

## 13.16 Responsive testing

The browser suite checks 17 viewport sizes, including:

```text
320 × 568
375 × 667
390 × 844
414 × 896
768 × 1024
1024 × 768
1366 × 768
1920 × 1080
```

It also checks widths immediately around breakpoints.

```text
365 and 366
760 and 761
1100 and 1101
```

This is called boundary testing.

The tests inspect:

- Horizontal overflow.
- Element widths.
- Button heights.
- Table display mode.
- Accessible column headings.

## 13.17 Accessibility testing with axe

The implementation contains:

```ts
const audit = await new AxeBuilder({ page })
  .withTags([
    'wcag2a',
    'wcag2aa',
    'wcag21a',
    'wcag21aa',
    'wcag22aa'
  ])
  .analyze()
```

It runs scans at desktop and mobile widths.

The tested states include:

1. Initial application.
2. Empty submission.
3. Mixed results.

The test expects no reported violations from the selected automated checks.

## 13.18 Testing 10,000 identifiers

The large browser test creates 10,000 mixed identifiers.

It expects:

```text
5000 valid
2500 invalid
2500 review
```

The test advances through the complete result set.

```ts
for (let start = 0; start < lines.length; start += 25) {
  if (start) await next.press('Enter')

  await expect(page.locator('bdi'))
    .toHaveText(lines.slice(start, start + 25))
}
```

It verifies each page against the original expected input sequence.

This establishes considerably more than checking the first page and total count.

The current execution completed this individual test in approximately 39.1 seconds. That includes automated navigation and assertions across all 400 pages.

## 13.19 Every important npm command

| Command | What actually happens | When to use |
|---|---|---|
| `npm ci` | Installs the locked dependency tree from scratch | Fresh clone or reproducible installation |
| `npm run dev` | Starts Vite development server | Working on the interface |
| `npm test` | Runs Vitest once | Checking engine and rendering changes |
| `npm run test:watch` | Runs Vitest in watch mode | Developing or debugging tests |
| `npm run typecheck` | Runs `tsc --noEmit` | Checking TypeScript correctness |
| `npm run lint` | Runs Oxlint | Detecting suspicious code |
| `npm run build` | Runs `vite build` | Creating production assets |
| `npm run check` | Type checking, linting, Vitest and build | Main development verification |
| `npm run test:e2e` | Builds and runs Playwright | Browser verification |
| `npm run check:all` | Runs `check`, then Playwright | Complete pre-push verification |
| `npm run bench` | Executes the Node.js engine benchmark | Measuring validation performance |

For a newly cloned environment, install the supported browsers with:

```bash
npx playwright install chromium firefox webkit
```

For everyday development, you do not need to reinstall dependencies before every code change.

## 13.20 Why passing tests cannot guarantee perfection

All 158 executions passed.

That establishes that the tested scenarios satisfied their current assertions.

It cannot establish that:

- Every possible malformed Unicode input has been considered.
- Every jurisdiction mapping is permanently correct.
- Every browser version behaves identically.
- Every real-world dataset is supported.
- Every possible user interaction has been tested.

Testing provides evidence and reduces risk.

**Self-assessment**

1. Why did the current test count increase from 157 to 158?
2. What can a browser test detect that a validator unit test cannot?
3. Why is using the production dictionary to generate expected values potentially dangerous?

---

# Chapter 14 — Genuine development bugs and AI-assisted corrections

This chapter separates confirmed implementation history from reported development issues.

The available Git history begins with an already functional application.

Consequently, the first two reported problems cannot be reconstructed as historical broken source versions from Git.

I have preserved that distinction and have not accessed or reconstructed AI conversation exports.

## 14.1 Evidence summary

| Issue | Evidence available |
|---|---|
| Multiple errors hidden | Reported earlier issue, existing regression tests, already corrected in earliest commit |
| Random 21-digit numbers classified as companies | Reported earlier issue, existing regression test, already corrected in earliest commit |
| Large paste breaking Undo | Confirmed earlier custom paste implementation and subsequent removal |
| Chromium multiline Redo | Confirmed code comment, historical failed assertions and passing regression tests |
| Pagination retaining old page | Confirmed Git diff and historical failed browser assertions |
| Numeric phone-like text treated as LLPIN | Confirmed Git diff and regression cases |

Historical evidence does not establish which individual or AI tool first introduced every defect. You should explain what was observed and corrected without inventing a development story.

---

## 14.2 Bug 1 — Multiple validation errors being hidden

### Reproduction input

```text
X12A45ZZ0000XYZ12B456
```

### What goes wrong in a simplistic implementation?

A validator might stop after discovering that the first character is incorrect.

The user fixes it and submits again.

Then another error appears.

This creates unnecessary repeated corrections.

### Root cause

A common cause would be returning immediately after the first failed field check or using one whole-identifier expression that only reports a general failure.

The exact original pre-commit implementation is unavailable, so that historical root cause cannot be asserted as proven.

### Current correction

`readCin()` performs independent checks.

```ts
if (!listingStatus)
  errors.push(...)

if (!/^[0-9]{5}$/.test(industryCode))
  errors.push(...)
```

Later checks continue even if an earlier error exists.

The implementation also preserves aligned-field diagnostics in certain unexpected-character cases.

### Regression protection

`validate.test.ts`, around line 115:

```ts
expect(result.errors).toHaveLength(4)
expect(result.warnings).toHaveLength(2)
```

`checker.e2e.ts` additionally verifies that the displayed row has six diagnostic paragraphs.

### Engineering lesson

Where fields remain reliably aligned, collect independent errors together.

Where input alignment is damaged, avoid inventing misleading field errors.

---

## 14.3 Bug 2 — Random 21-digit numbers classified as companies

### Reproduction

```text
123456789012345678901
```

It contains exactly 21 characters.

### Why treating it as a company would be incorrect

Length is only one requirement.

A CIN also contains alphabetic fields in recognizable positions.

A telephone-like number, account number or arbitrary integer could also contain 21 characters.

### Historical evidence

The earliest tracked commit already includes the `looksLikeCin` detection and the random-number regression test.

The earlier broken implementation and original discovery method are unavailable in the inspected evidence.

### Current correction

```ts
const looksLikeCin = value.length >= 12 && (
  /^[LU][0-9]{4}/.test(value) ||
  /[A-Z]{2}[0-9]{4}[A-Z]{3}/.test(value.slice(5, 16)) ||
  /[A-Z]{3}[0-9]{5,6}$/.test(value)
)
```

All three clues fail for an all-digit string.

The result becomes:

```ts
{
  status: 'invalid',
  details: {
    entity: 'Unknown'
  }
}
```

### Regression protection

`validate.test.ts`, around line 202:

```ts
test('random numbers do not identify a company', ...)
```

The seven-line browser acceptance test also includes the numeric example.

### Engineering lesson

Classification should use meaningful structural evidence.

A correct length alone is insufficient evidence of an identifier type.

---

## 14.4 Bug 3 — Large clipboard paste breaking Undo

### Reproduction

1. Enter some existing text.
2. Select all of it.
3. Paste a large multiline batch.
4. Press Ctrl + Z.
5. Inspect whether the original text returns.

### Confirmed previous implementation

Commit `d509a13` contained a custom paste handler.

```tsx
onPaste={event => {
  const pasted = event.clipboardData.getData('text/plain')

  if (pasted.length < 50000) return

  event.preventDefault()

  const field = event.currentTarget

  field.setRangeText(
    pasted,
    field.selectionStart,
    field.selectionEnd,
    'end'
  )

  edit(field.value)
}}
```

### Why the approach was introduced

The historical source comment explains that the intended optimization was to insert large batches in one operation and avoid costly multiline browser editing.

### Root cause

The code cancelled the native paste operation and replaced the selected text programmatically.

Programmatic replacement does not necessarily participate in browser editing history in the same way as native paste.

This risked losing expected Undo behaviour.

The Git history confirms the custom intervention and its removal. The retained logs are clearer about subsequent Redo failures than they are about the earliest Undo discovery.

### Correction

Commit `1559896` removed the custom `onPaste` handler.

The current input uses:

```tsx
onChange={event =>
  edit(
    event.target.value,
    (event.nativeEvent as InputEvent).inputType
  )
}
```

The browser handles the paste.

React receives the resulting text.

### Regression protection

`clipboard.e2e.ts` pastes a 10,000-line batch over existing selected text.

It verifies the cursor and restores the preceding text through native Undo.

### Engineering lesson

An optimization that makes one operation faster can damage a different feature.

Performance work must include behavioural regression testing.

---

## 14.5 Bug 4 — Chromium multiline Redo behaviour

### Reproduction

1. Start with some text.
2. Select everything.
3. Paste a large multiline batch.
4. Undo the paste.
5. Redo the paste.

The expected result is the complete large batch.

### Historical evidence

The retained earlier `redo.log` records failures on both desktop and mobile-emulated Chromium.

The failing assertion compared the complete textarea value against the original batch after Redo.

The later `redo2.log` records both tests passing.

### Root cause

The implementation documents that Chromium can emit an empty `historyRedo` value following a replace-all multiline paste.

A controlled textarea could accept that empty value and consequently display an empty field.

### Correction

In `App.tsx`:

```tsx
const redo = useRef('')
```

Then:

```tsx
if (inputType === 'historyRedo' && !next)
  next = redo.current

redo.current =
  inputType === 'historyUndo' ? text : ''
```

### Example

Imagine:

```text
Original text = A
Large pasted text = B
```

After pasting:

```text
Current text = B
```

During Undo, the application remembers:

```text
redo.current = B
```

The textarea returns to:

```text
A
```

If Chromium subsequently supplies an empty Redo value, the application has the last pre-Undo value available.

It restores `B`.

### Why this is a targeted correction

The application does not attempt to implement a complete custom editing history.

It preserves a narrowly scoped previous value for the observed case.

### An additional important regression test

```ts
test('redo of an intentional deletion leaves the field empty', ...)
```

Why is this necessary?

Sometimes an empty Redo value is correct.

If someone deliberately deletes all text, undoes the deletion and then redoes it, the final result should be empty.

The additional test protects that behaviour.

### Engineering lesson

When correcting an unusual browser event, also test legitimate situations that resemble the bug.

---

## 14.6 Bug 5 — Pagination retaining an outdated page

### Reproduction

1. Validate at least 51 identifiers.
2. Navigate away from the first page.
3. Press Check again without editing.
4. Observe the first displayed line.

The expected first result is line 1.

### Confirmed historical failure

The previous QA log records:

```text
Expected: "Line 1"
Received: "Line 26"
```

This occurred in the main browser coverage.

### Previous implementation

Inside `Results.tsx`:

```tsx
const [start, setStart] = useState(0)
```

The results component managed its own pagination position.

### Root cause

React preserves component state when the same component remains mounted in the same location.

Submitting another batch can replace its props without destroying the existing component.

Therefore, the old page offset could remain.

### Correction

Pagination state was moved into `App.tsx`.

```tsx
const [start, setStart] = useState(0)
```

The submission function now explicitly resets it.

```tsx
function check() {
  const checked = validateBatch(text)
  setBatch(checked)
  setStart(0)
}
```

The current results component receives:

```tsx
<Results
  batch={batch}
  start={start}
  onPage={setStart}
/>
```

### Why it works

The component responsible for initiating a new validation also controls the pagination reset.

This is an example of **lifting state up** in React.

### Regression protection

`checker.e2e.ts`, starting at line 127.

The test covers result counts:

```text
0, 1, 24, 25, 26, 49, 50, 51
```

It navigates pages and finally performs another check.

```ts
await expect(
  page.getByRole('rowheader').first()
).toHaveText('Line 1')
```

### Engineering lesson

Place state at the level that understands when that state should change or reset.

---

## 14.7 Bug 6 — Phone-like numeric text classified as an LLPIN

### Reproduction

```text
123-4567
```

or:

```text
987-654-3210
```

### Previous implementation

The earlier detection included:

```ts
/^[A-Z0-9]{1,5}-/.test(value)
```

This accepts between one and five letters or digits followed by a hyphen.

Consequently, `123-4567` could reach the LLPIN reader.

### Root cause

The flexible detection pattern permitted entirely numeric prefixes without requiring any alphabetic evidence.

It was too permissive.

### Correction

Commit `1559896` added:

```ts
/[A-Z]/.test(value) && (
  /^[A-Z0-9]{1,5}-/.test(value) ||
  /^[A-Z]{3}[0-9]{3,5}$/.test(value) ||
  /^[A-Z]{3}.[0-9]{4}$/.test(value)
)
```

The additional condition requires at least one ASCII letter.

`123-4567` now fails the LLPIN detection condition.

### Regression protection

`validate.test.ts`, around line 183:

```ts
test.each([
  '987-654-3210',
  '123-4567',
  '9876543210',
  '123456789012345678901'
])
```

Each case must return an invalid, unknown result with the general identifier-format explanation.

### Engineering lesson

Test negative examples that resemble your intended format.

Trying only correctly formatted LLPINs would not have revealed this problem.

## 14.8 What these corrections teach you about AI-assisted development

AI assistance can accelerate development but also introduce overly broad assumptions.

A sensible engineering workflow is:

1. Define the expected behaviour.
2. Produce a concrete failing example.
3. Examine what the code actually does.
4. Identify the smallest responsible section.
5. Correct the implementation.
6. Add a regression test.
7. Run the complete verification suite.
8. Inspect the resulting diff.

Your strongest interview examples are the confirmed pagination, numeric detection and clipboard corrections because you can connect each to actual source changes and tests.

**Self-assessment**

1. Why did moving pagination state into `App` solve the problem?
2. Why can replacing native paste damage Undo?
3. Which historical defects have a directly inspectable before-and-after Git diff?

---

# Chapter 15 — Git, GitHub, GitHub Actions and Vercel

## 15.1 Understanding Git

Git is a version-control system.

It records changes to your project over time.

Instead of manually creating:

```text
project-final
project-final-2
project-final-fixed
project-final-really-fixed
```

Git stores a history of snapshots and changes.

## 15.2 Important terminology

| Term | Meaning in your project |
|---|---|
| Repository | The `cin-checker` project and its Git history |
| Working directory | Files currently present on your laptop |
| Local repository | Git history stored on your computer |
| Remote repository | Repository hosted on GitHub |
| Branch | A movable reference to a sequence of commits |
| `main` | Your primary project branch |
| Commit | A recorded project snapshot with metadata |
| Commit hash | Identifier for a particular commit object |
| `HEAD` | Your current checked-out commit reference |
| `origin` | Local name for the configured GitHub remote |
| `origin/main` | Locally stored tracking reference for GitHub's main branch |
| Staging area | Selected changes prepared for the next commit |

Your current `HEAD` resolves to:

```text
6eb1cb2a5b27f7ce9d2dca8a17f745046d093e08
```

## 15.3 The normal Git workflow

```mermaid
flowchart LR
    A[Edit files] --> B[Review changes]
    B --> C[Stage selected files]
    C --> D[Create local commit]
    D --> E[Push to GitHub]
    E --> F[GitHub Actions]
    E --> G[Vercel deployment]
```

### Check current status

```bash
git status
```

Shows modified, staged and untracked files and available branch information.

### Inspect unstaged changes

```bash
git diff
```

Shows line-level differences between the working directory and staging area.

### Stage a specific file

```bash
git add src/core/reference.ts
```

This prepares a particular file for the next commit.

### Inspect staged changes

```bash
git diff --cached
```

This helps confirm what will actually be committed.

### Create a commit

For a hypothetical future change:

```bash
git commit -m "Recognize additional jurisdiction code"
```

A commit records the selected staged changes locally.

### Push

```bash
git push origin main
```

Transfers local commits to the remote branch.

### Fetch

```bash
git fetch origin
```

Downloads updated remote references without automatically integrating them into your current working files.

### Pull

```bash
git pull --ff-only origin main
```

Fetches and integrates remote changes when a fast-forward update is possible.

### View history

```bash
git log --oneline
```

### Compare versions

```bash
git diff d509a13 1559896 -- src/App.tsx
```

This is particularly useful for studying the clipboard and pagination corrections.

### Inspect a commit

```bash
git show 1559896
```

### Verify synchronization

```bash
git rev-list --left-right --count HEAD...origin/main
```

Your current result is:

```text
0    0
```

I also checked the actual remote branch separately because `origin/main` is a local tracking reference and could otherwise be outdated.

## 15.4 What `.gitignore` does

Your `.gitignore` excludes files and directories such as:

```text
node_modules/
dist/
coverage/
.env*
.npmrc
*.pdf
*.pem
*.key
tmp/
reports/
test-results/
playwright-report/
```

This helps keep generated output, temporary material and private information outside normal version control.

An important detail is that `.gitignore` does not automatically remove previously tracked files.

It also does not replace reviewing changes before staging.

## 15.5 GitHub Actions

GitHub Actions provides automated workflows triggered by repository events.

Your workflow is located at:

[.github/workflows/ci.yml](C:/Users/admin/Desktop/cin-checker/.github/workflows/ci.yml)

### Workflow name

```yaml
name: CI
```

CI means Continuous Integration.

The purpose is to repeatedly verify changes in a controlled environment.

### Trigger

```yaml
on:
  push:
    branches: [main]
  workflow_dispatch:
```

The workflow runs:

- When commits are pushed to `main`.
- When manually triggered through GitHub.

There is no pull-request trigger in the current workflow.

### Permissions

```yaml
permissions:
  contents: read
```

The workflow receives read access to repository contents.

It does not require repository write access for verification.

### Job

```yaml
jobs:
  verify:
    runs-on: ubuntu-24.04
    timeout-minutes: 15
```

GitHub provides a temporary Ubuntu environment.

The verification job is limited to 15 minutes.

### Checkout

```yaml
- uses: actions/checkout@v7
  with:
    persist-credentials: false
```

This retrieves the repository's source code.

The configuration disables persistence of checkout credentials.

### Set up Node.js

```yaml
- uses: actions/setup-node@v7
  with:
    node-version: 24
    cache: npm
```

This prepares Node.js 24 and npm dependency caching support.

### Install dependencies

```yaml
- run: npm ci
```

The job installs the dependency versions resolved in the lockfile.

### Install browser engines

```yaml
- run: npx playwright install --with-deps chromium firefox webkit
```

This installs the browser engines and required Linux system dependencies.

### Run verification

```yaml
- name: Type-check, lint, test, build and run browser tests
  run: npm run check:all
```

This connects CI to the same project verification scripts used locally.

## 15.6 What happens when CI fails?

Suppose a new edit produces a TypeScript error.

The type-check command returns a nonzero exit code.

The verification command stops because the scripts are connected using `&&`.

GitHub marks the job as failed.

To investigate:

1. Open your repository.
2. Select **Actions**.
3. Open the failed workflow run.
4. Select `verify`.
5. Expand the failing step.
6. Read the first meaningful error.
7. Reproduce the failing command locally.
8. Correct the relevant code or expectation.
9. Rerun verification before pushing the correction.

Your latest [GitHub Actions run](https://github.com/mohsin-ghub/cin-checker/actions/runs/52308446789) completed successfully.

## 15.7 Vercel deployment

Vercel hosts your public application.

The standard manual initial setup for this project is:

1. Connect a GitHub account to Vercel.
2. Import `mohsin-ghub/cin-checker`.
3. Select the project root.
4. Use the Vite framework configuration.
5. Use the project's production build.
6. Serve the `dist` output.
7. Deploy.
8. Verify the generated public address.

The application is available at:

[https://cin-checker-ruby.vercel.app/](https://cin-checker-ruby.vercel.app/)

The source code and resulting production artifacts are consistent with this Vite deployment arrangement.

There is no tracked `vercel.json` or custom deployment workflow. I did not inspect the private Vercel dashboard during this task, so its exact dashboard overrides and production-branch settings are not independently confirmed.

## 15.8 What happens when someone visits the website?

1. The browser requests the public URL.
2. The hosting infrastructure returns the production HTML.
3. The browser discovers the JavaScript and CSS assets.
4. The assets are downloaded or retrieved from cache.
5. React starts.
6. The user enters identifiers.
7. The browser executes validation locally.
8. Results appear.

## 15.9 GitHub Actions and Vercel deployment workflow

```mermaid
flowchart TD
    A[Developer edits code] --> B[Local verification]
    B --> C[Git commit]
    C --> D[Push to main]

    D --> E[GitHub repository]
    E --> F[GitHub Actions CI]
    E --> G[Vercel Git integration]

    F --> H[Install dependencies]
    H --> I[Type check and lint]
    I --> J[Vitest and production build]
    J --> K[Playwright]
    K --> L[CI success or failure]

    G --> M[Vite production build]
    M --> N[Static output in dist]
    N --> O[Production deployment]
    O --> P[Public website]
```

## 15.10 Does GitHub Actions control Vercel deployment?

This is an important interview question.

**Your checked-in GitHub Actions workflow does not establish a CI-success prerequisite for Vercel deployment.**

It:

- Runs verification.
- Does not call a Vercel deployment command.
- Does not contain a deployment job.
- Does not explicitly wait for a deployment.
- Does not establish a deployment gate.

With normal Git integration, a push to the configured production branch can trigger both CI verification and Vercel deployment independently.

A Vercel dashboard configuration or separate platform protection could change that behaviour. No such additional protection was verified here.

Therefore, you should avoid claiming that Vercel automatically waits for all 158 tests to pass.

## 15.11 CI versus CD

| CI | CD |
|---|---|
| Continuous Integration | Continuous Delivery or Deployment |
| Verifies code changes | Prepares or releases application changes |
| Runs checks and tests | Makes the application available |
| GitHub Actions performs this role | Vercel performs the hosting and deployment role |

**Self-assessment**

1. What is the difference between committing and pushing?
2. Why is `origin/main` not necessarily proof of GitHub's latest live commit?
3. Does your current workflow guarantee that failed CI prevents production deployment?

---

# Chapter 16 — Live interview modification practice

These are hypothetical exercises only.

**I have not implemented any of these changes.**

## 16.1 A practical approach for a 30-minute interview

| Time | Activity |
|---|---|
| 0–3 minutes | Clarify the requested behaviour |
| 3–6 minutes | Locate the responsible implementation and existing tests |
| 6–10 minutes | Define an example that should change |
| 10–18 minutes | Make the smallest suitable modification |
| 18–23 minutes | Add or update tests |
| 23–27 minutes | Verify the interface and relevant commands |
| 27–30 minutes | Review the diff and explain trade-offs |

Do not begin by asking AI to rewrite the application.

Start by explaining to yourself which layer owns the requested behaviour.

## 16.2 Exercise 1 — Add a company classification

### Open

- `src/core/reference.ts`
- `src/core/validate.test.ts`
- `REFERENCES.md`

### Relevant object

```ts
classifications
```

### Approach

Confirm the new three-letter code and its meaning.

Add the mapping to the classification dictionary.

Add an independently defined expected classification to the data-driven tests.

### Potential impact

An identifier previously receiving review may now become valid.

Check whether any existing unknown-code test deliberately uses that classification.

### Verification

```bash
npm test
npm run check
```

Try an example through the interface.

---

## 16.3 Exercise 2 — Add a jurisdiction mapping

### Open

- `src/core/reference.ts`
- `src/core/cin.ts`
- `src/core/validate.test.ts`
- `REFERENCES.md`

### Decide first

Is the mapping recognized or provisional?

Add it to the correct object.

If promoting an existing provisional alias, remove the provisional entry as part of that change. `readCin()` explicitly checks the provisional dictionary when deciding whether to issue a warning.

### Test

Verify:

- Correct jurisdiction label.
- Correct status.
- Leading-zero preservation.
- Existing unknown mappings still receive review.

The real `TZ` commit is an excellent example to study.

---

## 16.4 Exercise 3 — Change pagination from 25 to 50

### Open

`src/Results.tsx`, line 5.

Current code:

```ts
const size = 25
```

The requested change would alter that constant.

### What else is affected?

- `Results.test.tsx`
- `checker.e2e.ts`
- `clipboard.e2e.ts`
- README performance description.

Several tests explicitly expect 25 visible rows.

### Important boundaries

```text
0, 1, 49, 50, 51, 99, 100, 101
```

For 10,000 identifiers:

```text
10000 ÷ 50 = 200 pages
```

### Verification

```bash
npm run check:all
```

Check mobile rendering carefully because displaying more rows may increase rendering time.

---

## 16.5 Exercise 4 — Change a validation error message

### Open

The file depends on the specific message.

| Error | File |
|---|---|
| Incorrect industry field | `cin.ts` |
| Missing LLPIN hyphen | `llpin.ts` |
| Unrecognized format | `validate.ts` |
| Empty textarea | `App.tsx` |

### Approach

Search the repository for the existing wording.

Change the message while preserving the detection condition.

Inspect tests that assert the message.

### Regression test

Check that:

- The identifier remains invalid.
- The revised explanation appears.
- The user still receives specific correction guidance.

---

## 16.6 Exercise 5 — Add a new validation rule

First decide whether the rule is evidenced and whether failure should produce an error or warning.

### Open

- `cin.ts` for company-field rules.
- `llpin.ts` for partnership rules.
- `validate.ts` for batch-wide or general detection rules.

### Important implementation pattern

The existing code uses:

```ts
errors.push(...)
```

and:

```ts
warnings.push(...)
```

Choose the appropriate array.

Avoid returning immediately when later independent field checks remain reliable.

### Tests

Include:

- A passing example.
- A failing example.
- A boundary value.
- An example with another independent mistake.
- A previously accepted example that should remain unaffected.

---

## 16.7 Exercise 6 — Display the industry code

This is particularly suitable for a live interview because the application already extracts the required value.

### Open

- `src/core/types.ts`
- `src/core/cin.ts`
- `src/Results.tsx`
- `src/style.css`

The engine already returns:

```ts
industryCode
```

The work is primarily a presentation change.

### Required reasoning

You would add:

- An Industry heading.
- A corresponding company table cell.
- A `data-label` for mobile presentation.
- Appropriate column-span changes for unavailable details and message rows.

The existing table contains eight headings.

Adding one would require reviewing:

```tsx
colSpan={4}
```

and:

```tsx
colSpan={8}
```

along with responsive tests expecting eight headers.

### Tests

Use:

```text
U00001KA1915PTC000000
```

Verify that `00001` remains visible with its leading zeros.

Also verify LLP and invalid rows.

---

## 16.8 Exercise 7 — Show only invalid identifiers

### Open

- `App.tsx`
- `Results.tsx`
- Related rendering and browser tests.

Introduce a filter selection in the interface.

Conceptually:

```ts
results.filter(result => result.status === 'invalid')
```

`.filter()` creates a new array containing entries that satisfy a condition.

### Important design decisions

- Should the summary continue showing the original batch?
- Should it display a separate filtered count?
- What appears when there are no invalid identifiers?
- Should a filter change return to the first page?

Filtering must happen before pagination.

Otherwise, the application could filter only the current 25 rows and incorrectly omit invalid entries on later pages.

### Tests

Use a mixed batch with invalid entries distributed across multiple pages.

Verify original physical line numbers remain correct.

---

## 16.9 Exercise 8 — Add a copy-results action

### Open

- `Results.tsx`
- `style.css`
- `clipboard.e2e.ts`

### Clarify the requirement

Should Copy include:

- Every result?
- The visible page?
- Only invalid results?
- Error explanations?
- A spreadsheet-compatible format?

The ordinary browser clipboard API for writing text is:

```ts
navigator.clipboard.writeText(...)
```

The implementation would need to handle the returned asynchronous operation and possible permission failure.

### Potential effects

- Privacy expectations.
- Clipboard permissions.
- Mobile compatibility.
- Keyboard access.
- Feedback after success or failure.
- Correct escaping if producing spreadsheet-oriented data.

### Tests

Verify exact copied text, duplicates, line order and failure feedback.

Preserve the textarea's existing native paste and Undo behaviour.

---

## 16.10 Exercise 9 — Change the primary button colour

### Open

`src/style.css`, lines 42–43.

```css
.primary {
  background: var(--blue);
  border-color: var(--blue);
  color: white;
}

.primary:hover {
  background: #163fac;
}
```

If the request concerns only the primary button, adjust its styling specifically.

Changing the global `--blue` variable could also affect the logo, links, icons and other elements.

### Verification

- Normal appearance.
- Hover appearance.
- Keyboard focus.
- Readable white text.
- Mobile appearance.
- Automated contrast checks.

---

## 16.11 Exercise 10 — Modify a mobile breakpoint

### Open

`src/style.css`.

Find:

```css
@media (max-width: 1100px)
```

or:

```css
@media (max-width: 760px)
```

depending on the requested behaviour.

If a breakpoint becomes 900px, test:

```text
899px
900px
901px
```

Update any browser-test logic that assumes the old threshold.

Check whether all columns fit before deciding to retain the desktop table at narrower widths.

---

## 16.12 Exercise 11 — Add a regression test

Imagine the interviewer identifies a case where internal whitespace receives an incorrect explanation.

### Open

`src/core/validate.test.ts`.

### Approach

Follow the existing pattern.

```ts
test('describes the specific malformed input', () => {
  const result = check(/* supplied example */)

  // Assert independently determined behaviour
})
```

First establish that the test captures the actual issue.

Then correct the underlying implementation.

Run:

```bash
npm test
```

For interface-specific failures, use a browser test.

The goal is to retain evidence that the defect cannot silently return.

---

## 16.13 Exercise 12 — Change duplicate handling

### Open

- `src/core/validate.ts`
- `src/core/validate.test.ts`
- `e2e/checker.e2e.ts`

The current implementation preserves every nonblank line.

A potential future implementation could use a JavaScript `Set`, which stores unique values.

Before making the change, clarify:

- Should duplicates be removed or merely flagged?
- Should case differences count as duplicates?
- Should surrounding spaces be ignored?
- Should the original first occurrence be retained?
- Should the summary count submitted or unique identifiers?

Example:

```text
AAA-1234
aaa-1234
 AAA-1234
```

These normalize to the same value.

### Potential impacts

Changing duplicates affects:

- Totals.
- Physical line numbers.
- Pagination.
- Existing keyboard tests.
- Large-batch tests.
- User expectations about source-row correspondence.

### Verification

Add a test containing exact duplicates, normalized duplicates, blank lines and distinct identifiers.

Confirm that the requested counting policy is implemented consistently.

## 16.14 A useful way to work with AI during the interview

An effective instruction would be:

> Inspect `src/Results.tsx` and the pagination tests. Identify every place that assumes 25 rows per page. Explain the smallest changes needed for 50 rows, including boundary tests. Preserve unrelated validation behaviour.

This gives the AI a narrow objective and requires it to examine the existing implementation.

Afterward, you should personally review:

```bash
git diff
```

You remain responsible for explaining every change.

**Self-assessment**

1. Why is displaying industry code mostly a UI change?
2. Why must an invalid-only filter be applied before pagination?
3. Why might changing a shared colour variable affect unrelated interface elements?

---

# Chapter 17 — Twenty technical interview questions

Use these as prompts for your own explanations.

The answers identify concepts and evidence you should understand. They are not intended as a presentation script.

## A. Basic project understanding

### 1. What problem does your application solve?

It helps users inspect batches of Indian CIN and domestic LLPIN identifiers, identify formatting mistakes and interpret encoded information.

**Follow-up:** Why would an accountant prefer this over manual checking?

Consider speed, consistency, line-level diagnostics and bulk input.

### 2. What is the difference between a CIN and an LLPIN?

A CIN contains six fixed-position fields across 21 characters. The supported LLPIN contains three letters, a hyphen and four digits.

**Follow-up:** Why does an LLPIN provide less information?

Its structure does not allocate dedicated fields for company-style information.

### 3. Can your application confirm that a company exists?

No. It evaluates format and local reference rules. Official issuance and registration require authoritative records.

**Follow-up:** Can an invented identifier pass?

Yes, when its structure satisfies the rules.

## B. Architecture and design

### 4. Why did you choose a frontend-only architecture?

The current rules operate on input strings and small local mappings. Performing this in the browser reduces infrastructure and keeps submitted identifiers local.

**Follow-up:** When would that decision become unsuitable?

When authoritative registry queries, accounts, private credentials or persistent shared records become necessary.

### 5. Why separate `App.tsx` from the validation engine?

React manages interaction and display. The engine handles domain rules independently.

The separation allows direct testing and possible future reuse.

**Follow-up:** Could the engine be used in a command-line application?

Yes. The benchmark already calls it outside React.

### 6. Why use TypeScript?

TypeScript checks the expected shapes of inputs, result objects and component properties before execution.

**Follow-up:** Does TypeScript prevent malformed user input?

No. Runtime validation is still necessary because users provide arbitrary text.

## C. Validation and error handling

### 7. Why use multiple regex checks instead of one large regular expression?

Separate checks identify which field failed, support multiple independent messages and allow reference lookups.

**Follow-up:** Could one regex validate basic structure?

Yes, but additional logic would still be required for detailed explanations, year checks and mapping uncertainty.

### 8. Why introduce the review category?

An unknown reference mapping does not by itself prove a structural error.

The review category communicates uncertainty without pretending the reference dictionary is exhaustive.

**Follow-up:** What happens when a row contains both errors and warnings?

The row is invalid, and both kinds of messages remain available.

### 9. How do you distinguish a malformed identifier from random text?

The detector searches for recognizable structural evidence before dispatching to the appropriate reader.

**Follow-up:** Why does the detector allow certain malformed prefixes?

A slightly damaged genuine-looking identifier should receive useful field-level guidance.

### 10. How do you handle Unicode and leading zeros?

The validator normalizes ASCII case carefully, rejects unsupported internal characters and retains identifier fields as strings.

**Follow-up:** What would happen if registration numbers were converted to integers?

Leading zeros would be lost.

## D. Performance and optimization

### 11. What is the time complexity of validation?

Approximately linear in the total amount of input text.

The engine scans lines, checks bounded fields and uses direct reference lookups.

**Follow-up:** What is the space complexity?

Approximately linear because the complete batch and result objects remain in memory.

### 12. How did you handle 10,000 identifiers?

The engine validates the full batch while React displays 25 results per page.

The benchmark and browser test verify different aspects of that workload.

**Follow-up:** How many pages are required?

400.

### 13. What would you do if users submitted one million identifiers?

Measure processing, memory and rendering costs separately. Consider background workers, chunked processing, streaming and potentially revised architecture.

**Follow-up:** Would simply increasing pagination size solve it?

No. That would mainly change the amount of interface rendering per page.

## E. Testing and debugging

### 14. What is the difference between Vitest and Playwright?

Vitest checks application functions and rendered markup. Playwright checks interactions in actual browser engines.

**Follow-up:** Which one would detect a browser-specific Undo failure?

Playwright with genuine browser editing interaction.

### 15. Explain one real bug and its root cause.

The pagination component retained a previous page offset when a new batch replaced its props.

Moving the page state into `App` allowed the submission function to explicitly reset it.

**Follow-up:** Why did updating props fail to reset the existing state?

React preserves state when the same mounted component remains in its existing position.

### 16. How do you know your tests are meaningful?

Use independently defined expectations, negative examples, boundary tests, regression cases and real browser workflows.

**Follow-up:** Does 158 passing executions mean zero defects?

No. It establishes that those tested expectations passed.

## F. GitHub and deployment

### 17. What happens when you push to `main`?

GitHub receives the commit and triggers the configured verification workflow. Git-connected deployment can independently build and publish the application.

**Follow-up:** Does CI currently guarantee deployment blocking?

The tracked workflow contains no explicit deployment gate.

### 18. Why is Node.js required if the application is static?

Node.js runs development, build and testing tools. Vercel serves the resulting browser assets.

**Follow-up:** What files does a production user receive?

HTML, JavaScript, CSS and public assets.

## G. AI-assisted development

### 19. How did you ensure AI-generated suggestions were correct?

The important verification methods are source inspection, domain documentation, independent test expectations, browser testing, regression cases and Git diffs.

**Follow-up:** Give an example of a suggestion that required correction.

The historical large-paste optimization and subsequent native editing correction demonstrate why generated implementation choices need testing. Avoid claiming an exact AI conversation you cannot substantiate.

### 20. If AI generated much of the code, how would you demonstrate your own understanding?

Trace a concrete input through the implementation, explain the decisions, reproduce a defect, identify the responsible file, make a small change and verify its effect.

**Follow-up:** Why should this application use deterministic rules instead of a machine-learning model?

The identifier formats have explicit structural constraints and reference mappings. Deterministic rules offer predictable outcomes, precise error explanations and no training-data requirement.

That final question is especially relevant to your AI specialization.

## 17.1 Connecting the project to artificial intelligence

Your specialization does not mean every project needs a machine-learning model.

The important engineering decision is choosing the method appropriate to the problem.

| Property | Current rule engine | Possible ML classifier |
|---|---|---|
| Training data | Unnecessary | Required |
| Identical input and rules | Predictable result | Depends on model and configuration |
| Field explanations | Direct and precise | Additional explanation work |
| Fixed-position rules | Straightforward | Unnecessary complexity |
| Updating a code | Dictionary edit | Could require preprocessing or model changes |
| Unknown references | Explicit review | Requires uncertainty design |

AI assisted development, while the production application's validation itself is deterministic.

Possible future AI-related work could include extracting identifiers from unstructured documents or identifying likely transcription mistakes. Such additions would require separate evidence and testing.

**Self-assessment**

1. Can you explain one defect without reading its code?
2. Can you justify why the current checker does not require machine learning?
3. Can you independently locate the implementation responsible for the Needs review category?

---

# Chapter 18 — Important engineering decisions and trade-offs

The alternatives below are credible design options for understanding the decisions. They should not all be presented as documented historical experiments.

| Decision | Alternative considered | Reason for current choice | Benefit | Limitation | Reconsider when |
|---|---|---|---|---|---|
| Frontend-only application | Backend processing | Rules can execute locally | Simpler infrastructure and local input processing | Limited external verification | Authoritative external records are required |
| React | Vanilla JavaScript or Vue | Multiple interactive UI states | Structured interactive components | Runtime dependency and learning cost | Interface becomes much simpler or platform changes |
| TypeScript | Plain JavaScript | Strongly defined results and props | Catches many incompatible changes | Additional tooling and annotations | Project requirements substantially change |
| Local format validation | Registry integration | Current task focuses on structure | Fast and independent of API availability | Cannot confirm issuance | Official verification becomes required |
| Reference mappings | External reference service | Small predefined dictionaries | Fast direct access | Requires maintenance | Dataset becomes large or frequently changing |
| No database | Persistent database | No saved history required | Reduces operational complexity | No persistent records | Accounts or historical reporting are required |
| No external MCA integration | Authorized registry service | Existing validation relies on encoded fields | No API credentials or runtime queries | Cannot verify actual registration | Authorized registry access is available and required |
| Three status categories | Binary valid/invalid | Reference uncertainty exists | More honest interpretation | Additional user-facing complexity | Complete authoritative data removes the uncertainty |
| Separate field checks | One large regex | Specific diagnostics are important | Multiple actionable errors | More individual rules | Only a basic yes/no format check is needed |
| Preserve leading zeros | Numeric conversion | Identifiers require fixed widths | Retains original meaning | Numeric comparisons need explicit conversion | A field genuinely represents a numerical quantity |
| Preserve duplicates | Deduplicate automatically | Maintain input-row correspondence | Predictable auditability | Repeated entries consume memory | Unique identifier reporting is requested |
| Native clipboard behaviour | Custom programmatic insertion | Browser editing history matters | Preserves expected editing controls | Large pastes can take longer | Measured delays require a thoroughly tested alternative |
| Pagination | Render every row | Large result sets create expensive HTML | Bounded visible results | Requires navigation | Continuous scrolling or virtualization is requested |
| On-demand validation | Validate every keystroke | Large input should stay editable | Avoids repeated engine work | Requires explicit submission | Real-time validation becomes important |
| Plain CSS | Styling framework | Manageable interface size | Direct styling control | Manual responsive maintenance | Design-system complexity grows |
| Automated testing | Manual-only testing | Many rules and browser interactions | Repeatable verification | Maintenance and execution cost | Test strategy evolves with project scope |
| GitHub Actions | Local-only verification | Shared repeatable verification | Independent CI environment | Requires workflow maintenance | Hosting or CI infrastructure changes |
| Vercel hosting | Self-hosting or other static hosts | Application produces static Vite assets | Simple delivery workflow | Platform dependency | Hosting requirements or backend needs change |

**Self-assessment**

1. Which decision produces the largest privacy benefit?
2. Which optimization reduces rendering cost without reducing stored results?
3. Which decisions would change first if FileSure requested official company verification?

---

# Chapter 19 — How to become independently comfortable with this project

The most useful way to study this project is to follow individual pieces of data through the code.

## Study session 1 — Understand one valid CIN

Open these files in order:

1. `index.html`
2. `main.tsx`
3. `App.tsx`
4. `validate.ts`
5. `cin.ts`
6. `reference.ts`
7. `types.ts`
8. `Results.tsx`

Keep this identifier beside you:

```text
L17110MH1973PLC019786
```

For every variable you encounter, ask yourself what value it currently contains.

You should eventually be able to trace:

```text
text
  ↓
validateBatch
  ↓
interpret
  ↓
readCin
  ↓
Company details
  ↓
Result status
  ↓
Batch summary
  ↓
Results
  ↓
Row
```

## Study session 2 — Understand unsuccessful cases

Use these four examples:

```text
AAA1234
123-4567
U12345ZZ2020PTC123456
X12A45ZZ0000XYZ12B456
```

For each example, independently predict:

- Which detection condition succeeds?
- Which reader is called?
- Which fields are extracted?
- Which messages are collected?
- What entity is returned?
- Which final status is selected?

Then compare your prediction with the actual website.

## Study session 3 — Understand React state

Focus on the following variables.

```text
text
batch
start
input
redo
```

Trace their behaviour through:

1. Initial page load.
2. Loading the sample.
3. Checking identifiers.
4. Moving to the next page with a larger batch.
5. Revalidating.
6. Editing an identifier.
7. Clearing the textarea.

A useful mental model is:

| Action | Text | Results | Page |
|---|---|---|---|
| Initial load | Empty | Absent | 0 |
| Try sample | Sample | Absent | Existing offset, not displayed |
| Check | Preserved | Calculated | Reset to 0 |
| Next | Preserved | Preserved | Increased |
| Edit | Updated | Removed | Existing offset, not displayed |
| Recheck | Preserved | Recalculated | Reset to 0 |
| Clear | Empty | Removed | Existing offset, not displayed |

An important detail is that editing and clearing remove the batch. The explicit page reset occurs during checking.

## Study session 4 — Understand testing

Start with a single test:

```bash
npm test -- -t "complete company interpretation"
```

Then study:

```bash
npm test -- -t "random numbers"
```

And:

```bash
npm test -- -t "independent errors"
```

These commands demonstrate how individual Vitest cases can be selected by test name.

For the complete application:

```bash
npm run check:all
```

Read failures carefully before changing any code.

A test failure usually contains:

- The failing test name.
- The affected file.
- The expected value.
- The received value.
- The assertion location.

These five pieces of information provide a starting point for debugging.

## Study session 5 — Understand real development history

Run:

```bash
git log --oneline
```

Then inspect:

```bash
git diff d509a13 1559896 -- src/App.tsx
```

```bash
git diff d509a13 1559896 -- src/Results.tsx
```

```bash
git diff d509a13 1559896 -- src/core/validate.ts
```

Finally:

```bash
git diff 1559896 d68b542 -- src
```

The last command illustrates a small domain-data improvement accompanied by a corresponding automated test.

These are useful examples of different engineering tasks.

- Correcting browser behaviour.
- Correcting state ownership.
- Improving classification rules.
- Extending reference information.
- Protecting behaviour with tests.

## 19.1 Your independent understanding checklist

Before considering yourself ready to explain this project, check whether you can do the following without relying on a prepared speech.

- [ ] Explain the difference between CIN and LLPIN.
- [ ] Split a CIN into six fields.
- [ ] Explain zero-based indexing.
- [ ] Explain how `.slice()` works.
- [ ] Read basic regular expressions.
- [ ] Explain why a 21-digit number remains unknown.
- [ ] Explain errors versus warnings.
- [ ] Explain why the review category exists.
- [ ] Trace textarea contents into `validateBatch()`.
- [ ] Describe the returned result object.
- [ ] Explain React state and props.
- [ ] Explain why editing removes previous results.
- [ ] Explain pagination calculations.
- [ ] Explain the difference between validation and rendering performance.
- [ ] Locate the reference dictionaries.
- [ ] Explain one confirmed historical defect.
- [ ] Explain the current 158 test executions.
- [ ] Run relevant npm verification commands.
- [ ] Inspect a Git diff.
- [ ] Explain GitHub Actions.
- [ ] Explain the difference between CI and Vercel deployment.
- [ ] Describe how you would verify an AI-assisted modification.

## 19.2 The central engineering idea to remember

The application has a deliberately understandable data flow.

**The user supplies text. The engine converts that text into structured results. React displays those results. CSS adapts their appearance. Tests verify the behaviour. GitHub preserves the history. Vercel delivers the application.**

Once you understand that relationship, most interview modifications become questions about which layer should change.

---

# Chapter 20 — Final status and stopping point

## 20.1 Final technical status

| Item | Final verified status |
|---|---|
| Application implementation | Complete |
| Local branch | `main` |
| GitHub branch | `main` |
| Local and remote synchronization | Identical |
| Working directory | Clean |
| Unpushed legitimate changes | None |
| New features implemented during Task 6A | None |
| New commits during Task 6A | None |
| TypeScript | Passed |
| Oxlint | Passed |
| Vitest | 130/130 passed |
| Playwright | 28/28 passed |
| **Total automated executions** | **158/158 passed** |
| Production build | Passed |
| GitHub Actions | Successful |
| Live availability | HTTP 200 |
| Physical mobile testing | Confirmed by you |
| AI conversation exports | Excluded and untouched |
| Assignment submission | Not performed |

### Final commit hash

```text
6eb1cb2a5b27f7ce9d2dca8a17f745046d093e08
```

### Final links

- [GitHub repository](https://github.com/mohsin-ghub/cin-checker)
- [Production website](https://cin-checker-ruby.vercel.app/)
- [Current GitHub Actions verification](https://github.com/mohsin-ghub/cin-checker/actions/runs/52308446789)

The current verification included a fresh local production build, the complete local automated test suite and a live HTTP availability check. The previous production browser-testing record also shows all 28 executions passing. I did not trigger another deployment because no source changes were required.

## 20.2 Remaining FileSure submission work

Based on your instructions and the documented repository context, the outstanding non-implementation work is:

| Requirement | Status |
|---|---|
| Completed application | Complete |
| Public GitHub repository | Available |
| Public deployed website | Available |
| Documentation and setup instructions | Complete |
| Automated testing | Complete |
| Independent project understanding | Study material provided in this conversation |
| Genuine AI conversation exports | Intentionally pending |
| Personal technical explanation or demonstration | Pending your independent preparation |
| Final review against original assignment instructions | Pending |
| Actual assignment submission | Pending |

The precise submission format, video requirements and any additional checklist items should ultimately be confirmed against the original FileSure instructions. I have not assumed unverified requirements from an unavailable assignment document.

## 20.3 Confirmation of task boundaries

During Task 6A:

- I did not modify application source code.
- I did not implement the hypothetical interview features.
- I did not add study notes to GitHub.
- I did not generate a demonstration narration.
- I did not create, export, reconstruct or modify AI conversation history.
- I did not stage assignment PDFs or personal files.
- I did not create additional Git branches.
- I did not rewrite Git history.
- I did not submit the assignment.

**Task 6A is complete. The repository remains synchronized at the approved production commit, and the project handover material is contained entirely in this conversation.**
