import { describe, expect, test, vi } from 'vitest'
import { validateBatch } from './validate.ts'

function check(input: string) {
  const { results } = validateBatch(input, 2026)
  expect(results).toHaveLength(1)
  return results[0]!
}

const sample = 'L17110MH1973PLC019786'

describe('Assignment', () => {
  test('complete company interpretation', () => {
    expect(check(sample)).toEqual({
      line: 1, original: sample, normalized: sample, status: 'valid', errors: [], warnings: [],
      details: {
        entity: 'Company', listingCode: 'L', listingStatus: 'Listed', industryCode: '17110',
        jurisdictionCode: 'MH', jurisdiction: 'Maharashtra', incorporationYear: '1973',
        classificationCode: 'PLC', companyType: 'Public limited company', registrationNumber: '019786',
      },
    })
  })
  test('only encoded LLP fields', () => {
    expect(check('AAA-1234')).toEqual({
      line: 1, original: 'AAA-1234', normalized: 'AAA-1234', status: 'valid', errors: [], warnings: [],
      details: { entity: 'LLP', series: 'AAA', serial: '1234' },
    })
  })
})

describe('CIN', () => {
  test.each([
    ['AN', 'Andaman and Nicobar Islands'], ['AP', 'Andhra Pradesh'], ['AR', 'Arunachal Pradesh'],
    ['AS', 'Assam'], ['BR', 'Bihar'], ['CH', 'Chandigarh'], ['GA', 'Goa'], ['GJ', 'Gujarat'],
    ['HP', 'Himachal Pradesh'], ['HR', 'Haryana'], ['JH', 'Jharkhand'], ['JK', 'Jammu and Kashmir'],
    ['KL', 'Kerala'], ['ML', 'Meghalaya'], ['MN', 'Manipur'], ['MP', 'Madhya Pradesh'],
    ['MZ', 'Mizoram'], ['NL', 'Nagaland'], ['PB', 'Punjab'], ['RJ', 'Rajasthan'], ['SK', 'Sikkim'],
    ['TN', 'Tamil Nadu'], ['TR', 'Tripura'], ['UP', 'Uttar Pradesh'], ['WB', 'West Bengal'],
  ])('decodes %s with a leading-zero serial', (code, jurisdiction) => {
    expect(check(`U12345${code}2020PTC000001`)).toMatchObject({
      status: 'valid', details: { jurisdictionCode: code, jurisdiction, registrationNumber: '000001' },
    })
  })
  test.each([
    ['PTC', 'Private limited company'], ['OPC', 'One Person Company'],
    ['GOI', 'Central government company'], ['SGC', 'State government company'],
    ['NPL', 'Non-profit company (Section 8 or former Section 25)'],
    ['FTC', 'Private limited subsidiary of a foreign company'],
    ['ULL', 'Public company with unlimited liability'], ['ULT', 'Private company with unlimited liability'],
    ['GAP', 'Public guarantee or association company'], ['GAT', 'Private guarantee or association company'],
    ['PLN', 'Nidhi company'], ['PLC', 'Public limited company'],
  ])('%s classification', (code, companyType) => {
    expect(check(`U00001KA1915${code}000000`)).toMatchObject({
      status: 'valid', details: { listingStatus: 'Unlisted', industryCode: '00001',
        classificationCode: code, companyType, registrationNumber: '000000' },
    })
  })
  test('qualified FLC meaning', () => {
    const result = check('U12345MH2020FLC000001')
    expect(result.status).toBe('review')
    expect(result.details).toMatchObject({ companyType: expect.stringContaining('possibly') })
    expect(result.warnings[0]).toMatch(/FLC.*conflicting/)
  })
  test.each([
    ['PN', 'Maharashtra (Pune jurisdiction)'], ['CT', 'Chhattisgarh'], ['TG', 'Telangana'],
    ['TZ', 'Tamil Nadu (Coimbatore jurisdiction)'],
    ['TS', 'Telangana'], ['LH', 'Ladakh'], ['KA', 'Karnataka'], ['DL', 'Delhi'],
    ['OR', 'Odisha'], ['UR', 'Uttarakhand'], ['PY', 'Puducherry'], ['LD', 'Lakshadweep'],
    ['DD', 'Dadra and Nagar Haveli and Daman and Diu (Daman and Diu)'],
    ['DN', 'Dadra and Nagar Haveli and Daman and Diu (Dadra and Nagar Haveli)'],
  ])('jurisdiction %s', (code, jurisdiction) => {
    expect(check(`U99999${code}2005NPL020885`)).toMatchObject({
      status: 'valid', details: { jurisdiction, jurisdictionCode: code },
    })
  })
  test.each([['OD', 'Odisha'], ['UT', 'Uttarakhand'], ['CG', 'Chhattisgarh']])(
    'provisional %s', (code, jurisdiction) => {
      const result = check(`U12345${code}2020PLC000001`)
      expect(result).toMatchObject({ status: 'review', details: { jurisdiction }, errors: [] })
      expect(result.warnings[0]).toContain('provisional')
    })
  test('unknown codes retain raw values', () => {
    const result = check('U12345ZZ2020XYZ123456')
    expect(result).toMatchObject({ status: 'review', errors: [],
      details: { jurisdictionCode: 'ZZ', classificationCode: 'XYZ', jurisdiction: undefined, companyType: undefined } })
    expect(result.warnings).toEqual([expect.stringContaining('ZZ'), expect.stringContaining('XYZ')])
  })
  test.each([
    ['X17110MH1973PLC019786', /must begin with L or U/], ['117110MH1973PLC019786', /must begin with L or U/],
    ['L1711OMH1973PLC019786', /industry code/], ['L17110M11973PLC019786', /state code/],
    ['L17110MH19A3PLC019786', /year/], ['L17110MH0000PLC019786', /0000/],
    ['L17110MH2027PLC019786', /future.*2026/], ['L17110MH1973P1C019786', /company type code/],
    ['L17110MH1973PLC01978I', /registration number/], ['L1711MH1973PLC019786', /21.*20/],
    [sample + '0', /21.*22/],
  ] as const)('specific error for %s', (input, reason) => {
    expect(check(input)).toMatchObject({ status: 'invalid', errors: [expect.stringMatching(reason)], warnings: [] })
  })
  test('inclusive year boundary and no arbitrary lower limit', () => {
    expect(check('U12345MH0001PLC000001').status).toBe('valid')
    expect(check('U12345MH2026PLC000001').status).toBe('valid')
    expect(validateBatch(sample, 1972).summary.invalid).toBe(1)
  })
  test('default year rolls over at midnight in India', () => {
    const input = 'U12345MH2030PLC123456'
    vi.useFakeTimers()
    try {
      vi.setSystemTime(new Date('2029-12-31T18:29:59Z'))
      expect(validateBatch(input).summary.invalid).toBe(1)
      vi.setSystemTime(new Date('2029-12-31T18:30:00Z'))
      expect(validateBatch(input).summary.valid).toBe(1)
    } finally {
      vi.useRealTimers()
    }
  })
  test('independent errors take precedence over both warnings', () => {
    const result = check('X12A45ZZ0000XYZ12B456')
    expect(result.status).toBe('invalid')
    expect(result.errors).toHaveLength(4)
    expect(result.warnings).toHaveLength(2)
  })
})

