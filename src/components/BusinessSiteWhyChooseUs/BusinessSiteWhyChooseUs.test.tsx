import { render, screen, within } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BusinessSiteWhyChooseUs } from './BusinessSiteWhyChooseUs'

const items = [
  { id: 'owner', title: 'Owner-led service', description: 'Talk directly with the owner.' },
  { id: 'care', title: 'Care for your home', description: 'A tidy work area.' },
] as const

describe('BusinessSiteWhyChooseUs', () => {
  it('renders the design structure in accessible initial HTML with H2/H3 defaults', () => {
    const html = renderToStaticMarkup(<BusinessSiteWhyChooseUs title="Why choose us" items={items} intro="Your local team." />)
    expect(html).toContain('Talk directly with the owner.')
    expect(html).toContain('<p class="pz-business-why__description">A tidy work area.</p>')
    expect(html).not.toContain('<h1')
    const { container } = render(<BusinessSiteWhyChooseUs title="Why choose us" items={items} eyebrow="Local expertise" intro="Your local team." />)
    const section = screen.getByRole('region', { name: 'Why choose us' })
    expect(within(section).getByRole('heading', { level: 2 })).toHaveTextContent('Why choose us')
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(2)
    expect(within(section).getAllByRole('listitem')).toHaveLength(2)
    expect(container.querySelectorAll('.pz-business-why__badge[aria-hidden="true"]')).toHaveLength(2)
    expect(container.querySelector('.pz-business-why__icon')).toBeNull()
    expect(screen.getByText('Your local team.').tagName).toBe('P')
    expect(container.querySelector('a,button')).toBeNull()
  })

  it('uses an optional icon in place of the number, inside the same decorative badge', () => {
    const { container }=render(<BusinessSiteWhyChooseUs title="Why" items={[{ ...items[0], iconName:'user' },items[1]]} />)
    const badges=container.querySelectorAll('.pz-business-why__badge')
    expect(badges[0]).toHaveAttribute('aria-hidden','true')
    expect(badges[0]?.querySelector('.pz-business-why__icon')).toBeInTheDocument()
    expect(badges[0]?.querySelector('.pz-business-why__number')).toBeNull()
    expect(badges[1]).toHaveTextContent('02')
    expect(screen.getByRole('article',{ name:'Owner-led service' })).toBeInTheDocument()
  })

  it.each(['comfortable','compact'] as const)('keeps a single ordered copy with heading/number grouped for responsive %s layouts', density => {
    const { container }=render(<BusinessSiteWhyChooseUs title="Why" items={items} appearance={{ density }} />)
    expect(container.querySelectorAll('.pz-business-why__items')).toHaveLength(1)
    expect(screen.getAllByRole('article')).toHaveLength(items.length)
    for(const article of screen.getAllByRole('article')) {
      const group=article.querySelector('.pz-business-why__item-heading')
      expect(group?.querySelector('.pz-business-why__badge')).toBeInTheDocument()
      expect(group?.querySelector('.pz-business-why__item-title')).toBeInTheDocument()
      expect(article.querySelector('.pz-business-why__description')?.parentElement).toBe(article)
    }
  })

  it.each(['h2','h3','h4','h5','h6',2,3,4,5,6] as const)('supports independent %s topic and section headings without changing title styling', level => {
    const { rerender, container } = render(<BusinessSiteWhyChooseUs title="Section" items={items} headingLevel={level} itemHeadingLevel="h6" />)
    const numeric = typeof level === 'number' ? level : Number(level.slice(1))
    expect(screen.getByRole('heading', { level: numeric, name: 'Section' })).toHaveClass('pz-business-why__title')
    expect(screen.getByRole('heading', { level: 6, name: 'Owner-led service' })).toHaveClass('pz-business-why__item-title')
    const labelId = container.querySelector('section')?.getAttribute('aria-labelledby')
    rerender(<BusinessSiteWhyChooseUs title="Section" items={items} headingLevel="h2" itemHeadingLevel={level} />)
    expect(screen.getByRole('heading', { level: numeric, name: 'Owner-led service' })).toHaveClass('pz-business-why__item-title')
    expect(container.querySelector('section')).toHaveAttribute('aria-labelledby', labelId)
    expect(screen.getByRole('heading', { name: 'Section' }).id).toBe(labelId)
  })

  it.each(['comfortable','compact'] as const)('preserves numbered topic cards and theme settings in %s mode', density => {
    const { container } = render(<BusinessSiteWhyChooseUs title="Why choose us" items={items}
      appearance={{ density, motion: 'subtle', font: 'Georgia', headingFont: 'Arial', backgroundColor: '#fff8ee',
        cardBackgroundColor: '#ffffff', gradientStartColor: '#17392f', gradientEndColor: '#416951', buttonRadius: '16px' }} />)
    const section = screen.getByRole('region')
    expect(section).toHaveAttribute('data-density', density)
    expect(section).toHaveAttribute('data-motion', 'subtle')
    expect(section.getAttribute('style')).toContain('--pz-business-why-radius: 16px')
    expect(section.getAttribute('style')).toContain('--pz-business-why-card-background: #ffffff')
    expect(section.getAttribute('style')).toContain('--pz-business-why-text: #17392f')
    expect(section.getAttribute('style')).toContain('Georgia')
    expect(section.getAttribute('style')).toContain('Arial')
    expect(screen.getByRole('list').tagName).toBe('OL')
    expect([...container.querySelectorAll('.pz-business-why__number')].map(item => item.textContent)).toEqual(['01','02'])
    expect(screen.getByRole('article', { name: 'Owner-led service' })).toBeInTheDocument()
    expect(container.querySelectorAll('.pz-business-why__items > li')).toHaveLength(2)
  })

  it('omits empty optional content, descriptions and decorative icon spaces', () => {
    const { container } = render(<BusinessSiteWhyChooseUs title="Why" items={[{ id: 'one', title: 'Topic', description: ' ', iconName: ' ' }]}
      eyebrow=" " intro=" " />)
    for (const name of ['eyebrow','intro','description','icon']) expect(container.querySelector(`.pz-business-why__${name}`)).toBeNull()
    expect(screen.getByRole('heading', { name: 'Topic' })).toBeInTheDocument()
    expect(container.querySelector('section')).toHaveAttribute('data-motion', 'none')
  })

  it('omits an empty section and unusable topics, keeping unique IDs in API order', () => {
    expect(renderToStaticMarkup(<BusinessSiteWhyChooseUs title=" " items={items} />)).toBe('')
    expect(renderToStaticMarkup(<BusinessSiteWhyChooseUs title="Why" items={[]} />)).toBe('')
    expect(renderToStaticMarkup(<BusinessSiteWhyChooseUs title="Why" items={[{ id: '', title: 'Topic' }, { id: 'blank', title: ' ' }]} />)).toBe('')
    render(<BusinessSiteWhyChooseUs title="Why" items={[...items, { ...items[0], title: 'Duplicate' }, { id: 'third', title: 'Third' }]} />)
    expect(screen.getAllByRole('heading', { level: 3 }).map(item => item.textContent)).toEqual(['Owner-led service','Care for your home','Third'])
  })

  it('escapes topic and answer copy and renders a complete no-icon card by default', () => {
    const { container } = render(<BusinessSiteWhyChooseUs title="<script>Why</script>"
      items={[{ id: 'one', title: '<b>Topic</b>', description: '<script>Body</script>' }]} />)
    expect(container.querySelector('script,b,a')).toBeNull()
    expect(screen.getByText('<script>Body</script>').tagName).toBe('P')
    expect(container.querySelector('.pz-business-why__icon')).toBeNull()
    expect(screen.getByRole('article', { name: '<b>Topic</b>' })).toContainElement(screen.getByText('<script>Body</script>'))
    expect(screen.getByText('01')).toHaveAttribute('aria-hidden', 'true')
  })

  it('uses unique labels across instances and preserves an explicit section anchor and custom class', () => {
    const { container } = render(<><BusinessSiteWhyChooseUs title="One" items={items} />
      <BusinessSiteWhyChooseUs title="Two" items={items} />
      <BusinessSiteWhyChooseUs title="Three" items={items} sectionId="why-us" className="custom" /></>)
    const ids = [...container.querySelectorAll('section')].map(item => item.getAttribute('aria-labelledby'))
    expect(new Set(ids).size).toBe(3)
    expect(screen.getByRole('region', { name: 'Three' })).toHaveAttribute('id','why-us')
    expect(screen.getByRole('region', { name: 'Three' })).toHaveClass('custom')
    expect(screen.getByRole('heading', { name: 'Three' }).id).toBe('why-us-heading')
  })
})
