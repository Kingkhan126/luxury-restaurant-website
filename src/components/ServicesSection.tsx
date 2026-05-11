import { motion } from 'framer-motion'
import { services } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'
import { SectionHeading } from './SectionHeading'

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#050504] px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Services" title="Hospitality for every kind of evening">
          From tasting menus to private celebrations, every service is planned with measured
          timing, precise details, and a warm sense of occasion.
        </SectionHeading>

        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => {
            const Icon = service.icon

            return (
              <motion.article
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="rounded-[8px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.025))] p-6 shadow-xl shadow-black/15 transition"
              >
                <div className="mb-6 grid size-12 place-items-center rounded-[8px] border border-[#d7a86e]/30 bg-[#d7a86e]/10 text-[#d7a86e]">
                  <Icon className="size-6" />
                </div>
                <h3 className="font-serif text-2xl text-white">{service.title}</h3>
                <p className="mt-3 leading-7 text-stone-400">{service.description}</p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
