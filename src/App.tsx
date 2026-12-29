import { useRef, useState } from 'react'
import { validateBatch } from './core/validate'
import { Icon } from './Icon'
import { Education } from './Education'
import { Results } from './Results'

const sample = ['L17110MH1973PLC019786', 'AAA-1234', 'U72900KA2020PTC123456',
  'AAA1234', 'U12345ZZ2020PTC123456'].join('\n')

export function App() {
  const input = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState('')
  const redo = useRef('')
  const [batch, setBatch] = useState<ReturnType<typeof validateBatch>>()
  const [start, setStart] = useState(0)
  const empty = batch?.summary.total === 0
  const summary = batch?.summary

  function edit(next: string, inputType?: string) {
    // Chromium can emit an empty historyRedo after replacing all text with a
    // multiline paste. Keep only the value immediately preceding a native undo.
    if (inputType === 'historyRedo' && !next) next = redo.current
    redo.current = inputType === 'historyUndo' ? text : ''
    setText(next)
    setBatch(undefined)
  }

  function replaceInput(value: string) {
    edit(value)
    input.current?.focus()
  }

  function check() {
    const checked = validateBatch(text)
    setBatch(checked)
    setStart(0)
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
        {!text.trim() && <button type="button" className="sample" onClick={() => replaceInput(sample)}>
          <Icon name="sample" />Try sample</button>}
      </div>
      <p id="hint">Paste one CIN or LLPIN per line.</p>
      <textarea id="ids" ref={input} rows={6} value={text} spellCheck={false}
        autoCorrect="off" autoComplete="off" autoCapitalize="off" wrap="off"
        placeholder={'L17110MH1973PLC019786\nAAA-1234'}
        aria-invalid={empty} aria-describedby={empty ? 'hint error' : 'hint'}
        onChange={event => edit(event.target.value, (event.nativeEvent as InputEvent).inputType)}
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
        <button type="button" onClick={() => replaceInput('')}>Clear</button>
        <small><kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>Enter</kbd> to check</small>
      </div>
      <div className="scope"><Icon name="lock" />
        <p>This tool checks formats and encoded information in your browser. It does not verify registration with MCA.</p>
      </div>
    </form>
    <div role="status" className="sr">{summary && summary.total > 0 &&
      `${summary.total} checked. ${summary.valid} valid, ${summary.invalid} invalid, ${summary.review} need review, ${summary.duplicates} duplicates.`}</div>
    {batch && batch.summary.total > 0 ? <Results batch={batch} start={start} onPage={setStart} /> :
      <section className="guide" aria-label="Identifier formats">
        <div><Icon name="company" /><div><h2>CIN <span>21 characters</span></h2>
          <p>Corporate Identity Number</p><code>L17110MH1973PLC019786</code></div></div>
        <div><Icon name="partners" /><div><h2>LLPIN <span>8 characters</span></h2>
          <p>Limited Liability Partnership Identification Number</p><code>AAA-1234</code></div></div>
      </section>}
    <Education />
  </main>
}
