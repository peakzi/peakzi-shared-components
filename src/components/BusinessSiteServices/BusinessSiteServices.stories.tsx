import { headingControl } from '../../test/heading-controls'
import { serviceDescriptionStoryGroups, serviceStorySummary } from '../../test/serviceDescriptionStories'
import type { Meta, StoryObj } from '@storybook/react'
import { BusinessSiteServices } from './BusinessSiteServices'
import type { BusinessSiteServiceGroup, BusinessSiteServiceItem, BusinessSiteServicesAppearance, BusinessSiteServicesProps } from './helpers/types'

type Appearance = Required<Omit<BusinessSiteServicesAppearance, 'textColor' | 'accentColor'>>
interface StoryArgs extends Omit<BusinessSiteServicesProps, 'appearance'>, Appearance {}
type DemoPrices = readonly [string | null, string | null, string | null]
const actionLabels = ['Repair', 'Replace/Install', 'Maintain'] as const
function demoService(id: string, title: string, prices?: DemoPrices): BusinessSiteServiceItem {
  return { id, title, summary: serviceStorySummary(title), href: `/services/${id}`, tiers: prices?.flatMap((value, index) => value ? [{ label: actionLabels[index]!, value }] : []) ?? [] }
}

const groups: BusinessSiteServiceGroup[] = [
  { id: 'plumbing', trade: 'Plumbing', title: 'Our Plumbing Services in DFW', services: [
    demoService('water-filtration', 'Water filtration', ['$250 – $650', '$868 – $1,500', '$206 – $350']),
    demoService('sewer-line', 'Sewer line', ['$500 – $1,900', '$7,025 – $26,950', '$125 – $389']),
    demoService('water-heater', 'Water heater', ['$300 – $1,100', '$1,200 – $4,500', '$267 – $651']),
    demoService('toilet-repairs', 'Toilet repairs', ['$300 – $550', '$409 – $900', null]),
    demoService('leak-detection', 'Leak detection and repair', ['$300 – $1,300', null, null]),
    demoService('garbage-disposal', 'Garbage disposal', ['$89 – $400', '$550 – $750', null]),
    demoService('general-plumbing', 'General plumbing', ['$285 – $1,000', '$390 – $1,500', '$89 – $350']),
    demoService('pipe-repair', 'Pipe repair', ['$375 – $850', '$489 – $1,800', null]),
    demoService('drain-cleaning', 'Drain cleaning', ['$280 – $450', null, null]),
    demoService('gas-line', 'Gas line', ['$300 – $700', '$550 – $1,100', null]),
    demoService('backflow', 'Backflow prevention', ['$300 – $1,488', '$575 – $1,900', '$51 – $300']),
  ] },
  { id: 'hvac', trade: 'HVAC', title: 'Our HVAC Services in DFW', services: [
    demoService('ac-repair', 'AC repair', ['$180 – $650', '$5,200 – $11,000', '$89 – $189']),
    demoService('hvac-repair', 'HVAC repair', ['$150 – $900', null, null]),
    demoService('hvac-maintenance', 'HVAC maintenance', [null, null, '$89 – $229']),
    demoService('heating', 'Heating system', ['$150 – $800', '$3,800 – $8,500', null]),
    demoService('mini-split', 'Ductless mini-split', ['$250 – $750', '$3,200 – $7,500', null]),
    demoService('duct-services', 'Duct services', ['$300 – $1,200', null, '$350 – $700']),
    demoService('thermostat', 'Thermostat and smart controls', [null, '$180 – $520', null]),
    demoService('air-quality', 'Indoor air quality services'),
    demoService('insulation', 'Insulation services'),
  ] },
  { id: 'electrical', trade: 'Electrical', title: 'Our Electrical Services in DFW', services: [
    demoService('troubleshooting', 'Electrical troubleshooting and repair', ['$100 – $400', null, null]),
    demoService('outlets', 'Outlet, switch and GFCI installation and repair', ['$100 – $200', '$120 – $350', null]),
    demoService('generator', 'Standby generator installation and maintenance', [null, '$5,000 – $12,000', '$200 – $500']),
    demoService('panel-upgrades', 'Electrical panel and service upgrades', [null, '$1,200 – $3,000', null]),
    demoService('lighting', 'Lighting installation and upgrades', [null, '$100 – $500', null]),
    demoService('safety', 'Electrical safety inspections', [null, null, '$100 – $200']),
  ] },
]
const unpriced = groups.map((group) => ({ ...group, services: group.services.map((service) => ({ ...service, tiers: [] })) }))

