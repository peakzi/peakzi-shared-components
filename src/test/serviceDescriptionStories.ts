import type { BusinessSiteServiceGroup } from '../components/BusinessSiteServices/helpers/types'

/** Story-only copy sized to exercise the normal two-to-three-line description layout. */
export const serviceStorySummary = (title: string) => `Explore ${title.toLowerCase()} options for your home. A technician checks the problem, explains the available approaches and helps you understand the work before you decide.`

export const serviceDescriptionStoryGroups: BusinessSiteServiceGroup[] = [{ id: 'plumbing', trade: 'Plumbing', services: [
  { id: 'drain', title: 'Drain cleaning', href: '/services/drains', summary: 'Clear slow or blocked kitchen and bathroom drains using methods matched to your pipework. We identify the likely cause and explain the options before work begins.' },
  { id: 'repair', title: 'Pipe repair', summary: 'Locate damaged or leaking pipes and discuss practical repair options for your home. Understand the work involved, likely disruption and next steps before deciding.' },
  { id: 'inspection', title: 'Inspection', href: '/services/inspection', summary: 'Assess pipework, fixtures and signs of hidden leaks, then review the findings with a technician. Get clear recommendations for maintenance or further checks.' },
] }]
