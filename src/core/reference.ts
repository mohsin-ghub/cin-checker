// See REFERENCES.md for sources and confidence decisions.
type Labels = Readonly<Record<string, string | undefined>>

export const listing: Labels = { L: 'Listed', U: 'Unlisted' }

export const jurisdictions: Labels = {
  AN: 'Andaman and Nicobar Islands', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh',
  AS: 'Assam', BR: 'Bihar', CH: 'Chandigarh', CT: 'Chhattisgarh',
  DD: 'Dadra and Nagar Haveli and Daman and Diu (Daman and Diu)',
  DN: 'Dadra and Nagar Haveli and Daman and Diu (Dadra and Nagar Haveli)',
  DL: 'Delhi', GA: 'Goa', GJ: 'Gujarat', HP: 'Himachal Pradesh', HR: 'Haryana',
  JH: 'Jharkhand', JK: 'Jammu and Kashmir', KA: 'Karnataka', KL: 'Kerala',
  LD: 'Lakshadweep', LH: 'Ladakh', MH: 'Maharashtra', ML: 'Meghalaya',
  MN: 'Manipur', MP: 'Madhya Pradesh', MZ: 'Mizoram', NL: 'Nagaland',
  OR: 'Odisha', PB: 'Punjab', PN: 'Maharashtra (Pune jurisdiction)',
  PY: 'Puducherry', RJ: 'Rajasthan', SK: 'Sikkim',
  TG: 'Telangana', TS: 'Telangana', TN: 'Tamil Nadu', TR: 'Tripura',
  TZ: 'Tamil Nadu (Coimbatore jurisdiction)',
  UP: 'Uttar Pradesh', UR: 'Uttarakhand', WB: 'West Bengal',
}

export const provisional: Labels = {
  OD: 'Odisha', UT: 'Uttarakhand', CG: 'Chhattisgarh',
}

export const classifications: Labels = {
  PLC: 'Public limited company',
  PTC: 'Private limited company',
  OPC: 'One Person Company',
  GOI: 'Central government company',
  SGC: 'State government company',
  NPL: 'Non-profit company (Section 8 or former Section 25)',
  FTC: 'Private limited subsidiary of a foreign company',
  FLC: 'Public company, possibly foreign-owned (definitions differ)',
  ULL: 'Public company with unlimited liability',
  ULT: 'Private company with unlimited liability',
  GAP: 'Public guarantee or association company',
  GAT: 'Private guarantee or association company',
  PLN: 'Nidhi company',
}
