import { motion } from 'framer-motion'
import { fadeUp, homeViewport, staggerContainer, staggerItem } from '@/lib/homeMotion'

const img1 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAzY8gVHTKNjki0OW4vikCoawnLWX8my_5y7zzS8u6DzyH-ZIbD0XZkQ1gd0UKm55ZqHupYchbzuIUrqpn4ZOBohNgFoCUsRi9VgCbLAPIhROB1ArM9jJ9sORAJR9BWYqsG20pq_0Jgh4qSblbw8GNjaoeihMiOTiQmNB28M2nbWT82_2sTTcu0Scm9gV7hVV46vb9KbajQV7Sh9ydN4WoO43Es-Jc1nGGrSkShgiT-OK1bjMOzRc2sySeX_VBzPOiW1qbU5Cb0vHg'

const img2 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA6lZYh64VGRFQCPFxG5EN8qkvdpOGBKGGe5FpYre54Nq7KZ1lHDOCOGColX_A7c0e9V2yGX7kG3j_j2K4JnM1EJM63xmMz3gK4oX6u-iKCbanpz4kvhg9a693OqCA8-8fFFpQKDMy8QEbEF6ilXE0At_RaAy9H4Rs3uHXfl3hFQvmNcVld1lWDhnBSj363g2RcCykh7LqVIoIOOY6jSqtoID-ux7fLCs55dVCS6xkJkfnRpa1ZO_Hoy8_kVd4PoXZmVyubgAwbaYw'

const img3 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuByc_tEbqUxvW25mTfS24man9uq9a9Pfrhht96zItTYuScBkhm2SdThDTioevqBxofjqsiSQIa1R5moWIvoX0KF_FeSBHB59ai8TIWqmAjtD4SEcrtGA85DL2rSyrnonc7oZK1g7CZa7i9yvnr-E04dTuFbIWiGfXglPGgOAq6cOsWcpJfrNNyWBOViQ9jZSpRUTnWu1WDV5T4mX1e-QTVvtrVMdoo4_or-6U6oCKPHbzv_VW51Xe6UPEWiagMlzS1_3iHlYsegF0g'

const rows = [
  {
    num: '01',
    title: 'Custom Fabrication',
    body: 'Advanced CNC processing and custom-profile rolling for specific architectural blueprints.',
  },
  {
    num: '02',
    title: 'Structural Analysis',
    body: 'In-house simulation labs to verify stress-tolerances and longevity of alloy compositions.',
  },
  {
    num: '03',
    title: 'Global Logistics',
    body: 'Strategic distribution centers across four continents ensuring on-time project delivery.',
  },
] as const

export function AboutExpertise() {
  return (
    <section className="border-y border-outline/10 bg-surface-container-low py-stack-lg">
      <div className="mx-auto max-w-[1280px] px-8">
        <div className="flex flex-col items-start gap-16 lg:flex-row">
          <motion.div
            className="lg:w-1/2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={homeViewport}
          >
            <motion.p variants={fadeUp} className="mb-4 font-section-title uppercase text-secondary text-section-title">
              Technical Prowess
            </motion.p>
            <motion.h2 variants={fadeUp} className="mb-8 font-display-lg text-display-lg text-primary">
              Unmatched Engineering Expertise
            </motion.h2>
            <div className="space-y-stack-sm">
              {rows.map((row, i) => (
                <motion.div
                  key={row.num}
                  variants={staggerItem}
                  className={`flex gap-6 pb-6 ${i < rows.length - 1 ? 'border-b border-outline/10' : ''}`}
                >
                  <span className="font-display-lg text-headline-md text-surface-variant">{row.num}</span>
                  <div>
                    <h5 className="mb-2 font-label-bold uppercase text-label-bold text-primary">{row.title}</h5>
                    <p className="font-body-base text-body-base text-secondary">{row.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="relative grid w-full grid-cols-2 gap-4 lg:w-1/2"
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={homeViewport}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-4">
              <motion.img
                className="h-64 w-full object-cover"
                src={img1}
                alt="Industrial gears and steel beams."
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              />
              <motion.img
                className="h-80 w-full object-cover"
                src={img2}
                alt="Research laboratory steel sample examination."
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              />
            </div>
            <div className="space-y-4 pt-12">
              <motion.img
                className="h-96 w-full object-cover"
                src={img3}
                alt="Skyscraper steel skeleton during construction."
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              />
              <motion.div
                className="bg-primary-container p-8 text-white"
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <p className="mb-4 text-sm font-label-bold uppercase">Total Projects</p>
                <p className="text-5xl font-black">12,400+</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
