import { motion } from 'motion/react'
import { staggerContainer, fadeUp } from '@/lib/animations'

const images = [
  { src: '/clean-one.jpg', alt: 'Clean kitchen' },
  { src: '/clean-two.jpg', alt: 'Clean bathroom' },
  { src: '/clean-three.jpg', alt: 'Clean living area' },
  { src: '/towels-one.jpg', alt: 'Freshly folded towels' },
  { src: '/toilet-paper-one.jpg', alt: 'Bathroom detail' },
  { src: '/toilet-paper-two.jpg', alt: 'Bathroom detail' },
  { src: '/heading-one.jpg', alt: 'Professional cleaning' },
  { src: '/after-one.png', alt: 'After clean' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-[#F9F5F0]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-6xl mx-auto"
      >
        {/* Heading */}
        <motion.div variants={fadeUp} className="text-center mb-14">
          <p className="text-xs font-body font-medium tracking-[0.3em] uppercase text-[#A89070] mb-4">
            Our Work
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4">
            Previous Cleans
          </h2>
          <div className="w-16 h-px bg-[#C9B99A] mx-auto" />
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="overflow-hidden aspect-square bg-[#E8DDD0]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
