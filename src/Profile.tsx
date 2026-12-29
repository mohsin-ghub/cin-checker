import { useEffect, useRef, useState } from 'react'
import { statusLabels, type Details, type Result } from './core/types'
import { Icon } from './Icon'

type Known = Exclude<Details, { entity: 'Unknown' }>

export function Badge({ status }: Pick<Result, 'status'>) {
  return <span className={`badge ${status}`}><Icon name={status} />{statusLabels[status]}</span>
}

export function Copy({ result }: { result: Result }) {
  const [feedback, setFeedback] = useState('')
  const pending = useRef(false)
  useEffect(() => {
    if (!feedback) return
    const timer = window.setTimeout(() => setFeedback(''), 2500)
    return () => window.clearTimeout(timer)
  }, [feedback])

  async function copy() {
    if (pending.current) return
    pending.current = true
    setFeedback('')
    try {
      await navigator.clipboard.writeText(result.normalized)
      setFeedback('Copied')
    } catch {
      setFeedback('Copy failed. Select the identifier and copy manually.')
    } finally {
      pending.current = false
    }
  }

  const label = result.details.entity === 'Company' ? 'Copy CIN' : 'Copy LLPIN'
  return <>
    <button type="button" className="copy" data-copy={label} onClick={copy}>
      <span>{feedback === 'Copied' ? feedback : label}</span><span className="sr"> on line {result.line}</span>
    </button>
    <span aria-live="polite" className={feedback && feedback !== 'Copied' ? 'copyError invalid' : 'sr'}>
      {feedback}
    </span>
  </>
}

function decoded(code: string, label?: string) {
  return label ? `${label} (${code})` : code
}

export function Profile({ details, single }: { details: Known, single?: Result }) {
  const company = details.entity === 'Company'
  return <section className="profile">
    <div className="profileHeading">
      <h3>{details.entity} details</h3>
      {single && <Badge status={single.status} />}
      <span>Registration status unverified</span>
    </div>
    {single && <div className="idBar"><bdi>{single.normalized}</bdi><Copy result={single} /></div>}
    <dl>
      <div><dt>Entity type</dt><dd>{details.entity}</dd></div>
      {company ? <>
        <div><dt>Listing status</dt><dd>{decoded(details.listingCode, details.listingStatus)}</dd></div>
        <div><dt>Company classification</dt><dd>{decoded(details.classificationCode, details.companyType)}</dd></div>
        <div><dt>State or jurisdiction</dt><dd>{decoded(details.jurisdictionCode, details.jurisdiction)}</dd></div>
        <div><dt>Incorporation year</dt><dd>{details.incorporationYear}</dd></div>
        <div><dt>Registration number</dt><dd>{details.registrationNumber}</dd></div>
        <div><dt>Industry code</dt><dd>{details.industryCode}</dd></div>
      </> : <>
        <div><dt>Alphabetic prefix</dt><dd>{details.series}</dd></div>
        <div><dt>Numeric sequence</dt><dd>{details.serial}</dd></div>
      </>}
    </dl>
    <p>{company
      ? 'Decoded from the CIN using local reference tables. Industry codes vary by classification version and may not reflect current operations.'
      : 'Decoded from the LLPIN. State, incorporation year and industry require LLP records. Listing and company type don’t apply.'}
      {' '}Check MCA records for the registered name, address and current status.</p>
  </section>
}
