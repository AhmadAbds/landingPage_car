export interface CarListing {
  id: string
  name: string
  category: string
  price: string
  year: number
  mileage: string
  transmission: string
  fuel: string
  image: string
  description: string
}

export interface FeatureItem {
  id: string
  icon: string
  title: string
  description: string
}

export interface StatItem {
  id: string
  value: number
  suffix: string
  label: string
}

export interface SocialLink {
  id: string
  label: string
  href: string
  icon: string
  handle: string
  accent: string
}
