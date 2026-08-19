import type { FeatureItem, StatItem, SocialLink } from '../types'

export const features: FeatureItem[] = [
  {
    id: 'warranty',
    icon: 'ShieldCheck',
    title: '6-Month Warranty',
    description:
      'Every car and every repair leaves Prime Auto backed by a written warranty on parts and labor.',
  },
  {
    id: 'inspection',
    icon: 'ClipboardCheck',
    title: '120-Point Inspection',
    description:
      'Engine, chassis, electronics, and brakes checked against a documented checklist before handover.',
  },
  {
    id: 'financing',
    icon: 'Wallet',
    title: 'Flexible Payment Plans',
    description:
      'Split the cost of a purchase or a major repair into terms that fit your budget, no hidden fees.',
  },
  {
    id: 'technicians',
    icon: 'Wrench',
    title: 'Certified Technicians',
    description:
      'Our floor is run by mechanics trained on both classic mechanics and modern diagnostic systems.',
  },
  {
    id: 'genuine-parts',
    icon: 'PackageCheck',
    title: 'Genuine Parts Only',
    description:
      'We source directly from certified suppliers, so nothing on your car is a guess or a knockoff.',
  },
  {
    id: 'support',
    icon: 'PhoneCall',
    title: 'Same-Day Response',
    description:
      'Call, message, or walk in — a real person from our team answers, usually within the hour.',
  },
]

export const stats: StatItem[] = [
  { id: 'years', value: 14, suffix: '+', label: 'Years in Barzeh' },
  { id: 'cars', value: 2400, suffix: '+', label: 'Cars Serviced' },
  { id: 'mechanics', value: 12, suffix: '', label: 'Certified Mechanics' },
  { id: 'rating', value: 4.9, suffix: '/5', label: 'Average Rating' },
]

export const socials: SocialLink[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/963900000000',
    icon: 'MessageCircle',
    handle: '+963 900 000 000',
    accent: 'from-[#25D366]/20 to-transparent',
  },
  {
    id: 'call',
    label: 'Call the Workshop',
    href: 'tel:+963900000000',
    icon: 'Phone',
    handle: '+963 900 000 000',
    accent: 'from-amber/20 to-transparent',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/primeauto.dmg',
    icon: 'Instagram',
    handle: '@primeauto.dmg',
    accent: 'from-signal/20 to-transparent',
  },
  {
    id: 'email',
    label: 'Email Us',
    href: 'mailto:hello@primeauto-dmg.com',
    icon: 'Mail',
    handle: 'hello@primeauto-dmg.com',
    accent: 'from-ash/20 to-transparent',
  },
]

export const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'features', label: 'Why Us', href: '#features' },
  { id: 'fleet', label: 'Fleet', href: '#fleet' },
  { id: 'location', label: 'Location', href: '#location' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]
