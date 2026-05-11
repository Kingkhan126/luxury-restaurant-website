import { motion } from 'framer-motion'
import { galleryImages } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'
import { SectionHeading } from './SectionHeading'

export function GallerySection() {
  return (
    <section id="gallery" className="bg-[#0d0c0a] px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Gallery" title="A room that photographs like a memory">
          Warm light, polished stone, live flame, and dishes finished with deliberate restraint.
        </SectionHeading>

        <motion.div
          className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
          viewport={{ once: true, amount: 0.12 }}
        >
          {galleryImages.map((image, index) => (
            <motion.figure
              key={image}
              variants={fadeUp}
              className="group mb-5 break-inside-avoid overflow-hidden rounded-[8px] border border-white/10 bg-white/[0.04]"
            >
              <img
                src={image}
                alt={`Noir & Ember restaurant gallery image ${index + 1}`}
                className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                  index % 3 === 0 ? 'h-80' : index % 3 === 1 ? 'h-96' : 'h-72'
                }`}
                loading="lazy"
              />
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
