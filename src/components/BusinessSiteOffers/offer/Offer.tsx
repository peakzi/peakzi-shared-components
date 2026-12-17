import { BusinessSiteHeading } from '../../../internal/BusinessSiteHeading'
import { type BusinessSiteHeadingLevel } from '../../../utils/headingLevel'
import { ArrowUpRight, Scissors } from 'lucide-react'
import { safeHref } from '../../../utils/safeHref'
import { offerExpiry } from '../helpers/expiry'
import type { BusinessSiteOffer } from '../helpers/types'
import { OfferCopy } from './OfferCopy'
import { offerPreview } from './offer-preview'
import { BusinessSiteOfferDetails } from '../details/BusinessSiteOfferDetails'

export function Offer({ detailsHeadingLevel, headingLevel, item, preview = false, detailsHref }: { detailsHeadingLevel?: BusinessSiteHeadingLevel | undefined; headingLevel?: BusinessSiteHeadingLevel | undefined; item: BusinessSiteOffer; preview?: boolean; detailsHref?: string | undefined }) {
  const expiry = offerExpiry(item.expiresOn)
  const href = item.action?.label.trim() ? safeHref(item.action.href) : null
  const newTab = item.action?.newTab === true && !!href && /^https?:\/\//i.test(href)
  const excerpt = offerPreview(item.description)
  const showDetails = preview && (excerpt.shortened || !!item.features?.some((feature) => feature.trim()))
  const badgeClassName = ['pz-business-offers__badge', (item.badge?.trim().length ?? 0) > 10 && 'pz-business-offers__badge--long'].filter(Boolean).join(' ')
  const expiryCopy = expiry && <p className="pz-business-offers__expiry">Expires <time dateTime={expiry.dateTime}>{expiry.label}</time></p>
  // eslint-disable-next-line react/jsx-no-target-blank -- Both new-tab branches include noopener; the rule cannot resolve the nested conditional.
  const action = href && <a className="pz-business-offers__action" data-action-id="offer" href={href} target={newTab ? '_blank' : undefined} rel={newTab ? item.action?.preserveReferrer === true ? 'noopener' : 'noopener noreferrer' : undefined}>
    {item.action?.label}<ArrowUpRight size={16} aria-hidden="true" />
  </a>

  return (
    <article className="pz-business-offers__offer">
      <div className="pz-business-offers__content">
        {item.badge?.trim() && <span className={badgeClassName}>{item.badge}</span>}
        <Scissors className="pz-business-offers__ticket-icon" size={18} aria-hidden="true" />
        <div className="pz-business-offers__copy">
          <BusinessSiteHeading level={headingLevel} fallback="h3" className="pz-business-offers__item-title">{item.title}</BusinessSiteHeading>
          <OfferCopy item={item} description={preview ? excerpt.description : item.description} includeFeatures={!preview} />
        </div>
      </div>
      {(expiry || action || showDetails) && <div className="pz-business-offers__footer">
        {expiryCopy}
        {(showDetails || action) && <div className="pz-business-offers__footer-actions">
          {showDetails && <BusinessSiteOfferDetails headingLevel={detailsHeadingLevel} title={item.title} href={detailsHref}>
            {item.badge?.trim() && <span className={badgeClassName}>{item.badge}</span>}
            <OfferCopy item={item} />{expiryCopy}{action}
          </BusinessSiteOfferDetails>}
          {action}
        </div>}
      </div>}
    </article>
  )
}
