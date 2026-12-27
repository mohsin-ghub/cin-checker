# Local validation scope

Use Node 24 and npm. Run `npm ci`, then `npm run check`. Run `npm run bench` separately for validation timings.

Call `validateBatch(text)` from src/core/validate.ts. Pass an optional integer reference year for repeatable tests. The default uses the calendar year in India. Every nonblank line produces one result. Read status before displaying details. Invalid entries can include raw malformed segments for diagnostics. Unknown means there was insufficient evidence to extract aligned fields. LLP results omit company-only fields.

The checker does not confirm issuance, registration, listing today or operational status. Definite errors override review warnings. Year zero and future years fail a product plausibility check. No minimum modern year, checksum or allocation restriction on zero serials is assumed.

## Evidence and limitations

- [Annual Survey of Industries, sections 3.3.3–3.3.3.1](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=24) and [FIU FINGate, pp. 70–71](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) describe the CIN layout. ASI describes FLC as a public foreign company incorporated in India. FIU describes a public financial lease company. FLC always warrants review. GAP and GAT use broad guarantee/association wording.
- [MCA incorporation FAQs, questions 4 and 14](https://mca.gov.in/content/dam/mca/pdf/SPICEplus-and-linked-filings-FAQs-V3-20230122.pdf) describe NIC 2008 while ASI refers to NIC 2004. Check five digits only.
- [MCA Section 25 list, entries 21 and 822](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) supports historical NPL, a 1915 year, leading zeros and Pune (PN). Gazette records include [OPC](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107) and [PLN for a Nidhi company](https://egazette.gov.in/WriteReadData/2026/272398.pdf#page=126). PLN is an interpretation from records, not a claim of current Nidhi authorisation.
- [Exchange disclosure, pp. 2–3](https://nsearchives.nseindia.com/corporate/SGLTPL_28092026231009_Acquisition_Update-Subsidiary_intimation-28092026_final.pdf#page=3) shows both TG and TS. Retain historical OR, UR, DD and DN. The [merged UT](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1600363&lang=2&reg=48) does not imply a universal CIN rewrite. Do not infer an incorporation location from current boundaries.
- [Secondary jurisdiction guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) supplements company records, particularly for NL and SK. OD, UT and CG have weaker or conflicting support and always trigger review. The dictionaries are not exhaustive. Unknown well-formed codes also trigger review.
- [MCA 2009 LLP list](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf) and [2014 list, entries 287–290](https://www.mca.gov.in/Ministry/pdf/List_of_LLPs_2014.pdf) show the displayed three-letter, hyphen, four-digit series. FIU counts seven alphanumeric characters. FileSure's displayed format requires the ASCII hyphen. No state, year or listing information is inferred.
