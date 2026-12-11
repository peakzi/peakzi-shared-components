import type { ReactNode } from 'react'
import type { BusinessSiteMotion } from '../../../utils/siteAppearance'

export interface BusinessSiteHeroImage {
  src: string
  alt: string
  width?: number
  height?: number
}

export interface BusinessSiteHeroAction {
  id: string
  label: string
  /** Optional full label on desktop; label stays visible in the mobile layout. */
  desktopLabel?: string
  href: string
  type: 'primary' | 'secondary'
  iconName?: string
  iconPosition?: 'before' | 'after'
  newTab?: boolean
  /** Opt in only for links to the business main website. Other destinations keep referrer suppression. */
  preserveReferrer?: boolean
}

export interface BusinessSiteHeroRating {
  label: string
  iconName?: string
  iconPosition?: 'before' | 'after'
}

export interface BusinessSiteHeroAppearance {
  font?: string
  headingFont?: string
  backgroundColor?: string
  /** Surface and text for floating hero gallery controls. */
  galleryBackgroundColor?: string
  galleryTextColor?: string
  /** Optional gradient end color, independent of CTA accent color. */
  gradientEndColor?: string
  textColor?: string
  accentColor?: string
  /** Rating icon colour, independent of the CTA accent. Defaults to accentColor. */
  ratingIconColor?: string
  buttonRadius?: '2px' | '8px' | '16px' | '32px'
  density?: 'comfortable' | 'compact'
  motion?: BusinessSiteMotion
}

export interface BusinessSiteHeroProps {
  /** Use once per page: this component renders the page's h1. */
  headline: string
  /** Optional stable anchor for the page heading. */
  headingId?: string
  /** Inner pages share compact spacing while retaining their supplied theme settings. */
  variant?: 'default' | 'inner-page'
  eyebrow?: string
  answer?: string
  rating?: BusinessSiteHeroRating
  actions?: readonly BusinessSiteHeroAction[]
  /** One image is static; multiple images render a carousel. */
  images?: readonly BusinessSiteHeroImage[]
  /** Optional visible caption below split-photo media; omitted for backgrounds and forms. */
  mediaCaption?: string
  /** Compact uncropped single-photo styling for inner pages; carousels and backgrounds retain their current presentation. */
  mediaPresentation?: 'framed' | 'natural'
  /** Cover fills the frame; contain keeps the entire image visible. */
  imageFit?: 'cover' | 'contain'
  /** In split or background + contain mode, blur a second copy behind the full image. */
  imageBackdrop?: 'solid' | 'blur'
  /** Horizontal image placement within its frame. Defaults to center. */
  imagePosition?: 'left' | 'center' | 'right'
  layout?: 'flat' | 'split' | 'background'
  /** Desktop split order. Mobile shows the headline and actions before the media, with the answer below. */
  contentOrder?: 'text-first' | 'image-first'
  background?: 'surface' | 'tint' | 'soft' | 'gradient' | 'ink'
  align?: 'left' | 'center'
  headlineSize?: 'auto' | 'xl' | 'lg' | 'md' | 'sm'
  /** Form shown beside the copy, typically a compact `BusinessSiteContactForm`. In a split layout it replaces the image column. */
  formContent?: ReactNode
  /** Carousel autoplay in milliseconds. Requires subtle motion; 0 disables it. */
  intervalMs?: number
  /** Darkness of a photo-background overlay; clamped to 0.55–0.85. */
  overlay?: number
  appearance?: BusinessSiteHeroAppearance
  className?: string
}
