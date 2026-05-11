import { Camera, Flame, MessageCircle, Wine } from 'lucide-react'
import { navItems } from '../data/siteData'

const socialLinks = [
  { label: 'Instagram', icon: Camera },
  { label: 'Guest messages', icon: MessageCircle },
  { label: 'Wine list', icon: Wine },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0c0a] px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#home" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-[8px] border border-[#d7a86e]/35 bg-[#d7a86e]/10 text-[#d7a86e]">
              <Flame className="size-5" />
            </span>
            <span className="font-serif text-xl text-white">Noir & Ember</span>
          </a>
          <p className="mt-3 max-w-md text-sm leading-6 text-stone-400">
            Modern fine dining for intimate dinners, private events, and evenings worth slowing down.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {socialLinks.map(({ label, icon: Icon }) => (
            <a
              key={label}
              href="#home"
              aria-label={label}
              className="grid size-11 place-items-center rounded-[8px] border border-white/10 bg-white/[0.04] text-stone-300 transition hover:border-[#d7a86e]/45 hover:text-[#d7a86e]"
            >
              <Icon className="size-5" />
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-sm text-stone-500 md:flex-row md:items-center md:justify-between">
        <p>Copyright 2026 Noir & Ember. All rights reserved.</p>
        <div className="flex flex-wrap gap-5">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[#d7a86e]">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="transition hover:text-[#d7a86e]">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
