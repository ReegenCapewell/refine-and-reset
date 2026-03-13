import { motion } from 'motion/react'
import { Sparkles, Star, Home, Key } from 'lucide-react'
import { services } from '@/data/content'
import { fadeUp, staggerContainer } from '@/lib/animations'

const iconMap = {
  Sparkles,
  Star,
  Home,
  Key,
}

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-[#F9F5F0]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-body font-medium tracking-[0.3em] uppercase text-[#A89070] mb-4"
          >
            What We Offer
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-heading text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4"
          >
            Our Services
          </motion.h2>
          <motion.div variants={fadeUp} className="w-12 h-px bg-[#C9B99A] mx-auto mb-4" />
          <motion.p
            variants={fadeUp}
            className="font-body text-[#1A1A1A]/60 max-w-md mx-auto text-sm leading-relaxed"
          >
            Every clean is carried out with care, precision, and the finest attention to detail.
          </motion.p>
        </motion.div>

        {/* Pricing banner */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mb-12 border border-[#C9B99A] bg-[#FAF7F2] px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="text-center sm:text-left">
            <p className="text-xs font-body font-medium tracking-[0.3em] uppercase text-[#A89070] mb-1">
              Home Cleans
            </p>
            <p className="font-heading text-4xl font-semibold text-[#1A1A1A]">
              £15 <span className="text-2xl font-normal text-[#1A1A1A]/60">per hour</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C9B99A] animate-pulse" />
            <p className="font-body text-sm tracking-wide text-[#1A1A1A]/70">
              Minimal slots remaining
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap]
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group bg-white border border-[#E8DDD0] p-8 flex flex-col gap-4 cursor-default"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-[#F9F5F0] border border-[#E8DDD0] group-hover:bg-[#C9B99A] group-hover:border-[#C9B99A] transition-colors duration-300">
                  <Icon size={18} className="text-[#A89070] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-[#1A1A1A]">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-[#1A1A1A]/60 leading-relaxed flex-1">
                  {service.description}
                </p>
                <div className="w-8 h-px bg-[#C9B99A] group-hover:w-full transition-all duration-500" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
