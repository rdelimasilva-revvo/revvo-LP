'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const erps = [
  { name: 'SAP', highlight: true },
  { name: 'TOTVS', highlight: false },
  { name: 'Oracle', highlight: false },
]

const registradoras = [
  { name: 'CERC', color: 'from-emerald-500/20 to-emerald-600/10', border: 'border-emerald-500/25' },
  { name: 'B3', color: 'from-revvo-accent/20 to-revvo-accent/10', border: 'border-revvo-accent/25' },
  { name: 'Núclea', color: 'from-violet-500/20 to-violet-600/10', border: 'border-violet-500/25' },
]

/* Animated dashed line with travelling dot */
function AnimatedLine({ delay = 0, isInView = false }: { delay?: number; isInView?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.4, delay }}
      className="relative flex items-center w-12 lg:w-20 h-[2px] mx-1"
    >
      {/* Dashed base */}
      <div className="absolute inset-0 border-t-[2px] border-dashed border-revvo-border/50" />
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-revvo-accent/10 to-revvo-green/10 blur-sm" />
      {/* Travelling dot */}
      <motion.div
        initial={{ left: '0%' }}
        animate={isInView ? { left: ['0%', '100%', '0%'] } : {}}
        transition={{ duration: 2.5, delay: delay + 0.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-1.5 h-1.5 rounded-full bg-revvo-green shadow-[0_0_6px_rgba(33,221,174,0.6)] -translate-y-[0.5px]"
      />
    </motion.div>
  )
}

/* Chevron arrows at each end of the line */
function ChevronPair({ delay = 0, isInView = false }: { delay?: number; isInView?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
      transition={{ duration: 0.3, delay }}
      className="flex items-center"
    >
      <svg className="w-2.5 h-2.5 text-revvo-accent/50 rotate-180 flex-shrink-0" viewBox="0 0 10 10" fill="currentColor">
        <path d="M2 0 L8 5 L2 10 Z" />
      </svg>
      <AnimatedLine delay={delay} isInView={isInView} />
      <svg className="w-2.5 h-2.5 text-revvo-accent/50 flex-shrink-0" viewBox="0 0 10 10" fill="currentColor">
        <path d="M2 0 L8 5 L2 10 Z" />
      </svg>
    </motion.div>
  )
}

