import { motion } from 'motion/react'
import { staggerContainer, fadeUp } from '@/lib/animations'

const testimonials = [
  {
    name: "DurniesDen",
    platform: "Facebook",
    rating: 5,
    text: "So glad you've decided to make your own business, fully recommend 👌 Elliscia has been to deep clean my cabin once a month for me which is a big help for a small business owner — takes a load off my plate. Everything is always left clean and smelling beautiful 😍 Prices are also affordable which is a big bonus 🙌",
  },
  {
    name: "Lauren Homes",
    platform: "Facebook",
    rating: 5,
    text: "I've used these girls a couple of times to help me keep up with day to day house work, they are reliable, very thorough and leave my house smelling beautiful. Nothing is ever too much for them! 💯 Recommend, go smash it girls ✨",
  },
  {
    name: "Izi Corssen",
    platform: "Facebook",
    rating: 5,
    text: "So pleased you're now making a business of your excellent cleaning service. My home always looks and smells amazing when you've been and nothing is too much trouble. Highly recommend — 5 stars from me ⭐",
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-[#C9B99A]" viewBox="0 0 20 20">
          <path d="M10 1l2.39 4.84 5.34.78-3.86 3.76.91 5.32L10 13.27l-4.78 2.51.91-5.32L2.27 6.62l5.34-.78z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-[#EDE8E0]">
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
            Client Reviews
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4">
            What People Say
          </h2>
          <div className="w-16 h-px bg-[#C9B99A] mx-auto" />
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-[#F9F5F0] p-8 flex flex-col"
            >
              <StarRating count={t.rating} />
              <p className="font-body text-[#1A1A1A]/80 text-sm leading-relaxed flex-1 mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center justify-between border-t border-[#E8DDD0] pt-4">
                <span className="font-body font-semibold text-sm text-[#1A1A1A]">
                  {t.name}
                </span>
                <span className="text-xs font-body tracking-widest uppercase text-[#A89070]">
                  {t.platform}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
