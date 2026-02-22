'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function RevvoBanner() {
  return (
    <section className="relative w-screen left-1/2 -translate-x-1/2 py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-revvo-dark" />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: 'url(/hero-bg-pattern.svg)',
          backgroundSize: '120%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[55%] xl:w-[50%]">
        <Image
          src="/hero-person.webp"
          alt="Profissional sorrindo"
          fill
          className="object-contain object-right-bottom"
        />
        <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-revvo-dark to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] xl:text-[7rem] font-bold tracking-tight leading-none text-white select-none"
        >
          revvo
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 sm:mt-4 text-base sm:text-lg lg:text-xl text-white/80 text-center max-w-2xl"
        >
          A estratégia de crédito da sua{' '}
          <strong className="text-white font-bold">empresa está aqui.</strong>
        </motion.p>
      </div>
    </section>
  )
}
