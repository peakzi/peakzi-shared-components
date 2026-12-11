import { BusinessSiteActionLabel, businessSiteActionAriaLabel } from '../../internal/BusinessSiteActionLabel'
import { safeHref } from '../../utils/safeHref'
import { Star } from 'lucide-react'
import { businessSiteIcon } from '../../utils/businessSiteIcon'
import { BusinessSiteHeroCarousel } from './carousel/BusinessSiteHeroCarousel'
import { heroStyle } from './helpers/appearance'
import type {
  BusinessSiteHeroAction,
  BusinessSiteHeroImage,
  BusinessSiteHeroProps,
} from './helpers/types'

export type {
  BusinessSiteHeroAction,
  BusinessSiteHeroAppearance,
  BusinessSiteHeroImage,
  BusinessSiteHeroProps,
  BusinessSiteHeroRating,
} from './helpers/types'

function headlineSize(headline: string, requested: BusinessSiteHeroProps['headlineSize']) {
  if (requested && requested !== 'auto' && ['xl', 'lg', 'md', 'sm'].includes(requested)) return requested
  if (headline.length <= 36) return 'xl'
  if (headline.length <= 70) return 'lg'
  if (headline.length <= 110) return 'md'
  return 'sm'
}

function validImages(images: BusinessSiteHeroProps['images']): BusinessSiteHeroImage[] {
  return (images ?? []).flatMap((image) => {
    const src = safeHref(image?.src, true)
    if (!src || !image.alt?.trim()) return []
    const hasDimensions = image.width !== undefined || image.height !== undefined
    if (hasDimensions && (typeof image.width !== 'number' || !Number.isFinite(image.width) || image.width <= 0 ||
      typeof image.height !== 'number' || !Number.isFinite(image.height) || image.height <= 0)) return []
    return [{ ...image, src, alt: image.alt.trim() }]
  })
}

function actionLink(action: BusinessSiteHeroAction) {
  const href = safeHref(action.href)
  if (!href || !action.label?.trim()) return null
  const newTab = action.newTab === true && /^https?:\/\//i.test(href)
  const icon = businessSiteIcon(action.iconName)
  return (
    // eslint-disable-next-line react/jsx-no-target-blank -- Both new-tab branches include noopener; the rule cannot resolve the nested conditional.
    <a
      key={action.id}
      className={`pz-business-hero__action pz-business-hero__action--${action.type === 'primary' ? 'primary' : 'secondary'}`}
      href={href}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? action.preserveReferrer === true ? 'noopener' : 'noopener noreferrer' : undefined}
      data-action-id={action.id}
      aria-label={businessSiteActionAriaLabel(action)}
    >
      {icon && action.iconPosition !== 'after' && <span aria-hidden="true">{icon}</span>}
      <span><BusinessSiteActionLabel {...action} /></span>
      {icon && action.iconPosition === 'after' && <span aria-hidden="true">{icon}</span>}
    </a>
  )
}

