import { BusinessSiteHeading } from '../../../internal/BusinessSiteHeading'
import { type BusinessSiteHeadingLevel } from '../../../utils/headingLevel'
import { businessSiteIcon } from '../../../utils/businessSiteIcon'
import { safeHref } from '../../../utils/safeHref'
import type { BusinessSiteServiceItem } from '../helpers/types'

export function serviceVisual(service: BusinessSiteServiceItem) {
  const image = service.image
  const imageSrc = safeHref(image?.src, true)
  const hasImage = image && imageSrc && image.alt?.trim() && Number.isFinite(image.width) && image.width > 0
    && Number.isFinite(image.height) && image.height > 0
  const icon = service.iconName?.trim() ? businessSiteIcon(service.iconName) : null
  if (!hasImage && !icon) return null
  return (
    <>
      {hasImage && <img className="pz-business-services__image" src={imageSrc} alt={image.alt.trim()} width={image.width} height={image.height} loading="lazy" />}
      {icon && <span className="pz-business-services__item-icon" aria-hidden="true">{icon}</span>}
    </>
  )
}

export function ServiceName({ service, headingLevel = 'span' }: {
  service: BusinessSiteServiceItem
  headingLevel?: BusinessSiteHeadingLevel | 'span'
}) {
  return (
    <>
      {serviceVisual(service)}
      <div className="pz-business-services__card-copy">
        <BusinessSiteHeading level={headingLevel} fallback="h3" allowSpan className="pz-business-services__card-title">{service.title.trim()}</BusinessSiteHeading>
        {service.summary?.trim() && <p className="pz-business-services__summary">{service.summary.trim()}</p>}
      </div>
    </>
  )
}
