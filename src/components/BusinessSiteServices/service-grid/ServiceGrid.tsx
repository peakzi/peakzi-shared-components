import { BusinessSiteHeading } from '../../../internal/BusinessSiteHeading'
import { type BusinessSiteHeadingLevel } from '../../../utils/headingLevel'
import { ArrowRight } from 'lucide-react'
import { safeHref } from '../../../utils/safeHref'
import type { BusinessSiteServiceItem } from '../helpers/types'
import { serviceVisual } from '../service-name/ServiceName'

export function ServiceGrid({ services, headingLevel }: {
  services: readonly BusinessSiteServiceItem[]
  headingLevel: BusinessSiteHeadingLevel
}) {
  const items = services.map(service => ({ service, href: safeHref(service.href), visual: serviceVisual(service) }))
  // A complete group of informational descriptions uses the numbered index.
  // Mixed data keeps each item's link/media without inventing missing values.
  const isIndex = items.every(({ service, href, visual }) => service.summary?.trim() && !href && !visual)
  return (
    <ul className="pz-business-services__grid" role="list" data-presentation={isIndex ? 'index' : 'cards'}>
      {items.map(({ service, href, visual }, index) => {
        const summary = service.summary?.trim()
        const titleOnly = !summary && !visual
        const content = <>
          <div className="pz-business-services__card-top">
            {isIndex
              ? <span className="pz-business-services__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              : visual}
            <BusinessSiteHeading level={headingLevel} fallback="h3" className="pz-business-services__card-title">{service.title.trim()}</BusinessSiteHeading>
            {href && <span className="pz-business-services__arrow" aria-hidden="true"><ArrowRight size={18} /></span>}
          </div>
          {summary && <p className="pz-business-services__summary">{summary}</p>}
        </>
        return (
          <li key={service.id}>
            {href
              ? <a className="pz-business-services__card" data-title-only={titleOnly || undefined} href={href}>{content}</a>
              : <article className="pz-business-services__card" data-title-only={titleOnly || undefined}>{content}</article>}
          </li>
        )
      })}
    </ul>
  )
}