export function BusinessSiteHero({
  headline,
  headingId,
  variant = 'default',
  eyebrow,
  answer,
  rating,
  actions = [],
  images,
  mediaCaption,
  mediaPresentation = 'framed',
  imageFit = 'cover',
  imageBackdrop = 'solid',
  imagePosition = 'center',
  layout,
  contentOrder = 'text-first',
  background = 'surface',
  align = 'left',
  headlineSize: requestedSize = 'auto',
  formContent,
  intervalMs = 5000,
  overlay,
  appearance = {},
  className,
}: BusinessSiteHeroProps) {
  const title = headline?.trim()
  if (!title) throw new Error('BusinessSiteHero requires a non-empty headline')

  const photos = validImages(images)
  const requestedLayout = layout ?? (photos.length > 0 ? 'split' : 'flat')
  const resolvedLayout = requestedLayout === 'background' && photos.length === 0 ? 'flat'
    : requestedLayout === 'split' && photos.length === 0 && !formContent ? 'flat'
      : requestedLayout
  const showMedia = resolvedLayout === 'background' || (resolvedLayout === 'split' && !formContent)
  const showBlurredBackdrop = showMedia && imageFit === 'contain' && imageBackdrop === 'blur'
  const showAside = Boolean(formContent) && (resolvedLayout === 'split' || resolvedLayout === 'background')
  const imageFirst = resolvedLayout === 'split' && contentOrder === 'image-first'
  const motion = appearance.motion === 'subtle' ? 'subtle' : 'none'
  const autoplay = motion === 'none' || intervalMs === 0 ? 0 : Number.isFinite(intervalMs) ? Math.max(2000, intervalMs) : 5000
  const validActions = actions.filter((action) => safeHref(action?.href) && action.label?.trim())
  const ratingLabel = rating?.label?.trim()
  const ratingIcon = ratingLabel
    ? typeof rating?.iconName === 'string' && rating.iconName.trim().toLowerCase() === 'star'
      ? <Star aria-hidden="true" size={17} strokeWidth={1.75} fill="currentColor" />
      : businessSiteIcon(rating?.iconName)
    : null

  const naturalMedia = variant === 'inner-page' && mediaPresentation === 'natural' && !formContent && photos.length <= 1 &&
    (resolvedLayout === 'split' || resolvedLayout === 'flat')
  const caption = resolvedLayout === 'split' ? mediaCaption?.trim() : undefined
  const MediaTag = caption ? 'figure' : 'div'
  const media = showMedia && photos.length > 0 && (
    <MediaTag className="pz-business-hero__media">
      <BusinessSiteHeroCarousel images={photos} intervalMs={autoplay} motion={motion} showBlurredBackdrop={showBlurredBackdrop} />
      {caption && <figcaption className="pz-business-hero__caption">{caption}</figcaption>}
    </MediaTag>
  )
  const splitVisual = resolvedLayout === 'split'
    ? formContent ? <div className="pz-business-hero__aside">{formContent}</div> : media
    : null

  return (
    <section
      className={['pz-business-hero', className].filter(Boolean).join(' ')}
      data-variant={variant === 'inner-page' ? 'inner-page' : undefined}
      data-layout={resolvedLayout}
      data-media-presentation={naturalMedia ? 'natural' : undefined}
      data-image-fit={imageFit === 'contain' ? 'contain' : 'cover'}
      data-image-backdrop={showBlurredBackdrop ? 'blur' : 'solid'}
      data-image-position={imagePosition === 'left' || imagePosition === 'right' ? imagePosition : 'center'}
      data-content-order={imageFirst ? 'image-first' : 'text-first'}
      data-surface={background}
      data-align={align === 'center' && !showAside ? 'center' : 'left'}
      data-size={headlineSize(title, requestedSize)}
      data-density={appearance.density === 'compact' ? 'compact' : 'comfortable'}
      data-motion={motion}
      data-has-aside={showAside || (resolvedLayout === 'split' && Boolean(formContent))}
      style={heroStyle(appearance, resolvedLayout, background, overlay)}
    >
      {resolvedLayout === 'background' && media}
      <div className="pz-business-hero__inner">
        {imageFirst && splitVisual}
        <div className="pz-business-hero__copy">
          <div className="pz-business-hero__lead">
            {eyebrow?.trim() && <span className="pz-business-hero__eyebrow">{eyebrow.trim()}</span>}
            <h1 id={headingId} className="pz-business-hero__headline">{title}</h1>
          </div>
          {answer?.trim() && <p className="pz-business-hero__answer">{answer.trim()}</p>}
          {(ratingLabel || validActions.length > 0) && (
            <div className="pz-business-hero__engagement">
              {ratingLabel && (
                <div className="pz-business-hero__rating">
                  {ratingIcon && rating?.iconPosition !== 'after' && <span className="pz-business-hero__rating-icon" aria-hidden="true">{ratingIcon}</span>}
                  <span>{ratingLabel}</span>
                  {ratingIcon && rating?.iconPosition === 'after' && <span className="pz-business-hero__rating-icon" aria-hidden="true">{ratingIcon}</span>}
                </div>
              )}
              {validActions.length > 0 && (
                <div className="pz-business-hero__actions">{validActions.map(actionLink)}</div>
              )}
            </div>
          )}
        </div>
        {!imageFirst && splitVisual}
        {resolvedLayout === 'background' && showAside && <div className="pz-business-hero__aside">{formContent}</div>}
      </div>
    </section>
  )
}

BusinessSiteHero.displayName = 'BusinessSiteHero'
