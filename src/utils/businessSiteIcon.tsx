import { lazy, Suspense } from 'react'
import { ArrowUpRight, Award, BadgeCheck, CalendarDays, Calculator, Check, ClipboardCheck, ClipboardList, Clock, DollarSign, Droplet, Flame, House, Phone, Shield, ShieldCheck, Snowflake, Star, Tag, Thermometer, User, Wrench, Zap } from 'lucide-react'
import type { IconName } from 'lucide-react/dynamic'
import { Icon as RegisteredIcon, type IconName as RegisteredIconName } from '../components/Icon'
import { getIconDefinition } from '../components/Icon/registry'

const STATIC_ICONS = {
  phone: Phone,
  calendar: CalendarDays,
  calculator: Calculator,
  'arrow-up-right': ArrowUpRight,
  star: Star,
  // Value Showcase icons render above the fold; keep them out of the lazy path.
  award: Award,
  'dollar-sign': DollarSign,
  'shield-check': ShieldCheck,
  'badge-check': BadgeCheck,
  clock: Clock,
  'clipboard-check': ClipboardCheck,
  'clipboard-list': ClipboardList,
  tag: Tag,
  check: Check,
  shield: Shield,
  thermometer: Thermometer,
  snowflake: Snowflake,
  wrench: Wrench,
  zap: Zap,
  droplet: Droplet,
  house: House,
  flame: Flame,
  user: User,
} as const

function IconPlaceholder() {
  // A fixed-size decorative placeholder is not text. SVG keeps font-size
  // accessibility scans from modifying it before a lazy boundary hydrates.
  return <svg aria-hidden="true" focusable="false" width={17} height={17}
    style={{ display: 'inline-block', flex: 'none', width: 17, height: 17 }} />
}

const LazyLucideIcon = lazy(async () => {
  const { DynamicIcon, iconNames } = await import('lucide-react/dynamic')
  const names = new Set<string>(iconNames)
  return {
    default: function NamedIcon({ name }: { name: string }) {
      return names.has(name)
        ? <DynamicIcon name={name as IconName} aria-hidden="true" size={17} strokeWidth={1.75} fallback={IconPlaceholder} />
        : null
    },
  }
})

export function businessSiteIcon(name: string | undefined) {
  if (typeof name !== 'string') return null
  const iconName = name.trim()
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
  const Icon = Object.prototype.hasOwnProperty.call(STATIC_ICONS, iconName)
    ? STATIC_ICONS[iconName as keyof typeof STATIC_ICONS]
    : null
  if (Icon) return <Icon aria-hidden="true" size={17} strokeWidth={1.75} />
  const registeredName = iconName.startsWith('brand-') ? iconName.slice(6) : iconName
  // X uses main's existing twitter key; plain "x" remains the Lucide close icon.
  const nameInRegistry = iconName === 'brand-x' ? 'twitter' : registeredName
  if (getIconDefinition(nameInRegistry)) {
    return <RegisteredIcon name={nameInRegistry as RegisteredIconName} color="currentColor" size={17} aria-hidden="true" />
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(iconName)) return null
  return <Suspense fallback={<IconPlaceholder />}><LazyLucideIcon name={iconName} /></Suspense>
}
