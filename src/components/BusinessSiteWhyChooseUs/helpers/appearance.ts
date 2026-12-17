import type { CSSProperties } from 'react'
import { readableText, safeColor, safeFont } from '../../../utils/siteAppearance'
import type { BusinessSiteWhyChooseUsAppearance } from './types'

const RADII = ['2px', '8px', '16px', '32px'] as const

export function whyChooseUsStyle(appearance: BusinessSiteWhyChooseUsAppearance): CSSProperties {
  const background = safeColor(appearance.backgroundColor, '#ffffff')
  const start = safeColor(appearance.gradientStartColor, '#12171c')
  const usesPalette = appearance.gradientStartColor !== undefined || appearance.gradientEndColor !== undefined
  const text = readableText(usesPalette ? start : safeColor(appearance.textColor, start), background)
  const accent = usesPalette ? text : safeColor(appearance.accentColor, text)
  const card = safeColor(appearance.cardBackgroundColor, background)
  return {
    '--pz-business-why-background': background,
    '--pz-business-why-text': text,
    '--pz-business-why-accent': readableText(accent, background),
    '--pz-business-why-card-background': card,
    '--pz-business-why-card-text': readableText(text, card),
    '--pz-business-why-card-accent': readableText(accent, card),
    '--pz-business-why-font': safeFont(appearance.font ?? 'plex-sans'),
    '--pz-business-why-heading-font': safeFont(appearance.headingFont ?? 'archivo'),
    '--pz-business-why-radius': RADII.find(radius => radius === appearance.buttonRadius) ?? '8px',
  } as CSSProperties
}
