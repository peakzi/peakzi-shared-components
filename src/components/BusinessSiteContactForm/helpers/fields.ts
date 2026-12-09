import type { BusinessSiteContactFormField, BusinessSiteContactFormFields, BusinessSiteContactFormValues } from './types'

export const TEXT_FIELDS = ['fullName', 'phone', 'email', 'address', 'description'] as const
export const CONTACT_FIELDS = [...TEXT_FIELDS, 'consent'] as const
export type ResolvedContactFields = Record<BusinessSiteContactFormField, { visible: boolean; required: boolean }>

export function resolveContactFields(fields?: BusinessSiteContactFormFields, compact = false): ResolvedContactFields {
  return Object.fromEntries(CONTACT_FIELDS.map((field) => {
    const options = fields && Object.prototype.hasOwnProperty.call(fields, field) ? fields[field] : undefined
    const visible = typeof options?.visible === 'boolean' ? options.visible : field !== 'email' || !compact
    const required = visible && (typeof options?.required === 'boolean' ? options.required :
      field === 'fullName' || field === 'phone' || field === 'address' || field === 'consent')
    return [field, { visible, required }]
  })) as ResolvedContactFields
}

/** Hidden initial values and drafts must never reach validation or the consumer's API. */
export function visibleContactValues(values: BusinessSiteContactFormValues, fields: ResolvedContactFields): BusinessSiteContactFormValues {
  return Object.fromEntries(CONTACT_FIELDS.map((field) => [field,
    fields[field].visible ? values[field] : field === 'consent' ? false : '',
  ])) as unknown as BusinessSiteContactFormValues
}
