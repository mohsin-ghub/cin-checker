import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { Education } from './Education'
import { classifications } from './core/reference'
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

test('company profile preserves codes and separates registration from format', () => {
  const html = render(' l85110ka1981plc013115 ')
  for (const value of ['Company details', 'L85110KA1981PLC013115', 'Copy CIN', 'Valid format',
    'Registration status unverified', 'Public limited company (PLC)', 'Karnataka (KA)',
    '>85110<', '>013115<', 'local reference tables']) expect(html).toContain(value)
  expect(html).not.toMatch(/government|Active|Infosys|health|snapshot|View details/i)
})

test.each(['GOI', 'SGC'])('government classification %s is limited to the encoded type', code => {
  expect(render('U11111MH2000' + code + '000001')).toContain('government company (' + code + ')')
})

test('unknown labels retain raw codes with warnings', () => {
  const html = render('U00000ZZ2000XYZ000000')
  expect(html).toContain('needs review')
  expect(html).toContain('>ZZ<')
  expect(html).toContain('>XYZ<')
  expect(html).not.toMatch(/undefined|government|Active/)
})

test('LLP profile only decodes the series and serial', () => {
  const html = render('abc-0007')
  for (const label of ['LLP details', 'Copy LLPIN', '>ABC<', '>0007<', 'Registration status unverified'])
    expect(html).toContain(label)
  expect(html).not.toMatch(/<dt>(Listing|Company|State|Industry|Incorporation)/)
})

test('invalid entries retain specific errors without offering a profile or copy', () => {
  const html = render('AAA1234')
  expect(html).toContain('Missing LLPIN hyphen')
  expect(html).not.toMatch(/Copy|View details|LLP details/)
})

test('duplicates have separate actions and no eager profiles', () => {
  const html = render('ABC-0001\nABC-0001')
  expect(html.match(/View details/g)).toHaveLength(2)
  expect(html.match(/>Copy LLPIN</g)).toHaveLength(2)
  expect(html).not.toContain('LLP details')
})

test('guide examples validate and the code glossary shares the engine labels', () => {
  const html = renderToStaticMarkup(<Education />)
  for (const example of ['L85110KA1981PLC013115', 'AAA-1234']) {
    expect(html).toContain(example)
    expect(validateBatch(example).summary.valid).toBe(1)
  }
  for (const code of ['PLC', 'PTC', 'OPC', 'SGC', 'GOI']) {
    expect(html).toContain(`<dt>${code}</dt><dd>${classifications[code]}</dd>`)
  }
})
