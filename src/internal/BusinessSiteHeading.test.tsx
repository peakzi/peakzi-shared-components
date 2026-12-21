import type { ReactElement } from 'react'
import { createRef } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { BusinessSiteHeading } from './BusinessSiteHeading'
import { headingTag, type BusinessSiteHeadingLevel } from '../utils/headingLevel'
import { BusinessSiteAbout } from '../components/BusinessSiteAbout'
import { BusinessSiteAreas } from '../components/BusinessSiteAreas'
import { BusinessSiteAreasDirectory } from '../components/BusinessSiteAreasDirectory'
import { BusinessSiteBlogs } from '../components/BusinessSiteBlogs'
import { BusinessSiteContactForm } from '../components/BusinessSiteContactForm'
import { BusinessSiteContentList } from '../components/BusinessSiteContentList'
import { BusinessSiteCta } from '../components/BusinessSiteCta'
import { BusinessSiteFaq } from '../components/BusinessSiteFaq'
import { BusinessSiteHero } from '../components/BusinessSiteHero'
import { BusinessSiteLocations } from '../components/BusinessSiteLocations'
import { BusinessSiteOffers } from '../components/BusinessSiteOffers'
import { BusinessSiteProjectGallery } from '../components/BusinessSiteProjectGallery'
import { BusinessSiteReviews } from '../components/BusinessSiteReviews'
import { BusinessSiteServiceDetail } from '../components/BusinessSiteServiceDetail'
import { BusinessSiteServicePricing } from '../components/BusinessSiteServicePricing'
import { BusinessSiteServices } from '../components/BusinessSiteServices'
import { BusinessSiteServicesDirectory } from '../components/BusinessSiteServicesDirectory'
import { BusinessSiteValueShowcase } from '../components/BusinessSiteValueShowcase'
import { BusinessSiteContactDialog } from '../components/BusinessSiteContactDialog'
import { BusinessSiteOfferDetails } from '../components/BusinessSiteOffers/details/BusinessSiteOfferDetails'
import { BusinessSiteReviewDetails } from '../components/BusinessSiteReviews/review-text/BusinessSiteReviewDetails'
import { ContentFilterNavSheet } from '../components/BusinessSiteContentFilterNav/sheet/ContentFilterNavSheet'

