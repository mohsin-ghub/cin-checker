import { readCin } from './cin.ts'
import { readLlpin } from './llpin.ts'
import type { Details, Result, Summary } from './types.ts'

const indiaYear = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', year: 'numeric' })

function interpret(value: string, year: number, errors: string[], warnings: string[]): Details {
  const unknown = { entity: 'Unknown' } as const
  // Detect a second identifier before treating separators as stray characters.
  const first = value.match(/^(?:[A-Z]{3}-?[0-9]{4}|[A-Z][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6})/)
  if (first && /^[\s,;|]*(?:[A-Z]{3}-?[0-9]{4}|[A-Z][0-9]{5})/.test(value.slice(first[0].length))) {
    errors.push('Enter one identifier per line.')
    return unknown
  }
  // Skip character-by-character diagnostics beyond a single extra character.
  if (value.length > 22) {
    errors.push(`Entry too long (${value.length} characters). Expected a 21-character CIN or an 8-character LLPIN.`)
    return unknown
  }

  // A damaged prefix can still leave the middle or end of a CIN recognisable.
  const looksLikeCin = value.length >= 12 && (
    /^[LU][0-9]{4}/.test(value) ||
    /[A-Z]{2}[0-9]{4}[A-Z]{3}/.test(value.slice(5, 16)) ||
    /[A-Z]{3}[0-9]{5,6}$/.test(value)
  )
  const unexpected = value.search(/[^A-Z0-9-]/)
  if (unexpected >= 0) {
    const char = value.charAt(unexpected)
    const position = unexpected + 1
    if (/\s/.test(char)) {
      errors.push(`Remove internal whitespace at position ${position}.`)
    } else if (unexpected === 3 && /^[A-Z]{3}.[0-9]{4}$/u.test(value)) {
      errors.push('Use a standard hyphen (-) at LLPIN position 4.')
    } else {
      const code = value.codePointAt(unexpected)?.toString(16).toUpperCase().padStart(4, '0')
      errors.push(`Unexpected character U+${code} at position ${position}. Use ASCII letters and digits, or the LLPIN hyphen.`)
    }
    // Keep independent field diagnostics when a single character was replaced.
    if (!looksLikeCin || value.length !== 21 || [...value].length !== 21) return unknown
  }

  // Detection is deliberately looser than validation so a typo gets useful feedback.
  if (looksLikeCin) {
    if (value.length === 21) return readCin(value, year, errors, warnings)
    errors.push(`A CIN needs 21 characters. Found ${value.length}.`)
  } else if (/[A-Z]/.test(value) && (
    /^[A-Z0-9]{1,5}-/.test(value) || /^[A-Z]{3}[0-9]{3,5}$/.test(value) ||
    /^[A-Z]{3}.[0-9]{4}$/.test(value)
  )) {
    return readLlpin(value, errors)
  } else {
    errors.push('Expected a 21-character CIN or an LLPIN such as AAA-1234.')
  }
  return unknown
}

export function validateBatch(input: string, year = Number(indiaYear.format(new Date()))) {
  const results: Result[] = []
  const summary: Summary = { total: 0, valid: 0, invalid: 0, review: 0 }
  const lines = input.split(/\r\n?|\n/)
  for (const [index, original] of lines.entries()) {
    const trimmed = original.trim()
    if (!trimmed) continue
    // Unicode uppercasing can turn unsupported characters such as dotless ı into ASCII.
    const normalized = /\P{ASCII}/u.test(trimmed)
      ? trimmed.replace(/[a-z]+/g, letters => letters.toUpperCase())
      : trimmed.toUpperCase()
    const errors: string[] = []
    const warnings: string[] = []
    const details = interpret(normalized, year, errors, warnings)
    const status = errors.length ? 'invalid' : warnings.length ? 'review' : 'valid'
    results.push({ original, normalized, line: index + 1, status, details, errors, warnings })
    summary.total++
    summary[status]++
  }
  return { results, summary }
}
