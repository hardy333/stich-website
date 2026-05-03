import { motion } from 'framer-motion'
import { fadeUp, homeViewport, staggerContainer, staggerItem } from '@/lib/homeMotion'

const introImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCXGpSY7qwoWXhGsCbN3h30n-Ra_mIGuJEZ2hef8ViOk1CBp3V6OyhenieQ04dcQNm6kh5WaUdH1KieSXGQBVxykYHtP0znDucHjr6I6JWKbLikrYFxrf_lteWGo7PlfE_FptbRfEMehIEUrby3c8py3pSjNuNnvttqgXqRoNXWRiKxpOgP5fzNbO600jGdrqPdSqMPeRBDNR44wyEelIVayQ9XmMKSlVCVigk46zUes2wbQBTSNrS_i9-PbGlhFk04WplFBYETOeQ'

const introAlt =
  'A professional site engineer wearing a white hard hat and safety glasses, inspecting a complex steel structure with a digital tablet. The background shows a clean, organized factory floor with high-end machinery.'

export function HomeIntro() {
  return (
    <section className="relative overflow-hidden bg-surface py-stack-lg">
      <div className="blueprint-grid-dots pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-8 md:grid-cols-12">
        <motion.div
          className="md:col-span-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={homeViewport}
        >
          <motion.h2 variants={staggerItem} className="mb-4 font-section-title uppercase text-primary">
            Global Manufacturing Partner
          </motion.h2>
          <motion.h3 variants={staggerItem} className="mb-6 font-headline-md text-on-surface">
            Built on Decades of Technical Excellence
          </motion.h3>
          <motion.p variants={staggerItem} className="mb-8 font-body-base leading-relaxed text-on-surface-variant">
            IndustrialSteel Manufacturing represents the intersection of traditional craftsmanship and
            fourth-generation industrial technology. We specialize in complex structural components that demand
            absolute precision and metallurgical integrity.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-2 gap-8 border-t border-outline-variant pt-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={homeViewport}
              transition={{ delay: 0.15, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-2 font-display-lg text-4xl text-primary-container">50+</div>
              <div className="font-label-bold text-xs uppercase text-secondary">Years of Service</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={homeViewport}
              transition={{ delay: 0.28, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-2 font-display-lg text-4xl text-primary-container">12k</div>
              <div className="font-label-bold text-xs uppercase text-secondary">Projects Completed</div>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div
          className="md:col-span-7"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={homeViewport}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="relative aspect-[16/9] border border-outline-variant bg-white p-4"
            whileHover={{ y: -4, boxShadow: '0 20px 40px -12px rgba(0,25,60,0.15)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            <img className="h-full w-full object-cover" src={introImg} alt={introAlt} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
