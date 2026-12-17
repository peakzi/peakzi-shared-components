import { useId } from 'react'
import { BusinessSiteHeading } from '../../internal/BusinessSiteHeading'
import { businessSiteIcon } from '../../utils/businessSiteIcon'
import { whyChooseUsStyle } from './helpers/appearance'
import type { BusinessSiteWhyChooseUsProps } from './helpers/types'

export type {
  BusinessSiteWhyChooseUsAppearance,
  BusinessSiteWhyChooseUsItem,
  BusinessSiteWhyChooseUsProps,
} from './helpers/types'

const text = (value: unknown) => typeof value === 'string' ? value.trim() : ''

/** Server-renderable presentation. Applications own API field mapping and factual copy. */
export function BusinessSiteWhyChooseUs({ title, items, eyebrow, intro, headingLevel,
  itemHeadingLevel, appearance = {}, sectionId, className }: BusinessSiteWhyChooseUsProps) {
  const instanceId = useId()
  const headingId = `${text(sectionId) || instanceId}-heading`
  const ids = new Set<string>()
  const topics = items.flatMap(item => {
    const id = text(item?.id)
    const name = text(item?.title)
    if (!id || !name || ids.has(id)) return []
    ids.add(id)
    return [{ ...item, id, title: name, description: text(item.description), iconName: text(item.iconName) }]
  })
  if (!text(title) || !topics.length) return null

  return <section id={sectionId} aria-labelledby={headingId}
    className={['pz-business-why', className].filter(Boolean).join(' ')} style={whyChooseUsStyle(appearance)}
    data-density={appearance.density === 'compact' ? 'compact' : 'comfortable'}
    data-motion={appearance.motion === 'subtle' ? 'subtle' : 'none'}>
    <div className="pz-business-why__inner">
      <header className="pz-business-why__header">
        {text(eyebrow) && <p className="pz-business-why__eyebrow">{text(eyebrow)}</p>}
        <BusinessSiteHeading level={headingLevel} fallback="h2" id={headingId} className="pz-business-why__title">{text(title)}</BusinessSiteHeading>
        {text(intro) && <p className="pz-business-why__intro">{text(intro)}</p>}
      </header>
      <ol className="pz-business-why__items" role="list">
        {topics.map((item, index) => <li key={item.id}>
          <article className="pz-business-why__item" aria-labelledby={`${headingId}-topic-${index + 1}`}>
            <div className="pz-business-why__meta">
              <span className="pz-business-why__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {item.iconName && <span className="pz-business-why__icon" aria-hidden="true">{businessSiteIcon(item.iconName)}</span>}
            </div>
            <BusinessSiteHeading level={itemHeadingLevel} fallback="h3" id={`${headingId}-topic-${index + 1}`} className="pz-business-why__item-title">{item.title}</BusinessSiteHeading>
            {item.description && <p className="pz-business-why__description">{item.description}</p>}
          </article>
        </li>)}
      </ol>
    </div>
  </section>
}
