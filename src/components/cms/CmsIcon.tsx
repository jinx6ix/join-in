import {
  Accessibility,
  BadgeCheck,
  CalendarDays,
  CheckCircle,
  CircleHelp,
  CreditCard,
  Headset,
  HeartHandshake,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Star,
  Users,
  Wallet,
} from 'lucide-react'
import React from 'react'

const MAP: Record<string, React.ElementType> = {
  shieldCheck: ShieldCheck,
  badgeCheck: BadgeCheck,
  headset: Headset,
  wallet: Wallet,
  creditCard: CreditCard,
  heartHandshake: HeartHandshake,
  checkCircle: CheckCircle,
  circleHelp: CircleHelp,
  star: Star,
  lockKeyhole: LockKeyhole,
  accessibility: Accessibility,
  users: Users,
  calendar: CalendarDays,
  mapPin: MapPin,
}

export const ICON_OPTIONS = [
  { label: 'Shield Check', value: 'shieldCheck' },
  { label: 'Badge Check', value: 'badgeCheck' },
  { label: 'Headset', value: 'headset' },
  { label: 'Wallet', value: 'wallet' },
  { label: 'Credit Card', value: 'creditCard' },
  { label: 'Heart Handshake', value: 'heartHandshake' },
  { label: 'Check Circle', value: 'checkCircle' },
  { label: 'Circle Help', value: 'circleHelp' },
  { label: 'Star', value: 'star' },
  { label: 'Lock Keyhole', value: 'lockKeyhole' },
  { label: 'Accessibility', value: 'accessibility' },
  { label: 'Users', value: 'users' },
  { label: 'Calendar', value: 'calendar' },
  { label: 'Map Pin', value: 'mapPin' },
]

/** Server-safe icon renderer for CMS-selected icon identifiers. Decorative by default. */
export function CmsIcon({ name, className }: { name?: string | null; className?: string }) {
  const C = (name && MAP[name]) || CheckCircle
  return <C aria-hidden="true" className={className} strokeWidth={1.8} />
}
