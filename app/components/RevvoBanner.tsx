'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function RevvoBanner() {
  return (
    <section className="relative w-screen left-1/2 -translate-x-1/2 h-[50vh] sm:h-[60vh] lg:h-[70vh] overflow-hidden">
      {/* Dark blue base */}
      <div className="absolute inset-0 bg-revvo-dark" />

      {/* SVG watermark texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.12]"
        style={{
          backgroundImage: 'url(/hero-bg-pattern.svg)',
          backgroundSize: '120%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Person photo — right side */}
      <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[55%] xl:w-[50%]">
        <Image
          src="/hero-person.webp"
          alt="Profissional sorrindo"
          fill
          className="object-contain object-right-bottom"
        />
        {/* Left fade blending into blue bg */}
        <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-revvo-dark to-transparent" />
      </div>

      {/* Centered content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] xl:text-[11rem] font-bold tracking-tight leading-none text-white select-none"
        >
          revvo
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-2xl xl:text-3xl text-white/90 text-center max-w-3xl"
        >
          Automação inteligente para uma{' '}
          <strong className="text-white font-bold">gestão mais eficiente.</strong>
        </motion.p>
      </div>
    </section>
  )
}