export default function RegulatoryDiagram() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="section-container relative" ref={ref}>
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="section-badge mb-4 inline-block"
          >
            Arquitetura
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Hub de integração{' '}
            <span className="gradient-text">regulatória.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base lg:text-lg text-revvo-text-secondary max-w-2xl mx-auto"
          >
            A Revvo conecta ERPs corporativos às registradoras autorizadas pelo Banco Central, com mensageria nativa e compliance embutido.
          </motion.p>
        </div>

        {/* ======== DESKTOP DIAGRAM ======== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hidden md:block max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl bg-revvo-deep/80 border border-revvo-border/30 p-8 lg:p-12">
            {/* Subtle grid background */}
            <div
              className="absolute inset-0 rounded-2xl opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />

            <div className="relative flex items-center justify-between">
              {/* ---- LEFT: ERP Card ---- */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex-shrink-0 w-[220px] lg:w-[250px]"
              >
                <div className="rounded-xl border border-revvo-accent/20 bg-revvo-navy/70 p-4 lg:p-5 relative overflow-hidden">
                  {/* Card glow */}
                  <div className="absolute -top-12 -left-12 w-32 h-32 bg-revvo-accent/5 rounded-full blur-2xl" />

                  <p className="text-[10px] font-bold text-revvo-accent uppercase tracking-[0.15em] mb-4 relative">
                    Empresas + ERPs
                  </p>

                  <div className="space-y-3 relative">
                    {erps.map((erp, idx) => (
                      <motion.div
                        key={erp.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-9 h-9 rounded-lg bg-revvo-green/10 border border-revvo-green/15 flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-revvo-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 7.5h.008v.008h-.008v-.008zm0-4.5h.008v.008h-.008v-.008z" />
                          </svg>
                        </div>
                        <div>
                          <p className={`text-sm leading-none ${erp.highlight ? 'font-bold text-white' : 'font-semibold text-revvo-text-secondary'}`}>
                            {erp.name}
                          </p>
                          <p className="text-[10px] text-revvo-text-muted mt-0.5">ERP</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* ---- LEFT ARROWS ---- */}
              <div className="flex flex-col justify-center gap-6 flex-shrink-0">
                <ChevronPair delay={0.7} isInView={isInView} />
              </div>

              {/* ---- CENTER: Revvo Hub ---- */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6, type: 'spring', stiffness: 200 }}
                className="relative flex-shrink-0"
              >
                {/* Outer glow rings */}
                <div className="absolute inset-0 -m-4 rounded-full bg-revvo-accent/5 blur-xl" />
                <div className="absolute inset-0 -m-2 rounded-full border border-revvo-accent/10 animate-pulse-glow" />

                <div className="relative w-24 h-24 lg:w-28 lg:h-28 rounded-2xl bg-gradient-to-br from-revvo-accent via-revvo-softblue to-revvo-blue flex items-center justify-center shadow-[0_0_40px_rgba(74,144,217,0.25)]">
                  <Image
                    src="/revvo-hub-icon.png"
                    alt="Revvo"
                    width={56}
                    height={56}
                    className="w-12 h-12 lg:w-14 lg:h-14 object-contain drop-shadow-lg"
                  />
                </div>

                {/* Label below */}
                <p className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs font-bold text-white whitespace-nowrap tracking-wide">
                  REVVO
                </p>
              </motion.div>

              {/* ---- RIGHT ARROWS (branching) ---- */}
              <div className="flex flex-col justify-between gap-3 flex-shrink-0 py-1" style={{ height: '180px' }}>
                <ChevronPair delay={0.8} isInView={isInView} />
                <ChevronPair delay={0.85} isInView={isInView} />
                <ChevronPair delay={0.9} isInView={isInView} />
              </div>

              {/* ---- RIGHT: Registradoras ---- */}
              <div className="flex flex-col gap-3 flex-shrink-0 w-[200px] lg:w-[220px]">
                {registradoras.map((reg, idx) => (
                  <motion.div
                    key={reg.name}
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.9 + idx * 0.1 }}
                    className={`flex items-center gap-3 rounded-xl bg-gradient-to-r ${reg.color} border ${reg.border} px-4 py-3.5 backdrop-blur-sm`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-revvo-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-none">{reg.name}</p>
                      <p className="text-[10px] text-revvo-text-muted mt-0.5">Registradora</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.3 }}
              className="flex items-center justify-center gap-3 mt-12"
            >
              <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-revvo-border/30" />
              <p className="text-sm text-revvo-text-secondary">
                Mensagerias via:{' '}
                <span className="font-bold text-revvo-green">API</span>
                {' '}ou{' '}
                <span className="font-bold text-revvo-green">arquivos</span>
              </p>
              <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-revvo-border/30" />
            </motion.div>
          </div>
        </motion.div>

        {/* ======== MOBILE DIAGRAM ======== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="md:hidden"
        >
          <div className="relative rounded-2xl bg-revvo-deep/80 border border-revvo-border/30 p-5">
            {/* ERP Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="rounded-xl border border-revvo-accent/20 bg-revvo-navy/70 p-4"
            >
              <p className="text-[10px] font-bold text-revvo-accent uppercase tracking-[0.15em] mb-3">
                Empresas + ERPs
              </p>
              <div className="space-y-2.5">
                {erps.map((erp, idx) => (
                  <div key={erp.name} className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-revvo-green/10 border border-revvo-green/15 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-revvo-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 7.5h.008v.008h-.008v-.008zm0-4.5h.008v.008h-.008v-.008z" />
                      </svg>
                    </div>
                    <p className={`text-sm ${erp.highlight ? 'font-bold text-white' : 'font-semibold text-revvo-text-secondary'}`}>
                      {erp.name}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Vertical connector */}
            <div className="flex flex-col items-center py-3">
              <div className="w-px h-5 border-l-[2px] border-dashed border-revvo-border/40" />
              <svg className="w-2.5 h-2.5 text-revvo-accent/50" viewBox="0 0 10 10" fill="currentColor">
                <path d="M0 2 L5 8 L10 2 Z" />
              </svg>
            </div>

            {/* Revvo Hub */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: 'spring' }}
              className="flex justify-center"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-revvo-accent via-revvo-softblue to-revvo-blue flex items-center justify-center shadow-[0_0_30px_rgba(74,144,217,0.2)]">
                <Image
                  src="/revvo-hub-icon.png"
                  alt="Revvo"
                  width={36}
                  height={36}
                  className="w-8 h-8 object-contain"
                />
              </div>
            </motion.div>

            {/* Vertical connector */}
            <div className="flex flex-col items-center py-3">
              <div className="w-px h-5 border-l-[2px] border-dashed border-revvo-border/40" />
              <svg className="w-2.5 h-2.5 text-revvo-accent/50" viewBox="0 0 10 10" fill="currentColor">
                <path d="M0 2 L5 8 L10 2 Z" />
              </svg>
            </div>

            {/* Registradoras */}
            <div className="space-y-2.5">
              {registradoras.map((reg, idx) => (
                <motion.div
                  key={reg.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 + idx * 0.1 }}
                  className={`flex items-center gap-3 rounded-xl bg-gradient-to-r ${reg.color} border ${reg.border} px-4 py-3`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-revvo-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white leading-none">{reg.name}</p>
                    <p className="text-[10px] text-revvo-text-muted mt-0.5">Registradora</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="text-center mt-6 text-xs text-revvo-text-secondary"
            >
              Mensagerias via:{' '}
              <span className="font-bold text-revvo-green">API</span>
              {' '}ou{' '}
              <span className="font-bold text-revvo-green">arquivos</span>
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
