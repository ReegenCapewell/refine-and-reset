import { motion } from 'motion/react'
import { fadeUp } from '@/lib/animations'

export default function CoverageMap() {
  return (
    <section className="py-20 px-6 bg-[#F9F5F0]">
      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="text-center mb-10"
        >
          <p className="text-xs font-body font-medium tracking-[0.3em] uppercase text-[#A89070] mb-4">
            Coverage Radius
          </p>
          <h2 className="font-heading text-3xl font-semibold text-[#1A1A1A] mb-3">
            Where We Operate
          </h2>
          <div className="w-12 h-px bg-[#C9B99A] mx-auto" />
        </motion.div>

        {/* Stylized concentric zone diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative flex items-center justify-center"
        >
          <svg
            viewBox="0 0 400 400"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full max-w-md mx-auto"
            aria-label="Coverage zone diagram"
          >
            {/* Outer zone */}
            <motion.circle
              cx="200" cy="200" r="185"
              fill="#F4EDE5"
              stroke="#E8DDD0"
              strokeWidth="1"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              style={{ transformOrigin: '200px 200px' }}
            />
            {/* Extended zone */}
            <motion.circle
              cx="200" cy="200" r="130"
              fill="#E8DDD0"
              stroke="#C9B99A"
              strokeWidth="1"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
              style={{ transformOrigin: '200px 200px' }}
            />
            {/* Core zone */}
            <motion.circle
              cx="200" cy="200" r="75"
              fill="#C9B99A"
              stroke="#A89070"
              strokeWidth="1"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              style={{ transformOrigin: '200px 200px' }}
            />

            {/* Labels */}
            <text x="200" y="57" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontSize="11" fill="#1A1A1A" opacity="0.5">Outer Areas</text>
            <text x="200" y="108" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontSize="11" fill="#1A1A1A" opacity="0.65">Extended Areas</text>

            {/* Center pin */}
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6, ease: 'backOut' }}
              style={{ transformOrigin: '200px 200px' }}
            >
              <circle cx="200" cy="200" r="28" fill="#1A1A1A" />
              <motion.circle
                cx="200" cy="200" r="28"
                fill="none"
                stroke="#1A1A1A"
                strokeWidth="2"
                opacity="0.3"
                animate={{ r: [28, 42, 28], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
              />
              <text x="200" y="196" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="8" fill="#F9F5F0" fontWeight="600">Refine &</text>
              <text x="200" y="207" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="8" fill="#F9F5F0" fontWeight="600">Reset</text>
            </motion.g>
          </svg>
        </motion.div>

        {/* Legend */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mt-8"
        >
          {[
            { color: '#C9B99A', label: 'Core Areas – No fee' },
            { color: '#E8DDD0', label: 'Extended – Small fee' },
            { color: '#F4EDE5', label: 'Outer – Fee applies' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full border border-[#C9B99A]"
                style={{ backgroundColor: item.color }}
              />
              <span className="font-body text-xs text-[#1A1A1A]/60">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
