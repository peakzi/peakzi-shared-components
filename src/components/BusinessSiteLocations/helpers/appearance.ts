import type { CSSProperties } from 'react'
import { readableText, safeColor, safeFont } from '../../../utils/siteAppearance'
import type { BusinessSiteLocationsAppearance } from '../BusinessSiteLocations'

const RADII = ['2px', '8px', '16px', '32px'] as const

export function locationsStyle(appearance: BusinessSiteLocationsAppearance): CSSProperties {
  const background = safeColor(appearance.backgroundColor, '#ffffff')
  const start = safeColor(appearance.gradientStartColor, '#12171c')
  const end = safeColor(appearance.gradientEndColor, start)
  const usesPalette = appearance.gradientStartColor !== undefined || appearance.gradientEndColor !== undefined
  const text = readableText(usesPalette ? start : safeColor(appearance.textColor, start), background)
  const accent = readableText(usesPalette ? text : safeColor(appearance.accentColor, text), background)
  const cardBackground = safeColor(appearance.cardBackgroundColor, background)
  const button = safeColor(appearance.buttonColor, '')
  const fillStart = button || (!usesPalette && appearance.accentColor ? accent : start)
  const fillEnd = button || (!usesPalette && appearance.accentColor ? accent : end)

  return {
    '--pz-business-locations-background': background,
    '--pz-business-locations-card-background': cardBackground,
    '--pz-business-locations-card-text': readableText(text, cardBackground),
    '--pz-business-locations-card-accent': readableText(accent, cardBackground),
    '--pz-business-locations-text': text,
    '--pz-business-locations-accent': accent,
    '--pz-business-locations-fill': `linear-gradient(135deg, ${fillStart}, ${fillEnd})`,
    '--pz-business-locations-on-fill': readableText(background, fillStart),
    '--pz-business-locations-font': safeFont(appearance.font ?? 'plex-sans'),
    '--pz-business-locations-heading-font': safeFont(appearance.headingFont ?? 'archivo'),
    '--pz-business-locations-radius': RADII.find((radius) => radius === appearance.buttonRadius) ?? '8px',
  } as CSSProperties
}
