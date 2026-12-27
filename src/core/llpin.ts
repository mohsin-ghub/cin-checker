import type { Details } from './types.ts'

export function readLlpin(value: string, errors: string[]): Details {
  const separator = value.indexOf('-')
  if (/^[A-Z]{3}[0-9]{4}$/.test(value)) {
    errors.push(`Missing LLPIN hyphen after the first three letters. Expected ${value.slice(0, 3)}-${value.slice(3)}.`)
  } else if (separator >= 0 && separator !== 3) {
    errors.push('An LLPIN needs three letters before the hyphen and four digits after it (8 characters).')
  } else if (value.length !== 8) {
    errors.push(`An LLPIN needs 8 characters, including four digits after the hyphen. Found ${value.length} characters.`)
  }
  if (errors.length) return { entity: 'Unknown' }

  const series = value.slice(0, 3)
  const serial = value.slice(4)
  if (!/^[A-Z]{3}$/.test(series)) errors.push('LLPIN positions 1–3 must contain three letters.')
  if (value[3] !== '-') errors.push('Use a standard hyphen (-) at LLPIN position 4.')
  if (!/^[0-9]{4}$/.test(serial)) errors.push('LLPIN positions 5–8 must contain four digits.')
  return { entity: 'LLP', series, serial }
}