const meta = {
  title: 'Components/Business Site/Services', component: BusinessSiteServices, tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'One titled group per trade. Supplied prices use a semantic price table. Unpriced items use bordered cards with optional top-left icon badges and circular link arrows. Groups containing only nonclickable descriptions use a numbered two-column index. Title-only cards center their names. Mixed data retains each item’s actual content and link. Compact reduces spacing and badge sizes; narrow containers stack the table and the cards. Appearance and heading controls apply to every case. These stories use demonstration data only.' } } },
  render: ({ font, headingFont, backgroundColor, gradientStartColor, gradientEndColor, buttonRadius, density, motion, ...props }: StoryArgs) => (
    <BusinessSiteServices {...props} appearance={{ font, headingFont, backgroundColor, gradientStartColor, gradientEndColor, buttonRadius, density, motion }} />
  ),
  argTypes: {
    headingLevel: headingControl,
    itemHeadingLevel: headingControl,
    tradeHeadingLevel: headingControl,
    groups: { control: 'object' }, viewAll: { control: 'object' },
    font: { control: 'text' }, headingFont: { control: 'text' },
    backgroundColor: { control: 'color' }, gradientStartColor: { control: 'color' }, gradientEndColor: { control: 'color' },
    buttonRadius: { control: 'inline-radio', options: ['2px', '8px', '16px', '32px'] },
    density: { control: 'inline-radio', options: ['comfortable', 'compact'] },
    motion: { control: 'inline-radio', options: ['none', 'subtle'] },
  },
  args: {
    groups, font: 'IBM Plex Sans', headingFont: 'Archivo',
    backgroundColor: '#ffffff', gradientStartColor: '#12171c', gradientEndColor: '#716a64',
    buttonRadius: '8px', density: 'comfortable', motion: 'subtle',
  },
} satisfies Meta<StoryArgs>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Compact: Story = { args: { density: 'compact' } }
export const MixedTrades: Story = { args: { groups: [groups[0]!, unpriced[1]!, groups[2]!] } }
export const PartialPrices: Story = { args: { groups: [{ ...groups[0]!, services: [groups[0]!.services[0]!, { ...groups[0]!.services[1]!, tiers: [] }] }] } }
export const SingleTrade: Story = { args: { groups: [groups[0]!] } }
export const AlternatePalette: Story = { args: { backgroundColor: '#fff8ee', gradientStartColor: '#17392f', gradientEndColor: '#416951' } }
export const Dark: Story = { args: { backgroundColor: '#12171c' } }
export const NoMotion: Story = { args: { motion: 'none' } }

const descriptions = serviceDescriptionStoryGroups
export const PricesWithDescriptions: Story = { args: { groups: [{ ...descriptions[0]!, services: descriptions[0]!.services.map((service, index) => ({
  ...service, tiers: index === 0 ? [{ label: 'Repair', value: '$100–$250' }] : [],
})) }] } }
export const Empty: Story = { args: { groups: [] } }
export const WithSectionHeading: Story = { args: { title: 'Our services', viewAll: { label: 'View all services', href: '/services' } } }
export const Mobile: Story = { decorators: [(Story) => <div style={{ maxWidth: 390 }}><Story /></div>], args: { groups: [groups[0]!] } }
export const MobileCompact: Story = { ...Mobile, args: { groups: [groups[0]!], density: 'compact' } }

// Unpriced cards follow “Services section with descriptions”: title, summary, icon and link are each optional.
const designServices: BusinessSiteServiceItem[] = [
  ...descriptions[0]!.services,
  { id: 'heater', title: 'Water heater repair and installation', summary: 'Restore reliable hot water with a repair or a replacement sized for your household. We explain efficiency, running costs and installation options before work begins.' },
  { id: 'sewer', title: 'Sewer line services', summary: 'Find the cause of recurring backups with a careful inspection. Compare practical repair and replacement options, including the likely disruption to your property.' },
  { id: 'filtration', title: 'Water filtration', summary: 'Discuss water quality concerns and find a filtration system that suits your home. Get clear advice on installation, filter changes and ongoing maintenance.' },
]
const designGroup = (services: BusinessSiteServiceItem[]): BusinessSiteServiceGroup[] => [{ id: 'plumbing', trade: 'Plumbing', services }]
const linkedIcons = designGroup(designServices.map(service => ({ ...service, iconName: 'wrench', href: `/services/${service.id}` })))
const descriptionsOnly = designGroup(designServices.map(({ id, title, summary }) => ({ id, title, summary: summary ?? '' })))
const informationalIcons = designGroup(descriptionsOnly[0]!.services.map(service => ({ ...service, iconName: 'wrench' })))
const titlesOnly = designGroup(designServices.map(({ id, title }) => ({ id, title })))
const designArgs = { title: 'What we fix, install and maintain', intro: 'Explore our home services. Our team explains the options and helps you choose the right next step.', hideSingleGroupHeading: true }
const mobileDesign: Story['decorators'] = [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>]