describe('LLPIN', () => {
  test.each(['0001', '0000', '9999'])('preserves %s', serial => {
    expect(check('AAC-' + serial)).toMatchObject({ status: 'valid', details: { series: 'AAC', serial } })
  })
  test.each([
    ['AAA1234', /Add a hyphen.*AAA-1234/], ['AAA/1234', /hyphen/], ['AAA–1234', /hyphen/],
    ['AAA‑1234', /hyphen/], ['AAA—1234', /hyphen/], ['AAA−1234', /hyphen/],
    ['AA-1234', /three letters/], ['AAAA-1234', /three letters/], ['AA-12345', /before the hyphen/],
    ['AAA-123', /four digits after the hyphen/], ['AAA-12345', /four digits after the hyphen/],
    ['AA1-1234', /three letters/], ['AAA-123O', /four digits/], ['AAA--1234', /hyphen/],
  ] as const)('explains %s', (input, reason) => {
    expect(check(input)).toMatchObject({ status: 'invalid', errors: [expect.stringMatching(reason)] })
  })
})

describe('Normalization', () => {
  test('points to the inserted space rather than guessing shifted fields', () => {
    expect(check('L17110 MH1973PLC019786').errors).toEqual(['Remove the extra space inside the identifier on line 1.'])
  })
  test('preserves original spaces and case', () => {
    const original = ' \t l17110mH1973Plc019786\u00a0'
    expect(check(original)).toMatchObject({ original, normalized: sample, status: 'valid' })
  })
  test.each(['AAA -1234', 'AAA- 1234', 'AA\tA-1234', 'L17110 MH1973PLC019786',
    'AAı-1234', 'AAſ-1234', 'Aß-1234', 'ΑAA-1234', 'AAA-１２３４', 'AAA-१२३४',
    'AA\u200bA-1234', 'A\ufeffAA-1234', 'AAA-1234.', 'L17110МH1973PLC019786'])(
    'does not silently repair %s', input => {
      expect(check(input)).toMatchObject({ status: 'invalid', normalized: input })
    })
  test.each(['AAA-1234 BBB-5678', sample + ',AAA-1234', 'AAA-1234\t' + sample, sample + sample])(
    'detects two identifiers in %s', input => {
      expect(check(input).errors).toEqual([expect.stringContaining('each CIN or LLPIN on a separate line')])
    })
})

