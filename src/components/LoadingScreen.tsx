import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'

export function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-[#050504]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          className="relative grid size-20 place-items-center rounded-full border border-[#d7a86e]/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute inset-2 rounded-full border border-transparent border-t-[#d7a86e]" />
          <Flame className="size-8 text-[#d7a86e]" />
        </motion.div>
        <div className="text-center">
          <p className="font-serif text-2xl text-stone-100">Noir & Ember</p>
          <p className="mt-1 text-sm text-stone-400">Preparing the evening</p>
        </div>
      </div>
    </motion.div>
  )
}
