import { type BusinessSiteHeadingLevel } from '../../../utils/headingLevel'
import type { BusinessSiteReview } from '../helpers/types'
import { ReviewRating } from '../rating/ReviewRating'
import { BusinessSiteReviewDetails } from '../review-text/BusinessSiteReviewDetails'
import { ReviewAttribution } from './ReviewAttribution'

interface ReviewProps {
  detailsHeadingLevel?: BusinessSiteHeadingLevel | undefined
  item: BusinessSiteReview
  featured?: boolean
}

export function Review({ detailsHeadingLevel, item, featured = false }: ReviewProps) {
  return (
    <figure className={`pz-business-reviews__review${featured ? ' pz-business-reviews__featured' : ''}`}>
      <ReviewRating value={item.rating} />
      <BusinessSiteReviewDetails headingLevel={detailsHeadingLevel} item={item} featured={featured} />
      <ReviewAttribution item={item} featured={featured} />
    </figure>
  )
}
