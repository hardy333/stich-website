import { motion } from 'framer-motion'
import { fadeUp, homeViewport, staggerContainer, staggerItem } from '@/lib/homeMotion'

export function AboutTimeline() {
  return (
    <section className="mx-auto max-w-[1280px] px-8 py-stack-lg">
      <motion.div
        className="mb-stack-md text-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={homeViewport}
      >
        <motion.p variants={fadeUp} className="mb-4 font-section-title uppercase text-primary text-section-title">
          Our Legacy
        </motion.p>
        <motion.h2 variants={fadeUp} className="font-headline-md text-headline-md text-primary">
          A History of Reliability
        </motion.h2>
      </motion.div>
      <div className="relative">
        <motion.div
          className="absolute left-1/2 hidden h-full w-px -translate-x-1/2 bg-outline-variant md:block"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={homeViewport}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'top' }}
        />
        <motion.div
          className="space-y-stack-md"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={homeViewport}
        >
          <motion.div variants={staggerItem} className="flex flex-col items-center md:flex-row">
            <div className="text-right md:w-1/2 md:pr-12">
              <h4 className="font-headline-md text-headline-md text-primary-container">1974</h4>
              <p className="mb-2 font-label-bold uppercase text-label-bold text-primary">Foundation</p>
              <p className="font-body-base text-body-base text-secondary">
                Established as a specialized mill for high-tensile structural steel in Pennsylvania.
              </p>
            </div>
            <motion.div
              className="z-10 hidden h-4 w-4 rounded-full border-4 border-white bg-primary-container shadow-sm md:block"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={homeViewport}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            />
            <div className="md:w-1/2 md:pl-12" />
          </motion.div>
          <motion.div variants={staggerItem} className="flex flex-col items-center md:flex-row">
            <div className="md:w-1/2 md:pr-12" />
            <motion.div
              className="z-10 hidden h-4 w-4 rounded-full border-4 border-white bg-primary-container shadow-sm md:block"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={homeViewport}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            />
            <div className="md:w-1/2 md:pl-12">
              <h4 className="font-headline-md text-headline-md text-primary-container">1998</h4>
              <p className="mb-2 font-label-bold uppercase text-label-bold text-primary">Global Expansion</p>
              <p className="font-body-base text-body-base text-secondary">
                Acquisition of European smelting facilities and launch of international supply chains.
              </p>
            </div>
          </motion.div>
          <motion.div variants={staggerItem} className="flex flex-col items-center md:flex-row">
            <div className="text-right md:w-1/2 md:pr-12">
              <h4 className="font-headline-md text-headline-md text-primary-container">2023</h4>
              <p className="mb-2 font-label-bold uppercase text-label-bold text-primary">Net-Zero Initiative</p>
              <p className="font-body-base text-body-base text-secondary">
                First carbon-neutral foundry operationalized, setting a new industry benchmark.
              </p>
            </div>
            <motion.div
              className="z-10 hidden h-4 w-4 rounded-full border-4 border-white bg-primary-container shadow-sm md:block"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={homeViewport}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            />
            <div className="md:w-1/2 md:pl-12" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
