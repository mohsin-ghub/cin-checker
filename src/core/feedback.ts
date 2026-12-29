export function digitHint(value: string) {
  const letter = value.match(/[OI]/)?.[0]
  return letter ? ` Check whether the letter ${letter} should be ${letter === 'O' ? '0' : '1'}.` : ''
}

const punctuation: Record<string, string> = {
  '.': 'full stop', ',': 'comma', ';': 'semicolon', ':': 'colon', '_': 'underscore',
  '/': 'slash', '\\': 'backslash', "'": 'single quote', '"': 'double quote',
  '(': 'opening parenthesis', ')': 'closing parenthesis', '[': 'opening bracket', ']': 'closing bracket',
}

function symbol(char: string) {
  return `${punctuation[char] ?? 'unexpected symbol'} (${char})`
}

// Handle paste mistakes before length checks so inserted characters don't shift fields.
export function pasteIssue(value: string): string | undefined {
  const first = value.match(/^(?:[A-Z]{3}-?\d{4}|[A-Z]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6})/)
  if (first) {
    if (first[0] === value) return
    const rest = value.slice(first[0].length)
    if (/^[\s,;|]*(?:[A-Z]{3}-?\d{4}|[A-Z]\d{5})/.test(rest)) {
      return 'Line {line} contains multiple identifiers. Enter each CIN or LLPIN on a separate line.'
    }
    if (/^[\s,;|]+[A-Z0-9]/.test(rest)) {
      return 'Remove the extra column or text on line {line}. Enter only one identifier per line.'
    }
  }
  if (value.length > 64) return 'The entry on line {line} is too long. Enter a 21-character CIN or an LLPIN such as AAA-1234.'
  if (/^(?:[•●▪]|[-*]\s)/.test(value)) {
    return 'Remove the bullet at the start of line {line} and keep only the identifier.'
  }
  if (/^["'‘“].*["'’”]$/u.test(value)) {
    return 'Remove the quotation marks around the identifier on line {line}.'
  }
  if (value.includes('\t')) return 'Remove the tab or extra space inside the identifier on line {line}.'
  if (/[\p{C}\p{M}\p{Default_Ignorable_Code_Point}]/u.test(value)) {
    return 'Remove the hidden character on line {line} or retype the identifier.'
  }
  const spaces = value.match(/\s/g)
  if (spaces) {
    const kind = /^[A-Z]{3}\s*-\s*\d{4}$/.test(value) ? 'LLPIN' : 'identifier'
    return `Remove the ${spaces.length === 1 ? 'extra space' : 'spaces'} inside the ${kind} on line {line}.`
  }
  if (/^[A-Z]{3}-{2,}\d{4}$/.test(value)) {
    return 'Use only one hyphen between the letters and numbers on line {line}.'
  }
  if (/^(?:-[A-Z]{3}-\d{4}|[A-Z]{3}-\d{1,4}-\d*)$/.test(value)) {
    return 'Remove the extra hyphen on line {line}. Keep only the hyphen after the first three letters.'
  }
  const separator = value.match(/^[A-Z]{3}([^A-Z0-9-])\d{4}$/u)?.[1]
  if (separator) {
    return /\p{Dash}/u.test(separator)
      ? 'Use a standard hyphen (-) between the letters and numbers on line {line}.'
      : `Replace the ${symbol(separator)} with a hyphen (-) on line {line}.`
  }
  const extra = value.match(/[^A-Z0-9-]/gu)
  if (!extra) return
  if (extra.length > 1) return 'Remove the extra symbols on line {line} and check the identifier.'
  const char = extra[0]!
  if (/[\p{L}\p{N}]/u.test(char)) {
    return 'Retype the identifier on line {line} using English letters and digits from 0 to 9.'
  }
  if (/^[A-Z]{3}-.{4}$/u.test(value)) {
    return `Remove the ${symbol(char)} from the number section on line {line} and enter the correct digit.`
  }
  const where = value.endsWith(char) ? 'at the end of' : value.startsWith(char) ? 'at the start of' : 'inside'
  return `Remove the ${symbol(char)} ${where} the identifier on line {line}.`
}
