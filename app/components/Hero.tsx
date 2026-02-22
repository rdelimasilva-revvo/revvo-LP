'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-glow" />

      {/* Icon — right side */}
      <div className="hidden sm:block absolute right-[-30%] lg:right-[-18%] xl:right-[-12%] top-1/2 -translate-y-1/2 pointer-events-none">
        <div className="relative w-[700px] h-[700px] lg:w-[900px] lg:h-[900px] xl:w-[1000px] xl:h-[1000px]">
          <Image
            src="/revvo-icon.png"
            alt="Revvo icon"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="relative z-10 pt-24 sm:pt-32 pb-16 sm:pb-20 px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="max-w-2xl lg:max-w-2xl xl:max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-revvo-green/30 bg-revvo-green/10 text-revvo-green text-xs sm:text-sm font-semibold tracking-wide uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-revvo-green opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-revvo-green" />
              </span>
              Prontos para a Duplicata Escritural
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight leading-[1.15] mb-4 sm:mb-6"
          >
            Infraestrutura de crédito B2B{' '}
            <span className="gradient-text">nativa ao ERP.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base lg:text-lg text-revvo-text-secondary max-w-xl mb-8 sm:mb-10"
          >
            A Revvo conecta originação, garantia, análise e liquidez em um único fluxo — integrado ao ERP, com lastro regulatório e inteligência embutidos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <a href="#contato" className="btn-primary w-full sm:w-auto">
              Falar com um especialista
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#como-funciona" className="btn-secondary w-full sm:w-auto">
              Como funciona
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-revvo-dark to-transparent" />
    </section>
  )
}
