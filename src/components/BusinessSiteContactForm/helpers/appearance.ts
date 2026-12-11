import type { CSSProperties } from 'react'
import { readableText, safeColor, safeFont } from '../../../utils/siteAppearance'
import type { BusinessSiteContactFormAppearance } from './types'

export function contactFormStyle(appearance: BusinessSiteContactFormAppearance): CSSProperties {
  if (appearance.inheritTheme) return {
    '--pz-contact-form-background': 'var(--surface-2)',
    '--pz-contact-form-text': 'var(--fg-1)',
    '--pz-contact-form-text-2': 'var(--fg-2)',
    '--pz-contact-form-input-background': 'var(--surface-1)',
    '--pz-contact-form-input-text': 'var(--fg-1)',
    '--pz-contact-form-input-text-2': 'var(--fg-3)',
    '--pz-contact-form-accent': 'var(--fg-1)',
    '--pz-contact-form-on-accent': 'var(--fg-inverse)',
    '--pz-contact-form-button-border': 'var(--fg-1)',
    '--pz-contact-form-focus': 'var(--border-focus)',
    '--pz-contact-form-field-focus': 'var(--border-focus)',
    '--pz-contact-form-error': 'var(--danger-strong)',
    '--pz-contact-form-error-border': 'var(--danger)',
    '--pz-contact-form-success': 'var(--success-strong)',
    '--pz-contact-form-font': 'var(--font-body)',
    '--pz-contact-form-heading-font': 'var(--font-display)',
    '--pz-contact-form-radius': 'var(--radius-md)',
    '--pz-contact-form-border': 'var(--border-subtle)',
    '--pz-contact-form-field-border': 'var(--border)',
    '--pz-contact-form-sunken': 'var(--surface-2)',
    '--pz-contact-form-tint': 'var(--surface-3)',
  } as CSSProperties
  const background = safeColor(appearance.backgroundColor, '#ffffff')
  const inputBackground = safeColor(appearance.inputBackgroundColor, background)
  const text = readableText(safeColor(appearance.textColor, '#12171c'), background)
  const accent = safeColor(appearance.accentColor, '#1d4f8c')
  const defaultError = readableText('#b42318', background) === '#b42318' ? '#b42318' : '#ffb4ab'
  const error = safeColor(appearance.errorColor, defaultError)
  const success = readableText('#166534', background) === '#166534' ? '#166534' : '#9be3b4'
  return {
    '--pz-contact-form-background': background,
    '--pz-contact-form-text': text,
    '--pz-contact-form-input-background': inputBackground,
    '--pz-contact-form-input-text': readableText(safeColor(appearance.inputTextColor, text), inputBackground),
    '--pz-contact-form-accent': accent,
    '--pz-contact-form-on-accent': readableText('#ffffff', accent),
    '--pz-contact-form-button-border': readableText(accent, background),
    '--pz-contact-form-focus': readableText(accent, background),
    '--pz-contact-form-field-focus': readableText('#525252', inputBackground),
    '--pz-contact-form-error': readableText(error, background),
    '--pz-contact-form-error-border': readableText(error, inputBackground),
    '--pz-contact-form-success': success,
    '--pz-contact-form-font': safeFont(appearance.font ?? 'plex-sans'),
    '--pz-contact-form-heading-font': safeFont(appearance.headingFont ?? 'archivo'),
    '--pz-contact-form-radius': ['2px', '8px', '16px', '32px'].find((value) => value === appearance.buttonRadius) ?? '8px',
  } as CSSProperties
}
