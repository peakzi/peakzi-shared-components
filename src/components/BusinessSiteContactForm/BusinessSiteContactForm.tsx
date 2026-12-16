'use client'

import { BusinessSiteHeading } from '../../internal/BusinessSiteHeading'


import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Check, Mail, Phone, User } from 'lucide-react'
import { Alert } from '../Alert'
import { Button } from '../Button'
import { Field, Input, Textarea } from '../Input'
import { Checkbox } from '../Checkbox'
import { Stepper, StepperItem } from '../Stepper'
import { safeHref } from '../../utils/safeHref'
import { AddressField, InputSpinner } from './address/AddressField'
import { PhoneInput } from './phone/PhoneInput'
import { contactFormStyle } from './helpers/appearance'
import { useContactForm } from './helpers/useContactForm'
import { FIELD_LIMITS, addressMinLength, localErrors, trimmedValues } from './helpers/validation'
import { AttachmentPicker } from './AttachmentPicker'
import { attachmentLimits, attachmentLimitsKey } from './helpers/attachmentFiles'
import type { BusinessSiteContactFormProps } from './helpers/types'

const LABELS = { fullName: 'Full name', phone: 'Phone number', email: 'Email address', address: 'Service address', description: 'How can we help?',
  consent: 'I acknowledge and agree to the contact terms below.' }

/** Standalone service enquiry form. The consuming app owns backend validation, submission and modal/page placement. */
export function BusinessSiteContactForm(props: BusinessSiteContactFormProps) {
  const limits = props.attachments && attachmentLimits(props.attachments)
  const mediaFirst = Boolean(props.attachmentMode === 'first-step' && limits && (limits.maxImages || limits.maxVideos || limits.maxQuotes))
  return <ContactFormSession key={mediaFirst ? 'media-first' : 'single'} {...props} mediaFirst={mediaFirst} />
}

