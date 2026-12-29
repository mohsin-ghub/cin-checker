import { useRef, useState } from 'react'
import { type Result, type Summary } from './core/types'
import { Icon } from './Icon'
import { Badge, Copy, Profile } from './Profile'

const size = 25
const headings = ['Line', 'Identifier', 'Status', 'Entity', 'Listing', 'Jurisdiction', 'Year', 'Company type']

function FullInput({ original }: { original: string }) {
  const [open, setOpen] = useState(false)
  return <details onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>Full input</summary>
    {open && <pre tabIndex={0}>{original}</pre>}
  </details>
}

function Row({ result, single }: { result: Result, single: boolean }) {
  const [open, setOpen] = useState(false)
  const { details, status, normalized, original, errors, warnings, line, duplicateOf } = result
  const company = details.entity === 'Company' ? details : undefined
  const llp = details.entity === 'LLP'
  const display = status === 'invalid' ? original : normalized
  const messages = [...errors, ...warnings]
  const profile = status !== 'invalid' && details.entity !== 'Unknown' ? details : undefined
  return <tbody>
    {single && profile ? <tr><td colSpan={8} className="single">
      <span className="line">Line {line}</span>
      <Profile details={profile} single={result} />
    </td></tr> : <tr>
      <th scope="row">Line {line}</th>
      <td className="identifier"><bdi>{display.length <= 64 ? display : display.slice(0, 60) + '…'}</bdi>
        {display.length > 64 && <FullInput original={original} />}
        {profile && <div className="rowActions">
          <Copy result={result} />
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Hide' : 'View'} details<span className="sr"> on line {line}</span>
          </button>
        </div>}
      </td>
      <td aria-describedby={messages.length ? `feedback-${line}` : undefined}>
        {duplicateOf && <span className="badge duplicate">Duplicate of line {duplicateOf}</span>}
        <Badge status={status} />
      </td>
      <td data-label="Entity">{details.entity}</td>
      {llp ? <td colSpan={4} className="note">State and year aren’t encoded. Listing and company type don’t apply.</td> :
        !company || status === 'invalid' ? <td colSpan={4} className="note">Details unavailable</td> : <>
          <td data-label="Listing">{company.listingStatus}</td>
          <td data-label="Jurisdiction">{company.jurisdiction ?? company.jurisdictionCode}</td>
          <td data-label="Year">{company.incorporationYear}</td>
          <td data-label="Company type">{company.companyType ?? company.classificationCode}</td>
        </>}
    </tr>}
    {messages.length > 0 && <tr><td colSpan={8} className="messages" id={`feedback-${line}`}>
      {messages.map((message, index) => {
        const kind = index < errors.length ? 'invalid' : 'review'
        return <p key={message} className={kind}><Icon name={kind} />{message}</p>
      })}
    </td></tr>}
    {profile && open && <tr><td colSpan={8} className="expanded">
      <Profile details={profile} />
    </td></tr>}
  </tbody>
}

type ResultsProps = {
  batch: { results: Result[], summary: Summary }
  start: number
  onPage: (start: number) => void
}

export function Results({ batch, start, onPage }: ResultsProps) {
  const { results, summary } = batch
  const title = useRef<HTMLHeadingElement>(null)
  const end = Math.min(start + size, summary.total)
  function navigate(next: number) {
    onPage(next)
    title.current?.focus()
    title.current?.scrollIntoView({ block: 'start' })
  }
  return <section className="results" aria-labelledby="resultTitle">
    <h2 id="resultTitle" tabIndex={-1} ref={title}>Results</h2>
    <div className="counts">
      <span><strong>{summary.total}</strong> Total checked</span>
      <span className="valid"><Icon name="valid" />{summary.valid} Valid</span>
      <span className="invalid"><Icon name="invalid" />{summary.invalid} Invalid</span>
      <span className="review"><Icon name="review" />{summary.review} Needs review</span>
      <span className="duplicate"><Icon name="duplicate" />{summary.duplicates} Duplicates</span>
    </div>
    <table className={summary.total === 1 && results[0]?.status !== 'invalid' ? 'solo' : undefined} aria-label="Identifier check results">
      <thead><tr>{headings.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
      {results.slice(start, end).map(result => <Row single={summary.total === 1} result={result} key={result.line} />)}
    </table>
    {summary.total > size && <nav aria-label="Results pages">
      <button disabled={!start} onClick={() => navigate(start - size)}>Previous</button>
      <span aria-live="polite">{start + 1}–{end} of {summary.total}</span>
      <button disabled={end === summary.total} onClick={() => navigate(end)}>Next</button>
    </nav>}
  </section>
}
