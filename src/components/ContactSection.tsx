import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { contactDetails } from '../data/siteData'
import { SectionHeading } from './SectionHeading'

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#050504] px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="Contact" title="Find the glow downtown" align="left">
            Join us for dinner service, private events, or a late reservation at the bar.
          </SectionHeading>

          <div className="mt-8 grid gap-4">
            {contactDetails.map(({ icon: DetailIcon, label, value }) => (
              <div key={label} className="flex gap-4 rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-[8px] bg-[#7f1d1d]/35 text-[#f1c987]">
                  <DetailIcon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">{label}</p>
                  <p className="mt-1 text-stone-400">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="relative min-h-[420px] overflow-hidden rounded-[8px] border border-white/10 bg-[#11100d]"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:42px_42px]" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(215,168,110,0.18),transparent_35%,rgba(31,59,51,0.22))]" />
          <div className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center text-center">
            <div className="grid size-20 place-items-center rounded-full border border-[#d7a86e]/35 bg-[#d7a86e]/15 text-[#d7a86e] shadow-2xl shadow-[#d7a86e]/10">
              <MapPin className="size-9" />
            </div>
            <p className="mt-5 font-serif text-3xl text-white">18 Ember Lane</p>
            <p className="mt-2 max-w-xs text-stone-400">Downtown District, beside the old theatre entrance.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
