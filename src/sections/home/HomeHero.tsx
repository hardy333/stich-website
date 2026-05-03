import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { staggerContainer, staggerItem } from '@/lib/homeMotion'

const MotionLink = motion.create(Link)

const heroImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC6id411n3PY9w-ruecTuMMPqx98Dfn8BsPfVJUY0TZyehHUznBHCfk11ihWSL8uD0L--IT8--8acaLp2lrCgmRWvUuzev__V1eWxEooT5RmWNsXGYOIMfMzviSrVhll1YC35f-Eh1shn_ApC3ESW2dQh0ymNDh4IUa0keHd2DQJ7iUn9RU9PlsyQC5wQksKixeXPbjsGsxRu9JHvvKTLaTl7YQPgrV-t0FMIzGww1xsyNx7zaUbJwgACVSnne07pw1Aamxkq3CY6Y'

const heroAlt =
  'A wide-angle, high-resolution shot of a massive industrial steel manufacturing facility at dusk. The scene is illuminated by cool-toned warehouse lighting and the orange glow of molten metal in the distance. The machinery is sleek, heavy-duty, and precisely arranged, conveying a sense of corporate authority and engineering excellence.'

export function HomeHero() {
  return (
    <section className="relative flex h-[921px] items-center overflow-hidden pt-20">
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <img className="h-full w-full object-cover" src={heroImg} alt={heroAlt} />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
      </motion.div>
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-8">
        <motion.div
          className="max-w-2xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={staggerItem}
            className="mb-4 inline-block bg-primary-container px-3 py-1 font-section-title text-xs uppercase text-on-primary-container"
          >
            Pioneering Metallurgy
          </motion.span>
          <motion.h1 variants={staggerItem} className="mb-6 font-display-lg leading-[1.1] text-white">
            Advanced Metal Manufacturing Solutions
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mb-10 max-w-lg border-l-2 border-primary-fixed-dim pl-6 text-xl font-body-base text-white/80"
          >
            Precision. Strength. Reliability. Engineering the foundations of modern infrastructure through
            high-performance steel production.
          </motion.p>
          <motion.div variants={staggerItem} className="flex flex-wrap gap-4">
            <MotionLink
              to="/services"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block bg-white px-8 py-4 font-label-bold text-sm uppercase tracking-widest text-primary transition-colors hover:bg-surface-variant"
            >
              Our Services
            </MotionLink>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.12)' }}
              whileTap={{ scale: 0.98 }}
              className="border border-white/30 px-8 py-4 font-label-bold text-sm uppercase tracking-widest text-white transition-colors"
            >
              View Portfolio
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
