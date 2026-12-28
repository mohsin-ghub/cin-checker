import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { Results } from './Results'
import { validateBatch } from './core/validate'

function render(text: string) {
  return renderToStaticMarkup(<Results batch={validateBatch(text, 2026)} start={0} onPage={() => {}} />)
}

test('renders the three outcomes, physical lines and actionable feedback', () => {
  const html = render('L17110MH1973PLC019786\n\nAAA1234\nU12345ZZ2020PTC123456')
  for (const label of ['Valid format', 'Invalid format', 'Format valid — needs review',
    'Maharashtra', 'Missing LLPIN hyphen', 'Unrecognised jurisdiction', 'Line 4']) {
    expect(html).toContain(label)
  }
  expect(html).not.toContain('Line 2')
})

test('escapes markup and defers the full text of long entries', () => {
  const html = render('<script>alert(1)</script>\n' + 'x'.repeat(100000))
  expect(html).toContain('&lt;script&gt;')
  expect(html).not.toContain('<script>')
  expect(html).toContain('Full input')
  expect(html).not.toContain('x'.repeat(100))
})

test('the first page limits rows while the summary includes all entries', () => {
  const html = render('AAA-0001\n'.repeat(26))
  expect(html.match(/<tbody>/g)).toHaveLength(25)
  expect(html).toContain('26 Valid')
  expect(html).toContain('1–25 of 26')
  expect(html).toContain('Next')
})
