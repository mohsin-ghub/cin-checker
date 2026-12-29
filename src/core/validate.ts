import { readCin } from './cin.ts'
import { pasteIssue } from './feedback.ts'
import { readLlpin } from './llpin.ts'
import type { Details, Result, Summary } from './types.ts'

const indiaYear = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', year: 'numeric' })

function interpret(value: string, year: number, errors: string[], warnings: string[]): Details {
  const unknown = { entity: 'Unknown' } as const
  const issue = pasteIssue(value)
  // A damaged prefix can still leave the middle or end of a CIN recognisable.
  const looksLikeCin = value.length >= 12 && value.length <= 64 && (
    /^[LU][0-9]{4}/.test(value) ||
    /[A-Z]{2}[0-9]{4}[A-Z]{3}/.test(value.slice(5, 16)) ||
    /[A-Z]{3}[0-9]{5,6}$/.test(value)
  )
  // Aligned fields can be checked independently, even with a mistyped symbol.
  if (looksLikeCin && value.length === 21 && !/[\s\p{C}\p{M}]/u.test(value) && [...value].length === 21) {
    return readCin(value, year, errors, warnings)
  }
  if (issue) {
    errors.push(issue)
  } else if (looksLikeCin) {
    errors.push(`The CIN on line {line} must contain 21 characters. You entered ${value.length}.`)
  } else if (/[A-Z]/.test(value) && (
    /^[A-Z0-9]{1,5}-/.test(value) || /^[A-Z]{3}[0-9]{3,5}$/.test(value) ||
    /^[A-Z]{3}.[0-9]{4}$/.test(value)
  )) {
    return readLlpin(value, errors)
  } else {
    errors.push('Enter a 21-character CIN or an LLPIN such as AAA-1234 on line {line}.')
  }
  return unknown
}

export function validateBatch(input: string, year = Number(indiaYear.format(new Date()))) {
  const results: Result[] = []
  const summary: Summary = { total: 0, valid: 0, invalid: 0, review: 0, duplicates: 0 }
  const first = new Map<string, Pick<Result, 'line' | 'details' | 'errors' | 'warnings'>>()
  const lines = input.split(/\r\n?|\n/)
  for (const [index, original] of lines.entries()) {
    const trimmed = original.trim()
    if (!trimmed) continue
    // Unicode uppercasing can turn unsupported characters such as dotless ı into ASCII.
    const normalized = /\P{ASCII}/u.test(trimmed)
      ? trimmed.replace(/[a-z]+/g, letters => letters.toUpperCase())
      : trimmed.toUpperCase()
    const line = index + 1
    let entry = first.get(normalized)
    const duplicateOf = entry?.line
    if (!entry) {
      const errors: string[] = []
      const warnings: string[] = []
      const details = interpret(normalized, year, errors, warnings)
      entry = { line, details, errors, warnings }
      first.set(normalized, entry)
    }
    // Cache the diagnosis, then address each correction to its actual input line.
    const locate = (message: string) => message.replace('{line}', String(line))
    const errors = entry.errors.map(locate)
    const warnings = entry.warnings.map(locate)
    const status = errors.length ? 'invalid' : warnings.length ? 'review' : 'valid'
    results.push({ original, normalized, line, duplicateOf, status, details: entry.details, errors, warnings })
    summary.total++
    summary[duplicateOf ? 'duplicates' : status]++
  }
  return { results, summary }
}
