'use client'

import { type BusinessSiteHeadingLevel } from '../../utils/headingLevel'

import { Modal } from '../Modal'
import { BusinessSiteContactForm } from '../BusinessSiteContactForm'
import type { BusinessSiteContactFormProps } from '../BusinessSiteContactForm'
import { contactFormStyle } from '../BusinessSiteContactForm/helpers/appearance'

export interface BusinessSiteContactDialogProps extends BusinessSiteContactFormProps {
  dialogTitle?: string
  dialogHeadingLevel?: BusinessSiteHeadingLevel | undefined
  open: boolean
  onClose: () => void
}

/** Shared, themed dialog presentation. The consumer owns the business API and disclosure. */
export function BusinessSiteContactDialog({ open, onClose, dialogTitle, dialogHeadingLevel, appearance = {}, className, ...form }: BusinessSiteContactDialogProps) {
  return <Modal headingLevel={dialogHeadingLevel} {...(dialogTitle !== undefined ? { title: dialogTitle } : {})} open={open} onClose={onClose} aria-label={dialogTitle?.trim() || form.title?.trim() || 'Request service'} size="lg"
    className={['pz-business-contact-dialog', appearance.motion === 'none' && 'pz-business-contact-dialog--no-motion', className].filter(Boolean).join(' ')} style={contactFormStyle(appearance)}>
    <BusinessSiteContactForm {...form} appearance={appearance} />
  </Modal>
}

BusinessSiteContactDialog.displayName = 'BusinessSiteContactDialog'
