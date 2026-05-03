import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { fadeUp, homeViewport, staggerContainer, staggerItem } from '@/lib/homeMotion'

const MotionLink = motion.create(Link)

const cards = [
  {
    icon: 'precision_manufacturing' as const,
    title: 'CNC Machining',
    body: 'High-tolerance computer numerical control machining for complex geometries and specialized metal alloys.',
    bullets: ['5-Axis Milling', 'Precision Turning'],
    linkLabel: 'Technical Specs',
  },
  {
    icon: 'content_cut' as const,
    title: 'Plasma Cutting',
    body: 'Automated high-definition plasma systems capable of slicing heavy-duty steel plates with extreme accuracy.',
    bullets: ['HD Multi-Torch', 'Large Format Tables'],
    linkLabel: 'Process Overview',
  },
  {
    icon: 'format_color_fill' as const,
    title: 'Industrial Forging',
    body: 'Traditional and modern forging techniques used to create components with superior structural integrity and grain flow.',
    bullets: ['Open Die Forging', 'Heat Treatment'],
    linkLabel: 'Material Guide',
  },
]

export function HomeCoreCapabilities() {
  return (
    <section className="bg-background py-stack-lg">
      <div className="mx-auto max-w-[1280px] px-8">
        <motion.div
          className="mb-12 flex items-end justify-between"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={homeViewport}
        >
          <motion.div variants={fadeUp}>
            <h2 className="mb-2 font-section-title uppercase text-primary">Core Capabilities</h2>
            <h3 className="font-headline-md text-on-surface">Integrated Production Services</h3>
          </motion.div>
          <motion.div variants={fadeUp} className="hidden md:block">
            <MotionLink
              to="/services"
              className="group flex items-center gap-2 font-label-bold text-primary"
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              VIEW ALL CAPABILITIES
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </MotionLink>
          </motion.div>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={homeViewport}
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="group border border-slate-200 bg-white p-8 transition-colors duration-300 hover:border-primary"
            >
              <motion.div
                className="mb-6 flex h-12 w-12 items-center justify-center bg-primary-container/10"
                whileHover={{ rotate: [0, -6, 6, 0], transition: { duration: 0.45 } }}
              >
                <span className="material-symbols-outlined text-primary-container">{card.icon}</span>
              </motion.div>
              <h4 className="mb-4 font-headline-md text-xl">{card.title}</h4>
              <p className="mb-6 font-body-base text-sm text-on-surface-variant">{card.body}</p>
              <ul className="mb-8 space-y-3 font-label-bold text-xs uppercase text-secondary">
                {card.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-primary-container" /> {b}
                  </li>
                ))}
              </ul>
              <MotionLink
                to="/services"
                className="inline-flex items-center border-b border-primary/20 pb-1 font-label-bold text-xs uppercase text-primary hover:border-primary"
                whileTap={{ scale: 0.98 }}
              >
                {card.linkLabel}
              </MotionLink>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
