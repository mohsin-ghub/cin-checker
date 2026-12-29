import { digitHint } from './feedback.ts'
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

  if (!listingStatus) errors.push('The CIN on line {line} must begin with L or U.')
  if (!/^[0-9]{5}$/.test(industryCode)) {
    errors.push('The industry code on line {line} must contain five digits.' + digitHint(industryCode))
  }
  if (!/^[A-Z]{2}$/.test(jurisdictionCode)) {
    errors.push('The state code on line {line} must contain two letters.')
  } else if (!jurisdiction) {
    warnings.push(`The state code ${jurisdictionCode} on line {line} is not recognized. Please check it.`)
  } else if (provisional[jurisdictionCode]) {
    warnings.push(`The state code ${jurisdictionCode} on line {line} is provisional. Check that it means ${jurisdiction}.`)
  }
  if (!/^[0-9]{4}$/.test(incorporationYear)) {
    errors.push('The incorporation year on line {line} must contain four digits.' + digitHint(incorporationYear))
  } else if (incorporationYear === '0000') {
    errors.push('The incorporation year on line {line} cannot be 0000. Check the year.')
  } else if (Number(incorporationYear) > year) {
    errors.push(`The incorporation year on line {line} cannot be in the future. Enter ${year} or earlier.`)
  }
  if (!/^[A-Z]{3}$/.test(classificationCode)) {
    errors.push('The company type code on line {line} must contain three letters.')
  } else if (!companyType) {
    warnings.push(`The company type code ${classificationCode} on line {line} is not recognized. Please check it.`)
  } else if (classificationCode === 'FLC') {
    warnings.push('FLC has conflicting definitions. Check the company type on line {line} against its records.')
  }
  if (!/^[0-9]{6}$/.test(registrationNumber)) {
    errors.push('The registration number on line {line} must contain six digits.' + digitHint(registrationNumber))
  }

  return {
    entity: 'Company', listingCode, listingStatus, industryCode,
    jurisdictionCode, jurisdiction, incorporationYear, classificationCode,
    companyType, registrationNumber,
  }
}
