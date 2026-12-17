import { headingControl } from '../../test/heading-controls'
import type { Meta, StoryObj } from '@storybook/react'
import { BusinessSiteLocations } from './BusinessSiteLocations'
import type { BusinessSiteLocation, BusinessSiteLocationsAppearance, BusinessSiteLocationsProps } from './BusinessSiteLocations'

interface StoryArgs extends Omit<BusinessSiteLocationsProps, 'appearance'>,
  Required<Omit<BusinessSiteLocationsAppearance, 'textColor' | 'accentColor' | 'buttonColor'>> {
  buttonColor?: string
}

// Illustrative fixtures only. Consumers supply verified business data and URLs.
const cities = ['Centerville, OH', 'Peru, IN', 'Dayton, OH', 'Kettering, OH', 'Mason, OH', 'Middletown, OH', 'Hamilton, OH', 'Fairborn, OH']
const locations: BusinessSiteLocation[] = cities.map((name, index) => {
  const city = name.split(',')[0]!
  const market = city.toLowerCase()
  return {
    id: market,
    name,
    href: `/${market}/?domain=example.com`,
    viewLabel: `View ${city}`,
    phone: { display: `(937) 555-010${index + 1}`, href: `tel:+1937555010${index + 1}` },
    rating: { value: [4.9, 4.8, 4.8, 4.7, 4.9, 4.6, 4.7, 4.8][index]!, reviewCount: [1895, 642, 1120, 386, 514, 298, 431, 267][index]! },
    trades: index % 3 === 1 ? ['Plumbing', 'HVAC'] : ['Plumbing', 'Electrical', 'HVAC'],
    ...([3, 6].includes(index) ? {} : {
      booking: { label: index === 1 ? 'Schedule service' : 'Book online', href: `https://example.com/book/${market}`, newTab: true },
    }),
  }
})

const meta = {
  title: 'Components/Business Site/Locations',
  component: BusinessSiteLocations,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Server-renderable location selection with native View, Call, and optional Book links. All sample phone numbers, ratings and review counts are illustrative. The consuming app resolves URLs (including preview query parameters) and supplies verified data; this component never fetches APIs. Comfortable uses stacked actions. Compact uses two wide columns, inline location/rating metadata and a row of View/Call/Book actions; below 1100px it becomes one column, and below 600px booking moves beneath View/Call. Appearance follows the Business Site palette, fonts, radius, density and motion conventions. The global toolbar provides the light/dark preview toggle.' } },
  },
  render: ({ font, headingFont, backgroundColor, cardBackgroundColor, gradientStartColor, gradientEndColor, buttonColor, buttonRadius, density, motion, ...props }: StoryArgs) => (
    <BusinessSiteLocations {...props} appearance={{ font, headingFont, backgroundColor, cardBackgroundColor,
      gradientStartColor, gradientEndColor, buttonRadius, density, motion, ...(buttonColor ? { buttonColor } : {}) }} />
  ),
  argTypes: {
    headingLevel: headingControl,
    itemHeadingLevel: headingControl,
    locations: { control: 'object' },
    title: { control: 'text' },
    intro: { control: 'text' },
    font: { control: 'text' },
    headingFont: { control: 'text' },
    backgroundColor: { control: 'color' },
    cardBackgroundColor: { control: 'color' },
    gradientStartColor: { control: 'color' },
    gradientEndColor: { control: 'color' },
    buttonColor: { control: 'color' },
    buttonRadius: { control: 'inline-radio', options: ['2px', '8px', '16px', '32px'] },
    density: { control: 'inline-radio', options: ['comfortable', 'compact'] },
    motion: { control: 'inline-radio', options: ['none', 'subtle'] },
  },
  args: {
    locations,
    title: 'Find your local Summers team',
    intro: 'Choose a location to explore its services or contact the local team.',
    headingLevel: 'h2',
    font: 'IBM Plex Sans',
    headingFont: 'Archivo',
    backgroundColor: '#f5f5f9',
    cardBackgroundColor: '#ffffff',
    gradientStartColor: '#10263f',
    gradientEndColor: '#1d6f8b',
    buttonColor: '#1d6f8b',
    buttonRadius: '8px',
    density: 'comfortable',
    motion: 'none',
  },
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Comfortable: Story = {}
export const Compact: Story = { args: { density: 'compact' } }
export const TwoLocations: Story = { args: { locations: locations.slice(0, 2) } }
export const ThreeLocations: Story = { args: { locations: locations.slice(0, 3) } }
export const SingleLocation: Story = { args: { locations: locations.slice(0, 1) } }
export const WithoutIntro: Story = { args: { intro: '' } }
export const Minimal: Story = { args: { locations: locations.slice(0, 2).map(({ id, name, href }) => ({ id, name, href })) } }
export const LongLabels: Story = {
  args: { locations: [{ id: 'long', name: 'Greater Centerville and the surrounding communities of Montgomery County',
    href: '/centerville/', trades: ['Plumbing', 'Heating, cooling and indoor air quality', 'Electrical'],
    viewLabel: 'Explore services in the Greater Centerville area', phone: { display: '+1 (937) 555-0101', href: 'tel:+19375550101' },
    booking: { label: 'Request an appointment with your local team', href: 'https://example.com/book' } }] },
}
export const AlternatePalette: Story = { args: { backgroundColor: '#fff8ee', cardBackgroundColor: '#ffffff', gradientStartColor: '#17392f', gradientEndColor: '#416951', buttonColor: '#17392f' } }
export const DarkPalette: Story = { args: { backgroundColor: '#102030', cardBackgroundColor: '#183448', gradientStartColor: '#ffffff', gradientEndColor: '#d5e7ee', buttonColor: '#d5e7ee' } }
export const GradientActions: Story = { args: { buttonColor: '' } }
export const SubtleMotion: Story = { args: { motion: 'subtle' } }
export const Empty: Story = { args: { locations: [] } }
export const Mobile: Story = { decorators: [(Story) => <div style={{ width: '100%', maxWidth: 'calc(var(--space-32) * 3)' }}><Story /></div>], parameters: { viewport: { defaultViewport: 'mobile1' } } }
export const MobileCompact: Story = { ...Mobile, args: { density: 'compact' } }
export const CompactTwoLocations: Story = { args: { density: 'compact', locations: locations.slice(0, 2) } }
export const CompactMinimal: Story = { args: { ...Minimal.args, density: 'compact' } }
export const CompactLongLabels: Story = { args: { ...LongLabels.args, density: 'compact' } }
export const CompactDarkPalette: Story = { args: { ...DarkPalette.args, density: 'compact' } }
