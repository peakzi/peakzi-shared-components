import type { CSSProperties } from 'react'
import { mixColors, readableGradient, readableText, safeColor, safeFont } from '../../../utils/siteAppearance'
import type { BusinessSiteWhyChooseUsAppearance } from './types'

const RADII = ['2px', '8px', '16px', '32px'] as const

export function whyChooseUsStyle(appearance: BusinessSiteWhyChooseUsAppearance): CSSProperties {
  const background = safeColor(appearance.backgroundColor, '#ffffff')
  const start = safeColor(appearance.gradientStartColor, '#12171c')
  const usesPalette = appearance.gradientStartColor !== undefined || appearance.gradientEndColor !== undefined
  const end = safeColor(appearance.gradientEndColor, usesPalette ? start : safeColor(appearance.accentColor, start))
  const text = readableText(usesPalette ? start : safeColor(appearance.textColor, start), background)
  const accent = usesPalette ? end : safeColor(appearance.accentColor, text)
  const card = safeColor(appearance.cardBackgroundColor, background)
  const cardText = readableText(text, card)
  // Borders/tints keep the actual brand color; text gets a separate contrast check.
  const cardAccent = accent
  const badge = mixColors(cardAccent, card, .1)
  const header = readableGradient(background, start, end)
  const soft = mixColors(accent, background, .1)
  const softText = readableText(text, soft)
  const fillDescription = readableGradient(soft, start, end).text
  return {
    '--pz-business-why-background': background,
    '--pz-business-why-text': text,
    '--pz-business-why-accent': readableText(accent, background),
    '--pz-business-why-fill': `linear-gradient(135deg in srgb, ${start}, ${end})`,
    '--pz-business-why-on-fill': header.text,
    '--pz-business-why-fill-overlay': header.overlay,
    '--pz-business-why-fill-description': fillDescription,
    '--pz-business-why-soft-background': soft,
    '--pz-business-why-soft-text': softText,
    '--pz-business-why-soft-description': readableText(mixColors(softText, soft, .7), soft),
    '--pz-business-why-card-background': card,
    '--pz-business-why-card-text': cardText,
    '--pz-business-why-card-accent': cardAccent,
    '--pz-business-why-description': readableText(mixColors(cardText, card, .7), card),
    '--pz-business-why-badge-background': badge,
    '--pz-business-why-badge-text': readableText(cardAccent, badge),
    '--pz-business-why-font': safeFont(appearance.font ?? 'plex-sans'),
    '--pz-business-why-heading-font': safeFont(appearance.headingFont ?? 'archivo'),
    '--pz-business-why-radius': RADII.find(radius => radius === appearance.buttonRadius) ?? '8px',
  } as CSSProperties
}
