import { BusinessSiteHeading } from '../../internal/BusinessSiteHeading'
import { headingTag, type BusinessSiteHeadingLevel } from '../../utils/headingLevel'
import { CalendarDays, Phone, Star } from 'lucide-react'
import type { BusinessSiteMotion } from '../../utils/siteAppearance'
import { safeHref } from '../../utils/safeHref'
import { Badge } from '../Badge'
import { Button } from '../Button'
import { Card, CardBody } from '../Card'
import { locationsStyle } from './helpers/appearance'
import './BusinessSiteLocations.scss'

export interface BusinessSiteLocationLink {
  label: string
  href: string
  newTab?: boolean
}

export interface BusinessSiteLocationPhone {
  display: string
  /** A complete tel: URL supplied by the consuming application. */
  href: string
}

export interface BusinessSiteLocationRating {
  /** Rating on a five-star scale. Invalid values are omitted. */
  value: number
  reviewCount?: number
  reviewsHref?: string
}

export interface BusinessSiteLocation {
  id: string
  name: string
  /** Fully resolved location URL, including any preview query parameters. */
  href: string
  viewLabel?: string
  newTab?: boolean
  phone?: BusinessSiteLocationPhone
  rating?: BusinessSiteLocationRating
  trades?: readonly string[]
  booking?: BusinessSiteLocationLink
}

export interface BusinessSiteLocationsAppearance {
  font?: string
  headingFont?: string
  backgroundColor?: string
  /** Optional card surface; defaults to backgroundColor. */
  cardBackgroundColor?: string
  gradientStartColor?: string
  gradientEndColor?: string
  /** Legacy override, used only when no gradient palette is supplied. */
  textColor?: string
  /** Legacy override, used only when no gradient palette is supplied. */
  accentColor?: string
  /** Optional solid primary action color, matching the website header. */
  buttonColor?: string
  buttonRadius?: '2px' | '8px' | '16px' | '32px'
  /** Compact uses two wide columns with inline metadata and a row of actions. */
  density?: 'comfortable' | 'compact'
  motion?: BusinessSiteMotion
}

export interface BusinessSiteLocationsProps {
  locations: readonly BusinessSiteLocation[]
  title?: string
  /** Optional paragraph below the section heading. */
  intro?: string
  headingLevel?: BusinessSiteHeadingLevel | undefined
  itemHeadingLevel?: BusinessSiteHeadingLevel | undefined
  appearance?: BusinessSiteLocationsAppearance
  sectionId?: string
  className?: string
}

const numberFormat = new Intl.NumberFormat('en-US')

function LocationRating({ rating }: { rating: BusinessSiteLocationRating }) {
  if (!Number.isFinite(rating.value) || rating.value < 0 || rating.value > 5) return null
  const hasCount = Number.isSafeInteger(rating.reviewCount) && rating.reviewCount! >= 0
  const reviewsHref = safeHref(rating.reviewsHref)
  const reviews = hasCount
    ? `(${numberFormat.format(rating.reviewCount!)} ${rating.reviewCount === 1 ? 'review' : 'reviews'})`
    : null

  return (
    <p className="pz-business-locations__rating">
      <Star aria-hidden="true" className="pz-business-locations__star" />
      <span>{rating.value.toFixed(1)}<span className="pz-business-locations__sr-only"> out of 5 stars</span></span>
      {reviews && (reviewsHref
        ? <a className="pz-business-locations__reviews" href={reviewsHref}>{reviews}</a>
        : <span>{reviews}</span>)}
    </p>
  )
}

