import { useRef, useState } from 'react'
import { validateBatch } from './core/validate'
import { Icon } from './Icon'
import { Results } from './Results'

const sample = ['L17110MH1973PLC019786', 'AAA-1234', 'U72900KA2020PTC123456',
  'AAA1234', 'U12345ZZ2020PTC123456'].join('\n')

export function App() {
  const input = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState('')
  const [batch, setBatch] = useState<ReturnType<typeof validateBatch>>()
  const empty = batch?.summary.total === 0
  const summary = batch?.summary

  function edit(next: string) {
    setText(next)
    setBatch(undefined)
  }

  function check() {
    const checked = validateBatch(text)
    setBatch(checked)
    if (!checked.summary.total) input.current?.focus()
  }

  return <main>
    <header>
      <span className="logo"><Icon name="document" /></span>
      <h1>CIN &amp; LLPIN Checker</h1>
      <p>Check the format and decode the details of Indian company and LLP identifiers.</p>
    </header>
    <form onSubmit={event => { event.preventDefault(); check() }}>
      <div className="labelRow">
        <label htmlFor="ids">Enter identifiers</label>
        {!text.trim() && <button type="button" className="sample" onClick={() => {
          edit(sample)
          input.current?.focus()
        }}><Icon name="sample" />Try sample</button>}
      </div>
      <p id="hint">Paste one CIN or LLPIN per line.</p>
      <textarea id="ids" ref={input} rows={6} value={text} spellCheck={false}
        autoCorrect="off" autoComplete="off" autoCapitalize="off" wrap="off"
        placeholder={'L17110MH1973PLC019786\nAAA-1234'}
        aria-invalid={empty} aria-describedby={empty ? 'hint error' : 'hint'}
        onChange={event => edit(event.target.value)}
        onPaste={event => {
          const pasted = event.clipboardData.getData('text/plain')
          // Insert large batches in one operation, avoiding slow per-line browser editing.
          if (pasted.length < 50000) return
          event.preventDefault()
          const field = event.currentTarget
          field.setRangeText(pasted, field.selectionStart, field.selectionEnd, 'end')
          edit(field.value)
        }}
        onKeyDown={event => {
          if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault()
            check()
          }
        }} />
      {empty && <p className="invalid feedback" id="error" role="alert">
        <Icon name="invalid" />Enter at least one CIN or LLPIN to check.
      </p>}
      <div className="actions">
        <button className="primary"><Icon name="valid" />Check identifiers</button>
        <button type="button" onClick={() => { edit(''); input.current?.focus() }}>Clear</button>
        <small><kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>Enter</kbd> to check</small>
      </div>
      <div className="scope"><Icon name="lock" />
        <p>Checked locally in your browser. Registration is not verified against MCA records.</p>
      </div>
    </form>
    <div role="status" className="sr">{summary && summary.total > 0 &&
      `${summary.total} checked. ${summary.valid} valid, ${summary.invalid} invalid, ${summary.review} need review.`}</div>
    {batch && batch.summary.total > 0 ? <Results batch={batch} /> :
      <section className="guide" aria-label="Identifier formats">
        <div><Icon name="company" /><div><h2>CIN <span>21 characters</span></h2>
          <p>Corporate Identity Number</p><code>L17110MH1973PLC019786</code></div></div>
        <div><Icon name="partners" /><div><h2>LLPIN <span>8 characters</span></h2>
          <p>Limited Liability Partnership Identification Number</p><code>AAA-1234</code></div></div>
      </section>}
  </main>
}
