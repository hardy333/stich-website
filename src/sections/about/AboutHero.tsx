import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '@/lib/homeMotion'

const heroBg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCn3WVMtUnlMGxRwrEFhZfgqnizxEfW_d_nNfMgl7Zga45wTie8RVFhOmT0cYmFzlAh2k9kic7yt34H7QiRgT1q0uQTKvw94ztFWVbkxx4WUZaS101IGO0xcfbOBPfQgFrgKTvOlUd0VPQUJMSRGxK-5AnJWPSqJrXxY1yhWD_JsDm5lCO6_9QpN3qTXolbaHguGyx3fm6WKd8ps3qZ6UMfO2zkuLCfs_oUfp_87lD-bfaUl8RPkoMj58aZEZP3-34xHV-rB89jeis'

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <motion.div
        className="absolute inset-0 opacity-20"
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.2 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          className="h-full w-full object-cover"
          src={heroBg}
          alt="Modern steel manufacturing facility at dusk with massive structures and crane silhouettes."
        />
      </motion.div>
      <div className="relative mx-auto flex min-h-[500px] max-w-[1280px] flex-col items-center gap-12 px-8 py-stack-lg md:flex-row">
        <motion.div
          className="w-full md:w-3/5"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={staggerItem}
            className="mb-4 font-section-title uppercase text-on-primary-container text-section-title"
          >
            Established 1974
          </motion.p>
          <motion.h1 variants={staggerItem} className="mb-6 font-display-lg text-display-lg text-white">
            Forging the Infrastructure of the Future
          </motion.h1>
          <motion.p variants={staggerItem} className="max-w-xl font-body-base text-body-base text-surface-container-low">
            IndustrialSteel Manufacturing is a global leader in high-performance steel production. For five decades, we
            have engineered the structural foundations for the world&apos;s most ambitious architectural and industrial
            projects.
          </motion.p>
        </motion.div>
        <motion.div
          className="flex w-full flex-wrap gap-4 md:w-2/5"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          transition={{ delayChildren: 0.35 }}
        >
          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="min-w-[160px] flex-1 border border-outline/20 bg-primary-container/40 p-6 backdrop-blur-sm"
          >
            <span className="mb-2 block text-4xl font-black text-white">50+</span>
            <span className="text-xs font-label-bold uppercase text-on-primary-container">Years of Excellence</span>
          </motion.div>
          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="min-w-[160px] flex-1 border border-outline/20 bg-primary-container/40 p-6 backdrop-blur-sm"
          >
            <span className="mb-2 block text-4xl font-black text-white">2.4M</span>
            <span className="text-xs font-label-bold uppercase text-on-primary-container">Tons Produced Yearly</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