function ContactFormSession({ mediaFirst, ...props }: BusinessSiteContactFormProps & { mediaFirst: boolean }) {
  const compact = props.appearance?.density === 'compact'
  const footerActions = props.actionPlacement === 'footer'
  const includesPdfs = props.attachments?.allowQuote === true
  const showPreviewNotice = props.attachments?.showPreviewNotice !== false
  const { title = compact ? 'Request service' : 'Tell us how we can help', description = compact ? 'We’ll contact you about your request.' : 'Send us a message and we’ll contact you about your service needs.',
    labels, hints, placeholders, submitLabel = 'Send request', validatingLabel = 'Checking details…', submittingLabel = 'Sending request…',
    successTitle = 'Request sent', resetLabel = 'Send another request', disabled = false, appearance = {}, placement, id, className, consentText, privacyPolicy } = props
  const generatedId = useId()
  const prefix = id ?? `pz-contact-${generatedId}`
  const [step, setStep] = useState<'media' | 'contact'>(mediaFirst ? 'media' : 'contact')
  const [fileCount, setFileCount] = useState(0)
  const [contactNoteVisible, setContactNoteVisible] = useState(false)
  const mediaStep = mediaFirst && step === 'media'
  const heading = useRef<HTMLHeadingElement>(null)
  const scrollContent = useRef<HTMLDivElement>(null)
  const focusStep = useRef(false)
  const { phoneValidation, ...baseFormProps } = props
  const { values, fields, state, canSubmit, checkingPhone, formRef, change, blur, submit, reset, busy } = useContactForm({ ...baseFormProps, ...(!mediaStep && phoneValidation ? { phoneValidation } : {}) })
  const succeeded = state.phase === 'success'
  if (!mediaStep && state.errors.description && !contactNoteVisible) setContactNoteVisible(true)
  function onFilesChange(files: readonly File[]) {
    setFileCount(files.length)
    props.attachments?.onFilesChange?.(files)
  }
  const attachments = props.attachments ? { ...props.attachments, onFilesChange } : undefined
  const screenTitle = mediaStep ? 'Share your job details' : title
  const screenDescription = mediaStep ? includesPdfs ? 'Add images, videos or a PDF quote to describe your job, or skip this step.' : 'Add photos or a video to describe your job, or skip this step.' : description

  useEffect(() => {
    if (focusStep.current) {
      heading.current?.focus({ preventScroll: footerActions })
      if (footerActions && scrollContent.current) scrollContent.current.scrollTop = 0
      focusStep.current = false
    }
  }, [footerActions, step, state.phase])

  function goTo(next: 'media' | 'contact') {
    if (disabled || busy) return
    if (mediaStep && next === 'contact' && localErrors(trimmedValues(values), addressMinLength(props.addressSearch), fields).description) {
      blur('description')
      const note = formRef.current?.elements.namedItem('description')
      if (note instanceof HTMLElement) note.focus()
      return
    }
    focusStep.current = true
    if (next === 'media') setContactNoteVisible(false)
    setStep(next)
  }
  function submitStep(event: FormEvent<HTMLFormElement>) {
    if (mediaStep) { event.preventDefault(); goTo('contact'); return }
    void submit(event)
  }
  function resetSession() {
    reset()
    setContactNoteVisible(false)
    setStep(mediaFirst ? 'media' : 'contact')
    focusStep.current = true
  }
  const label = { ...LABELS, ...(compact ? { consent: 'I agree to the contact terms below.' } : {}), ...labels }
  const placeholder = { ...(compact ? {} : { description: 'What’s going on, and when did it start?' }), ...placeholders }
  const policyHref = safeHref(privacyPolicy?.href)
  const privacyHref = policyHref && /^(?:https?:\/\/|\/(?!\/))/.test(policyHref) ? policyHref : null
  if (fields.consent.visible && !consentText?.trim()) throw new Error('BusinessSiteContactForm requires a non-empty business-specific consentText')

  const currentStep = mediaStep ? 1 : 2
  const currentStepLabel = mediaStep ? includesPdfs ? 'Files for your job' : 'Photos or video' : 'Contact details'
  const stepCaption = `Step ${currentStep} of 2 · ${currentStepLabel}`
  const stepIndicator = mediaFirst && (props.progressVariant === 'compact' ? <div className="pz-business-contact-form__compact-progress">
    <div className="pz-business-contact-form__progress-track" role="progressbar" aria-label="Estimate progress"
      aria-valuemin={0} aria-valuemax={2} aria-valuenow={currentStep} aria-valuetext={stepCaption}>
      <span data-filled="true" />
      <span data-filled={!mediaStep} />
    </div>
    <p className="pz-business-contact-form__progress-caption" aria-hidden="true">{stepCaption}</p>
  </div> : <Stepper className="pz-business-contact-form__steps" aria-label={`Step ${currentStep} of 2`}>
    <StepperItem stepNumber={1} status={mediaStep ? 'active' : 'done'} title={includesPdfs ? 'Files for your job' : 'Photos or video'} />
    <StepperItem stepNumber={2} status={mediaStep ? 'idle' : 'active'} title="Contact details" />
  </Stepper>)
  const introduction = <header className={footerActions && mediaStep ? 'pz-business-contact-form__legend' : 'pz-business-contact-form__intro'}>
    {!footerActions && stepIndicator}
    <BusinessSiteHeading level={props.headingLevel} fallback="h3" headingRef={heading} tabIndex={-1} id={`${prefix}-heading`} className={['pz-business-contact-form__title', mediaStep && 'pz-business-contact-form__legend'].filter(Boolean).join(' ')}>{screenTitle}</BusinessSiteHeading>
    {screenDescription.trim() && <p id={`${prefix}-intro-description`} className={mediaStep ? 'pz-business-contact-form__legend' : undefined}>{screenDescription}</p>}
    {!mediaStep && !compact && Object.values(fields).some((field) => field.required) && <p className="pz-business-contact-form__required">Fields marked <span aria-hidden="true">*</span> are required.</p>}
  </header>
  const mediaActions = <div className="pz-business-contact-form__step-actions">
    {!fileCount && <Button type="button" variant="ghost" disabled={disabled || busy} onClick={() => goTo('contact')}>Skip for now</Button>}
    <Button type="button" variant="primary" className="pz-business-contact-form__submit" disabled={disabled || busy} onClick={() => goTo('contact')}>Next <ArrowRight size={18} aria-hidden="true" /></Button>
  </div>
  const backToFiles = mediaFirst && <Button type="button" variant={footerActions ? 'secondary' : 'ghost'} size={footerActions ? 'md' : 'sm'}
    className={footerActions ? 'pz-business-contact-form__back-to-files' : ''} disabled={disabled || busy} onClick={() => goTo('media')}>
    <span className={footerActions ? 'pz-business-contact-form__back-label' : undefined}>
      <span>{footerActions || includesPdfs ? 'Back to files' : 'Back to photos and video'}</span>
      {footerActions && fileCount > 0 && <> <span>({fileCount} {fileCount === 1 ? 'file' : 'files'} selected)</span></>}
    </span>
  </Button>
  const submitButton = <Button type="submit" variant="primary" loading={busy} disabled={!canSubmit} className="pz-business-contact-form__submit">
      <span>{state.phase === 'validating' ? validatingLabel : busy ? submittingLabel : submitLabel}</span>
      {!busy && canSubmit && <ArrowRight size={18} aria-hidden="true" />}
  </Button>
  const contactActions = <div className="pz-business-contact-form__actions">
    {footerActions && mediaFirst ? <div className="pz-business-contact-form__contact-navigation">{backToFiles}{submitButton}</div> : submitButton}
    <span role="status" aria-live="polite" className="pz-business-contact-form__legend">{busy ? state.phase === 'validating' ? validatingLabel : submittingLabel : ''}</span>
    {privacyHref && <a className="pz-business-contact-form__privacy" href={privacyHref}
      target={privacyPolicy?.newTab ? '_blank' : undefined} rel={privacyPolicy?.newTab ? 'noopener noreferrer' : undefined}>
      {privacyPolicy?.label?.trim() || 'Privacy policy'}
    </a>}
  </div>

  return <section id={id} className={['pz-business-contact-form', className].filter(Boolean).join(' ')}
    data-density={compact ? 'compact' : 'comfortable'} data-motion={appearance.motion === 'subtle' ? 'subtle' : 'none'}
    data-contact-placement={placement} data-disabled={disabled || busy} data-state={state.phase} style={contactFormStyle(appearance)}
    data-flow={mediaFirst ? 'media-first' : 'single'} data-step={succeeded ? 'success' : mediaStep ? 'media' : 'contact'} data-action-placement={footerActions ? 'footer' : 'inline'}
    data-progress-variant={props.progressVariant ?? 'steps'}
    aria-labelledby={succeeded ? (successTitle.trim() ? `${prefix}-success-heading` : undefined) : `${prefix}-heading`}
    aria-label={succeeded && !successTitle.trim() ? 'Service request confirmation' : undefined}>
    <div className="pz-business-contact-form__layout">
      {!succeeded && !footerActions && introduction}
      {succeeded ? <div className="pz-business-contact-form__success">
        <div role="status" className="pz-business-contact-form__success-body">
          <span className="pz-business-contact-form__success-icon" aria-hidden="true"><Check size={22} /></span>
          <div>
            {successTitle.trim() && <BusinessSiteHeading level={props.headingLevel} fallback="h3" id={`${prefix}-success-heading`} className="pz-business-contact-form__success-title">{successTitle}</BusinessSiteHeading>}
            <p className="pz-business-contact-form__success-message">{state.message}</p>
          </div>
        </div>
        <Button type="button" variant="secondary" className="pz-business-contact-form__reset" onClick={resetSession} disabled={disabled}>{resetLabel}</Button>
      </div> : <form ref={formRef} noValidate onSubmit={submitStep} aria-labelledby={`${prefix}-heading`}
        aria-describedby={screenDescription.trim() ? `${prefix}-intro-description` : undefined} aria-busy={busy}>
        {footerActions && mediaFirst && <div className="pz-business-contact-form__step-bar">{stepIndicator}</div>}
        <div ref={scrollContent} className={footerActions ? 'pz-business-contact-form__scroll' : 'pz-business-contact-form__content'}
          role={footerActions ? 'region' : undefined} aria-label={footerActions ? mediaStep ? includesPdfs ? 'Attachments' : 'Photos and video' : 'Contact details' : undefined} tabIndex={footerActions ? 0 : undefined}>
        {footerActions && introduction}
        {!mediaStep && state.message && <Alert variant="danger" className="pz-business-contact-form__feedback">{state.message}</Alert>}
        <fieldset disabled={busy || disabled}>
          <legend className="pz-business-contact-form__legend">{mediaStep ? includesPdfs ? 'Files for your request' : 'Photos and video for your request' : 'Your contact details and service request'}</legend>
          {mediaFirst && !mediaStep && !footerActions && <div className="pz-business-contact-form__media-summary">
            {backToFiles}
            <p role="status">{fileCount ? `${fileCount} ${fileCount === 1 ? 'file' : 'files'} selected${showPreviewNotice ? ' — local previews only' : ''}` : includesPdfs ? 'No files selected' : 'No media selected'}</p>
            {showPreviewNotice && fileCount > 0 && <p>Files are not sent with your request yet.</p>}
          </div>}
          {!mediaStep && <div className="pz-business-contact-form__fields">
            {fields.fullName.visible && <Field id={`${prefix}-fullName`} label={label.fullName} required={fields.fullName.required} error={state.errors.fullName ?? ''} hint={hints?.fullName ?? ''}>
              <div className="pz-business-contact-form__control">
                <span className="pz-business-contact-form__input-icon" aria-hidden="true"><User size={18} /></span>
                <Input id={`${prefix}-fullName`} name="fullName" autoComplete="name" required={fields.fullName.required} maxLength={FIELD_LIMITS.fullName} value={values.fullName} placeholder={placeholder.fullName}
                  hasError={Boolean(state.errors.fullName)} onChange={(event) => change('fullName', event.currentTarget.value)} onBlur={() => blur('fullName')} />
              </div>
            </Field>}
            {fields.phone.visible && <Field id={`${prefix}-phone`} label={label.phone} required={fields.phone.required} error={state.errors.phone ?? ''} hint={hints?.phone ?? ''}>
              <div className="pz-business-contact-form__control">
                <span className="pz-business-contact-form__input-icon" aria-hidden="true"><Phone size={18} /></span>
                <PhoneInput id={`${prefix}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" required={fields.phone.required} maxLength={FIELD_LIMITS.phone} value={values.phone} placeholder={placeholder.phone}
                  aria-busy={checkingPhone || undefined} hasError={Boolean(state.errors.phone)} onValueChange={(value) => change('phone', value)}
                  onBlur={() => blur('phone')} />
                {checkingPhone && <InputSpinner />}
              </div>
            </Field>}
            {fields.email.visible && <Field id={`${prefix}-email`} label={label.email} required={fields.email.required} error={state.errors.email ?? ''} hint={hints?.email ?? ''}>
              <div className="pz-business-contact-form__control">
                <span className="pz-business-contact-form__input-icon" aria-hidden="true"><Mail size={18} /></span>
                <Input id={`${prefix}-email`} name="email" type="email" autoComplete="email" required={fields.email.required} maxLength={FIELD_LIMITS.email} value={values.email} placeholder={placeholder.email}
                  hasError={Boolean(state.errors.email)} onChange={(event) => change('email', event.currentTarget.value)} onBlur={() => blur('email')} />
              </div>
            </Field>}
            {fields.address.visible && <AddressField id={`${prefix}-address`} label={label.address} value={values.address} error={state.errors.address} hint={hints?.address} placeholder={placeholder.address} required={fields.address.required}
              maxLength={FIELD_LIMITS.address} disabled={disabled || busy} provider={props.addressSearch} onChange={(value) => change('address', value)} onBlur={() => blur('address')} />}
            {fields.description.visible && (!mediaFirst || contactNoteVisible || state.errors.description) && <Field id={`${prefix}-description`} label={label.description} required={fields.description.required} error={state.errors.description ?? ''} hint={hints?.description ?? ''}
              className="pz-business-contact-form__problem">
              <Textarea id={`${prefix}-description`} name="description" rows={compact ? 2 : 4} required={fields.description.required} maxLength={FIELD_LIMITS.description} value={values.description}
                placeholder={placeholder.description}
                hasError={Boolean(state.errors.description)} onChange={(event) => change('description', event.currentTarget.value)} onBlur={() => blur('description')} />
              {values.description.length >= FIELD_LIMITS.description * 0.8 && <span className="pz-business-contact-form__count">
                {values.description.length}/{FIELD_LIMITS.description}</span>}
            </Field>}
          </div>}
          {attachments && <div className="pz-business-contact-form__media-panel" hidden={mediaFirst && !mediaStep}>
            <AttachmentPicker key={attachmentLimitsKey(attachments)} id={`${prefix}-attachments`} options={attachments} presentation={mediaFirst || attachments.allowQuote ? 'tiles' : 'dropzone'} disabled={disabled || busy || (mediaFirst && !mediaStep)} />
          </div>}
          {mediaStep && fields.description.visible && <Field id={`${prefix}-description`} label={`Add a note${fields.description.required ? '' : ' (optional)'}`} required={fields.description.required}
            error={state.errors.description ?? ''} hint={hints?.description ?? ''} className="pz-business-contact-form__media-note">
            <Textarea id={`${prefix}-description`} name="description" rows={2} required={fields.description.required} maxLength={FIELD_LIMITS.description} value={values.description}
              placeholder="e.g. Drain backing up since Monday" hasError={Boolean(state.errors.description)}
              onChange={event => change('description', event.currentTarget.value)} onBlur={() => blur('description')} />
          </Field>}
          {mediaStep && !footerActions && mediaActions}
          {!mediaStep && <div className="pz-business-contact-form__footer">
            {fields.consent.visible && <div className="pz-business-contact-form__consent">
              <Checkbox id={`${prefix}-consent`} name="consent" required={fields.consent.required} checked={values.consent}
                aria-invalid={Boolean(state.errors.consent)}
                aria-describedby={[`${prefix}-consent-disclosure`, state.errors.consent && `${prefix}-consent-error`].filter(Boolean).join(' ')}
                onChange={(event) => change('consent', event.currentTarget.checked)} onBlur={() => blur('consent')}>
                <span>{label.consent}{fields.consent.required && <> <span aria-hidden="true">*</span></>}</span>
              </Checkbox>
              <p id={`${prefix}-consent-disclosure`} className="pz-business-contact-form__disclosure">{consentText}</p>
              {state.errors.consent && <p id={`${prefix}-consent-error`} role="alert" className="pz-business-contact-form__consent-error">{state.errors.consent}</p>}
            </div>}
            {!footerActions && contactActions}
          </div>}
        </fieldset>
        </div>
        {footerActions && <div className="pz-business-contact-form__action-bar">{mediaStep ? mediaActions : contactActions}</div>}
      </form>}
    </div>
  </section>
}

BusinessSiteContactForm.displayName = 'BusinessSiteContactForm'
