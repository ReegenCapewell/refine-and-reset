import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { staggerContainer, fadeUp } from '@/lib/animations'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-[#F9F5F0]"
    >
      {/* Decorative background elements */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-[0.04] pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="300" cy="200" r="250" fill="#1A1A1A" />
          <circle cx="200" cy="450" r="180" fill="#C9B99A" />
        </svg>
      </div>
      <div
        className="absolute bottom-0 left-0 w-1/3 h-1/2 opacity-[0.04] pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="50" cy="350" r="200" fill="#C9B99A" />
        </svg>
      </div>

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-3xl mx-auto"
      >
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp}
          className="text-xs font-body font-medium tracking-[0.3em] uppercase text-[#A89070] mb-6"
        >
          Professional Cleaning Services
        </motion.p>

        {/* Main headline */}
        <motion.h1
          variants={fadeUp}
          className="font-heading text-5xl md:text-6xl lg:text-7xl font-semibold text-[#1A1A1A] leading-[1.1] mb-6"
        >
          Refine Your Space.
          <br />
          <span className="text-[#A89070]">Reset Your Day.</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          variants={fadeUp}
          className="w-16 h-px bg-[#C9B99A] mx-auto mb-6"
        />

        {/* Sub-headline */}
        <motion.p
          variants={fadeUp}
          className="font-body text-base md:text-lg text-[#1A1A1A]/70 leading-relaxed mb-10 max-w-xl mx-auto"
        >
          Professional cleaning services tailored to your home and lifestyle.
          Serving Uttoxeter and across Staffordshire & Derbyshire.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="default" size="lg" asChild>
            <a href="#booking">Book a Clean</a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="#services">View Services</a>
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-body tracking-[0.2em] uppercase text-[#1A1A1A]/40">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-[#C9B99A] to-transparent"
        />
      </motion.div>
    </section>
  )
}
