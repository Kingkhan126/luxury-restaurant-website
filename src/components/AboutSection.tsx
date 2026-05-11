import { motion } from 'framer-motion'
import { ChefHat } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

export function AboutSection() {
  return (
    <section id="about" className="bg-[#0d0c0a] px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <div className="overflow-hidden rounded-[8px] border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1100&q=85"
              alt="Chef plating a dish in a professional kitchen"
              className="h-[560px] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 rounded-[8px] border border-white/10 bg-[#050504]/82 p-5 shadow-2xl shadow-black/35 backdrop-blur-xl sm:left-auto sm:right-8 sm:w-72">
            <div className="flex items-center gap-3">
              <ChefHat className="size-9 text-[#d7a86e]" />
              <div>
                <p className="font-serif text-xl text-white">Chef Elias Moreau</p>
                <p className="text-sm text-stone-400">Fire-led seasonal cuisine</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <SectionHeading eyebrow="Our story" title="An intimate room built around the glow of the hearth" align="left">
            Noir & Ember began as a chef's counter for twelve guests. Today, it keeps the same
            sense of closeness: open flame, composed service, and a dining room designed for
            unhurried conversation.
          </SectionHeading>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['Local producers', 'Daily produce from regional farms and fisheries.'],
              ['Cellar focused', 'Old-world bottles and precise low-intervention pairings.'],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
                <p className="font-serif text-xl text-white">{title}</p>
                <p className="mt-2 leading-7 text-stone-400">{copy}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
