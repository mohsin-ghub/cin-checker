import { useState } from 'react'
import { classifications, jurisdictions, listing } from './core/reference'

const examples = {
  CIN: [
    ['L', '1', 'Listing status'],
    ['85110', '2–6', 'Industry code'],
    ['KA', '7–8', 'State or jurisdiction'],
    ['1981', '9–12', 'Incorporation year'],
    ['PLC', '13–15', 'Company classification'],
    ['013115', '16–21', 'Registration number'],
  ],
  LLPIN: [
    ['AAA', '1–3', 'Alphabetic prefix'],
    ['-', '4', 'Standard hyphen'],
    ['1234', '5–8', 'Four-digit sequence'],
  ],
} as const
const tabs = ['CIN', 'LLPIN'] as const

export function Education() {
  const [active, setActive] = useState<typeof tabs[number]>('CIN')
  return <section className="education" aria-labelledby="learn">
    <h2 id="learn">Understanding CIN &amp; LLPIN</h2>
    <p>Learn how Indian company and LLP identifiers work and what their characters mean.</p>
    <div role="tablist" aria-label="Identifier guide">
      {tabs.map(tab => <button key={tab} id={tab} role="tab" aria-selected={active === tab}
        aria-controls={tab + '-panel'} tabIndex={active === tab ? 0 : -1}
        onClick={() => setActive(tab)} onKeyDown={event => {
          const { key } = event
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return
          event.preventDefault()
          const next = key === 'Home' ? 'CIN' : key === 'End' ? 'LLPIN' : tab === 'CIN' ? 'LLPIN' : 'CIN'
          setActive(next)
          document.getElementById(next)?.focus()
        }}>{tab}</button>)}
    </div>
    {tabs.map(tab => <div key={tab} id={tab + '-panel'} role="tabpanel" aria-labelledby={tab}
      hidden={active !== tab} tabIndex={0}>
      {tab === 'CIN' ?
        <p>Indian companies receive a 21-character Corporate Identity Number (CIN) at incorporation.
          Use it to identify a company in filings and look up its registry records.</p> :
        <p>A limited liability partnership (LLP) is a business structure that generally limits its partners’ liability.
          A domestic LLP receives an eight-character LLP Identification Number (LLPIN) at registration.
          Use it to find the partnership in filings and registry records.</p>}
      <h3>Reading <code>{examples[tab].map(([part]) => part).join('')}</code></h3>
      <ol className="segments">
        {examples[tab].map(([part, position, label]) => <li key={position}>
          <code>{part}</code><strong>{label}</strong><span>Position {position}</span>
        </li>)}
      </ol>
      {tab === 'CIN' ? <>
        <p>L means {listing.L?.toLowerCase()} and U means {listing.U?.toLowerCase()}. Here, KA indicates {jurisdictions.KA}.
          The industry code alone cannot confirm the company’s current business.</p>
        <h3>Common company classifications</h3>
        <dl className="codes">
          {['PLC', 'PTC', 'OPC', 'GOI', 'SGC'].map(code =>
            <div key={code}><dt>{code}</dt><dd>{classifications[code]}</dd></div>)}
        </dl>
        <p>Public limited does not imply government ownership.</p>
      </> : <p>Unlike a CIN, an LLPIN does not encode a state, industry or incorporation year.
        Listing status does not apply to an LLP.</p>}
      <p className="caution">A valid format cannot prove that {tab === 'CIN' ? 'a company' : 'an LLP'} exists
        or remains active. Check registration records for its name, registered address and status.</p>
    </div>)}
  </section>
}
