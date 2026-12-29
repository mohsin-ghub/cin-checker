import { digitHint } from './feedback.ts'
import type { Details } from './types.ts'

export function readLlpin(value: string, errors: string[]): Details {
  const separator = value.indexOf('-')
  if (/^[A-Z]{3}\d{4}$/.test(value)) {
    errors.push(`Add a hyphen after the first three letters on line {line}. Example: ${value.slice(0, 3)}-${value.slice(3)}.`)
  } else if (separator < 0) {
    errors.push('Use a standard hyphen (-) between three letters and four digits on line {line}.')
  } else if (separator !== 3) {
    errors.push('Enter three letters before the hyphen and four digits after it on line {line}.')
  } else if (value.length !== 8) {
    errors.push('Enter four digits after the hyphen on line {line}.')
  }
  if (errors.length) return { entity: 'Unknown' }

  const series = value.slice(0, 3)
  const serial = value.slice(4)
  if (!/^[A-Z]{3}$/.test(series)) errors.push('The LLPIN on line {line} must begin with three letters.')
  if (!/^\d{4}$/.test(serial)) errors.push('Enter four digits after the hyphen on line {line}.' + digitHint(serial))
  return { entity: 'LLP', series, serial }
}
