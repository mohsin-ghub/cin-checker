import { expect, test } from 'vitest'
import { validateBatch } from './validate.ts'

const cin = 'L17110MH1973PLC019786'
const llp = 'AAA-1234'
const review = 'U12345ZZ2020PTC123456'

test('physical line references survive mixed endings, blanks, errors and repeated reviews', () => {
  const text = `\n ${llp}\r\naaa-1234\r\n\rAAA1234\n aaa1234 \n${review}\n${review.toLowerCase()}\nAAA-1234\nAAA-12 34`
  const { results, summary } = validateBatch(text)
  expect(results.map(r => [r.line, r.duplicateOf])).toEqual([
    [2, undefined], [3, 2], [5, undefined], [6, 5], [7, undefined], [8, 7], [9, 2], [10, undefined],
  ])
  expect(summary).toEqual({ total: 8, valid: 1, invalid: 2, review: 1, duplicates: 4 })
  expect(results[3]).toMatchObject({ original: ' aaa1234 ', status: 'invalid',
    errors: ['Add a hyphen after the first three letters on line 6. Example: AAA-1234.'] })
  expect(results[5]).toMatchObject({ status: 'review',
    warnings: ['The state code ZZ on line 8 is not recognized. Please check it.'] })
  expect(validateBatch(llp).summary.duplicates).toBe(0)
})

test('a repeated batch retains a single first occurrence and all 10,000 rows', () => {
  const { results, summary } = validateBatch((cin + '\n').repeat(10000))
  expect(summary).toEqual({ total: 10000, valid: 1, invalid: 0, review: 0, duplicates: 9999 })
  expect(results).toHaveLength(10000)
  expect(results.slice(1).every(row => row.duplicateOf === 1 && row.status === 'valid')).toBe(true)
})

test('copy mistakes get one specific correction without guessing a replacement', () => {
  const cases: [string, RegExp][] = [
    ['AAA-1234,', /comma \(,\) at the end/], [cin + '.', /full stop \(\.\) at the end/],
    ['AAA-12@4', /\(@\).*number section.*correct digit/], ['AAA_1234', /underscore.*hyphen/],
    ['AAA/1234', /slash.*hyphen/], ['AAA--1234', /only one hyphen/],
    ['AAA- 1234', /extra space inside the LLPIN/], ['AA  A-1234', /spaces inside/],
    ['AA\tA-1234', /tab/], ['AAA-1234\tPaid', /extra column/], [cin + ',Company', /extra column/],
    ['• ' + llp, /bullet/], ['“AAA-1234”', /quotation marks/], ['AA\u200fA-1234', /hidden character/],
    ['AAA-12O4', /letter O should be 0/], ['L17110MH1973PLC01978I', /letter I should be 1/],
    ['AAA-1234-', /extra hyphen/], ['AAA-1234...', /extra symbols/],
    ['AAA-1234\u2028BBB-5678', /separate line/], ['AAA-12💡4', /number section/],
  ]
  for (const [input, reason] of cases) {
    const row = validateBatch('\n\n' + input).results[0]!
    expect(row, input).toMatchObject({ original: input, status: 'invalid', errors: [expect.stringMatching(reason)] })
    expect(row.errors[0]).toMatch(/line 3/i)
  }
})

test('deterministic edits at every boundary preserve row identity and produce plain feedback', () => {
  const edits = new Map<string, 'valid' | 'invalid' | 'review'>()
  const punctuation = Array.from(`.,;:'"[](){}_/\\@#!?*+=$₹€•💡–—−‑`)
  for (const id of [cin, llp]) {
    for (let i = 0; i <= id.length; i++) {
      const left = id.slice(0, i)
      const right = id.slice(i)
      for (const char of [...punctuation, '0', 'A', '-', '\u200b', '\u2060', '\t', ' ', '\u00a0']) {
        const edgeSpace = (i === 0 || i === id.length) && !char.trim()
        edits.set(left + char + right, edgeSpace ? 'valid' : 'invalid')
      }
      if (right) {
        edits.set(left + right.slice(1), 'invalid')
        edits.set(left + (/^\d/.test(right) ? 'A' : '0') + right.slice(1), 'invalid')
        edits.set(left.toLowerCase() + right, 'valid')
      }
    }
  }
  edits.set('AAA-1235', 'valid')
  edits.set(review, 'review')
  edits.set('X12A45ZZ0000XYZ12B456', 'invalid')
  const inputs = [...edits.keys()]
  const text = inputs.join('\r\n\n')
  const batch = validateBatch(text, 2026)
  expect(batch).toEqual(validateBatch(text, 2026))
  expect(batch.results).toHaveLength(inputs.length)
  const seen = new Map<string, number>()
  for (const [index, row] of batch.results.entries()) {
    const input = inputs[index]!
    const key = input.trim().toUpperCase()
    expect(row.original).toBe(input)
    expect(row.line).toBe(index * 2 + 1)
    expect(row.status, input).toBe(edits.get(input))
    expect(row.duplicateOf).toBe(seen.get(key))
    if (!seen.has(key)) seen.set(key, row.line)
    if (row.status === 'invalid') expect(row.errors.length).toBeGreaterThan(0)
    if (row.status === 'review') expect(row.warnings.length).toBeGreaterThan(0)
    for (const message of [...row.errors, ...row.warnings]) {
      expect(message).toMatch(new RegExp(`line ${row.line}\\b`, 'i'))
      expect(message).not.toMatch(/U\+[0-9A-F]|ASCII|position|\{line\}|exception/i)
      expect(message.length).toBeLessThan(180)
    }
  }
  const { total, valid, invalid, review: uncertain, duplicates } = batch.summary
  expect(total).toBe(valid + invalid + uncertain + duplicates)
  expect(duplicates).toBe(inputs.length - seen.size)
})
