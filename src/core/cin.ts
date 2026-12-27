import { classifications, jurisdictions, listing, provisional } from './reference.ts'
import type { Company } from './types.ts'

// Only called for 21 aligned characters. Preserve raw segments for error feedback.
export function readCin(value: string, year: number, errors: string[], warnings: string[]): Company {
  const listingCode = value.charAt(0)
  const industryCode = value.slice(1, 6)
  const jurisdictionCode = value.slice(6, 8)
  const incorporationYear = value.slice(8, 12)
  const classificationCode = value.slice(12, 15)
  const registrationNumber = value.slice(15)
  const listingStatus = listing[listingCode]
  const jurisdiction = jurisdictions[jurisdictionCode] ?? provisional[jurisdictionCode]
  const companyType = classifications[classificationCode]

  if (!listingStatus) errors.push('Position 1 must be L (listed) or U (unlisted).')
  if (!/^[0-9]{5}$/.test(industryCode)) {
    errors.push('Industry code (positions 2–6) must contain five digits.')
  }
  if (!/^[A-Z]{2}$/.test(jurisdictionCode)) {
    errors.push('Jurisdiction (positions 7–8) must contain two letters.')
  } else if (!jurisdiction) {
    warnings.push(`Unrecognised jurisdiction code "${jurisdictionCode}" at positions 7–8.`)
  } else if (provisional[jurisdictionCode]) {
    warnings.push(`Jurisdiction mapping ${jurisdictionCode} to ${jurisdiction} is provisional.`)
  }
  if (!/^[0-9]{4}$/.test(incorporationYear)) {
    errors.push('Incorporation year (positions 9–12) must contain four digits.')
  } else if (incorporationYear === '0000') {
    errors.push('Incorporation year cannot be 0000.')
  } else if (Number(incorporationYear) > year) {
    errors.push(`Incorporation year cannot be later than ${year}.`)
  }
  if (!/^[A-Z]{3}$/.test(classificationCode)) {
    errors.push('Company classification (positions 13–15) must contain three letters.')
  } else if (!companyType) {
    warnings.push(`Unrecognised company classification "${classificationCode}" at positions 13–15.`)
  } else if (classificationCode === 'FLC') {
    warnings.push('FLC has conflicting official definitions for foreign ownership and financial leasing.')
  }
  if (!/^[0-9]{6}$/.test(registrationNumber)) {
    errors.push('Registration number (positions 16–21) must contain six digits.')
  }

  return {
    entity: 'Company', listingCode, listingStatus, industryCode,
    jurisdictionCode, jurisdiction, incorporationYear, classificationCode,
    companyType, registrationNumber,
  }
}
