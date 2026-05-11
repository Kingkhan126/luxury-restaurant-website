import { AnimatePresence, motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { testimonials } from '../data/siteData'
import { SectionHeading } from './SectionHeading'

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = testimonials[activeIndex]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="bg-[#050504] px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Testimonials" title="Guests remember the feeling">
          Precise food, gracious service, and a room that slows the evening down.
        </SectionHeading>

        <div className="relative mt-14 overflow-hidden rounded-[8px] border border-white/10 bg-[linear-gradient(135deg,rgba(215,168,110,0.12),rgba(255,255,255,0.04),rgba(31,59,51,0.12))] p-6 shadow-2xl shadow-black/25 sm:p-10">
          <Quote className="absolute right-8 top-8 size-12 text-[#d7a86e]/25" />
          <AnimatePresence mode="wait">
            <motion.article
              key={active.name}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <img src={active.avatar} alt={active.name} className="size-20 rounded-[8px] object-cover" loading="lazy" />
                <div>
                  <div className="mb-3 flex gap-1 text-[#d7a86e]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="size-4 fill-current" />
                    ))}
                  </div>
                  <p className="font-serif text-2xl leading-9 text-white sm:text-3xl">"{active.quote}"</p>
                  <p className="mt-5 font-semibold text-white">{active.name}</p>
                  <p className="text-sm text-stone-400">{active.role}</p>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="mt-8 flex gap-3">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.name}
                type="button"
                aria-label={`Show testimonial from ${testimonial.name}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeIndex === index ? 'w-10 bg-[#d7a86e]' : 'w-2.5 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
