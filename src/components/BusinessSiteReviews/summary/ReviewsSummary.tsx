import { type BusinessSiteHeadingLevel } from '../../../utils/headingLevel'
import { ArrowUpRight } from 'lucide-react'
import { safeHref } from '../../../utils/safeHref'
import { customerMentions } from '../helpers/customer-mentions'
import { validReviewRating } from '../helpers/reviews'
import type { BusinessSiteReview, BusinessSiteReviewsProps } from '../helpers/types'
import { ReviewRating } from '../rating/ReviewRating'
import { ReviewsHeading } from './ReviewsHeading'

interface ReviewsSummaryProps {
  headingLevel?: BusinessSiteHeadingLevel | undefined
  headingId: string
  title: string
  eyebrow: string
  items: readonly BusinessSiteReview[]
  summary: BusinessSiteReviewsProps['summary']
  viewAll: BusinessSiteReviewsProps['viewAll']
}

export function ReviewsSummary({ headingLevel, headingId, title, eyebrow, items, summary, viewAll }: ReviewsSummaryProps) {
  const count = summary?.reviewCount
  const validCount = typeof count === 'number' && Number.isSafeInteger(count) && count >= 0
  const mentions = customerMentions(items, summary?.mentionCounts)
  const href = viewAll?.label.trim() ? safeHref(viewAll.href) : null
  const newTab = viewAll?.newTab === true && !!href && /^https?:\/\//i.test(href)

  return (
    <div className="pz-business-reviews__aside">
      <div className="pz-business-reviews__heading">
        <ReviewsHeading headingLevel={headingLevel} headingId={headingId} title={title} eyebrow={eyebrow} />
      </div>
      {(validReviewRating(summary?.rating) || validCount) && (
        <div className="pz-business-reviews__summary">
          <ReviewRating value={summary?.rating} showValue />
          {validCount && <p>{count.toLocaleString('en-US')} {summary?.label?.trim() || (count === 1 ? 'review' : 'reviews')}</p>}
        </div>
      )}
      {mentions.length > 0 && <div className="pz-business-reviews__mentions">
        <p className="pz-business-reviews__mentions-heading">Customers mention</p>
        <ul aria-label="Customer mentions" role="list">
          {mentions.map(({ label, count: mentionCount }) => <li key={label}>
            <span>{label}</span><span className="pz-business-reviews__mention-count">{mentionCount}</span>
          </li>)}
        </ul>
        <p className="pz-business-reviews__mentions-note">
          {summary?.mentionCounts !== undefined ? 'Based on all customer reviews.' : 'Based on the reviews shown here.'}
        </p>
      </div>}
      {href && <a className="pz-business-reviews__view-all" href={href} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined}>
        {viewAll?.label}<ArrowUpRight size={16} aria-hidden="true" />
      </a>}
    </div>
  )
}