export const LinkedWithIcons: Story = { args: { ...designArgs, groups: linkedIcons } }
export const InformationalWithIcons: Story = { args: { ...designArgs, groups: informationalIcons } }
export const DescriptionsOnly: Story = { args: { ...designArgs, groups: descriptionsOnly } }
export const OddDescriptionsOnly: Story = { args: { ...designArgs, groups: designGroup(descriptionsOnly[0]!.services.slice(0, 5)) } }
export const SingleDescription: Story = { args: { ...designArgs, groups: designGroup(descriptionsOnly[0]!.services.slice(0, 1)) } }
export const TitlesOnly: Story = { args: { ...designArgs, groups: titlesOnly } }
export const LinkedTitlesOnly: Story = { args: { ...designArgs, groups: designGroup(designServices.map(({ id, title }) => ({ id, title, href: `/services/${id}` }))) } }
export const CompactLinkedWithIcons: Story = { args: { ...LinkedWithIcons.args, density: 'compact' } }
export const CompactInformationalWithIcons: Story = { args: { ...InformationalWithIcons.args, density: 'compact' } }
export const CompactDescriptionsOnly: Story = { args: { ...DescriptionsOnly.args, density: 'compact' } }
export const CompactOddDescriptionsOnly: Story = { args: { ...OddDescriptionsOnly.args, density: 'compact' } }
export const CompactTitlesOnly: Story = { args: { ...TitlesOnly.args, density: 'compact' } }
export const MobileLinkedWithIcons: Story = { decorators: mobileDesign, args: { ...LinkedWithIcons.args } }
export const MobileInformationalWithIcons: Story = { decorators: mobileDesign, args: { ...InformationalWithIcons.args } }
export const MobileDescriptionsOnly: Story = { decorators: mobileDesign, args: { ...DescriptionsOnly.args } }
export const MobileOddDescriptionsOnly: Story = { decorators: mobileDesign, args: { ...OddDescriptionsOnly.args } }
export const MobileTitlesOnly: Story = { decorators: mobileDesign, args: { ...TitlesOnly.args } }
export const MobileLinkedTitlesOnly: Story = { decorators: mobileDesign, args: { ...LinkedTitlesOnly.args } }
export const MobileCompactLinkedWithIcons: Story = { decorators: mobileDesign, args: { ...CompactLinkedWithIcons.args } }
export const MobileCompactInformationalWithIcons: Story = { decorators: mobileDesign, args: { ...CompactInformationalWithIcons.args } }
export const MobileCompactDescriptionsOnly: Story = { decorators: mobileDesign, args: { ...CompactDescriptionsOnly.args } }
export const MobileCompactOddDescriptionsOnly: Story = { decorators: mobileDesign, args: { ...CompactOddDescriptionsOnly.args } }
export const MobileCompactTitlesOnly: Story = { decorators: mobileDesign, args: { ...CompactTitlesOnly.args } }
export const MixedContent: Story = { args: { ...designArgs, groups: designGroup([
  linkedIcons[0]!.services[0]!, informationalIcons[0]!.services[1]!, descriptionsOnly[0]!.services[2]!,
  titlesOnly[0]!.services[3]!, { ...titlesOnly[0]!.services[4]!, href: '/services/sewer' },
  { ...descriptionsOnly[0]!.services[5]!, image: { src: '/demo-assets/hero-example-service.svg', alt: 'Home service illustration', width: 48, height: 48 } },
]) } }
export const DarkDescriptionsOnly: Story = { args: { ...DescriptionsOnly.args, backgroundColor: '#12171c' } }
export const LongDescriptions: Story = { args: { ...designArgs, groups: designGroup(linkedIcons[0]!.services.slice(0, 3).map(service => ({
  ...service, summary: 'The full description is visible and wraps within the card. '.repeat(6),
}))) } }
export const AlternatePaletteWithIcons: Story = { args: { ...LinkedWithIcons.args, backgroundColor: '#fff8ee', gradientStartColor: '#17392f', gradientEndColor: '#416951' } }
