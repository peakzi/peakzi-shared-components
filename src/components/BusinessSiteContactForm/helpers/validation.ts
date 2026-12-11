import isEmail from 'validator/es/lib/isEmail'
import type { BusinessSiteContactFormAddressSearch, BusinessSiteContactFormErrors, BusinessSiteContactFormValues } from './types'
import { CONTACT_FIELDS, TEXT_FIELDS, resolveContactFields, type ResolvedContactFields } from './fields'

/** Shared default wait before address search and live field checks call the backend. */
export const DEFAULT_DEBOUNCE_MS = 300
export const MIN_ADDRESS_LENGTH = 3

/** One threshold for autocomplete, field feedback, eligibility and direct submission. */
export function addressMinLength(provider?: Pick<BusinessSiteContactFormAddressSearch, 'minLength'>): number {
  return Number.isFinite(provider?.minLength) ? Math.max(1, Math.ceil(provider!.minLength!)) : MIN_ADDRESS_LENGTH
}

export { CONTACT_FIELDS }
export type TextField = typeof TEXT_FIELDS[number]

/** Character limits, also applied as `maxLength` on the inputs. Email follows the RFC 5321 address limit. */
export const FIELD_LIMITS: Record<TextField, number> = { fullName: 100, phone: 20, email: 254, address: 200, description: 1000 }

const PHONE_CHARACTERS = /^\+?[\d\s().-]+$/

export function contactValues(initial: Partial<Omit<BusinessSiteContactFormValues, 'consent'>> = {}): BusinessSiteContactFormValues {
  const values: BusinessSiteContactFormValues = { fullName: '', phone: '', email: '', address: '', description: '', consent: false }
  for (const field of TEXT_FIELDS) {
    const value = initial?.[field]
    if (typeof value === 'string') values[field] = value
  }
  return values
}

export function trimmedValues(values: BusinessSiteContactFormValues): BusinessSiteContactFormValues {
  return { ...values, ...Object.fromEntries(TEXT_FIELDS.map((field) => [field, values[field].trim()])) }
}

/** In-component rules for one trimmed value. Email is validated here only; phone/address validity belongs to the backend. */
export function localError(field: TextField, value: string, minimumAddressLength = MIN_ADDRESS_LENGTH): string | undefined {
  if (value.length > FIELD_LIMITS[field]) return `Please keep this under ${FIELD_LIMITS[field]} characters.`
  if (field === 'fullName' && value && !/\p{L}/u.test(value)) return 'Please enter your full name.'
  if (field === 'address' && value && value.length < minimumAddressLength) return `Please enter at least ${minimumAddressLength} characters for your service address.`
  if (field === 'phone' && value) {
    const digits = value.replace(/\D/g, '').length
    if (!PHONE_CHARACTERS.test(value) || digits < 7 || digits > 15) return 'Please enter a valid phone number.'
  }
  if (field === 'email' && value && !isEmail(value)) return 'Please check this email address.'
  return undefined
}

/** Required values, basic field rules and explicit consent, checked before any backend call. */
export function localErrors(values: BusinessSiteContactFormValues, minimumAddressLength = MIN_ADDRESS_LENGTH,
  fields: ResolvedContactFields = resolveContactFields()): BusinessSiteContactFormErrors {
  const requiredMessages = { fullName: 'Please enter your full name.', phone: 'Please enter your phone number.',
    email: 'Please enter your email address.', address: 'Please enter your service address.', description: 'Please describe how we can help.' }
  const errors: BusinessSiteContactFormErrors = {}
  for (const field of TEXT_FIELDS) {
    if (!fields[field].visible) continue
    const value = values[field]
    const message = fields[field].required && !value ? requiredMessages[field] : localError(field, value, minimumAddressLength)
    if (message) errors[field] = message
  }
  if (fields.consent.required && values.consent !== true) errors.consent = 'Please agree to the contact terms before sending your request.'
  return errors
}

export function fieldErrors(errors: void | BusinessSiteContactFormErrors): BusinessSiteContactFormErrors {
  return Object.fromEntries(CONTACT_FIELDS.flatMap((field) => {
    const message = errors?.[field]
    return typeof message === 'string' && message.trim() ? [[field, message.trim()]] : []
  }))
}
