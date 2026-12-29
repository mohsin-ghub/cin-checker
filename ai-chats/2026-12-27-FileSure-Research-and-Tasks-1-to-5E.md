## User | 2026-12-27T16:22:10.144Z

I am building a take-home assignment for FileSure's AI Builder\
Internship. I have attached two PDFs containing the project\
requirements and submission instructions.\
\
Act as a senior software engineer working with me on this project.\
\
Before writing any code, read both PDFs completely and understand\
the problem, evaluation criteria, submission requirements and\
constraints.\
\
We are building a lightweight, production-quality web application\
that validates and interprets Indian Corporate Identity Numbers\
(CINs) and Limited Liability Partnership Identification Numbers\
(LLPINs), including bulk input with one identifier per line.\
\
Our priorities are correctness, simplicity, maintainability,\
performance, clear error handling and an intuitive responsive\
user experience for CAs, lawyers and business owners.\
\
PHASE 1 — DOMAIN RESEARCH AND REQUIREMENT VERIFICATION\
\
Do not write application code, initialize a project, install\
dependencies, create files or implement the UI during this phase.\
\
First, independently research the official CIN and LLPIN formats\
using available web research capabilities.\
\
Prioritize authoritative sources such as the Ministry of Corporate\
Affairs, Government of India publications, official regulatory\
documents and government company records.\
\
Cross-check important claims. Do not invent validation rules,\
company classifications, historical codes or source URLs.\
\
If you cannot access a source, explicitly say so.\
\
Investigate the following:\
\
1\. CIN STRUCTURE\
\- Exact length.\
\- Position and meaning of each component.\
\- Allowed characters.\
\- Listing status indicators.\
\- Industry classification segment.\
\- State and union territory codes.\
\- Incorporation year.\
\- Company classification.\
\- Registration number.\
\- Leading zero handling.\
\
2\. COMPANY CLASSIFICATION CODES\
\
Research currently recognized and documented historical codes,\
including public, private, one-person, government, non-profit,\
foreign subsidiary and unlimited liability classifications.\
\
Check whether different authoritative sources provide different\
lists.\
\
Do not assume a single source contains every valid classification.\
\
3\. STATE AND UNION TERRITORY CODES\
\
Research the codes specifically used in Indian CINs.\
\
Investigate historical codes, renamed states, merged union\
territories and differences between CIN codes and other state\
abbreviation systems.\
\
Provide the evidence supporting each mapping.\
\
4\. LLPIN STRUCTURE\
\
Research the recognized LLPIN format, character requirements,\
separator rules and documented exceptions.\
\
Explain what information can actually be derived from an LLPIN\
without an external company registry.\
\
Keep foreign LLP identifiers outside scope unless the assignment\
requires them.\
\
5\. VALIDITY DEFINITION\
\
Distinguish between:\
\- Structural format validation.\
\- Semantic validation.\
\- Actual company registration verification.\
\
Determine which level is justified by FileSure's assignment.\
\
Our preliminary scope is local format and semantic validation\
without a live MCA lookup. Challenge this assumption if the\
requirements or evidence suggest otherwise.\
\
6\. AMBIGUITIES AND USER INPUT POLICIES\
\
Review the following proposed decisions:\
\
\- Normalize lowercase ASCII letters to uppercase.\
\- Trim surrounding whitespace.\
\- Ignore blank lines while preserving original line numbers.\
\- Preserve duplicates and original input order.\
\- Do not silently remove internal spaces.\
\- Do not silently substitute similar-looking characters.\
\- Explain missing LLPIN hyphens.\
\- Require one identifier per line.\
\- Reject year 0000 and future incorporation years as application\
&#x20; plausibility checks.\
\- Avoid arbitrary minimum incorporation years.\
\- Preserve leading zeros.\
\- Report multiple independently identifiable errors.\
\- Never fabricate unavailable LLPIN information.\
\- Clearly distinguish unsupported reference codes from proven\
&#x20; structural errors.\
\- Avoid claiming that an identifier is officially registered.\
\
For each decision, state whether it is supported by an official\
rule, a reasonable product policy or an unresolved assumption.\
\
Challenge any incorrect or overly restrictive decision.\
\
7\. EDGE CASES\
\
Identify realistic mistakes users may make when copying and\
pasting identifiers, including:\
\
\- Invalid character positions.\
\- Incorrect lengths.\
\- Missing or incorrect separators.\
\- Unknown codes.\
\- Whitespace and line-ending variations.\
\- Unicode punctuation and invisible characters.\
\- Mixed valid and invalid identifiers.\
\- Multiple identifiers on one line.\
\- Extremely long input.\
\- Large batches.\
\- Random text and unsupported identifiers.\
\
8\. REQUIRED OUTPUT\
\
Return the following in a structured report:\
\
A. Your understanding of the assignment.\
B. Mandatory requirements and explicit exclusions.\
C. Verified CIN structure table.\
D. Verified LLPIN structure table.\
E. Company classification mapping with supporting sources.\
F. State and historical code mapping with supporting sources.\
G. Ambiguity resolution table.\
H. Recommended validation rules.\
I. Error-handling decision table.\
J. Representative valid and invalid test cases with expected\
&#x20;  results.\
K. Remaining uncertainties, conflicting evidence and risks.\
L. Source references with direct working URLs and relevant\
&#x20;  document sections or page numbers.\
\
Clearly separate verified facts from assumptions.\
\
Do not recommend unnecessary features.\
Do not add registry integrations, authentication, databases,\
AI features or other functionality outside the assignment.\
\
Do not make any code or filesystem changes.\
\
Stop after Phase 1 and wait for my review before implementation.


## Codex | 2026-12-27T16:22:14.737Z

I’ll use the PDF skill to read both attachments, then check the format rules against government sources and actual filings. I’ll keep Phase 1 read-only and return the report here.

## Codex | 2026-12-27T16:23:45.885Z

I’ve read all six pages. FileSure asks for an explanation of each identifier and gives no registry lookup requirement. I also found a real source conflict over `FLC`, so I’ll check it against company records before recommending a label.

## Codex | 2026-12-27T16:25:47.215Z

Actual records show why a generic state list would cause errors. MCA lists `PN` for a Pune company, and filings show both `TG` and `TS` for Telangana. I’ll distinguish codes backed by records from those supported only by secondary references.

## Codex | 2026-12-27T16:27:38.315Z

I found two more distinctions that affect validation. MCA’s newer incorporation guidance uses NIC 2008, while the survey manual describes NIC 2004. MCA also prints LLPINs with a hyphen, while a financial reporting manual counts seven alphanumeric characters. I’ll account for both in the recommendations and tests.

## Codex | 2026-12-27T16:34:51.276Z

# Phase 1 — Domain research and requirement verification

**Project:** FileSure AI Builder Internship — CIN Checker  
**Status:** Research completed. Implementation pending your review.

I have read all six pages of the two supplied PDFs and independently researched the identifier formats using government publications, MCA records, Gazette notifications, regulatory documents and supporting secondary sources.

**My recommendation is to proceed with a lightweight, entirely local validator that performs structural validation, limited semantic validation and identifier interpretation.** A live MCA lookup is unnecessary for the assignment as written.

There are several important findings that should influence implementation.

- Government sources disagree about the meaning of certain company classification codes.
- Some legitimate CIN jurisdiction codes are missing from commonly published state-code lists.
- MCA's industry classification system has changed over time.
- LLPINs cannot reliably reveal the state, incorporation year or listing status.
- An identifier can have a valid format even when the associated company has been dissolved.

These distinctions matter for both the application's correctness and the explanation of our engineering decisions during the interview.

---

# A. Understanding of the assignment

## A.1. Documents reviewed

| Document | Pages reviewed | Purpose |
|---|---:|---|
| :codex-file-citation{path="C:/Users/admin/Desktop/CIN checker _ FileSure.pdf" purpose="source"} | 1–3 | Project requirements, evaluation criteria, deliverables and interview expectations |
| :codex-file-citation{path="C:/Users/admin/Desktop/CIN checker _ FileSure1.pdf" purpose="source"} | 1–3 | Submission form, accessibility requirements, video instructions and submission restrictions |

Both documents were read completely, including their submission instructions and linked destinations.

## A.2. The actual problem

FileSure wants a web page where someone can paste a list of Indian corporate identifiers, one per line, and immediately understand each identifier.

The intended users include:

- Chartered accountants
- Lawyers
- Business owners

For example, a user might paste the following:

```text
L17110MH1973PLC019786
AAA-1234
U72900KA2020PTC123456
INVALID
```

Each line should receive an independent, understandable result.

The application should answer the following questions wherever the information is available.

1. Does the identifier have a valid format?
2. If it fails validation, what exactly is wrong?
3. Does it identify a company or an LLP?
4. Is the company listed or unlisted according to its CIN?
5. Which state or jurisdiction does the CIN encode?
6. What is the incorporation year?
7. What company classification does it encode?

The first PDF, page 1, provides two examples.

| Identifier | Expected interpretation |
|---|---|
| `L17110MH1973PLC019786` | Listed public limited company, Maharashtra, incorporated in 1973 |
| `AAA-1234` | LLP, with a correctly formatted LLPIN |

The assignment explicitly expects independent research into the CIN format.

## A.3. Evaluation criteria

| Category | Points | What this means for our project |
|---|---:|---|
| AI steering | **35** | Demonstrate research, verification, critical thinking and corrections to AI-generated assumptions |
| System architecture | **20** | Keep validation logic understandable, modular and independently testable |
| Functionality | **20** | Correct parsing, interpretation, validation and handling of unusual inputs |
| Presentation | **15** | Clearly explain the finished product, decisions, limitations and AI collaboration |
| Design | **10** | Professional, responsive and intuitive experience |
| **Total** | **100** | |

An important observation is that AI steering and system architecture together account for **55% of the available marks**.

Researching conflicting evidence and documenting our decisions is directly relevant to the evaluation.

The assignment also states that automated checks and AI will assess submissions. We should therefore expect unusual inputs and boundary cases beyond the examples in the PDF.

## A.4. Time and scope

FileSure describes the assignment as approximately three hours of work.

That is a strong signal to favour a small, maintainable solution with excellent execution.

The supplied PDFs show a submission deadline of **Wednesday, 30 December 2026, at 11:59 PM IST**, with the year inferred from the PDF capture date.

---

# B. Mandatory requirements and explicit exclusions

## B.1. Mandatory functional requirements

| Requirement | Mandatory | Evidence |
|---|---|---|
| Web-based application | Yes | Project PDF, page 1 |
| CIN validation | Yes | Project PDF, page 1 |
| LLPIN validation | Yes | Project PDF, page 1 |
| Bulk input | Yes | Project PDF, page 1 |
| One identifier per line | Yes | Project PDF, page 1 |
| Individual validation results | Yes | Project PDF, page 1 |
| Specific error explanations | Yes | Project PDF, page 1 |
| Company or LLP identification | Yes | Project PDF, page 1 |
| Listed or unlisted interpretation | Where encoded | Project PDF, page 1 |
| State interpretation | Where encoded | Project PDF, page 1 |
| Incorporation year interpretation | Where encoded | Project PDF, page 1 |
| Company type interpretation | Where encoded | Project PDF, page 1 |
| Responsive mobile and desktop experience | Yes | Project PDF, page 2 |
| Empty, incorrect and very long input handling | Yes | Project PDF, page 2 |
| Publicly accessible deployment | Yes | Both PDFs |

Industry code and registration number interpretation are useful for understanding CIN structure, although the assignment does not explicitly require displaying those two fields.

## B.2. Mandatory submission requirements

All four deliverables are required.

| Deliverable | Requirements |
|---|---|
| Live application | Public URL, accessible without authentication. Localhost and downloaded files are insufficient. |
| GitHub repository | Public repository containing all project code |
| AI conversations | Complete, unedited conversations, including user prompts, exported as Markdown files under `ai-chats` |
| Demonstration video | Approximately five minutes, maximum ten minutes, with screen, face and voice |

Additional submission constraints from the second PDF:

- Every submitted link must work without signing in.
- The form accepts up to ten AI chat share links, one per line.
- ChatGPT or Claude share links must use the platform's sharing functionality.
- Editor-based AI conversations should be exported using the editor's history functionality.
- The repository must contain the original Markdown chat exports.
- PDFs, screenshots and AI-reconstructed transcripts are unacceptable substitutes.
- The video can be hosted on unlisted YouTube, Loom or Google Drive.
- The optional submission notes field accepts 600 characters.
- The submission can only be made once.
- Missing AI conversations or video will prevent review.

**This conversation is part of the required AI history.** Preserve its original export when preparing the submission. We should also avoid entering credentials, tokens or private information into project conversations because the assignment requires making them available for review.

## B.3. Video and interview requirements

The demonstration must cover:

- Using the application as a customer would.
- Following an example from input through validation to output.
- Explaining how the application is organised.
- Explaining design and engineering decisions.
- Describing how AI was directed.
- Showing a genuine AI mistake and how it was identified and corrected.

FileSure explicitly rejects scripted presentations and asks candidates to explain the project in their own words.

Shortlisted candidates will participate in a 30-minute live session involving a modification to their own project using AI tools.

## B.4. Scope exclusions

The PDFs do not explicitly prohibit every item below. They simply do not require them. Your current instructions additionally exclude them from our project.

| Functionality | Decision |
|---|---|
| Live MCA company lookup | Exclude |
| Verification of company existence | Exclude |
| Current company operating status | Exclude |
| Director information | Exclude |
| Financial information | Exclude |
| Authentication | Exclude |
| Database | Exclude |
| AI-powered identifier validation | Exclude |
| Foreign company registration numbers, FCRN | Exclude |
| Foreign LLP identification numbers, FLLPIN | Exclude |
| PAN, GSTIN, DIN and other identifiers | Exclude |

We should maintain this scope unless the assignment requirements change.

---

# C. Verified CIN structure

## C.1. Definition

A Corporate Identity Number is an identifier allotted by the Registrar to a company following incorporation.

Section 7(3) of the Companies Act, 2013 establishes the allotment of a distinct corporate identity number.

The detailed structure is independently documented in the Government's Annual Survey of Industries instruction manual and the Financial Intelligence Unit's reporting manual.

Sources:

