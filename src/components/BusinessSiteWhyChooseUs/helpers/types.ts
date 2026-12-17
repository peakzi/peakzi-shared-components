import type { BusinessSiteHeadingLevel } from '../../../utils/headingLevel'
import type { BusinessSiteServicesAppearance } from '../../BusinessSiteServices/helpers/types'

export interface BusinessSiteWhyChooseUsItem {
  id: string
  title: string
  /** Optional plain-text paragraph below the topic heading. */
  description?: string
  /** Optional decorative icon replacing the number inside the circular badge. */
  iconName?: string
}

export interface BusinessSiteWhyChooseUsAppearance extends BusinessSiteServicesAppearance {
  /** Opaque badge surface used to derive the badge tint; defaults to the section background. */
  cardBackgroundColor?: string
}

export interface BusinessSiteWhyChooseUsProps {
  title: string
  items: readonly BusinessSiteWhyChooseUsItem[]
  eyebrow?: string
  intro?: string
  /** Section heading. Default h2; accepts h2-h6 or 2-6. */
  headingLevel?: BusinessSiteHeadingLevel | undefined
  /** Topic headings. Default h3, independent of the section heading. */
  itemHeadingLevel?: BusinessSiteHeadingLevel | undefined
  /** Comfortable: gradient cards overlapping a soft header. Compact: gradient section, columns on desktop and numbered rows on mobile. */
  appearance?: BusinessSiteWhyChooseUsAppearance
  sectionId?: string
  className?: string
}
