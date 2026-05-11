import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUp } from '../utils/animations'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  children?: ReactNode
  align?: 'center' | 'left'
}

export function SectionHeading({ eyebrow, title, children, align = 'center' }: SectionHeadingProps) {
  return (
    <motion.div
      className={`mx-auto max-w-3xl ${align === 'center' ? 'text-center' : 'text-left'}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <p className="mb-3 text-sm font-semibold uppercase text-[#d7a86e]">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">{title}</h2>
      {children ? <p className="mt-5 text-base leading-8 text-stone-400 sm:text-lg">{children}</p> : null}
    </motion.div>
  )
}
