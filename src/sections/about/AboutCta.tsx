import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { fadeUp, homeViewport, staggerContainer, staggerItem } from '@/lib/homeMotion'

const MotionLink = motion.create(Link)

export function AboutCta() {
  return (
    <section className="bg-surface-container-highest py-stack-lg">
      <motion.div
        className="mx-auto max-w-[1280px] px-8 text-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={homeViewport}
      >
        <motion.h2 variants={fadeUp} className="mb-6 font-headline-md text-headline-md text-primary">
          Build With the Industry Standard
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mb-8 max-w-2xl font-body-base text-body-base text-secondary">
          Partner with a manufacturing firm that values technical precision and professional reliability above all else.
        </motion.p>
        <motion.div variants={staggerItem} className="flex flex-wrap justify-center gap-gutter">
          <MotionLink
            to="/contact"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="border border-transparent bg-primary px-10 py-4 font-label-bold text-white transition-colors hover:bg-on-primary-fixed"
          >
            CONTACT OUR ENGINEERS
          </MotionLink>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="border border-primary bg-transparent px-10 py-4 font-label-bold text-primary transition-colors hover:bg-surface-container-high"
          >
            DOWNLOAD BROCHURE
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}