const groups = [{ id: 'trade', trade: 'Trade', services: [{ id: 'item', title: 'Item', href: '/item' }] }]
const blogs = [{ id: 'item', title: 'Item', href: '/item' }]
const faq = [{ id: 'item', question: 'Item', answer: 'Answer' }]
const locations = [{ id: 'item', name: 'Item', href: '/item' }]
const appearance = { density: 'compact' as const, font: 'Georgia', headingFont: 'Arial', motion: 'none' as const }
type Example = { name: string; defaultTag: string; element: (level?: BusinessSiteHeadingLevel) => ReactElement }
const examples: Example[] = [
  { name: 'About subsection', defaultTag: 'H3', element: headingLevel => <BusinessSiteAbout headline="Page" headingLevel={headingLevel} sections={[{ id: 'who-we-are', title: 'Section', content: 'Body' }]} /> },
  { name: 'Areas', defaultTag: 'H3', element: headingLevel => <BusinessSiteAreas title="Section" headingLevel={headingLevel} areas={[{ id: 'item', label: 'Item' }]} /> },
  { name: 'Areas directory', defaultTag: 'H3', element: headingLevel => <BusinessSiteAreasDirectory title="Section" headingLevel={headingLevel} areas={[]} /> },
  { name: 'Blogs', defaultTag: 'H3', element: headingLevel => <BusinessSiteBlogs title="Section" headingLevel={headingLevel} items={blogs} appearance={appearance} /> },
  { name: 'Contact form', defaultTag: 'H3', element: headingLevel => <BusinessSiteContactForm title="Section" headingLevel={headingLevel} consentText="I agree to Business contacting me." onSubmit={vi.fn()} /> },
  { name: 'Content list', defaultTag: 'H3', element: headingLevel => <BusinessSiteContentList title="Section" headingLevel={headingLevel} items={blogs} /> },
  { name: 'CTA', defaultTag: 'H6', element: headingLevel => <BusinessSiteCta title="Section" headingLevel={headingLevel} actions={[{ id: 'call', label: 'Call', href: 'tel:1234567890' }]} /> },
  { name: 'FAQ', defaultTag: 'H3', element: headingLevel => <BusinessSiteFaq title="Section" headingLevel={headingLevel} items={faq} /> },
  { name: 'Locations', defaultTag: 'H3', element: headingLevel => <BusinessSiteLocations title="Section" headingLevel={headingLevel} locations={locations} /> },
  { name: 'Offers', defaultTag: 'H3', element: headingLevel => <BusinessSiteOffers title="Section" headingLevel={headingLevel} items={[{ id: 'item', title: 'Item' }]} /> },
  { name: 'Gallery', defaultTag: 'H3', element: headingLevel => <BusinessSiteProjectGallery title="Section" headingLevel={headingLevel} items={[{ src: '/image.jpg', alt: 'Item' }]} /> },
  { name: 'Reviews', defaultTag: 'H3', element: headingLevel => <BusinessSiteReviews title="Section" headingLevel={headingLevel} items={[{ id: 'item', reviewerName: 'Person', text: 'Review', rating: 5 }]} /> },
  { name: 'Pricing', defaultTag: 'H3', element: headingLevel => <BusinessSiteServicePricing title="Section" headingLevel={headingLevel} businessName="Business" service="Service" tiers={[{ name: 'Item', low: 20 }]} /> },
  { name: 'Services', defaultTag: 'H2', element: headingLevel => <BusinessSiteServices title="Section" headingLevel={headingLevel} groups={groups} /> },
  { name: 'Services directory', defaultTag: 'H2', element: headingLevel => <BusinessSiteServicesDirectory title="Section" headingLevel={headingLevel} groups={groups} /> },
  { name: 'Value showcase', defaultTag: 'H3', element: headingLevel => <BusinessSiteValueShowcase title="Section" headingLevel={headingLevel} items={[{ name: 'Item', proof: 'Evidence' }]} /> },
]
function markup(element: ReactElement) {
  const container = document.createElement('div')
  container.innerHTML = renderToStaticMarkup(element)
  return container
}
function heading(container: HTMLElement, text = 'Section') {
  const match = [...container.querySelectorAll('h1,h2,h3,h4,h5,h6')].find(item => item.textContent === text)
  expect(match, `Missing heading: ${text}`).toBeTruthy()
  return match!
}

describe.each(examples)('$name heading contract', ({ element, defaultTag }) => {
  it('uses the agreed default element', () => expect(heading(markup(element())).tagName).toBe(defaultTag))
  it.each(['h2','h3','h4','h5','h6',2,3,4,5,6] as const)('renders %s with the same classes, appearance and accessible name', level => {
    const original = markup(element())
    const changed = markup(element(level))
    const title = heading(changed)
    expect(title.tagName).toBe(typeof level === 'number' ? `H${level}` : level.toUpperCase())
    expect(title.className).toBe(heading(original).className)
    expect([...changed.querySelectorAll('[style],[data-density],[data-motion]')].map(item => [item.className,item.getAttribute('style'),item.getAttribute('data-density'),item.getAttribute('data-motion')]))
      .toEqual([...original.querySelectorAll('[style],[data-density],[data-motion]')].map(item => [item.className,item.getAttribute('style'),item.getAttribute('data-density'),item.getAttribute('data-motion')]))
    for (const labelled of changed.querySelectorAll('[aria-labelledby]')) {
      for (const id of labelled.getAttribute('aria-labelledby')!.split(' ')) {
        expect([...changed.querySelectorAll('[id]')].some(item => item.id === id)).toBe(true)
      }
    }
  })
})

