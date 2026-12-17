import type { BusinessSiteHeadingLevel } from '../../../utils/headingLevel'
import type { BusinessSiteServicesAppearance } from '../../BusinessSiteServices/helpers/types'

export interface BusinessSiteWhyChooseUsItem {
  id: string
  title: string
  /** Optional plain-text paragraph below the topic heading. */
  description?: string
  /** Decorative icon from the shared business-site icon set. */
  iconName?: string
}

export interface BusinessSiteWhyChooseUsAppearance extends BusinessSiteServicesAppearance {
  /** Optional topic/list surface. Defaults to the section background. */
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
  /** Comfortable: responsive cards. Compact: a single-column list. */
  appearance?: BusinessSiteWhyChooseUsAppearance
  sectionId?: string
  className?: string
}
