import { type BusinessSiteHeadingLevel } from '../../../utils/headingLevel'
import type { BusinessSiteMotion } from '../../../utils/siteAppearance'

export interface BusinessSiteContactFormValues {
  fullName: string
  phone: string
  email: string
  address: string
  description: string
  consent: boolean
}

export type BusinessSiteContactFormField = keyof BusinessSiteContactFormValues
export type BusinessSiteContactFormErrors = Partial<Record<BusinessSiteContactFormField, string>>

export interface BusinessSiteContactFormFieldOptions {
  /** Omitted values retain the current layout's default visibility. Hidden fields submit empty values. */
  visible?: boolean
  /** Hidden fields are never required. Optional non-empty fields still receive format validation. */
  required?: boolean
}

export type BusinessSiteContactFormFields = Partial<Record<BusinessSiteContactFormField, BusinessSiteContactFormFieldOptions>>

export interface BusinessSiteContactFormAttachments {
  headingLevel?: BusinessSiteHeadingLevel | undefined
  /** Browser-only selection. Defaults to 5 images and 1 video; 0 disables that kind. */
  maxImages?: number
  maxVideos?: number
  /** Per-file limits in MB. Defaults to 10 for images and 50 for videos. */
  maxImageSizeMB?: number
  maxVideoSizeMB?: number
  /** Allow one PDF alongside images and videos in the same picker. Defaults to false. Photos of quotes count toward maxImages. */
  allowQuote?: boolean
  /** @deprecated All supported files now use one picker; this option is ignored. */
  initialSource?: 'media' | 'quote'
  /** Per-PDF size limit in MB, 10 by default. */
  maxQuoteSizeMB?: number
  /** Show the local-preview explanation. Defaults to true; does not change file handling. */
  showPreviewNotice?: boolean
  /** Consumer-owned explanation of upload timing or deferred file types. Replaces the default preview notice. */
  notice?: string
  /** Hide the picker heading when the host supplies its own estimate heading. Defaults to true. */
  showHeading?: boolean
  /** Optional local selection callback for a future consumer-owned upload adapter. No upload is performed. */
  onFilesChange?: (files: readonly File[]) => void
}

export interface BusinessSiteContactFormAddressSuggestion {
  /** Consumer/backend identifier, for example a Google place ID. */
  id: string
  /** Complete address text written into the form when selected. */
  label: string
  description?: string
}

export interface BusinessSiteContactFormAddressSearch {
  search: (query: string, context: { signal: AbortSignal }) =>
    readonly BusinessSiteContactFormAddressSuggestion[] | Promise<readonly BusinessSiteContactFormAddressSuggestion[]>
  /** Optional notification for consumer-owned place metadata. */
  onSelect?: (suggestion: BusinessSiteContactFormAddressSuggestion) => void
  /** Minimum trimmed address length for search and submission. Defaults to 3 characters. */
  minLength?: number
  /** Defaults to 300ms. */
  debounceMs?: number
}

export interface BusinessSiteContactFormPhoneValidation {
  /** Backend phone validation API, e.g. Twilio Lookup. Return an error message, or nothing when the number is valid. */
  validate: (phone: string, context: { signal: AbortSignal }) => void | string | Promise<void | string>
  /** Defaults to 3 characters and 300ms. Numbers failing the built-in rules are reported locally without calling the API. */
  minLength?: number
  debounceMs?: number
}

export interface BusinessSiteContactFormContext {
  /** Aborted when the form unmounts. Forward this to the consumer's backend requests. */
  signal: AbortSignal
  /** Exact disclosure displayed for this request, or empty when consent is hidden. */
  consentText: string
}

export type BusinessSiteContactFormResult =
  | { success: true; message?: string }
  | { success: false; message?: string; fieldErrors?: BusinessSiteContactFormErrors }

export interface BusinessSiteContactFormAppearance {
  /** Inherit the host's semantic design tokens. Takes precedence over explicit fonts, colors and radius. */
  inheritTheme?: boolean
  font?: string
  headingFont?: string
  backgroundColor?: string
  textColor?: string
  accentColor?: string
  inputBackgroundColor?: string
  inputTextColor?: string
  errorColor?: string
  buttonRadius?: '2px' | '8px' | '16px' | '32px'
  /** Compact hides email by default and pairs name/phone; explicit fields.email.visible can override this. */
  density?: 'compact' | 'comfortable'
  motion?: BusinessSiteMotion
}

export interface BusinessSiteContactFormProps {
  headingLevel?: BusinessSiteHeadingLevel | undefined
  /** Required. The consumer submits to its own backend; resolving without a result means success. */
  onSubmit: (values: Readonly<BusinessSiteContactFormValues>, context: BusinessSiteContactFormContext) =>
    void | BusinessSiteContactFormResult | Promise<void | BusinessSiteContactFormResult>
  /** Used on mount and when choosing to send another request; prop updates do not overwrite a draft. */
  initialValues?: Partial<Omit<BusinessSiteContactFormValues, 'consent'>>
  /** Field visibility and required rules. Omit to preserve the current defaults. */
  fields?: BusinessSiteContactFormFields
  /** Optional local image/video/PDF picker. Files are never included in form values or uploaded by the component. */
  attachments?: BusinessSiteContactFormAttachments
  /** Inline keeps one screen; first-step shows optional media before contact details. No media means a single contact screen. */
  attachmentMode?: 'inline' | 'first-step'
  /** Footer mode keeps actions outside the scrolling content in a height-constrained host. Defaults to inline. */
  actionPlacement?: 'inline' | 'footer'
  /** Compact shows a thin segmented bar and the current step caption. Defaults to steps. */
  progressVariant?: 'steps' | 'compact'
  /** Business-specific disclosure, non-empty whenever consent is visible. Consent starts unchecked. */
  consentText: string
  privacyPolicy?: { href: string; label?: string; newTab?: boolean }
  /** Debounced address suggestions from the consumer's backend. Without this provider, manual entry remains available. */
  addressSearch?: BusinessSiteContactFormAddressSearch
  /** Backend phone check, run debounced while typing and again before submission unless the same number was already checked. */
  phoneValidation?: BusinessSiteContactFormPhoneValidation
  title?: string
  description?: string
  labels?: Partial<Record<BusinessSiteContactFormField, string>>
  hints?: Partial<Record<BusinessSiteContactFormField, string>>
  placeholders?: Partial<Record<Exclude<BusinessSiteContactFormField, 'consent'>, string>>
  submitLabel?: string
  validatingLabel?: string
  submittingLabel?: string
  successTitle?: string
  successMessage?: string
  resetLabel?: string
  disabled?: boolean
  appearance?: BusinessSiteContactFormAppearance
  /** Consumer-owned placement identifier for analytics. */
  placement?: string
  id?: string
  className?: string
}
