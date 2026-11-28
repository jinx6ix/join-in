// Icon registry - Centralized Lucide React icon exports
// All icons use consistent stroke width and are decorative unless they convey meaning
//
// Do not import Lucide icons directly from components — use Icon.tsx with names
// from this registry. Unknown icon names fall back safely.

// Navigation icons
export { Menu as IconMenu } from 'lucide-react'
export { X as IconX } from 'lucide-react'
export { ChevronDown as IconChevronDown } from 'lucide-react'
export { ChevronRight as IconChevronRight } from 'lucide-react'
export { ArrowRight as IconArrowRight } from 'lucide-react'
export { ExternalLink as IconExternalLink } from 'lucide-react'
export { Search as IconSearch } from 'lucide-react'

// Travel and tours icons
export { MapPin as IconMapPin } from 'lucide-react'
export { CalendarDays as IconCalendarDays } from 'lucide-react'
export { Users as IconUsers } from 'lucide-react'
export { UserRound as IconUserRound } from 'lucide-react'
export { Compass as IconCompass } from 'lucide-react'
export { Globe as IconGlobe } from 'lucide-react'
export { Camera as IconCamera } from 'lucide-react'
export { Binoculars as IconBinoculars } from 'lucide-react'
export { Mountain as IconMountain } from 'lucide-react'
export { TentTree as IconTentTree } from 'lucide-react'
export { CarFront as IconCarFront } from 'lucide-react'
export { Bus as IconBus } from 'lucide-react'
export { Plane as IconPlane } from 'lucide-react'
export { Luggage as IconLuggage } from 'lucide-react'
export { Route as IconRoute } from 'lucide-react'
export { Clock as IconClock } from 'lucide-react'
export { Sun as IconSun } from 'lucide-react'
export { Footprints as IconFootprints } from 'lucide-react'

// Benefits and trust icons
export { ShieldCheck as IconShieldCheck } from 'lucide-react'
export { BadgeCheck as IconBadgeCheck } from 'lucide-react'
export { Headset as IconHeadset } from 'lucide-react'
export { Wallet as IconWallet } from 'lucide-react'
export { CreditCard as IconCreditCard } from 'lucide-react'
export { HeartHandshake as IconHeartHandshake } from 'lucide-react'
export { CheckCircle as IconCheckCircle } from 'lucide-react'
export { CircleHelp as IconCircleHelp } from 'lucide-react'
export { Star as IconStar } from 'lucide-react'
export { LockKeyhole as IconLockKeyhole } from 'lucide-react'

// Accessibility icons
export { Accessibility as IconAccessibility } from 'lucide-react'
export { Ear as IconEar } from 'lucide-react'
export { Eye as IconEye } from 'lucide-react'
export { PersonStanding as IconPersonStanding } from 'lucide-react'

// Content and SEO icons
export { BookOpen as IconBookOpen } from 'lucide-react'
export { FileText as IconFileText } from 'lucide-react'
export { MessageCircle as IconMessageCircle } from 'lucide-react'
export { Quote as IconQuote } from 'lucide-react'
export { ListChecks as IconListChecks } from 'lucide-react'
export { Link as IconLink } from 'lucide-react'
export { Globe2 as IconGlobe2 } from 'lucide-react'

// Contact icons
export { Phone as IconPhone } from 'lucide-react'
export { Mail as IconMail } from 'lucide-react'
export { Facebook as IconFacebook } from 'lucide-react'
export { Instagram as IconInstagram } from 'lucide-react'
export { Youtube as IconYoutube } from 'lucide-react'
export { Linkedin as IconLinkedin } from 'lucide-react'
export { Twitter as IconTwitter } from 'lucide-react'

// Carousel icons
export { ChevronLeft as IconChevronLeft } from 'lucide-react'
export { Pause as IconPause } from 'lucide-react'
export { Play as IconPlay } from 'lucide-react'

// Icon type definition
export type IconName =
  | 'menu'
  | 'x'
  | 'chevronDown'
  | 'chevronRight'
  | 'chevronLeft'
  | 'arrowRight'
  | 'externalLink'
  | 'search'
  | 'mapPin'
  | 'calendarDays'
  | 'calendar'
  | 'users'
  | 'userRound'
  | 'compass'
  | 'globe'
  | 'camera'
  | 'binoculars'
  | 'mountain'
  | 'tentTree'
  | 'carFront'
  | 'bus'
  | 'plane'
  | 'luggage'
  | 'route'
  | 'clock'
  | 'sun'
  | 'footprints'
  | 'shieldCheck'
  | 'badgeCheck'
  | 'headset'
  | 'wallet'
  | 'creditCard'
  | 'heartHandshake'
  | 'checkCircle'
  | 'circleHelp'
  | 'star'
  | 'lockKeyhole'
  | 'accessibility'
  | 'wheelchair'
  | 'ear'
  | 'eye'
  | 'personStanding'
  | 'bookOpen'
  | 'fileText'
  | 'messageCircle'
  | 'quote'
  | 'listChecks'
  | 'link'
  | 'globe2'
  | 'phone'
  | 'mail'
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'linkedin'
  | 'twitter'
  | 'pause'
  | 'play'

// Icon size tokens (for consistent usage)
// xs: 14px, sm: 16px, md: 20px, lg: 24px, xl: 32px
export type IconSizeName = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export const ICON_SIZES = {
  xs: 'w-3.5 h-3.5', // 14px
  sm: 'w-4 h-4', // 16px
  md: 'w-5 h-5', // 20px
  lg: 'w-6 h-6', // 24px
  xl: 'w-8 h-8', // 32px
} as const satisfies Record<IconSizeName, string>

export type IconSize = IconSizeName

// Stroke width token for all Lucide icons
export const ICON_STROKE_WIDTH = 1.752

// Helper to check if an icon is decorative (should be hidden from assistive tech)
export const isDecorativeIcon = (ariaLabel?: string) => !ariaLabel

// Known icon names list for validation
export const KNOWN_ICON_NAMES: IconName[] = [
  'menu', 'x', 'chevronDown', 'chevronRight', 'chevronLeft', 'arrowRight',
  'externalLink', 'search', 'mapPin', 'calendarDays', 'calendar', 'users',
  'userRound', 'compass', 'globe', 'camera', 'binoculars', 'mountain',
  'tentTree', 'carFront', 'bus', 'plane', 'luggage', 'route', 'clock',
  'sun', 'footprints', 'shieldCheck', 'badgeCheck', 'headset', 'wallet',
  'creditCard', 'heartHandshake', 'checkCircle', 'circleHelp', 'star',
  'lockKeyhole', 'accessibility', 'wheelchair', 'ear', 'eye', 'personStanding',
  'bookOpen', 'fileText', 'messageCircle', 'quote', 'listChecks', 'link',
  'globe2', 'phone', 'mail', 'facebook', 'instagram', 'youtube', 'linkedin',
  'twitter', 'pause', 'play',
]