describe('independent nested headings', () => {
  it.each(['h2','h3','h4','h5','h6'] as const)('forwards %s to location, offer, value and pricing cards', level => {
    const cardExamples = [
      <BusinessSiteLocations key="locations" locations={locations} itemHeadingLevel={level} />,
      <BusinessSiteOffers key="offers" items={[{ id: 'item', title: 'Item' }]} itemHeadingLevel={level} />,
      <BusinessSiteValueShowcase key="values" title="Section" items={[{ name: 'Item', proof: 'Evidence' }]} itemHeadingLevel={level} />,
      <BusinessSiteServicePricing key="pricing" businessName="Business" service="Service" itemHeadingLevel={level}
        tiers={[{ name: 'Item', included: ['Visit'], factors: [{ label: 'Access', low: 10 }] }]} nestedHeadingLevel="h5" />,
    ]
    for (const example of cardExamples) expect(heading(markup(example),'Item').tagName).toBe(level.toUpperCase())
    const pricing = markup(cardExamples[3]!)
    expect(heading(pricing,'Included').tagName).toBe('H5')
    expect(heading(pricing,'Raises the price').tagName).toBe('H5')
  })
  it.each(['h2','h3','h4','h5','h6',2,3,4,5,6] as const)('forwards %s to every unpriced service card layout', level => {
    const expected = typeof level === 'number' ? `H${level}` : level.toUpperCase()
    const layouts = {
      cards: [{ id: 'item', title: 'Item', summary: 'Summary', iconName: 'wrench', href: '/item' }],
      index: [{ id: 'item', title: 'Item', summary: 'Summary' }],
      titleOnly: [{ id: 'item', title: 'Item', href: '/item' }],
    }
    for (const services of Object.values(layouts)) {
      const render = (itemHeadingLevel?: typeof level) => markup(<BusinessSiteServices title="Section" headingLevel="h2" tradeHeadingLevel="h3"
        itemHeadingLevel={itemHeadingLevel} groups={[{ id: 'trade', trade: 'Trade', services }]} />)
      const node = render(level)
      expect(heading(node,'Item').tagName).toBe(expected)
      expect(heading(node,'Item').className).toBe(heading(render(),'Item').className)
      expect(heading(render(),'Item').tagName).toBe('H3')
      expect(heading(node).tagName).toBe('H2')
      expect(heading(node,'Trade').tagName).toBe('H3')
    }
    const invalid = markup(<BusinessSiteServices groups={[{ id: 'trade', trade: 'Trade', services: layouts.index }]} itemHeadingLevel={'h1' as never} />)
    expect(heading(invalid,'Item').tagName).toBe('H3')
  })
  it.each(['h2','h3','h4','h5','h6'] as const)('forwards %s to every blog layout, FAQ question/CTA and content context', level => {
    for (const layout of ['featured','grid'] as const) {
      const node = markup(<BusinessSiteBlogs title="Section" items={blogs} layout={layout} headingLevel="h2" itemHeadingLevel={level} />)
      expect(heading(node,'Item').tagName).toBe(level.toUpperCase())
      expect(heading(node).tagName).toBe('H2')
    }
    const node = markup(<BusinessSiteFaq title="Section" items={faq} headingLevel="h2" itemHeadingLevel={level} contact={{ title: 'Contact', headingLevel: level }} />)
    expect(heading(node,'Item').tagName).toBe(level.toUpperCase())
    expect(heading(node,'Contact').tagName).toBe(level.toUpperCase())
    expect(node.querySelector('summary')?.children).toHaveLength(1)
    expect(node.querySelector('summary')?.firstElementChild).toBe(heading(node,'Item'))
    for (const contentType of ['blogs','faqs','careers'] as const) {
      const content = markup(<BusinessSiteContentList title="Section" contentType={contentType} items={blogs} itemHeadingLevel={level} />)
      expect(heading(content,'Item').tagName).toBe(level.toUpperCase())
      const defaults = markup(<BusinessSiteContentList contentType={contentType} items={blogs} />)
      expect(heading(defaults,'Item').tagName).toBe(contentType === 'careers' ? 'H3' : 'H6')
    }
  })
  it.each(['h2','h3','h4','h5','h6'] as const)('keeps %s trade and service overrides independent from the section', level => {
    for (const element of [<BusinessSiteServices key="services" title="Section" headingLevel="h5" tradeHeadingLevel={level} itemHeadingLevel="h6" groups={groups} />,
      <BusinessSiteServicesDirectory key="directory" title="Section" headingLevel="h5" tradeHeadingLevel={level} itemHeadingLevel="h6" groups={groups} />]) {
      const node = markup(element)
      expect(heading(node).tagName).toBe('H5')
      expect(heading(node,'Trade').tagName).toBe(level.toUpperCase())
      expect(heading(node,'Item').tagName).toBe('H6')
    }
  })
  it('preserves authored answer headings and the FAQ H6 defaults', () => {
    const node = markup(<BusinessSiteFaq items={[{ ...faq[0]!, answer: <><h4>Authored</h4><p>Body</p></> }]} contact={{ title: 'Contact' }} />)
    expect(heading(node,'Authored').tagName).toBe('H4')
    expect(heading(node,'Item').tagName).toBe('H6')
    expect(heading(node,'Contact').tagName).toBe('H6')
  })
  it.each(['direct-line','invitation','service-desk'] as const)('keeps %s CTA semantics and appearance in both densities', variant => {
    for (const density of ['compact','comfortable'] as const) {
      for (const level of ['h2','h3','h4','h5','h6'] as const) {
        const node = markup(<BusinessSiteCta title="Section" headingLevel={level} variant={variant} appearance={{ ...appearance, density }}
          actions={[{ id: 'call', label: 'Call', href: 'tel:1234567890' }]} />)
        expect(heading(node).tagName).toBe(level.toUpperCase())
        expect(heading(node).className).toBe('pz-business-cta__title')
        expect(node.querySelector('section')).toHaveAttribute('data-density',density)
      }
    }
  })
  it.each(['h2','h3','h4','h5','h6'] as const)('forwards %s to review/offer dialog headings', level => {
    const offer = markup(<BusinessSiteOfferDetails title="Section" headingLevel={level}>Terms</BusinessSiteOfferDetails>)
    expect(heading(offer).tagName).toBe(level.toUpperCase())
    const review = markup(<BusinessSiteReviewDetails headingLevel={level} item={{ id: 'review', reviewerName: 'Person', text: 'A helpful visit. '.repeat(50), rating: 5 }} />)
    expect(heading(review,'Review by Person').tagName).toBe(level.toUpperCase())
  })
  it('keeps a contact dialog heading independent from the form heading', () => {
    render(<BusinessSiteContactDialog open onClose={vi.fn()} dialogTitle="Dialog" dialogHeadingLevel="h2" title="Form"
      headingLevel="h5" consentText="I agree to Business contacting me." onSubmit={vi.fn()} />)
    expect(screen.getByRole('heading',{ name: 'Dialog', level: 2 })).toBeInTheDocument()
    expect(screen.getByRole('heading',{ name: 'Form', level: 5 })).toBeInTheDocument()
    expect(screen.getByRole('dialog',{ name: 'Dialog' })).toBeInTheDocument()
  })
  it('keeps a filter drawer heading and accessible name in sync', () => {
    render(<ContentFilterNavSheet trades={[{ key: 'trade', label: 'Trade', services: ['Service'] }]} currentTradeKey="trade"
      activeService={null} hrefFor={() => '/service'} dialogTitle="Filter" headingLevel="h4" />)
    fireEvent.click(screen.getByRole('button',{ name: /change/i }))
    expect(screen.getByRole('heading',{ name: 'Filter', level: 4 })).toBeInTheDocument()
    expect(screen.getByRole('dialog',{ name: 'Filter' })).toBeInTheDocument()
  })
})

