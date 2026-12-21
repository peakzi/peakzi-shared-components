import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BusinessSiteServices } from '../BusinessSiteServices'
import type { BusinessSiteServiceItem } from '../helpers/types'
import { ServiceGrid } from './ServiceGrid'

describe('ServiceGrid', () => {
  it('provides a native link and decorative arrow for every linked service', () => {
    const { container } = render(<ServiceGrid services={[{ id: 'one', title: 'Drain cleaning', href: '/services/drains' }]} headingLevel="h3" />)
    expect(screen.getByRole('link', { name: 'Drain cleaning' })).toHaveAttribute('href', '/services/drains')
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Drain cleaning')
    expect(container.querySelector('.pz-business-services__arrow')).toHaveAttribute('aria-hidden', 'true')
  })
  it('retains service text but does not create unsafe links or misleading arrows', () => {
    const { container } = render(<ServiceGrid services={[{ id: 'one', title: 'One', href: 'javascript:alert(1)' }, { id: 'two', title: 'Two' }]} headingLevel="h4" />)
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(2)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(container.querySelector('.pz-business-services__arrow')).not.toBeInTheDocument()
  })
})

function services(items: BusinessSiteServiceItem[], density: 'comfortable' | 'compact') {
  return render(<BusinessSiteServices itemHeadingLevel="h5" appearance={{ density }}
    groups={[{ id: 'plumbing', trade: 'Plumbing', services: items }]} />)
}

describe.each(['comfortable', 'compact'] as const)('%s service data variations', density => {
  it('preserves links and noninteractive items in mixed data without adding empty badges or arrows', () => {
    const { container } = services([
      { id: 'linked', title: 'Drain cleaning', summary: 'Clear blocked drains.', iconName: 'wrench', href: '/drains' },
      { id: 'info', title: 'Pipe repair', summary: 'Repair leaking pipes.', iconName: 'wrench' },
      { id: 'plain', title: 'Inspection', summary: 'Inspect the plumbing.' },
      { id: 'name', title: 'Water filtration' },
    ], density)
    expect(screen.getByRole('link', { name: 'Drain cleaning Clear blocked drains.' })).toHaveAttribute('href', '/drains')
    expect(screen.getByText('Repair leaking pipes.').closest('article')).toBeInTheDocument()
    expect(screen.getByText('Inspect the plumbing.').closest('article')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 5 })).toHaveLength(4)
    expect(container.querySelectorAll('.pz-business-services__item-icon')).toHaveLength(2)
    expect(container.querySelectorAll('.pz-business-services__arrow')).toHaveLength(1)
    expect(container.querySelector('.pz-business-services__number')).toBeNull()
  })

  it('uses a numbered index for descriptions only, retaining paragraph copy and heading semantics', () => {
    const { container } = services([
      { id: 'drains', title: 'Drain cleaning', summary: 'Clear blocked drains.' },
      { id: 'pipes', title: 'Pipe repair', summary: 'Repair leaking pipes.' },
      { id: 'inspect', title: 'Inspection', summary: 'Inspect the plumbing.' },
    ], density)
    expect(container.querySelector('[data-presentation="index"]')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 5 })).toHaveLength(3)
    expect(screen.getByText('Clear blocked drains.').tagName).toBe('P')
    expect([...container.querySelectorAll('.pz-business-services__number')].map(node => node.textContent)).toEqual(['01', '02', '03'])
    for (const number of container.querySelectorAll('.pz-business-services__number')) expect(number).toHaveAttribute('aria-hidden', 'true')
    const top = screen.getByRole('heading', { name: 'Drain cleaning' }).parentElement!
    expect(top).toHaveClass('pz-business-services__card-top')
    expect(top.querySelector('.pz-business-services__number')).toHaveTextContent('01')
    expect(top.contains(screen.getByText('Clear blocked drains.'))).toBe(false)
  })

  it('treats blank descriptions/icons and invalid images as title-only, preserving linked names', () => {
    const { container } = services([
      { id: 'one', title: 'Drain cleaning', summary: ' ', iconName: ' ', href: '/drains' },
      { id: 'two', title: 'Inspection', image: { src: 'javascript:bad', alt: 'Bad', width: 48, height: 48 } },
    ], density)
    expect(container.querySelectorAll('[data-title-only="true"]')).toHaveLength(2)
    expect(screen.getByRole('link', { name: 'Drain cleaning' })).toHaveAttribute('href', '/drains')
    expect(container.querySelector('.pz-business-services__summary')).toBeNull()
    expect(container.querySelector('.pz-business-services__item-icon')).toBeNull()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('keeps valid photos and icons in the title row and discards unsafe navigation', () => {
    const { container } = services([
      { id: 'photo', title: 'Water heater', summary: 'Restore reliable hot water.', image: { src: '/heater.jpg', alt: 'A water heater', width: 800, height: 500 } },
      { id: 'unsafe', title: 'Drain cleaning', summary: 'Clear blocked drains.', href: 'javascript:alert(1)', iconName: 'wrench' },
    ], density)
    expect(screen.getByRole('img', { name: 'A water heater' }).closest('.pz-business-services__card-top')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Water heater' }).closest('.pz-business-services__card-top')).toBeInTheDocument()
    expect(screen.getByText('Restore reliable hot water.').closest('.pz-business-services__card-top')).toBeNull()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(container.querySelector('.pz-business-services__arrow')).toBeNull()
    expect(container.querySelector('[data-presentation="cards"]')).toBeInTheDocument()
  })
})
