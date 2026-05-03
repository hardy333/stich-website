import { motion } from 'framer-motion'
import { fadeUp, homeViewport, staggerContainer, staggerItem } from '@/lib/homeMotion'

const constructionImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBslVQOqXCxTax8qAVJv07Qub7dZMJSND4STHSl0bn5COjl12UO0DYQx0MWLzUFBdyB51Oi0Q7RhSfcLSYrrj2dyYDcBzttBqHxbjJeebQnDf2bdipCxAujr4m0nSAleldSTMPMvzdFNbijKhMkk2Twr5OcC3l26gl_J1AE7ipYLp-_s4kcoO4Vyx2VY9NBm582J0NfUAD8ViaA8LCIw33tbRe19wJQBeWBfeP9N8cRRrkCfPKIkvg7A2mvtgnrRsDjFroJMdIAArw'

const engineeringImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCjA9ZFnwo_nVzPvkA2fca1TojdLvyi9GSRQUtowCu8TeTBIlUfaxKRCoklJKk4g0ZvhkL-7ZeFf_v-rUH6TDlkXaVKXjReVU773t_7y7sxXbsyC5GwANutrdhrKrLP21jp9dENyeS4jp4ztqZUJOPjA7Y1j-uJjjNIlHKXYiunyTwI2lmmxRRHAAGiIOQUUySubOZEdJge4hDnXCijwn7KEyUvNrWFJQDXg5bZSEQ78Tms5sV3aWVdmzOpyr-SoDJvWEuxA3Fd0pM'

const manufacturingImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBX8WDrebXmOxuHFAcaFXLCGpTlyk7UukqT62iqZZ-D8Lle669hYLEpaJmcaeyEzbTqkt5sFHdJ3Cufz05UJuPSV72V_KkY9DF_U8vehvO2w7ppd_sZs7ZsBBBaOeTyxn3BjCyVP4Mi4eKZCkSixYeVx8Sd7R_59k4mZ_wRCCCPJIDpFHyJYRbULHu1U4LXe_1zWpNsqDWkq4fIFHfJRBBeb9JRZd-puwmvhBh-gjUK4PWNpC1FcyB61UsYaGGtJGhPVwmKmqZvOfE'

function IndustryPanel({
  src,
  alt,
  title,
  description,
  className,
  titleClassName,
}: {
  src: string
  alt: string
  title: string
  description: string
  className?: string
  titleClassName?: string
}) {
  return (
    <motion.div
      className={`group relative overflow-hidden ${className ?? ''}`}
      variants={staggerItem}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
    >
      <img
        className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
        src={src}
        alt={alt}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
      <motion.div
        className="absolute bottom-0 left-0 p-8"
        initial={false}
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        <h4 className={titleClassName ?? 'mb-2 font-headline-md text-white'}>{title}</h4>
        <p className="max-w-sm text-sm text-white/70">{description}</p>
      </motion.div>
    </motion.div>
  )
}

export function HomeIndustriesServed() {
  return (
    <section className="bg-surface py-stack-lg">
      <div className="mx-auto max-w-[1280px] px-8">
        <motion.div
          className="mx-auto mb-16 max-w-2xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={homeViewport}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeUp} className="mb-4 font-section-title uppercase text-primary">
            Sectors We Empower
          </motion.h2>
          <motion.h3 variants={fadeUp} className="font-headline-md text-on-surface">
            Supporting Critical Infrastructure Globally
          </motion.h3>
        </motion.div>
        <motion.div
          className="grid h-auto grid-cols-1 gap-6 md:h-[600px] md:grid-cols-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={homeViewport}
        >
          <IndustryPanel
            className="md:col-span-7"
            titleClassName="mb-2 font-headline-md text-white"
            src={constructionImg}
            alt="Massive skyscraper construction site featuring exposed steel girders and cranes against a bright blue sky."
            title="Construction"
            description="Providing structural beams and heavy-duty frameworks for high-rise developments and bridge architecture."
          />
          <div className="flex flex-col gap-6 md:col-span-5">
            <IndustryPanel
              className="min-h-[280px] flex-1"
              titleClassName="mb-2 font-headline-md text-2xl text-white"
              src={engineeringImg}
              alt="Detailed close-up of intricate mechanical gears and precision-engineered engine components."
              title="Engineering"
              description="Specialized components for aerospace, automotive, and naval engineering sectors."
            />
            <IndustryPanel
              className="min-h-[280px] flex-1"
              titleClassName="mb-2 font-headline-md text-2xl text-white"
              src={manufacturingImg}
              alt="Robotic welding arm in a modern manufacturing plant, emitting bright sparks as it joins steel plates."
              title="Manufacturing"
              description="End-to-end production pipelines for industrial equipment and heavy machinery."
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