describe('shared heading renderer', () => {
  it.each([undefined,null,1,'h1','h7','H2','script',0,7,2.5,NaN,{}])('safely defaults invalid section level %s', level => expect(headingTag(level)).toBe('h3'))
  it('fixes hero and service page titles at H1, regardless of legacy runtime props', () => {
    const legacyProps = { headline: 'Section', headingLevel: 'h6' }
    expect(heading(markup(<BusinessSiteHero {...legacyProps} />)).tagName).toBe('H1')
    expect(heading(markup(<BusinessSiteServiceDetail {...legacyProps} />)).tagName).toBe('H1')
    expect(headingTag('h1','h6')).toBe('h6')
  })
  it('forwards the real heading ref, id and accessible attributes', () => {
    const ref = createRef<HTMLHeadingElement>()
    const { rerender } = render(<BusinessSiteHeading headingRef={ref} level="h6" id="title" tabIndex={-1}>Section</BusinessSiteHeading>)
    expect(ref.current?.tagName).toBe('H6')
    ref.current?.focus()
    expect(document.activeElement).toBe(ref.current)
    rerender(<BusinessSiteHeading headingRef={ref} level="h2" id="title">Section</BusinessSiteHeading>)
    expect(ref.current?.tagName).toBe('H2')
    expect(ref.current?.id).toBe('title')
  })
})
