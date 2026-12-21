import type { Meta, StoryObj } from '@storybook/react'
import { headingControl } from '../../test/heading-controls'
import { BusinessSiteWhyChooseUs } from './BusinessSiteWhyChooseUs'

const meta = {
  title: 'Components/Business Site/Why Choose Us',
  component: BusinessSiteWhyChooseUs,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'G draft across all four supplied layouts. Comfortable has a soft, centered header and overlapping gradient cards with left-aligned copy; each badge uses the theme radius and sits on the heading row, vertically centered. Compact uses a gradient section with three aligned columns on desktop and inline numbered rows on mobile. Tablet widths use two columns. Subgrid aligns badge, heading and answer rows on desktop. Theme colors and contrast protection apply to every surface; icons replace numbers when supplied. Heading semantics remain independent of typography. Examples use demonstration copy.' } },
  },
  argTypes: {
    headingLevel: headingControl,
    itemHeadingLevel: headingControl,
    title: { control: 'text' },
    eyebrow: { control: 'text' },
    intro: { control: 'text' },
    items: { control: 'object' },
    appearance: { control: 'object' },
  },
  args: {
    title: 'Why Choose Us for Drain Cleaning',
    intro: 'Learn how our team approaches drain problems and helps you understand your options.',
    items: [
      { id: 'professional', title: 'Professional Drain Cleaning Instead of DIY Fixes', description: 'We solve clogs safely without risking pipe damage from harsh chemicals or guesswork. Our approach is based on what works in real homes, with clear explanations and practical guidance.' },
      { id: 'estimates', title: 'Clear Estimates Before Work Begins', description: 'You receive a straightforward estimate before work starts. We explain when cleaning is enough and when repair may be more appropriate, helping you make an informed decision.' },
      { id: 'recurring', title: 'Addressing the Cause of Recurring Clogs', description: 'We look for underlying causes such as buildup, roots or damaged piping. When needed, we recommend an inspection to understand the problem and discuss options for preventing future blockages.' },
      { id: 'standing', title: 'Help for Standing Water and Blocked Drains', description: 'When water stops moving, we assess the blockage and select tools suited to your pipe material and the likely cause. We explain the proposed approach before cleaning begins.' },
      { id: 'shower', title: 'Careful Shower Drain Cleaning', description: 'Hair and soap buildup require an appropriate cleaning method. We explain how the blockage will be removed and share practical maintenance advice to help keep your shower draining.' },
      { id: 'repair', title: 'Knowing When Repair Makes More Sense', description: 'Some recurring problems indicate damaged or misaligned pipes. We explain the available repair options, the work involved and when a repair could provide better long-term value than another cleaning.' },
    ],
    appearance: { font: 'IBM Plex Sans', headingFont: 'Archivo', backgroundColor: '#ffffff', cardBackgroundColor: '#ffffff', gradientStartColor: '#03080e',
      gradientEndColor: '#1d4f8c', buttonRadius: '8px', density: 'comfortable', motion: 'none' },
  },
} satisfies Meta<typeof BusinessSiteWhyChooseUs>

export default meta
type Story = StoryObj<typeof meta>
const compact = { appearance: { ...meta.args.appearance, density: 'compact' as const } }
export const DesktopComfortable: Story = { decorators: [(Story) => <div style={{ maxWidth: '100%', overflowX: 'auto' }}><div style={{ width: 1200, margin: '0 auto' }}><Story /></div></div>] }
export const DesktopCompact: Story = { ...DesktopComfortable, args: compact }
export const Minimal: Story = { args: { items: [{ id: 'local', title: 'Local expertise' }] } }
export const WithIntroduction: Story = { args: { eyebrow: 'Why choose us', intro: 'Learn how our local team approaches drain cleaning, explains your options and helps you plan the right next step.' } }
export const WithoutIntroduction: Story = { args: { intro: '' } }
export const WithIcons: Story = { args: { items: meta.args.items.map((item, index) => ({ ...item, iconName: ['shield-check','dollar-sign','droplet','clock','droplet','wrench'][index]! })) } }
export const AlternatePalette: Story = { args: { appearance: { ...meta.args.appearance, backgroundColor: '#fff8ee', gradientStartColor: '#17392f', gradientEndColor: '#416951', cardBackgroundColor: '#ffffff', buttonRadius: '16px' } } }
export const Dark: Story = { args: { appearance: { ...meta.args.appearance, backgroundColor: '#12171c', cardBackgroundColor: '#223344', gradientStartColor: '#ffffff', gradientEndColor: '#dddddd' } } }
export const LightGradient: Story = { args: { appearance: { ...meta.args.appearance, gradientStartColor: '#fff8ee', gradientEndColor: '#e8edf3' } } }
export const MixedContrastGradient: Story = { args: { appearance: { ...meta.args.appearance, gradientStartColor: '#000000', gradientEndColor: '#ffffff' } } }
export const NeutralPalette: Story = { args: { appearance: { ...meta.args.appearance, backgroundColor: '#ffffff', gradientStartColor: '#12171c', gradientEndColor: '#716a64' } } }
export const CustomHeadings: Story = { args: { headingLevel: 'h4', itemHeadingLevel: 'h6' } }
export const SubtleMotion: Story = { args: { appearance: { ...meta.args.appearance, motion: 'subtle' } } }
export const LongCopy: Story = { args: {
  title: 'A dependable local team for planned repairs, maintenance and the unexpected problems that need careful attention',
  items: [...meta.args.items, { id: 'long', title: 'A longer topic heading that wraps without pushing the icon outside the card',
    description: 'Long descriptions remain fully readable and are never truncated. '.repeat(8), iconName: 'clock' }],
} }
export const Mobile: Story = {
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: 390 }}><Story /></div>],
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}
export const MobileComfortable: Story = { ...Mobile }
export const MobileCompact: Story = { ...Mobile, args: compact }
