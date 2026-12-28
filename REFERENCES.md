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
