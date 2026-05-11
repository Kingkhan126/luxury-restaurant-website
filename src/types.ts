import type { LucideIcon } from 'lucide-react'

export type NavItem = {
  label: string
  href: string
}

export type Dish = {
  name: string
  description: string
  price: string
  rating: string
  image: string
}

export type Service = {
  title: string
  description: string
  icon: LucideIcon
}

export type Testimonial = {
  name: string
  role: string
  quote: string
  avatar: string
}

export type ContactDetail = {
  icon: LucideIcon
  label: string
  value: string
}
