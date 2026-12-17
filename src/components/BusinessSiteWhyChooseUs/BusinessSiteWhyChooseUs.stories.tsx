import type { Meta, StoryObj } from '@storybook/react'
import { headingControl } from '../../test/heading-controls'
import { BusinessSiteWhyChooseUs } from './BusinessSiteWhyChooseUs'

const meta = {
  title: 'Components/Business Site/Why Choose Us',
  component: BusinessSiteWhyChooseUs,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Numbered topic-and-answer cards from the City Service Item page. Comfortable uses a responsive grid; compact is a single-column list. Icons are optional and absent by default. Heading tags change semantics independently of typography. All copy comes from the consuming app; these examples are demonstration content.' } },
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
    title: 'Why choose us for drain cleaning',
    items: [
      { id: 'professional', title: 'Professional Drain Cleaning Instead Of DIY Fixes', description: 'We solve clogs safely without risking pipe damage from harsh chemicals or guesswork. Our approach is based on what actually works in real homes. Reviews mention clear explanations and helpful guidance. Call for fast service that protects your plumbing.' },
      { id: 'estimates', title: 'Clear Estimates For Drain Cleaning', description: 'You get a straightforward estimate before we start, so decisions are easy. We also explain when cleaning is enough and when repair is smarter. Honest and transparent pricing set us apart. Let us walk you through your options.' },
      { id: 'recurring', title: 'Drain Cleaning That Prevents Recurring Clogs', description: 'We look for root causes like buildup, bellies, or roots and address them, not just the symptom. When needed, we recommend inspection to confirm the fix. Our owner-led process keeps you informed. Ask us how to prevent future blockages.' },
      { id: 'standing', title: 'Fast Help For Standing Water Drains', description: 'If water will not move, we prioritize quick relief and safe clearing methods. We choose tools that match your pipe material and clog type. Customers appreciate our prompt, professional service. Call now for fast scheduling.' },
      { id: 'shower', title: 'Shower Drain Cleaning Done Right', description: 'Hair and soap scum need the right removal method to avoid damage. We use proven techniques and provide tips to keep drains flowing. Homeowners value our clean work and friendly communication. We are ready to help today.' },
      { id: 'repair', title: 'When Drain Repair Beats Another Cleaning', description: 'Some recurring clogs point to damaged or misaligned piping. We explain repair options and when they deliver better long-term value. Our advice focuses on preventing future issues. Schedule an evaluation to choose the right path.' },
    ],
    appearance: { font: 'IBM Plex Sans', headingFont: 'Archivo', backgroundColor: '#ffffff', gradientStartColor: '#12171c',
      gradientEndColor: '#716a64', buttonRadius: '8px', density: 'comfortable', motion: 'none' },
  },
} satisfies Meta<typeof BusinessSiteWhyChooseUs>

export default meta
type Story = StoryObj<typeof meta>
export const Comfortable: Story = {}
export const Compact: Story = { args: { appearance: { ...meta.args.appearance, density: 'compact' } } }
export const Minimal: Story = { args: { items: [{ id: 'local', title: 'Local expertise' }] } }
export const WithIntroduction: Story = { args: { eyebrow: 'Why choose us', intro: 'Learn how our local team approaches drain cleaning, explains your options and helps you plan the right next step.' } }
export const WithIcons: Story = { args: { items: meta.args.items.map((item, index) => ({ ...item, iconName: ['shield-check','dollar-sign','droplet','clock','droplet','wrench'][index]! })) } }
export const AlternatePalette: Story = { args: { appearance: { ...meta.args.appearance, backgroundColor: '#fff8ee', gradientStartColor: '#17392f', gradientEndColor: '#416951', cardBackgroundColor: '#ffffff', buttonRadius: '16px' } } }
export const Dark: Story = { args: { appearance: { ...meta.args.appearance, backgroundColor: '#12171c', cardBackgroundColor: '#223344', gradientStartColor: '#ffffff', gradientEndColor: '#dddddd' } } }
export const CompactDark: Story = { args: { ...Dark.args, appearance: { ...Dark.args!.appearance!, density: 'compact' } } }
export const CustomHeadings: Story = { args: { headingLevel: 'h4', itemHeadingLevel: 'h6' } }
export const SubtleMotion: Story = { args: { appearance: { ...meta.args.appearance, motion: 'subtle' } } }
export const LongCopy: Story = { args: {
  title: 'A dependable local team for planned repairs, maintenance and the unexpected problems that need careful attention',
  items: [...meta.args.items, { id: 'long', title: 'A longer topic heading that wraps without pushing the icon outside the card',
    description: 'Long descriptions remain fully readable and are never truncated. '.repeat(8), iconName: 'clock' }],
} }
export const Mobile: Story = { globals: { viewport: { value: 'mobile1', isRotated: false } } }
export const MobileCompact: Story = { ...Mobile, args: { ...Compact.args } }
