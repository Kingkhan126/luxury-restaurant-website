import { AnimatePresence, motion } from 'framer-motion'
import { Flame, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navItems } from '../data/siteData'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050504]/82 shadow-2xl shadow-black/35 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <a href="#home" className="group flex items-center gap-3" aria-label="Noir & Ember home">
          <span className="grid size-11 place-items-center rounded-[8px] border border-[#d7a86e]/35 bg-[#d7a86e]/10 text-[#d7a86e] transition group-hover:bg-[#d7a86e]/18">
            <Flame className="size-5" />
          </span>
          <span>
            <span className="block font-serif text-xl text-white">Noir & Ember</span>
            <span className="block text-xs text-stone-400">Modern Fine Dining</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-stone-300 transition hover:text-[#d7a86e]">
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#reservation"
          className="hidden rounded-[8px] border border-[#d7a86e]/45 bg-[#d7a86e] px-5 py-3 text-sm font-semibold text-[#17100a] shadow-lg shadow-[#d7a86e]/15 transition hover:-translate-y-0.5 hover:bg-[#f1c987] lg:inline-flex"
        >
          Reserve Table
        </a>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-[8px] border border-white/10 bg-white/5 text-white backdrop-blur lg:hidden"
          onClick={() => setIsOpen((current) => !current)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="border-y border-white/10 bg-[#050504]/95 px-5 py-5 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="mx-auto grid max-w-7xl gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-[8px] border border-white/10 px-4 py-3 text-stone-200 transition hover:border-[#d7a86e]/40 hover:text-[#d7a86e]"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
