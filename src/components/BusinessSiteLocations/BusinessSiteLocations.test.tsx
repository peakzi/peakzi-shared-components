import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { BusinessSiteLocations } from './BusinessSiteLocations'
import type { BusinessSiteLocation } from './BusinessSiteLocations'

const locations: BusinessSiteLocation[] = [
  { id: 'centerville', name: 'Centerville, OH', href: '/centerville/?domain=localhost%3A3001', viewLabel: 'View Centerville',
    phone: { display: '(937) 555-0101', href: 'tel:+19375550101' },
    rating: { value: 4.9, reviewCount: 1895, reviewsHref: 'https://example.com/reviews' },
    trades: ['Plumbing', 'Electrical', 'HVAC'], booking: { label: 'Book online', href: 'https://example.com/book', newTab: true } },
  { id: 'peru', name: 'Peru, IN', href: '/peru/' },
]

describe('BusinessSiteLocations', () => {
  it('renders optional intro and native destination links in server HTML without nested anchors', () => {
    const html = renderToStaticMarkup(<BusinessSiteLocations locations={locations} title="Our locations" intro="Choose your local team." />)
    expect(html).toContain('Choose your local team.')
    const { container } = render(<BusinessSiteLocations locations={locations} title="Our locations" />)
    expect(screen.getByRole('region', { name: 'Our locations' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View Centerville — Centerville, OH' })).toHaveAttribute('href', '/centerville/?domain=localhost%3A3001')
    expect(screen.getByRole('link', { name: /Call \(937\) 555-0101.*Centerville, OH/ })).toHaveAttribute('href', 'tel:+19375550101')
    expect(screen.getByRole('link', { name: 'Book online — Centerville, OH' })).toHaveAttribute('rel', 'noopener noreferrer')
    expect(container.querySelector('a a')).toBeNull()
    expect(html).toContain('href="/centerville/?domain=localhost%3A3001"')
    expect(html).toContain('href="tel:+19375550101"')
    expect(html).toContain('href="https://example.com/book"')
  })

  it('supports a page heading and corresponding card heading levels', () => {
    render(<BusinessSiteLocations locations={locations} headingLevel="h1" />)
    expect(screen.getByRole('heading', { level: 1, name: 'Find your local team' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Peru, IN' })).toBeInTheDocument()
  })

  it('omits unavailable metadata/actions and whitespace-only intro without inventing business data', () => {
    const { container } = render(<BusinessSiteLocations locations={[locations[1]!]} intro="  " />)
    expect(screen.getByRole('heading', { level: 3, name: 'Peru, IN' })).toBeInTheDocument()
    expect(screen.getAllByRole('link')).toHaveLength(1)
    expect(container.querySelector('.pz-business-locations__lede')).toBeNull()
    expect(container.querySelector('.pz-business-locations__rating')).toBeNull()
    expect(container.querySelector('.pz-business-locations__trades')).toBeNull()
    expect(container.querySelector('.pz-business-locations__secondary-actions')).toBeNull()
  })

  it('renders supplied ratings and review totals, and deduplicates trimmed trade labels', () => {
    render(<BusinessSiteLocations locations={[{ ...locations[0]!, trades: [' Plumbing ', 'Plumbing', '', ' HVAC '] }]} />)
    expect(screen.getByText('4.9')).toBeInTheDocument()
    expect(screen.getByText('out of 5 stars')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '(1,895 reviews)' })).toHaveAttribute('href', 'https://example.com/reviews')
    expect(within(screen.getByRole('list', { name: 'Services in Centerville, OH' })).getAllByRole('listitem')).toHaveLength(2)
  })

  it.each([Number.NaN, Number.POSITIVE_INFINITY, -1, 5.1])('omits invalid rating %s', (value) => {
    const { container } = render(<BusinessSiteLocations locations={[{ ...locations[1]!, rating: { value, reviewCount: 7 } }]} />)
    expect(container.querySelector('.pz-business-locations__rating')).toBeNull()
  })

  it.each([0, 1])('keeps real zero ratings and a %i review count', (reviewCount) => {
    render(<BusinessSiteLocations locations={[{ ...locations[1]!, rating: { value: 0, reviewCount } }]} />)
    expect(screen.getByText('0.0')).toBeInTheDocument()
    expect(screen.getByText(`(${reviewCount} ${reviewCount === 1 ? 'review' : 'reviews'})`)).toBeInTheDocument()
  })

  it.each([-1, 1.5, Number.NaN])('omits an invalid review total %s while keeping its rating', (reviewCount) => {
    const { container } = render(<BusinessSiteLocations locations={[{ ...locations[1]!, rating: { value: 4, reviewCount } }]} />)
    expect(screen.getByText('4.0')).toBeInTheDocument()
    expect(container.textContent).not.toContain('reviews')
  })

  it.each(['javascript:alert(1)', '//example.com', 'data:text/html,unsafe'])('never renders unsafe destinations %s', (href) => {
    const { container } = render(<BusinessSiteLocations locations={[{ ...locations[0]!, href,
      phone: { display: 'Unsafe', href }, rating: { value: 4, reviewCount: 12, reviewsHref: href }, booking: { label: 'Book', href } }]} />)
    expect(container.querySelector('a')).toBeNull()
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByText('(12 reviews)')).toBeInTheDocument()
  })

  it('omits a call action when the phone destination is not a tel URL or its display is blank', () => {
    const { container } = render(<BusinessSiteLocations locations={[
      { ...locations[1]!, phone: { display: 'Phone', href: 'https://example.com' } },
      { ...locations[1]!, id: 'blank-phone', phone: { display: ' ', href: 'tel:1234567890' } },
    ]} />)
    expect(container.querySelector('.pz-business-locations__call')).toBeNull()
  })

  it('returns nothing when no locations have a display name', () => {
    const { container } = render(<BusinessSiteLocations locations={[{ id: 'blank', name: ' ', href: '/blank/' }]} />)
    expect(container).toBeEmptyDOMElement()
    expect(renderToStaticMarkup(<BusinessSiteLocations locations={[]} />)).toBe('')
  })

  it.each([[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '3'], [6, '3'], [8, '4']])('balances %i locations into %s desktop columns', (count, columns) => {
    const { container } = render(<BusinessSiteLocations locations={Array.from({ length: Number(count) }, (_, index) => ({ ...locations[1]!, id: `${index}` }))} />)
    expect(container.querySelector('.pz-business-locations__grid')).toHaveAttribute('data-columns', columns)
  })

  it('defaults to comfortable density and supports compact and reduced-motion preferences', () => {
    const { container, rerender } = render(<BusinessSiteLocations locations={locations} />)
    expect(container.querySelector('section')).toHaveAttribute('data-density', 'comfortable')
    expect(container.querySelector('section')).toHaveAttribute('data-motion', 'none')
    rerender(<BusinessSiteLocations locations={locations} appearance={{ density: 'compact', motion: 'subtle' }} sectionId="locations" className="consumer-class" />)
    expect(container.querySelector('section')).toHaveAttribute('data-density', 'compact')
    expect(container.querySelector('section')).toHaveAttribute('data-motion', 'subtle')
    expect(container.querySelector('section')).toHaveAttribute('id', 'locations')
    expect(container.querySelector('section')).toHaveClass('consumer-class')
  })

  it('passes body/heading fonts, card surface, palette, and radius through the site appearance helpers', () => {
    const { container } = render(<BusinessSiteLocations locations={locations} appearance={{ font: 'Nunito Sans', headingFont: 'Open Sans',
      backgroundColor: '#fff8ee', cardBackgroundColor: '#ffffff', gradientStartColor: '#17392f', gradientEndColor: '#416951', buttonRadius: '16px',
      textColor: '#ff0000', accentColor: '#00ff00' }} />)
    const style = container.querySelector('section')!.getAttribute('style')!
    expect(style).toContain('--pz-business-locations-font: "Nunito Sans", Arial, sans-serif')
    expect(style).toContain('--pz-business-locations-heading-font: "Open Sans", Arial, sans-serif')
    expect(style).toContain('--pz-business-locations-background: #fff8ee')
    expect(style).toContain('--pz-business-locations-card-background: #ffffff')
    expect(style).toContain('--pz-business-locations-radius: 16px')
    expect(style).toContain('--pz-business-locations-fill: linear-gradient(135deg, #17392f, #416951)')
    expect(style).not.toContain('#ff0000')
    expect(style).not.toContain('#00ff00')
  })

  it('supports a header-matched primary button color independently of the palette', () => {
    const { container } = render(<BusinessSiteLocations locations={locations} appearance={{ gradientStartColor: '#17392f', buttonColor: '#ee383d' }} />)
    expect(container.querySelector('section')!.getAttribute('style')).toContain('--pz-business-locations-fill: linear-gradient(135deg, #ee383d, #ee383d)')
  })

  it('supports legacy colors and falls back safely for invalid appearance values', () => {
    const { container, rerender } = render(<BusinessSiteLocations locations={locations} appearance={{ backgroundColor: '#102030', textColor: '#ffffff', accentColor: '#ffcc00' }} />)
    expect(container.querySelector('section')!.getAttribute('style')).toContain('--pz-business-locations-text: #ffffff')
    expect(container.querySelector('section')!.getAttribute('style')).toContain('--pz-business-locations-accent: #ffcc00')
    rerender(<BusinessSiteLocations locations={locations} appearance={{ backgroundColor: 'url(unsafe)', font: 'bad; color: red' }} />)
    expect(container.querySelector('section')!.getAttribute('style')).not.toContain('unsafe')
    expect(container.querySelector('section')!.getAttribute('style')).not.toContain('bad;')
  })
})
