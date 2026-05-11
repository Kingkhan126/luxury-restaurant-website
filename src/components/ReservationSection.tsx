import { AnimatePresence, motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { useState } from 'react'
import { SectionHeading } from './SectionHeading'

export function ReservationSection() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="reservation" className="relative overflow-hidden bg-[#0d0c0a] px-5 py-24 sm:px-8 lg:px-10">
      <div className="absolute inset-0 opacity-35">
        <img
          src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=2000&q=85"
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#0d0c0a]/82" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading eyebrow="Reservations" title="Book the table that sets the tone" align="left">
          Select a date, time, and party size. Our team will confirm availability and prepare
          the dining room for your evening.
        </SectionHeading>

        <motion.form
          className="rounded-[8px] border border-white/10 bg-[#050504]/78 p-5 shadow-2xl shadow-black/35 backdrop-blur-xl sm:p-8"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          onSubmit={(event) => {
            event.preventDefault()
            setSubmitted(true)
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-stone-300">
              Name
              <input
                required
                type="text"
                placeholder="Your name"
                className="rounded-[8px] border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none transition placeholder:text-stone-500 focus:border-[#d7a86e]/70"
              />
            </label>
            <label className="grid gap-2 text-sm text-stone-300">
              Email
              <input
                required
                type="text"
                inputMode="email"
                pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                autoComplete="email"
                placeholder="you@example.com"
                className="rounded-[8px] border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none transition placeholder:text-stone-500 focus:border-[#d7a86e]/70"
              />
            </label>
            <label className="grid gap-2 text-sm text-stone-300">
              Date
              <input
                required
                type="date"
                className="rounded-[8px] border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none transition focus:border-[#d7a86e]/70"
              />
            </label>
            <label className="grid gap-2 text-sm text-stone-300">
              Time
              <input
                required
                type="time"
                className="rounded-[8px] border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none transition focus:border-[#d7a86e]/70"
              />
            </label>
            <label className="grid gap-2 text-sm text-stone-300 sm:col-span-2">
              Guests
              <select
                required
                defaultValue=""
                className="rounded-[8px] border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none transition focus:border-[#d7a86e]/70"
              >
                <option value="" disabled>
                  Select party size
                </option>
                {[2, 3, 4, 5, 6, 7, 8].map((guestCount) => (
                  <option key={guestCount} value={guestCount} className="bg-[#050504]">
                    {guestCount} guests
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#d7a86e] px-6 py-4 font-semibold text-[#17100a] transition hover:-translate-y-0.5 hover:bg-[#f1c987]"
          >
            <Send className="size-5" />
            Send Reservation Request
          </button>
          <AnimatePresence>
            {submitted ? (
              <motion.p
                className="mt-4 rounded-[8px] border border-[#1f3b33] bg-[#1f3b33]/35 px-4 py-3 text-sm text-[#d6f4df]"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
              >
                Reservation request received. The host team will be in touch shortly.
              </motion.p>
            ) : null}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  )
}
