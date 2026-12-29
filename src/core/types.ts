export type Status = 'valid' | 'invalid' | 'review'

export const statusLabels = {
  valid: 'Valid format',
  invalid: 'Invalid format',
  review: 'Format valid — needs review',
} as const

export type Company = {
  entity: 'Company'
  listingCode: string
  listingStatus?: string
  industryCode: string
  jurisdictionCode: string
  jurisdiction?: string
  incorporationYear: string
  classificationCode: string
  companyType?: string
  registrationNumber: string
}

export type Details =
  | Company
  | { entity: 'LLP', series: string, serial: string }
  | { entity: 'Unknown' }

export type Result = {
  original: string
  normalized: string
  line: number
  duplicateOf?: number
  status: Status
  errors: string[]
  warnings: string[]
  details: Details
}

export type Summary = Record<Status | 'total' | 'duplicates', number>
