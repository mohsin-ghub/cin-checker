# Identifier formats and reference data

These tables describe the [local mappings](src/core/reference.ts). The manuals explain field structure. Filings and published lists provide examples of codes in use. Neither establishes an exhaustive list of issued identifiers.

## Identifier structure

| CIN positions | Encoded field |
| --- | --- |
| 1 | Listing indicator, L for listed or U for unlisted |
| 2–6 | Five-digit industry code |
| 7–8 | Two-letter jurisdiction |
| 9–12 | Four-digit incorporation year |
| 13–15 | Three-letter company classification |
| 16–21 | Six-digit registration number |

A displayed domestic LLPIN has letters at 1–3, an ASCII hyphen at 4 and digits at 5–8. Only the series and serial are available. Foreign LLP identifiers are outside scope.

## Company classifications

| Code | Local interpretation |
| --- | --- |
| PLC / PTC | Public limited / private limited company |
| OPC | One Person Company |
| GOI / SGC | Central / state government company |
| NPL | Non-profit company under Section 8 or former Section 25 |
| FTC | Private limited subsidiary of a foreign company |
| FLC | Public company, possibly foreign-owned. Conflicting definitions require review. |
| ULL / ULT | Public / private company with unlimited liability |
| GAP / GAT | Public / private guarantee or association company |
| PLN | Nidhi company |

## Jurisdictions

The code can identify a registrar jurisdiction within a state. Preserve the code even when the name or boundaries have changed.

| Code | Jurisdiction | Code | Jurisdiction |
| --- | --- | --- | --- |
| AN | Andaman and Nicobar Islands | MH | Maharashtra |
| AP | Andhra Pradesh | ML | Meghalaya |
| AR | Arunachal Pradesh | MN | Manipur |
| AS | Assam | MP | Madhya Pradesh |
| BR | Bihar | MZ | Mizoram |
| CH | Chandigarh | NL | Nagaland |
| CT | Chhattisgarh | OR | Odisha |
| DD | Daman and Diu area of the merged UT | PB | Punjab |
| DL | Delhi | PN | Maharashtra (Pune jurisdiction) |
| DN | Dadra and Nagar Haveli area of the merged UT | PY | Puducherry |
| GA | Goa | RJ | Rajasthan |
| GJ | Gujarat | SK | Sikkim |
| HP | Himachal Pradesh | TG | Telangana |
| HR | Haryana | TN | Tamil Nadu |
| JH | Jharkhand | TR | Tripura |
| JK | Jammu and Kashmir | TS | Telangana |
| KA | Karnataka | TZ | Tamil Nadu (Coimbatore jurisdiction) |
| KL | Kerala | UP | Uttar Pradesh |
| LD | Lakshadweep | UR | Uttarakhand |
| LH | Ladakh | WB | West Bengal |

**Provisional aliases** are OD for Odisha, UT for Uttarakhand and CG for Chhattisgarh. They always require review. DD and DN retain their historical area labels within Dadra and Nagar Haveli and Daman and Diu.

## Application policies

- [validateBatch](src/core/validate.ts) skips blank lines, trims the edges and normalizes ASCII case. It accepts an optional reference year for repeatable tests. The default uses the year in India.
- Reject year zero and future years as plausibility checks. Keep leading zeros. No modern minimum year, checksum or restriction on all-zero registration or serial numbers is assumed.
- Definite errors override review warnings. Unknown jurisdiction or classification codes with the right letter count warrant review. An invalid row can contain malformed raw fields, so check its status before using the details.
- The checker cannot confirm issuance, registration, present listing, ownership or operational status.

## Evidence and limitations

