import { BusinessSiteHeading } from '../../../internal/BusinessSiteHeading'
import { type BusinessSiteHeadingLevel } from '../../../utils/headingLevel'
export interface ReviewsHeadingProps {
  headingLevel?: BusinessSiteHeadingLevel | undefined
  headingId: string
  title: string
  eyebrow: string
}

export function ReviewsHeading({ headingLevel, headingId, title, eyebrow }: ReviewsHeadingProps) {
  return <>
    {eyebrow.trim() && <p className="pz-business-reviews__eyebrow">{eyebrow}</p>}
    <BusinessSiteHeading level={headingLevel} fallback="h3" className="pz-business-reviews__title" id={headingId}>{title.trim() || 'What our customers say'}</BusinessSiteHeading>
  </>
}
