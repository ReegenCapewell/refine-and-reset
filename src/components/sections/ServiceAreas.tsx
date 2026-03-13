import { useState } from 'react'
import { motion } from 'motion/react'
import { MapPin, CheckCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { serviceAreas } from '@/data/content'
import { fadeUp, staggerContainer, slideFromLeft, slideFromRight } from '@/lib/animations'
import CoverageMap from '@/components/ui/CoverageMap'

const cardAnimations = [slideFromLeft, fadeUp, slideFromRight]

const topBarColors = ['bg-[#A89070]', 'bg-[#C9B99A]', 'bg-[#E8DDD0]']
const activeRingColors = ['ring-[#A89070]', 'ring-[#C9B99A]', 'ring-[#C9B99A]']

export default function ServiceAreas() {
  const [activeZone, setActiveZone] = useState<number | null>(null)

  const toggle = (index: number) =>
    setActiveZone(prev => (prev === index ? null : index))

  return (
    <section id="areas" className="py-24 px-6 bg-[#F4EDE5]">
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
            Coverage
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-heading text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4"
          >
            Service Areas
          </motion.h2>
          <motion.div variants={fadeUp} className="w-12 h-px bg-[#C9B99A] mx-auto mb-4" />
          <motion.p
            variants={fadeUp}
            className="font-body text-[#1A1A1A]/60 max-w-md mx-auto text-sm leading-relaxed"
          >
            Based in Uttoxeter, we cover a wide range of locations across Staffordshire and Derbyshire.
          </motion.p>
        </motion.div>

        {/* Area Cards — clickable to highlight zone on map */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {serviceAreas.map((area, index) => {
            const isActive = activeZone === index
            return (
              <motion.button
                key={area.tier}
                variants={cardAnimations[index]}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                onClick={() => toggle(index)}
                className={[
                  'bg-white border overflow-hidden text-left w-full transition-all duration-300 cursor-pointer',
                  isActive
                    ? `border-[#A89070] ring-2 ${activeRingColors[index]} shadow-md`
                    : 'border-[#E8DDD0] hover:border-[#C9B99A] hover:shadow-sm',
                ].join(' ')}
              >
                {/* Accent top bar */}
                <div className={`h-1 w-full ${topBarColors[index]}`} />

                <div className="p-6 md:p-8">
                  {/* Tier header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-[#A89070] mt-0.5 shrink-0" />
                      <h3 className="font-heading text-xl font-semibold text-[#1A1A1A]">
                        {area.tier}
                      </h3>
                    </div>
                    <span className={[
                      'text-[10px] font-body tracking-widest uppercase transition-opacity duration-200',
                      isActive ? 'opacity-100 text-[#A89070]' : 'opacity-0',
                    ].join(' ')}>
                      Shown
                    </span>
                  </div>

                  {/* Badge */}
                  <div className="mb-4">
                    <Badge color={area.badgeColor as 'green' | 'amber' | 'orange'}>
                      {area.badge}
                    </Badge>
                  </div>

                  {/* Description */}
                  <p className="font-body text-xs text-[#1A1A1A]/55 leading-relaxed mb-6">
                    {area.description}
                  </p>

                  {/* Divider */}
                  <div className="w-full h-px bg-[#E8DDD0] mb-5" />

                  {/* Locations list */}
                  <ul className="grid grid-cols-2 gap-1.5">
                    {area.locations.map((location) => (
                      <li
                        key={location}
                        className="flex items-center gap-1.5 font-body text-xs text-[#1A1A1A]/70"
                      >
                        <CheckCircle size={11} className="text-[#C9B99A] shrink-0" />
                        {location}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Footnote */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center font-body text-xs text-[#1A1A1A]/45 mt-8 mb-16"
        >
          Don't see your area? Contact us — we may still be able to help.
        </motion.p>

        {/* Map */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <p className="text-xs font-body font-medium tracking-[0.3em] uppercase text-[#A89070] mb-4 text-center">
            Find Us
          </p>
          <h3 className="font-heading text-2xl font-semibold text-[#1A1A1A] text-center mb-2">
            Based in Uttoxeter
          </h3>
          <p className="font-body text-xs text-[#1A1A1A]/45 text-center mb-6">
            Tap a zone above to highlight it on the map
          </p>
          <div className="w-full h-[420px] border border-[#E8DDD0] overflow-hidden">
            <CoverageMap activeZone={activeZone} />
          </div>
          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-6 mt-5">
            {[
              { color: '#A89070', label: 'Core Areas – No fee' },
              { color: '#C9B99A', label: 'Extended – Small fee' },
              { color: '#E8DDD0', label: 'Outer – Fee applies' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border border-[#C9B99A]" style={{ backgroundColor: item.color }} />
                <span className="font-body text-xs text-[#1A1A1A]/60">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
