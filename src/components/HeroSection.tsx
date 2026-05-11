import { motion, useScroll, useTransform } from 'framer-motion'
import { CalendarCheck, Sparkles, Utensils } from 'lucide-react'
import { fadeUp, staggerContainer } from '../utils/animations'

export function HeroSection() {
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 700], [0, 160])
  const textY = useTransform(scrollY, [0, 700], [0, -70])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: heroY }}>
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2200&q=90"
          alt="Elegant restaurant interior with warm lighting"
          className="h-[112%] w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-[#050504]/58 to-[#050504]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,4,0.88),rgba(5,5,4,0.48),rgba(5,5,4,0.82))]" />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-24 pt-32 sm:px-8 lg:px-10">
        <motion.div
          className="max-w-4xl"
          style={{ y: textY }}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-[8px] border border-white/10 bg-white/8 px-4 py-2 text-sm text-stone-200 backdrop-blur-md"
          >
            <Sparkles className="size-4 text-[#d7a86e]" />
            Seasonal chef tasting menu now available
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="max-w-4xl font-serif text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Fine dining shaped by fire, season, and silence.
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-stone-300 sm:text-xl">
            Noir & Ember pairs flame-led cooking with polished hospitality, intimate interiors,
            and a menu built for memorable evenings.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#reservation"
              className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#d7a86e] px-7 py-4 font-semibold text-[#17100a] shadow-2xl shadow-[#d7a86e]/20 transition hover:-translate-y-1 hover:bg-[#f1c987]"
            >
              <CalendarCheck className="size-5" />
              Reserve Table
            </a>
            <a
              href="#dishes"
              className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-white/15 bg-white/8 px-7 py-4 font-semibold text-white backdrop-blur transition hover:-translate-y-1 hover:border-[#d7a86e]/55 hover:text-[#d7a86e]"
            >
              <Utensils className="size-5" />
              View Menu
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 border-y border-white/10 bg-[#050504]/70 backdrop-blur-lg">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:grid-cols-4 sm:px-8 lg:px-10">
          {[
            ['18+', 'Signature courses'],
            ['4.9', 'Guest rating'],
            ['7 days', 'Dinner service'],
            ['24h', 'Private booking'],
          ].map(([value, label]) => (
            <div key={label} className="px-2 py-5 text-center">
              <p className="font-serif text-3xl text-white">{value}</p>
              <p className="mt-1 text-xs text-stone-400 sm:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
