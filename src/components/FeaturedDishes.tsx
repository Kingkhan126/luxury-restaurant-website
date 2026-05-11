import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { dishes } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'
import { SectionHeading } from './SectionHeading'

export function FeaturedDishes() {
  return (
    <section id="dishes" className="bg-[#050504] px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Featured dishes" title="Plates with quiet drama">
          A concise menu of flame, texture, and seasonal produce, designed to feel luxurious
          without becoming heavy.
        </SectionHeading>

        <motion.div
          className="mt-14 grid gap-6 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {dishes.map((dish) => (
            <motion.article
              key={dish.name}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="group overflow-hidden rounded-[8px] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/20"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-[8px] bg-black/55 px-3 py-2 text-sm text-white backdrop-blur">
                  <Star className="size-4 fill-[#d7a86e] text-[#d7a86e]" />
                  {dish.rating}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl text-white">{dish.name}</h3>
                  <p className="text-xl font-semibold text-[#d7a86e]">{dish.price}</p>
                </div>
                <p className="mt-3 leading-7 text-stone-400">{dish.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
