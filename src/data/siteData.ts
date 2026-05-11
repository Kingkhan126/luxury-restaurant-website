import { CalendarCheck, Clock3, Mail, MapPin, Phone, Truck, Utensils, Users } from 'lucide-react'
import type { ContactDetail, Dish, NavItem, Service, Testimonial } from '../types'

export const navItems: NavItem[] = [
  { label: 'Menu', href: '#dishes' },
  { label: 'Story', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reserve', href: '#reservation' },
]

export const dishes: Dish[] = [
  {
    name: 'Charred Wagyu Ribeye',
    description: 'Miso butter, smoked marrow jus, crispy leeks.',
    price: '$58',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Saffron Sea Bass',
    description: 'Citrus beurre blanc, bronze fennel, caviar pearls.',
    price: '$42',
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Truffle Forest Risotto',
    description: 'Wild mushrooms, aged parmesan, shaved black truffle.',
    price: '$36',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=85',
  },
]

export const services: Service[] = [
  {
    title: 'Fine Dining',
    description: 'Seasonal tasting menus with polished service and tableside theatre.',
    icon: Utensils,
  },
  {
    title: 'Private Events',
    description: 'Intimate rooms, curated pairings, and discreet event coordination.',
    icon: Users,
  },
  {
    title: 'Online Reservation',
    description: 'Fast booking for chef counters, dining rooms, and terrace evenings.',
    icon: CalendarCheck,
  },
  {
    title: 'Delivery',
    description: 'Signature dishes packed with careful timing and premium presentation.',
    icon: Truck,
  },
]

export const galleryImages = [
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85',
]

export const testimonials: Testimonial[] = [
  {
    name: 'Amelia Hart',
    role: 'Food critic',
    quote:
      'Noir & Ember turns dinner into a composed, cinematic evening. Every plate arrived with confidence and restraint.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=85',
  },
  {
    name: 'Marcus Bennett',
    role: 'Private dining host',
    quote:
      'Our anniversary dinner felt deeply personal. The pacing, wine pairing, and room design were all flawless.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=85',
  },
  {
    name: 'Sofia Chen',
    role: 'Regular guest',
    quote:
      'It is refined without feeling distant. The team remembers details, and the menu always has a quiet surprise.',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=85',
  },
]

export const contactDetails: ContactDetail[] = [
  { icon: MapPin, label: 'Address', value: '18 Ember Lane, Downtown District' },
  { icon: Phone, label: 'Phone', value: '+1 (212) 555-0188' },
  { icon: Mail, label: 'Email', value: 'reservations@noirember.com' },
  { icon: Clock3, label: 'Hours', value: 'Mon-Sun, 5:00 PM - 12:00 AM' },
]
