import { useId } from 'react'
import { reviewsStyle } from './helpers/appearance'
import { uniqueReviews } from './helpers/reviews'
import type { BusinessSiteReviewsProps } from './helpers/types'
import { Review } from './review/Review'
import { ReviewsSummary } from './summary/ReviewsSummary'
import { ReviewsHeading } from './summary/ReviewsHeading'

export function BusinessSiteReviews({ detailsHeadingLevel, headingLevel,
  items,
  title = 'What our customers say',
  eyebrow = 'Reviews',
  compactHeader = 'summary',
  summary,
  viewAll,
  appearance = {},
  sectionId,
  className,
}: BusinessSiteReviewsProps) {
  const headingId = `${useId()}-heading`
  const reviews = uniqueReviews(items)
  const headingOnly = appearance.density === 'compact' && compactHeader === 'heading-only'
  if (!reviews.length) return null

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className={['pz-business-reviews', className].filter(Boolean).join(' ')}
      data-density={appearance.density === 'compact' ? 'compact' : 'comfortable'}
      data-compact-header={headingOnly ? 'heading-only' : undefined}
      data-motion={appearance.motion === 'subtle' ? 'subtle' : 'none'}
      style={reviewsStyle(appearance)}
    >
      <div className="pz-business-reviews__inner">
        {headingOnly ? <header className="pz-business-reviews__heading">
          <ReviewsHeading headingLevel={headingLevel} headingId={headingId} title={title} eyebrow={eyebrow} />
        </header> : <ReviewsSummary headingLevel={headingLevel} headingId={headingId} title={title} eyebrow={eyebrow} items={reviews} summary={summary} viewAll={viewAll} />}
        <ul className="pz-business-reviews__list" role="list" aria-label="Customer reviews" data-single={reviews.length === 1 ? 'true' : 'false'}>
          {reviews.map((item, index) => <li key={item.id}>
            <Review detailsHeadingLevel={detailsHeadingLevel} item={item} featured={index === 0 && appearance.density !== 'compact'} />
          </li>)}
        </ul>
      </div>
    </section>
  )
}

BusinessSiteReviews.displayName = 'BusinessSiteReviews'
