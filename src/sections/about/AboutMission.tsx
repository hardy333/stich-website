import { motion } from 'framer-motion'
import { homeViewport, staggerContainer, staggerItem } from '@/lib/homeMotion'

const valueCards = [
  { title: 'Integrity', body: 'Transparency in every transaction and material certification.' },
  { title: 'Innovation', body: 'Continuous investment in metallurgical research and smart factories.' },
  { title: 'Sustainability', body: 'Pioneering green-hydrogen based steel production methods.' },
] as const

export function AboutMission() {
  return (
    <section className="mx-auto max-w-[1280px] px-8 py-stack-lg">
      <motion.div
        className="mb-stack-md"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={homeViewport}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="mb-2 font-headline-md text-headline-md text-primary">Mission &amp; Core Values</h2>
        <motion.div
          className="h-1 w-24 bg-primary-container"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={homeViewport}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left' }}
        />
      </motion.div>
      <motion.div
        className="grid grid-cols-1 gap-gutter md:grid-cols-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={homeViewport}
      >
        <motion.div
          variants={staggerItem}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="flex flex-col justify-between border border-outline/10 bg-surface-container-lowest p-stack-md md:col-span-8"
        >
          <div>
            <motion.span
              className="material-symbols-outlined mb-4 inline-block text-4xl text-primary-container"
              whileHover={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 0.4 }}
            >
              precision_manufacturing
            </motion.span>
            <h3 className="mb-4 font-headline-md text-headline-md text-primary">Our Mission</h3>
            <p className="mb-6 font-body-base text-body-base leading-relaxed text-secondary">
              To empower global progress through the manufacturing of superior-grade steel products that exceed safety
              standards and technical requirements. We bridge the gap between engineering vision and structural reality.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            className="group flex w-fit items-center gap-2 font-label-bold text-label-bold text-primary-container"
          >
            VIEW STRATEGIC PLAN{' '}
            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </motion.button>
        </motion.div>
        <motion.div
          variants={staggerItem}
          whileHover={{ scale: 1.02 }}
          className="flex flex-col justify-center bg-primary p-stack-md text-center text-white md:col-span-4"
        >
          <span className="material-symbols-outlined mb-4 text-5xl text-on-primary-container">verified_user</span>
          <h4 className="mb-2 font-label-bold uppercase tracking-widest text-label-bold">Quality Assurance</h4>
          <p className="text-sm opacity-80">100% compliance with ASTM and ISO international standards.</p>
        </motion.div>
        {valueCards.map((card) => (
          <motion.div
            key={card.title}
            variants={staggerItem}
            whileHover={{ y: -4, borderColor: 'rgba(0, 45, 98, 0.35)' }}
            className="border border-outline/10 bg-surface-container-low p-stack-md transition-colors duration-300 hover:border-primary-container md:col-span-4"
          >
            <h4 className="mb-4 font-label-bold uppercase text-label-bold text-primary">{card.title}</h4>
            <p className="font-body-base text-sm text-secondary">{card.body}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
