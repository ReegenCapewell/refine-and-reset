import { motion } from 'motion/react'
import { Phone, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { phoneNumber, contactEmail } from '@/data/content'
import { staggerContainer, fadeUp } from '@/lib/animations'

export default function Booking() {

  return (
    <section id="booking" className="py-24 px-6 bg-[#E8DDD0]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-12"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-body font-medium tracking-[0.3em] uppercase text-[#A89070] mb-4"
          >
            Ready to Begin?
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-heading text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4"
          >
            Book Your Clean
          </motion.h2>
          <motion.div variants={fadeUp} className="w-12 h-px bg-[#A89070] mx-auto mb-4" />
          <motion.p
            variants={fadeUp}
            className="font-body text-[#1A1A1A]/60 max-w-md mx-auto text-sm leading-relaxed"
          >
            Getting started is simple. Give us a call or drop us an email and we'll arrange a time that works for you.
          </motion.p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {[
            {
              step: '01',
              title: 'Get in Touch',
              desc: 'Call or email us to discuss your needs and check availability.',
            },
            {
              step: '02',
              title: 'Get a Quote',
              desc: "We'll provide a clear, no-obligation quote tailored to your home and requirements.",
            },
            {
              step: '03',
              title: 'We Handle the Rest',
              desc: 'Sit back and relax while we transform your space with care and precision.',
            },
          ].map((item) => (
            <motion.div
              key={item.step}
              variants={fadeUp}
              className="flex flex-col items-center text-center"
            >
              <span className="font-heading text-5xl font-semibold text-[#C9B99A] mb-3">
                {item.step}
              </span>
              <h3 className="font-heading text-lg font-semibold text-[#1A1A1A] mb-2">
                {item.title}
              </h3>
              <p className="font-body text-xs text-[#1A1A1A]/60 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="default" size="lg" className="gap-3 w-full sm:w-auto" asChild>
            <a href={`tel:${phoneNumber.replace(/\s/g, '')}`}>
              <Phone size={18} />
              Call Us
            </a>
          </Button>
          <Button variant="outline" size="lg" className="gap-3 w-full sm:w-auto" asChild>
            <a href={`mailto:${contactEmail}`}>
              <Mail size={18} />
              Send an Email
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