function LocationCard({ location, headingLevel }: { location: BusinessSiteLocation; headingLevel: BusinessSiteHeadingLevel }) {
  const name = location.name.trim()
  const href = safeHref(location.href)
  const viewLabel = location.viewLabel?.trim() || `View ${name}`
  const phoneHref = safeHref(location.phone?.href)
  const phone = location.phone?.display.trim() && phoneHref && /^tel:\+?[\d(). -]+(?:;ext=\d+)?$/i.test(phoneHref)
    ? { display: location.phone.display.trim(), href: phoneHref }
    : null
  const bookingHref = safeHref(location.booking?.href)
  const booking = bookingHref && location.booking?.label.trim() ? location.booking : null
  const trades = [...new Set((location.trades ?? []).map((trade) => trade.trim()).filter(Boolean))]

  return (
    <li className="pz-business-locations__item">
      <Card className="pz-business-locations__card">
        <CardBody className="pz-business-locations__body">
          <div className="pz-business-locations__details">
            <BusinessSiteHeading level={headingLevel} fallback="h3" className="pz-business-locations__name">{name}</BusinessSiteHeading>
            {location.rating && <LocationRating rating={location.rating} />}
            {phone && <p className="pz-business-locations__phone">{phone.display}</p>}
          </div>
          {trades.length > 0 && (
            <ul className="pz-business-locations__trades" aria-label={`Services in ${name}`}>
              {trades.map((trade) => <li key={trade}><Badge className="pz-business-locations__trade">{trade}</Badge></li>)}
            </ul>
          )}
          {(href || phone || booking) && (
            <div className="pz-business-locations__actions" data-action-count={[href, phone, booking].filter(Boolean).length}>
              {href && (
                <Button href={href} target={location.newTab ? '_blank' : '_self'} block
                  className="pz-business-locations__action pz-business-locations__view"
                  aria-label={location.viewLabel?.trim() ? `${viewLabel} — ${name}` : viewLabel}>
                  {viewLabel}
                </Button>
              )}
              {(phone || booking) && (
                <div className="pz-business-locations__secondary-actions">
                  {phone && (
                    <Button href={phone.href} variant="secondary" block
                      className="pz-business-locations__action pz-business-locations__call">
                      <Phone aria-hidden="true" />
                      <span className="pz-business-locations__desktop-call">Call {phone.display}</span>
                      <span className="pz-business-locations__mobile-call">Call now</span>
                      <span className="pz-business-locations__sr-only"> — {name}</span>
                    </Button>
                  )}
                  {booking && bookingHref && (
                    <Button href={bookingHref} variant="link" block target={booking.newTab ? '_blank' : '_self'}
                      className="pz-business-locations__action pz-business-locations__book"
                      aria-label={`${booking.label.trim()} — ${name}`}>
                      <CalendarDays aria-hidden="true" />{booking.label.trim()}
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </CardBody>
      </Card>
    </li>
  )
}

/** Account-level location selection. All links render in initial HTML; data and
 * tenant routing remain the responsibility of the consuming application. */
export function BusinessSiteLocations({ locations, title = 'Find your local team', intro,
  headingLevel = 'h3', itemHeadingLevel, appearance = {}, sectionId, className }: BusinessSiteLocationsProps) {
  const visibleLocations = (locations ?? []).filter((location) => location?.name?.trim())
  if (visibleLocations.length === 0) return null

  const sectionTitle = title.trim() || 'Find your local team'
  const columns = appearance.density === 'compact' ? Math.min(visibleLocations.length, 2)
    : visibleLocations.length <= 3 ? visibleLocations.length
    : visibleLocations.length === 5 || visibleLocations.length === 6 ? 3 : 4

  return (
    <section id={sectionId} aria-label={sectionTitle}
      className={['pz-business-locations', className].filter(Boolean).join(' ')}
      data-density={appearance.density === 'compact' ? 'compact' : 'comfortable'}
      data-motion={appearance.motion === 'subtle' ? 'subtle' : 'none'}
      style={locationsStyle(appearance)}>
      <div className="pz-business-locations__inner">
        <header className="pz-business-locations__intro">
          <BusinessSiteHeading level={headingLevel} fallback="h3" className="pz-business-locations__title">{sectionTitle}</BusinessSiteHeading>
          {intro?.trim() && <p className="pz-business-locations__lede">{intro.trim()}</p>}
        </header>
        <ul className="pz-business-locations__grid" data-columns={columns}>
          {visibleLocations.map((location) => (
            <LocationCard key={location.id} location={location} headingLevel={headingTag(itemHeadingLevel, 'h3')} />
          ))}
        </ul>
      </div>
    </section>
  )
}

BusinessSiteLocations.displayName = 'BusinessSiteLocations'
