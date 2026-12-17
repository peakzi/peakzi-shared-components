import { fireEvent, render, screen } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BusinessSiteServices } from './BusinessSiteServices'
import { BusinessSiteServicesDirectory } from '../BusinessSiteServicesDirectory'

describe('service description compatibility', () => {
  it.each(['comfortable','compact'] as const)('renders paragraph descriptions in %s linked and unlinked grid cards without changing heading controls', density => {
    const { container } = render(<BusinessSiteServices headingLevel="h4" tradeHeadingLevel="h5" itemHeadingLevel="h6"
      title="Our services" appearance={{ density, backgroundColor: '#fff8ee', textColor: '#223344', font: 'Georgia' }}
      groups={[{ id: 'plumbing', trade: 'Plumbing', services: [
        { id: 'drain', title: 'Drain cleaning', href: '/drains', summary: ' Clear blocked drains. ' },
        { id: 'repair', title: 'Pipe repair', summary: 'A complete description that wraps on narrow cards. '.repeat(8) },
        { id: 'empty', title: 'Inspection' },
      ] }]} />)
    expect(screen.getByRole('heading', { name: 'Our services', level: 4 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Plumbing', level: 5 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Drain cleaning', level: 6 })).toBeInTheDocument()
    const description = screen.getByText('Clear blocked drains.')
    expect(description.tagName).toBe('P')
    expect(description).toHaveClass('pz-business-services__summary')
    expect(description.closest('a')).toHaveAttribute('href','/drains')
    expect(screen.getByText(/A complete description/).tagName).toBe('P')
    expect(screen.getByText(/A complete description/).closest('article')).toHaveClass('pz-business-services__card')
    expect(container.querySelectorAll('.pz-business-services__summary')).toHaveLength(2)
    expect(container.querySelector('[data-layout="grid"]')).toBeInTheDocument()
    expect(container.querySelector('section')).toHaveAttribute('data-density',density)
  })

  it.each(['comfortable','compact'] as const)('keeps row headers, prices and valid paragraph markup in %s price tables', density => {
    const { container } = render(<BusinessSiteServices appearance={{ density }} groups={[{ id: 'plumbing', trade: 'Plumbing', services: [
      { id: 'drain', title: 'Drain cleaning', href: '/drains', summary: 'Clear blocked drains.', tiers: [{ label: 'Repair', value: '$100' }] },
      { id: 'inspection', title: 'Inspection', summary: 'Check the system condition.' },
    ] }]} />)
    expect(screen.getByRole('table', { name: 'Plumbing prices' })).toBeInTheDocument()
    expect(screen.getByRole('rowheader', { name: /Inspection/ })).toContainElement(screen.getByText('Check the system condition.'))
    expect(screen.getByText('Clear blocked drains.').tagName).toBe('P')
    expect(screen.getByText('Clear blocked drains.').closest('a')).toHaveAttribute('href','/drains')
    expect(screen.getByText('Check the system condition.').tagName).toBe('P')
    expect(container.querySelector('.pz-business-services__service-name')?.tagName).toBe('DIV')
    expect(container.querySelector('.pz-business-services__card-title')?.tagName).toBe('SPAN')
    expect(screen.getByText('$100')).toBeInTheDocument()
    expect(screen.getAllByText('Price not provided')).toHaveLength(5)
  })

  it('leaves name-only cards without a paragraph or extra content wrapper', () => {
    const { container } = render(<BusinessSiteServices groups={[{ id: 'trade', trade: 'Plumbing', services: [
      { id: 'one', title: 'No description' }, { id: 'two', title: 'Empty description', summary: '' },
      { id: 'three', title: 'Blank description', summary: ' ' },
    ] }]} />)
    expect(container.querySelector('.pz-business-services__summary')).toBeNull()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
    for (const copy of container.querySelectorAll('.pz-business-services__card-copy')) expect(copy.children).toHaveLength(1)
  })

  it('escapes descriptions in server HTML rather than interpreting supplied markup', () => {
    const html = renderToStaticMarkup(<BusinessSiteServices groups={[{ id: 'trade', trade: 'Plumbing', services: [
      { id: 'one', title: 'Repair', summary: '<script>alert(1)</script>' },
    ] }]} />)
    expect(html).toContain('<p class="pz-business-services__summary">&lt;script&gt;alert(1)&lt;/script&gt;</p>')
    expect(html).not.toContain('<script>')
  })

  it.each(['comfortable','compact'] as const)('preserves existing %s directory paragraphs and description-aware search', density => {
    render(<BusinessSiteServicesDirectory appearance={{ density }} headingLevel="h4" itemHeadingLevel="h6" groups={[{ id: 'trade', trade: 'Plumbing', services: [
      { id: 'drain', title: 'Drain cleaning', href: '/drains', summary: 'Remove stubborn kitchen blockages.' },
      { id: 'inspection', title: 'Inspection' },
    ] }]} />)
    expect(screen.getByText('Remove stubborn kitchen blockages.').tagName).toBe('P')
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'stubborn' } })
    expect(screen.getByRole('heading', { name: 'Drain cleaning', level: 6 })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Inspection' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Drain cleaning/ })).toHaveAttribute('href','/drains')
  })
})
