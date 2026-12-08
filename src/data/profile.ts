import { GraduationCap, SealCheck, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Professional title shown in the intro, home, and About. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Richard B. Del Carmen Jr.',
  firstName: 'Richard',
  handle: '@richardjr822',
  role: 'Web Developer',
  avatarSrc: '/profile.webp',
  verifiedLabel: 'Computer Systems Servicing NC II',
  email: 'richardjr822@gmail.com',
  location: 'Olongapo City, Zambales',
  stats: [
    { value: 'BSIT', label: 'Gordon College', Icon: GraduationCap },
    { value: 'CSS NC II', label: 'Certification', Icon: SealCheck },
    { value: 'UTC+8', label: 'Philippine time', Icon: Clock },
  ],
  hero: {
    body: 'I’m an IT student who designs accessible interfaces and builds responsive web systems.',
    portraitSrc: '/2x2.jpg',
    portraitAlt: 'Richard B. Del Carmen Jr.',
  },
  socials: [
    { label: 'Facebook profile', href: 'https://www.facebook.com/RichardDelCarmenJr/', iconPath: '/icons/facebook.svg' },
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/richarddelcarmenjr/', iconPath: '/icons/linkedin.svg' },
    { label: 'Discord profile', href: 'https://discord.com/users/izyoboitoshi', iconPath: '/icons/discord.svg' },
  ],
}