- [SEBI-hosted prospectus, Servall Engineering Works, PDF p. 117](https://www.sebi.gov.in/sebi_data/attachdocs/1287469544689.pdf#page=117) identifies the Coimbatore registrar in Tamil Nadu alongside U52110TZ1989PTC002498. The 2025 Gazette below also contains TZ in U45400TZ2016OPC022403.
- [Annual Survey of Industries, sections 3.3.3–3.3.3.1, PDF pp. 24–25](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=24) and [FIU FINGate, pp. 70–71](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) describe the CIN layout. ASI describes FLC as a public foreign company incorporated in India. FIU describes a public financial lease company. FLC always warrants review. GAP and GAT use broad guarantee/association wording.
- [MCA incorporation FAQs, questions 4 and 14](https://mca.gov.in/content/dam/mca/pdf/SPICEplus-and-linked-filings-FAQs-V3-20230122.pdf) describe NIC 2008 while ASI refers to NIC 2004. Check five digits only.
- [MCA Section 25 list, entries 21 and 822](https://www.mca.gov.in/LLP/dca/RegulatoryRep/pdf/Section25_Companies.pdf) supports historical NPL, a 1915 year, leading zeros and Pune (PN). Gazette records include [OPC](https://egazette.gov.in/WriteReadData/2025/263351.pdf#page=107) and [PLN for a Nidhi company](https://egazette.gov.in/WriteReadData/2026/272398.pdf#page=126). PLN is an interpretation from records, not a claim of current Nidhi authorisation.
- [Exchange disclosure, pp. 2–3](https://nsearchives.nseindia.com/corporate/SGLTPL_28092026231009_Acquisition_Update-Subsidiary_intimation-28092026_final.pdf#page=3) shows both TG and TS. Retain historical OR, UR, DD and DN. The [merged UT](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1600363&lang=2&reg=48) does not imply a universal CIN rewrite. Do not infer an incorporation location from current boundaries.
- [Secondary jurisdiction guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) supplements company records, particularly for NL and SK. OD, UT and CG have weaker or conflicting support and always trigger review. The dictionaries are not exhaustive. Unknown well-formed codes also trigger review.
- [MCA 2009 LLP list](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf) and [2014 list, entries 287–290](https://www.mca.gov.in/Ministry/pdf/List_of_LLPs_2014.pdf) show the displayed three-letter, hyphen, four-digit series. FIU counts seven alphanumeric characters. FileSure's displayed format requires the ASCII hyphen. No state, year or listing information is inferred.

## Record availability

Reviewed 29 December 2026. The app uses the local dictionaries and structure evidence above. No master records are reproduced. The CIN guide uses an example published in the [issuer FAQ, question 10](https://www.infosys.com/investors/shareholder-services/faqs.html). AAA-1234 illustrates the FileSure format without claiming issuance.

| Evidence | Company | Domestic LLP |
| --- | --- | --- |
| A · Encoded | CIN, listing indicator, industry digits, jurisdiction code, incorporation year, classification code, registration number | LLPIN, alphabetic series and numeric sequence |
| B · Reference meaning | Listing label, jurisdiction and classification where mapped. GOI and SGC describe government company codes. PLC and PTC do not establish ownership. | No additional registration fields |
| C · Permitted record in this build | None | None |
| D · Unverified | Name, office address, current state, exact date, actual ownership or sub-category, registry status, current listing, industry description | Name, status, office, state, date, year and industry |

Listing and company classification do not apply to an LLP. Industry digits may span different NIC versions. No version or current activity is assumed. An inactive company can have a correctly structured CIN.

### Source checks

- [MCA](https://www.mca.gov.in/) and a historical LLP PDF returned HTTP 403 during direct checks. Historical examples linked above serve as reference evidence only. No current unrestricted record feed, file size or automated reuse grant was verified there.
- [MCA Corporate Data Management](https://mcacdm.nic.in/company-master-details) served both company and LLP tabs on the apex host. The www host failed TLS verification locally. The forms require human CAPTCHA entry and the export UI indicates CSV. For a manual check, open the appropriate tab, select the requested state and industry filters, enter the displayed CAPTCHA and use the export control. No challenge was automated. File sizes, actual headers, snapshot dates and completeness remain unknown.
- MCA’s [dataset inventory, entries 18 and 59](https://mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf) gives approximate volumes of 5,825,126 for company master and 1,201,082 for LLP master. These are inventory figures, not verified export row counts. The company inventory covers CIN, name, status, category, sub-category, class, listing, incorporation date, office, registrar and capital. It is marked CAT-1 open. The full LLP inventory includes LLPIN, name, incorporation, office, partners, contribution and status and is CAT-3 restricted. Public extracts may differ. The [dissemination framework](https://mcacdm.nic.in/docs/Data_Sharing_and_Dissemination_Framework.pdf) distinguishes open publications from controlled sharing. No blanket right to republish these exports in Git or on Vercel was established.
- MCA, 2024, [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data), [Open Government Data India](https://data.gov.in/catalog/company-master-data), published 24 April 2024, page updated 13 October 2026. The resource note gives a **3 November 2023** data cutoff despite monthly granularity. The catalog dates from September 2015. The resource lists `CIN`, `CompanyName`, `CompanyROCcode`, `CompanyCategory` and `CompanySubCategory`. Preview requires Company State Code. File size is NA. The direct resource shell displayed a sandbox notice, and the [webservice listing](https://data.gov.in/datasets_webservices/datasets/603037492) did not establish an exact CIN filter, working payload, download format or domestic LLP equivalent. The [key request page](https://data.gov.in/user/request-api) is account-oriented. No account or key was used.
- [Government Open Data License – India](https://data.gov.in/Godl) allows royalty-free use and republication of covered data with attribution including provider, dataset, version/date, source URL and licence. Exclusions include personal information. That licence does not automatically extend to every MCA portal export. No third-party mirror with independently established provenance and better coverage was selected.

For each record route, authentication for automated use, rate and free quotas, card requirements and sustainable free exact lookups remain unverified. Public metadata alone cannot establish those conditions. Manual export is optional for further investigation and would still require a rights and freshness review.

### Deployment decision

Use local decoding (A). Indexed files (B) need a permitted, maintainable snapshot. A function (C) requires a dependable source and would transmit identifiers. A database (D) would add hosting, refresh work and quota risk without resolving access. No backend, dataset, new dependency or paid service is involved. No identifiers leave the app for validation or profile expansion.

The [Vercel Hobby plan](https://vercel.com/docs/plans/hobby) includes 100 GB fast data transfer and is subject to [personal or non-commercial use terms](https://vercel.com/legal/terms). [Platform limits](https://vercel.com/docs/limits) include 100 MB of CLI source uploads on Hobby and a 45-minute build limit. The existing static build stays small. Local use has no hosting dependency. This assessment makes no guarantee about unlimited traffic, future provider terms or eligibility for commercial hosting.