describe('Batch', () => {
  test.each(['', '  \t\r\n \n'])('empty %j', input => {
    expect(validateBatch(input)).toEqual({ results: [], summary: { total: 0, valid: 0, invalid: 0, review: 0, duplicates: 0 } })
  })
  test('physical lines, order, duplicates and exclusive counts', () => {
    const batch = validateBatch('\nAaA-1234\r\n \rBAD\rAaA-1234\nU12345ZZ2020XYZ123456\nU12345ZZ0000XYZ123456', 2026)
    expect(batch.results.map(r => [r.line, r.normalized, r.status])).toEqual([
      [2, 'AAA-1234', 'valid'], [4, 'BAD', 'invalid'], [5, 'AAA-1234', 'valid'],
      [6, 'U12345ZZ2020XYZ123456', 'review'], [7, 'U12345ZZ0000XYZ123456', 'invalid'],
    ])
    expect(batch.summary).toEqual({ total: 5, valid: 1, invalid: 2, review: 1, duplicates: 1 })
  })
  test('10,000 rows', () => {
    expect(validateBatch((sample + '\nAAA-0000\n???\nU12345ZZ2020PTC123456\n').repeat(2500), 2026).summary)
      .toEqual({ total: 10000, valid: 2, invalid: 1, review: 1, duplicates: 9996 })
  })
  test('100k characters do not interrupt the next line', () => {
    const { results } = validateBatch('x'.repeat(100000) + '\nAAA-1234')
    expect(results[0]?.errors[0]).toContain('too long')
    expect(results[1]?.status).toBe('valid')
  })
})

describe('Robustness', () => {
  test.each(['987-654-3210', '123-4567', '9876543210', '123456789012345678901'])(
    'numeric text %s does not imply an LLP', value => {
      expect(check(value)).toMatchObject({
        status: 'invalid', details: { entity: 'Unknown' }, errors: [expect.stringContaining('CIN or an LLPIN')],
      })
    })
  test('paste mistakes are isolated and meaningful characters are preserved', () => {
    const mistakes = ['AAA-1234;BBB-4567', 'abc@example.com', 'AA1-1234', 'AA\u00a0A-1234',
      'AAA-12O4', 'AAA-1234,', 'AAA-1234💡', 'U12345MH2020GO1000001', 'AAA\u200b-1234']
    const batch = validateBatch(['\t' + sample, ...mistakes, 'aaa-1234\t'].join('\r\n\n\n'))
    expect(batch.summary).toEqual({ total: 11, valid: 2, invalid: 9, review: 0, duplicates: 0 })
    expect(batch.results.slice(1, -1).map(row => row.original)).toEqual(mistakes)
    expect(batch.results[1]?.errors).toEqual(['Line 4 contains multiple identifiers. Enter each CIN or LLPIN on a separate line.'])
    expect(batch.results.at(-1)).toMatchObject({ line: 31, normalized: 'AAA-1234', status: 'valid' })
  })
  test('punctuation does not mask independent issues in an aligned CIN', () => {
    const result = check('U12!45ZZ0000XYZ12B456')
    expect(result.errors).toContainEqual(expect.stringContaining('0000'))
    expect(result.warnings).toHaveLength(2)
  })
  test('random numbers do not identify a company', () => {
    expect(check('123456789012345678901').details.entity).toBe('Unknown')
  })
  test.each(['<script>alert(1)</script>', '\ud800', '💡', '\0', 'some random text', 'ABCDEFGHIJKLMNOPQRSTU'])(
    'isolates %j deterministically', input => {
      const batch = input + '\n' + sample
      const first = validateBatch(batch, 2026)
      expect(first).toEqual(validateBatch(batch, 2026))
      expect(first.results[0]).toMatchObject({ original: input, status: 'invalid', details: { entity: 'Unknown' } })
      expect(first.results[1]?.status).toBe('valid')
    })
})
