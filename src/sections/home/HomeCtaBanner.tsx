import { motion } from 'framer-motion'
import { fadeUp, homeViewport, staggerContainer, staggerItem } from '@/lib/homeMotion'

export function HomeCtaBanner() {
  return (
    <section className="relative overflow-hidden py-stack-lg">
      <div className="absolute inset-0 bg-primary-container" />
      <motion.div
        className="blueprint-grid-dots absolute inset-0 opacity-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
      <motion.div
        className="relative z-10 mx-auto max-w-[1280px] px-8 text-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={homeViewport}
      >
        <motion.h2 variants={fadeUp} className="mb-6 font-display-lg text-white">
          Ready to Forge Your Next Project?
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mb-10 max-w-2xl text-xl text-on-primary-container">
          Contact our engineering team today for a technical consultation or a custom manufacturing quote tailored to
          your specific requirements.
        </motion.p>
        <motion.div variants={staggerItem} className="flex flex-col justify-center gap-4 sm:flex-row sm:justify-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white px-10 py-5 font-label-bold text-sm uppercase tracking-[0.2em] text-primary transition-colors hover:bg-surface-variant"
          >
            Request a Consultation
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.98 }}
            className="border border-white/30 px-10 py-5 font-label-bold text-sm uppercase tracking-[0.2em] text-white transition-colors"
          >
            Download Capabilities Brief
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}
