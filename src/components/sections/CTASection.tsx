import { motion } from 'motion/react'
import { MessageCircle, Mail, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { whatsappNumber, contactEmail, phoneNumber } from '@/data/content'
import { staggerContainer, fadeUp } from '@/lib/animations'

export default function CTASection() {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hi%2C%20I'd%20like%20to%20enquire%20about%20cleaning%20services.`

  return (
    <section id="contact" className="py-24 px-6 bg-[#1A1A1A]">
      <div className="max-w-2xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-body font-medium tracking-[0.3em] uppercase text-[#A89070] mb-4"
          >
            Get in Touch
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-heading text-4xl md:text-5xl font-semibold text-[#F9F5F0] mb-4"
          >
            Not Sure If We Cover Your Area?
          </motion.h2>
          <motion.div variants={fadeUp} className="w-12 h-px bg-[#C9B99A] mx-auto mb-6" />
          <motion.p
            variants={fadeUp}
            className="font-body text-[#F9F5F0]/60 text-sm leading-relaxed mb-10"
          >
            Get in touch and we'll confirm within minutes. We're happy to discuss travel
            arrangements for locations just outside our listed areas.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="accent"
                size="lg"
                className="gap-3 w-full sm:w-auto"
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} />
                  Message on WhatsApp
                </a>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                size="lg"
                className="gap-3 border-[#F9F5F0]/30 text-[#F9F5F0] hover:bg-[#F9F5F0] hover:text-[#1A1A1A] w-full sm:w-auto"
                asChild
              >
                <a href={`mailto:${contactEmail}`}>
                  <Mail size={18} />
                  Send an Email
                </a>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                size="lg"
                className="gap-3 border-[#F9F5F0]/30 text-[#F9F5F0] hover:bg-[#F9F5F0] hover:text-[#1A1A1A] w-full sm:w-auto"
                asChild
              >
                <a href={`tel:${phoneNumber.replace(/\s/g, '')}`}>
                  <Phone size={18} />
                  Call Us
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-8 mt-14 pt-10 border-t border-[#F9F5F0]/10"
          >
            {['Fully Insured', 'Trusted & Vetted', 'Flexible Scheduling'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-[#C9B99A]" />
                <span className="font-body text-xs tracking-wide text-[#F9F5F0]/50">{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