- [Companies Act, 2013 — Section 7(3)](https://www.indiacode.nic.in/bitstream/123456789/2114/5/A2013-18.pdf?v=20260526072457#page=31)
- [Annual Survey of Industries 2024–25 — Sections 3.3.3 and 3.3.3.1](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=24)
- [FIU-IND FINGate manual — Pages 70–71](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70)

## C.2. Visual breakdown

Using FileSure's example:

```text
L  | 17110 | MH | 1973 | PLC | 019786
│      │      │     │      │       │
│      │      │     │      │       └─ Registration number
│      │      │     │      └───────── Company classification
│      │      │     └──────────────── Incorporation year
│      │      └────────────────────── State or jurisdiction
│      └───────────────────────────── Industry code
└──────────────────────────────────── Listing status
```

The separators above are explanatory. They do not occur in the CIN itself.

## C.3. Verified structure table

Positions below are one-based and inclusive.

| Positions | Length | Component | Expected characters | Example | Meaning |
|---|---:|---|---|---|---|
| 1 | 1 | Listing status | `L` or `U` | `L` | Listed |
| 2–6 | 5 | Industry code | ASCII digits | `17110` | Industry classification |
| 7–8 | 2 | State or jurisdiction | Uppercase letters | `MH` | Maharashtra |
| 9–12 | 4 | Incorporation year | ASCII digits | `1973` | Year of incorporation |
| 13–15 | 3 | Company classification | Uppercase letters | `PLC` | Public limited company |
| 16–21 | 6 | Registration number | ASCII digits | `019786` | Registrar-assigned registration sequence |
| **Total** | **21** | | | | |

**Confidence: High.**

The six-segment structure is independently supported by both government manuals referenced above.

## C.4. Listing status

| Code | Meaning |
|---|---|
| `L` | Listed |
| `U` | Unlisted |

The first character is restricted to these two documented values.

Examples:

| Beginning | Result |
|---|---|
| `L17110…` | Recognised |
| `U17110…` | Recognised |
| `X17110…` | Invalid listing indicator |
| `117110…` | Invalid listing indicator |

### Important limitation

The identifier provides an encoded listing indicator. It cannot independently establish that a company is currently listed on a particular exchange.

An old CIN may also reflect an earlier company status.

The result should communicate the information encoded in the submitted CIN.

## C.5. Industry classification

Positions 2–6 contain a five-digit industry code.

An important discrepancy emerged during research.

| Source | Industry classification guidance |
|---|---|
| Annual Survey of Industries manual | Refers to NIC 2004 |
| MCA SPICe+ V3 incorporation guidance | Introduces five-digit NIC 2008 classifications |
| MCA SPICe+ FAQ 14 | Identifies the selected primary NIC code as the code used for the CIN |

Source: [MCA FAQs on Incorporation and Allied Matters, January 2023 — Questions 4 and 14](https://mca.gov.in/content/dam/mca/pdf/SPICEplus-and-linked-filings-FAQs-V3-20230122.pdf#page=1).

These findings make a single-version industry-code whitelist inappropriate for this project.

Older records can also contain broad or residual industry values such as `99999`.

For example, a Haryana government utility document contains `U99999HR1999SGC034165`. [Haryana RERA — DHBVN document, page 1](https://haryanarera.gov.in/project/view_uploaded_Document_open/cd2e9f2084ODM4OQ%3D%3D#page=1).

### Recommendation

- Require exactly five ASCII digits.
- Preserve all five digits.
- Do not restrict them to a modern NIC catalogue.
- Do not attempt to infer an industry description unless its classification version is reliably established.
- Do not reject `99999` merely because it appears unusual.

A complete industry catalogue would introduce complexity without addressing an explicit assignment requirement.

## C.6. State or jurisdiction

Positions 7–8 contain a jurisdiction indicator.

The usual interpretation is the state or union territory associated with the company's registration or registered office.

However, records also contain jurisdiction-specific codes such as `PN` for Pune.

Consequently, requiring every code to correspond to a current Indian state abbreviation would incorrectly reject legitimate historical records.

Detailed findings appear in Section F.

## C.7. Incorporation year

Positions 9–12 contain four digits representing the incorporation year.

Examples:

| Value | Recommended interpretation |
|---|---|
| `1973` | Valid year |
| `1915` | Valid historical year |
| `2026` | Valid in 2026 |
| `0000` | Implausible year |
| `2027` | Future year during 2026 |
| `19A3` | Structural error |

An MCA list of Section 25 companies includes:

`U55102BR1915NPL000010`

This is Bankipore Club Limited, incorporated in 1915.

Source: [MCA List of Section 25 Companies — Serial number 21](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf).

That example establishes why modern incorporation-year cut-offs would be inappropriate.

## C.8. Company classification

Positions 13–15 contain a three-letter classification identifying the type or ownership category encoded in the CIN.

The government manuals describe this segment as an ownership code.

It can represent different dimensions, including:

- Public or private company status
- Government ownership
- Foreign subsidiary classification
- Non-profit status
- Unlimited liability
- One-person companies

A CIN does not necessarily encode every legal characteristic of the company simultaneously.

Detailed findings appear in Section E.

## C.9. Registration number and leading zeros

Positions 16–21 contain six digits.

Examples:

| Registration segment | Structural result |
|---|---|
| `019786` | Pass |
| `000010` | Pass |
| `000001` | Pass |
| `98765` | Too short |
| `1234567` | Too long |
| `12A456` | Invalid character |

Leading zeros are meaningful parts of the identifier's representation.

**All identifier components should be preserved as text.**

A numeric interpretation would turn `019786` into `19786`, destroying the original representation.

I found no sufficiently authoritative general rule establishing that every CIN ending in `000000` must be rejected. That value should remain an unresolved allocation question rather than becoming an invented structural restriction.

---

# D. Verified LLPIN structure

## D.1. Definition

LLPIN stands for Limited Liability Partnership Identification Number.

It identifies an LLP registered in India.

MCA's published registries provide direct evidence of the formatted identifier.

Examples from official records include:

- `AAA-0001`
- `AAA-0002`
- `AAB-9711`
- `AAB-9999`
- `AAC-0001`

Sources:

- [MCA List of LLPs Registered During 2009 — Page 1](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1)
- [MCA List of LLPs Registered During 2014 — Serial numbers 1 and 287–290](https://www.mca.gov.in/Ministry/pdf/List_of_LLPs_2014.pdf)

## D.2. Visual breakdown

```text
AAA  -  1234
 │   │    │
 │   │    └─ Four-digit number
 │   └────── ASCII hyphen
 └────────── Three-letter series
```

## D.3. Structure table

| Positions | Length | Component | Expected characters | Example |
|---|---:|---|---|---|
| 1–3 | 3 | Letter series | Uppercase ASCII letters | `AAA` |
| 4 | 1 | Separator | ASCII hyphen-minus | `-` |
| 5–8 | 4 | Numeric component | ASCII digits | `1234` |
| **Total** | **8** | | | `AAA-1234` |

The conventional printed representation contains seven alphanumeric characters and one separator.

**Confidence: High for the conventional displayed format.**

## D.4. Separator discrepancy

There is a meaningful difference between sources.

| Source | Representation |
|---|---|
| FileSure assignment | `AAA-1234` |
| MCA published LLP lists | Hyphenated representation |
| FIU-IND reporting manual, page 71 | Describes LLPIN as seven alphanumeric characters |

The FIU reporting convention does not count the hyphen as an alphanumeric character.

Source: [FIU-IND FINGate Manual — Page 71](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=71).

### Recommended decision

Use the conventional hyphenated representation required by the assignment.

For `AAA1234`, explain that the separator is missing.

Suggested wording:

> Missing hyphen after the first three letters. Expected AAA-1234.

This is a formatting decision consistent with FileSure's example and MCA's published records. We should avoid claiming that every government reporting system universally requires the hyphen.

## D.5. Documented series behaviour

The MCA's 2014 LLP registration list contains the following entries.

| Serial number | LLPIN |
|---:|---|
| 287 | `AAB-9997` |
| 288 | `AAB-9998` |
| 289 | `AAB-9999` |
| 290 | `AAC-0001` |

This is direct evidence of series progression and leading-zero preservation.

It also suggests that `0000` may be skipped during allocation. One observed transition is insufficient to establish a universal statutory prohibition.

I recommend checking the four-digit structure without claiming that every possible combination has been allocated.

## D.6. What can be inferred locally?

| Information | Derivable from LLPIN? | Explanation |
|---|---|---|
| Entity category | Yes | Recognisable domestic LLPIN format |
| Letter series | Yes | First three letters |
| Numeric component | Yes | Last four digits |
| Structural validity | Yes | Local validation |
| State | No | No independently verified state field |
| Incorporation year | No | No year field |
| Listing status | No | No listing-status field |
| Company classification | No | LLPs use a different identifier scheme |
| LLP name | No | Requires registry data |
| Current registration status | No | Requires registry data |
| Partners | No | Requires registry data |
| Registered address | No | Requires registry data |

### Recommended interpretation

For `AAA-1234`:

| Field | Result |
|---|---|
| Format | Valid |
| Entity | LLP |
| State | Not encoded in LLPIN |
| Incorporation year | Not encoded in LLPIN |
| Listing status | Not applicable |
| Entity type | Limited Liability Partnership |

The application should never infer that the `AAA` series represents a particular state or year.

## D.7. Foreign LLPs

Government reporting documentation treats LLPIN and FLLPIN as separate identifier categories.

Source: [FIU-IND FINGate Manual — Pages 69–71](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=69).

FileSure's assignment does not require foreign LLP identifiers.

They remain outside scope.

---

# E. Company classification mapping

## E.1. Authoritative source comparison

Two particularly useful government sources are:

1. [Annual Survey of Industries 2024–25 — Section 3.3.3.1](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=25)
2. [FIU-IND FINGate Manual — Pages 70–71](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70)

Both document a substantial set of CIN ownership codes.

Neither provides a complete modern list. MCA and Gazette records contain additional codes such as `OPC` and `PLN`.

## E.2. Recommended classification reference

| Code | Recommended display meaning | Evidence | Confidence |
|---|---|---|---|
| `PLC` | Public limited company | ASI and FIU | High |
| `PTC` | Private limited company | ASI and FIU | High |
| `OPC` | One Person Company | MCA OPC guidance and Gazette records | High |
| `GOI` | Central government company | ASI and FIU | High |
| `SGC` | State government company | ASI and FIU | High |
| `NPL` | Non-profit company | ASI, FIU and MCA Section 25 records | High |
| `FTC` | Private limited subsidiary of a foreign company | ASI and FIU | High |
| `FLC` | Public company with foreign ownership classification | ASI, supported by secondary methodology, conflicting FIU definition | Qualified |
| `ULL` | Public company with unlimited liability | ASI and FIU | High |
| `ULT` | Private company with unlimited liability | ASI and FIU | High |
| `GAP` | Public guarantee or association company | ASI and FIU, with different wording | High for code, qualified wording |
| `GAT` | Private guarantee or association company | ASI and FIU, with different wording | High for code, qualified wording |
| `PLN` | Nidhi company | Gazette records and secondary classification references | Moderate to high |

**Recommended initial reference set: 13 codes.**

This is an evidence-backed working set. I cannot establish that it is exhaustive across every historical MCA record.

## E.3. Public and private companies

| Code | Meaning |
|---|---|
| `PLC` | Public limited company |
| `PTC` | Private limited company |

A common implementation mistake is to equate public companies with listed companies.

A public limited company may be unlisted.

For example:

`U12345MH2020PLC123456`

This has an unlisted indicator and a public limited classification. Those two fields are compatible.

## E.4. One Person Company

The Companies Act, 2013 recognises One Person Companies.

MCA also publishes guidance specifically for OPC incorporation.

Sources:

- [MCA — Incorporating a One Person Company in India, Chapter 1](https://mca.gov.in/content/dam/mca/pdf/mca-services/company-e-filing/incorporation-change-services/Incorporating%20a%20One%20Person%20Company%20OPC%20in%20India.pdf#page=2)
- [Gazette of India, 24 May 2025 — Page 107 onward](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107)

Examples appearing in official records include:

- `U80904BR2021OPC053242`
- `U74910JK2022OPC013736`

The absence of `OPC` from the ASI ownership table demonstrates that the table is incomplete for our intended use.

## E.5. Government companies

| Code | Meaning |
|---|---|
| `GOI` | Government of India or Union government company |
| `SGC` | State government company |

Official examples:

| CIN | Interpretation |
|---|---|
| `U05004LD1987GOI004937` | Government of India company, Lakshadweep |
| `U40109UR2001SGC025867` | State government company, Uttarakhand |
| `U10100CT2008SGC020992` | State government company, Chhattisgarh |

Sources:

- [Lakshadweep Development Corporation — Page 1](https://cdn.s3waas.gov.in/s358238e9ae2dd305d79c2ebc8c1883422/uploads/2020/06/2020060166.pdf#page=1)
- [Uttarakhand Power Corporation — Page 1](https://cdnbbsr.s3waas.gov.in/s303412aef4dcdee4f934f7bf599f89783/uploads/2026/05/20260505451408708.pdf#page=1)
- [NCLT order hosted by IBBI — Page 1 and paragraph 2](https://ibbi.gov.in/uploads/order/cf435ac02f081b289dc9edcdf00c4b0c.pdf#page=1)

A `GOI` or `SGC` classification does not establish a precise current government shareholding percentage.

## E.6. Non-profit companies — NPL

`NPL` is supported by the government ownership-code tables and MCA's historical Section 25 company lists.

Historically, Section 25 of the Companies Act, 1956 governed these companies. The corresponding modern framework is Section 8 of the Companies Act, 2013.

Sources:

- [MCA List of Section 25 Companies](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf#page=2)
- [Companies Act, 2013 — Section 8](https://www.indiacode.nic.in/bitstream/123456789/2114/5/A2013-18.pdf?v=20260526072457#page=31)

Recommended display:

**Non-profit company (Section 8 / formerly Section 25)**

Prefer this wording over describing every `NPL` company as having been incorporated under Section 8, particularly for companies incorporated before 2013.

## E.7. Foreign subsidiary classifications — FTC and FLC

This is the most significant classification conflict found during research.

| Source | FTC | FLC |
|---|---|---|
| ASI manual | Private foreign company incorporated in India | Public foreign company incorporated in India |
| FIU manual | Private subsidiary of a foreign company | Financial lease company, public limited |
| BizExpress business-registration methodology | Private subsidiary of an overseas company | Public subsidiary of an overseas company |

Sources:

- [ASI ownership codes](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=25)
- [FIU ownership codes](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70)
- [BizExpress methodology — Company type classification](https://bizexpress.in/business-birth-rate/methodology/)

### Recommendation

- Recognise `FTC`.
- Recognise `FLC`.
- Use the public foreign-company classification supported by the ASI manual for `FLC`, with the discrepancy documented.
- Avoid displaying “Financial Lease Company” as an unquestioned universal definition.
- Do not claim that the CIN proves current foreign ownership.

A company incorporated in India with foreign ownership is distinct from a foreign company identified using a separate FCRN.

## E.8. Unlimited liability

| Code | Meaning |
|---|---|
| `ULL` | Public company with unlimited liability |
| `ULT` | Private company with unlimited liability |

Both government manuals document these classifications.

A common mistake would be accepting only `PLC`, `PTC` and `OPC`, which would reject these documented categories.

## E.9. Guarantee and association companies

| Code | Recommended description |
|---|---|
| `GAP` | Public guarantee or association company |
| `GAT` | Private guarantee or association company |

The ASI manual uses guarantee and association terminology. FIU uses general association terminology.

Both sources establish the codes' existence and public/private distinction.

We should recognise them without inventing additional legal attributes.

## E.10. Nidhi companies — PLN

This is another important finding.

The Gazette of India contains the following entry:

| CIN | Company |
|---|---|
| `U65990BR2021PLN051239` | HDS India Nidhi Limited |

Source: [Gazette of India, 9 May 2026 — Page 126, notice ending in 210, entry 11](https://egazette.gov.in/WriteReadData/2026/272398.pdf#page=126).

This provides strong evidence that `PLN` occurs in actual CIN records.

The accompanying company name supports the Nidhi interpretation. Secondary classification references also associate `PLN` with Nidhi companies.

**Recommendation:** Include `PLN` as Nidhi company, while recording that I did not locate an authoritative exhaustive MCA code dictionary explicitly defining that expansion.

## E.11. Unsupported classifications

Suppose the application receives:

`U12345MH2020XYZ123456`

The classification occupies the correct positions and contains three letters.

The application has no evidence that `XYZ` is an officially recognised classification.

Recommended result:

> Unrecognised company classification “XYZ” at positions 13–15.

We should avoid inventing a meaning or asserting that any unfamiliar three-letter combination can never occur in an MCA record.

---

# F. State and historical code mapping

## F.1. Key finding

The CIN state segment requires a dedicated reference table.

It should not be generated automatically from:

- Vehicle registration codes
- GST state codes
- ISO 3166-2 codes
- Postal abbreviations
- Current government state abbreviations

Some values overlap, but these systems have different histories and purposes.

### Evidence levels used below

| Level | Meaning |
|---|---|
| **A** | Official company record, government document or direct regulatory filing supports the mapping |
| **B** | Supported by a specialist CIN reference or secondary company records, with incomplete primary verification |
| **C** | Unresolved, conflicting or insufficient evidence |

The general secondary reference used for cross-checking is [CS Pratik K Shah's CIN State Codes Guide — Part 3](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/).

It is useful for comparison, but its omissions and inconsistencies prevent treating it as the sole authority.

## F.2. State and UT mapping

| Code | State or jurisdiction | Evidence | Level |
|---|---|---|---|
| `AN` | Andaman and Nicobar Islands | [Government newspaper, page 4](https://dt.andamannicobar.gov.in/epaper/18052026093603200.pdf#page=4) | A |
| `AP` | Andhra Pradesh | [MCA Section 25 list, entry 37](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf#page=2) | A |
| `AR` | Arunachal Pradesh | [NCLT order, page 2](https://efiling.nclt.gov.in/nclt/public/order_view.php?path=L0VmaWxlX0RvY3VtZW50L25jbHRkb2MvY2FzZWRvYy8xODA2MTIxMDAwOTcyMDIzLzA0L09yZGVyLUNoYWxsZW5nZS8wNF9vcmRlci1DaGFsbGFuZ2VfMDA0XzE3MTM4NjYyNDQxODA4MTIzODk2NjI3ODYwNGM3NzU1LnBkZg%3D%3D#page=2) | A |
| `AS` | Assam | [Gazette, May 2025](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107) | A |
| `BR` | Bihar | [MCA Section 25 list, entry 21](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) | A |
| `CH` | Chandigarh | [Gazette, May 2025](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107) | A |
| `CT` | Chhattisgarh | [NCLT order, page 1](https://ibbi.gov.in/uploads/order/cf435ac02f081b289dc9edcdf00c4b0c.pdf#page=1) | A |
| `DD` | Daman and Diu jurisdiction | [NCLT filing, page 3](https://bsmedia.business-standard.com/_media/bs/data/announcements/bse/08102025/75837a31-363b-429b-8c6c-f7e19816ee0b.pdf#page=3) | A |
| `DL` | Delhi | [MCA Section 25 list](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf) | A |
| `DN` | Dadra and Nagar Haveli jurisdiction | [UT Development Corporation, page 1](https://cdn.s3waas.gov.in/s35878a7ab84fb43402106c575658472fa/uploads/2024/01/2024011260.pdf#page=1) | A |
| `GA` | Goa | [Goa Tourism Development Corporation, page 1](https://www.goa.gov.in/wp-content/uploads/2026/11/Goa_Tourisim_Development_Cooperation_Corrigendum_20112026.pdf#page=1) | A |
| `GJ` | Gujarat | [MCA Section 25 list, entry 42](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) | A |
| `HP` | Himachal Pradesh | [Gazette, January 2026](https://egazette.gov.in/WriteReadData/2026/269685.pdf#page=8) | A |
| `HR` | Haryana | [Haryana government document, page 1](https://haryanarera.gov.in/project/view_uploaded_Document_open/cd2e9f2084ODM4OQ%3D%3D#page=1) | A |
| `JH` | Jharkhand | [MCA Section 25 list](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf) | A |
| `JK` | Jammu and Kashmir | [Gazette, May 2025](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107) | A |
| `KA` | Karnataka | [MCA Section 25 list](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) | A |
| `KL` | Kerala | [MCA Section 25 list](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf) | A |
| `LD` | Lakshadweep | [Lakshadweep Development Corporation, page 1](https://cdn.s3waas.gov.in/s358238e9ae2dd305d79c2ebc8c1883422/uploads/2020/06/2020060166.pdf#page=1) | A |
| `LH` | Ladakh | [Sindhu Infrastructure Development Corporation, page 1](https://www.sidcoladakh.org/_files/ugd/a65bb7_c0cc2b91447c4f228bee3d705f41c9c9.pdf#page=1) | A |
| `MH` | Maharashtra | [ASI manual, Section 3.3.3](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=24) | A |
| `ML` | Meghalaya | [Meghalaya Industrial Development Corporation, page 1](https://midc.megindustry.gov.in/documents/Advertisement_Asst_Manager_and_JA.pdf#page=1) | A |
| `MN` | Manipur | [Manipur Tourism Corporation, page 1](https://manipurtourism.gov.in/wp-content/uploads/2020/08/Eco-Tourism-Complex-at-Thangal-Surung-Senapati-District-Manipur.pdf#page=1) | A |
| `MP` | Madhya Pradesh | [MCA Section 25 list](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) | A |
| `MZ` | Mizoram | [Gazette, May 2025](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107) | A |
| `NL` | Nagaland | [Specialist CIN guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/), government search-index evidence | B |
| `OR` | Odisha, formerly Orissa | [Government-hosted company report, page 115](https://www.beeindia.gov.in/WriteReadData/RTF1984/RTF-PDF-e0b7f8e1642e782c_1781682193.pdf#page=115) | A |
| `PB` | Punjab | [MCA Section 25 list](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) | A |
| `PN` | Pune jurisdiction, Maharashtra | [MCA Section 25 list, entry 822](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf#page=42) | A |
| `PY` | Puducherry, formerly Pondicherry | [MCA Section 25 list, entry 2689](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) | A |
| `RJ` | Rajasthan | [RIICO Annual Report, page 27](https://riico.rajasthan.gov.in/writereaddata/FilesManagement/PDF/01022026190308PMRIICO%20Annual%20Report%202024-25_11zon.pdf#page=27) | A |
| `SK` | Sikkim | [Specialist CIN guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/), secondary corporate records | B |
| `TG` | Telangana | [Telangana government company annual report, page 57](https://tihcl.telangana.gov.in/pdf/AnnualReports/Annual_Report_FY2024-25.pdf#page=57) | A |
| `TN` | Tamil Nadu | [MCA Section 25 list](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf) | A |
| `TR` | Tripura | [Tripura Industrial Development Corporation, page 1](https://www.tripura.gov.in/sites/default/files/Tender_352.pdf#page=1) | A |
| `UP` | Uttar Pradesh | [MCA Section 25 list](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) | A |
| `UR` | Uttarakhand, formerly Uttaranchal | [Uttarakhand Power Corporation, page 1](https://cdnbbsr.s3waas.gov.in/s303412aef4dcdee4f934f7bf599f89783/uploads/2026/05/20260505451408708.pdf#page=1) | A |
| `WB` | West Bengal | [MCA Section 25 list](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf) | A |

Several national MCA documents above support multiple mappings through their CIN and registered-address columns. Gazette records establish the presence of particular codes, with the specialist guide providing an additional interpretation cross-check.

## F.3. Additional contemporary and alternative codes

The following values deserve separate treatment because restricting the application to commonly published historical lists would potentially reject newer CINs.

| Code | Proposed mapping | Evidence | Recommendation |
|---|---|---|---|
| `TS` | Telangana | Direct exchange filing containing both TG and TS identifiers | Recognise |
| `OD` | Odisha | Multiple indexed secondary corporate records | Recognise provisionally |
| `UT` | Uttarakhand | Specialist reference and multiple indexed corporate records | Recognise provisionally |
| `CG` | Chhattisgarh | Specialist reference, conflicting with widespread CT records | Treat as unresolved or provisionally supported |
| `UK` | Uttarakhand | Common abbreviation, insufficient CIN-specific evidence found | Do not automatically recognise |
| `LA` | Ladakh | Common abbreviation, direct company record uses LH | Do not automatically recognise |
| `DH` | Merged western union territory | Insufficient CIN-specific evidence found | Do not automatically recognise |

### Telangana — TG and TS

This discrepancy has unusually strong supporting evidence.

An exchange filing contains:

- `L29220TG2012PLC082904`
- `U28199TS2026PTC216284`

The second company's registered office is explicitly identified as Telangana.

Source: [NSE corporate filing, September 2026 — Pages 2–3](https://nsearchives.nseindia.com/corporate/SGLTPL_28092026231009_Acquisition_Update-Subsidiary_intimation-28092026_final.pdf#page=3).

**Both TG and TS should be accepted.**

### Odisha — OR and OD

`OR` is directly verified in historical and government company documents.

Newer indexed corporate records show examples such as:

- `U19204OD2026PTC055324`
- `U77100OD2026PTC053248`
- `U82990OD2026PTC054738`

The indexed records associate these identifiers with Odisha. However, the underlying company-directory pages could not be opened through the research tool.

I recommend treating `OD` as provisionally supported pending stronger primary documentation.

### Uttarakhand — UR and UT

`UR` is directly verified through Uttarakhand Power Corporation.

Indexed corporate records include:

- `U21001UT2026PTC021198`
- `U62013UT2026PTC022268`

The specialist CIN guide also uses `UT`.

I recommend retaining `UR` and provisionally accepting `UT`.

### Chhattisgarh — CT and CG

`CT` is strongly supported by actual CIN records.

Examples:

- `U10100CT2008SGC020992`
- `U24109CT2024PTC016163`

The specialist reference lists `CG`, but I did not find sufficiently convincing primary CIN records supporting that alternative.

This is precisely why a secondary state-code table should not be treated as authoritative.

## F.4. Pune — PN

`PN` is an important example because it is a jurisdiction code rather than a state abbreviation.

The MCA's Section 25 company list includes:

`U45209PN2005NPL020885`

The registered address is in Pune district.

Source: [MCA Section 25 Companies, serial number 822](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf#page=42).

Recommended interpretation:

**Maharashtra (Pune jurisdiction)**

A validator accepting only `MH` for Maharashtra would produce false negatives.

## F.5. Historical state renaming

| Historical name | Current name | CIN treatment |
|---|---|---|
| Orissa | Odisha | Preserve recognised `OR` records |
| Uttaranchal | Uttarakhand | Preserve recognised `UR` records |
| Pondicherry | Puducherry | Preserve `PY` |

Supporting legislation and notifications:

- [Orissa (Alteration of Name) Act, 2011 — Sections 3, 6 and 7](https://goaprintingpress.gov.in/downloads/1213/1213-5-SI-OG.pdf#page=30)
- [Uttaranchal (Alteration of Name) Act, 2006](https://bombayhighcourt.gov.in/bhc/libweb/legislation/actc/2006.52.pdf#page=1)
- [Government notification concerning Pondicherry and Puducherry](https://dpar.py.gov.in/Archives/Puducherry_Related/Pondicherry_as_Puducherry.pdf#page=1)

A legal name change does not independently establish that every existing CIN was rewritten.

## F.6. Dadra and Nagar Haveli and Daman and Diu

The two union territories were merged into a single administrative unit in 2020.

Source: [Government of India, Press Information Bureau — 23 January 2020](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1600363&lang=2&reg=48).

Both `DN` and `DD` occur in corporate records.

Examples:

- `U65999DN1993GOI000051`
- `U22202DD2024PTC010046`

The second example is particularly useful because it demonstrates a `DD` CIN incorporating the year 2024, after the administrative merger.

**Recommendation:** Retain both codes.

Display the current union territory name and, where helpful, identify the encoded historical jurisdiction.

## F.7. State-code validation limitations

A jurisdiction dictionary should support interpretation and identify unfamiliar values.

It should not attempt to enforce speculative date-based relationships such as:

- Rejecting `TG` when the incorporation year predates Telangana's formation.
- Rejecting `JH` when the incorporation year predates Jharkhand's formation.
- Rejecting `DD` after the union territory merger.
- Rejecting `UR` because the state was renamed.
- Assuming all Maharashtra companies must use `MH`.

An incorporation year can predate the administrative jurisdiction associated with a subsequently updated CIN.

---

# G. Ambiguity resolution table

The following table evaluates every proposed decision in your request.

| Proposed decision | Basis | Recommendation | Reason |
|---|---|---|---|
| Normalize lowercase ASCII letters | Product policy | Accept | Makes pasted identifiers more convenient without changing their intended ASCII letters |
| Trim surrounding whitespace | Product policy | Accept | Common copying and pasting issue |
| Ignore blank lines | Product policy | Accept | Prevents unnecessary error rows |
| Preserve original line numbers | Product policy | Accept | Essential for locating errors in bulk input |
| Preserve duplicates | Product policy | Accept | Users may need results corresponding to every submitted occurrence |
| Preserve original order | Product policy | Accept | Maintains input-to-result correspondence |
| Do not silently remove internal spaces | Structural evidence and product policy | Accept | Spaces are absent from canonical CIN and LLPIN formats |
| Do not substitute similar-looking characters | Product policy | Accept | Avoids changing the identifier or concealing transcription errors |
| Explain missing LLPIN hyphens | Assignment convention and MCA examples | Accept | Gives actionable feedback |
| Require one identifier per line | Explicit FileSure requirement | Accept | Matches the requested input format |
| Reject year `0000` | Semantic product policy | Accept | No meaningful incorporation year zero |
| Reject future incorporation years | Semantic product policy | Accept | A future incorporation date is implausible for an issued identifier |
| Avoid arbitrary minimum incorporation year | Evidence-backed product policy | Accept | Historical records predate modern legislation |
| Preserve leading zeros | Verified format and government records | Accept | Fixed-width numeric segments require them |
| Report multiple independent errors | Product policy | Accept with safeguards | Avoid misleading errors caused by shifted positions |
| Never fabricate LLPIN information | Evidence limitation | Accept | LLPIN lacks the corresponding fields |
| Distinguish unsupported codes from structural errors | Evidence-backed product policy | Accept | Published code lists can be incomplete |
| Avoid official registration claims | Evidence limitation | Accept | Structure cannot prove registration |

## Additional decisions I recommend

| Decision | Recommendation | Basis |
|---|---|---|
| Restrict identifier letters to ASCII | Yes | Consistent with documented examples and avoids Unicode lookalikes |
| Restrict identifier digits to ASCII | Yes | Preserves canonical representation |
| Accept alternative dash characters automatically | No | Avoid silent transformation |
| Decode precise industry descriptions | No | Classification versions differ |
| Validate against the current year dynamically | Yes | Avoids annual maintenance |
| Use Indian Standard Time for the year boundary | Yes | Appropriate jurisdiction for Indian incorporation dates |
| Reject unrecognised classifications as impossible | No | Reference coverage is incomplete |
| Reject all-zero registration segments automatically | No | Insufficient authoritative evidence |
| Validate arbitrary combinations of listing and ownership codes | No | Requires additional authoritative business rules |

---

# H. Recommended validation rules

## H.1. Three levels of validity

The application should explicitly distinguish three different concepts.

| Level | Question | Example | Supported locally? |
|---|---|---|---|
| Structural validation | Does the identifier follow the expected character layout? | CIN containing 21 characters with correct letter and digit positions | Yes |
| Semantic validation | Do the encoded values make sense under documented rules and product policies? | Recognised jurisdiction, classification and plausible year | Yes, within reference coverage |
| Registration verification | Was this exact identifier officially issued, and is the entity currently registered? | Checking an MCA master-data record | No |

### Example of the distinction

Consider:

`U12345MH2020PTC123456`

It has:

- Correct length
- Correct character positions
- A recognised jurisdiction
- A plausible incorporation year
- A recognised company classification

It passes the proposed local validation rules.

We still have no evidence that an actual company holds this identifier.

### Stronger real-world example

The Gazette of India contains records of companies removed from the register, including correctly formatted CINs.

A dissolved company can therefore have an identifier satisfying every local format rule.

Source: [Gazette of India, 24 May 2025 — Registrar strike-off notices](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107).

## H.2. Which validity level does FileSure require?

I agree with your preliminary scope.

**Local structural validation plus conservative semantic validation is justified by the assignment.**

The reasoning is straightforward:

- The assignment specifically requests independent CIN format research.
- It requests information available from the identifier.
- It provides no API credentials or registry access.
- It recommends free hosting options, including GitHub Pages.
- It describes an approximately three-hour assignment.
- It does not request live company names, operating status or registration confirmation.

Adding external registry verification would introduce dependencies and failure cases beyond the stated task.

## H.3. Recommended result categories

I recommend three understandable result states.

| Result | Meaning |
|---|---|
| **Valid format** | Structure passes and supported semantic checks pass |
| **Invalid** | A definite structural error or failed plausibility check exists |
| **Needs review** | Structure passes, but a reference code cannot be confidently interpreted |

The third category addresses a tension between the assignment's binary validity wording and incomplete authoritative reference lists.

An unsupported code should not receive a green success result.

A useful result could communicate:

> **Needs review**  
> The CIN structure is correct, but state code “ZZ” is not recognised.

The application can still return an explicit structural pass or fail while distinguishing incomplete semantic interpretation.

### Recommended clarification

A short statement should explain the application's scope:

> Checks identifier format and encoded details. Registration and current company status are not verified.

This prevents misleading users.

## H.4. Recommended conceptual validation sequence

No implementation is being proposed or written in this phase. The following describes the intended behaviour.

### Step 1 — Handle the batch

- Recognise Windows, Unix and older Mac line endings.
- Assign original line numbers.
- Ignore blank or whitespace-only lines.
- Preserve order and duplicates.

### Step 2 — Normalise safely

- Trim surrounding whitespace.
- Convert lowercase ASCII letters to uppercase.
- Preserve the original submitted identifier.
- Preserve all numeric leading zeros.
- Reject or explicitly identify unexpected internal characters.

### Step 3 — Identify the likely input type

Consider the complete shape of the input.

Examples:

| Input | Likely interpretation |
|---|---|
| `AAA-1234` | LLPIN |
| `AAA1234` | LLPIN with missing separator |
| `AAA/1234` | LLPIN with incorrect separator |
| `U12345MH2020PTC123456` | CIN |
| `X12345MH2020PTC123456` | CIN with invalid listing indicator |
| `Hello world` | Unsupported input |

Classification should remain useful when an identifier contains a minor error.

### Step 4 — Structural checks

For CINs:

- Length of 21.
- Valid listing position.
- Five industry digits.
- Two jurisdiction letters.
- Four year digits.
- Three classification letters.
- Six registration digits.

For LLPINs:

- Three letters.
- Correct hyphen location.
- Four digits.
- Eight total displayed characters.

### Step 5 — Semantic checks

For structurally aligned CIN fields:

- Verify recognised jurisdiction code.
- Verify recognised classification code.
- Reject year zero.
- Reject a future year.

Do not perform unsupported allocation or registry checks.

### Step 6 — Produce an independent result

Each result should maintain:

- Original input line number.
- Submitted identifier.
- Recognised entity category where possible.
- Validation outcome.
- Decoded fields that can be established reliably.
- Specific error messages or reference limitations.

## H.5. Multiple-error handling

Consider:

`X12A45ZZ0000XYZ12B456`

It contains several independently identifiable errors.

| Position | Problem |
|---|---|
| 1 | Invalid listing indicator |
| 4 | Industry segment contains a letter |
| 7–8 | Unrecognised jurisdiction |
| 9–12 | Year zero |
| 13–15 | Unrecognised classification |
| 18 | Registration segment contains a letter |

Because the total length is correct, all these fields remain aligned.

Reporting multiple errors is useful.

Now consider:

`U1234MH2020PTC123456`

One industry digit appears to be missing. All subsequent positions are shifted.

Reporting errors in every downstream segment would be misleading.

A length error with an appropriate explanation is preferable.

## H.6. Performance and large input

The priority should be predictable processing.

Recommended principles:

- Process each input line independently.
- Make validation work proportional to input size.
- Use direct reference lookups.
- Avoid repeated parsing of the same line.
- Avoid unnecessary network requests.
- Avoid expensive character matching on arbitrarily long lines.
- Prevent extreme input from making the page unresponsive.
- Never silently discard or truncate identifiers.

The assignment specifies no maximum line count or character count.

We should establish any eventual limit through performance testing and clearly communicate it to the user.

I would not invent a permanent 100-line or 1,000-line restriction during this research phase.

---

# I. Error-handling decision table

The messages below are proposed product wording, not quotations from regulatory documents.

| Input condition | Outcome | Recommended explanation |
|---|---|---|
| Entire input empty | Empty state | Paste a CIN or LLPIN to begin. |
| Only whitespace | Empty state | Enter at least one identifier. |
| Blank line inside a batch | Ignore | Preserve the numbering of subsequent lines. |
| Lowercase ASCII letters | Normalise | No error required. |
| Surrounding spaces | Trim | No error required. |
| Internal CIN spaces | Invalid | CINs cannot contain spaces. |
| Internal LLPIN spaces | Invalid | Remove the spaces from the LLPIN. |
| CIN too short | Invalid | A CIN requires 21 characters. This entry has 20. |
| CIN too long | Invalid | A CIN requires 21 characters. This entry has 22. |
| Invalid listing symbol | Invalid | Position 1 must be L for listed or U for unlisted. |
| Incorrect industry characters | Invalid | Positions 2–6 must contain five digits. |
| Numeric state character | Invalid | Positions 7–8 must contain two letters. |
| Unknown state code | Needs review | State code “ZZ” is not recognised. |
| Non-numeric year | Invalid | Positions 9–12 must contain a four-digit year. |
| Year zero | Invalid | The incorporation year cannot be 0000. |
| Future year | Invalid | The incorporation year cannot be in the future. |
| Numeric company classification | Invalid | Positions 13–15 must contain three letters. |
| Unknown classification | Needs review | Company classification “XYZ” is not recognised. |
| Non-numeric registration segment | Invalid | Positions 16–21 must contain six digits. |
| Missing LLPIN hyphen | Invalid format | Add a hyphen after the first three letters. Expected AAA-1234. |
| Incorrect LLPIN separator | Invalid format | Use a standard hyphen at position 4. |
| Incorrect LLPIN prefix | Invalid | The first three LLPIN characters must be letters. |
| Incorrect LLPIN suffix | Invalid | The last four LLPIN characters must be digits. |
| Unicode dash | Invalid format | Replace the dash with a standard hyphen (-). |
| Invisible Unicode character | Invalid | An invisible character was detected at the indicated position. |
| Multiple identifiers on one line | Invalid | Enter one identifier per line. |
| Comma-separated identifiers | Invalid | Put each identifier on a separate line. |
| Unsupported identifier | Unsupported | Expected an Indian CIN or LLPIN. |
| Random text | Invalid | This entry does not match a CIN or LLPIN format. |
| Extremely long line | Invalid | This entry exceeds the expected identifier length. |
| Batch exceeding a tested application limit | Input-level error | Show the actual limit and retain the user's input. |

## I.1. Unicode and copying issues

Real users frequently copy identifiers from PDFs, websites, invoices and spreadsheets.

Potential problems include:

| Character | Description | Treatment |
|---|---|---|
| `-` | ASCII hyphen-minus, U+002D | Accept in LLPIN position 4 |
| `–` | En dash, U+2013 | Reject with correction guidance |
| `—` | Em dash, U+2014 | Reject with correction guidance |
| `‑` | Non-breaking hyphen, U+2011 | Reject with correction guidance |
| `−` | Mathematical minus, U+2212 | Reject with correction guidance |
| U+200B | Zero-width space | Identify explicitly |
| U+00A0 | Non-breaking space | Trim at boundaries, reject internally |
| `１` | Full-width digit | Reject |
| `१` | Devanagari digit | Reject under ASCII input policy |
| `О` | Cyrillic letter resembling Latin O | Reject |
| `Α` | Greek letter resembling Latin A | Reject |

Normalising lowercase ASCII is sufficient.

Broad Unicode transformations could accidentally convert an unsupported character into an accepted identifier.

## I.2. Similar-looking characters

The application must not silently exchange:

- `O` and `0`
- `I` and `1`
- `S` and `5`
- `B` and `8`
- `Z` and `2`

For example:

`L1711OMH1973PLC019786`

The fifth industry digit is actually the letter `O`.

A useful explanation is:

> Position 6 contains the letter O. The industry code requires digits.

We should allow the user to make the correction.

---

# J. Representative test cases

These are conceptual acceptance tests for a later implementation phase.

**Format-valid synthetic examples do not represent verified company registrations.**

## J.1. Government-record-backed examples

| Identifier | Expected result | Expected interpretation |
|---|---|---|
| `U55102BR1915NPL000010` | Valid format | Bihar, 1915, non-profit |
| `U91990AP2002NPL039201` | Valid format | Andhra Pradesh code, 2002, non-profit |
| `U45209PN2005NPL020885` | Valid format | Maharashtra, Pune jurisdiction, 2005, non-profit |
| `U80904BR2021OPC053242` | Valid format | Bihar, 2021, OPC |
| `U65990BR2021PLN051239` | Valid format | Bihar, 2021, Nidhi company |
| `U10100CT2008SGC020992` | Valid format | Chhattisgarh, 2008, state government |
| `U40109UR2001SGC025867` | Valid format | Uttarakhand, 2001, state government |
| `U05004LD1987GOI004937` | Valid format | Lakshadweep, 1987, central government |
| `U74999LH2021GOI011282` | Valid format | Ladakh, 2021, central government |
| `U65999DN1993GOI000051` | Valid format | Dadra and Nagar Haveli jurisdiction, 1993 |
| `U22202DD2024PTC010046` | Valid format | Daman and Diu jurisdiction, 2024, private |
| `L29220TG2012PLC082904` | Valid format | Listed, Telangana, 2012, public |
| `U28199TS2026PTC216284` | Valid format | Unlisted, Telangana, 2026, private |
| `AAA-0001` | Valid format | LLP |
| `AAB-9999` | Valid format | LLP |
| `AAC-0001` | Valid format | LLP |

These examples are drawn from the government and regulatory records cited in Sections D–F. Some occur in historical or strike-off notices, so their present operating status must not be inferred.

## J.2. Synthetic valid-format cases

| Input | Expected result | Purpose |
|---|---|---|
| `L17110MH1973PLC019786` | Valid | FileSure sample |
| `AAA-1234` | Valid | FileSure sample |
| `U12345KA2020PTC123456` | Valid | Private company |
| `U12345DL2020PLC123456` | Valid | Unlisted public company |
| `U12345MH2020OPC000001` | Valid | OPC and leading zeros |
| `U12345TN2020FTC000001` | Valid | Foreign subsidiary classification |
| `U12345WB2020ULL000001` | Valid | Public unlimited liability |
| `U12345GJ2020ULT000001` | Valid | Private unlimited liability |
| `U12345KA2020GAP000001` | Valid | Guarantee or association classification |
| `U12345KA2020GAT000001` | Valid | Private guarantee or association |
| `U12345MH2020FLC000001` | Valid code | Qualified FLC interpretation |
| `U00001MH2020PTC000001` | Valid format | Leading-zero industry and registration segments |
| `ABC-0001` | Valid format | Leading-zero LLPIN |
| `ZZZ-9999` | Valid format | No unsupported series-allocation restriction |

## J.3. CIN structural errors

| Input | Expected result | Reason |
|---|---|---|
| `X17110MH1973PLC019786` | Invalid | Listing indicator |
| `117110MH1973PLC019786` | Invalid | Numeric listing indicator |
| `L17A10MH1973PLC019786` | Invalid | Letter in industry code |
| `L1711OMH1973PLC019786` | Invalid | Letter O in digit position |
| `L17110M11973PLC019786` | Invalid | Numeric state character |
| `L17110MH19A3PLC019786` | Invalid | Non-numeric year |
| `L17110MH1973P1C019786` | Invalid | Numeric classification character |
| `L17110MH1973PLC01978A` | Invalid | Registration contains a letter |
| `L17110MH1973PLC01978` | Invalid | 20 characters |
| `L17110MH1973PLC0197860` | Invalid | 22 characters |
| `L17110 MH1973PLC019786` | Invalid | Internal space |
| `L17110-MH1973PLC019786` | Invalid | Unexpected separator |

## J.4. Semantic and uncertain cases

| Input | Expected result | Reason |
|---|---|---|
| `U12345MH0000PTC123456` | Invalid | Year zero |
| `U12345MH2027PTC123456` | Invalid during 2026 | Future year |
| `U12345MH9999PTC123456` | Invalid | Future year |
| `U12345MH1915PTC123456` | Valid format | No arbitrary modern minimum |
| `U12345ZZ2020PTC123456` | Needs review | Unknown jurisdiction |
| `U12345MH2020XYZ123456` | Needs review | Unknown classification |
| `U12345ZZ2020XYZ123456` | Needs review | Two unsupported reference codes |
| `U99999HR1999SGC034165` | Valid format | Established unusual industry segment |
| `U12345MH2020PTC000000` | Structural pass | Allocation validity unresolved |
| `AAA-0000` | Structural pass | Allocation validity unresolved |

The last two cases require careful wording. Passing the character rules does not establish that these serial numbers can be issued.

## J.5. LLPIN structural errors

| Input | Expected result | Reason |
|---|---|---|
| `AAA1234` | Invalid format | Missing hyphen |
| `AAA/1234` | Invalid format | Incorrect separator |
| `AAA–1234` | Invalid format | Unicode en dash |
| `AAA—1234` | Invalid format | Unicode em dash |
| `AAA‑1234` | Invalid format | Non-breaking hyphen |
| `AA-1234` | Invalid | Two prefix letters |
| `AAAA-1234` | Invalid | Four prefix letters |
| `AA1-1234` | Invalid | Digit in letter series |
| `AAA-123` | Invalid | Three suffix digits |
| `AAA-12345` | Invalid | Five suffix digits |
| `AAA-12A4` | Invalid | Letter in numeric suffix |
| `AAA--1234` | Invalid | Extra separator |
| `AAA -1234` | Invalid | Internal space |
| `AAA- 1234` | Invalid | Internal space |
| `AAA-１２３４` | Invalid | Non-ASCII digits |

## J.6. Normalisation and whitespace cases

| Input | Expected behaviour |
|---|---|
| `l17110mh1973plc019786` | Convert ASCII letters to uppercase |
| `aaa-1234` | Convert to `AAA-1234` |
| `aAa-1234` | Convert to `AAA-1234` |
| Leading and trailing spaces around a CIN | Trim and validate |
| Leading and trailing tabs | Trim and validate |
| Empty line | Ignore |
| Whitespace-only line | Ignore |
| Internal tab | Reject |
| Internal zero-width space | Reject with invisible-character explanation |
| CRLF-separated identifiers | Process independently |
| LF-separated identifiers | Process independently |
| CR-separated identifiers | Process independently |
| Duplicate lines | Preserve each occurrence |

## J.7. Mixed-batch acceptance test

Example batch:

```text
L17110MH1973PLC019786

aaa-1234
INVALID
U12345MH0000PTC123456
AAA1234
AAA-1234
U12345ZZ2020PTC123456
```

Expected output:

| Original line | Identifier | Result |
|---:|---|---|
| 1 | `L17110MH1973PLC019786` | Valid format |
| 3 | `AAA-1234` | Valid format |
| 4 | `INVALID` | Invalid or unsupported |
| 5 | `U12345MH0000PTC123456` | Invalid year |
| 6 | `AAA1234` | Missing hyphen |
| 7 | `AAA-1234` | Valid format |
| 8 | `U12345ZZ2020PTC123456` | Needs review |

Expected totals:

| Metric | Count |
|---|---:|
| Submitted physical lines | 8 |
| Ignored blank lines | 1 |
| Processed identifiers | 7 |
| Valid formats | 3 |
| Invalid entries | 3 |
| Needs review | 1 |

This test simultaneously verifies normalisation, original line numbers, duplicate preservation, error isolation and reference-code handling.

## J.8. Robustness and performance tests

| Scenario | Expected behaviour |
|---|---|
| Empty input | Clear empty state |
| 1,000 valid identifiers | All results processed correctly |
| 10,000 mixed identifiers | Remains responsive under tested conditions |
| 10,000 duplicate identifiers | Every occurrence preserved |
| One line containing 100,000 characters | Bounded error handling |
| Long input with thousands of blank lines | Original numbering preserved |
| Two CINs separated by a comma | One-line formatting error |
| Two LLPINs separated by a space | One-line formatting error |
| Spreadsheet row containing multiple cells | Explain one-per-line requirement |
| Arbitrary paragraphs | Unsupported input |
| HTML-like text | Treat as ordinary text |
| Script-like text | Never execute submitted content |
| Emojis and unusual Unicode | Reject safely |
| Repeated validation of unchanged input | Consistent results |

These are proposed tests. No application performance measurements have been made in Phase 1.

---

# K. Remaining uncertainties, conflicting evidence and risks

## K.1. Research limitations

| Issue | Finding | Risk | Recommended treatment |
|---|---|---|---|
| Complete classification dictionary | No exhaustive current MCA reference located | False rejection | Maintain an evidence-backed reference set |
| FLC meaning | Government sources conflict | Incorrect interpretation | Use qualified interpretation |
| GAP and GAT wording | Government descriptions differ | Overly precise labels | Use conservative descriptions |
| PLN classification | Actual Gazette records confirm its use | Omission from common lists | Recognise Nidhi classification |
| Industry codes | Different NIC versions are documented | False rejection of historical CINs | Validate digit structure only |
| Historical jurisdictions | State abbreviations change | False rejection | Preserve documented variants |
| OD and UT | Indexed contemporary records with incomplete direct access | Reference uncertainty | Provisional recognition |
| CG | Specialist source uses CG while strong records use CT | Unsupported mapping | Keep separate from verified CT |
| LLPIN separator | Reporting conventions differ | Overly restrictive input | Require FileSure's canonical form with helpful correction |
| All-zero serials | No conclusive universal restriction located | Invented validation rule | Avoid automatic rejection based solely on zeros |
| Company existence | Cannot be established locally | Misleading validity claims | Label format validity explicitly |

## K.2. Sources I could not directly access

Some search results exposed relevant indexed records, but the research tool could not open their underlying pages.

These include:

- [The Company Check — KDS Integrated Bio Complex Private Limited](https://www.thecompanycheck.com/company/kds-integrated-bio-complex-private-limited/U19204OD2026PTC055324)
- [FileSure — Odisha Connection Experts Private Limited](https://www.filesure.in/company/odisha-connection-experts-private-limited/U82990OD2026PTC054738)
- [Finexo — Kuvex Private Limited](https://finexo.in/company/kuvex-private-limited/U62013UT2026PTC022268)
- [The Company Check — Katana Movement Studio Private Limited](https://www.thecompanycheck.com/company/katana-movement-studio-private-limited/U77294SK2025PTC013302)
- [Nagaland Industrial Development Corporation contact page](https://nidc.nagaland.gov.in/contact-us/)
- [TaxTMI historical CIN circular reference](https://www.taxtmi.com/circulars?id=11108&lawId=26&page=29)

I have treated the indexed evidence as lower confidence where relevant.

The historical circular could not be independently inspected, so I have not relied on it to establish additional validation rules.

## K.3. Government documents can contain errors

Government documents provide strong evidence, but individual records can contain transcription errors.

During this research, two official Meghalaya Industrial Development Corporation documents appeared to give different state segments for the same underlying registration.

- [One notice contains MM](https://midc.megindustry.gov.in/tenders/Notice_2085_19Jan2024.pdf#page=1)
- [Another document contains ML](https://midc.megindustry.gov.in/documents/Advertisement_Asst_Manager_and_JA.pdf#page=1)

`ML` is independently supported by other Meghalaya records.

I would not add `MM` to the recognised jurisdiction list solely on the basis of that isolated discrepancy.

This is a useful example of why direct company documents should be cross-checked.

## K.4. Rules we should explicitly avoid inventing

We should avoid implementing any of the following as established MCA requirements.

- Incorporation year must be after 1956.
- Incorporation year must be after 2000.
- Every registration number must be non-zero.
- Every industry code must exist in NIC 2008.
- Every public company must be listed.
- Every listed identifier must contain `PLC`.
- Every state code must match a vehicle registration abbreviation.
- Every LLPIN must begin with `A`.
- Every LLPIN letter series reveals a registration year.
- Every unknown classification is conclusively fraudulent.
- A structurally correct identifier proves registration.
- A structurally correct identifier proves the company is active.
- CINs contain a checksum that we should calculate.

I found no authoritative basis for introducing a checksum validation algorithm.

---

# L. Source references

The following are the most important directly inspected sources, grouped by purpose. Individual state-specific records are linked in Section F.

## L.1. Primary government and regulatory sources

| ID | Source | Relevant section | Purpose |
|---|---|---|---|
| S1 | [Companies Act, 2013 — India Code](https://www.indiacode.nic.in/bitstream/123456789/2114/5/A2013-18.pdf?v=20260526072457#page=31) | Sections 7(3) and 8 | Legal basis for CIN and non-profit companies |
| S2 | [Annual Survey of Industries Manual 2024–25](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=24) | Sections 3.3.3 and 3.3.3.1, PDF pages 24–25 | CIN structure and ownership-code dictionary |
| S3 | [FIU-IND FINGate Reporting Manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) | Pages 69–71 | CIN character layout, ownership codes and identifier categories |
| S4 | [MCA SPICe+ V3 FAQs](https://mca.gov.in/content/dam/mca/pdf/SPICEplus-and-linked-filings-FAQs-V3-20230122.pdf#page=1) | Questions 4 and 14 | NIC 2008 and primary activity selection |
| S5 | [MCA SPICe+ Part A Instruction Kit](https://www.mca.gov.in/bin/dms/getdocument?mds=FM0FxOIIQ65Sz7RFJajRzA%253D%253D&type=open#page=7) | Part III, page 7 | Incorporation activity classification |
| S6 | [MCA List of LLPs Registered in 2009](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) | Page 1, serial numbers 1–4 | LLPIN format and leading zeros |
| S7 | [MCA List of LLPs Registered in 2014](https://www.mca.gov.in/Ministry/pdf/List_of_LLPs_2014.pdf) | Serial numbers 287–290 | LLPIN series progression |
| S8 | [MCA Section 25 Company List, 2008](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf#page=2) | Entry 37 and registered address columns | Historical classifications and jurisdictions |
| S9 | [MCA Section 25 Company List](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) | Entries 21, 42, 822, 2010 and 2689 | Historical incorporation years, leading zeros, PN, OR and PY |
| S10 | [MCA One Person Company Guide](https://mca.gov.in/content/dam/mca/pdf/mca-services/company-e-filing/incorporation-change-services/Incorporating%20a%20One%20Person%20Company%20OPC%20in%20India.pdf#page=2) | Chapter 1 | OPC definition |
| S11 | [Gazette of India, 24 May 2025](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107) | PDF page 107 onward | Actual OPC records, jurisdiction codes and registration status distinction |
| S12 | [Gazette of India, 9 May 2026](https://egazette.gov.in/WriteReadData/2026/272398.pdf#page=126) | PDF page 126, entry 11 | PLN classification and Nidhi company evidence |
| S13 | [NSE corporate disclosure, September 2026](https://nsearchives.nseindia.com/corporate/SGLTPL_28092026231009_Acquisition_Update-Subsidiary_intimation-28092026_final.pdf#page=3) | Pages 2–3 | TG and TS jurisdiction evidence |

## L.2. Historical and administrative sources

| ID | Source | Relevant section |
|---|---|---|
| S14 | [Orissa Alteration of Name Act, 2011](https://goaprintingpress.gov.in/downloads/1213/1213-5-SI-OG.pdf#page=30) | Sections 3, 6 and 7 |
| S15 | [Uttaranchal Alteration of Name Act, 2006](https://bombayhighcourt.gov.in/bhc/libweb/legislation/actc/2006.52.pdf#page=1) | State name change provisions |
| S16 | [Pondicherry to Puducherry government notification](https://dpar.py.gov.in/Archives/Puducherry_Related/Pondicherry_as_Puducherry.pdf#page=1) | Page 1 |
| S17 | [PIB notification concerning the merged union territory](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1600363&lang=2&reg=48) | Announcement dated 23 January 2020 |

## L.3. Secondary cross-checking sources

| ID | Source | Appropriate use |
|---|---|---|
| S18 | [CS Pratik K Shah — State Codes and CIN Format Guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) | Compare published jurisdiction mappings |
| S19 | [BizExpress — Business Birth Rate Methodology](https://bizexpress.in/business-birth-rate/methodology/) | Compare company classifications, including foreign subsidiaries |
| S20 | [Data Galactica — LLPIN Format Guide](https://datagalactica.com/blog/llpin-number-format-check-india) | Cross-check conventional LLPIN representation |

Secondary references were used to supplement primary evidence. Where sources disagree, those disagreements are documented above.

---

# Final Phase 1 recommendation

I recommend approving the following validation specification as our working baseline.

| Area | Recommended decision |
|---|---|
| Application scope | Local CIN and domestic LLPIN checker |
| CIN length | Exactly 21 characters |
| LLPIN length | Exactly 8 displayed characters |
| CIN listing indicators | L and U |
| Company classifications | 13 evidence-backed codes, with documented qualifications |
| Jurisdictions | Dedicated mapping supporting historical and contemporary records |
| Industry validation | Five ASCII digits |
| Year validation | Four ASCII digits, excluding zero and future years |
| Registration segment | Six ASCII digits, preserving leading zeros |
| Case handling | Uppercase ASCII normalisation |
| Whitespace | Trim boundaries, reject internal whitespace |
| Bulk processing | One identifier per line, preserving line numbers, order and duplicates |
| Unknown reference values | Needs review |
| LLPIN interpretation | Only information genuinely encoded |
| Registration verification | Outside scope |
| External dependencies for validation | None required |

The main judgement calls remaining for your review are the `FLC` display wording, provisional jurisdiction aliases, treatment of all-zero serial components and the presentation of unsupported reference values.

**Phase 1 is complete.** No application code was written, no project was initialised, no dependencies were installed, no files were created or modified, and no UI was implemented.

I will wait for your review before proceeding to implementation.

## User | 2026-12-27T17:00:58.423Z

I have reviewed your Phase 1 research report.\
\
I approve the overall approach of building a lightweight,\
frontend-only CIN and domestic LLPIN checker with local\
validation and information extraction.\
\
Let's proceed with Phase 2 — project setup, core validation\
engine and automated testing.\
\
Before implementation, consider the following decisions\
based on your research.\
\
1\. Recognize FLC using a qualified description and document\
&#x20;  the conflicting definitions found during research.\
&#x20;  Do not present an uncertain interpretation as definitive.\
\
2\. Support evidence-backed current and historical jurisdiction\
&#x20;  codes, including documented alternative codes.\
\
3\. Treat uncertain jurisdiction aliases such as OD, UT and\
&#x20;  CG as provisional unless stronger evidence is available.\
\
4\. Do not reject all-zero registration or LLPIN serial\
&#x20;  components solely because they contain zeros unless\
&#x20;  supported by reliable evidence.\
\
5\. Reject incorporation year 0000 and future incorporation\
&#x20;  years as application plausibility checks. Determine the\
&#x20;  current year dynamically.\
\
6\. Avoid arbitrary minimum incorporation years.\
\
7\. Preserve the distinction between identifier format\
&#x20;  validation and actual registration verification.\
\
8\. For LLPINs, never infer information that is not encoded.\
\
9\. Use three understandable result categories:\
\
&#x20;  \- Valid format\
&#x20;  \- Invalid format\
&#x20;  \- Format valid — needs review\
\
&#x20;  The third category applies when the structure passes\
&#x20;  but a reference value is unrecognized or uncertain.\
\
&#x20;  Definite validation errors must take precedence over\
&#x20;  reference-data warnings.\
\
If you discover reliable evidence contradicting these\
decisions, explain the evidence and correct the assumption\
instead of blindly following it.\
\
\==================================================\
PHASE 2 OBJECTIVE\
\==================================================\
\
Build the smallest maintainable and production-quality\
foundation required for the FileSure assignment.\
\
The complete validation engine should work and be\
automatically testable independently of the user interface.\
\
Keep the implementation simple, readable and optimized.\
\
The assignment has an approximate three-hour scope.\
Avoid overengineering.\
\
\==================================================\
1\. PROJECT SETUP\
\==================================================\
\
Inspect the current working directory before making changes.\
\
Preserve existing files and user work.\
\
Use:\
\
\- React\
\- TypeScript with strict type checking\
\- Vite\
\- Vitest for automated testing\
\- Standard CSS for the future interface\
\
Use compatible stable dependencies.\
\
Do not introduce unnecessary third-party libraries.\
\
Initialize the project in the existing project directory\
without creating unnecessary nested project folders.\
\
Configure an appropriate .gitignore and dependency lockfile.\
\
Remove unnecessary starter template content.\
\
Keep assignment PDFs, private files, credentials, generated\
build output, temporary reports and node_modules out of\
version control.\
\
Preserve the ai-chats directory for genuine conversation\
exports. Do not generate, rewrite or fabricate AI transcripts.\
\
Do not publish or push anything remotely during this phase.\
\
\==================================================\
2\. SOFTWARE ENGINEERING PRINCIPLES\
\==================================================\
\
Follow these principles throughout implementation:\
\
\- KISS\
\- DRY\
\- YAGNI\
\- Separation of concerns\
\- Single responsibility\
\- Type safety\
\- Defensive input handling\
\- Maintainability\
\- Testability\
\
Prefer simple functions and direct data lookups.\
\
Avoid unnecessary:\
\
\- Abstraction layers\
\- Classes\
\- Design patterns\
\- Interfaces with only speculative purposes\
\- Duplicate validation logic\
\- Global state management libraries\
\- Large dependencies\
\- Complicated regular expressions\
\- Excessive configuration\
\- Premature optimization\
\
Do not optimize merely to reduce line count.\
\
If two approaches provide equivalent correctness, choose\
the simpler and more maintainable approach.\
\
If there is a meaningful performance difference, explain\
the trade-off and use the appropriate solution.\
\
Do not introduce a backend, database, authentication,\
external validation API or AI integration.\
\
All identifier processing must happen locally.\
\
\==================================================\
3\. CORE ARCHITECTURE\
\==================================================\
Act as a Orchestration Engineer: 
and design the structured with professional way if i missed out something \
Organize the project around these responsibilities:\
\
\- Reference data and mappings\
\- Input normalization\
\- Identifier detection\
\- CIN validation and interpretation\
\- LLPIN validation and interpretation\
\- Bulk input processing\
\- Structured result types\
\- Result summary\
\- Automated tests\
\
Choose a minimal folder structure.\
\
Combine closely related responsibilities where doing so\
improves readability.\
\
Keep business logic independent of React, browser DOM\
operations and visual presentation.\
\
The core validation functions should be deterministic\
and independently testable.\
\
Allow year-dependent tests to use a controlled reference\
year without hardcoding the production year.\
\
Avoid using TypeScript any unless genuinely necessary.\
\
Use meaningful names rather than excessive comments.\
\
Document non-obvious domain rules and research-backed\
exceptions.\
\
\==================================================\
4\. REFERENCE DATA\
\==================================================\
\
Use your Phase 1 research as the working baseline.\
\
Implement verified mappings for:\
\
\- CIN listing indicators\
\- State and jurisdiction codes\
\- Documented historical jurisdiction codes\
\- Company classification codes\
\
Retain the original codes alongside their interpreted\
values wherever useful.\
\
Keep uncertain mappings distinguishable from established\
mappings.\
\
Do not silently invent missing codes.\
\
Document the important sources and limitations concisely\
for future README preparation.\
\
Do not introduce a complete industry classification database\
because industry description is outside the assignment scope.\
\
\==================================================\
5\. CIN VALIDATION\
\==================================================\
\
Implement component-level CIN validation.\
\
Validate:\
\
\- Exactly 21 characters\
\- Listing indicator\
\- Five ASCII industry digits\
\- Two ASCII jurisdiction letters\
\- Four ASCII incorporation year digits\
\- Incorporation year plausibility\
\- Three ASCII company classification letters\
\- Six ASCII registration digits\
\- Recognized reference values\
\
Extract the required information:\
\
\- Entity type\
\- Listing status\
\- State or jurisdiction\
\- Incorporation year\
\- Company type\
\
Preserve leading zeros.\
\
Report specific and understandable validation errors.\
\
When component positions can be interpreted reliably,\
report multiple independent errors together.\
\
Avoid cascading or misleading errors when a missing or\
extra character shifts the entire identifier.\
\
Do not use a single opaque regular expression as the\
complete validation strategy if it prevents precise\
error reporting.\
\
\==================================================\
6\. LLPIN VALIDATION\
\==================================================\
\
Implement the documented domestic LLPIN format found in\
Phase 1.\
\
Validate:\
\
\- Three ASCII letters\
\- A standard hyphen\
\- Four ASCII digits\
\- Correct total displayed length\
\
Provide specific errors for malformed prefixes,\
incorrect separators, missing digits, unexpected\
characters and incorrect lengths.\
\
Preserve leading zeros.\
\
Do not silently replace incorrect characters.\
\
Return LLP as the entity type.\
\
Represent unavailable and non-applicable information\
correctly.\
\
Never fabricate state, incorporation year, listing\
status or company classification.\
\
\==================================================\
7\. INPUT PROCESSING AND USER MISTAKES\
\==================================================\
\
Support multiple identifiers, one per line.\
\
Handle:\
\
\- Uppercase and lowercase ASCII letters\
\- Mixed-case inputs\
\- Surrounding whitespace\
\- Blank lines\
\- Whitespace-only inputs\
\- Windows and Unix line endings\
\- Original line numbers\
\- Duplicate identifiers\
\- Mixed CIN and LLPIN batches\
\- Malformed identifiers\
\- Internal whitespace\
\- Missing LLPIN hyphens\
\- Incorrect dash characters\
\- Incorrect separators\
\- Invalid character positions\
\- Unicode punctuation\
\- Non-ASCII lookalike characters\
\- Invisible or unexpected internal characters\
\- Extra punctuation\
\- Multiple identifiers pasted on one line\
\- Completely random text\
\- Very long individual lines\
\- Large batches\
\
Automatically normalize only safe transformations.\
\
Do not silently change:\
\
\- O to 0\
\- I to 1\
\- Incorrect separators\
\- Internal spaces\
\- Missing characters\
\- Similar-looking Unicode characters\
\
Use ASCII-only case normalization so that Unicode case\
conversion cannot accidentally transform unsupported\
characters into valid identifiers.\
\
Preserve the original input for user feedback.\
\
Do not remove duplicate identifiers.\
\
Ignore blank lines while preserving original physical\
line numbers.\
\
One malformed identifier must never prevent the remaining\
identifiers from being processed.\
\
Provide helpful corrections where the intended format is\
reasonably clear.\
\
Do not guess the identifier type with false confidence.\
\
\==================================================\
8\. STRUCTURED RESULTS\
\==================================================\
\
Design a small, type-safe result model that supports:\
\
\- Original input\
\- Normalized identifier\
\- Original line number\
\- Entity type\
\- Validation status\
\- Extracted information\
\- Specific validation errors\
\- Reference-data warnings\
\
Keep unavailable information distinct from invalid\
information.\
\
Avoid filling unsupported values with misleading defaults.\
\
Generate an accurate summary of:\
\
\- Total processed identifiers\
\- Valid formats\
\- Invalid formats\
\- Formats needing review\
\
The summary categories must be mutually exclusive.\
\
Their counts must always add up to the total number of\
processed non-empty lines.\
\
Avoid unnecessary complexity in the result model.\
\
\==================================================\
9\. PERFORMANCE AND OPTIMIZATION\
\==================================================\
\
Target approximately linear processing time relative to\
the total input size.\
\
Use efficient direct lookups for reference data.\
\
Avoid repeated full-input scans where unnecessary.\
\
Avoid expensive operations on extremely long malformed\
lines.\
\
Avoid patterns that can cause excessive regular-expression\
backtracking.\
\
Do not add caching, workers, virtualization or complex\
optimization mechanisms without measured justification.\
\
Measure validation performance using:\
\
\- 1 identifier\
\- 10 identifiers\
\- 100 identifiers\
\- 1,000 identifiers\
\- 10,000 mixed identifiers\
\- One malformed line containing approximately\
&#x20; 100,000 characters\
\
Use representative valid and invalid identifiers.\
\
Report actual measurements and the environment used.\
\
Keep benchmarks separate from correctness tests.\
Avoid flaky timing assertions.\
\
Do not claim browser rendering performance based solely\
on validation processing measurements.\
\
\==================================================\
10\. AUTOMATED TESTING\
\==================================================\
\
Implement automated tests using Vitest alongside the\
business logic.\
\
Use data-driven tests where appropriate.\
\
Cover at least the following categories:\
\
A. Official assignment examples\
\
\- L17110MH1973PLC019786\
\- AAA-1234\
\
Verify their complete expected interpretation.\
\
B. CIN validation\
\
\- Listed and unlisted companies\
\- Verified company classifications\
\- Verified jurisdiction mappings\
\- Historical codes\
\- Provisional and unsupported codes\
\- Leading zeros\
\- Incorrect lengths\
\- Invalid listing indicators\
\- Invalid industry characters\
\- Invalid jurisdiction characters\
\- Invalid incorporation years\
\- Year 0000\
\- Current year\
\- Future years\
\- Invalid company type characters\
\- Invalid registration characters\
\- Multiple errors within one identifier\
\
C. LLPIN validation\
\
\- Valid examples\
\- Leading zeros\
\- Missing hyphen\
\- Wrong separator\
\- Incorrect prefix length\
\- Incorrect digit count\
\- Letters in the numeric section\
\- Digits in the alphabetic section\
\- Incorrect length\
\- All-zero serials according to the agreed policy\
\
D. Input normalization\
\
\- Lowercase and mixed case\
\- Surrounding spaces and tabs\
\- Blank lines\
\- Internal whitespace\
\- Different line endings\
\- Unicode lookalikes\
\- Invisible characters\
\- Multiple identifiers on one line\
\
E. Bulk processing\
\
\- Empty input\
\- Whitespace-only input\
\- Mixed valid and invalid identifiers\
\- Duplicate identifiers\
\- Preserved original line numbers\
\- Preserved order\
\- Accurate summary counts\
\- Large input batches\
\- Extremely long malformed lines\
\
F. Regression and robustness\
\
\- Arbitrary malformed text must not crash validation.\
\- Invalid inputs must not interrupt other results.\
\- Repeated processing must produce consistent results.\
\- Definite errors must take precedence over warnings.\
\- HTML-like text must be treated as input data.\
\
Use independent expected test values.\
\
Do not calculate expected results using the same production\
mapping or function being tested, because that could allow\
incorrect logic to pass its own tests.\
\
Include independently specified examples for important\
reference mappings and classifications.\
\
Do not weaken assertions or change correct expectations\
simply to make failing tests pass.\
\
When a genuine bug is identified, reproduce it, fix the\
root cause and retain a regression test.\
\
Prioritize meaningful coverage over artificially increasing\
the test count.\
\
\==================================================\
11\. AUTOMATED QUALITY CHECKS\
\==================================================\
\
Provide working commands for:\
\
\- npm run dev\
\- npm test\
\- npm run test:watch\
\- npm run typecheck\
\- npm run lint\
\- npm run build\
\- npm run check\
\
npm test should run once and exit.\
\
npm run check should run the essential automated checks,\
including type checking, linting, tests and production build.\
\
Keep configuration minimal.\
\
Run all relevant commands yourself.\
\
Verify that the project can be installed reproducibly\
using the dependency lockfile.\
\
Resolve genuine implementation errors before declaring\
the phase complete.\
\
Do not suppress warnings or disable quality rules simply\
to obtain a passing result.\
\
\==================================================\
12\. SCOPE LIMITS\
\==================================================\
\
Do not implement the final user interface yet.\
\
A minimal application entry point required for a valid\
production build is sufficient.\
\
Do not implement:\
\
\- Final visual design\
\- Dashboard\
\- Authentication\
\- Database\
\- Backend server\
\- External API integration\
\- File upload\
\- Export functionality\
\- Persistent history\
\- Dark mode\
\- Deployment\
\- GitHub publishing\
\- Unrequested features\
\
Browser-level automation and responsive UI testing will\
be handled in a later phase.\
\
\==================================================\
13\. COMPLETION REPORT\
\==================================================\
\
After implementation, provide a concise report containing:\
\
1\. Project structure.\
2\. Implementation decisions and reasons.\
3\. Validation workflow from input to output.\
4\. Final reference mappings and unresolved limitations.\
5\. Files created or modified.\
6\. Dependencies added and why they are necessary.\
7\. Automated test results by category.\
8\. Type checking, linting and production build results.\
9\. Actual performance measurements.\
10\. Genuine bugs or incorrect assumptions discovered.\
11\. How those bugs were identified and corrected.\
12\. Remaining risks or incomplete requirements.\
13\. Commands I can use to independently verify the work.\
\
Include actual command results.\
\
Clearly distinguish PASS, FAIL and NOT RUN.\
\
Do not claim anything has been tested unless it was\
actually executed.\
\
Do not manufacture bugs or AI mistakes for presentation.\
\
Explain the architecture in simple language so that I\
can understand and defend it during a technical interview.\
\
Stop after Phase 2.\
\
Do not proceed to the UI implementation until I review\
the results.


## Codex | 2026-12-27T17:01:03.030Z

I’ll inspect the directory and installed tools first, then set up the React build and keep the validation engine independent of it. I’ll verify the lockfile, run the checks, and benchmark the engine before reporting back.

## Codex | 2026-12-27T17:01:51.345Z

The directory was empty, with Node 24 and npm 11 available. I’m using Vite’s built-in TSX support and Oxlint to keep the setup small. The first npm request hit a sandbox network restriction, so I’ve retried it with registry access.

## Codex | 2026-12-27T17:02:54.025Z

The clean install from `package-lock.json` passed. I’ve separated the three provisional aliases from the main jurisdiction table. `FLC` also triggers review, and a definite error such as year `0000` takes priority while preserving the warning.

## Codex | 2026-12-27T17:03:54.434Z

The first type check and build passed. Lint flagged the ASCII detection expression, which I’ll simplify. I’m adding tests for overlapping mistakes, including malformed LLPINs that resemble CINs and inputs with both definite errors and uncertain codes.

## Codex | 2026-12-27T17:05:00.271Z

The first test run passed 90 of 91 cases. The detector missed a 21-character CIN with several independent mistakes, so it returned one generic error instead of four specific errors and two warnings. I’ll fix detection and keep that test as a regression case.

## Codex | 2026-12-27T17:06:22.618Z

All 94 tests now pass, and the production build succeeds. I also checked a 21-digit random number and found the first detector called it a company. It now returns an unknown entity, with a regression test covering that case. I’ll finish the development-server, watch-mode and benchmark checks.

## Codex | 2026-12-27T17:07:33.522Z

Watch mode passed all 96 tests, including the year change at midnight in India. The first HTTP probe couldn’t reach Vite across sandbox sessions. Running the server and probe together returned HTTP 200 for both the page and its TSX entry. I’ll verify the Git exclusions and rerun the full checks against the final files.

## Codex | 2026-12-27T17:10:06.918Z

# Phase 2 — Complete

**Overall status: PASS**

The project foundation, validation engine, reference mappings, automated tests and performance benchmarks are implemented in [cin-checker](C:/Users/admin/Desktop/cin-checker).

| Quality check | Result |
|---|---|
| Reproducible dependency installation | ✅ PASS |
| Strict TypeScript checking | ✅ PASS |
| Linting | ✅ PASS |
| Automated tests | ✅ **96/96 PASS** |
| Production build | ✅ PASS |
| Development server | ✅ PASS |
| Test watch mode | ✅ PASS |
| Performance benchmarks | ✅ PASS |
| Browser and responsive UI testing | NOT RUN — Phase 3 |
| Deployment and publishing | NOT RUN — Outside scope |

No final UI, backend, database, external validation API or AI integration has been implemented.

---

# 1. Project structure

The existing project directory was empty when inspected. All files were created directly inside it.

```text
cin-checker/
├── ai-chats/
│   └── .gitkeep
├── bench/
│   └── validate.ts
├── src/
│   ├── core/
│   │   ├── reference.ts
│   │   ├── types.ts
│   │   ├── cin.ts
│   │   ├── llpin.ts
│   │   ├── validate.ts
│   │   └── validate.test.ts
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── REFERENCES.md
└── tsconfig.json
```

Generated directories including `node_modules` and `dist` are excluded from version control.

## File responsibilities

| File | Responsibility |
|---|---|
| [reference.ts](C:/Users/admin/Desktop/cin-checker/src/core/reference.ts) | Listing, jurisdiction and company classification mappings |
| [types.ts](C:/Users/admin/Desktop/cin-checker/src/core/types.ts) | Type-safe result model and status labels |
| [cin.ts](C:/Users/admin/Desktop/cin-checker/src/core/cin.ts) | CIN component validation and interpretation |
| [llpin.ts](C:/Users/admin/Desktop/cin-checker/src/core/llpin.ts) | Domestic LLPIN validation and interpretation |
| [validate.ts](C:/Users/admin/Desktop/cin-checker/src/core/validate.ts) | Input normalization, detection, batch processing and summary |
| [validate.test.ts](C:/Users/admin/Desktop/cin-checker/src/core/validate.test.ts) | Automated correctness and regression tests |
| [bench/validate.ts](C:/Users/admin/Desktop/cin-checker/bench/validate.ts) | Independent performance measurements |
| [main.tsx](C:/Users/admin/Desktop/cin-checker/src/main.tsx) | Minimal React application entry point |
| [REFERENCES.md](C:/Users/admin/Desktop/cin-checker/REFERENCES.md) | Domain evidence, source links and validation limitations |
| [package.json](C:/Users/admin/Desktop/cin-checker/package.json) | Dependencies and verification commands |
| [package-lock.json](C:/Users/admin/Desktop/cin-checker/package-lock.json) | Reproducible dependency versions |
| [tsconfig.json](C:/Users/admin/Desktop/cin-checker/tsconfig.json) | Strict TypeScript configuration |
| [.gitignore](C:/Users/admin/Desktop/cin-checker/.gitignore) | Version-control exclusions |

**15 project files created.** No existing user files were overwritten.

---

# 2. Architecture and engineering decisions

## 2.1. Architecture

The application has a single entry point for validation, `validateBatch()`.

```text
                  User input
                      │
                      ▼
              ┌───────────────┐
              │ validateBatch │
              └───────┬───────┘
                      │
              Split physical lines
              Preserve line numbers
              Normalize safe characters
                      │
                      ▼
              Identifier detection
                ┌─────┴─────┐
                ▼           ▼
            CIN engine   LLPIN engine
                │           │
                ▼           │
          Reference data    │
                │           │
                └─────┬─────┘
                      ▼
             Errors and warnings
                      │
                      ▼
              Determine status
                      │
                      ▼
             Results and summary
                      │
                      ▼
              Future React UI
```

The validation engine has no React imports, DOM operations or network dependencies.

The future interface will supply input and display the returned results. It will not need to implement its own validation rules.

## 2.2. Engineering choices

| Decision | Reason |
|---|---|
| Plain TypeScript functions | Easy to understand and independently test |
| Direct reference lookups | Fast and straightforward to maintain |
| Separate CIN and LLPIN modules | Different identifier formats and interpretation rules |
| Shared batch orchestrator | One consistent processing workflow |
| Component-level checks | Precise, actionable validation messages |
| Discriminated result types | Prevent accidental assumptions about LLP information |
| Configurable reference year | Deterministic testing |
| Separate benchmark script | Prevent timing variability from affecting correctness tests |
| Minimal React entry point | Supports production builds while respecting Phase 2 scope |

No application classes, global state libraries, unnecessary service layers or speculative abstractions were introduced.

---

# 3. Validation workflow

## 3.1. Input normalization

The engine:

- Splits Windows, Unix and older Mac line endings.
- Preserves original physical line numbers.
- Ignores blank lines.
- Trims surrounding whitespace.
- Converts lowercase ASCII letters to uppercase.
- Preserves duplicates and submission order.
- Retains original input alongside normalized input.
- Preserves leading zeros.

Unsupported Unicode characters are never silently converted into valid ASCII identifiers.

## 3.2. Identifier detection

The detector recognises standard identifiers and common malformed variants.

For example:

| Input | Interpretation |
|---|---|
| `AAA-1234` | LLPIN |
| `AAA1234` | Missing LLPIN separator |
| `AAA–1234` | Incorrect Unicode separator |
| `X17110MH1973PLC019786` | CIN with invalid listing indicator |
| `L17110MH1973PLC01978` | Incorrect CIN length |
| `123456789012345678901` | Unknown identifier |
| `Hello world` | Unsupported input |

Detection remains deliberately tolerant of mistakes so that users receive relevant explanations.

## 3.3. Validation status

The three approved result categories are implemented.

| Internal value | Display label | Meaning |
|---|---|---|
| `valid` | Valid format | All required checks pass |
| `invalid` | Invalid format | At least one definite error exists |
| `review` | Format valid — needs review | Structure passes but reference uncertainty remains |

Status precedence is implemented as follows.

1. Any definite error produces `invalid`.
2. Otherwise, any reference warning produces `review`.
3. Otherwise, the result is `valid`.

Errors and warnings remain independently available.

## 3.4. Example structured result

The assignment example `L17110MH1973PLC019786` returns the following tested interpretation.

```json
{
  "original": "L17110MH1973PLC019786",
  "normalized": "L17110MH1973PLC019786",
  "line": 1,
  "status": "valid",
  "errors": [],
  "warnings": [],
  "details": {
    "entity": "Company",
    "listingCode": "L",
    "listingStatus": "Listed",
    "industryCode": "17110",
    "jurisdictionCode": "MH",
    "jurisdiction": "Maharashtra",
    "incorporationYear": "1973",
    "classificationCode": "PLC",
    "companyType": "Public limited company",
    "registrationNumber": "019786"
  }
}
```

For `AAA-1234`, the tested result is:

```json
{
  "original": "AAA-1234",
  "normalized": "AAA-1234",
  "line": 1,
  "status": "valid",
  "errors": [],
  "warnings": [],
  "details": {
    "entity": "LLP",
    "series": "AAA",
    "serial": "1234"
  }
}
```

Company-only fields are absent from the LLP result. This allows TypeScript to prevent the future interface from accidentally treating an LLP as a company.

## 3.5. Summary calculation

The summary is calculated while processing the individual identifiers.

Example:

```json
{
  "total": 10000,
  "valid": 5000,
  "invalid": 2500,
  "review": 2500
}
```

This exact distribution was verified in the automated large-batch test.

Every processed identifier contributes to exactly one result category.

---

# 4. Final reference mappings

## 4.1. Implemented reference coverage

| Reference category | Count |
|---|---:|
| Listing indicators | 2 |
| Recognised jurisdiction mappings | 39 |
| Provisional jurisdiction mappings | 3 |
| Company classifications | 13 |

These counts were checked against the implemented reference data.

## 4.2. Company classifications

| Code | Interpretation | Treatment |
|---|---|---|
| `PLC` | Public limited company | Recognised |
| `PTC` | Private limited company | Recognised |
| `OPC` | One Person Company | Recognised |
| `GOI` | Central government company | Recognised |
| `SGC` | State government company | Recognised |
| `NPL` | Non-profit company | Recognised |
| `FTC` | Private limited subsidiary of a foreign company | Recognised |
| `FLC` | Public company, possibly foreign-owned | Needs review |
| `ULL` | Public company with unlimited liability | Recognised |
| `ULT` | Private company with unlimited liability | Recognised |
| `GAP` | Public guarantee or association company | Recognised |
| `GAT` | Private guarantee or association company | Recognised |
| `PLN` | Nidhi company | Recognised |

### FLC handling

`FLC` retains a qualified description and generates a warning explaining the conflicting foreign-ownership and financial-leasing definitions.

The conflicting government references have been documented in [REFERENCES.md](C:/Users/admin/Desktop/cin-checker/REFERENCES.md).

## 4.3. Jurisdiction handling

The following important alternatives and historical codes are supported.

| Codes | Interpretation |
|---|---|
| `MH`, `PN` | Maharashtra, including Pune jurisdiction |
| `TG`, `TS` | Telangana |
| `OR` | Odisha |
| `UR` | Uttarakhand |
| `CT` | Chhattisgarh |
| `DN`, `DD` | Historical jurisdictions within the merged union territory |
| `LH` | Ladakh |
| `PY` | Puducherry |

The three agreed provisional aliases remain separate.

| Code | Proposed interpretation | Result |
|---|---|---|
| `OD` | Odisha | Needs review |
| `UT` | Uttarakhand | Needs review |
| `CG` | Chhattisgarh | Needs review |

Unknown codes such as `ZZ` or `XYZ` generate reference warnings without fabricated interpretations.

The recognised `NL` and `SK` mappings retain the weaker source coverage identified in Phase 1. That distinction is documented in the reference notes.

## 4.4. Other approved policies

| Policy | Implementation |
|---|---|
| Reject incorporation year `0000` | Implemented |
| Reject future years | Implemented |
| Dynamically determine the current year | Implemented |
| Use Indian Standard Time | Implemented |
| Avoid arbitrary minimum year | Implemented |
| Preserve leading zeros | Implemented |
| Accept structurally correct zero serials | Implemented |
| Avoid industry database restrictions | Implemented |
| Avoid registration claims | Implemented |

---

# 5. Dependencies

## Runtime dependencies

| Dependency | Installed version | Purpose |
|---|---|---|
| React | 19.3.1 | Future application interface |
| React DOM | 19.3.1 | Browser rendering |

## Development dependencies

| Dependency | Installed version | Purpose |
|---|---|---|
| TypeScript | 5.9.3 | Strict static type checking |
| Vite | 8.4.6 | Development server and production build |
| Vitest | 4.1.12 | Automated testing |
| Oxlint | 1.99.0 | Static linting |
| `@types/react` | 19.3.4 | React TypeScript definitions |
| `@types/react-dom` | 19.3.0 | React DOM definitions |
| `@types/node` | 24.19.5 | Benchmark and Node environment types |

I selected Oxlint for its lightweight configuration and fast execution. Vite's built-in TSX transformation is sufficient for the current application entry point.

No validation library, component framework or CSS framework was installed.

### Reproducible installation

Executed:

```powershell
npm ci --no-fund
```

Actual result:

```text
added 56 packages, and audited 57 packages in 4s

found 0 vulnerabilities
```

**PASS.** The clean installation from the dependency lockfile succeeded.

---

# 6. Automated testing results

The complete suite contains **96 passing automated tests**.

The category counts below were obtained from Vitest's JSON reporter.

| Test category | Passed | Failed |
|---|---:|---:|
| Assignment examples | 2 | 0 |
| CIN validation and mappings | 44 | 0 |
| LLPIN validation | 17 | 0 |
| Input normalization | 20 | 0 |
| Batch processing | 5 | 0 |
| Robustness and regression | 8 | 0 |
| **Total** | **96** | **0** |

## Important tested behaviours

### CIN validation

- Complete interpretation of FileSure's example.
- Listed and unlisted companies.
- All 13 supported classifications.
- Historical and alternative jurisdiction examples.
- Unknown and provisional reference values.
- Incorrect component characters.
- Incorrect lengths.
- Year zero and future years.
- Leading zeros.
- Independent simultaneous errors.
- Error precedence over warnings.

### LLPIN validation

- Complete interpretation of FileSure's example.
- Leading-zero and all-zero serials.
- Missing and incorrectly positioned hyphens.
- Unicode dash variations.
- Incorrect prefix lengths.
- Incorrect numeric lengths.
- Letters in numeric sections.
- Digits in alphabetic sections.

### Normalization and robustness

- Mixed case.
- Original input preservation.
- Internal spaces and tabs.
- Unicode lookalikes.
- Invisible characters.
- HTML-like input.
- Arbitrary malformed text.
- Multiple identifiers on one line.
- Duplicate identifiers.
- Mixed line endings.
- Deterministic repeated execution.
- Large batches and extremely long lines.

Expected mapping values are independently specified in the tests. The test suite does not generate its expected classifications from the production dictionaries.

## Year-boundary regression test

The suite also verifies the following controlled timestamps.

| Simulated UTC time | Indian calendar year | CIN year `2030` |
|---|---:|---|
| 31 December 2029, 18:29:59 UTC | 2029 | Invalid |
| 31 December 2029, 18:30:00 UTC | 2030 | Valid |

Both assertions passed.

This demonstrates that the production year changes correctly at midnight in India, regardless of the computer's local timezone.

---

# 7. Automated quality checks

Executed:

```powershell
npm run check
```

The command runs type checking, linting, tests and the production build sequentially.

## Actual final results

| Command | Result | Observed output |
|---|---|---|
| `npm run typecheck` | ✅ PASS | No TypeScript errors |
| `npm run lint` | ✅ PASS | No remaining warnings or errors |
| `npm test` | ✅ PASS | 96 tests passed |
| `npm run build` | ✅ PASS | Production build completed in 308 ms |
| `npm run check` | ✅ PASS | Exit code 0 |
| `npm run test:watch` | ✅ PASS | 96 tests passed, entered watch mode |
| `npm run dev` | ✅ PASS | Vite started successfully |

Final test output:

```text
Test Files  1 passed (1)
Tests       96 passed (96)
Duration    715ms
```

Production build output:

```text
14 modules transformed.

dist/index.html                 0.33 kB
dist/assets/index-CoZ0F0Ey.js 218.32 kB
gzip                           68.36 kB

built in 308ms
```

The build currently contains the minimal React entry point. Its bundle size does not represent the finished application because the validation engine has intentionally not yet been connected to a UI.

### Development server verification

The initial cross-session HTTP probe encountered a sandbox connection problem.

A subsequent local Vite server and HTTP probe executed together returned:

```text
/              200
/src/main.tsx  200
```

Both the development server and test watcher were stopped after verification.

---

# 8. Performance measurements

## 8.1. Environment

| Property | Value |
|---|---|
| Operating system | Windows x64, 10.0.26300 |
| Processor | Intel Core i7-8665U @ 1.90 GHz |
| Node.js | 24.13.1 |
| npm | 11.8.0 |
| Measurement | Median of 15 samples |
| Warm-up | Five executions per scenario |

The benchmark uses a mixture of valid CINs, LLPINs, malformed identifiers, unknown classifications, provisional codes and Unicode separators.

## 8.2. Actual measurements

Executed:

```powershell
npm run bench
```

| Input size | Median processing time |
|---|---:|
| 1 identifier | **0.0035 ms** |
| 10 identifiers | **0.0190 ms** |
| 100 identifiers | **0.1694 ms** |
| 1,000 identifiers | **1.3814 ms** |
| 10,000 mixed identifiers | **14.5198 ms** |
| One malformed 100,000-character line | **0.1204 ms** |

These measurements cover normalization, validation, interpretation, result construction and summary generation.

## 8.3. Performance assessment

Increasing the batch size from 1,000 to 10,000 identifiers increased processing time by approximately 10.5 times.

This is consistent with the intended approximately linear processing behaviour.

| Operation | Expected complexity |
|---|---|
| Reading and normalizing input | O(n) |
| Individual reference lookup | O(1) average |
| Individual fixed-length validation | O(1) |
| Batch processing | O(n) relative to total input size |
| Result storage | O(n) |

There is currently no measured justification for caching, workers or additional processing infrastructure.

**Important limitation:** These are Node.js validation measurements. Browser rendering, React updates, device performance and scrolling through thousands of results remain untested.

---

# 9. Genuine bugs and corrections

Three meaningful implementation issues emerged during development.

## Bug 1 — Multiple errors hidden by identifier detection

**Input**

```text
X12A45ZZ0000XYZ12B456
```

The first test execution produced:

```text
91 tests
90 passed
1 failed

Expected 4 errors
Received 1 error
```

### Cause

The original detector relied too heavily on a correctly formed CIN prefix.

When both the listing indicator and industry segment contained mistakes, the detector classified the entire line as unknown before component validation could run.

### Correction

Detection now considers independently recognisable sections of the identifier, including its middle and registration segments.

The corrected result contains:

- Invalid listing indicator.
- Invalid industry characters.
- Invalid incorporation year.
- Invalid registration characters.
- Unknown jurisdiction warning.
- Unknown classification warning.

The final status remains **Invalid format**.

The original failing assertions were retained and now pass.

## Bug 2 — Random numeric text classified as a company

During manual robustness testing, the following input was examined:

```text
123456789012345678901
```

The original detector classified it as a company because its length and numeric prefix resembled a CIN.

### Correction

Detection now requires more recognisable CIN evidence before returning company details.

The numeric input returns an unknown entity with an invalid status.

A regression test was added.

## Bug 3 — Lint warning in ASCII normalization

The first lint execution identified an unnecessary control-character range in the ASCII detection expression.

### Correction

The expression was replaced with a Unicode-aware ASCII property check while preserving ASCII-only case normalization.

The lint rule remains enabled.

Final linting completed without warnings.

---

# 10. Version control and project hygiene

A local Git repository was initialized on the `main` branch.

Verified exclusions include:

- `.env` files
- Private directories
- Credentials and key files
- Assignment PDFs
- `node_modules`
- Production build output
- Temporary reports
- Editor-generated files

Executed Git ignore checks successfully against representative paths.

The [ai-chats directory](C:/Users/admin/Desktop/cin-checker/ai-chats) contains only an empty `.gitkeep` placeholder.

No AI conversations were generated, reconstructed or rewritten.

No commits were created, no remote repository was configured, and nothing was pushed or published.

---

# 11. Remaining limitations and risks

| Item | Status |
|---|---|
| FLC conflicting definitions | Documented and handled through review |
| Provisional jurisdiction aliases | Documented and handled through review |
| Exhaustive historical MCA code coverage | Cannot be guaranteed |
| Exact company registration verification | Intentionally excluded |
| Zero serial allocation verification | Intentionally excluded |
| Every possible malformed identifier combination | Cannot be exhaustively tested |
| Browser rendering performance | NOT RUN |
| Responsive mobile and desktop experience | NOT RUN |
| Accessibility and keyboard interaction | NOT RUN |
| Final application integration | Pending Phase 3 |
| Deployment and submission | Pending later phases |

One design consideration for Phase 3 is that malformed identifiers with insufficient information for reliable extraction receive an `Unknown` entity result. Their error messages can still identify the likely intended format. The interface should display those explanations without implying that an invalid identifier establishes an entity's legal identity.

---

# 12. Commands to independently verify the work

Open PowerShell in the project directory.

```powershell
cd C:\Users\admin\Desktop\cin-checker
```

### Clean dependency installation

```powershell
npm ci
```

### Run all essential checks

```powershell
npm run check
```

### Individual commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the minimal application |
| `npm test` | Run all tests once and exit |
| `npm run test:watch` | Run tests continuously during development |
| `npm run typecheck` | Check strict TypeScript correctness |
| `npm run lint` | Check source quality |
| `npm run build` | Generate the production build |
| `npm run check` | Execute all essential quality checks |
| `npm run bench` | Reproduce validation performance measurements |
| `git status` | Inspect local project files |

---

# 13. How to explain the architecture in an interview

The central engineering decision is the separation of identifier processing from presentation.

You can demonstrate your understanding through five concepts:

1. **Normalization** safely cleans pasted input while preserving its original representation.
2. **Detection** establishes which validation rules are appropriate.
3. **Component validation** identifies exactly which parts are incorrect.
4. **Reference interpretation** translates recognised codes and preserves uncertainty.
5. **Aggregation** produces independent results and mutually exclusive summary counts.

The strongest real example of AI steering from this phase is the failed multiple-error test. It exposed an incorrect detection assumption, led to a specific correction and remains protected by an automated regression test.

This gives you a genuine engineering decision to discuss during the demonstration.

---

**Phase 2 is complete. All 96 tests pass, the automated quality pipeline succeeds, and the validation engine is ready for UI integration.**

I have stopped before Phase 3 as requested.

## User | 2026-12-27T17:15:47.621Z

I have reviewed your Phase 2 implementation report.

The architecture, validation engine, reference mappings,
automated tests and performance measurements are acceptable
as the foundation for the next phase.

The separation of the validation engine from React is a
good decision. Preserve that separation.

I also reviewed the identifier detection issues you discovered
during testing. Preserve the regression tests and the original
AI conversation history.

Let's proceed with Phase 3 — professional responsive UI/UX
implementation and integration.

Please approach this as a senior frontend engineer and
product designer building a financial utility for real users.

==================================================
1. BEFORE MAKING CHANGES
==================================================

Inspect the existing project and current implementation.

Run npm run check to establish the existing baseline.

Confirm that all 96 existing tests still pass.

Review the actual result types and validateBatch() interface
before designing the React components.

Inspect Git status and verify that no private files,
credentials, assignment PDFs or unrelated files are included.

Create a meaningful local Git checkpoint for the completed
Phase 2 implementation if Git identity is already configured.

Suggested commit message:

feat: implement CIN and LLPIN validation engine with automated tests

Do not change global Git configuration.

Do not create a remote repository, push or deploy anything.

If a local commit cannot be created, report the reason and
continue with the authorized implementation work.

==================================================
2. OBJECTIVE
==================================================

Build a polished, professional, responsive web interface
for the existing CIN and LLPIN validation engine.

The target audience consists of:

- Chartered accountants
- Lawyers
- Business owners

The application should look suitable for a professional
financial or corporate information website.

A first-time visitor should understand what the application
does and how to use it within a few seconds.

The primary user journey is:

Paste identifiers
Check identifiers
Understand results
Correct mistakes
Check again

Keep interaction simple and intuitive.

Do not introduce unnecessary functionality.

==================================================
3. ENGINEERING REQUIREMENTS
==================================================

Use the existing React, TypeScript and Vite project.

Use standard CSS and native browser capabilities.

Avoid adding a UI framework, CSS framework, global state
library or unnecessary dependencies.

Use a lightweight icon library only if genuinely beneficial.
Simple accessible inline icons are acceptable.

Reuse the existing validateBatch() function.

Do not duplicate validation logic inside React components.

Do not rewrite the Phase 2 validation engine unless a real
integration defect is discovered.

If a core defect is discovered:

- Reproduce the issue.
- Add a regression test.
- Fix the root cause.
- Explain the correction.

Preserve strict type safety.

Keep the component structure small and understandable.

Avoid excessive component splitting, unnecessary hooks,
premature memoization and speculative abstractions.

Prefer a simple maintainable solution.

==================================================
4. VISUAL DESIGN DIRECTION
==================================================

Create a clean, premium, professional financial utility.

The design should feel trustworthy, calm, modern and
purposeful.

Use a strong visual hierarchy, consistent alignment,
comfortable whitespace and readable typography.

Suggested colour palette:

Primary heading: #0F172A
Primary action: #1D4ED8
Information background: #EFF6FF
Success text: #047857
Success background: #ECFDF5
Warning text: #92400E
Warning background: #FFFBEB
Error text: #B91C1C
Error background: #FEF2F2
Secondary text: #475569
Page background: #F8FAFC
Main surfaces: #FFFFFF
Borders: #E2E8F0

Use these as design starting points.

Adjust where necessary to achieve sufficient contrast and
a consistent visual appearance.

Use colour intentionally:

- Blue for primary actions and focus.
- Green for successful validation.
- Amber for reference uncertainty.
- Red for definitive validation errors.
- Neutral colours for secondary information.

Never communicate status through colour alone.

Use recognizable icons and text labels together.

Use a professional system font stack or locally available
fonts. Avoid unnecessary external font requests.

Use consistent spacing and restrained border radii.

Avoid:

- Oversized hero sections
- Excessive gradients
- Glassmorphism
- Decorative illustrations
- Excessive shadows
- Unnecessary navigation
- Decorative dashboard charts
- Excessive card layouts
- Marketing-style content
- Artificial loading animations
- Emojis as production interface icons
- Fake trust badges
- Unnecessary animations

Do not invent official FileSure branding or claim affiliation.

==================================================
5. PAGE STRUCTURE
==================================================

Build a focused single-page experience.

Use a centered responsive content container with adequate
space for desktop results.

Include:

A. Main heading

CIN & LLPIN Checker

B. Short supporting description

Explain that users can check and interpret Indian company
and LLP identifiers.

C. Input section

- Clearly visible label.
- Multiline textarea.
- One identifier per line guidance.
- Example CIN and LLPIN placeholders.
- Comfortable initial height.
- Readable identifier typography.
- Appropriate resizing and overflow handling.
- Disable inappropriate autocorrection and spell checking
  for identifier input.

D. Actions

- Primary button: Check identifiers
- Secondary button: Clear
- Small optional action: Try sample

The sample action should demonstrate a useful mixture of
valid, invalid and review results.

Never silently overwrite a user's existing input when
loading sample data.

Keep Enter available for inserting new lines.

Optionally support Ctrl+Enter and Cmd+Enter for validation
if implemented simply and communicated clearly.

E. Scope and privacy information

Include concise information explaining that identifiers
are processed locally and registration is not verified
against MCA records.

Only make privacy claims that the implementation supports.

F. Results section

Display it only when there are relevant results.

Avoid a large empty dashboard before validation.

==================================================
6. INPUT AND INTERACTION BEHAVIOUR
==================================================

Handle these situations gracefully:

- Initial empty state.
- Empty validation attempt.
- Whitespace-only input.
- A single identifier.
- Multiple identifiers.
- Mixed valid and invalid entries.
- Repeated validation.
- Editing previously validated input.
- Clearing the input.
- Very long lines.
- Large input batches.

When the user edits previously validated input, prevent
old results from being mistaken for current results.

A simple approach is to clear or invalidate the previous
results until the user validates again.

Do not re-run the complete validation engine on every
keystroke.

Preserve user input when errors occur.

Clear should reset relevant state and return focus to
the input.

Repeated validation must not append duplicate result sets.

Provide immediate, helpful and non-technical feedback.

Do not show premature errors while users are still typing.

Avoid intrusive alerts, unnecessary confirmation dialogs
and confusing popups.

==================================================
7. RESULT SUMMARY
==================================================

After validation, show a compact and readable summary:

- Total checked
- Valid
- Invalid
- Needs review

Use the existing summary returned by the validation engine.

Do not independently recalculate domain results in the UI.

All summary counts must remain accurate.

Make the summary visually informative without turning
the page into a dashboard.

Ensure the summary works at narrow mobile widths.

==================================================
8. DESKTOP RESULTS
==================================================

Use a professional, readable table or equivalent structured
layout for desktop widths.

Include:

- Original line number
- Identifier
- Validation status
- Entity
- Listing status
- State or jurisdiction
- Incorporation year
- Company classification

Use consistent column alignment and readable spacing.

Display errors and warnings close to their corresponding
identifier.

Allow multiple error messages where necessary.

Do not hide important errors exclusively behind hover
tooltips.

Preserve the three existing result states:

- Valid format
- Invalid format
- Format valid — needs review

Display an understandable explanation for each review.

For uncertain FLC interpretations, avoid implying a
definitive classification where the sources disagree.

For unsupported codes, display the original code and
explain what is unrecognized.

For malformed inputs with an unknown entity, avoid
fabricating company or LLP information.

For LLPINs, distinguish between information that is
not applicable and information that is not encoded.

Avoid unnecessary repetition of long unavailable-field
messages where a clear compact explanation is sufficient.

Preserve leading zeros and original line numbers.

Keep identifiers selectable and easy to read.

==================================================
9. RESPONSIVE MOBILE EXPERIENCE
==================================================

Design the mobile experience deliberately.

Do not simply shrink the desktop table.

Use an appropriate compact card or stacked field-value
layout at narrow widths.

Every result should remain understandable without
horizontal page scrolling.

Ensure:

- Identifiers wrap safely when necessary.
- Status labels remain readable.
- Long error messages wrap naturally.
- Buttons have comfortable touch targets.
- Textarea remains easy to use.
- Summary content fits the available width.
- No clipped content.
- No overlapping elements.
- No hidden essential information.
- No controls depend on hover.

Support these representative viewport sizes:

320 x 568
375 x 667
390 x 844
768 x 1024
1024 x 768
1366 x 768
1440 x 900
1920 x 1080

Use responsive CSS based on available space.

Do not introduce unnecessary device-specific JavaScript.

Avoid rendering duplicate large desktop and mobile result
trees simultaneously when a simpler approach is available.

==================================================
10. LARGE INPUT AND PERFORMANCE
==================================================

The Phase 2 benchmarks measured the validation engine.

Now consider actual browser rendering performance.

Avoid rendering thousands of result elements at once
without assessing the impact.

Use a simple progressive rendering or pagination approach
if necessary.

For example, initially display a manageable number of
results and provide a clear way to access the remaining
results.

Retain accurate summary counts for the entire batch.

Preserve result order and original line numbers.

Never silently discard or truncate user results.

For extremely long malformed identifiers, use a bounded
visual preview with an accessible way to inspect the
original input if necessary.

Avoid rendering giant strings repeatedly.

Avoid introducing workers, virtualization packages or
complex optimizations without measured evidence.

Validate large input behaviour in an actual browser.

==================================================
11. ACCESSIBILITY
==================================================

Implement basic WCAG 2.2 AA-oriented accessibility.

Ensure:

- Semantic HTML.
- Proper textarea labels.
- Logical heading hierarchy.
- Keyboard-accessible controls.
- Visible keyboard focus indicators.
- Adequate colour contrast.
- Text labels accompanying status colours.
- Accessible error descriptions.
- Appropriate announcements for results and empty input.
- Logical keyboard navigation.
- Accessible table headers.
- Comfortable touch targets.
- Reduced-motion preference support where applicable.
- Usability at increased browser zoom.

Do not depend on placeholders as the only labels.

Avoid unnecessary ARIA when native HTML provides the
required semantics.

Do not announce thousands of individual results through
a live region. Announce the concise summary instead.

==================================================
12. SECURITY AND PRIVACY
==================================================

Treat all pasted content as untrusted plain text.

Render user input safely through normal React text rendering.

Do not use dangerouslySetInnerHTML.

Do not execute pasted HTML or JavaScript.

Do not transmit pasted identifiers to external services.

Do not store identifiers in localStorage, sessionStorage,
URL parameters, analytics or persistent history.

Avoid logging sensitive pasted content to the console.

Do not add third-party trackers or unnecessary external
requests.

==================================================
13. AUTOMATED AND BROWSER VERIFICATION
==================================================

After implementation, run:

npm run check

Confirm that all existing core tests remain passing.

Add focused UI integration tests where practical without
introducing unnecessary complexity.

Use the available browser automation capabilities to open
and interact with the actual application.

At minimum verify:

1. Initial empty state.
2. Official CIN example.
3. Official LLPIN example.
4. Mixed input processing.
5. Invalid identifier messages.
6. Review status messages.
7. Multiple errors for one identifier.
8. Empty input handling.
9. Clear functionality.
10. Sample functionality.
11. Editing after validation.
12. Repeated validation.
13. Original line numbers and duplicates.
14. Keyboard interaction.
15. Very long malformed identifiers.
16. Large batch rendering.
17. Mobile and desktop responsiveness.
18. No unexpected console errors.
19. No horizontal page overflow.
20. Safe rendering of HTML-like input.

Use the following mixed test input:

L17110MH1973PLC019786
AAA-1234
u72900ka2020ptc123456
AAA1234
X12A45ZZ0000XYZ12B456
U12345ZZ2020PTC123456
123456789012345678901

Verify the displayed results against the existing engine.

Inspect the actual rendered page at representative
desktop and mobile viewport sizes.

Capture screenshots of:

- Initial desktop screen
- Desktop mixed results
- Mobile initial screen
- Mobile mixed results
- Error and review states

Review the screenshots yourself.

Correct visual defects, spacing problems, alignment issues,
overflow and confusing interactions before completion.

Do not treat a successful production build as proof of
correct visual behaviour.

If browser automation is unavailable, explain the specific
limitation and report those checks as NOT RUN.

A comprehensive reusable browser automation suite will
be addressed in Phase 4.

==================================================
14. FINAL QUALITY REVIEW
==================================================

Before declaring completion, review the application from
the perspective of a first-time chartered accountant,
lawyer or business owner.

Check whether:

- The purpose is immediately clear.
- The primary action is obvious.
- Input requirements are understandable.
- Results are easy to scan.
- Errors explain how to correct mistakes.
- Review warnings are understandable.
- The mobile experience is genuinely usable.
- The application looks professional.
- Every visible interface element serves a purpose.
- Unnecessary complexity can be removed.

Make focused improvements based on actual findings.

Do not keep redesigning without a concrete reason.

==================================================
15. COMPLETION REPORT
==================================================

Return a concise report containing:

1. Overall Phase 3 result.
2. UI and UX decisions with reasons.
3. Component structure and responsibilities.
4. Integration with validateBatch().
5. Files created and modified.
6. Dependencies added, if any, with justification.
7. Automated test results.
8. Browser checks with PASS, FAIL or NOT RUN.
9. Responsive viewport verification.
10. Actual browser performance observations.
11. Accessibility checks performed.
12. Screenshots or accessible screenshot paths.
13. Genuine defects discovered and corrected.
14. Remaining limitations.
15. Git status and local checkpoint details.
16. Instructions to run and inspect the application locally.

Provide the local preview URL.

If supported by the environment, leave a working local
preview available for me to inspect.

Do not push to GitHub.
Do not deploy.
Do not submit the assignment.
Do not generate AI conversation transcripts.
Do not proceed to Phase 4.

Stop after Phase 3 for my review.

name the git hub repo as cin-checker and keep it public


## Codex | 2026-12-27T17:15:50.444Z

I’ll read the pasted instructions and check the local Git project before creating the public `cin-checker` repository.

## Codex | 2026-12-27T17:16:00.471Z

The Phase 3 instructions say not to create a remote or push. Should I reserve the public GitHub name now or leave it for later?
- Keep Phase 3 local and use cin-checker as the planned public repo name
- Create an empty public cin-checker repo now, without pushing code

## Codex | 2026-12-27T17:16:03.769Z

The Phase 3 brief explicitly says to keep the work local. I’ll proceed with the UI and browser checks while the repository question is open. I’m using the computer-use skill to inspect the available browser tools.

## Codex | 2026-12-27T17:16:44.275Z

The baseline passed all 96 tests, strict type checking, linting and the build. Git has an email but no configured author name, so I’ll skip the checkpoint and leave Git configuration unchanged. I’ll use one results table that switches to stacked fields on mobile, with 25 rows per page.

## User | 2026-12-27T17:16:47.535Z

create it and push it after completing the phase 3 with required code and context

## Codex | 2026-12-27T17:16:58.182Z

I’ll create the public `cin-checker` repository and push the reviewed code after Phase 3 passes. I’m using the plugin-management skill to check GitHub access. The assignment PDFs, private files and local browser reports will stay out of the repository.

## Codex | 2026-12-27T17:19:21.661Z

The React interface is connected to `validateBatch()`, and the local preview is running. I’ll test the requested mixed batch in Chrome, inspect the desktop and mobile screenshots, and measure how the page handles 10,000 rows.

## Codex | 2026-12-27T17:21:27.197Z

The seven-line batch matched the engine at all eight viewport sizes, with three valid, three invalid and one review. I fixed a long-input issue where collapsed rows still contained the full string. Chrome’s automated fill timed out on 10,000 lines, so I’ll retry with a single text insertion and measure validation separately.

## Codex | 2026-12-27T17:23:40.502Z

Chrome also stalled on the second automated insertion method. I added a large-paste handler that inserts plain text in one operation. A simulated browser paste then processed all 10,000 lines and displayed 25 rows with the correct totals. I’ll fix a missing favicon request and rerun the checks before publishing.

## Codex | 2026-12-27T17:24:39.945Z

All 99 tests passed, including the original 96 and three new rendering tests. Chrome passed all eight viewport checks with no console errors. I’ll publish the reviewed files using the verified GitHub account’s noreply address, then check public access and confirm the remote commit matches the local one.

## Codex | 2026-12-27T17:26:06.930Z

# Phase 3 complete — PASS

The responsive application is implemented, tested and published to GitHub.

**[Public GitHub repository — cin-checker](https://github.com/mohsin-ghub/cin-checker)**

**[Open local application preview](http://127.0.0.1:5173/)**

I verified that the repository is publicly accessible without authentication and that the remote commit matches the local project.

## 1. Application preview

![CIN and LLPIN Checker desktop interface](C:/Users/admin/Desktop/cin-checker/reports/1440-initial.png)

### Additional screenshots

| Desktop | Mobile |
|---|---|
| [Initial screen](C:/Users/admin/Desktop/cin-checker/reports/1440-initial.png) | [Initial screen](C:/Users/admin/Desktop/cin-checker/reports/390-initial.png) |
| [Mixed validation results](C:/Users/admin/Desktop/cin-checker/reports/1440-results.png) | [Mixed validation results](C:/Users/admin/Desktop/cin-checker/reports/390-results.png) |
| [Multiple validation errors](C:/Users/admin/Desktop/cin-checker/reports/errors.png) | [320px mobile layout](C:/Users/admin/Desktop/cin-checker/reports/320-results.png) |
| [Review warning](C:/Users/admin/Desktop/cin-checker/reports/review.png) | [Tablet layout](C:/Users/admin/Desktop/cin-checker/reports/768-results.png) |

## 2. Implementation decisions

The interface includes:

- Multiline identifier input with safe normalization.
- Check identifiers, Clear and Try sample actions.
- Ctrl+Enter and Cmd+Enter shortcuts.
- Automatic removal of stale results when editing.
- Compact validation summary.
- Desktop results table and stacked mobile layouts.
- Specific errors and reference warnings.
- Pagination using 25 results per page.
- Expandable previews for exceptionally long identifiers.
- Local-processing and registration-verification disclosures.

The sample action is available when the input is empty, preventing accidental replacement of user-entered identifiers.

## 3. Architecture

The existing Phase 2 validation engine remains unchanged.

| File | Responsibility |
|---|---|
| [App.tsx](C:/Users/admin/Desktop/cin-checker/src/App.tsx) | Input, actions and validation orchestration |
| [Results.tsx](C:/Users/admin/Desktop/cin-checker/src/Results.tsx) | Summary, results, warnings and pagination |
| [Icon.tsx](C:/Users/admin/Desktop/cin-checker/src/Icon.tsx) | Lightweight accessible SVG icons |
| [style.css](C:/Users/admin/Desktop/cin-checker/src/style.css) | Responsive styling and interaction states |
| [Results.test.tsx](C:/Users/admin/Desktop/cin-checker/src/Results.test.tsx) | UI rendering integration tests |
| [README.md](C:/Users/admin/Desktop/cin-checker/README.md) | Project overview and setup instructions |

The React interface consumes `validateBatch()` directly. It does not duplicate domain validation rules or recalculate summary counts.

**New project dependencies added: 0.**

## 4. Automated quality checks

| Check | Result |
|---|---|
| Phase 2 baseline | ✅ PASS — 96 tests |
| Existing regression tests | ✅ PASS — 96 tests |
| New UI integration tests | ✅ PASS — 3 tests |
| Strict TypeScript | ✅ PASS |
| Linting | ✅ PASS |
| Production build | ✅ PASS |
| Combined `npm run check` | ✅ PASS |

### Actual final results

```text
Test Files  2 passed (2)
Tests       99 passed (99)
Duration    932ms

Production build completed in 277ms.
```

| Production asset | Size | Gzipped |
|---|---:|---:|
| HTML | 0.47 kB | 0.30 kB |
| CSS | 6.21 kB | 2.20 kB |
| JavaScript | 230.48 kB | 73.27 kB |

## 5. Browser verification

Executed against Chrome 159 using browser automation.

| Verification | Result |
|---|---|
| Initial and empty states | ✅ PASS |
| Official CIN and LLPIN examples | ✅ PASS |
| Mixed identifier processing | ✅ PASS |
| Invalid identifier explanations | ✅ PASS |
| Review warnings | ✅ PASS |
| Multiple simultaneous errors | ✅ PASS |
| Clear and focus restoration | ✅ PASS |
| Sample functionality | ✅ PASS |
| Editing and repeated validation | ✅ PASS |
| Duplicate preservation and line numbers | ✅ PASS |
| Keyboard interaction | ✅ PASS |
| 100,000-character malformed input | ✅ PASS |
| 10,000-identifier batch | ✅ PASS |
| Pagination | ✅ PASS |
| HTML-like input rendered safely | ✅ PASS |
| Horizontal page overflow | ✅ PASS |
| Unexpected console errors | ✅ PASS — None observed |

### Your exact seven-line test batch

| Category | Expected | Displayed |
|---|---:|---:|
| Total checked | 7 | 7 |
| Valid | 3 | 3 |
| Invalid | 3 | 3 |
| Needs review | 1 | 1 |

Every displayed status and corresponding diagnostic was compared with the existing validation engine.

## 6. Responsive verification

| Viewport | Result |
|---|---|
| 320 × 568 | ✅ PASS |
| 375 × 667 | ✅ PASS |
| 390 × 844 | ✅ PASS |
| 768 × 1024 | ✅ PASS |
| 1024 × 768 | ✅ PASS |
| 1366 × 768 | ✅ PASS |
| 1440 × 900 | ✅ PASS |
| 1920 × 1080 | ✅ PASS |

All eight viewports passed automated content and horizontal-overflow checks. Screenshots were captured for every size, and representative desktop and mobile screenshots were visually reviewed.

Accessibility provisions include semantic labels, keyboard focus indicators, text accompanying status colours, accessible error feedback, concise result announcements and table headers.

Full screen-reader testing, browser zoom testing and formal WCAG conformance auditing remain **NOT RUN**.

## 7. Browser performance

The final browser run produced the following observations.

| Scenario | Observed result |
|---|---:|
| Simulated 10,000-line clipboard insertion | 21.49 ms |
| Validation click through two animation frames | 85.4 ms |
| Initially rendered result rows | 25 |
| Total processed results | 10,000 |

The full batch produced 4,287 valid, 4,285 invalid and 1,428 review results.

These are individual observations from headless Chrome using the development application. Physical-device performance and native operating-system clipboard pasting remain unverified.

## 8. Genuine defects discovered and corrected

### Large input rendering

The initial implementation visually collapsed lengthy identifiers but still inserted their entire contents into the DOM.

**Correction:** Full text is now rendered only when the user expands it. A regression test verifies this behaviour.

### Large-batch insertion

Chrome's automated fill operation timed out while inserting 10,000 lines. A second insertion approach also stalled.

**Correction:** Added a large plain-text paste handler that inserts the batch in one operation. The browser's simulated clipboard event subsequently passed the 10,000-line test.

### Missing favicon

Browser verification detected a missing resource request.

**Correction:** Added a local SVG favicon and reran the browser checks. No console errors remained.

## 9. GitHub publication

| Property | Status |
|---|---|
| Repository | [mohsin-ghub/cin-checker](https://github.com/mohsin-ghub/cin-checker) |
| Visibility | **Public — verified** |
| Branch | `main` |
| Commit | [d509a13](https://github.com/mohsin-ghub/cin-checker/commit/d509a1312beb5649e7fe5cbf6a300396d047f416) |
| Files committed | 22 |
| Local and remote commits | Identical |
| Working directory | Clean |

The separate Phase 2 checkpoint was skipped because Git lacked a configured author name. The completed project was committed using your verified GitHub username and privacy-preserving noreply address. Global Git configuration was unchanged.

Assignment PDFs, credentials, build output, temporary browser reports and `node_modules` were excluded.

The `ai-chats` directory remains available for genuine conversation exports. No transcripts were generated or fabricated.

## 10. Run locally

The local preview is currently running at **http://127.0.0.1:5173/**.

To restart it later:

```powershell
cd C:\Users\admin\Desktop\cin-checker
npm run dev
```

To independently verify the project:

```powershell
npm run check
```

---

**Phase 3 is complete and pushed to your public GitHub repository.**

Deployment, assignment submission, genuine AI chat exports and Phase 4 remain pending. I have stopped here for your review.

## User | 2026-12-27T17:46:08.232Z

I have reviewed your Phase 3 implementation report.

I am satisfied with the current application design, architecture
and overall direction.

Let's proceed with Task 4 — comprehensive automated testing,
quality assurance, debugging and optimization.

Before starting, I want to clarify a few project decisions.

I personally authorized the creation and publication of the
public GitHub repository during the previous phase.

Repository:
https://github.com/mohsin-ghub/cin-checker

Continue working directly on the main branch.

Do not create additional branches, feature branches, temporary
branches or unnecessary Git worktrees.

The approximate three-hour estimate in the assignment is not
a strict development deadline for us. We have sufficient time
to properly implement, test, debug and verify the project.

Do not rush or skip verification to meet an artificial time
limit.

At the same time, keep the application simple, lightweight,
maintainable and appropriate for the assignment.

Do not introduce unnecessary complexity just because additional
development time is available.

==================================================
TASK 4 — COMPREHENSIVE QUALITY ASSURANCE
==================================================

Act as a senior software engineer and QA automation engineer
performing a production-readiness review.

Treat the existing implementation critically.

Do not assume the implementation is correct simply because
you previously developed it or because existing tests pass.

Review both original FileSure assignment PDFs available in
the conversation and verify the implementation against their
actual mandatory requirements.

Preserve the existing UI design, colour palette, layout,
typography and interaction model.

Only make visual changes when necessary to correct a
demonstrated usability, responsiveness or accessibility defect.

The current feature scope is frozen.

Do not introduce additional product features.

==================================================
1. AUTONOMOUS DEBUGGING AND RETESTING
==================================================

This is an important instruction for the entire task.

Whenever you discover a genuine defect, failed automated test,
incorrect output, unexpected behaviour or reproducible
performance problem:

1. Reproduce the problem.
2. Identify its actual root cause.
3. Determine the expected correct behaviour.
4. Add a regression test where practical.
5. Implement the simplest appropriate correction.
6. Rerun the affected tests.
7. Rerun the complete relevant verification suite.
8. Confirm that the fix does not break existing functionality.

Continue this debugging and verification loop until all
confirmed implementation defects are resolved.

Do not stop after simply identifying an error.

Do not ask me for approval for routine bug fixes that are
within the existing assignment scope.

If an attempted correction fails, investigate the reason
and try another appropriate approach.

Do not repeatedly execute the same failing approach without
new evidence.

Do not:

- Hide failures.
- Skip failing tests.
- Delete valid test cases.
- Weaken correct assertions.
- Hardcode expected outputs into application logic.
- Disable TypeScript or lint rules to obtain passing results.
- Misrepresent unexecuted checks as successful.
- Introduce unnecessary dependencies to bypass problems.

If an external dependency, unavailable environment capability,
conflicting assignment requirement or genuine product decision
prevents completion, clearly document the blocker and continue
all other independent verification work.

Ask me only when a decision genuinely changes the agreed scope,
design or functionality, or when an unavoidable blocker requires
my involvement.

==================================================
2. BASELINE VERIFICATION
==================================================

Before modifying the implementation, inspect:

- Existing project structure
- Current Git branch
- Git status
- Current commit
- Configured remote
- Local and remote synchronization
- Existing dependencies
- Validation engine
- Reference mappings
- React components
- CSS
- Automated tests
- README
- REFERENCES.md
- Existing benchmark scripts

Confirm that the working branch is main.

Preserve existing user changes.

Inspect the remote repository before pushing any changes.

Do not overwrite unrelated local or remote work.

Run the existing verification commands:

npm ci
npm run check
npm run bench

Confirm whether all 99 previously reported tests pass.

Record the baseline results before applying corrections.

Investigate any discrepancy between the previous report
and the current implementation.

==================================================
3. INDEPENDENT SOURCE CODE REVIEW
==================================================

Review the source code as if another developer implemented it.

Evaluate:

- Correctness
- Maintainability
- Readability
- Type safety
- Separation of concerns
- Error handling
- Duplicate logic
- Unnecessary complexity
- Unnecessary dependencies
- Redundant React state
- Unnecessary re-renders
- Repeated expensive calculations
- Privacy
- Accessibility
- Performance

Confirm that React uses the existing validateBatch()
function without duplicating domain validation logic.

Follow:

- KISS
- DRY
- YAGNI
- Single responsibility
- Defensive programming

Prefer simple functions, direct lookups and native browser
capabilities.

If a simpler implementation provides equivalent correctness
and maintainability, prefer it.

Do not rewrite working components solely for stylistic reasons.

Do not optimize code at the expense of readability or
correctness.

==================================================
4. VALIDATION ACCURACY AUDIT
==================================================

Review all validation rules independently against the original
assignment requirements, Phase 1 research and REFERENCES.md.

Verify:

CIN:

- Exact character length.
- Listing status indicators.
- Five-digit industry segment.
- Two-letter jurisdiction segment.
- Four-digit incorporation year.
- Dynamic current-year handling.
- Three-letter company classification.
- Six-digit registration segment.
- Leading-zero preservation.
- Recognized jurisdiction mappings.
- Historical jurisdiction mappings.
- Provisional jurisdiction mappings.
- Supported company classifications.
- FLC interpretation and documented uncertainty.

LLPIN:

- Three ASCII letters.
- Standard hyphen.
- Four ASCII digits.
- Correct total length.
- Leading-zero preservation.
- All-zero serial policy.
- Correct handling of information not encoded in LLPINs.

Verify the existing three result categories:

- Valid format
- Invalid format
- Format valid — needs review

Definite validation errors must take precedence over warnings.

Confirm that unsupported reference codes are handled
consistently and explained clearly.

Check that the application does not claim that an identifier
is officially registered with MCA.

Cross-check uncertain domain rules using authoritative
sources where necessary.

Do not fabricate references or introduce unsupported rules.

Use independently specified expected values in tests.

==================================================
5. REUSABLE AUTOMATED BROWSER TESTING
==================================================

Implement a lightweight, reusable end-to-end browser
automation suite using Playwright, if suitable.

Keep browser automation dependencies development-only.

Store reusable tests and configuration in the repository.

Avoid overlapping testing frameworks.

Provide documented commands for:

npm test
npm run typecheck
npm run lint
npm run build
npm run check
npm run test:e2e
npm run check:all
npm run bench

Preserve existing working commands.

npm run check:all should execute the essential application
checks and reusable browser automation.

Prefer testing the production build through a local preview
server.

Configure reliable browser startup and shutdown.

Avoid arbitrary fixed sleep delays.

Use stable selectors based on visible text, accessible roles
and form labels.

Keep browser tests independent and reproducible.

Document any required browser installation commands.

==================================================
6. COMPLETE USER JOURNEY TESTING
==================================================

Automate actual user interactions.

Test:

- Initial application loading.
- Empty submission.
- Whitespace-only submission.
- Valid CIN.
- Valid LLPIN.
- Invalid CIN.
- Invalid LLPIN.
- Unknown identifier.
- Review status.
- Mixed batches.
- Multiple errors in one identifier.
- Duplicate identifiers.
- Blank lines.
- Original line numbers.
- Input order.
- Lowercase normalization.
- Surrounding whitespace.
- Try sample.
- Clear.
- Focus restoration.
- Repeated validation.
- Editing after validation.
- Keyboard shortcuts.
- Pagination.
- Returning to the first page after a new validation.
- Expanding and collapsing long identifiers.

Verify both the displayed information and the actual
application behaviour.

Use the following independent acceptance test:

L17110MH1973PLC019786
AAA-1234
u72900ka2020ptc123456
AAA1234
X12A45ZZ0000XYZ12B456
U12345ZZ2020PTC123456
123456789012345678901

Expected summary under the approved validation policies:

Total checked: 7
Valid: 3
Invalid: 3
Needs review: 1

Verify every individual result separately.

Confirm that the official CIN example returns:

- Company
- Listed
- Maharashtra
- 1973
- Public Limited Company

Confirm that the LLPIN example does not fabricate state
or incorporation year information.

Do not hardcode these examples into production logic.

==================================================
7. UNINTENTIONAL USER ERROR TESTING
==================================================

Simulate realistic user mistakes, especially mistakes that
may occur while copying information from spreadsheets,
documents, websites and mobile devices.

Test:

- Missing characters.
- Additional characters.
- Incorrect separators.
- Missing hyphens.
- Internal spaces.
- Leading and trailing tabs.
- Uppercase and lowercase combinations.
- Windows and Unix line endings.
- Multiple consecutive blank lines.
- Unicode dashes.
- Non-ASCII lookalike characters.
- Invisible internal characters.
- Non-breaking spaces.
- Letter O instead of digit 0.
- Digit 1 instead of letter I.
- Trailing punctuation.
- Comma-separated identifiers.
- Semicolon-separated identifiers.
- Multiple identifiers on one line.
- Repeated identifiers.
- Email addresses.
- Phone numbers.
- Random numbers containing 21 digits.
- Arbitrary plain text.
- Emoji.
- Very long malformed inputs.
- Large mixed batches.

Verify that:

- Safe normalization is applied consistently.
- Meaningful identifier characters are never silently changed.
- Invalid entries do not interrupt valid entries.
- Errors explain the actual problem.
- Error messages help the user correct the mistake.
- Missing characters do not generate misleading cascading errors.
- No input causes an unexpected application crash.

Add focused regression tests for newly discovered defects.

==================================================
8. CUSTOM PASTE HANDLER INVESTIGATION
==================================================

The Phase 3 report mentioned that a browser automation
timeout during large input insertion resulted in a custom
paste handler being introduced.

Independently investigate whether this custom handler is
genuinely necessary.

Distinguish between:

- Browser automation limitations.
- Native clipboard behaviour.
- React rendering performance.
- Actual application defects.

Test:

- Pasting into an empty textarea.
- Pasting at the beginning.
- Pasting in the middle.
- Pasting at the end.
- Replacing selected text.
- Preserving existing text.
- Preserving line breaks.
- Repeated pasting.
- Cursor placement after pasting.
- Undo.
- Redo.
- Large plain-text batches.
- Mobile browser behaviour.

Compare native paste behaviour with the custom implementation
where technically feasible.

If native behaviour is sufficient and the custom handler
introduces unnecessary complexity or editing regressions,
simplify or remove it.

If the custom handler provides a demonstrated benefit,
preserve it and verify its correctness.

Do not confuse synthetic clipboard events with real
operating-system clipboard testing.

Report exactly what was verified.

==================================================
9. CROSS-BROWSER AND RESPONSIVE TESTING
==================================================

Test using available browser engines:

- Chromium
- Firefox
- WebKit

Use representative viewport sizes:

320 x 568
375 x 667
390 x 844
414 x 896
768 x 1024
1024 x 768
1280 x 720
1366 x 768
1440 x 900
1920 x 1080

Use a sensible browser and viewport testing matrix.

Check intermediate widths around responsive breakpoints.

Verify:

- No horizontal page overflow.
- No overlapping components.
- No clipped identifiers.
- No inaccessible buttons.
- No unreadable status labels.
- Correct mobile result layout.
- Correct desktop results table.
- Correct error message wrapping.
- Accessible pagination.
- Comfortable touch interactions.
- Proper textarea resizing.
- Long identifier handling.
- No unexpected layout shifts.

Check browser zoom at 125%, 150% and 200% where possible.

Inspect both portrait and landscape layouts.

Distinguish physical device testing from browser emulation.

Report unavailable browser engines or capabilities as
NOT RUN with the specific technical reason.

Preserve the current design unless a genuine defect
requires correction.

==================================================
10. ACCESSIBILITY TESTING
==================================================

Perform practical WCAG 2.2 AA-oriented checks.

Verify:

- Semantic HTML.
- Heading hierarchy.
- Accessible form labels.
- Logical keyboard navigation.
- Visible focus indicators.
- Adequate text contrast.
- Status labels independent of colour.
- Accessible error associations.
- Screen-reader-friendly result announcements.
- Correct table headers.
- Accessible mobile result structure.
- Accessible pagination.
- Accessible expand and collapse controls.
- Comfortable touch targets.
- Browser zoom usability.
- Reduced-motion preferences.

Use a lightweight automated accessibility analyzer if
it provides meaningful coverage.

Fix confirmed accessibility issues.

Do not claim full WCAG compliance solely because automated
accessibility checks pass.

Clearly document any remaining manual verification.

==================================================
11. PRODUCTION PERFORMANCE AND OPTIMIZATION
==================================================

Measure performance against the actual production build.

Test:

- 1 identifier.
- 10 identifiers.
- 100 identifiers.
- 1,000 identifiers.
- 10,000 identifiers.
- One malformed line containing 100,000 characters.

Measure where technically feasible:

- Input insertion time.
- Validation time.
- Time until initial results are visible.
- Pagination responsiveness.
- Number of initially rendered results.
- Repeated validation performance.
- Production bundle sizes.

Use representative repeated measurements.

Check whether repeated validation causes unnecessary
result accumulation or obvious resource growth.

Verify pagination boundary cases:

- 0 results.
- 1 result.
- 24 results.
- 25 results.
- 26 results.
- 49 results.
- 50 results.
- 51 results.
- 10,000 results.

Check first, middle and final pages.

Confirm that:

- Every result remains accessible.
- No results are silently discarded.
- Original order is preserved.
- Summary counts remain accurate.
- No identifier is duplicated by pagination.
- Only the intended page is rendered.

Optimize demonstrated bottlenecks using the simplest
appropriate approach.

Avoid unnecessary caching, workers, virtualization
libraries and speculative optimizations.

==================================================
12. PRIVACY AND REPOSITORY HYGIENE
==================================================

Verify that pasted identifiers:

- Remain within the application.
- Are not sent to external services.
- Are not saved in browser storage.
- Are not included in URL parameters.
- Are not unnecessarily logged.
- Are rendered safely as plain text.

Inspect browser network activity during normal application
usage and validation.

Confirm that no unnecessary analytics, trackers or external
scripts are included.

Review tracked repository files and history for accidentally
included:

- Credentials.
- Tokens.
- Environment files.
- Assignment PDFs.
- Private information.
- node_modules.
- Generated build output.
- Temporary screenshots.
- Unnecessary test artifacts.

Do not print sensitive values in your report.

Do not rewrite Git history.

If sensitive information has already been published,
stop further publication of affected material and report
the issue without exposing the sensitive value.

Preserve genuine user-provided AI conversation exports.

Do not generate, reconstruct or edit AI conversations.

==================================================
13. VISUAL QUALITY VERIFICATION
==================================================

Capture and inspect production-build screenshots showing:

- Desktop initial screen.
- Desktop mixed results.
- Mobile initial screen.
- Mobile mixed results.
- Empty-input feedback.
- Invalid identifiers.
- Multiple validation errors.
- Review warnings.
- Long identifiers.
- Pagination.

Review each screenshot yourself.

Correct genuine visual and interaction defects.

Preserve the current design direction.

Do not introduce new decorative elements, additional
features or an unnecessary redesign.

Keep generated screenshots and temporary reports outside
tracked production source files.

Provide accessible local screenshot paths for my review.

==================================================
14. FINAL VERIFICATION AND DEBUGGING LOOP
==================================================

After completing all testing and corrections, perform a
clean final verification.

Run:

npm ci
npm run check
npm run test:e2e
npm run check:all
npm run bench

Avoid unnecessary duplicate execution if check:all already
contains the same checks and equivalent final evidence
is available.

Verify the final production build in an actual browser.

Check for:

- Failed tests.
- Unexpected console errors.
- Unhandled exceptions.
- Broken interactions.
- Incorrect outputs.
- Responsive layout failures.
- Accessibility defects.
- Unresolved implementation issues.

If a genuine implementation defect remains, return to
the debugging and correction process.

Do not declare the task complete while an actionable
implementation defect remains unresolved.

Do not invent defects to demonstrate debugging.

==================================================
15. GIT AND GITHUB
==================================================

I authorize committing and pushing the completed,
verified Task 4 changes to the existing public GitHub
repository.

Work directly on main only.

Do not create any additional branch.

Before committing:

- Inspect git status.
- Review the complete diff.
- Verify all intended files.
- Confirm that unrelated files are excluded.
- Confirm no sensitive information is included.
- Confirm automated tests and production build pass.
- Check remote synchronization.

Use meaningful commit messages that reflect the actual
changes made.

Do not create unnecessary commits.

Do not force push.
Do not rewrite existing Git history.
Do not delete unrelated user work.
Do not publish generated test artifacts or private files.

If unrelated remote changes or conflicts are discovered,
preserve them and avoid destructive operations.

Once the verified changes are pushed:

- Fetch the remote state.
- Verify the local main commit.
- Verify origin/main.
- Confirm the remote contains the intended changes.
- Confirm synchronization.
- Report the final commit hash.
- Report the final working tree status.

If no implementation or test changes are necessary,
do not create an empty commit.

==================================================
16. FINAL COMPLETION REPORT
==================================================

Provide a clear, concise and evidence-based report
containing:

1. Overall Task 4 verdict.
2. Baseline verification results.
3. Final automated test counts.
4. Unit and integration test results.
5. End-to-end browser automation results.
6. Cross-browser compatibility matrix.
7. Responsive viewport testing results.
8. Accessibility findings.
9. Production performance measurements.
10. Clipboard handler investigation and decision.
11. Validation accuracy findings.
12. User error handling verification.
13. Privacy and repository hygiene findings.
14. Genuine defects discovered.
15. Root causes and corrections.
16. Regression tests added.
17. Files created and modified.
18. Dependencies added and justification.
19. Commands to reproduce verification.
20. Screenshots and their local paths.
21. Remaining limitations and untested areas.
22. GitHub repository synchronization.
23. Final commit hash and branch.
24. Mandatory FileSure application requirement checklist.

Use these statuses honestly:

PASS
FAIL
PARTIAL
NOT RUN

Conclude with one of the following:

READY FOR DEPLOYMENT
READY WITH DOCUMENTED LIMITATIONS
NOT READY FOR DEPLOYMENT

Explain your verdict using actual evidence.

Also explain the most important technical findings in
simple language so I can understand and defend the
implementation during my interview.

==================================================
17. STOPPING POINT
==================================================

Stop after Task 4 is completed and verified.

Do not:

- Deploy the application.
- Configure a production hosting account.
- Submit the assignment.
- Generate or rewrite AI conversation transcripts.
- Create a presentation script.
- Introduce new product features.
- Start Task 5.

Wait for my review before proceeding to the next task.

## Codex | 2026-12-27T17:46:11.104Z

I’ll read the pasted request and check the current project state before making changes.

## Codex | 2026-12-27T17:46:20.496Z

I’ll use the PDF skill to recheck both assignment documents, establish a clean baseline on `main`, then test the production build. I’ll compare native browser paste with the custom handler before deciding whether to keep it.

## Codex | 2026-12-27T17:47:37.757Z

The baseline matched the previous report. All 99 tests passed, and local `main` matched `origin/main` at `d509a13`. Windows initially blocked `npm ci` because the previous preview held a Vite binary open. Stopping that preview cleared the lock. I’ll now check paste, undo and redo against the unchanged production build.

## Codex | 2026-12-27T17:48:31.201Z

I reproduced a real editing defect. With the custom handler, Undo left all 90,000 pasted characters in place. With native paste, Undo cleared them and Redo restored them. I’ll remove the handler and add a regression test using keyboard paste in an isolated browser clipboard. This doesn’t test the Windows system clipboard.

## Codex | 2026-12-27T17:50:23.921Z

The first browser run caught a pagination issue. After moving to a later page, checking the same input again kept the old page offset. I’ll reset pagination on every check and keep the failing case in the suite. The seven-line acceptance batch passed in all three engines.

## Codex | 2026-12-27T17:53:56.436Z

The pagination fix passed in Chromium, Firefox and WebKit. Chromium also checked all 400 pages of the 10,000-entry batch in order. I found another issue in the engine where `123-4567` was labelled as an LLP. I’ve narrowed detection so numeric phone-like inputs stay unknown and added regression cases.

## Codex | 2026-12-27T17:56:09.748Z

Undo now works, but Redo failed when a multiline paste replaced selected text. I reproduced that failure even after replacing the React field with a plain textarea in the same page. I’ll isolate the browser behaviour before deciding whether any further application change is justified.

## Codex | 2026-12-27T17:58:45.221Z

I narrowed the Redo failure to Chromium’s native editing in a standards-mode page, including a plain textarea without React. The app now leaves paste to the browser and restores the immediately undone value only if Redo unexpectedly returns empty text. Desktop and mobile-emulation regression tests passed. I’ll measure the large-batch cost and check that ordinary deletion still works.

## Codex | 2026-12-27T18:00:50.194Z

All ten requested screenshot states have been captured and reviewed. Chromium passed actual tab zoom at 125%, 150% and 200%. The Firefox overflow failure came from measuring an inline element whose reported client width was zero. Measuring the containing cell verified that the text fits without changing the design.

## Codex | 2026-12-28T12:53:29.086Z

Task 4 was interrupted before final verification and publication.

The working changes are preserved locally on `main`. The latest checks included 129 passing Vitest tests, cross-browser testing, accessibility scans, clipboard corrections and screenshot review.

**Still pending:** final clean verification, complete diff review, commit, push and GitHub synchronization checks.

Nothing from Task 4 has been pushed yet.

## User | 2026-12-28T12:53:41.140Z

Continue Task 4 from where it was interrupted. Complete the remaining verification, fix any issues, review the diff, commit and push to main, verify GitHub synchronization, and provide the full completion report.


## Codex | 2026-12-28T12:53:44.558Z

I’ll check the interrupted working tree and remote first, then finish the clipboard and production checks. I’ll review the full diff before committing and verify the published commit against GitHub.

## Codex | 2026-12-28T12:54:55.047Z

The remote is still at the original Phase 3 commit, with no unrelated changes. I added a regression test for intentionally deleting all text, then undoing and redoing it. The clean verification run is underway, including the production browser suite.

## Codex | 2026-12-28T12:56:07.205Z

The clean install, strict TypeScript check, lint, all 129 Vitest tests and the production build passed. The Chromium keyboard paste and undo test also passed on desktop. I’m waiting for the remaining browser tests before measuring the final build in installed Chrome.

## Codex | 2026-12-28T12:57:13.877Z

All 28 Playwright tests passed across the three engines. That includes every page of the 10,000-row batch, the deliberate deletion case and the accessibility scans. I’ll run the final Chrome timing and repeated-validation checks, then stage only the reviewed project files.

## Codex | 2026-12-28T13:00:40.283Z

# Task 4 — Completed and verified

**Verdict: READY WITH DOCUMENTED LIMITATIONS**

The application has passed the clean verification pipeline, cross-browser automation, accessibility scans, validation audit and production performance checks. All verified changes have been committed and pushed directly to `main`.

**[GitHub repository](https://github.com/mohsin-ghub/cin-checker)** · **[Task 4 commit](https://github.com/mohsin-ghub/cin-checker/commit/15598962d371072fd21b015e80e85fc3f5026f9d)**

| Verification | Final result |
|---|---|
| Clean dependency installation | PASS |
| Strict TypeScript | PASS |
| Linting | PASS |
| Unit and integration tests | **129/129 PASS** |
| Playwright browser tests | **28/28 PASS** |
| Production build | PASS |
| Chromium, Firefox and WebKit | PASS |
| Automated accessibility scans | PASS |
| Responsive viewport checks | PASS |
| GitHub synchronization | PASS |
| Working tree | Clean |

**157 automated test executions passed.** No failing or skipped tests remained in the final verification run.

---

# 1. Baseline verification

Before modifying the implementation, I inspected the existing project, validation engine, reference mappings, React components, CSS, tests, dependencies, documentation and Git history.

Both original FileSure PDFs were rechecked.

- :codex-file-citation{path="C:/Users/admin/Desktop/CIN checker _ FileSure.pdf" purpose="source"}
- :codex-file-citation{path="C:/Users/admin/Desktop/CIN checker _ FileSure1.pdf" purpose="source"}

## Baseline versus final results

| Check | Phase 3 baseline | Task 4 final |
|---|---:|---:|
| Vitest tests | 99 passed | 129 passed |
| Playwright tests | No reusable suite | 28 passed |
| Type checking | PASS | PASS |
| Linting | PASS | PASS |
| Production build | PASS | PASS |
| Runtime dependencies | 2 | 2 |
| Browser engines in reusable suite | 0 | 3 |

The original 99 tests passed before corrections and remain intact.

The first clean installation encountered a Windows file-lock error because the previous Vite development server was holding a native dependency open. I stopped that project process and successfully repeated the clean installation.

No dependency workaround or package-version downgrade was necessary.

---

# 2. Genuine defects discovered and corrected

Four implementation defects were identified during independent testing.

## 2.1. Large-paste undo failure

**Severity:** High for editing usability.

The previous custom paste handler intercepted large clipboard contents and inserted text using `setRangeText()`.

Testing with 10,000 LLPINs produced the following behaviour.

| Action | Original custom handler | Native paste |
|---|---:|---:|
| Paste | 90,000 characters | 90,000 characters |
| Undo | 90,000 characters | 0 characters |
| Redo | 90,000 characters | 90,000 characters |

The custom handler prevented the browser from recording the paste correctly in its native undo history.

### Correction

Removed the custom paste interception and restored native browser paste behaviour.

The browser now controls insertion, selection replacement, cursor movement and ordinary editing history.

**Regression tests: PASS** on desktop Chromium and mobile emulation.

---

## 2.2. Chromium multiline redo defect

**Severity:** Medium.

After restoring native paste behaviour, a second issue emerged.

When replacing existing selected text with a multiline clipboard value, Chromium could successfully undo the operation but subsequently return an empty textarea during Redo.

I reproduced this independently using:

- The React application.
- An isolated plain HTML textarea.
- Installed Chrome.
- Playwright Chromium.
- Different textarea attributes.
- Standards-mode HTML documents.

This established that React validation and pagination were not responsible.

### Correction

Added a narrowly scoped safeguard that remembers the value immediately preceding an undo. It restores that value when a native redo unexpectedly returns an empty string.

The safeguard does not maintain persistent history or intercept normal paste operations.

I also added a separate regression test confirming that intentionally deleting all text, undoing and redoing the deletion still leaves the textarea empty.

| Behaviour | Result |
|---|---|
| Paste into empty textarea | PASS |
| Paste at beginning | PASS |
| Paste in middle | PASS |
| Paste at end | PASS |
| Replace selected text | PASS |
| Preserve surrounding text | PASS |
| Preserve multiline content | PASS |
| Cursor placement | PASS |
| Undo large paste | PASS |
| Redo large paste | PASS |
| Redo intentional deletion | PASS |

**Testing limitation:** These checks used an isolated headless browser clipboard with keyboard-triggered paste events. Physical Windows clipboard interaction and native mobile clipboard applications were not tested.

---

## 2.3. Pagination retained an outdated page

**Severity:** Medium.

The original application retained pagination state inside the results component.

Reproduction:

1. Validate 51 identifiers.
2. Navigate to a subsequent page.
3. Validate the unchanged input again.
4. Observe the first displayed result.

The failing browser assertion reported:

```text
Expected: "Line 1"
Received: "Line 26"
```

The defect reproduced in Chromium, Firefox and WebKit.

### Correction

Moved the pagination offset to the component controlling validation and reset it whenever a new validation runs.

**Regression tests: PASS across all three browser engines.**

---

## 2.4. Phone-like numeric text incorrectly identified as an LLP

**Severity:** Medium for validation accuracy.

The previous detector could interpret numeric inputs such as `123-4567` as an LLP with an invalid alphabetic prefix.

That classification suggested more confidence than the input justified.

### Correction

LLPIN detection now requires some alphabetic evidence before interpreting an input as a possible LLP identifier.

| Input | Corrected behaviour |
|---|---|
| `123-4567` | Invalid format, unknown entity |
| `987-654-3210` | Invalid format, unknown entity |
| `9876543210` | Invalid format, unknown entity |
| `123456789012345678901` | Invalid format, unknown entity |
| `AA1-1234` | Specific LLPIN prefix error |
| `AAA-1234` | Valid LLPIN |

All regression cases passed.

---

# 3. Independent validation accuracy audit

The following rules were checked against the approved Phase 1 research, the assignment and [REFERENCES.md](C:/Users/admin/Desktop/cin-checker/REFERENCES.md).

| Validation requirement | Result |
|---|---|
| Exactly 21 CIN characters | PASS |
| L and U listing indicators | PASS |
| Five ASCII industry digits | PASS |
| Two jurisdiction letters | PASS |
| Four incorporation-year digits | PASS |
| Dynamic Indian calendar year | PASS |
| Reject year zero | PASS |
| Reject future years | PASS |
| Avoid arbitrary minimum years | PASS |
| Three classification letters | PASS |
| Six registration digits | PASS |
| Leading-zero preservation | PASS |
| Historical jurisdiction handling | PASS |
| Provisional jurisdiction warnings | PASS |
| Unsupported classification warnings | PASS |
| Qualified FLC interpretation | PASS |
| Three-letter LLPIN series | PASS |
| Standard LLPIN hyphen | PASS |
| Four-digit LLPIN serial | PASS |
| All-zero serial policy | PASS |
| Error precedence over warnings | PASS |
| No fabricated LLP information | PASS |
| No registration verification claims | PASS |

## Reference coverage

| Category | Supported |
|---|---:|
| Listing indicators | 2 |
| Recognised jurisdiction mappings | 39 |
| Provisional jurisdiction mappings | 3 |
| Company classifications | 13 |

Additional independently specified test cases now exercise every recognised jurisdiction mapping.

I retained the existing conservative handling of `FLC`, `OD`, `UT` and `CG`. The conflicting FLC definitions remain documented in the [ASI ownership table](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=25) and [FIU reporting manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70).

No unsupported domain restrictions were introduced.

---

# 4. Independent acceptance test

Your exact seven-line test batch was executed against the production application.

| Line | Identifier | Expected result | Actual |
|---:|---|---|---|
| 1 | `L17110MH1973PLC019786` | Valid format | PASS |
| 2 | `AAA-1234` | Valid format | PASS |
| 3 | `u72900ka2020ptc123456` | Valid format | PASS |
| 4 | `AAA1234` | Invalid format | PASS |
| 5 | `X12A45ZZ0000XYZ12B456` | Invalid format | PASS |
| 6 | `U12345ZZ2020PTC123456` | Needs review | PASS |
| 7 | `123456789012345678901` | Invalid format | PASS |

### Summary verification

| Category | Expected | Actual |
|---|---:|---:|
| Total checked | 7 | 7 |
| Valid | 3 | 3 |
| Invalid | 3 | 3 |
| Needs review | 1 | 1 |

Every individual result was asserted independently.

The official CIN example correctly displays Company, Listed, Maharashtra, 1973 and Public limited company.

The LLPIN example correctly identifies an LLP while explaining that state and incorporation year are unavailable.

The multiple-error example correctly reports four definite errors and two reference warnings.

![Multiple validation errors](C:/Users/admin/Desktop/cin-checker/reports/task4/multiple.png)

---

# 5. Automated testing architecture

## Reusable testing suite

The repository now contains a reusable browser automation suite.

```text
cin-checker/
├── e2e/
│   ├── browser.ts
│   ├── checker.e2e.ts
│   └── clipboard.e2e.ts
├── playwright.config.ts
├── src/
│   ├── core/validate.test.ts
│   └── Results.test.tsx
└── bench/validate.ts
```

| File | Responsibility |
|---|---|
| [browser.ts](C:/Users/admin/Desktop/cin-checker/e2e/browser.ts) | Detect browser errors, unhandled exceptions and unsuccessful resource responses |
| [checker.e2e.ts](C:/Users/admin/Desktop/cin-checker/e2e/checker.e2e.ts) | User journeys, validation, privacy, accessibility, responsiveness and pagination |
| [clipboard.e2e.ts](C:/Users/admin/Desktop/cin-checker/e2e/clipboard.e2e.ts) | Clipboard editing and large-batch traversal |
| [playwright.config.ts](C:/Users/admin/Desktop/cin-checker/playwright.config.ts) | Browser engine configuration and automatic production-preview lifecycle |

## Dependencies added

Both additions are development-only.

| Dependency | Version | Purpose |
|---|---|---|
| `@playwright/test` | 1.66.1 | Reusable browser automation |
| `@axe-core/playwright` | 4.14.1 | Automated accessibility analysis |

React and React DOM remain the only direct production dependencies.

---

# 6. Final automated test results

## Vitest

| Category | Passed | Failed |
|---|---:|---:|
| Validation engine | 126 | 0 |
| React rendering integration | 3 | 0 |
| **Total** | **129** | **0** |

Actual final output:

```text
Test Files  2 passed (2)
Tests       129 passed (129)
Duration    1.09s
```

## Playwright

| Browser | Passed | Failed |
|---|---:|---:|
| Chromium | 12 | 0 |
| Firefox | 8 | 0 |
| WebKit | 8 | 0 |
| **Total** | **28** | **0** |

Actual final output:

```text
Running 28 tests using 2 workers

28 passed (1.7m)
```

## Quality pipeline

| Command | Status |
|---|---|
| `npm ci` | PASS |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm test` | PASS |
| `npm run build` | PASS |
| `npm run check` | PASS |
| `npm run test:e2e` | PASS — equivalent final browser execution through `check:all` |
| `npm run check:all` | PASS |
| `npm run bench` | PASS |

The clean installation added 61 packages, audited 62 packages and reported zero known vulnerabilities.

---

# 7. Cross-browser compatibility

| Behaviour | Chromium 161 | Firefox 162 | WebKit 27.2 |
|---|---|---|---|
| Initial application load | PASS | PASS | PASS |
| Empty-input feedback | PASS | PASS | PASS |
| Official assignment examples | PASS | PASS | PASS |
| Independent mixed batch | PASS | PASS | PASS |
| Individual diagnostic messages | PASS | PASS | PASS |
| Keyboard navigation | PASS | PASS | PASS |
| Validation shortcuts | PASS | PASS | PASS |
| Clear and focus restoration | PASS | PASS | PASS |
| Editing and repeated checks | PASS | PASS | PASS |
| Pagination boundaries | PASS | PASS | PASS |
| Long input expansion | PASS | PASS | PASS |
| Responsive layouts | PASS | PASS | PASS |
| Automated accessibility | PASS | PASS | PASS |
| Privacy and safe rendering | PASS | PASS | PASS |
| Clipboard permission automation | PASS | NOT RUN | NOT RUN |
| Complete 400-page traversal | PASS | NOT RUN | NOT RUN |

Clipboard-specific automation was limited to Chromium because it supports the isolated browser clipboard permissions used by the suite.

No unexpected console errors or unsuccessful resource responses were reported during the final browser tests.

---

# 8. Responsive and visual verification

## Required viewport matrix

All ten requested viewport sizes passed across Chromium, Firefox and WebKit.

| Viewport | Result |
|---|---|
| 320 × 568 | PASS |
| 375 × 667 | PASS |
| 390 × 844 | PASS |
| 414 × 896 | PASS |
| 768 × 1024 | PASS |
| 1024 × 768 | PASS |
| 1280 × 720 | PASS |
| 1366 × 768 | PASS |
| 1440 × 900 | PASS |
| 1920 × 1080 | PASS |

Additional checks covered:

- 844 × 390 landscape.
- 365px and 366px.
- 760px and 761px.
- 1100px and 1101px.

That represents **51 browser and viewport combinations**.

### Browser zoom

Actual Chromium tab zoom was tested using an isolated browser profile.

| Zoom | Effective viewport width | Document width | Result |
|---|---:|---:|---|
| 125% | 1093px | 1093px | PASS |
| 150% | 911px | 911px | PASS |
| 200% | 683px | 683px | PASS |

No horizontal page overflow was detected at those zoom levels.

### Textarea resizing

A browser mouse-drag test confirmed that vertical resizing worked correctly.

| Measurement | Before | After |
|---|---:|---:|
| Height | 201.7px | 272px |
| Width | 794px | 794px |

The current visual design, colour palette, typography and layout were preserved. No CSS redesign was necessary.

---

# 9. Production screenshots

All requested screenshot states were captured and visually inspected.

## Desktop

![Production desktop application](C:/Users/admin/Desktop/cin-checker/reports/task4/desktop-initial.png)

## Mobile

![Production mobile application](C:/Users/admin/Desktop/cin-checker/reports/task4/mobile-initial.png)

## Complete screenshot collection

| Screenshot | Local file |
|---|---|
| Desktop initial | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/desktop-initial.png) |
| Desktop mixed results | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/desktop-mixed.png) |
| Mobile initial | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/mobile-initial.png) |
| Mobile mixed results | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/mobile-mixed.png) |
| Empty-input feedback | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/empty.png) |
| Invalid identifier | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/invalid.png) |
| Multiple validation errors | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/multiple.png) |
| Review warning | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/review.png) |
| Long malformed identifier | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/long.png) |
| Pagination | [View](C:/Users/admin/Desktop/cin-checker/reports/task4/pagination.png) |

These screenshots remain available locally and are excluded from Git.

---

# 10. Accessibility findings

Automated accessibility analysis used axe-core with applicable WCAG 2.0, 2.1 and 2.2 A and AA rule tags.

The suite checked initial, empty-error and mixed-result states at desktop and mobile widths in all three browser engines.

**18 automated accessibility scans passed with zero reported violations.**

| Accessibility requirement | Status |
|---|---|
| Semantic headings | PASS |
| Accessible textarea label | PASS |
| Keyboard navigation | PASS |
| Visible keyboard focus | PASS |
| Error descriptions | PASS |
| Status text independent of colour | PASS |
| Automated contrast checks | PASS |
| Accessible table headers | PASS |
| Result summary announcement structure | PASS |
| Keyboard-accessible pagination | PASS |
| Expandable long input | PASS |
| Reduced-motion environment | PASS |
| Browser zoom through 200% | PASS |
| Physical screen-reader testing | NOT RUN |
| Physical mobile-device accessibility | NOT RUN |

Automated analysis does not establish complete WCAG compliance. Manual testing with NVDA, VoiceOver or another screen reader remains an outstanding verification area.

---

# 11. Production performance

## Environment

| Property | Value |
|---|---|
| Operating system | Windows x64 |
| Processor | Intel Core i7-8665U |
| Node.js | 24.13.1 |
| Installed Chrome | 159.0.8154.113 |
| Production builder | Vite 8.4.6 |
| Engine measurement | Median of 15 samples |
| Browser measurement | Median of 5 repetitions |

## 11.1. Validation engine benchmarks

| Input | Baseline | Final |
|---|---:|---:|
| 1 identifier | 0.0043 ms | 0.0109 ms |
| 10 identifiers | 0.0212 ms | 0.0590 ms |
| 100 identifiers | 0.2492 ms | 0.2826 ms |
| 1,000 identifiers | 2.2952 ms | 2.6351 ms |
| 10,000 identifiers | 22.9159 ms | **26.3289 ms** |
| 100,000-character malformed line | 0.1985 ms | 0.2660 ms |

The final run was somewhat slower than the baseline. The measured difference does not establish a systematic regression because these are separate runs under different machine loads.

Processing remains approximately linear, with 10,000 mixed identifiers validated in about 26 milliseconds in the final Node benchmark.

## 11.2. Actual production browser measurements

| Input | Paste | First check | Repeated check | Next page | Initial rows |
|---|---:|---:|---:|---:|---:|
| 1 | 19.78 ms | 19.20 ms | 27.00 ms | — | 1 |
| 10 | 17.62 ms | 27.80 ms | 25.20 ms | — | 10 |
| 100 | 16.24 ms | 25.30 ms | 24.90 ms | 29.20 ms | 25 |
| 1,000 | 36.84 ms | 25.40 ms | 18.80 ms | 28.90 ms | 25 |
| 10,000 | **232.75 ms** | **82.60 ms** | **51.40 ms** | **38.10 ms** | 25 |
| 100,000-character line | 74.21 ms | 51.00 ms | 50.40 ms | — | 1 |

Browser check measurements include the interval from clicking the action through two browser animation frames. They are practical responsiveness estimates rather than precise hardware display-paint timings.

One significant environment difference was observed. Playwright's Chromium headless shell took approximately 3.66 seconds to insert the 10,000-line batch in an earlier measurement. Installed Chrome completed comparable native insertion much faster.

The validation engine was not responsible for that insertion delay.

Given the installed Chrome results and the original handler's undo defect, native paste remains the preferred approach.

## 11.3. Repeated validation and resource usage

A separate production Chrome test repeated validation 30 times and inspected browser resource counters after garbage collection.

| Repetition | Rendered rows | DOM nodes | Event listeners | JS heap |
|---:|---:|---:|---:|---:|
| 10 | 25 | 1,010 | 175 | 3.81 MB |
| 20 | 25 | 1,010 | 175 | 3.85 MB |
| 30 | 25 | 1,010 | 175 | 3.87 MB |

The DOM node count and event listener count remained constant.

No result accumulation or obvious unbounded resource growth was observed. This is a limited repeated-use check, not a formal memory-leak certification.

## 11.4. Production bundle

| Asset | Raw | Gzipped |
|---|---:|---:|
| HTML | 0.47 kB | 0.30 kB |
| CSS | 6.21 kB | 2.20 kB |
| JavaScript | 230.46 kB | 73.28 kB |
| **Total** | **237.14 kB** | **75.78 kB** |

The new browser automation and accessibility dependencies are excluded from the production application bundle.

No worker, caching system or virtualization dependency was introduced.

---

# 12. Pagination and large-batch verification

| Entries | Expected pages | Result |
|---:|---:|---|
| 0 | 0 | PASS |
| 1 | 1 | PASS |
| 24 | 1 | PASS |
| 25 | 1 | PASS |
| 26 | 2 | PASS |
| 49 | 2 | PASS |
| 50 | 2 | PASS |
| 51 | 3 | PASS |
| 10,000 | 400 | PASS |

The 10,000-line acceptance test traversed all **400 pages** in Chromium.

Each displayed page was compared with the independently generated expected identifier sequence.

Verified totals:

| Metric | Result |
|---|---:|
| Processed entries | 10,000 |
| Valid | 5,000 |
| Invalid | 2,500 |
| Needs review | 2,500 |
| Maximum rendered results | 25 |
| Final physical line | 10,000 |

No missing, reordered or duplicated pagination results were detected.

---

# 13. Privacy and repository hygiene

## Application privacy

| Check | Result |
|---|---|
| No external validation requests | PASS |
| No identifier transmission during validation | PASS |
| No localStorage persistence | PASS |
| No sessionStorage persistence | PASS |
| No identifier URL parameters | PASS |
| No unexpected cookies | PASS |
| No sensitive identifier console logging | PASS |
| HTML-like input rendered as text | PASS |
| Reload clears application input | PASS |
| No external application resources detected | PASS |

The implementation continues to perform identifier processing locally.

## Repository inspection

Reviewed tracked project files, existing Git history, staged changes and ignore rules.

No matching sensitive credential patterns or unintended private files were detected.

Confirmed exclusions include:

- Assignment PDFs.
- Environment and credential files.
- `node_modules`.
- Production build output.
- Temporary diagnostic scripts.
- Playwright-generated reports.
- Browser screenshots.

The genuine AI conversation export directory remains preserved. No conversations were generated, reconstructed or modified.

---

# 14. Files created and modified

## New tracked files

| File | Purpose |
|---|---|
| `playwright.config.ts` | Reusable browser configuration |
| `e2e/browser.ts` | Shared browser failure monitoring |
| `e2e/checker.e2e.ts` | Cross-browser application tests |
| `e2e/clipboard.e2e.ts` | Clipboard and large-batch regression tests |

## Modified tracked files

| File | Change |
|---|---|
| `src/App.tsx` | Native paste, redo safeguard and pagination reset |
| `src/Results.tsx` | Parent-controlled pagination |
| `src/Results.test.tsx` | Updated component integration |
| `src/core/validate.ts` | More conservative LLPIN detection |
| `src/core/validate.test.ts` | Additional domain and robustness coverage |
| `package.json` | New verification commands and development dependencies |
| `package-lock.json` | Reproducible testing dependencies |
| `tsconfig.json` | Browser test type checking |
| `.gitignore` | Generated testing artifact exclusions |
| `README.md` | Reproduction and browser setup instructions |

Total committed changes:

```text
14 files changed
465 insertions
26 deletions
```

The existing CSS, visual design, company classifications and jurisdiction mappings were preserved.

---

# 15. Reproduce the verification

From PowerShell:

```powershell
cd C:\Users\admin\Desktop\cin-checker
```

### Clean installation

```powershell
npm ci
```

### Install browser engines

Required on a new development machine or following relevant Playwright upgrades.

```powershell
npx playwright install chromium firefox webkit
```

### Run the complete verification pipeline

```powershell
npm run check:all
```

### Run benchmarks

```powershell
npm run bench
```

### Available commands

| Command | Purpose |
|---|---|
| `npm run dev` | Local development application |
| `npm test` | Unit and integration tests |
| `npm run test:watch` | Continuous Vitest execution |
| `npm run typecheck` | Strict TypeScript checks |
| `npm run lint` | Application and test linting |
| `npm run build` | Production build |
| `npm run check` | Essential application checks |
| `npm run test:e2e` | Production build and browser automation |
| `npm run check:all` | Complete verification pipeline |
| `npm run bench` | Validation engine performance |

The Playwright configuration automatically starts and stops its production preview server.

---

# 16. FileSure mandatory requirements checklist

## Application requirements

| Assignment requirement | Status |
|---|---|
| Web-based CIN checker | PASS |
| Domestic LLPIN support | PASS |
| Multiple identifiers, one per line | PASS |
| Individual validity results | PASS |
| Specific error explanations | PASS |
| Company or LLP interpretation | PASS |
| Listed or unlisted where encoded | PASS |
| State or jurisdiction where encoded | PASS |
| Incorporation year where encoded | PASS |
| Company classification where encoded | PASS |
| Independent format research | PASS |
| Usable desktop and mobile interface | PASS — browser verification |
| Empty, wrong and extremely long input | PASS |
| Public GitHub repository | PASS |
| Publicly accessible hosted application | NOT RUN — deployment excluded |

## Submission requirements

| Deliverable | Status |
|---|---|
| Public repository containing project code | PASS |
| Public live application URL | NOT RUN |
| Genuine Markdown AI conversation exports | NOT RUN |
| AI conversation share links | NOT RUN |
| Demonstration video | NOT RUN |
| Final assignment submission | NOT RUN |

The application is ready to enter deployment preparation. The complete assignment is not yet ready for final submission.

---

# 17. Git and GitHub synchronization

The reviewed changes were committed and pushed successfully.

| Property | Verified result |
|---|---|
| Repository | [mohsin-ghub/cin-checker](https://github.com/mohsin-ghub/cin-checker) |
| Visibility | Public |
| Branch | `main` |
| Previous commit | `d509a13` |
| New commit | [1559896](https://github.com/mohsin-ghub/cin-checker/commit/15598962d371072fd21b015e80e85fc3f5026f9d) |
| Local and remote synchronization | PASS |
| Ahead | 0 |
| Behind | 0 |
| Working tree | Clean |
| Additional branches created | None |
| Force push | No |
| History rewritten | No |

### Final commit hash

```text
15598962d371072fd21b015e80e85fc3f5026f9d
```

The following four independent references returned the same commit hash:

- Local `main`.
- Fetched `origin/main`.
- GitHub remote branch reference.
- Public GitHub API response.

The GitHub tree hash also matched the reviewed staged tree.

Final Git status:

```text
## main...origin/main
```

---

# 18. Important technical findings for your interview

The strongest engineering lessons from Task 4 are:

### Native clipboard behaviour matters

An automation timeout initially motivated an optimization that unintentionally broke Undo.

Independent testing demonstrated the difference between browser automation performance, native editing behaviour and validation performance. The final implementation restores native paste and addresses the independently reproduced redo issue.

### Validation and rendering are separate performance problems

The engine can validate 10,000 identifiers quickly. Rendering 10,000 interactive rows simultaneously would impose a separate browser workload.

Pagination keeps the visible result set bounded while retaining accurate summaries and access to every identifier.

### Reference uncertainty deserves its own result category

An unfamiliar company classification can have a correct structural format.

The review category communicates that uncertainty honestly, while definite validation errors continue to take precedence.

### Passing unit tests does not establish correct user interaction

The pagination bug survived the original 99 tests because those tests did not exercise an actual browser journey across multiple pages.

The new reusable browser suite now protects that behaviour.

These are genuine findings from the development process that you can explain in your own words during the interview.

---

# 19. Remaining limitations

| Area | Status | Reason |
|---|---|---|
| Physical Android and iPhone testing | NOT RUN | Browser emulation was used |
| Physical operating-system clipboard | PARTIAL | Isolated Chromium clipboard tested |
| Firefox and WebKit native clipboard editing | NOT RUN | Clipboard-specific automation used Chromium |
| Full screen-reader certification | NOT RUN | Automated analysis and keyboard checks completed |
| Exhaustive historical MCA reference coverage | PARTIAL | Authoritative reference lists remain incomplete |
| Official registration verification | Outside scope | Local format validation only |
| Production hosting | NOT RUN | Explicitly excluded from Task 4 |

No confirmed, actionable application defect remains unresolved from the completed verification suite.

---

# Final verdict

## READY WITH DOCUMENTED LIMITATIONS

The project has:

- **129 passing unit and integration tests.**
- **28 passing browser automation tests.**
- **Three verified browser engines.**
- **51 responsive browser and viewport combinations.**
- **18 passing automated accessibility scans.**
- **Complete 10,000-entry pagination verification.**
- **A clean, synchronized public GitHub repository.**

The existing design and feature scope have been preserved.

**Task 4 is complete.** I have stopped before deployment, submission and Task 5, as requested.

## User | 2026-12-28T13:11:45.437Z

I have reviewed your Task 4 completion report.

The 129 unit and integration tests, 28 Playwright browser
tests, cross-browser verification, accessibility scans,
performance measurements and four corrected defects are
acceptable.

The existing application functionality and UI design are
approved.

Let's proceed with Task 5 — professional documentation,
GitHub Actions continuous integration and final deployment
readiness verification.

IMPORTANT:

I will personally deploy the application using Vercel
because I want to understand and learn the deployment
process.

Do not deploy the application yourself.

Do not configure Vercel, access my hosting account,
install the Vercel CLI or create deployment projects.

Complete the remaining engineering work before deployment.

Continue working directly on the existing main branch.

Repository:
https://github.com/mohsin-ghub/cin-checker

Do not create additional branches or worktrees.

There is no artificial three-hour development restriction.

Prioritize correctness, simplicity, maintainability and
professional presentation.

==================================================
1. BASELINE VERIFICATION
==================================================

Before modifying anything:

- Inspect the existing repository.
- Confirm the current branch is main.
- Check local and remote synchronization.
- Inspect the current Git status.
- Review README.md and REFERENCES.md.
- Review package.json and the dependency lockfile.
- Review the existing testing configuration.
- Review the original FileSure assignment PDFs.
- Confirm the previous Task 4 implementation is intact.

The previous verified commit was:

15598962d371072fd21b015e80e85fc3f5026f9d

Preserve any newer legitimate changes.

Run the relevant existing verification commands.

Do not assume previous results automatically establish
the current state.

==================================================
2. PROFESSIONAL README DOCUMENTATION
==================================================

Review and improve the existing README.md.

Write it as a professional software engineering repository
that will be reviewed by technical interviewers.

Keep the documentation clear, concise, accurate and easy
to navigate.

Avoid unnecessary marketing language, excessive emojis,
generic AI-generated descriptions and inflated claims.

Include the following sections where appropriate:

A. Project title

CIN & LLPIN Checker

B. Project overview

Explain:

- The problem being solved.
- The intended users.
- What CIN and LLPIN identifiers represent.
- How the application helps users.
- The distinction between format validation and official
  registration verification.

C. Features

Document the features actually implemented:

- CIN validation.
- Domestic LLPIN validation.
- Bulk processing.
- Automatic identifier detection.
- Information extraction.
- Detailed validation errors.
- Reference-data warnings.
- Preservation of original line numbers.
- Duplicate preservation.
- Responsive desktop and mobile layouts.
- Pagination.
- Local processing.
- Accessibility considerations.

Do not claim functionality that does not exist.

D. Technology stack

Document the actual technologies and dependencies used.

Explain briefly why a frontend-only architecture is
appropriate for this assignment.

Explain why the application does not require a backend
or database for its current scope.

E. Architecture

Create a simple GitHub-compatible Mermaid diagram showing:

User input
Input normalization
Identifier detection
CIN and LLPIN validation
Reference-data lookups
Structured results
Summary and responsive presentation

Explain the separation between domain logic and React.

Keep the architecture description understandable for
a developer unfamiliar with this repository.

F. Project structure

Document the important source directories and their
responsibilities.

Avoid listing generated files and unnecessary internal
details.

G. Getting started

Include verified prerequisites and executable commands:

- Clone the repository.
- Enter the project directory.
- Install dependencies.
- Start the development server.
- Generate a production build.
- Preview the production build.
- Install required browser engines.
- Execute automated tests.

Verify that every documented command actually works.

Do not include personal Windows paths.

H. Usage examples

Use the official assignment examples and representative
invalid examples.

Include a small input and expected result table showing:

- Valid CIN.
- Valid LLPIN.
- Invalid identifier.
- Identifier requiring reference review.

Ensure the examples agree with the actual implementation.

I. Validation rules

Explain:

- CIN component positions.
- LLPIN structure.
- Safe input normalization.
- Incorporation-year policy.
- Historical jurisdiction handling.
- Unrecognized reference codes.
- Multiple-error handling.
- Leading-zero preservation.
- The limitations of LLPIN information extraction.

Explain the three existing statuses:

- Valid format.
- Invalid format.
- Format valid — needs review.

J. Automated testing

Document:

- Vitest.
- Playwright.
- Automated accessibility analysis.
- Cross-browser verification.
- Regression testing.
- Benchmarking.

Include the actual reproducible commands.

If numerical results are included, clearly identify them
as a verified snapshot with the relevant commit or date.

Do not create misleading permanently fixed test-count
badges.

K. Performance

Briefly explain:

- Approximately linear validation processing.
- Direct reference-data lookups.
- Pagination with 25 results per page.
- Separation of validation and rendering.
- Handling of large batches.

Use actual verified measurements if included.

Clearly explain the measurement environment and avoid
presenting machine-specific timings as guarantees.

L. Privacy and limitations

Document:

- Local processing.
- No application-level transmission of identifiers.
- No persistent identifier history.
- No live MCA registration verification.
- Incomplete historical reference coverage.
- Qualified or uncertain reference mappings.
- Relevant limitations of automated testing.

M. References

Link to REFERENCES.md using a repository-relative link.

N. AI collaboration

Explain briefly that AI-assisted development was used
and that genuine conversation exports will be included
in the ai-chats directory for assignment evaluation.

Do not claim that conversation exports have been added
until they actually exist.

Do not generate or reconstruct AI conversation history.

Do not add a license without my approval.

Do not add a fake deployment URL.

We will add the actual live URL after I deploy the website.

==================================================
3. README SCREENSHOTS
==================================================

Use a small number of genuine application screenshots
to improve the README if they add meaningful value.

Prefer:

- Desktop mixed validation results.
- Mobile mixed validation results.

Use the actual production application appearance.

Capture fresh screenshots if existing screenshots are
unsuitable.

Use synthetic example identifiers only.

Ensure screenshots contain no personal information,
browser account details, private paths or credentials.

Keep selected documentation screenshots in an appropriate
tracked directory such as:

docs/images/

Use descriptive filenames and relative Markdown links.

Optimize screenshot file sizes without making the text
unreadable.

Avoid committing the entire Playwright report or temporary
screenshot collection.

Verify that README image links resolve correctly.

==================================================
4. REFERENCES AND DOMAIN DOCUMENTATION
==================================================

Review REFERENCES.md against the actual implemented rules.

Verify that it documents:

- CIN structure.
- LLPIN structure.
- Listing indicators.
- State and jurisdiction mappings.
- Historical codes.
- Company classification mappings.
- Provisional reference codes.
- FLC interpretation uncertainty.
- Application-specific validation policies.
- Scope limitations.

Check important source links and relevant document sections
where accessible.

Prefer authoritative government and regulatory sources.

Clearly distinguish official rules, supporting evidence
and application-specific decisions.

Do not invent sources or unsupported domain rules.

Do not change existing validation behaviour unless a
genuine evidence-backed correctness defect is discovered.

==================================================
5. GITHUB ACTIONS — CONTINUOUS INTEGRATION
==================================================

Implement a lightweight GitHub Actions CI workflow.

Create an appropriate workflow file under:

.github/workflows/

The purpose is to automatically verify the application
whenever changes are pushed to main.

Also provide a manual workflow trigger if practical.

Use a supported Node.js version compatible with the
existing project.

Use appropriate maintained GitHub Actions versions.

Prefer minimal read-only repository permissions.

Configure:

- Repository checkout.
- Node.js setup.
- npm dependency caching where appropriate.
- Clean dependency installation using npm ci.
- TypeScript checking.
- Linting.
- Unit and integration tests.
- Production build.
- Playwright browser installation.
- Reusable Playwright browser tests.

Reuse the existing npm scripts.

Avoid executing the same expensive test suite multiple
times unnecessarily.

Keep the workflow understandable and maintainable.

Do not introduce deployment jobs.

Do not add Vercel credentials.

Do not require unnecessary secrets.

Avoid uploading sensitive content or user-provided
identifier data as workflow artifacts.

Ensure failure of a genuine verification step causes
the workflow to fail.

Add a real GitHub Actions status badge to README.md
once its workflow path is established.

Do not add decorative or misleading badges.

==================================================
6. VERCEL DEPLOYMENT READINESS
==================================================

I will perform the actual Vercel deployment manually.

Your responsibility is to verify that the current
repository is ready for a standard GitHub-to-Vercel
deployment.

Inspect:

- package.json
- package-lock.json
- Vite configuration
- TypeScript configuration
- Production build scripts
- Output directory
- Asset paths
- Public directory
- Environment variable requirements
- Routing configuration
- Node.js compatibility
- Filename capitalization and Linux compatibility
- Browser runtime dependencies

Run a clean production build.

Inspect the generated build output.

Verify the application runs correctly through a production
preview server.

Confirm that no backend server is required.

Check whether the production application requires any:

- Environment variables.
- API keys.
- External services.
- Custom build configuration.
- Redirects or rewrites.
- Custom Vercel configuration.

Do not introduce a vercel.json file unless there is a
demonstrated requirement.

Do not introduce unnecessary hosting-specific dependencies.

Provide the exact verified values I should enter into
the Vercel dashboard:

- Repository.
- Production branch.
- Framework preset.
- Root directory.
- Install command.
- Build command.
- Output directory.
- Compatible Node.js version.
- Environment variables.
- Any additional required settings.

Do not deploy the application.

==================================================
7. REPOSITORY CLEANUP
==================================================

Review the repository as a technical evaluator would.

Ensure that the committed project does not contain:

- node_modules.
- dist build output.
- Temporary logs.
- Generated Playwright reports.
- Unnecessary screenshots.
- Private assignment PDFs.
- Environment files.
- Credentials or tokens.
- Personal filesystem paths.
- Unrelated development files.
- Unnecessary starter-template content.

Preserve legitimate user files.

Do not delete existing user-created files without a
clear reason and authorization.

Ensure .gitignore is appropriate.

Ensure README links and relative paths work on GitHub.

Check that all required source files, configuration files,
tests, lockfiles and references are tracked.

Preserve the ai-chats directory.

Do not generate, modify or reconstruct AI transcripts.

==================================================
8. FINAL AUTOMATED VERIFICATION
==================================================

Perform a clean verification using the existing scripts.

Run:

npm ci

Install required Playwright browser engines if necessary.

npm run check:all
npm run bench

Confirm that the existing 129 unit and integration tests
and 28 Playwright browser tests remain passing, or explain
any legitimate test-count changes.

Verify the production build.

Inspect the application on desktop and mobile viewports
to confirm documentation-related work did not introduce
regressions.

Do not unnecessarily repeat expensive equivalent checks.

==================================================
9. AUTOMATIC DEBUGGING LOOP
==================================================

If any implementation, documentation, dependency,
configuration, testing or CI defect is discovered:

1. Reproduce it.
2. Investigate the underlying cause.
3. Implement the smallest correct fix.
4. Add a regression test where appropriate.
5. Rerun the relevant checks.
6. Verify the complete affected workflow.

Continue until all actionable defects are resolved.

Do not stop after identifying a routine error.

Do not weaken tests, suppress genuine warnings or
disable verification to obtain passing results.

If an external permission or service limitation prevents
completion, state the exact limitation and continue all
other independent work.

==================================================
10. GIT AND GITHUB VERIFICATION
==================================================

I authorize committing and pushing the verified Task 5
changes to the existing public GitHub repository.

Work directly on main.

Do not create additional branches.

Review the complete diff before committing.

Use meaningful commit messages.

Do not force push.

Do not rewrite history.

Preserve unrelated user work.

After pushing:

- Verify the remote commit.
- Verify local main and origin/main synchronization.
- Confirm the working tree is clean.
- Verify the README renders correctly on GitHub.
- Verify documentation images and links.
- Verify that the GitHub Actions workflow starts.

Monitor the actual remote GitHub Actions execution until
it finishes.

If GitHub Actions fails due to an implementation or
configuration problem, inspect the failure logs, correct
the root cause, rerun local verification, commit and push
the correction, and verify the new workflow run.

Continue until the remote workflow passes or a genuine
external blocker prevents further progress.

A locally passing test suite is insufficient evidence
that GitHub Actions itself passed.

Provide the actual GitHub Actions run URL.

==================================================
11. FINAL REPORT
==================================================

Provide a concise, evidence-based report containing:

1. Overall Task 5 verdict.
2. README improvements.
3. REFERENCES.md verification.
4. Documentation screenshots added.
5. GitHub Actions workflow configuration.
6. Actual remote GitHub Actions status and URL.
7. Automated test results.
8. Clean installation results.
9. Production build results.
10. Genuine defects discovered and corrected.
11. Repository hygiene findings.
12. Final Git commit hash.
13. Local and remote synchronization.
14. Remaining limitations.
15. Exact Vercel configuration values for my manual
    deployment.
16. Remaining FileSure submission deliverables.

Use PASS, FAIL, PARTIAL and NOT RUN accurately.

Conclude with one of:

READY FOR MANUAL VERCEL DEPLOYMENT
READY WITH DOCUMENTED LIMITATIONS
NOT READY FOR DEPLOYMENT

==================================================
12. STOPPING POINT
==================================================

Stop after Task 5 repository preparation and verification.

Do not:

- Deploy the application.
- Access or configure my Vercel account.
- Create additional branches.
- Generate AI conversation exports.
- Generate a video script.
- Submit the assignment.
- Add new product features.
- Redesign the application.

Wait for me to complete the manual Vercel deployment.

## Codex | 2026-12-28T13:11:49.149Z

I’ll read the pasted request and check the current project state before proceeding.

## Codex | 2026-12-28T13:12:54.033Z

I’ll verify the Task 4 baseline, then update the documentation and add CI on `main`. I’ll leave Vercel untouched and monitor the GitHub Actions run after pushing.

## Codex | 2026-12-28T13:14:26.931Z

The local and remote branches match the approved Task 4 commit. Both PDFs are consistent with the current scope, and the baseline build and 129 tests passed. I also confirmed the conflicting FLC definitions in the two government manuals, so the review warning stays.

## Codex | 2026-12-28T13:16:11.834Z

I found a missing jurisdiction while checking the Gazette. It contains CINs with `TZ`, and a SEBI-hosted filing ties that code to Coimbatore, Tamil Nadu. I’ll reproduce the current review result, add a regression test and correct the mapping. Four MCA links returned HTTP 403, so I’ll flag those as unverified in this pass.

## Codex | 2026-12-28T13:17:24.136Z

The corrected build passed all 130 Vitest tests, including the new `TZ` case. I also found that Vite blocks a second preview while Playwright’s preview is active. I’ll capture the screenshots after the suite finishes and keep that sequencing clear in the README.

## Codex | 2026-12-28T13:19:19.612Z

All 28 browser tests passed. I verified the production assets and reviewed both screenshots and the seven-file diff. The only application change is the `TZ` mapping. I’ll push to `main` now and verify the public README and the actual Linux CI run.

## Codex | 2026-12-28T13:20:40.097Z

GitHub shows the repository as public and the pushed commit matches local `main`. I verified the README in a signed-out browser, including the Mermaid diagram, badge and both screenshots. The downloaded images also match the local files byte for byte. The remote workflow is still running.

## Codex | 2026-12-28T13:22:45.856Z

# Task 5 — Completion report

**Overall verdict: PASS**

The project is ready for your manual Vercel deployment. Documentation, continuous integration, repository cleanup and deployment readiness verification are complete.

The changes have been committed and pushed to `main`. **The actual GitHub Actions workflow completed successfully.**

| Deliverable | Status |
|---|---|
| Professional README | PASS |
| Domain documentation | PASS |
| Documentation screenshots | PASS |
| GitHub Actions configuration | PASS |
| Remote GitHub Actions execution | PASS |
| Clean dependency installation | PASS |
| Automated testing | PASS |
| Production build | PASS |
| Deployment readiness | PASS |
| Repository synchronization | PASS |
| External reference re-verification | PARTIAL |
| Vercel deployment | NOT RUN — reserved for you |

## 1. GitHub repository

- **Repository:** [mohsin-ghub/cin-checker](https://github.com/mohsin-ghub/cin-checker)
- **Visibility:** Public
- **Branch:** `main`
- **Final commit:** [`d68b542`](https://github.com/mohsin-ghub/cin-checker/commit/d68b542325162cb217341151239d3f3e7e27d7b0)
- **GitHub Actions:** [Successful workflow run](https://github.com/mohsin-ghub/cin-checker/actions/runs/52303438667)

Full commit hash:

```text
d68b542325162cb217341151239d3f3e7e27d7b0
```

The previous verified commit was preserved in the repository history.

| Git verification | Result |
|---|---|
| Local `main` matches GitHub | PASS |
| Local `main` matches `origin/main` | PASS |
| Commits ahead / behind | 0 / 0 |
| Working tree | Clean |
| Force push | None |
| Additional branches created | None |
| History rewritten | No |

## 2. Professional README

[View the updated README](https://github.com/mohsin-ghub/cin-checker#readme)

The README now includes:

- Project overview and intended users.
- Official assignment examples and expected results.
- Desktop and mobile screenshots.
- Installation and production preview instructions.
- CIN and LLPIN validation rules.
- Explanation of all three validation statuses.
- Mermaid architecture diagram.
- Project structure and engineering decisions.
- Automated testing and benchmarking instructions.
- Privacy and reference-data limitations.
- AI collaboration disclosure.
- Live GitHub Actions status badge.

I verified the rendered README in a signed-out browser on GitHub.

| Rendering verification | Status |
|---|---|
| Headings and tables | PASS |
| Mermaid diagram rendering | PASS |
| Desktop screenshot | PASS |
| Expandable mobile screenshot | PASS |
| Workflow badge loading | PASS |
| All 11 repository-relative README links | PASS — HTTP 200 |

No fake deployment URL, license or fabricated conversation exports were added.

## 3. Documentation screenshots

Two fresh screenshots were captured from the production preview using synthetic identifiers.

| Screenshot | Dimensions | File size |
|---|---:|---:|
| [Desktop mixed results](https://github.com/mohsin-ghub/cin-checker/blob/main/docs/images/mixed-desktop.png) | 1280 × 1112 | 78.6 KB |
| [Mobile mixed results](https://github.com/mohsin-ghub/cin-checker/blob/main/docs/images/mixed-mobile.png) | 390 × 1867 | 80.0 KB |

Both screenshots demonstrate valid, invalid and uncertain identifiers.

I visually inspected both files and verified that their GitHub-hosted copies match the local files byte for byte. They contain no personal information, credentials or browser account details.

## 4. Domain documentation and genuine defect

[View REFERENCES.md](https://github.com/mohsin-ghub/cin-checker/blob/main/REFERENCES.md)

The reference document now explicitly covers:

- All six CIN components.
- Domestic LLPIN structure.
- Both listing indicators.
- 40 recognized jurisdiction mappings.
- Three provisional jurisdiction aliases.
- 13 company classification codes.
- Historical jurisdiction handling.
- Conflicting FLC interpretations.
- Application-specific validation policies.
- Reference coverage limitations.

### Defect discovered — missing `TZ` jurisdiction

While verifying the existing government references, I discovered a genuine missing jurisdiction mapping.

The existing validator returned a review warning for this CIN:

```text
U52110TZ1989PTC002498
```

A [SEBI-hosted prospectus, page 117](https://www.sebi.gov.in/sebi_data/attachdocs/1287469544689.pdf#page=117) identifies its registrar as Coimbatore, Tamil Nadu.

The [2025 Government Gazette, page 107](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107) independently contains additional CINs using `TZ`.

| Behaviour | Before | After |
|---|---|---|
| Jurisdiction code | TZ | TZ |
| Interpretation | Unrecognized | Tamil Nadu (Coimbatore jurisdiction) |
| Status | Needs review | Valid format |

I reproduced the original behaviour, added the mapping, included a regression test and reran the complete verification suite.

**This explains the increase from 129 to 130 Vitest tests.**

No other application behaviour or interface design was changed.

### Reference verification limitations

I successfully checked the ASI manual, FIU manual, Gazette documents, SEBI prospectus, exchange disclosure, merged territory publication and secondary jurisdiction guide.

Four existing MCA document URLs returned HTTP 403 during this verification pass. Their previously documented references remain included, but I cannot claim fresh independent verification of those four documents.

The conflicting FLC definitions remain supported by the [ASI manual](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=24) and [FIU FINGate manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70). The existing review warning remains appropriate.

## 5. GitHub Actions continuous integration

[View CI workflow](https://github.com/mohsin-ghub/cin-checker/blob/main/.github/workflows/ci.yml)

The workflow automatically runs whenever changes are pushed to `main`. It also supports manual execution.

| Configuration | Value |
|---|---|
| Runner | Ubuntu 24.04 |
| Node.js | 24 |
| Checkout | `actions/checkout@v7` |
| Node setup | `actions/setup-node@v7` |
| Dependency installation | `npm ci` |
| Dependency cache | npm |
| Repository permissions | Read-only contents |
| Timeout | 15 minutes |
| Deployment jobs | None |
| Required custom secrets | None |

The workflow reuses `npm run check:all`, keeping local and remote verification consistent and building the application once per run.

### Actual remote execution

**[GitHub Actions run #52303438667 — SUCCESS](https://github.com/mohsin-ghub/cin-checker/actions/runs/52303438667)**

| Remote step | Result |
|---|---|
| Runner initialization | PASS |
| Repository checkout | PASS |
| Node.js setup | PASS |
| Clean dependency installation | PASS |
| Playwright browsers and system dependencies | PASS |
| Type checking, linting, tests and build | PASS |
| Post-run cleanup | PASS |

The verification job completed in **1 minute 49 seconds**.

This also establishes that the project installs, builds and passes its automated checks on Linux.

## 6. Clean installation and automated verification

### Environment

| Component | Version |
|---|---|
| Operating system | Windows x64 |
| Processor | Intel Core i7-8665U |
| Node.js | v24.13.1 |
| npm | 11.8.0 |
| Vite | 8.4.6 |
| Vitest | 4.1.12 |

### Actual command results

| Command | Result |
|---|---|
| Public repository clone | PASS |
| `npm ci` | PASS |
| `npm run dev` | PASS |
| `npx playwright install chromium firefox webkit` | PASS |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm test` | PASS |
| `npm run build` | PASS |
| `npx vite preview` | PASS |
| `npm run check:all` | PASS |
| `npm run bench` | PASS |

The clean installation added 61 packages and audited 62 packages.

**npm reported zero known vulnerabilities.**

### Automated test results

| Test category | Passed | Failed |
|---|---:|---:|
| Core validation tests | 127 | 0 |
| React rendering tests | 3 | 0 |
| Chromium browser tests | 12 | 0 |
| Firefox browser tests | 8 | 0 |
| WebKit browser tests | 8 | 0 |
| **Total** | **158** | **0** |

The browser suite retained its existing coverage of accessibility, responsiveness, clipboard handling, keyboard operation, privacy, pagination and large batches.

No tests were weakened or removed.

### Verification issue encountered

A separate production preview initially failed to start because Playwright already had an active Vite preview for the project.

I allowed the browser suite to finish and then started the standalone preview successfully. The README now advises stopping an existing preview before running browser tests.

This required no application code or configuration change.

## 7. Production build verification

The final production build completed successfully.

| Generated asset | Size | Gzip |
|---|---:|---:|
| HTML | 0.47 KB | 0.30 KB |
| CSS | 6.21 KB | 2.20 KB |
| JavaScript | 230.50 KB | 73.29 KB |
| SVG favicon | 248 bytes | — |

The production preview returned HTTP 200 for the HTML, CSS, JavaScript and favicon.

| Deployment dependency | Required? |
|---|---|
| Backend server | No |
| Database | No |
| Environment variables | No |
| API keys | No |
| External validation service | No |
| Custom routing | No |
| Redirects or rewrites | No |
| `vercel.json` | No |
| Vercel-specific dependencies | No |

The application is a standard static Vite build suitable for deployment at the website root.

## 8. Performance measurements

The following measurements are from the final local verification run after the jurisdiction correction.

Each value represents the median of 15 benchmark samples.

| Input | Validation time |
|---|---:|
| 1 identifier | 0.0040 ms |
| 10 identifiers | 0.0237 ms |
| 100 identifiers | 0.1909 ms |
| 1,000 identifiers | 2.2370 ms |
| 10,000 identifiers | 30.7378 ms |
| 100,000-character malformed line | 0.4269 ms |

These measurements support the existing architectural approach of approximately linear validation, direct reference lookups and paginated rendering.

They measure the validation engine in Node.js. Browser rendering, clipboard interaction and device-specific performance are excluded.

No additional optimization mechanisms were introduced.

## 9. Repository hygiene and changes

Seven files were committed.

| File | Change |
|---|---|
| [README.md](https://github.com/mohsin-ghub/cin-checker/blob/main/README.md) | Professional documentation |
| [REFERENCES.md](https://github.com/mohsin-ghub/cin-checker/blob/main/REFERENCES.md) | Expanded domain documentation |
| [.github/workflows/ci.yml](https://github.com/mohsin-ghub/cin-checker/blob/main/.github/workflows/ci.yml) | Continuous integration |
| `docs/images/mixed-desktop.png` | Desktop screenshot |
| `docs/images/mixed-mobile.png` | Mobile screenshot |
| `src/core/reference.ts` | Coimbatore jurisdiction correction |
| `src/core/validate.test.ts` | Regression test |

**Diff summary:** 179 insertions and 33 deletions.

Repository inspection confirmed that the committed project excludes:

- `node_modules` and `dist`.
- Temporary testing reports and development scripts.
- Private assignment PDFs.
- Environment files.
- Personal filesystem paths and detected credential patterns.
- Unnecessary screenshots.

The existing `.gitignore`, dependency lockfile and `ai-chats/.gitkeep` were preserved.

No dependencies were added.

## 10. Exact Vercel deployment configuration

When you import the GitHub repository into Vercel, use these settings.

| Vercel setting | Value |
|---|---|
| Git repository | `mohsin-ghub/cin-checker` |
| Project name | `cin-checker` |
| Production branch | `main` |
| Framework preset | **Vite** |
| Root directory | `./` — repository root |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js version | **24.x** |
| Environment variables | Leave empty |
| Additional configuration | None |

I recommend explicitly selecting Node.js 24.x to match the verified local and GitHub Actions environments. Vercel currently supports this version.

Official documentation:

- [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)
- [Supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)

**I have not accessed your Vercel account, installed its CLI, configured a hosting project or deployed the application.**

Actual hosted-site verification remains **NOT RUN** until you deploy.

## 11. Remaining FileSure submission deliverables

I reread both original assignment PDFs.

| Submission requirement | Current status |
|---|---|
| Working application | Complete locally |
| Public GitHub repository | Complete |
| All application code pushed | Complete |
| Public live application URL | Pending your deployment |
| Genuine Markdown AI conversation exports | Pending |
| AI conversation share links | Pending |
| Personal demonstration video | Pending |
| Final submission | Pending |

Remember the assignment-specific requirements:

- Export genuine, unedited AI conversations into `ai-chats/`.
- Verify that your own prompts appear completely in the exported files.
- Provide the required share links, up to ten.
- Record your demonstration with screen, face and voice.
- Aim for approximately five minutes, with a maximum of ten.
- Explain the project in your own words without reading a script.
- Verify every submission link without signing in.

The PDFs state that submission is permitted only once, with a deadline of **Wednesday, 30 December at 11:59 PM India time**.

## 12. Independent verification commands

You can reproduce the complete local verification with:

```bash
npm ci
npx playwright install chromium firefox webkit
npm run check:all
npm run bench
```

To inspect the production application:

```bash
npm run build
npx vite preview
```

To confirm repository synchronization:

```bash
git status
git rev-parse HEAD
git rev-parse origin/main
```

## Final assessment

The repository is clean, publicly accessible, documented and automatically verified on Windows and Linux.

The approved interface remains unchanged. The only functional correction was an evidence-backed jurisdiction mapping.

Remaining limitations concern incomplete historical reference coverage, inaccessible MCA source documents during this verification pass, physical-device testing and verification of the future hosted application. None prevents the standard static deployment.

**Task 5 is complete. I will stop here and wait for you to complete the manual deployment.**

# READY FOR MANUAL VERCEL DEPLOYMENT

## User | 2026-12-28T13:42:32.262Z

I have personally completed the Vercel deployment of our\
FileSure CIN & LLPIN Checker application.\
\
Public production URL:\
\
[https://cin-checker-ruby.vercel.app/](https://cin-checker-ruby.vercel.app/)\
\
GitHub repository:\
\
https\://github.com/mohsin-ghub/cin-checker\
\
Let's proceed with Task 5E — comprehensive live production\
testing, cross-browser verification and final technical audit.\
\
Act as a senior software engineer and production QA engineer\
responsible for verifying a customer-facing web application.\
\
I want you to test the actual publicly deployed website as\
an end user would experience it.\
\
Do not rely exclusively on localhost, previous test reports,\
source code inspection or successful build results.\
\
The primary target of this task is the actual Vercel\
production URL.\
\
\==================================================\
1\. PROJECT INSTRUCTIONS\
\==================================================\
\
\- Preserve the existing UI design.\
\- Preserve the current colour palette and functionality.\
\- Keep the implementation simple and optimized.\
\- Do not introduce unnecessary features.\
\- Continue working directly on main.\
\- Do not create additional branches or worktrees.\
\- Do not change hosting account settings.\
\- Do not manually deploy through Vercel CLI.\
\- Do not change production environment configuration.\
\- Do not generate or modify AI conversation exports.\
\- Do not prepare a video script.\
\- Do not submit the assignment.\
\
AI conversation exports and final submission preparation\
will be handled separately later.\
\
Review the original FileSure assignment requirements and\
previous verification results before starting.\
\
\==================================================\
2\. VERIFY THE LIVE PRODUCTION URL\
\==================================================\
\
Open the supplied public production URL using a fresh,\
unauthenticated browser session.\
\
Test using isolated browser contexts without existing\
GitHub or Vercel authentication.\
\
Verify:\
\
\- Public accessibility without signing in.\
\- HTTPS availability.\
\- Successful page loading.\
\- Correct production domain.\
\- No unexpected authentication redirects.\
\- Correct HTML loading.\
\- Correct CSS and JavaScript loading.\
\- No missing production assets.\
\- No broken application resources.\
\- No unexpected browser console errors.\
\- No unhandled JavaScript exceptions.\
\- Correct page title.\
\- Correct initial application appearance.\
\- Page refresh behaviour.\
\- Application behaviour after opening a new tab.\
\
Verify the final resolved URL.\
\
Confirm whether the publicly accessible website contains\
the expected application and latest relevant changes.\
\
Capture evidence of the initial live application.\
\
Clearly distinguish production URL testing from local\
production-preview testing.\
\
\==================================================\
3\. PRODUCTION FUNCTIONAL TESTING\
\==================================================\
\
Perform actual browser interactions against the live URL.\
\
Type or paste identifiers into the textarea, activate\
the validation button and inspect the rendered results.\
\
Do not test only by calling internal validation functions.\
\
Independently verify the expected results.\
\
TEST GROUP A — Official examples\
\
L17110MH1973PLC019786\
AAA-1234\
\
Expected:\
\
\- Two valid formats.\
\- First identifier recognized as a listed company.\
\- Maharashtra.\
\- Incorporation year 1973.\
\- Public limited company.\
\- Second identifier recognized as an LLP.\
\- No fabricated LLP state or incorporation year.\
\
TEST GROUP B — Valid structural examples\
\
U72900KA2020PTC123456\
U12345TN2019PTC000001\
L12345MH2000PLC123456\
U12345DL2021OPC123456\
AAA-0001\
ABC-1234\
ZZZ-9999\
\
Verify the expected interpretation against the approved\
reference mappings.\
\
These are format-testing examples and must not be\
represented as verified registered entities.\
\
TEST GROUP C — Invalid CIN inputs\
\
X17110MH1973PLC019786\
L17A10MH1973PLC019786\
L17110M11973PLC019786\
L17110MH19A3PLC019786\
L17110MH0000PLC019786\
L17110MH2099PLC019786\
L17110MH1973P1C019786\
L17110MH1973PLC01978A\
L17110MH1973PLC01978\
L17110MH1973PLC0197867\
\
Verify each specific error message.\
\
TEST GROUP D — Invalid LLPIN inputs\
\
AAA1234\
AA-1234\
AAAA-1234\
AAA-123\
AAA-12345\
AAA_1234\
AAA/1234\
AAA-12A4\
A1A-1234\
123-4567\
AAA - 1234\
AAA–1234\
\
Verify that each error explains the actual problem.\
\
TEST GROUP E — Reference uncertainty\
\
U12345ZZ2020PTC123456\
U12345MH2020XYZ123456\
\
Also test previously documented provisional jurisdiction\
codes and uncertain classifications.\
\
Verify that review warnings are displayed correctly.\
\
Ensure that definite errors take priority over warnings.\
\
TEST GROUP F — Previously approved acceptance batch\
\
L17110MH1973PLC019786\
AAA-1234\
u72900ka2020ptc123456\
AAA1234\
X12A45ZZ0000XYZ12B456\
U12345ZZ2020PTC123456\
123456789012345678901\
\
Expected summary:\
\
Total checked: 7\
Valid: 3\
Invalid: 3\
Needs review: 1\
\
Verify the individual information, errors and warnings\
for every entry.\
\
\==================================================\
4\. REALISTIC USER MISTAKES\
\==================================================\
\
Simulate users copying identifiers from spreadsheets,\
PDFs, emails, websites and mobile applications.\
\
Test:\
\
\- Completely empty input.\
\- Spaces-only input.\
\- Multiple blank lines.\
\- Lowercase identifiers.\
\- Mixed-case identifiers.\
\- Leading and trailing whitespace.\
\- Leading and trailing tabs.\
\- Internal spaces.\
\- Windows and Unix line endings.\
\- Duplicate identifiers.\
\- Repeated identifiers separated by blank lines.\
\- Missing hyphens.\
\- Incorrect dash characters.\
\- Extra punctuation.\
\- Incorrect letter and digit substitutions.\
\- Comma-separated identifiers.\
\- Multiple identifiers on the same line.\
\- Non-breaking spaces.\
\- Invisible internal characters.\
\- Unicode lookalikes.\
\- Emoji.\
\- Email addresses.\
\- Phone numbers.\
\- Random numeric text.\
\- Random plain text.\
\- Extremely long malformed identifiers.\
\
Verify that:\
\
\- The application never unexpectedly crashes.\
\- Safe normalization remains consistent.\
\- Incorrect characters are not silently substituted.\
\- Valid entries continue processing independently.\
\- Original line numbers remain correct.\
\- Duplicates are preserved.\
\- Results remain in original order.\
\- Summary counts are accurate.\
\- Diagnostic messages are understandable.\
\
\==================================================\
5\. AUTOMATED DATA-DRIVEN TESTING\
\==================================================\
\
Generate deterministic synthetic test inputs for broader\
coverage without using real customer information.\
\
Include:\
\
\- Valid CIN format combinations.\
\- Valid LLPIN format combinations.\
\- Incorrect character positions.\
\- Missing characters.\
\- Extra characters.\
\- Invalid incorporation years.\
\- Recognized state mappings.\
\- Recognized company classifications.\
\- Unsupported reference codes.\
\- Mixed valid and invalid batches.\
\
Test representative combinations against independently\
defined expectations.\
\
Use reproducible data generation where randomness is used.\
\
Do not derive all expected answers from the same\
production validation function being tested.\
\
Use the existing local test suite for exhaustive domain\
testing and representative browser batches against\
the live website.\
\
Avoid unnecessary repeated HTTP requests or excessive\
production traffic.\
\
Report the actual number of generated cases tested.\
\
\==================================================\
6\. COMPLETE INTERACTION TESTING\
\==================================================\
\
Verify all existing controls and user interactions:\
\
\- Check identifiers button.\
\- Clear button.\
\- Try sample action.\
\- Textarea focus.\
\- Keyboard navigation.\
\- Enter for new lines.\
\- Ctrl+Enter where supported.\
\- Cmd+Enter where supported.\
\- Copy and paste.\
\- Select all and replace.\
\- Undo and redo.\
\- Editing previously validated input.\
\- Repeated validation.\
\- Clearing previous results.\
\- Reloading the website.\
\- Expanding long identifiers.\
\- Collapsing long identifiers.\
\- Pagination controls.\
\- Navigating between result pages.\
\- Revalidating after changing pages.\
\
Confirm that:\
\
\- Previous results do not become misleading after edits.\
\- Repeated validation does not accumulate results.\
\- The sample action does not silently overwrite user data.\
\- Clear resets the relevant application state.\
\- Pagination returns to the first page after validation.\
\- No button becomes unexpectedly unresponsive.\
\
\==================================================\
7\. RESPONSIVE TESTING — DIFFERENT WINDOW SIZES\
\==================================================\
\
Use Playwright or available browser automation to test\
the actual public URL.\
\
Test the following CSS viewport sizes.\
\
Small mobile:\
\
320 x 568\
360 x 640\
375 x 667\
\
Modern mobile:\
\
375 x 812\
390 x 844\
393 x 852\
412 x 915\
414 x 896\
430 x 932\
\
Mobile landscape:\
\
667 x 375\
844 x 390\
915 x 412\
\
Tablet:\
\
600 x 960\
768 x 1024\
820 x 1180\
1024 x 768\
\
Laptop:\
\
1024 x 600\
1280 x 720\
1280 x 800\
1366 x 768\
1440 x 900\
1536 x 864\
\
Desktop:\
\
1600 x 900\
1920 x 1080\
2560 x 1440\
\
Also test intermediate widths immediately before and\
after the actual CSS breakpoints.\
\
Resize the browser dynamically while results are visible.\
\
Test:\
\
\- Initial screen.\
\- Short valid results.\
\- Mixed validation results.\
\- Multiple error messages.\
\- Review warnings.\
\- Large result batches.\
\- Pagination.\
\- Extremely long inputs.\
\
Verify:\
\
\- No horizontal page overflow.\
\- No overlapping components.\
\- No clipped text.\
\- No broken alignment.\
\- No invisible controls.\
\- No unreadable status labels.\
\- No unnecessary empty spacing.\
\- Correct desktop-to-mobile layout transition.\
\- Correct field wrapping.\
\- Comfortable input area.\
\- Readable error messages.\
\- Accessible pagination controls.\
\- Stable results during window resizing.\
\
Do not assume a viewport passes simply because the page\
loads successfully.\
\
Use objective layout measurements and visual inspection.\
\
\==================================================\
8\. MOBILE DEVICE EMULATION\
\==================================================\
\
Use available Playwright mobile device descriptors or\
equivalent emulation.\
\
Include representative devices such as:\
\
\- iPhone SE.\
\- iPhone 12 or 13.\
\- A recent large-screen iPhone.\
\- Pixel 5 or equivalent.\
\- Samsung Galaxy-sized Android device.\
\- iPad or equivalent tablet.\
\
Where supported, emulate:\
\
\- Touch interaction.\
\- Mobile user agent.\
\- Device pixel ratio.\
\- Portrait orientation.\
\- Landscape orientation.\
\
Verify:\
\
\- Touch-friendly buttons.\
\- Textarea interaction.\
\- Scrolling.\
\- Mobile result cards.\
\- Error message wrapping.\
\- Long identifiers.\
\- Pagination.\
\- Orientation changes.\
\- Focus visibility.\
\- No desktop layout accidentally appearing on narrow\
&#x20; mobile screens.\
\
Clearly distinguish browser-based device emulation from\
physical mobile device testing.\
\
Do not claim testing on real Android or iPhone hardware\
unless it was actually performed.\
\
\==================================================\
9\. CROSS-BROWSER COMPATIBILITY\
\==================================================\
\
Test the deployed website using:\
\
\- Chromium.\
\- Firefox.\
\- WebKit.\
\- Installed Google Chrome if available.\
\- Installed Microsoft Edge if available.\
\
Use a sensible browser and viewport matrix.\
\
Run the main user journey across all available engines.\
\
Run the extended viewport matrix using a representative\
engine and critical mobile and desktop widths across\
the remaining engines.\
\
Verify:\
\
\- Page loading.\
\- Form interaction.\
\- Validation.\
\- Input normalization.\
\- Error messages.\
\- Results.\
\- Pagination.\
\- Responsive layouts.\
\- Keyboard navigation.\
\- Clipboard behaviour where supported.\
\- No unexpected console errors.\
\
Check browser zoom at:\
\
\- 125%.\
\- 150%.\
\- 200%.\
\
Use actual browser zoom where supported.\
\
Report unavailable browsers and unsupported checks\
as NOT RUN.\
\
Do not describe WebKit emulation as actual Safari\
hardware testing.\
\
\==================================================\
10\. PERFORMANCE AND LARGE INPUT TESTING\
\==================================================\
\
Measure live application behaviour under realistic use.\
\
Test:\
\
\- 1 identifier.\
\- 10 identifiers.\
\- 100 identifiers.\
\- 1,000 identifiers.\
\- 10,000 identifiers.\
\- One 100,000-character malformed line.\
\
Use controlled browser interactions, with the application\
loaded normally.\
\
Keep bulk validation inside the browser.\
\
Do not perform server load testing, concurrent traffic\
generation or repeated aggressive requests against Vercel.\
\
Measure where available:\
\
\- Initial page loading time.\
\- Production JavaScript and CSS loading.\
\- Input insertion time.\
\- Validation response time.\
\- Initial result rendering.\
\- Repeated validation response.\
\- Pagination responsiveness.\
\- Number of rendered results.\
\
Verify:\
\
\- 25 results per page where applicable.\
\- Correct summary for all input entries.\
\- Correct first page.\
\- Correct intermediate pages.\
\- Correct final page.\
\- No missing or duplicated entries.\
\- No obvious browser freezing.\
\- No excessive result accumulation.\
\
If Lighthouse is available, perform a normal desktop\
and mobile performance audit.\
\
Report:\
\
\- Performance.\
\- Accessibility.\
\- Best practices.\
\- SEO.\
\- LCP and CLS where measured.\
\
Clearly distinguish lab measurements from real-user\
production metrics.\
\
Do not modify the application solely to chase a particular\
Lighthouse score.\
\
Only optimize demonstrated performance problems.\
\
\==================================================\
11\. ACCESSIBILITY AND USER EXPERIENCE\
\==================================================\
\
Run the existing automated accessibility checks against\
the live website where practical.\
\
Verify:\
\
\- Text contrast.\
\- Heading structure.\
\- Proper form labels.\
\- Keyboard-only navigation.\
\- Visible focus indicators.\
\- Clear success, warning and error labels.\
\- Logical tab order.\
\- Accessible pagination.\
\- Accessible expandable identifiers.\
\- Readability at increased zoom.\
\- Status communication independent of colour.\
\- Screen-reader-friendly summary announcements.\
\
Review the application from the perspective of:\
\
\- A chartered accountant.\
\- A lawyer.\
\- A business owner.\
\- A first-time non-technical visitor.\
\
Identify genuine usability problems.\
\
Do not redesign the existing interface unless a concrete\
defect requires correction.\
\
\==================================================\
12\. PRIVACY AND PRODUCTION VERIFICATION\
\==================================================\
\
Inspect the normal browser network activity while\
validating synthetic identifiers.\
\
Verify that:\
\
\- Identifier contents are not sent to external services.\
\- Identifiers are not stored in URL parameters.\
\- Identifiers are not unnecessarily persisted.\
\- No unexpected analytics receives input values.\
\- User input is rendered safely as plain text.\
\- No sensitive identifier logging occurs.\
\- No unintended external application resources load.\
\
Distinguish hosting-related network activity from\
application identifier processing.\
\
Limit this review to normal application behaviour,\
source inspection and defensive verification.\
\
\==================================================\
13\. PRODUCTION SCREENSHOTS\
\==================================================\
\
Capture genuine screenshots from the actual deployed URL.\
\
Include at minimum:\
\
1\. Desktop initial screen at 1440 x 900.\
2\. Desktop mixed results at 1440 x 900.\
3\. Laptop initial screen at 1366 x 768.\
4\. Laptop mixed results at 1366 x 768.\
5\. Small mobile initial screen at 320 x 568.\
6\. Mobile initial screen at 390 x 844.\
7\. Mobile mixed results at 390 x 844.\
8\. Large mobile results at 430 x 932.\
9\. Tablet results at 768 x 1024.\
10\. Mobile landscape results.\
11\. Invalid identifier feedback.\
12\. Multiple validation errors.\
13\. Review warnings.\
14\. Empty-input feedback.\
15\. Large-batch pagination.\
16\. Long malformed identifier handling.\
\
Inspect the actual screenshots yourself.\
\
Save them in an organized local directory such as:\
\
reports/live-production/\
\
Keep temporary browser screenshots and generated QA\
reports excluded from normal Git tracking.\
\
Provide accessible screenshot paths in your report.\
\
Include the most important desktop and mobile screenshots\
directly in your response if supported.\
\
\==================================================\
14\. VERIFY PREVIOUSLY FIXED DEFECTS\
\==================================================\
\
Explicitly retest the four defects discovered during\
Task 4:\
\
1\. Large-paste undo failure.\
2\. Chromium multiline redo failure.\
3\. Pagination retaining an outdated page.\
4\. Phone-like numeric text being misclassified as LLPIN.\
\
Verify that the corrections are present and working on\
the actual production website.\
\
Do not rely exclusively on local regression tests.\
\
\==================================================\
15\. AUTOMATIC DEBUGGING AND CORRECTION LOOP\
\==================================================\
\
If a genuine application defect is discovered:\
\
1\. Reproduce it against the deployed application.\
2\. Reproduce it locally where possible.\
3\. Determine the actual root cause.\
4\. Add a regression test where appropriate.\
5\. Apply the smallest correct fix.\
6\. Run the affected tests.\
7\. Run the complete local verification pipeline.\
8\. Review the changes.\
9\. Commit and push verified corrections to main.\
10\. Monitor GitHub Actions.\
11\. Monitor the automatic Vercel deployment triggered\
&#x20;   by the push where accessible.\
12\. Retest the actual public production URL.\
\
Continue until all actionable implementation defects\
are resolved.\
\
Do not stop after identifying a routine defect.\
\
Do not hide failures, weaken assertions or introduce\
unnecessary workarounds.\
\
Do not repeatedly perform the same unsuccessful action\
without investigating the cause.\
\
If the problem requires changes to my Vercel account,\
domain or hosting settings, explain the exact problem\
and required manual action.\
\
I will handle Vercel configuration personally.\
\
\==================================================\
16\. COMPLETE REMAINING REPOSITORY WORK\
\==================================================\
\
Review the current README.md, REFERENCES.md and GitHub\
Actions configuration.\
\
Verify the previous Task 5 work.\
\
Complete any unfinished documentation or CI requirements\
from Task 5 that remain within scope.\
\
After verifying the production website, add the actual\
public Vercel URL to README.md.\
\
Include a clearly visible Live Demo link near the top.\
\
Verify:\
\
\- README rendering.\
\- Documentation screenshots.\
\- Architecture diagram.\
\- Installation instructions.\
\- Testing commands.\
\- Reference documentation.\
\- GitHub Actions workflow status.\
\- Repository visibility.\
\- Relative documentation links.\
\- Absence of unintended generated files.\
\
Update the GitHub repository About website field to\
the verified public URL if authorized access is available.\
\
Do not claim AI conversation exports or video submission\
are complete.\
\
Do not modify the ai-chats contents during this task.\
\
\==================================================\
17\. GIT AND GITHUB SYNCHRONIZATION\
\==================================================\
\
I authorize committing and pushing verified corrections\
and documentation changes directly to main.\
\
Do not create additional branches.\
\
Do not force push or rewrite existing history.\
\
Review the complete diff before committing.\
\
Do not commit temporary testing reports, browser profiles,\
credentials, private files or unnecessary screenshots.\
\
After the final push:\
\
\- Verify local main.\
\- Verify origin/main.\
\- Verify the final commit hash.\
\- Verify the working tree status.\
\- Monitor the actual GitHub Actions run.\
\- Confirm the final remote workflow result.\
\- Confirm the production website remains functional\
&#x20; after any automatic deployment.\
\
If accessible, verify that the latest intended production\
commit is deployed.\
\
Do not claim deployment synchronization based solely\
on GitHub synchronization.\
\
\==================================================\
18\. FINAL FILESURE REQUIREMENT AUDIT\
\==================================================\
\
Review the original FileSure assignment PDFs.\
\
Create a final checklist separating:\
\
A. Mandatory application functionality.\
B. Design and responsiveness requirements.\
C. Validation and error handling.\
D. Public hosting requirements.\
E. Public GitHub repository requirements.\
F. AI conversation requirements.\
G. Video requirements.\
H. Final submission requirements.\
\
Mark each requirement accurately:\
\
PASS\
FAIL\
PARTIAL\
NOT RUN\
PENDING USER ACTION\
\
Do not incorrectly classify optional enhancements as\
mandatory FileSure requirements.\
\
\==================================================\
19\. FINAL COMPLETION REPORT\
\==================================================\
\
Provide an evidence-based report containing:\
\
1\. Overall production readiness verdict.\
2\. Verified public URL.\
3\. Unauthenticated accessibility.\
4\. Functional testing results.\
5\. Number of input cases tested.\
6\. Expected versus actual acceptance results.\
7\. Cross-browser compatibility matrix.\
8\. Complete viewport testing matrix.\
9\. Mobile emulation results.\
10\. Accessibility findings.\
11\. Production performance measurements.\
12\. Lighthouse results if available.\
13\. Privacy verification.\
14\. Previously corrected defect regression results.\
15\. Genuine bugs discovered and corrected.\
16\. Screenshots and local paths.\
17\. Documentation updates.\
18\. GitHub Actions result and run URL.\
19\. Final Git commit and synchronization.\
20\. Production deployment verification.\
21\. Unverified limitations.\
22\. Remaining human responsibilities.\
\
Separate the verdicts for:\
\
\- Application development.\
\- Live production website.\
\- GitHub repository.\
\- Overall FileSure submission.\
\
Use one of the following for the website:\
\
PRODUCTION READY\
PRODUCTION READY WITH DOCUMENTED LIMITATIONS\
NOT PRODUCTION READY\
\
Be honest about limitations and incomplete verification.\
\
\==================================================\
20\. STOPPING POINT\
\==================================================\
\
Stop after completing live production testing,\
necessary corrections, documentation and repository\
verification.\
\
Do not proceed with:\
\
\- AI conversation exports.\
\- AI conversation reconstruction.\
\- Demonstration video preparation.\
\- Assignment submission.\
\- Additional product features.\
\- Unnecessary UI redesign.\
\- Manual Vercel configuration.\
\
Wait for my review.


## Codex | 2026-12-28T13:42:36.692Z

I’ll review the assignment and repository first, then test the public Vercel URL in fresh browser sessions. I’ll keep live results separate from local checks and save the evidence outside Git tracking.

## Codex | 2026-12-28T13:43:37.005Z

The public URL loaded directly over TLS 1.3 with no sign-in or redirect. The HTML, CSS and JavaScript returned HTTP 200, and the asset names match the Task 5 build. I’m running the existing browser suite against Vercel and adding independent checks for your specific inputs.

## Codex | 2026-12-28T13:44:54.520Z

The live acceptance batch returned exactly 7 checked, 3 valid, 3 invalid and 1 needing review. All 287 generated cases also matched independent expectations. Chromium passed the 10,000-row traversal and clipboard regressions. I’m moving on to layout measurements, touch emulation and zoom.

## Codex | 2026-12-28T13:47:25.396Z

The 28 live Playwright tests passed across Chromium, Firefox and WebKit. I found no overflow or overlapping controls in 204 layout checks, and all six emulated devices passed portrait and landscape interactions. Lighthouse scored accessibility and best practices at 100 on both profiles. I’ll report the mobile CPU warning alongside the timings.

## Codex | 2026-12-28T13:48:57.995Z

Installed Chrome and Edge passed 10 live tests each. The local clean install, 130 Vitest tests, lint, type checking and build also passed. I found no application defect requiring a code change. I’ve updated the GitHub About website and reviewed the README-only diff for the Live Demo link.

## Codex | 2026-12-28T13:50:42.571Z

Vercel reported a successful deployment for the new commit. I rechecked the public site and confirmed that its HTML, JavaScript, CSS and favicon match the clean build byte for byte. One automated 10,000-line `fill` timed out at 320px, while a native clipboard paste of the same data passed. I’m comparing that with a plain textarea to isolate the cause.

## Codex | 2026-12-28T13:56:03.176Z

# Task 5E — Live production testing and final technical audit

## 1. Overall verdict

# PRODUCTION READY WITH DOCUMENTED LIMITATIONS

The deployed CIN & LLPIN Checker passed functional, cross-browser, responsive layout, accessibility, privacy and large-batch verification against the **actual public Vercel website**.

The application is suitable for the FileSure assignment. I found no confirmed application defect requiring a source-code correction.

The GitHub README and repository About section now include the verified production URL. The final commit was pushed successfully, GitHub Actions passed, and Vercel completed its automatic deployment.

| Area | Verdict |
|---|---|
| Application development | **PASS** |
| Live production website | **PASS** |
| Public GitHub repository | **PASS** |
| Automated quality checks | **PASS** |
| Production deployment synchronization | **PASS** |
| Physical-device verification | **NOT RUN** |
| Overall FileSure submission | **PENDING USER ACTION** |

### Verified links

- **[Live application](https://cin-checker-ruby.vercel.app/)**
- [Public GitHub repository](https://github.com/mohsin-ghub/cin-checker)
- [Final successful GitHub Actions run](https://github.com/mohsin-ghub/cin-checker/actions/runs/52308446789)
- [Final commit](https://github.com/mohsin-ghub/cin-checker/commit/6eb1cb2a5b27f7ce9d2dca8a17f745046d093e08)

### Local QA evidence

I also prepared an organized, untracked evidence gallery containing the production screenshots, individual test inputs, expected statuses, rendered results and verification logs.

**[Open the complete live QA evidence gallery](C:/Users/admin/Desktop/cin-checker/reports/live-production/index.html)**

---

## 2. Testing summary

| Verification | Actual result |
|---|---:|
| Local Vitest tests | 130 passed |
| Live Playwright tests across three engines | 28 passed |
| Additional installed Chrome tests | 10 passed |
| Additional installed Edge tests | 10 passed |
| Independently checked production input rows | 354 passed |
| Deterministically generated cases included above | 287 passed |
| CSS viewport configurations | 34 |
| Extended viewport and application-state combinations | 204 passed |
| Emulated mobile and tablet devices | 6 |
| Device orientation combinations | 12 passed |
| Actual browser zoom levels | 3 passed |
| Lighthouse audits | 2 completed |
| Production screenshots captured | 22 |
| Confirmed application defects discovered | 0 |

The input checks and browser tests overlap in coverage. These figures should be interpreted separately, rather than added together as unique tests.

---

## 3. Public production URL verification

**Status — PASS**

I opened the live URL using fresh, isolated browser sessions without GitHub or Vercel authentication.

| Check | Result |
|---|---|
| Supplied URL accessible | PASS |
| Final URL unchanged | PASS |
| HTTPS | PASS |
| TLS | 1.3 |
| Authentication required | No |
| Unexpected redirects | None |
| HTML | HTTP 200 |
| JavaScript | HTTP 200 |
| CSS | HTTP 200 |
| SVG favicon | HTTP 200 |
| Missing application resources | None observed |
| Unexpected application console errors | None observed |
| Unhandled JavaScript exceptions | None observed |
| Page refresh | PASS |
| Opening another tab | PASS |
| Latest Task 5 jurisdiction correction | PASS |

**Final resolved URL**

https://cin-checker-ruby.vercel.app/

**Page title**

```text
CIN and LLPIN checker
```

### Initial production appearance

![Live desktop application at 1440 by 900](C:/Users/admin/Desktop/cin-checker/reports/live-production/1440-initial.png)

The application loaded with its approved typography, colours, identifier guidance, sample action, input controls and registration-verification disclaimer.

---

# 4. Production functional testing

All tests in this section used browser interactions with the deployed application. The independent test harness entered identifiers, activated validation and inspected rendered rows and summaries.

## Group A — Official FileSure examples

**PASS — 2/2**

| Field | `L17110MH1973PLC019786` | `AAA-1234` |
|---|---|---|
| Status | Valid format | Valid format |
| Entity | Company | LLP |
| Listing | Listed | Not applicable |
| Jurisdiction | Maharashtra | Not encoded |
| Incorporation year | 1973 | Not encoded |
| Company type | Public limited company | Not applicable |

The LLPIN result correctly avoided inventing company information.

## Group B — Valid structural examples

**PASS — 7/7**

| Identifier | Verified interpretation |
|---|---|
| `U72900KA2020PTC123456` | Unlisted, Karnataka, 2020, private limited |
| `U12345TN2019PTC000001` | Unlisted, Tamil Nadu, 2019, private limited |
| `L12345MH2000PLC123456` | Listed, Maharashtra, 2000, public limited |
| `U12345DL2021OPC123456` | Unlisted, Delhi, 2021, One Person Company |
| `AAA-0001` | LLP, leading zeros preserved |
| `ABC-1234` | LLP |
| `ZZZ-9999` | LLP |

These examples establish format validity only. No registration claims were made.

## Group C — Invalid CIN inputs

**PASS — 10/10**

| Input | Actual diagnostic |
|---|---|
| `X17110MH1973PLC019786` | Position 1 must be L or U |
| `L17A10MH1973PLC019786` | Industry code must contain five digits |
| `L17110M11973PLC019786` | Jurisdiction must contain two letters |
| `L17110MH19A3PLC019786` | Incorporation year must contain four digits |
| `L17110MH0000PLC019786` | Incorporation year cannot be 0000 |
| `L17110MH2099PLC019786` | Incorporation year cannot be later than 2026 |
| `L17110MH1973P1C019786` | Company classification must contain three letters |
| `L17110MH1973PLC01978A` | Registration number must contain six digits |
| `L17110MH1973PLC01978` | Expected 21 characters, found 20 |
| `L17110MH1973PLC0197867` | Expected 21 characters, found 22 |

The future-year diagnostic correctly used the current year at testing time.

## Group D — Invalid LLPIN inputs

**PASS — 12/12**

| Input | Actual diagnostic or treatment |
|---|---|
| `AAA1234` | Missing hyphen, suggests `AAA-1234` |
| `AA-1234` | Requires three letters before the hyphen |
| `AAAA-1234` | Requires three letters before the hyphen |
| `AAA-123` | Expected eight characters, found seven |
| `AAA-12345` | Expected eight characters, found nine |
| `AAA_1234` | Standard hyphen required at position 4 |
| `AAA/1234` | Standard hyphen required at position 4 |
| `AAA-12A4` | Positions 5–8 must contain four digits |
| `A1A-1234` | Positions 1–3 must contain three letters |
| `123-4567` | Unknown identifier with expected CIN/LLPIN format guidance |
| `AAA - 1234` | Internal whitespace at position 4 |
| `AAA–1234` | Standard hyphen required at position 4 |

The treatment of `123-4567` is deliberate. It resembles a phone number, so the application avoids confidently classifying it as an LLPIN.

## Group E — Reference uncertainty

**PASS — 6/6**

| Code | Production behaviour |
|---|---|
| `ZZ` | Unrecognized jurisdiction warning |
| `XYZ` | Unrecognized company classification warning |
| `OD` | Provisional Odisha interpretation |
| `UT` | Provisional Uttarakhand interpretation |
| `CG` | Provisional Chhattisgarh interpretation |
| `FLC` | Conflicting official definitions warning |

All six correctly produced **Format valid — needs review**.

Definite structural errors continued to take priority over reference warnings.

---

## 5. Official acceptance batch

**PASS**

The following seven-line input was submitted to the production application.

```text
L17110MH1973PLC019786
AAA-1234
u72900ka2020ptc123456
AAA1234
X12A45ZZ0000XYZ12B456
U12345ZZ2020PTC123456
123456789012345678901
```

### Expected versus actual

| Category | Expected | Actual | Result |
|---|---:|---:|---|
| Total checked | 7 | 7 | PASS |
| Valid | 3 | 3 | PASS |
| Invalid | 3 | 3 | PASS |
| Needs review | 1 | 1 | PASS |

### Individual results

| Line | Result | Verification |
|---:|---|---|
| 1 | Valid | Listed Maharashtra public limited company, 1973 |
| 2 | Valid | LLP with unavailable company fields explained |
| 3 | Valid | Normalized to uppercase, Karnataka private limited company, 2020 |
| 4 | Invalid | Missing LLPIN hyphen |
| 5 | Invalid | Four definite errors and two reference warnings |
| 6 | Needs review | Unknown jurisdiction `ZZ` |
| 7 | Invalid | Unknown numeric identifier |

### Actual desktop production results

![Production acceptance batch desktop results](C:/Users/admin/Desktop/cin-checker/reports/live-production/1440-mixed.png)

### Actual mobile production results

![Production acceptance batch mobile results](C:/Users/admin/Desktop/cin-checker/reports/live-production/390-results.png)

[View the complete mobile results page](C:/Users/admin/Desktop/cin-checker/reports/live-production/390-mixed.png)

---

## 6. Realistic user mistakes and generated testing

### Input handling

| Scenario | Result |
|---|---|
| Completely empty input | PASS |
| Whitespace-only input | PASS |
| Blank lines and preserved line numbers | PASS |
| Lowercase and mixed case | PASS |
| Surrounding spaces and tabs | PASS |
| Internal whitespace | PASS |
| Windows and Unix line endings | PASS |
| Duplicate identifiers | PASS |
| Missing and incorrect separators | PASS |
| Letter/digit substitutions | PASS |
| Multiple identifiers on one line | PASS |
| Comma-separated identifiers | PASS |
| Non-breaking spaces | PASS |
| Invisible characters | PASS |
| Unicode lookalikes | PASS |
| Emoji and unexpected punctuation | PASS |
| Email addresses | PASS |
| Phone-like numbers | PASS |
| Random text and numeric strings | PASS |
| HTML-like text | PASS |
| Extremely long malformed input | PASS |

The application preserved meaningful input, rejected unsupported characters and continued checking subsequent identifiers.

### Deterministic data-driven testing

I generated additional cases using independently specified reference expectations.

| Generated category | Cases |
|---|---:|
| CIN combinations across 12 jurisdictions and 12 classifications | 144 |
| LLPIN combinations | 50 |
| Missing, extra and incorrect characters | 87 |
| Invalid year combinations | 3 |
| Unsupported reference combinations | 3 |
| **Total generated cases** | **287** |

All 287 passed.

Together with Groups A–F and the additional mistake batch, the independent browser harness checked **354 rendered result rows**.

[Inspect the complete input and result evidence](C:/Users/admin/Desktop/cin-checker/reports/live-production/domain.json)

---

## 7. Interaction and regression testing

### Existing controls

| Interaction | Result |
|---|---|
| Check identifiers | PASS |
| Clear | PASS |
| Try sample | PASS |
| Textarea focus | PASS |
| Keyboard tab order | PASS |
| Enter inserts a newline | PASS |
| Ctrl+Enter | PASS |
| Meta+Enter keyboard event | PASS |
| Copy and paste in isolated Chrome | PASS |
| Select all and replace | PASS |
| Undo and redo in Chromium-based browsers | PASS |
| Edit previously validated input | PASS |
| Repeated validation | PASS |
| Reload | PASS |
| Expand and collapse long input | PASS |
| Previous and Next | PASS |
| Reset pagination after validation | PASS |

The sample action disappears when meaningful input exists, preventing it from silently overwriting that input.

Editing clears stale results. Repeated validation replaces the previous batch.

Native macOS Command-key behaviour remains unverified because testing took place on Windows.

### Explicit verification of the four Task 4 defects

| Previously corrected defect | Live retest | Result |
|---|---|---|
| Large-paste undo failure | Paste 10,000 entries, undo and inspect restored content | PASS |
| Chromium multiline redo failure | Replace multiline selection, undo, redo and compare complete value | PASS |
| Pagination retaining an outdated page | Navigate away from page one and validate again | PASS |
| Numeric phone-like text classified as LLPIN | Submit numeric and hyphenated phone-like values | PASS |

All four corrections are working on the deployed website.

---

# 8. Cross-browser compatibility

| Browser | Live tests passed | Core journey | Responsive checks | Native clipboard regression |
|---|---:|---|---|---|
| Chromium | 12 | PASS | PASS | PASS |
| Firefox | 8 | PASS | PASS | NOT RUN |
| WebKit | 8 | PASS | PASS | NOT RUN |
| Installed Google Chrome | 10 | PASS | PASS | PASS |
| Installed Microsoft Edge | 10 | PASS | PASS | PASS |
| **Total** | **48** | | | |

The installed Chrome and Edge runs covered the primary interactions, accessibility-related keyboard behaviour, privacy, pagination, input handling and clipboard regressions.

The full automated axe scans and 400-page traversal were already covered in the main browser suite.

WebKit testing provides useful compatibility evidence for Apple's browser engine. Physical Safari testing was not performed.

### Actual browser zoom

I used browser-level zoom through an isolated Chromium profile.

| Zoom | Effective CSS viewport | Result |
|---|---|---|
| 125% | 1093 × 614 | PASS |
| 150% | 911 × 512 | PASS |
| 200% | 683 × 384 | PASS |

All seven acceptance results remained present during zoom changes. The responsive layout adapted without horizontal page overflow.

[125% screenshot](C:/Users/admin/Desktop/cin-checker/reports/live-production/zoom1.25.png) · [150% screenshot](C:/Users/admin/Desktop/cin-checker/reports/live-production/zoom1.5.png) · [200% screenshot](C:/Users/admin/Desktop/cin-checker/reports/live-production/zoom2.png)

---

## 9. Complete responsive viewport matrix

**PASS — 34 configurations**

Each configuration was tested across six application states:

1. Initial application.
2. Short valid results.
3. Mixed results with errors and review warnings.
4. Large batch containing a long malformed entry.
5. Second result page.
6. Individual 100,000-character malformed input.

This produced **204 measured layout combinations**.

| Category | Tested CSS viewport sizes | Result |
|---|---|---|
| Small mobile | 320×568, 360×640, 375×667 | PASS |
| Modern mobile | 375×812, 390×844, 393×852, 412×915, 414×896, 430×932 | PASS |
| Mobile landscape | 667×375, 844×390, 915×412 | PASS |
| Tablet | 600×960, 768×1024, 820×1180, 1024×768 | PASS |
| Laptop | 1024×600, 1280×720, 1280×800, 1366×768, 1440×900, 1536×864 | PASS |
| Desktop | 1600×900, 1920×1080, 2560×1440 | PASS |
| 365px breakpoint | 364×700, 365×700, 366×700 | PASS |
| 760px breakpoint | 759×800, 760×800, 761×800 | PASS |
| 1100px breakpoint | 1099×800, 1100×800, 1101×800 | PASS |

### Objective layout checks

- No horizontal page overflow detected.
- No measured overlap between adjacent controls.
- No measured overflow in status labels or error containers.
- Buttons maintained the checked minimum height of 44 CSS pixels.
- Correct transition between desktop table and stacked result cards.
- Result counts and current page remained stable during resizing.
- Long malformed identifiers remained contained.
- Pagination remained usable.

I also visually inspected the captured initial, mixed, error, warning, pagination and zoom screenshots.

[Complete layout measurements](C:/Users/admin/Desktop/cin-checker/reports/live-production/layout.json)

---

## 10. Mobile device emulation

**PASS — 12 orientation combinations**

| Emulated device | Portrait viewport | Landscape viewport | DPR | Result |
|---|---|---|---:|---|
| iPhone SE | 320×568 | 568×320 | 2 | PASS |
| iPhone 13 | 390×664 | 750×342 | 3 | PASS |
| iPhone 16 Pro Max | 440×763 | 838×390 | 3 | PASS |
| iPad Mini | 768×1024 | 1024×768 | 2 | PASS |
| Pixel 5 | 393×727 | 802×293 | 2.75 | PASS |
| Galaxy S24 | 360×780 | 780×360 | 3 | PASS |

The device descriptors were tested separately from the fixed CSS viewport matrix.

I verified textarea interaction, taps, scrolling, large-batch result cards, pagination, long-input expansion, clearing and orientation changes.

### Small mobile appearance

![Live application on a 320px viewport](C:/Users/admin/Desktop/cin-checker/reports/live-production/320-initial.png)

### Emulation limitation

These are browser-based device simulations. No physical iPhone, iPad or Android hardware was used.

The WebKit simulations accepted automated tap interactions but reported zero native touch points. Real mobile keyboard behaviour, hardware gestures and device-specific browser chrome remain unverified.

[Device measurement evidence](C:/Users/admin/Desktop/cin-checker/reports/live-production/devices.json)

---

# 11. Performance and large-batch testing

## Live browser measurements

The following measurements were captured against the public Vercel URL using installed Google Chrome `159.0.8154.113` on Windows.

Each interaction timing represents the median of five samples.

Input insertion used browser clipboard paste. Validation and pagination measurements included the browser's subsequent animation frames to approximate visible response.

| Input | Paste | First validation and render | Repeated validation | Next page | Rendered rows |
|---|---:|---:|---:|---:|---:|
| 1 identifier | 13.27 ms | 28.70 ms | 22.30 ms | — | 1 |
| 10 identifiers | 15.44 ms | 25.00 ms | 22.70 ms | — | 10 |
| 100 identifiers | 18.41 ms | 27.80 ms | 11.80 ms | 31.70 ms | 25 |
| 1,000 identifiers | 37.83 ms | 25.90 ms | 16.40 ms | 31.00 ms | 25 |
| 10,000 identifiers | 207.59 ms | 65.00 ms | 41.10 ms | 32.40 ms | 25 |
| 100,000-character malformed line | 50.10 ms | 35.70 ms | 33.50 ms | — | 1 |

These results are machine-specific laboratory measurements. They are not guarantees for every visitor or device.

### Initial loading measurements

One fresh installed-Chrome navigation recorded:

| Metric | Measurement |
|---|---:|
| Navigation duration | 518.7 ms |
| Initial response start | 207.0 ms |
| JavaScript resource duration | 159.4 ms |
| CSS resource duration | 160.2 ms |
| First paint | 548 ms |

The very first isolated Chromium navigation took approximately 7.98 seconds. Later Chrome and Lighthouse measurements were substantially faster. This variation is worth retaining in the audit because network conditions and browser startup can affect observations.

### Complete 10,000-entry traversal

The production browser suite checked a mixed batch of 10,000 identifiers.

| Category | Verified count |
|---|---:|
| Total | 10,000 |
| Valid | 5,000 |
| Invalid | 2,500 |
| Needs review | 2,500 |
| Results per page | 25 |
| Pages traversed | 400 |

Every page was checked against the expected ordered identifiers. The final page ended at line 10,000.

No missing entries, unexpected duplicates or result accumulation were observed.

![Production pagination for 10000 entries](C:/Users/admin/Desktop/cin-checker/reports/live-production/pagination-10k.png)

## Local engine benchmark

The separate Node.js validation benchmark also passed.

| Input | Median validation time |
|---|---:|
| 1 | 0.0035 ms |
| 10 | 0.0193 ms |
| 100 | 0.1539 ms |
| 1,000 | 1.4998 ms |
| 10,000 | 19.8578 ms |
| 100,000-character line | 0.1392 ms |

The difference between the engine benchmark and live browser timings includes clipboard handling, React work, browser layout and rendering.

The existing architecture remains appropriate. I found no measured justification for workers, virtualization, caching or additional performance dependencies.

[Live performance log](C:/Users/admin/Desktop/cin-checker/reports/live-production/perf.log)

---

## 12. Lighthouse production audits

I ran Lighthouse 13.9.1 against the actual public website using Chrome.

| Metric | Desktop | Mobile |
|---|---:|---:|
| Performance | **100** | **97** |
| Accessibility | **100** | **100** |
| Best practices | **100** | **100** |
| SEO | **90** | **90** |
| Largest Contentful Paint | 0.246 s | 0.910 s |
| Cumulative Layout Shift | 0 | 0 |

### Findings

The SEO audit identified a missing meta description.

This is an optional discoverability improvement outside the assignment's mandatory functionality. I left the application unchanged because you explicitly requested that it should not be modified solely to improve Lighthouse scores.

Lighthouse also reported network dependency and rendering optimization observations without demonstrating a user-facing application failure.

The mobile audit issued a warning that the test machine's CPU was slower than Lighthouse's expected calibration.

These are simulated laboratory audits. Real-user field performance data was unavailable.

**Reports**

- [Desktop Lighthouse JSON](C:/Users/admin/Desktop/cin-checker/reports/live-production/desktop.json)
- [Mobile Lighthouse JSON](C:/Users/admin/Desktop/cin-checker/reports/live-production/mobile.json)

---

# 13. Accessibility and usability

## Automated accessibility verification

**PASS — zero reported axe violations in the tested states**

The existing WCAG-tagged axe checks ran against production across:

- Chromium.
- Firefox.
- WebKit.
- Desktop and mobile widths.
- Initial, empty-error and mixed-result states.

This covered 18 automated accessibility state scans.

| Accessibility consideration | Result |
|---|---|
| Automated text contrast checks | PASS |
| Form labels | PASS |
| Accessible input description | PASS |
| Heading structure | PASS |
| Keyboard navigation | PASS |
| Visible keyboard focus | PASS |
| Text-based status labels | PASS |
| Accessible result summary | PASS |
| Pagination navigation | PASS |
| Expandable long identifiers | PASS |
| Increased browser zoom | PASS |
| Physical screen reader testing | NOT RUN |

An automated accessibility score of 100 does not establish complete WCAG conformance or compatibility with every assistive technology.

## Usability assessment

| User | Assessment |
|---|---|
| Chartered accountant | Batch summaries, preserved line numbers and duplicate handling support spreadsheet reconciliation. |
| Lawyer | Jurisdiction interpretation, company classifications and uncertainty warnings help distinguish known information from ambiguous codes. |
| Business owner | Sample input and plain-language diagnostics make the primary action easy to understand. |
| First-time visitor | The page communicates its purpose, required input and registration limitation without requiring external instructions. |

The existing design remains suitable for the assignment. No redesign was necessary.

---

## 14. Privacy and production network verification

**PASS within the tested application behaviour**

I monitored normal browser requests while entering and validating synthetic identifiers.

| Privacy check | Result |
|---|---|
| Identifiers transmitted during validation | No requests observed |
| Identifier values added to URL | No |
| Application local storage entries | 0 |
| Application session storage entries | 0 |
| Document cookies observed during checks | None |
| Unexpected analytics requests | None observed |
| Identifier values logged to browser console | None observed |
| HTML-like input interpreted as executable markup | No |
| Unintended external application assets | None observed |
| Input retained after refresh | No |
| Input transferred to a new tab | No |

The expected initial hosting requests loaded the HTML, JavaScript, CSS and favicon.

Validation continued inside the browser without additional identifier-processing requests.

This verification covers the application's observable behaviour. It does not establish the internal data-retention practices of the hosting provider.

---

## 15. Genuine defects and debugging findings

### Application defects

**No new confirmed application defects were discovered.**

I preserved the approved UI, colours, functionality and validation policies.

### Large automated input timeout

During final verification at a 320px viewport, Playwright's programmatic `fill()` operation timed out while inserting 10,000 lines into the textarea.

I investigated the failure instead of treating it as an application regression.

| Investigation | Result |
|---|---|
| Automated `fill()` against deployed application | Timed out after 30 seconds |
| Same operation against an independent plain HTML textarea | Timed out after 45 seconds |
| Native clipboard paste into deployed application at 320px | PASS — 1.340 seconds |
| Result summary after native paste | PASS |
| Responsive checks with 10,000 results | PASS |
| Pagination and revalidation | PASS |

The independent plain-textarea reproduction indicates a browser automation/input mechanism limitation. The same live application handled normal clipboard paste successfully.

Large-paste performance on lower-powered physical phones remains an unverified limitation.

### Other testing-tool issues

I also corrected temporary QA harness issues involving browser-context creation and Lighthouse command argument handling. The affected checks were rerun successfully.

None required a repository application change.

---

# 16. Production screenshot evidence

All 22 PNG screenshots are stored locally and excluded from Git tracking.

**[Open screenshot gallery and verification evidence](C:/Users/admin/Desktop/cin-checker/reports/live-production/index.html)**

| Required screenshot | Evidence |
|---|---|
| Desktop initial, 1440×900 | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/1440-initial.png) |
| Desktop mixed results | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/1440-mixed.png) |
| Laptop initial, 1366×768 | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/1366-initial.png) |
| Laptop mixed results | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/1366-mixed.png) |
| Small mobile initial, 320×568 | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/320-initial.png) |
| Mobile initial, 390×844 | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/390-initial.png) |
| Mobile mixed results | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/390-mixed.png) |
| Large mobile results | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/430-mixed.png) |
| Tablet results | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/768-mixed.png) |
| Mobile landscape | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/844-mixed.png) |
| Invalid identifier feedback | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/invalid.png) |
| Multiple errors | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/multiple.png) |
| Review warning | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/review.png) |
| Empty-input feedback | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/empty.png) |
| Large-batch pagination | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/pagination-10k.png) |
| Long malformed identifier | [Open](C:/Users/admin/Desktop/cin-checker/reports/live-production/long.png) |

Full-page screenshots include content below the original viewport where necessary.

---

## 17. Documentation and repository updates

### README

I added the verified **Live Demo** link immediately below the project title.

[View the updated README](https://github.com/mohsin-ghub/cin-checker#readme)

### GitHub About section

The repository website field was successfully updated to:

https://cin-checker-ruby.vercel.app/

I independently confirmed the updated value through GitHub's public repository response.

### Previous Task 5 work

| Verification | Status |
|---|---|
| README rendered on GitHub | PASS |
| Live Demo link | PASS |
| GitHub Actions badge | PASS |
| Documentation screenshots | PASS |
| Mermaid architecture diagram | PASS |
| All 11 relative README destinations | PASS — HTTP 200 |
| Installation instructions | PASS |
| Testing commands | PASS |
| Reference documentation retained | PASS |
| Existing CI workflow | PASS |
| Repository visibility | Public |
| `ai-chats` unchanged | PASS |
| Temporary QA evidence ignored | PASS |

The earlier limitations concerning inaccessible MCA documents remain documented. This phase did not repeat the complete Phase 1 external domain research.

### Final committed changes

```text
README.md | 2 ++
1 file changed, 2 insertions
```

No application source files, styling, dependency files or CI configuration needed modification.

---

## 18. Local automated verification

| Command | Actual result |
|---|---|
| `npm ci` | PASS |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm test` | PASS — 130 tests |
| `npm run build` | PASS |
| `npm run check` | PASS |
| `npm run bench` | PASS |
| `npm run check:all` on remote GitHub Actions | PASS |

The clean installation audited 62 packages and reported zero known vulnerabilities.

The local browser suite was directed at the public deployment through a temporary, ignored Playwright configuration. The GitHub Actions workflow separately ran its normal production-preview verification.

---

## 19. Final Git and GitHub synchronization

### Final commit

```text
6eb1cb2a5b27f7ce9d2dca8a17f745046d093e08
```

Commit message:

```text
docs: link the verified live CIN and LLPIN checker
```

[View commit on GitHub](https://github.com/mohsin-ghub/cin-checker/commit/6eb1cb2a5b27f7ce9d2dca8a17f745046d093e08)

| Git check | Result |
|---|---|
| Current branch | `main` |
| Local HEAD | `6eb1cb2` |
| `origin/main` | `6eb1cb2` |
| GitHub remote main | `6eb1cb2` |
| Ahead / behind | 0 / 0 |
| Working tree | Clean |
| Additional branches | None |
| Force push | None |
| History rewrite | None |

### Actual GitHub Actions execution

**[Workflow run #52308446789 — SUCCESS](https://github.com/mohsin-ghub/cin-checker/actions/runs/52308446789)**

| Remote verification step | Status |
|---|---|
| Runner initialization | PASS |
| Repository checkout | PASS |
| Node.js setup | PASS |
| Clean npm installation | PASS |
| Browser installation | PASS |
| Type checking, linting, tests and build | PASS |
| Post-run cleanup | PASS |

The remote verification job completed in approximately **1 minute 50 seconds**.

---

## 20. Automatic Vercel deployment verification

**PASS**

GitHub returned a successful Vercel commit status for the final commit.

```text
Vercel
success
Deployment has completed
```

I then reopened the public production website and compared the downloaded resources against the newly generated local production build.

| Production resource | HTTP status | Byte-for-byte comparison |
|---|---:|---|
| HTML | 200 | Match |
| JavaScript | 200 | Match |
| CSS | 200 | Match |
| SVG favicon | 200 | Match |

Post-deployment functional verification also passed for:

- The seven-line acceptance batch.
- The `TZ` Coimbatore jurisdiction correction.
- The 10,000-entry mixed batch.
- Responsive pagination.
- Resetting pagination after revalidation.

The final commit changed documentation only, so the deployed application assets correctly remained identical to the preceding application build.

This provides independent evidence of a successful deployment and matching production content. No Vercel account access or manual deployment was necessary.

---

# 21. Final FileSure requirement audit

I reviewed the original assignment and submission documents again before performing this audit.

## A. Mandatory application functionality

| Requirement | Status |
|---|---|
| Working web application | PASS |
| One identifier per line | PASS |
| CIN detection and interpretation | PASS |
| LLPIN detection and interpretation | PASS |
| Validity feedback | PASS |
| Explanation of invalid identifiers | PASS |
| Company or LLP identification | PASS |
| Listed or unlisted classification | PASS |
| State or jurisdiction extraction | PASS |
| Incorporation-year extraction | PASS |
| Company-type interpretation | PASS |
| Independent CIN format research | PASS |

## B. Design and responsiveness

| Requirement | Status |
|---|---|
| Clear first-time experience | PASS |
| Consistent typography, spacing and colour | PASS |
| Laptop layouts | PASS |
| Phone-sized layouts | PASS |
| Empty-input experience | PASS |
| Incorrect-input experience | PASS |
| Very long input handling | PASS |
| Physical-device verification | NOT RUN — supplementary QA |

## C. Validation and error handling

| Requirement | Status |
|---|---|
| Structural correctness | PASS |
| Component-specific diagnostics | PASS |
| Mixed valid and invalid batches | PASS |
| Multiple independent errors | PASS |
| Leading-zero preservation | PASS |
| Unsupported and uncertain reference handling | PASS |
| Safe formatting normalization | PASS |
| Registration verification disclaimer | PASS |

The application intentionally performs local format and plausibility checks. Live MCA registration verification is outside the approved assignment implementation.

## D. Public hosting

| Requirement | Status |
|---|---|
| Public working URL | PASS |
| No authentication required | PASS |
| HTTPS accessible | PASS |
| Functional production build | PASS |

## E. Public GitHub repository

| Requirement | Status |
|---|---|
| Public repository | PASS |
| Application code pushed | PASS |
| Documentation available | PASS |
| Working production link | PASS |
| Genuine AI chat directory preserved | PASS |
| Mandatory AI conversation files included | PENDING USER ACTION |

## F. AI conversation requirements

| Requirement | Status |
|---|---|
| Genuine, complete conversation exports | PENDING USER ACTION |
| Unedited Markdown files in `ai-chats/` | PENDING USER ACTION |
| Full user prompts visible | PENDING USER ACTION |
| Required accessible conversation links | PENDING USER ACTION |

No conversation exports were generated, reconstructed or modified during this task.

## G. Video requirements

| Requirement | Status |
|---|---|
| Personal project demonstration | PENDING USER ACTION |
| Screen, face and voice | PENDING USER ACTION |
| Approximately five minutes, maximum ten | PENDING USER ACTION |
| Unscripted explanation | PENDING USER ACTION |
| Publicly accessible video link | PENDING USER ACTION |

## H. Final submission

| Requirement | Status |
|---|---|
| Live website link | PASS |
| GitHub repository link | PASS |
| AI conversation deliverables | PENDING USER ACTION |
| Video deliverable | PENDING USER ACTION |
| Final public-access check for all deliverables | PENDING USER ACTION |
| Actual FileSure submission | PENDING USER ACTION |

The assignment documents specify a one-time submission and a deadline of **Wednesday, 30 December at 11:59 PM India time**.

---

## 22. Remaining limitations

The following items should remain clear when presenting the project:

1. Format validation cannot establish actual registration or current company status.
2. Historical reference mappings are not guaranteed to be exhaustive.
3. `FLC` and provisional jurisdiction aliases intentionally require review.
4. Physical mobile devices and dedicated screen readers were not tested.
5. Firefox and WebKit native clipboard editing were not independently verified.
6. Lighthouse measurements represent laboratory conditions.
7. A large automated `fill()` operation timed out in both the application and an independent plain textarea. Native clipboard paste passed.
8. The SEO meta description remains an optional improvement.

None of these findings establishes a blocking defect in the assignment's required application functionality.

---

# Final assessment

| Deliverable | Final verdict |
|---|---|
| Application engineering | **COMPLETE** |
| Live production testing | **COMPLETE WITH DOCUMENTED LIMITATIONS** |
| Repository preparation | **COMPLETE** |
| GitHub Actions | **PASS** |
| Automatic Vercel deployment | **PASS** |
| AI conversation submission materials | **PENDING USER ACTION** |
| Personal demonstration video | **PENDING USER ACTION** |
| Overall FileSure submission | **PENDING USER ACTION** |

The engineering work is complete within the approved scope. The application is publicly accessible, responsive, tested across five browser targets and synchronized with GitHub.

I have stopped at Task 5E. No AI conversation exports, video preparation, hosting configuration or assignment submission actions were performed.

# PRODUCTION READY WITH DOCUMENTED LIMITATIONS
